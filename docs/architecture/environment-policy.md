# Initial environment policy

Status: Jayant's explicit direction recorded on 30 November 2026. **Use one hosted Supabase project for development and production for now.** No project has been inspected, created, linked or modified by this documentation task, and its creation/existence is not assumed.

## One project, explicit changes

Do not create separate hosted development/staging/production projects or silently rename this requirement into a development-only project. The selected platform direction remains Supabase Free, Drizzle and multiple owned schemas. A custom schema is an ownership/access boundary, not another environment or an automatic grant policy.

Disposable local validation is compatible with one hosted project. Validate migrations and fixture/retry/access tests locally before a reviewed apply to the shared hosted target. A fresh local reset is never a command to reset the hosted project. Actual connection roles, project verification, grants/RLS, API exposure and the migration author/apply pipeline remain P1.5/P1.9/P3 decisions.

Application hosting and the hosted pilot are deferred outside current execution scope, as confirmed by Jayant on 1 December 2026. P8 remains future reference and resumes only on an explicit later instruction; completing local readiness does not trigger deployment. The separately authorised Supabase database setup remains in the execution plan. Creating a database project does not deploy the application and does not establish production readiness or clinical/privacy compliance.

## Before and after real use

While the system has only isolated fictional fixtures, capture which records/accounts belong to each test scenario and make cleanup bounded and explicit. Do not use a caller-provided `is_test` flag as a permission bypass or assume a broad delete is safe because the task is called a test.

Once real clinic records exist, all changes to the shared project preserve those records. Use reviewed, locally tested migrations and scoped test fixtures with an explicit recovery plan; no automatic drop/recreate, full reset or global seed cleanup. Revisit the environment arrangement before destructive/risky experiments or pilot expansion; the current decision does not require creating a second hosted project today.

Remote writes, actual Auth users, buckets, integrations and migrations require their own authorised operation and verification. This document records the environment arrangement, not blanket remote mutation permission.

[Decision register](../decisions/README.md) · [Implementation checklist](../product/implementation-checklist.md)

Execution update, 1 December 2026: the intended Rikuj project has now been verified and the structural baseline applied under explicit authorisation through Drizzle. [Hosted verification](database/platform/hosted-structure-verification.json) records the actual engine/target/history and disabled-access state. The Free-tier choice remains user-declared; plan entitlement/capacity is not certified by a successful connection or migration. This was database setup only; application hosting remains deferred.
