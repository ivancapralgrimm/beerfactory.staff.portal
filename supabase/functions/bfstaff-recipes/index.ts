import { createRecipeHandler } from './handler.ts';

declare const EdgeRuntime: { waitUntil(work: Promise<void>): void };

Deno.serve(createRecipeHandler({
 url:Deno.env.get('SUPABASE_URL')||'',
 anonKey:Deno.env.get('SUPABASE_ANON_KEY')||'',
 serviceKey:Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')||''
},fetch,(work)=>EdgeRuntime.waitUntil(work)));
