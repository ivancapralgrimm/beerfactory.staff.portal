// Supabase-only recipe API. The browser supplies its user JWT; role decisions
// are rechecked against profiles by the service-only transactional SQL RPC.
const PROJECT = 'https://oltbkrvernfgymxtsfys.supabase.co';
const BUCKET = 'bfstaff-recipe-originals';
const MAX_PHOTO = 1024 * 1024;
const CORS = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization,apikey,x-client-info,content-type,idempotency-key','Access-Control-Allow-Methods':'GET,POST,PATCH,DELETE,OPTIONS'};
type ObjectValue = Record<string, any>;
type Environment = { url: string; anonKey: string; serviceKey: string };
type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;
type Background = (work: Promise<void>) => void;
class RecipeError extends Error { constructor(readonly code: string, readonly status = 503) { super(code); } }
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data),{status,headers:{...CORS,'Content-Type':'application/json','Cache-Control':'private, no-store, max-age=0'}});
const sha256 = async (bytes: Uint8Array) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes as BufferSource)),n=>n.toString(16).padStart(2,'0')).join('');
const uuid = (value: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
const safePath = (value: string) => /^([0-9a-f]{64}|runtime\/[0-9a-f-]{36})$/.test(value);
async function bytesOf(input: Request | Response, limit: number) {
 if(Number(input.headers.get('content-length'))>limit)throw new RecipeError('photo_too_large',413);
 const reader=input.body?.getReader();if(!reader)return new Uint8Array();
 const chunks: Uint8Array[]=[];let total=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>limit){await reader.cancel();throw new RecipeError('photo_too_large',413)}chunks.push(value)}}finally{reader.releaseLock()}
 const result=new Uint8Array(total);let offset=0;for(const chunk of chunks){result.set(chunk,offset);offset+=chunk.length}return result;
}
async function missing(response: Response) {
 if(response.status===404)return true;
 if(response.status!==400)return false;
 const error=await response.json().catch(()=>null);
 return String(error?.statusCode)==='404'&&['not_found','not found'].includes(String(error?.error).toLowerCase())&&String(error?.message).toLowerCase()==='object not found';
}
function errorStatus(code: string) {
 if(code==='unauthorized')return 401;
 if(/forbidden|admin_required/.test(code))return 403;
 if(/required$|^invalid_|_invalid$|^ingredients_|^description_|^photo_(too_large|type_not_allowed)/.test(code))return 400;
 if(code==='recipe_not_found')return 404;
 if(/conflict|expired|cancelled/.test(code))return 409;
 return 503;
}

