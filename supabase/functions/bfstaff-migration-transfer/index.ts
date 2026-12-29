import { createMigrationHandler } from './handler.ts';

Deno.serve(createMigrationHandler({
  url: Deno.env.get('SUPABASE_URL') || '',
  serviceKey: Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''
}));
