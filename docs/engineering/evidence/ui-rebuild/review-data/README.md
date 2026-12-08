# Connected Review Dataset — 4 December 2026

Jayant requested populated fake-data pages for people opening the temporary Vercel review URL. This increment fills the existing staff UI rather than connecting a database, adding new modules or resuming the entire paused UI audit.

## Coverage

The fixture builders under `apps/care/web/src/features/review-data/` use each existing repository's typed state and input validators. The baseline has **3,627 top-level records and registration-history entries**, with nested items, versions and activity accounts in addition. A fresh browser receives 180 additional fictional patients across North Clinic, Jaipur Hospital and Riverbend, alongside the existing 44 patient fixtures. The connected examples include:

| Records | Fresh baseline count |
| --- | ---: |
| Patients | 224 |
| Appointments | 181 |
| Recorded attendances | 133 |
| Consultations and treatment plans | 95 each |
| Claim sources, bill drafts, charge drafts and collections | 72 each |
| Supporting documents | 180 |
| Stock holdings and purchasing requests | 36 each |
| Hospital cases, including the original recommendation | 29 |
| Additional personnel, engagements and assignments | 36 each |

Other populated owners cover investigations; laboratory requests/material/work/report accounts; imaging; draft/issued prescription examples and pharmacy preparation/collection; funding arrangements/cases; refund and settlement requests; conversations and follow-up; referral/transport/home-service work; equipment, facilities, linen, waste and dietary coordination; incidents/grievances; staff attendance/payroll input; sterile sets/packs/cycles/dispositions; connection/delivery exceptions; templates, record preservation, correction/sharing requests; saved report views and period reviews. Existing blood-centre and mortuary examples remain. Empty registration-review notes/read receipts/preferences can still be legitimate: their primary work is derived or created by the reviewer.

Statuses distinguish requests, acceptance, drafts, signed notes, pending evidence, recorded source decisions and unresolved differences. A sourced claim/collection/refund record is not a real submission, posting or bank movement. Future plan items do not become performed care. Conditional specialist examples describe coordination rather than fabricated completed treatment.

## Installation and preservation

The workspace installs examples before exposing its ready state. A versioned marker prevents repeat installation; fixed high-range references avoid the original interactive examples. Missing records are added by identity while existing records, version history, command receipts and personal choices win. Per-store and per-organisation allocation counters advance beyond the installed references. A second installation does not duplicate rows or reset edits.

The complete serialized example-state payload is tested below 2.2 million characters, leaving headroom within typical browser storage limits. A failed persistent write keeps the current tab usable in memory and does not falsely mark the dataset installed on disk. This is browser-local example persistence, not a replacement for backend durability. A reviewer can still exhaust storage by adding enough records or attachments.

Attachments have real built-in plaintext content with matching size and SHA-256 and do not depend on a file previously uploaded on localhost. Their contents explicitly identify them as fictional; no implementation labels or warning banners were added to normal page headings.

Every visitor receives the same baseline fixtures. Their subsequent edits remain in their own browser/origin; this increment does not synchronise work between reviewers or transfer existing localhost records to Vercel. Refresh the deployed application after rollout; existing user changes are preserved.

## Validation

Focused checks cover deterministic generation and storage budget, primary-store population, patient/site linkage, attendance-to-consultation and work-to-charge-to-bill relationships, issued-instruction linkage, demographic uncertainty and varied workflow states, exact file content/hash, idempotent non-destructive installation/counters, and storage-quota fallback.

Local browser witnesses: North My Day shows 118 patients, 68 appointments for the configured day, 10 waiting and 15 unsigned notes. Claims change from 36 North rows to 24 Jaipur rows and back to 36 without refresh. A claim opens its named patient context. Treatment Plans shows 57 North records. Documents shows 90 North records before and after refresh. Console errors were absent on these inspected paths. The browser download waiter did not confirm a download; exact built-in attachment bytes were checked separately in the unit test, so no successful browser-download claim is made.

Full local validation passed: 659 tests across 124 files, type contracts, lint, boundary checks (7 workspaces / 1,641 source modules), 30 catalogue pins, production build, typecheck and documentation links. All heavy commands used the shared laptop resource queue. Deployed fresh-visitor verification follows rollout. The previous broader audit 177 remains partial; this increment does not mark its other cases complete.

## Deployed Verification

Code commit `b14357687505af2b7198ca6e3d1cf9278db4877a` deployed successfully on Vercel on 4 December 2026 (deployment `dpl_D2qBE6vMw12nwbUXvSjHsqpy9GXp`, Ready, build duration 1m35s). A newly generated deployment origin showed Welcome Back, then automatically populated North My Day: 118 patients, 68 configured-day appointments, 10 waiting and 15 unsigned notes. Claims showed 36 North records and pagination advanced to page 2. Switching to Riverbend showed 12 distinct records; refresh retained Riverbend context and those 12 rows. Browser console errors were absent. The stable [review URL](https://rikuj-care.vercel.app) was separately opened and showed the same populated North My Day. Existing user tabs were left intact.

The payload-generation test reports 3,627 top-level records/history entries and checks its size budget. Six new focused tests pass; the full 659-test suite and production build passed locally, and Vercel independently completed its build. No hosted database, API, migration, real authentication or live action was involved.

## Shared URL Recheck — 7 December 2026

The existing stable review URL was opened in a new background tab, using the regular Anjali Sharma account entry. Automatic installation produced North Clinic My Day with 118 patients, 68 configured-day appointments, 10 waiting and 15 unsigned notes. Sidebar navigation showed 36 claims, 90 documents and 18 laboratory requests, with named patient links and pagination. No console errors were captured on these inspected paths. This is a bounded verification of the already-deployed dataset, not a new deployment or proof that every destination was inspected. The six dataset tests were rerun locally and passed, covering deterministic volume/storage budget, connected references, varied states, attachment bytes and non-destructive installation.

## Later Home Allocation Refinement — Increment186

[Source-chain review](../home-allocation-review-186/README.md) corrects newly generated home allocations to use available field accounts, accepted scheduling requests and agreed arrangements. Sites without a field account retain intake/enquiries without fabricated allocations. Existing installed browser examples and edits remain untouched; affected allocations now expose review indicators and the existing source correction path. Earlier dataset counts/deployment receipts remain historical, not a new deployment.