export function createRecipeHandler(env: Environment,fetcher: Fetcher=fetch,background?: Background) {
 const serviceHeaders={apikey:env.serviceKey,Authorization:`Bearer ${env.serviceKey}`};
 const call=(path:string,init:RequestInit={})=>fetcher(PROJECT+path,{...init,signal:AbortSignal.timeout(15000)});
 async function rpc(actor:string,command:string,operation:string|null=null,payload:ObjectValue={}) {
  const response=await call('/rest/v1/rpc/bfstaff_recipe_command',{method:'POST',headers:{...serviceHeaders,'Content-Type':'application/json'},body:JSON.stringify({p_actor:actor,p_operation:operation,p_command:command,p_payload:payload})});
  const value=await response.json().catch(()=>null);
  if(!response.ok){const message=String(value?.message||'');const code=/^[a-z0-9_]{1,96}$/.test(message)?message:'recipe_operation_incomplete';throw new RecipeError(code,errorStatus(code))}
  return value;
 }
 async function readFile(path:string) {
  if(!safePath(path))throw new RecipeError('recipe_photo_path_invalid',409);
  const response=await call(`/storage/v1/object/authenticated/${BUCKET}/${path}`,{headers:serviceHeaders});
  if(await missing(response))return null;
  if(!response.ok)throw new RecipeError('recipe_photo_storage_unavailable');
  return bytesOf(response,16*1024*1024);
 }
 async function uploadFile(operation:ObjectValue,data:Uint8Array,photo:ObjectValue) {
  const path='runtime/'+operation.id;
  let stored=await readFile(path);
  if(!stored){
   try{await call(`/storage/v1/object/${BUCKET}/${path}`,{method:'POST',headers:{...serviceHeaders,'Content-Type':photo.content_type,'x-upsert':'false'},body:data as BodyInit})}catch{/* reconcile a lost upload response by reading the immutable path */}
   stored=await readFile(path);
  }
  if(!stored||stored.length!==photo.bytes||await sha256(stored)!==photo.sha256)throw new RecipeError('recipe_photo_upload_unconfirmed');
 }
 async function cleanup(actor:string,operation:string) {
  for(let round=0;round<10;round++){
   const jobs=await rpc(actor,'claim',operation) as ObjectValue[];
   if(!jobs.length)return;
   for(const job of jobs){if(job.bucket!==BUCKET||!safePath(job.path))throw new RecipeError('recipe_cleanup_path_invalid',409)}
   try{await call(`/storage/v1/object/${BUCKET}`,{method:'DELETE',headers:{...serviceHeaders,'Content-Type':'application/json'},body:JSON.stringify({prefixes:jobs.map(j=>j.path)})})}catch{/* absence is verified per object below */}
   let incomplete=false;
   for(const job of jobs){
    let error:string|null=null;
    try{const response=await call(`/storage/v1/object/authenticated/${BUCKET}/${job.path}`,{headers:serviceHeaders});if(!await missing(response))error='storage_delete_unconfirmed'}catch{error='storage_delete_unconfirmed'}
    await rpc(actor,'finish',operation,{job_id:job.id,claim_token:job.claimToken,...(error?{error}:{})});
    if(error)incomplete=true;
   }
   if(incomplete)throw new RecipeError('recipe_photo_cleanup_incomplete');
  }
  throw new RecipeError('recipe_photo_cleanup_pending');
 }
 async function reconcile(actor:string) {
  const pending=await rpc(actor,'pending') as ObjectValue[];
  const failures: ObjectValue[]=[];
  for(const operation of pending){
   try{await cleanup(actor,operation.id);if(operation.phase==='committed')await rpc(actor,'complete',operation.id)}catch(error){failures.push({operationId:operation.id,error:error instanceof RecipeError?error.code:'recipe_operation_incomplete'})}
  }
  return {processed:pending.length,failures};
 }
 async function signedCatalog(catalog:ObjectValue):Promise<ObjectValue> {
  const rows=catalog.recipes as ObjectValue[];
  const paths=[...new Set(rows.flatMap(r=>Array.isArray(r.photoPaths)?r.photoPaths:[]))] as string[];
  if(paths.some(path=>!safePath(path)))throw new RecipeError('recipe_photo_path_invalid',409);
  const byPath=new Map<string,string>();
  if(paths.length){
   const response=await call(`/storage/v1/object/sign/${BUCKET}`,{method:'POST',headers:{...serviceHeaders,'Content-Type':'application/json'},body:JSON.stringify({expiresIn:3600,paths})});
   const entries=await response.json().catch(()=>null);
   if(!response.ok||!Array.isArray(entries))throw new RecipeError('recipe_photo_unavailable');
   for(const entry of entries){
    const signed=entry.signedURL||entry.signedUrl;
    if(entry.error||typeof signed!=='string')throw new RecipeError('recipe_photo_unavailable');
    const url=signed.startsWith('/storage/v1/')?PROJECT+signed:signed.startsWith('/object/')?PROJECT+'/storage/v1'+signed:signed;
    if(!url.startsWith(PROJECT+'/storage/v1/object/sign/'))throw new RecipeError('recipe_photo_unavailable');
    byPath.set(entry.path,url);
   }
   if(paths.some(path=>!byPath.has(path)))throw new RecipeError('recipe_photo_unavailable');
  }
  return {...catalog,recipes:rows.map(row=>{const result:ObjectValue={...row,photos:(row.photoPaths||[]).map((p:string)=>byPath.get(p)),photo:byPath.get(row.photoPaths?.[0])||''};delete result.photoPaths;return result})};
 }
 function mutationResult(operation:ObjectValue){
  if(operation.phase!=='completed')throw new RecipeError('recipe_material_operation_pending');
  // The client performs one authoritative reload. Old replay receipts must not
  // try to sign a photograph legitimately removed by a later operation.
  const result={...operation.result};delete result.recipe;return result;
 }
 async function resume(actor:string,operation:string) {
  let state=await rpc(actor,'status',operation);
  if(state.phase==='reserved'){
   state=await rpc(actor,'prepare',operation,state.request);
   if(state.file_id){
    const stored=await readFile('runtime/'+state.id),photo=state.request.photo;
    if(!stored||stored.length!==photo.bytes||await sha256(stored)!==photo.sha256)throw new RecipeError('recipe_photo_upload_unconfirmed');
   }
   state=await rpc(actor,'commit',operation);
  }
  if(state.phase==='committed'){await cleanup(actor,operation);state=await rpc(actor,'complete',operation)}
  return state;
 }
 async function parseMutation(request:Request,source:string,recordId:string|null,operation:string) {
  const bytes=await bytesOf(request,MAX_PHOTO+128*1024);
  const copy=new Request(request.url,{method:request.method,headers:request.headers,...(bytes.length?{body:bytes as BodyInit}:{})});
  let payload:ObjectValue={},file:File|null=null;
  try {
  if((request.headers.get('content-type')||'').includes('multipart/form-data')){
   const form=await copy.formData();const value=form.get('payload');payload=JSON.parse(typeof value==='string'?value:'{}');const photo=form.get('photo');if(photo instanceof File)file=photo;
  }else if(bytes.length)payload=await copy.json();
  } catch { throw new RecipeError('recipe_payload_invalid',400); }
  if(!payload||typeof payload!=='object'||Array.isArray(payload))throw new RecipeError('recipe_payload_invalid',400);
  const allowed=['name','category','status','venue','description','ingredients','method','serving','tags','change_note','remove_photo','photo_mode','photo_index','confirm_material_lifecycle','expected_version'];
  if(Object.keys(payload).some(key=>!allowed.includes(key)))throw new RecipeError('recipe_payload_invalid',400);
  const document:ObjectValue={};
  const fields:ObjectValue={name:'Название',status:'Статус',venue:'Заведение',ingredients:'Состав',serving:'Граммовка',tags:'Теги',change_note:source==='bar'?'Что изменено':'Что обновлено',...(source==='bar'?{category:'Категория',method:'Метод'}:{description:'Описание'})};
  for(const [key,column] of Object.entries(fields))if(key in payload){if(typeof payload[key]!=='string')throw new RecipeError('recipe_payload_invalid',400);document[column as string]=payload[key].trim()}
  let data:Uint8Array|null=null,photo:ObjectValue|null=null;
  if(file){
   if(!['image/jpeg','image/png'].includes(file.type))throw new RecipeError('photo_type_not_allowed',400);
   if(file.size<=0||file.size>MAX_PHOTO)throw new RecipeError('photo_too_large',413);
   data=new Uint8Array(await file.arrayBuffer());photo={sha256:await sha256(data),bytes:data.length,content_type:file.type,name:file.name};
  }
  if('remove_photo' in payload&&typeof payload.remove_photo!=='boolean')throw new RecipeError('recipe_payload_invalid',400);
  if(file&&payload.remove_photo===true)throw new RecipeError('recipe_photo_request_conflict',400);
  if('photo_index' in payload&&(!Number.isSafeInteger(payload.photo_index)||payload.photo_index<0||payload.photo_index>2147483647))throw new RecipeError('recipe_photo_index_invalid',400);
  if('photo_mode' in payload&&!['append','replace'].includes(payload.photo_mode))throw new RecipeError('recipe_photo_mode_invalid',400);
  return {request:{source,record_id:recordId,action:request.method==='POST'?'create':request.method==='DELETE'?'delete':'update',document,
   expected_version:typeof payload.expected_version==='string'?payload.expected_version:null,
   confirm_material_lifecycle:payload.confirm_material_lifecycle===true,remove_photo:payload.remove_photo===true,
   photo_mode:payload.photo_mode||'replace',photo_index:payload.photo_index??0,photo},data,photo};
 }
 return async(request:Request):Promise<Response>=>{
  try{
   if(request.method==='OPTIONS')return new Response(null,{status:204,headers:CORS});
   if(env.url.replace(/\/$/,'')!==PROJECT||!env.anonKey||!env.serviceKey)throw new RecipeError('recipe_backend_not_configured');
   const authorization=request.headers.get('Authorization')||'';
   if(!authorization.startsWith('Bearer '))throw new RecipeError('unauthorized',401);
   const auth=await call('/auth/v1/user',{headers:{apikey:env.anonKey,Authorization:authorization}});
   const user=await auth.json().catch(()=>null);
   if(!auth.ok||typeof user?.id!=='string'||!uuid(user.id))throw new RecipeError('unauthorized',401);
   const actor=user.id;
   const url=new URL(request.url);let path=url.pathname;
   const prefix=path.indexOf('/bfstaff-recipes');if(prefix>=0)path=path.slice(prefix+'/bfstaff-recipes'.length);
   if(request.method==='GET'&&['','/','/menu','/admin/recipes'].includes(path)){
    if(path==='/admin/recipes')await rpc(actor,'access');
    const catalog=await signedCatalog(await rpc(actor,'menu'));
    if(background&&catalog.capabilities?.recipe_admin_write)background(reconcile(actor).then(result=>{if(result.failures.length)console.warn('Recipe reconciliation pending',JSON.stringify(result))}).catch(()=>console.warn('Recipe reconciliation unavailable')));
    return json(catalog);
   }
   if(request.method==='POST'&&path==='/maintenance'){
    await rpc(actor,'access');const result=await reconcile(actor);return json({ok:!result.failures.length,...result},result.failures.length?503:200);
   }
   if(request.method==='POST'&&path==='/self-test-storage'){
    const operation=request.headers.get('Idempotency-Key')||'';if(!uuid(operation))throw new RecipeError('recipe_operation_required',400);
    let state=await rpc(actor,'probe_prepare',operation);
    if(state.phase==='reserved'){
     const pixel=Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6npsAAAAASUVORK5CYII='),c=>c.charCodeAt(0));
     await uploadFile(state,pixel,{bytes:68,sha256:'77c3949807798b0e8864ddf99083c7bff544007cd8f62b344e9efe4e55086c35',content_type:'image/png'});
     state=await rpc(actor,'probe_uploaded',operation);
    }
    if(state.phase==='committed'){await cleanup(actor,operation);state=await rpc(actor,'complete',operation)}
    if(state.phase!=='completed')throw new RecipeError('recipe_probe_incomplete');
    return json({ok:true,storageCleanupVerified:true,operationId:operation});
   }
   const operationMatch=path.match(/^\/operations\/([0-9a-f-]{36})\/(resume|cancel)$/i);
   if(request.method==='POST'&&operationMatch&&uuid(operationMatch[1])){
    if(operationMatch[2]==='cancel'){const state=await rpc(actor,'cancel',operationMatch[1]);if(state.phase==='completed')return json({...mutationResult(state),phase:state.phase});if(state.phase==='committed')throw new RecipeError('recipe_material_operation_pending');return json({ok:true,phase:state.phase})}
    return json(mutationResult(await resume(actor,operationMatch[1])));
   }
   const route=path.match(/^\/admin\/recipes\/(bar|kitchen)(?:\/([A-Za-z0-9_-]{1,96}))?$/);
   if(!route||!['POST','PATCH','DELETE'].includes(request.method))throw new RecipeError('recipe_route_not_found',404);
   if((request.method==='POST'&&route[2])||(request.method!=='POST'&&!route[2]))throw new RecipeError('recipe_identity_invalid',400);
   const operation=request.headers.get('Idempotency-Key')||'';if(!uuid(operation))throw new RecipeError('recipe_operation_required',400);
   const parsed=await parseMutation(request,route[1],route[2]||null,operation);
   let state=await rpc(actor,'prepare',operation,parsed.request);
   if(state.phase==='reserved'){
    if(parsed.data&&parsed.photo)await uploadFile(state,parsed.data,parsed.photo);
    state=await rpc(actor,'commit',operation);
   }
   if(state.phase==='committed'){await cleanup(actor,operation);state=await rpc(actor,'complete',operation)}
   return json(mutationResult(state));
  }catch(error){
   if(error instanceof RecipeError)return json({ok:false,error:error.code},error.status);
   return json({ok:false,error:'recipe_operation_incomplete'},503);
  }
 };
}
