// Temporary, snapshot-scoped migration transport. No application CRUD or secrets export.
const PROJECT_URL = 'https://oltbkrvernfgymxtsfys.supabase.co';
const BUCKET = 'bfstaff-recipe-originals';
const MAX_BYTES = 16 * 1024 * 1024;
type Env = { url: string; serviceKey: string };
type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;
const digest = async (data: Uint8Array) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data as BufferSource)), n => n.toString(16).padStart(2, '0')).join('');
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {status, headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});

async function bounded(response: Request | Response) {
  if (Number(response.headers.get('content-length')) > MAX_BYTES) throw new Error('file_too_large');
  const reader = response.body?.getReader();
  if (!reader) return new Uint8Array();
  const chunks: Uint8Array[] = []; let size = 0;
  try {
    while (true) {
      const {value, done} = await reader.read();
      if (done) break;
      size += value.length;
      if (size > MAX_BYTES) { await reader.cancel(); throw new Error('file_too_large'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const result = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { result.set(chunk, offset); offset += chunk.length; }
  return result;
}

export function createMigrationHandler(env: Env, fetcher: Fetcher = fetch) {
  return async function handle(request: Request): Promise<Response> {
    try {
      if (env.url.replace(/\/$/, '') !== PROJECT_URL || !env.serviceKey) return json({error:'migration_not_configured'},503);
      if (!['POST','GET'].includes(request.method)) return json({error:'method_not_allowed'},405);
      const token = request.headers.get('X-Migration-Token') || '';
      if (token.length < 32 || token.length > 512) return json({error:'migration_forbidden'},403);
      const url = new URL(request.url), sha = url.pathname.split('/').pop() || '';
      if (!/^[0-9a-f]{64}$/.test(sha)) return json({error:'file_identity_invalid'},400);
      const data = request.method === 'POST' ? await bounded(request) : null;
      const size = data ? data.length : Number(url.searchParams.get('bytes'));
      if (!Number.isSafeInteger(size) || size <= 0 || size > MAX_BYTES) return json({error:'file_size_invalid'},400);
      if (data && await digest(data) !== sha) return json({error:'source_checksum_mismatch'},409);
      const headers = {apikey:env.serviceKey, Authorization:`Bearer ${env.serviceKey}`};
      const call = (path: string, init: RequestInit = {}) => fetcher(PROJECT_URL + path, {...init,signal:AbortSignal.timeout(25000)});
      const rpc = (name: string) => call('/rest/v1/rpc/'+name,{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({p_token:token,p_sha:sha,p_size:size})});
      const authorized = await rpc('bfstaff_migration_authorize_upload');
      if (!authorized.ok) return json({error:'migration_forbidden'},403);
      const target = await authorized.json();
      if (target.bucket !== BUCKET || target.path !== sha || target.sha256 !== sha || Number(target.bytes) !== size) return json({error:'migration_ledger_mismatch'},409);
      const readStored = async () => {
        const response = await call(`/storage/v1/object/authenticated/${BUCKET}/${sha}`,{headers});
        if (response.status === 404) return null;
        if (response.status === 400) {
          const failure = await response.json().catch(() => null);
          // Some Storage releases wrap a missing object in HTTP 400.
          // Authentication, bucket and other 400 errors must still fail closed.
          if (String(failure?.statusCode) === '404' &&
              ['not_found','not found'].includes(String(failure?.error).toLowerCase()) &&
              String(failure?.message).toLowerCase() === 'object not found') return null;
        }
        if (!response.ok) throw new Error('storage_read_failed');
        const bytes = await bounded(response);
        if (bytes.length !== size || await digest(bytes) !== sha) throw new Error('storage_checksum_mismatch');
        return bytes;
      };
      let stored = await readStored();
      if (!stored && data) {
        // No upsert or deletion. A lost response is reconciled by downloading the object.
        try { await call(`/storage/v1/object/${BUCKET}/${sha}`,{method:'POST',headers:{...headers,'Content-Type':target.contentType,'x-upsert':'false'},body:data as BodyInit}); }
        catch { /* A successful upload may have lost its response; verify below. */ }
        stored = await readStored();
      }
      if (!stored) return json({error:'storage_object_missing'},503);
      if (request.method === 'GET') return new Response(stored as BodyInit,{headers:{'Content-Type':target.contentType,'Cache-Control':'no-store','X-Content-SHA256':sha}});
      const confirmed = await rpc('bfstaff_migration_confirm_upload');
      if (!confirmed.ok) return json({error:'migration_confirmation_pending'},503);
      return json({ok:true,sha256:sha,bytes:size,storageDownloadVerified:true});
    } catch (error) {
      const code = error instanceof Error ? error.message : '';
      if (code === 'file_too_large') return json({error:code},413);
      if (code === 'storage_checksum_mismatch') return json({error:code},409);
      // Never return upstream bodies, headers, credentials or exception details.
      return json({error:'migration_incomplete'},503);
    }
  };
}
