# Security review — live Supabase and attestation integrity (2026-12-30)

## Scope and safety

Read-only review of the live Supabase project `oltbkrvernfgymxtsfys` and the current application source on `redesign/r40.7-warm-hall-v3`. No database, Auth settings, data, Storage objects, Edge Functions, Vercel aliases, or production routing were changed.

## Current security-advisor snapshot

- No critical security findings were returned by the current Supabase security checks.
- Leaked-password protection is disabled (one warning). Enable it in Auth settings after the owner confirms the intended password-reset/sign-up behavior.
- 43 `public` SECURITY DEFINER functions are executable by `authenticated`.
- None of those 43 functions is executable by `anon`.
- All 43 pin `search_path`.
- 41 contain a direct identity/role check or call a private authorization helper. The remaining two are compatibility wrappers:
  - `set_attestation_category_status` delegates to `set_attestation_category_status_v3`.
  - `set_attestation_question_status` delegates to `set_attestation_question_status_v3`.
  Both v3 targets enforce `private.attestation_is_admin()`.
- Conclusion: the linter warning is not evidence that these functions should be bulk-revoked. Keep the grants until each RPC's intended caller and authorization contract is mapped. Do not bulk-revoke or mass-convert SECURITY DEFINER functions.

## High-priority finding: attestation results are client-authoritative

**Status: confirmed in live SQL and current frontend source. This is an integrity weakness, not an authentication bypass.**

Evidence:

1. The live `public.get_attestation_bank_v3()` returns question snapshots containing `answers`. The underlying `private.attestation_v3_question_snapshot` includes the full `q.answers` JSON.
2. Current frontend validation in `src/features/attestation/attestation-data.ts` requires each answer to contain a boolean `correct` field. The browser therefore receives and can inspect the answer key; it also caches the bank for offline use.
3. Current `src/features/attestation/attestation-history.ts` sends values derived from the local result directly to `submit_attestation_attempt`, including:
   - `p_correct_answers: snapshot.correct`
   - `p_category_results.pass_percent: snapshot.passPercent`
   - the question and answer snapshot.
4. The live `public.submit_attestation_attempt` validates ranges and question revisions, but computes `score` and `passed` from the client-supplied correct-answer count and accepts a client-supplied pass threshold when it is between 50 and 100. It does not recompute correctness from submitted answer selections.
5. The live `public.attestation_question_versions` table contains 349 immutable question snapshots; all 349 include the question, answers array, and answer correctness keys. This is a viable source for server-side grading against the exact question revision, subject to a carefully tested implementation.

**Impact:** an authenticated active employee can alter the browser/local queued result or call the RPC directly and submit an inflated correct-answer count and a lower passing threshold. The database then stores a score/pass result based on those supplied values. This undermines the reliability of attestation as proof of knowledge, even though the employee can only submit for their own authenticated account.

**Recommended remediation design (do not deploy without isolated testing):**

1. Introduce a student-facing bank response that never returns answer correctness flags. Keep the answer key server-side.
2. Change the submission contract to accept selected answer IDs/indices, exact question IDs and revisions, and the attempt ID. Do not accept client-supplied `correct_answers`, `score`, `passed`, or `pass_percent` as authoritative inputs.
3. In a server-side RPC, load each exact immutable revision from `attestation_question_versions`, validate that the selected answer belongs to that question, calculate the score, and read the passing threshold from server-controlled settings.
4. Preserve current idempotency, offline outbox behavior, question snapshots, and history compatibility. Offline attempts should remain provisional until server-graded on sync; never treat a locally calculated score as a verified result.
5. Add negative tests proving that altered correct counts, altered thresholds, answer IDs from another question, missing revisions, and modified cached payloads cannot change the server grade. Add regression tests for reconnect/retry, duplicate sync, account changes, and archived/edited question revisions.

**Release gate:** do not represent attestation results as tamper-resistant or use them for consequential staff decisions until server-authoritative grading is implemented and tested.

## Other notes

- The existing attestation RPCs' authorization checks were inspected individually at the function-definition level. The two unguarded-looking status methods are wrappers around v3 methods that enforce the admin helper; no unauthenticated execution grant was found in the reviewed set.
- RLS-enabled tables with no direct policies remain a separate access-model review item. Do not add blanket policies; several are intentionally accessed only through guarded RPCs or server-only schemas.
- The latest branch CI run (run 36) completed successfully; all steps including typecheck, unit tests, retention tests and build passed.
- The latest Vercel Preview for commit `29dccb920c49e502e81c8fce807dd63ced33e6bf` is READY and returns HTTP 200. This is not a production deployment.

## Next safe steps

1. Build the server-authoritative grading change and tests on the feature branch only.
2. Obtain an isolated Supabase development environment and verify migration compatibility there. Creating a Supabase branch/project can incur cost; ask the owner to choose the organization and approve any quoted cost before creating one.
3. Re-run the attestation browser/SQL/offline tests and full CI, then verify the exact preview SHA.
4. Separately review the 43 RPC grant/authorization contracts and decide whether to enable leaked-password protection.
5. Keep production unchanged until the above gates pass.
