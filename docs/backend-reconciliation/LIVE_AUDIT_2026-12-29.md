# Backend reconciliation — live audit (2026-12-29)

## Scope and safety

Read-only inspection of Supabase project `oltbkrvernfgymxtsfys`, GitHub branch `redesign/r40.7-warm-hall-v3`, deployed Edge Functions and repository CI. No production schema, data, Storage objects, secrets, Edge Function deployments, Vercel aliases or DNS were changed.

## Live project

- Supabase project: `beerfactory-staff-portal`, `eu-central-1`, PostgreSQL 17.6.1, status `ACTIVE_HEALTHY`.
- Applied migration ledger: 88 entries, latest `20261116075724_bfstaff_supabase_recipe_runtime`.
- Active Edge Functions: 11.
- Private Storage buckets include `knowledge-media` and `bfstaff-recipe-originals`.
- Recipe data schemas exist: `bfstaff_nocodb` and `bfstaff_recipes`.
- Every inspected table in `public`, `bfstaff_nocodb`, and `bfstaff_recipes` has RLS enabled.
- `bfstaff_nocodb` and `bfstaff_recipes` have no USAGE grant to `anon` or `authenticated`; their tables have no client policies. This is consistent with server-only access, but service-role RPC/function paths still need end-to-end verification.
- The exposed `public` schema has RLS enabled on all inspected tables. Some tables intentionally have no direct policies and should be accessed only through guarded RPCs.

## Repository branch and CI

- `main` is at r40.6.
- `redesign/r40.7-warm-hall-v3` is 18 commits ahead and 0 behind `main` at the audit start.
- CI workflow runs `npm ci`, `typecheck`, `test`, `test:retention`, and `build`.
- The last historical CI run before this audit was successful.
- Restoring the two missing deployed Edge Function source trees below triggered fresh CI runs. The first two completed successfully; remaining runs were still in progress at the time of this document. Do not treat the whole batch as green until the latest head SHA has a successful run.

## Migration ledger drift — release blocker

The live ledger has 88 migrations; the repository contains 53 SQL files in `supabase/migrations/`.

37 live migration names have no matching file in that directory:

```text
20260915075705_create_beerfactory_core_schema
20260915075715_harden_role_helper_permissions
20260915075727_revoke_internal_rls_helper_execute
20260915075747_move_rls_helpers_private
20260915083152_make_personal_code_hash_nullable_for_auth_bootstrap
20260915085215_add_staff_recovery
20260915090821_add_staff_recovery_security
20260915090832_add_recovery_rate_limits
20260915090845_allow_recovery_hash_helpers_service_only
20260915091615_complete_staff_recovery_rpc
20260916054436_fix_recovery_rate_limit_digest_schema
20260916100055_add_personal_code_hashing
20260916100211_add_personal_code_recovery_rpc
20260916100248_stabilize_personal_code_recovery_rate_key
20260916154107_lock_down_public_pin_hash_functions
20260916154113_restrict_recovery_rpc_to_anon
20260916172525_add_staff_profile_fields
20260918130611_recipe_governance_audit_log
20260918132925_quiz_attempts_persistence_v2
20260918133220_training_progress_unique_user_article
20260918133339_structured_shift_handover
20260918133356_handover_column_privileges
20260918144815_admin_delete_staff_user
20260918145708_shift_workflow_v2
20260918145906_shift_workflow_local_date_v3
20260918150247_rls_and_index_hardening_r37
20260919161829_fix_private_role_helper_execute_permissions
20260928094434_add_staff_feed_v1
20260928095248_enable_feed_acknowledgements_realtime
20260928134521_add_parallel_shift_closing_and_window_summary
20260928135208_set_position_shift_summary_cron_0300
20260928135336_harden_feed_shift_followup
20260928141847_refine_parallel_shift_closing_and_summary
20260928152044_add_sunday_general_cleaning_foundation
20261014195242_bfstaff_r406_backup_before_independent_tickets
20261115204807_stage_bfstaff_nocodb_snapshot
20261116075724_bfstaff_supabase_recipe_runtime
```

Additional inconsistencies:
- Repository has two migration files whose names are not in the live ledger: `20260924182000_add_profile_position_shift_window_limit.sql` and `20261016221500_r406_attestation_save_safeupdate_fix.sql`. They may be stale, superseded or intentionally unapplied; do not apply without reviewing their SQL and current live definitions.
- Three migration names exist in both places but use different versions:
  - DB `20260928170742_bfstaff_feed_shift_megapack`; repo `20260928230000_bfstaff_feed_shift_megapack.sql`
  - DB `20261014195301_attestation_independent_tickets_v3`; repo `20261012120000_attestation_independent_tickets_v3.sql`
  - DB `20261017191535_r406_delete_attestation_tickets_v4_6`; repo `20261017080000_r406_delete_attestation_tickets_v4_6.sql`

Do not run `supabase db push`, replay migrations, edit the live migration ledger, or invent SQL to fill these gaps. Some older SQL may survive in docs/patches or historical commits, but the live ledger and the current migration directory are not a reproducible pair. Recover reviewed source where it exists; for genuinely lost history, create a separately reviewed baseline/schema snapshot and a documented adoption strategy for a clean environment.

## Deployed Edge Function source recovery

Two active deployed functions had no source directory in the branch. Their exact deployed source files were retrieved from Supabase and committed into the working branch without redeployment:

