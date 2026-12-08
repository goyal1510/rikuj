# Local Staff UI Audit Resume — 7 December 2026

Head at start: `441542d`; the offering, purchasing and record-label fixes are local and uncommitted. This is continued local fictional staff-web work under the resumed goal. No database/API integration, migration, hosting, real authentication or live action occurred.

## Current Results

| ID | Source | Entry and check | Result | Witness / limit |
| --- | --- | --- | --- | --- |
| H1 | BASE | Owned dev server health and fake entry | PASS | [Health](autoqa-evidence/h1-health.txt), [entry](autoqa-evidence/h1-entry.md) |
| B06 | BASE | Schedules → configured session; book, reschedule, cancel; independent walk-in | PASS | [Booking and arrival](autoqa-evidence/b06-flow.md). Same booking retained 10:30 → 11:00 → cancellation. Cancelled booking has no arrival; independent walk-in is routed. |
| B07 | BASE | Doctor Consultations → same arrival → draft, sign, addendum, future plan | PASS | [Clinical flow](autoqa-evidence/b07-flow.md). Reload retains draft; versions 1 and 2 are separately signed; plan links to consultation. No actual procedure inferred. |
| B08 | BASE | Patient document upload/download, requests, sharing and correction boundaries | PASS | [Record workflow](autoqa-evidence/b08-flow.md). Exact download and attributed conversation; approval blocked before freeze/checks; revised selection cannot inherit prior approval; nonreviewer cannot open the request; correction acceptance does not apply a change. Local fake-profile behaviour only. |
| B09 | BASE | Diagnostics → laboratory request/item/specimen/work/report version and imaging study/report | PASS | [Diagnostics trace](autoqa-evidence/b09-flow.md). Laboratory version2 draft does not inherit version1 issue/verification; original remains issued. Imaging report retains exact patient/study and receipt-versus-clinical-review distinction. |
| B10 | BASE | Stock, purchasing, exact prescription and separate return receipt | PASS | [Source workflow](autoqa-evidence/b10-flow.md). Held source and199Pack balance retained after a separately attributed audit-entry reversal; purchasing order/version/delivery trace retained. Incomplete return receipt blocked; completed custody account persists and opens original Mira handover. Source-account checks only, not an operational dispensing release. |
| D01 | DIFF | Patient/stay/collection and request clinic switching | PASS | [Scope witnesses](autoqa-evidence/d01-scope.md). Hospital collection and patient unavailable in North; hospital-only route falls back to My Day; original patient/stay return in Jaipur. North request unavailable in Jaipur. No production RLS/auth proof. |
| B11 | BASE | Admissions → same stay/care/medicines/discharge; nursing and conditional hospital source pages | PASS (SMOKE) | [Hospital trace](autoqa-evidence/b11-flow.md). Sanjay admission/bed retained; missing receipt/medicine/decision/departure not fabricated. Emergency, theatre and critical-care source requests remain distinct from assessment, performed surgery or transfer. |
| B12 | BASE | Collections → original/evidenced amount; separate claim/refund/settlement sources | PASS | [Financial trace](autoqa-evidence/b12-flow.md). 5,000 reported versus 4,800 evidenced; 200 unresolved, claim12,000 not receipt, refund1,000 versus decision600 not payout, settlement bank credit/reversal history retained without a guessed collection link. |
| B13 | BASE | Engagement → responsibility; home request/arrangement/allocation/handover/equipment and physical asset | PASS | [Responsibility trace](autoqa-evidence/b13-flow.md). Person and engagement references retained; assignment not attendance, proposed allocation not care, named handover receiver still pending, equipment enquiry not delivered/accepted physical unit. |
| B14 | BASE | Management range → metric/cohort → report → saved view archive/restore | PASS | [Report trace](autoqa-evidence/b14-flow.md). 7–8Dec has one arrival/consultation and zero confirmed/unsigned; report returns Arpita. Same saved-view identity retains active v1, archived v2, restored v3. Unknown balances remain unestablished. |
| D04 | DIFF | Invalid/reversed dashboard dates and browser Back | PASS | [Date query trace](autoqa-evidence/d04-dates.md). Invalid start has explicit error and no dated metrics; Back restores valid range/counts. Reversed input keeps prior applied results with an explicit selection notice. |
| D02 | DIFF | Four clinical source hints and invalid-source rejection | PASS | [Source capture](autoqa-evidence/d02-capture.md). Investigation, prescription, performed-work and plan forms retain Arpita and her consultation; all four reject a different patient paired with that consultation. |
| D03 | DIFF | Populated Documents queue → paging, page size, column search/visibility, grouping, density, filter, reset and sort | PASS | [Table controls](autoqa-evidence/d03-table.md). 93 rows; page 2; 25 rows/page; Purpose hidden through search, grouping retained; exact file filter returns one row; reset restores 10 rows, full columns and no grouping; explicit descending action invoked. This is the shared control path, not every queue permutation. |
| D05 | DIFF | Grouped search dirty guard and legacy route access | PASS | [Navigation witness](autoqa-evidence/d05-navigation.md). Explicit native Cancel retains the unsaved note, Accept navigates; legacy connection alias resolves to its canonical record for Anjali and returns the doctor to My Day without record content. |
| B15 | BASE | Sidebar keyboard/collapse, page search, notifications, My Work and narrow shell | PASS | [Shell witness](autoqa-evidence/b15-shell.md). Arrow-key resize roundtrip and collapse/expand; reply opens exact request and retains read history; My Work opens that same request. Narrow390px page has no document overflow and sidebar opens with account/scope controls. |
| D06 | DIFF | Controlled exact-patient failure and recovery | PASS | [Before/after witness](autoqa-evidence/d06-recovery.md). Reset-only action failed; supported retry refetched same patient. Temporary route restored byte-for-byte; original and different patient open normally. |
| D08 | DIFF | Fresh final unit/type/lint/metadata/architecture/build checks | PASS | [Final output](autoqa-evidence/final-validation-180.txt). 663tests/124files, type contracts, lint, boundaries, catalogue, production build and whole-workspace typecheck all passed after retry fix. |
| D07 | DIFF | Collection and dashboard ownership regressions | PASS | [Nine tests](autoqa-evidence/d07-validation.txt). Reported/confirmed/reversed money stays distinct; collection ownership and dashboard patient/site/day exclusions are enforced without changing source inputs. |
| R1 | DIFF | Preserve prior examples and refresh edits | PASS — bounded 8 December follow-through | [Refresh](autoqa-evidence/r1-refresh.md). Existing Arpita and edited preferences survived fixture install; draft survived reload and document queue remains populated. [Later82-owner reload/replay and actual attachment scope/byte proof](../../catalogue-review-187/audit-192.md#r1--reload-and-interrupted-installation) complete the bounded follow-through. |

Combined original audit evidence now supports **23/23 bounded executable checks**, with no original executable row pending. R1 is an additional fixture-preservation check; its later bounded follow-through is linked in the row above. Exhaustive D09 remains outside this bounded audit. These counts measure this audit, not percentage completion of the platform or a release-readiness guarantee.

## Finding And Fix

Multiple General Consultation offerings appeared with identical option labels despite distinct effective dates and sessions. The appointment chooser now adds the effective date only for repeated names; saved service names and opaque reference values are unchanged. [Before](autoqa-evidence/b06-service-before.jpg) and [after](autoqa-evidence/b06-service-after.jpg) show the same local chooser. No separately running base instance was configured. One owned dev-server restart was needed after HMR retained stale code; post-restart browser behaviour reflects the fix. No permanent HMR root cause is claimed.

The plan page was inspected at 390×844: document width equalled390; the sidebar opened with Main Navigation, Back and its record sections. [Stable full-height narrow witness](autoqa-evidence/b07-plan-narrow-full.jpg). The initial viewport-only screenshot was scaled to390×219 by the tool and is retained as limited evidence, not a full-height visual check. Viewport reset afterwards. The later B15 witnesses below complete its bounded shared-shell matrix; this older plan screenshot alone did not.

## Validation

19 targeted tests across six files passed: offerings, scheduling, clinical notes, plans, conversations and document reads. `pnpm test:types` and `pnpm lint` passed. The heavy checks used the shared resource queue; those initial checks were followed by the broader checks recorded below. The earlier dataset's six tests also passed in the separate populated-data verification. After the purchasing fix, the full suite passed661 tests/124 files, plus type contracts, lint, boundaries(7workspaces/1,643source modules), production build, whole-workspace typecheck and30catalogue pins. [Validation output](autoqa-evidence/validation-179.txt) and [build/typecheck output](autoqa-evidence/build-179.txt). Remaining D08 owns final validation after any further fixes.

## Fictional Resources And Preservation

All remain intentionally for continued connected checks; no bulk reset or deletion. Fake profiles share browser-local records, not a live backend.

| Resource | Exact reference | Purpose |
| --- | --- | --- |
| Existing patient | SVR-PAT-00000037 | Arpita Sen, retained from prior audit |
| New session | SVR-SES-00000008 | 8 Dec 10:00–12:00, capacity4, offering effective4Dec |
| Appointment | SVR-APT-00900181 | Booked10:30, rescheduled11:00, cancelled; no check-in |
| Independent attendance | SVR-ATT-00900182 | Walk-in, routed to doctor; no appointment association |
| Consultation | SVR-CON-00900151 | Started from that attendance |
| Signed original / signed addendum | SVR-NTE-00900152 / SVR-NTE-00900153 | Original body and separate reasoned correction |
| Treatment plan | SVR-PLN-00900151 | Future review; no performed-work record created |
| Uploaded document | SVR-DOC-00900181 | previous-report.txt; patient-context receipt |
| Conversation | SVR-REQ-00900178 | Doctor request, Anjali reply, exact document link, still open |

Downloaded fictional original remains at `/Users/jgoyal1510/Downloads/previous-report.txt`; input copy under the scratch directory. No real patient data. Account and clinic restored to Anjali/North. Source-generated development type-reference changes are retained; protected database paths remain out of scope. The owned local dev server remains available for continuing the unfinished checks.


## Purchasing Finding And Fix

The populated purchase request queue linked only the requesting function, so many distinct requests were labelled Stores. It now links requested item names, retains requester/location/count/date as separate columns, searches every item description and uses the same concise item summary in contextual page titles. Repeated source lines and quantities remain unchanged; long requests show two distinct descriptions plus a remainder count. [Before](autoqa-evidence/b10-purchase-before.jpg) / [after](autoqa-evidence/b10-purchase-after.jpg). Browser search for Examination Gloves returned the actual matching requests; opening the selected request preserved its exact order-version/delivery associations. Regression checks cover changed contextual titles, no invented patient and source-line preservation.

## Restart And Navigation Limitation

The owned development server was stopped for serial build/typecheck, then restarted with unchanged cache/GC controls. Health returned200. An earlier browser tab retained a connection-error document and rejected control calls; a fresh IAB tab was used without changing browser/profile or resetting storage. A direct plan navigation then repeatedly showed Loading Workspace while Next logged rapid route recompiles. Normal /login → Continue → sidebar plans navigation restored the saved plan and stable narrow-layout checks. No permanent root cause or repair is claimed; direct-entry/dev-recompile behaviour remains an open environment/application boundary finding. The previous failed narrow capture was replaced by the stable full-height capture only after actual UI readiness. No production behaviour failure was inferred from this development-only observation.

Existing read-only traces: laboratory request/item/specimen/report SVR-LAB-00900026 / SVR-LBI-00900026 / SVR-SPC-00900026 / SVR-LBR-00900026, with new draft version2 retained. Imaging request/study/report SVR-IMQ-00900031 / SVR-IMS-00900031 / SVR-IMR-00900031. Held stock/count SVR-STK-00900037 / SVR-SCN-00900037, purchasing request/order/receipt SVR-PRQ-00900037 / SVR-POR-00900037(version1) / SVR-GRN-00900037. These existing records were not deleted; only the laboratory report gained a draft version. No clinical result values, real release or financial postings were generated.


## Further B10 Trace

Mira Bansal's existing supply SVR-DSP-00900052 references issued prescription SVR-RXP-00900052/version1 and its1Pack instruction. Handover records the recipient and source evidence; Stock Context explicitly says no holding linked, so the separate holding/count example above is not claimed to be the stock consumed by this supply. Return SVR-RET-00900052 remains a request, distinct from receipt, acceptance, restocking or refund. These are separate source accounts, not proof of a complete authorised dispensing/return transaction. B10 therefore retains UNTESTED for its remaining action variants. The source-timing text and record-entry clocks in generated examples are not independent evidence of clinical event chronology; reconciliation of ambiguous source timing remains an example-data limitation.

Both UI fixes passed the full661-test suite, production build, application/workspace typecheck, lint, type contracts and boundaries. Local health after the build restart returned200. No production rollout of these local fixes was performed. Latest source recovery is expansion179; expansion178 preserves the earlier offering fix. Main and the real index were left unchanged.


## Source Selection And Review Label Fixes

The correction source chooser previously showed repeated bare filenames and signed-note versions without patient context. It now prefixes document/note options with the patient name; document source descriptions include their recording time, and selected-source confirmation uses the same context. Result-source selectors reuse that presentation. Exact source keys and stamp guards are unchanged; no patient/document/note is mutated by presenting a clearer choice. Regression data covers two patients with identical filenames and two copies for the same patient at different times. [Before](autoqa-evidence/b08-correction-source-before.jpg) / [after](autoqa-evidence/b08-correction-source-after.jpg).

Sharing verification choices, current checks and history now use one typed option registry. History displays Source Reports Satisfied rather than the raw satisfied value. The source result values and existing decision guards remain unchanged. [History witness](autoqa-evidence/b08-review-history-after.jpg). The two affected suites passed21 tests, plus type contracts and lint; [validation log](autoqa-evidence/validation-180.txt). A fresh whole-suite/build pass after this contract/UI change is still owned by D08, not inferred from the earlier expansion179 build.

## Additional Retained Fictional Resources

- Sharing request SVR-DSR-00900170: frozen selection1 has three satisfied source checks, an approval and a local release account; no actual transmission or recipient receipt. Frozen selection2 changes the recipient and has no inherited checks/approval/release. The attempted release was blocked.
- Correction request SVR-RCR-00900170: administrative review accepted, with no applied replacement or overwritten original document. Original SVR-DOC-00900181 keeps its original purpose and bytes.
- Saved report view SVR-RPV-00900049: December Arrival Review, Anjali/North; date range7–8December, arrivals cohort. v1 active, v2 archived, v3 restored. One identity, no deletion/reset.
- B11–B13 used existing fictional hospital, finance, workforce and home-service examples read-only. No new admissions, clinical orders, transfers, money movements, real authority grants or payroll actions occurred.

The bounded original run177 inventory defines these verdicts. Specialist clinical execution, legal authority verification, production permissions, all-route permutations and actual financial posting remain outside the local fake-data UI claims.


## Navigation Guard Diagnosis And Later Shell Check

The initial search-navigation observation appeared to discard an unsaved draft, but native-dialog events showed the browser runner had already answered the confirmation. The app guard was not changed. With explicit one-shot native responses, Cancel retained both the source route and the unsaved note; Accept navigated to Patient Directory. Both events and the superseded initial finding remain in the witness. No browser storage reset, page-function patch or silent guard bypass was used.

The connection alias check used existing Laboratory Exchange SVR-IFC-00900021. Anjali's `/detail` URL resolved to its canonical overview; the doctor profile returned to My Day and page search did not offer Connections. This is fictional local access behaviour, not production authentication or RLS proof.

The doctor's reply notification retained Confirm previous report source, Arpita Sen and its exact request link after being read. Anjali's My Work request tab opened that same record. At390×844, document width remained390 and the responsive sidebar exposed organisation, clinic and the account control. [Queue viewport](autoqa-evidence/b15-my-work-narrow.jpg) / [sidebar viewport](autoqa-evidence/b15-sidebar-narrow.jpg). The application scrolls an inner region, so these images are viewport witnesses rather than claims of a full-page visual sweep. Desktop viewport and Anjali/North were restored. No Meta+K shortcut is claimed; keyboard activation of the Search Pages button is the implemented path.


## Stock Source-Recording Scope And Corrected Audit Entry

The original B10 plan asks for held-stock, movement/count and purchase-source history. The later proposed negative issue test incorrectly treated Record Source Movement as an operational dispensing command. Inspection and browser evidence show it records an attributed source account, including negative or held-stock histories; it does not authorise use or claim availability. No new stock-release policy was added. The mistaken fictional1Pack audit source entry was reversed through the normal UI with its exact original entry selected, preserving both the error and correction. Net balance returns199Pack; the original2December issue and Source Hold remain. This is not evidence that a held-stock operational issue was rejected.

Mira's return SVR-RET-00900052 retained its original1Pack request. Empty receipt submission showed all missing-evidence errors. A separate1Pack receipt records condition as reported and review custody, with no suitability/restocking/refund decision. Reload retained that account, and Original Supply still opened Mira's original handover and exact issued prescription version1. All records remain fictional and browser-local.

## Actual Error Recovery Fix

The installed Next16.4.6 documentation distinguishes reset (clear boundary state without fetching) from retry (fetch and render again). The workspace error page used reset for Try Again, and a one-shot server fault on Arpita's route remained displayed after clicking. It now receives and invokes retry; the same button recovered the same patient's saved registration details. The temporary route injection was removed immediately, verified against its original SHA256, and both Arpita and Asha opened normally. Only the shared error-page callback change remains in source. The injected error is expected diagnostic evidence, not an unexplained application-console failure. Final checks after this fix passed under D08 as recorded below.


## Final Bounded Audit Validation — Expansion180

All23 selected executable rows now have dated evidence, combining the earlier B01–B05 and the resumed checks. This closes the bounded audit177 matrix, not every parameter/state combination, production certification or the full long-running product goal. D09 remains explicitly untested; R1 has preservation evidence but no full replay/cross-owner sweep. Earlier whole-suite/build receipts remain historical; [this final output](autoqa-evidence/final-validation-180.txt) ran after the retry fix and restored probe source:663tests/124files, type contracts, lint, boundaries7workspaces/1,643modules,30exact catalogue pins, production build and workspace typecheck passed. The owned dev server was stopped before the serial build and restarted afterwards with unchanged eviction/GC controls. No unrelated process was stopped.

The source-only scope of stock/supply, hospital smoke and fictional permissions remains explicit. The direct-entry development recompilation/loading observation is still unresolved and must not be relabelled fixed because normal entry or a build passes. Next work is to reconcile the broad UI01–UI09 coverage owners against the actual mounted interactions and tackle remaining material UI gaps; a23-row audit does not automatically complete those workstreams. Database/API/auth/hosting/push remain deferred.


## Local Development Compiler Comparison — Expansion181

A fresh entry after the expansion180 build again showed delayed readiness during Turbopack compile/cache activity. It eventually reached My Day, so this is not evidence of a permanent hydration or record-installation defect. The owned Next 16.4.6 process 95637 measured 1.5 GB current physical footprint and 10.0 GB peak after about three minutes; its preceding RSS reading was much larger than the current physical footprint. [Turbopack vmmap](autoqa-evidence/turbopack-memory-181.txt). A browser connection-error document left during the deliberate server stop was not retried or bypassed; a fresh tab in the same IAB/browser origin preserved local records.

Only that owned server was stopped. Webpack with a 3,072 MiB Node old-space limit then opened login, My Day, Arpita's retained plan, Documents (93), Claims (36), Management Overview and Purchase Requests (18), followed by refresh. [Routes](autoqa-evidence/webpack-routes-181.json) / [server log](autoqa-evidence/webpack-dev-181.txt). Initial footprint 2.2 GB/peak 2.4 GB; after a comment-only shared-provider rebuild it was 3.3 GB/peak 3.4 GB. [Initial](autoqa-evidence/webpack-memory-initial-181.txt) / [rebuild](autoqa-evidence/webpack-memory-rebuild-181.txt) / [UI retained](autoqa-evidence/webpack-rebuild-181.md). The provider was restored byte-for-byte to SHA256 1829161fbe3137240685a4ddcd10a3e5462ae15a980dd75e470d190248744d72; no temporary probe remains.

The normal care-web dev command now uses the portable repository launcher in scripts/dev/start-care-web.mjs. It defaults to Webpack and supplies a 3,072 MiB Node heap default through NODE_OPTIONS, preserving other caller options and any explicit caller heap limit. This is an old-space limit, not a total process-family/physical-memory cap. Explicit --webpack/--turbopack/--turbo selection is forwarded without adding a conflicting default. Host remains 127.0.0.1; port and other arguments are forwarded, with child exit/error and shutdown signals propagated. No install, cache deletion, secret output, database work or other-app process change occurs.

The declared pnpm dev entry was restarted without the manually supplied NODE_OPTIONS. Login/My Day, two consecutive rounds through the same four queue/report pages, direct plan entry and refresh all passed; 93 documents/36 claims/18 purchase requests and Arpita's retained plan survived. Browser console errors were absent. [Repeated route witnesses](autoqa-evidence/launcher-routes-181.json) / [plan refresh](autoqa-evidence/launcher-plan-refresh-181.md) / [normal entry log](autoqa-evidence/launcher-dev-181.txt). Its read-only macOS report measured 2.5 GB current/2.7 GB peak. [Footprint](autoqa-evidence/launcher-memory-181.json). CLI --help exited 0 and an invalid option exited 1 as expected; Node syntax, boundaries and catalogue checks passed. [CLI witness](autoqa-evidence/launcher-cli-181.json).

These are short, cache-dependent practical samples, not a matched benchmark or proof of long-session leak elimination. The earlier 10 GB peak and HMR/loading observation are retained history, not deleted or declared globally fixed. Continue monitoring sustained work. The existing Turbopack full-eviction/GC configuration and separate .next/.next-build outputs remain intact for explicit comparison; production build still uses the selected existing command. Application-source validation remains the 663-test/build/typecheck expansion180 result; this later increment changes only the development launcher and its documentation. No production rollout of these local changes occurred.


## User-Requested Pause And Direct-Main Save — 7 December 2026

Jayant paused the broad implementation goal and then authorised committing/pushing all local work directly to main without a PR. This save is separate from resuming development. The early Team Work preparation extracts the existing work-report table into one reusable app-owned component; no Team Work page, lead allocation or cover mutation is implemented. The existing report was browser-checked after extraction: Run Report returned83 scoped records, pagination moved to page2/9, exact source links/owner/state/date/revision columns rendered, and no console errors were captured. It is safe table preparation, not delivery of the planned Team Work workflow. Future work starts there only after a resume instruction.

The final save validation and staged secret/whitespace checks are recorded below after completion. No hosted database operation, API integration or live external action is part of this save. Existing fake-data baseline and local browser edits are retained; browser edits themselves are not Git-backed.


### Final Main-Save Validation

The complete saved source, including the extracted table, passed663tests/124files, type contracts, serial lint, architecture checks(7workspaces/1,644modules),30catalogue pins, production build and whole-workspace typecheck. [Final log](autoqa-evidence/main-save-validation.txt). Documentation checks passed414Markdown files/15,200local links before this final evidence link. The existing report also passed the browser check described above. No database/migration paths changed. Staged files were scanned for private-key, GitHub/Supabase/OpenAI secret, credential-bearing Postgres URL and JWT patterns with no matches. Raw copied diagnostic transcripts had terminal carriage returns/trailing whitespace; repository copies normalise those whitespace characters without changing recorded values or outcomes. Original /tmp diagnostics remain available locally. The save does not complete or resume Team Work.
