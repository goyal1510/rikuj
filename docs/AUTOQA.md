# Local Staff UI QA Baseline

Use the latest user instruction and [active checklist](product/implementation-checklist.md). This baseline does not authorize production operations or broaden a future task. Current selected unattended scope is the explicitly authorised local fictional staff-web UI, fake entry and shared controls; real Auth, DB/API integration, migrations, hosting, external sending and other audience apps remain deferred.

## Run

- Current personal checkout; preserve all local/untracked changes. No automatic new checkout or branch.
- Declared tools: Node 26.13.1 and pnpm 12.23.0. The Mac's project-local toolchain is under $HOME/.cache/rikuj-toolchain; do not replace system runtimes.
- From repository root: `pnpm --filter @rikuj/care-web dev --port 3191`. The package script uses the shared portable launcher, defaults to Webpack and 3,072 MiB Node old-space (unless the caller explicitly selects a limit), and binds 127.0.0.1. Wait for Ready before visiting localhost. If occupied, identify the owner; do not kill an unrelated process.
- UI-only entry needs no actual authentication/password. Do not print/read credential files to test the fake UI.
- Development .next and production .next-build remain separate. Stop only the owned dev process before a serial production build. Keep the installed memory-eviction/GC configuration intact for explicit Turbopack comparisons; it is not the default dev compiler.

## Entry and scope

- /login → Account → Continue; default Anjali Sharma/North Clinic. Doctor Dr Nandini Rao and nurse Kavita Menon are existing fake profiles. Available clinics and page visibility are finite fixture metadata, not real grants/RLS/SSO.
- Organisation/clinic selectors and account menu live in the sidebar. Restore Anjali/North after cases. Use only fake records; record IDs in evidence, not routine UI labels.
- Run browser actions through the available CUA tool; one temporary background tab at a time. Preserve the user's foreground/tabs. Default desktop 1440 × 1000, narrow 390 × 844; reset viewport and close owned tabs.

## Sources and checks

- Features/limits: [UI expansion queue](product/implementation-checklist.md#remaining-staff-ui--continuous-execution), [coverage catalogue](applications/web-design-coverage.md), [actual UI evidence](engineering/evidence/ui-rebuild/README.md), central config/pages/navigation and each feature owner.
- Build a fresh diff inventory including relevant untracked code. Current source often lives in uncommitted changes; record the actual recovery snapshot and never imply branch HEAD contains it.
- `pnpm test:unit --maxWorkers=2` (or four workers if capacity is available), `pnpm test:types`, `pnpm lint`, `pnpm boundaries:check`, `pnpm catalog:check`, `pnpm build`, `pnpm typecheck`; for changed docs, `python3 scripts/docs/check_docs.py`. Do not use `pnpm check` for UI-only QA because it includes database work.
- Run only checks justified by the changed scope. Keep builds serial, cap async jobs, capture pass/fail output, and do not raise timeouts to conceal a failure. A role-visible sidebar is not production authorisation proof.
- Every tested behaviour needs a fresh UI/log/response witness. A route file or historical passing receipt alone is not current workflow proof. Report untouched states as UNTESTED. No base instance is configured; do not manufacture before images with checkout changes or another server.

## Local evidence and recovery

Write plan/report and row evidence together in a task-specific /tmp scratch directory; reference final findings in the existing UI evidence owner. Retain known fictional examples unless normal reversible archive is explicitly part of a case. Record exact IDs and cleanup outcome; never reset all browser storage or discard other examples.

A targeted temporary fault probe must be restricted to a named fictional record, backed up before writing, removed immediately after the check and restored byte-for-byte. Never leave a fault route in the app. Expected injected development errors are distinct from unexpected console errors.

Wait for each recovery process to finish before editing any file. A yielded command is still running. Preserve actual HEAD/index, protected DB baseline and secrets; no push or hosting operation is part of this baseline.
