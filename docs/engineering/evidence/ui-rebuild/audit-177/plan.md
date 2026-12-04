# Local Staff UI Audit — 4 December 2026, Run 177

Scope selected by the caller: “continue with the remaining UI pages one by one using fake data” and “keep database/API integration and hosting for later.” The ongoing all-staff-UI goal selects baseline feature families plus changed UI seams. This is a bounded feature-family audit, not a claim that every parameter/state on every route is tested.

## Resolved target and discovery

- Personal checkout: /Users/jgoyal1510/Desktop/Jayant Goyal/Personal/GitHub/rikuj; same current checkout, no new branch/worktree/chat.
- Instance: boot owned local @rikuj/care-web dev server on http://127.0.0.1:3191; no running owned server at audit start.
- Prior AUTOQA.md: none found. New docs/AUTOQA.md records the reusable local UI baseline, subject to later user instructions.
- Sources: AGENTS.md; package.json; apps/care/web/package.json; docs/engineering/README.md; docs/product/implementation-checklist.md UI-01–UI-09; docs/applications/web-design-coverage.md; central config/navigation.ts and config/pages; fake features/access/login-page.tsx and workspace profiles.
- Actual application source witness: recovery ref refs/checkpoints/ui-expansion-176-2026-12-04 at 0437a4816b279e5fe2f3d30dd3c4506f03b43225. Actual branch HEAD is older; do not present it as containing the uncommitted UI.
- Diff baseline: merge-base HEAD origin/main, 6aa261605c84c36273fe69bc6ab1ca3d95a672af. Includes 72 tracked changed paths plus 1,220 relevant untracked paths, 1,292 unique UI/contracts/values/tests paths. Exact inventory: autoqa-evidence/diff-inventory.json. Read current diff/owners before each case; historical evidence is context, not a fresh run verdict.
- Root README's earlier foundation/patient-pending wording is stale relative to current UI source and active checklist; code and current scoped evidence govern the audit.
- Before instance: none (no base instance). Do not switch/stash branches or boot a second server to manufacture comparison images.

## Boundaries and budget

- Maximum 120 minutes for this bounded audit; at budget, record untouched rows UNTESTED and continue the UI goal from concrete findings, not an all-green claim.
- External jobs: zero. Real Auth, hosted/local DB activity, API integration, migrations, real payments/clinical actions, sending/sharing, hosting and other audience apps excluded.
- At most 24 new top-level fictional browser records, one tiny local test file, one temporary targeted error probe. Prefer existing fictional records for read-only traces. Record exact created IDs and retain them unless a normal reversible archive is explicitly exercised; no wholesale storage resets or deletion of other examples.
- One owned background IAB tab at a time. Desktop 1440 × 1000 and narrow 390 × 844; preserve user's tabs/foreground. Restore Anjali/North and viewport after checks.
- Serial build/test work; two unit workers while workstation resources are constrained. Never stop unrelated processes. Poll jobs to a terminal state, max 10 minutes each; no blocking wait over 60 seconds.
- No agent session/child-dispatch system is under test; turn/child-count session-sensitive rules do not apply to these browser-local domain records. New domain objects must start with their own empty history, captured before actions.
- UI failures get one app/environment/check diagnosis. Keep the witnessed failure even if later fixed; capture current before/after for fixes and rerun the exact failing path. No DB/API/hosting work to fix a UI audit.

## Selected inventory

### BASE — 15 items

- B01: Package dev command → /login — Boot one owned server; local sign-in route responds 200.
- B02: /login → Continue → organisation/clinic and bottom account menu — Default Anjali/North; role/site changes show their own shell.
- B03: Directories → Services And Procedures → General Consultation — Open actual scoped directory entry and history.
- B04: Administration → Rates And Funding / Schedules And Calendars — Trace original tariff versus revision and dated session/bookings.
- B05: Patients → Register Patient — Create one fictional Arpita Sen with unknown DOB, then edit/contact review.
- B06: Scheduling → Appointments / Arrivals — Future booking change/cancel plus independent current walk-in for Arpita.
- B07: Doctor → Consultations → Arpita → Start / Draft / Treatment Plan — Save a fictional note draft and linked future plan; inspect history.
- B08: Arpita → Documents / Requests; Records sharing/correction queues — Upload one tiny fictional document; patient request and doctor response.
- B09: Diagnostics → Laboratory Requests / Imaging Reporting — Trace supplied request/item/specimen/report-version and imaging source context.
- B10: Pharmacy And Stock / Purchasing → existing source holding and request — Trace held stock, movements/count context and purchase source history.
- B11: Hospital → Admissions → Sanjay; nursing and conditional care sidebars — Open same stay/care/medicine/discharge and documentary specialist contexts.
- B12: Finance → Collections → Sanjay; related source claim/refund/settlement — Trace original 5,000 and evidenced 4,800 plus separate source requests.
- B13: People / Facilities And Services / Home Services — Trace one engagement, responsibility, source handover and equipment account.
- B14: Reports → Management Overview → metric → matching report → Save View — Apply range and inspect filtered rows, archive/restore own saved selection.
- B15: Sidebar, Notifications, My Work, account menu and narrow layout — Keyboard search/resize/collapse, task link and message/read state.