- `supabase/functions/bfstaff-migration-transfer/{index.ts,handler.ts,deno.json}`
  - deployed version 1
  - `verify_jwt=false`; handler uses a snapshot-scoped migration token and database authorization RPC
  - explicitly temporary transport; no application CRUD or secrets export
- `supabase/functions/bfstaff-recipes/{index.ts,handler.ts,deno.json}`
  - deployed version 1
  - `verify_jwt=false`; handler validates the bearer session against Supabase Auth and uses a service-only transactional RPC
  - signed private-bucket URLs and a cleanup/reconciliation path

The source recovery commits are on this branch only. These are source backups, not a deployment. Do not deploy either function from the repository until its source, SQL dependencies, environment configuration and tests are reviewed.

The deployed `staff-login` v9 files (`index.ts`, `name-identity.ts`, `rate-limit.ts`, `deno.json`) were compared byte-for-byte with the working branch and all four match.

The deployed function inventory also includes `staff-login-qa`; treat it as QA-only until its callers and purpose are confirmed.

## Attestation read-only preflight

The repository's existing read-only preflight was executed against live Supabase. It returned 335 questions (328 active, 3 archived, 4 deleted), 349 question revisions, 34 quiz attempts, 4 active canonical tickets, 0 draft tickets, 0 unknown active tickets, 0 invalid ticket totals, 0 missing topic groups, 0 repeated groups across topics, and confirmed the v3 bank RPC is installed. The SQL file's opening comment still says one Bistro draft is expected; live currently has only the four canonical active categories (bar, kitchen, service, wine), so that comment is stale and should be reconciled with the intended ticket plan before the next content release.

## Supabase findings requiring review

Current Supabase issues report has no critical security findings. Warnings:
- Leaked-password protection disabled.
- 43 `SECURITY DEFINER` functions callable by authenticated users.

A direct privilege inventory confirms these functions are not callable by `anon`, but many are intentionally callable by authenticated users as application RPC endpoints. This is not a reason to revoke them in bulk. Review their authorization predicates, ownership checks, search paths and grant history individually. The private recipe schemas are not exposed through schema USAGE to browser roles.

## Recipe data snapshot observed

The live database contains:
- `bfstaff_nocodb`: 7 tables; snapshot includes 226 records, 296 files, 510 file references, 27 artifacts, 2 sources, 1 snapshot and 1 upload session.
- `bfstaff_recipes`: 7 tables; 226 recipe rows, 340 photo rows, 297 file rows, 2 operations, 1 configuration row and 1 cleanup job.
- Stable source reconciliation was run read-only: all 226 NocoDB records match all 226 Supabase recipe rows by source + record ID; 0 source records are missing and 0 Supabase rows are extra.
- The snapshot's expected photo-reference set and live photo-reference set match exactly (0 missing and 0 unexpected); there are 340 expected references across original/card-cover/small/tiny variants, including 85 original-photo links.
- Storage metadata shows 296 objects, 296 ready recipe-file rows and 296 verified source-file rows; 0 referenced files are missing from Storage and 0 bucket objects lack ready metadata. This verifies metadata/path coverage, not byte-level SHA-256 of every downloaded object.
- Recipe configuration currently has `write_ready=false`, `cleanup_ready=true`, `ever_writable=false`; both seed operations are completed and the one cleanup job is completed. This is a staged import, not an activated write cutover.
- The current app still routes recipe GETs and admin mutations through the Cloudflare Worker (`config.recipeApiBase` → `/menu` and `/admin/recipes/*`); the Worker uses the existing NocoDB source. The new `bfstaff-recipes` Edge Function is not referenced by the app or Worker source. Do not infer that recipes have switched to Supabase just because the rows and photos were imported.
- Next compare normalized recipe fields and byte-level checksums through a controlled server-side verification path, confirm Worker/NocoDB writes are serialized and recoverable, then implement a tested read/write routing cutover with a rollback switch.

## Recipe routing evidence

The r40.7 app config still points `recipeApiBase` at the Cloudflare Worker (same-origin `/api/recipes` on Vercel, with direct Worker fallback). `loadRecipes()` fetches `/menu` from that base; `recipe-admin-api.ts` sends create/update/archive/delete to the same Worker under `/admin/recipes/*`. A repository code search found no reference to the `bfstaff-recipes` Edge Function URL or slug in the app/Worker. Therefore the imported Supabase recipe schema is staged and not the current app's source of truth.

## Next work sequence

1. Recover and review the 36 missing migration sources from repository history, release receipts and docs. For the two November recipe migrations, reconstruct a complete schema/function/trigger/index/grant snapshot from live catalog metadata if original SQL cannot be recovered. Never rewrite historical ledger entries.
2. Build a deterministic schema diff for the live database against the recoverable source; include functions, triggers, indexes, constraints, RLS policies, grants, cron jobs and Storage policies.
3. Audit all 11 deployed Edge Functions against repository sources and record version/hash/verify_jwt. Restore any other missing deployed source. Confirm every `verify_jwt=false` endpoint performs its own strong authentication.
4. Verify recipe cutover readiness: source-of-truth routing, 226-to-226 reconciliation, photo object existence and checksums, retries/idempotency, orphan cleanup, and a tested rollback path.
5. Run CI on the latest branch head and verify Vercel preview is built from that exact SHA. Test the portal's actual Supabase flows in a safe non-production environment.
6. Only then prepare a production release plan. Keep production on the current deployment until all release gates pass.

## Explicit non-actions

No production migrations, SQL writes, data updates, storage deletion, NocoDB mutation, Edge Function deployment, secret rotation, Vercel production promotion, or DNS changes were performed during this audit.