### DIFF — 9 items

- D01: Patient/stay/collection links followed by clinic switch or unknown record — Actual patient/source guard and unavailable direct context.
- D02: Patient Clinical History / consultation Actions → investigation/prescription/work/plan capture — Trace four source hints and invalid cross-patient context.
- D03: Patient or queue toolbar: Search, Columns, Group By, Density, Rows Per Page — Use readable values, page/filter and restore presentation controls.
- D04: Overview date inputs / date query / metric link / saved report — Valid, draft, invalid/repeated dates and Back selection.
- D05: Search Pages and legacy connection detail URL under Anjali/doctor — Grouped metadata search, dirty guard and allowed/denied alias navigation.
- D06: Controlled local throw on only the newly created fictional patient route — Observe real error boundary/retry then restore original bytes and reopen.
- D07: Existing collection-local and my-day-projection tests via declared Vitest — Fresh ownership/departure/mismatched-patient regression output.
- D08: Declared test/metadata/boundary commands — Fresh unit/type/lint/route and architecture output at audited source state.
- D09: Remaining parameterized/exception permutations in 1,292 changed relevant paths — Explicitly not exhaustive in this bounded first audit.

## Execution matrix

| Row | Source | Disposition | Modality | Traced entry point | Check | Pass criterion | Planned witness |
|---|---|---|---|---|---|---|---|
| B01 | BASE | SMOKE | CLI | Package dev command → /login | Boot one owned server; local sign-in route responds 200 | Ready log and HTTP 200 | autoqa-evidence/b01-witness.md / image or log |
| B02 | BASE | DEEP | UI | /login → Continue → organisation/clinic and bottom account menu | Default Anjali/North; role/site changes show their own shell | Visible context and role/site-safe navigation | autoqa-evidence/b02-witness.md / image or log |
| B03 | BASE | SMOKE | UI | Directories → Services And Procedures → General Consultation | Open actual scoped directory entry and history | Correct name, fields, version/context and Back | autoqa-evidence/b03-witness.md / image or log |
| B04 | BASE | DEEP | UI | Administration → Rates And Funding / Schedules And Calendars | Trace original tariff versus revision and dated session/bookings | Old version retained; source/effective dates distinct; linked booking intact | autoqa-evidence/b04-witness.md / image or log |
| B05 | BASE | DEEP | UI | Patients → Register Patient | Create one fictional Arpita Sen with unknown DOB, then edit/contact review | One actual patient, exact entered values, unknown date preserved, history attributable | autoqa-evidence/b05-witness.md / image or log |
| B06 | BASE | DEEP | UI | Scheduling → Appointments / Arrivals | Future booking change/cancel plus independent current walk-in for Arpita | Booking history retained; one correctly routed attendance; no second patient | autoqa-evidence/b06-witness.md / image or log |
| B07 | BASE | DEEP | UI | Doctor → Consultations → Arpita → Start / Draft / Treatment Plan | Save a fictional note draft and linked future plan; inspect history | Same patient/attendance/consultation; no inferred completed work or charge | autoqa-evidence/b07-witness.md / image or log |
| B08 | BASE | DEEP | UI | Arpita → Documents / Requests; Records sharing/correction queues | Upload one tiny fictional document; patient request and doctor response | Exact patient/file/conversation; no actual external disclosure or authority inferred | autoqa-evidence/b08-witness.md / image or log |
| B09 | BASE | SMOKE | UI | Diagnostics → Laboratory Requests / Imaging Reporting | Trace supplied request/item/specimen/report-version and imaging source context | Exact patient/source/version; receipt is not clinical review or repeated work | autoqa-evidence/b09-witness.md / image or log |
| B10 | BASE | DEEP | UI | Pharmacy And Stock / Purchasing → existing source holding and request | Trace held stock, movements/count context and purchase source history | Holdings/units/approval/source issue remain distinct; no inferred supply/credit | autoqa-evidence/b10-witness.md / image or log |
| B11 | BASE | SMOKE | UI | Hospital → Admissions → Sanjay; nursing and conditional care sidebars | Open same stay/care/medicine/discharge and documentary specialist contexts | Actual patient/stay/version; no fabricated admission/procedure/birth/compatibility | autoqa-evidence/b11-witness.md / image or log |
| B12 | BASE | DEEP | UI | Finance → Collections → Sanjay; related source claim/refund/settlement | Trace original 5,000 and evidenced 4,800 plus separate source requests | Discrepancy/history remain; no duplicate collection, patient debt or posting inferred | autoqa-evidence/b12-witness.md / image or log |
| B13 | BASE | DEEP | UI | People / Facilities And Services / Home Services | Trace one engagement, responsibility, source handover and equipment account | Same scoped owner/history; assignment is not attendance, supply or actual care | autoqa-evidence/b13-witness.md / image or log |
| B14 | BASE | DEEP | UI | Reports → Management Overview → metric → matching report → Save View | Apply range and inspect filtered rows, archive/restore own saved selection | Cohort/count matches; unknown balances stay unknown; selection history survives | autoqa-evidence/b14-witness.md / image or log |
| B15 | BASE | DEEP | UI | Sidebar, Notifications, My Work, account menu and narrow layout | Keyboard search/resize/collapse, task link and message/read state | No context leak, reachable action, visible focus, narrow page without document overflow | autoqa-evidence/b15-witness.md / image or log |
| D01 | DIFF | DEEP | UI | Patient/stay/collection links followed by clinic switch or unknown record | Actual patient/source guard and unavailable direct context | No out-of-scope record heading; old history is not rewritten | autoqa-evidence/d01-witness.md / image or log |
| D02 | DIFF | DEEP | UI | Patient Clinical History / consultation Actions → investigation/prescription/work/plan capture | Trace four source hints and invalid cross-patient context | Exact scoped source preselected; invalid context unavailable; cancelling creates nothing | autoqa-evidence/d02-witness.md / image or log |
| D03 | DIFF | DEEP | UI | Patient or queue toolbar: Search, Columns, Group By, Density, Rows Per Page | Use readable values, page/filter and restore presentation controls | Correct subset/order/page; generated IDs not mandatory content; full source text accessible | autoqa-evidence/d03-witness.md / image or log |
| D04 | DIFF | DEEP | UI | Overview date inputs / date query / metric link / saved report | Valid, draft, invalid/repeated dates and Back selection | No misleading default figures; valid range restored; record counts separate from money | autoqa-evidence/d04-witness.md / image or log |
| D05 | DIFF | DEEP | UI | Search Pages and legacy connection detail URL under Anjali/doctor | Grouped metadata search, dirty guard and allowed/denied alias navigation | Same permitted destinations; no record placeholder; discard is explicit | autoqa-evidence/d05-witness.md / image or log |
| D06 | DIFF | DEEP | UI | Controlled local throw on only the newly created fictional patient route | Observe real error boundary/retry then restore original bytes and reopen | Visible error/retry at record/narrow placement; restored normal page; no probe remains | autoqa-evidence/d06-witness.md / image or log |
| D07 | DIFF | DEEP | CLI | Existing collection-local and my-day-projection tests via declared Vitest | Fresh ownership/departure/mismatched-patient regression output | Exact targeted cases pass without source-history mutation | autoqa-evidence/d07-witness.md / image or log |
| D08 | DIFF | SMOKE | CLI | Declared test/metadata/boundary commands | Fresh unit/type/lint/route and architecture output at audited source state | All checks pass; logs capture arithmetic; no DB commands | autoqa-evidence/d08-witness.md / image or log |
| D09 | DIFF | UNTESTED | — | Remaining parameterized/exception permutations in 1,292 changed relevant paths | Explicitly not exhaustive in this bounded first audit | Inventory retained; no blanket workflow/route PASS from file existence | autoqa-evidence/d09-witness.md / image or log |

## Coverage arithmetic

15 BASE + 9 DIFF = 24 inventory items and 24 rows. D09 is explicitly UNTESTED from planning; 23 executable rows. No result has been assigned yet. Static coverage of 656 mounted patterns is a separate contract check, not 656 witnessed UI workflows.
