# Connected Staff UI Regression — Review216

Owner: Codex.15–16December2026. R06/G01/G02acceptance is complete at the explicit fictional staff-UI scope below. Clinic checks used optimized214; hospital and shared-feedback findings were repaired/checked in development, then the exact final216source passed full validation and built follow-through. G04final recovery receipt is recorded below. No real sessions/grants, external lab/payer/bank action, ledger execution, API/database work or hosting. Existing source/history is preserved; this is not every-state or whole-product certification.

## Case Matrix

| Case | Result | Limits |
| --- | --- | --- |
| Clinic documents and exact consultation/patient association | PASS | Actual185-byte upload/download and explicit parent link; patient-level file does not invent a consultation association. |
| Clinic request→receipt→assigned doctor My Work→review | PASS | Manual documentary-source path; absent native report correctly blocks native receipt. No clinical result or analytical testing fabricated. |
| Clinic bill review versus money | PASS | Existing750INRreview freeze and independent original/current receipt history; no invoice issue/posting. |
| Hospital source care, history, documents, discharge and finance | PASS | Late source entry/correction, own-recorder/financial/clinic boundaries, unchanged discharge and source balances; vacancy label fixed and built. |
| Home services and support | PASS | Named handover scope separate from service acceptance; private/shared case accounts, exact linked reply and same-clinic nonparticipant exclusion. |
| Shared states, roles, reload/retry and console | PASS at specified scope | Current215/216UI checks plus final83-owner isolated reload/receipt replay; no real server authorization or general multi-user concurrency claim. |


## Clinic — Ananya Shah, Existing Signed Consultation

The existing North consultation SVR-CON-00900002 remains signed version1; independent observation/history checks are [215](../cross-module-states-215/README.md#exact-historical-source-wrong-parent-and-reload). Same patient local referenceSVR-PAT-00900002 throughout this216clinic path. Identifiers here are engineering receipts, not normal table labels.

### Document Scope And Bytes

The consultation's Documents page shows the [existing patient-level Care Summary.txt](clinic-documents-before.md). Its [document detail](clinic-document-detail.md) names Ananya and purposeSupporting Care Record. [Actual download](clinic-document-download.json) is212bytes, SHA256988817d8af0a80567414c5314d3297ac11188ac374e3d3e407148772d8717f8a. Content explicitly fictional. [Related Records](clinic-patient-document-associations.md) correctly has no available consultation link: appearing in the same patient's documents does not invent a visit association.

Uploaded the retained local [Clinic Review Packet.txt](<Clinic Review Packet.txt>) from this exact consultation's document control, purposeSupporting Record Review. [One added document](clinic-document-added.md) retains the original care summary. An immediate empty Add Document attempt shows Choose A File and creates no second document; this is form validation, not proof of every replay mode. Its [own detail](clinic-explicit-document-detail.md) and [Related Records](clinic-explicit-document-associations.md) point to this patient and the actual original consultation. Download Original returns the exact185input bytes and matching SHA25610f0b7e4f31722266298870d61bc1f0e1e09d13131e60fe237552870afcc3df0; [byte equality](clinic-explicit-document-bytes.json). Linked Consultation returns to the unchanged signed note.

### Request, Receipt And Separate Review

Anjali's [consultation Actions](clinic-admin-actions.md) has Open Patient but no clinical request capture. Fake entry as the assigned Dr Nandini enables New Investigation Request, preselecting this patient and actual consultation. Recorded one itemSupplied Report Review with an explicit fictional/nonclinical context and no asserted laboratory test or treatment. [Request](clinic-investigation-request.md) retains doctor/request time and Report Pending.

Anjali can capture receipt but cannot perform the doctor's review. Selecting Local Laboratory Report shows [No Issued Laboratory Report Versions Available and disabled save](clinic-lab-receipt-blocked.md). This remains a real data prerequisite, not a fabricated report or a permission change. The local lab intake [record](clinic-lab-intake.md) and [accepted documentary item account](clinic-lab-item-decision.md) preserve explicitly supplied source context, without any invented physical specimen, analytical work or report issue; [work remains absent](clinic-lab-work-not-supplied.md). This unused documentary lab-intake example stays in local history. It is not claimed as a completed native laboratory pathway, and no artificial specimen was added to make it pass.

Used the supported Manual Source Reference path for the actual uploaded packet's name/purpose/receipt context, explicitly documentary only. This is a supplied text reference, not a managed-file association or verified clinical result. [Receipt awaiting review](clinic-receipt-awaits-review.md) and [history](clinic-manual-receipt-history.md) retain version1, administrative recorder/time and Awaiting Review, with no admin review action.

The assigned doctor's [My Work](clinic-doctor-work-before-review.md) adds the exact request/item/receipt1 task beside the patient's separate Arrange Follow-Up.103pending tasks. The actual Review Result link opens receipt1. [Blank review rejected](clinic-review-validation.md) with Record The Review Action. Explicit documentary review note records [Reviewed/doctor/time](clinic-receipt-one-reviewed.md), without a diagnosis/treatment or changing the signed note. [My Work afterward](clinic-doctor-work-after-review.md) has102pending tasks and retains the independent Follow-Up record. Completing review removes only the corresponding result-review task.

### Bill Review And Independent Collection Evidence

[Patient account before](clinic-patient-account.md) separates estimate, charge, bill-review draft and collection report, and states No Posted Financial Records Available. Its actual Consultation Bill link opens [version1draft](clinic-bill-before.md),750INR selected charge total. Current Source Review shows no open source review items. Actions → Freeze For Review records [Frozen For Review and actual recorder/time](clinic-bill-frozen.md), retains version1/original creation time and [history](clinic-bill-history.md). This is a local review snapshot, not invoice issue, claim filing, collection or posting.

[Account afterward](clinic-account-after-freeze.md) still has No Posted Financial Records Available. Its actual collection link retains [original reported750INR versus latest evidenced10.9INR and unresolved difference](clinic-collection-after-review.md), independently of document/review/freeze actions. [Receipt evidence history](clinic-collection-retained-history.md) retains the older confirmed receipt, uncertainty and later clarification; clarification is explicitly not an additional payment. No collection, payment, allocation, refund or source amount changed during216.

[Clinic warning/error log](clinic-console.json) empty. Final profile Anjali/North and temporary tab closed; no unrelated browser/session/process touched. The task-owned servers were stopped at the user's pause. Review216 remains in progress for the explicit unfinished cases above.


## Hospital — Rohan Saxena, Departed Stay

### Actual Finding And Fix

The [original admissions cohort](hospital-admissions-cohort.md) labels Rohan's ward/bed Occupancy Not Recorded, while the [same stay detail](hospital-stay-before.md) explicitly says Vacated and retains its prior bed occupancy. Added a regression distinguishing a departed stay with actual recorded occupancy from a departed stay with no occupancy evidence. [Before-fix run](occupancy-before-test.log):1failed/3passed, expectedVacated versus actualOccupancy Not Recorded.

The existing hospital presentation owner now exports noCurrentOccupancyLabel, reused by queue and detail. Departure plus recorded movement history yieldsVacated; no movement history keeps Occupancy Not Recorded (detail's existing shorter Not Recorded). Active/current bed, allocation, state, times, receipts and source histories are untouched. No clinical/financial policy, database/API or shared UI primitive added.

[Targeted validation](occupancy-targeted-checks.log):28tests/4files and app typecheck pass. Full app lint was interrupted by sustained system memory pressure(exit75); it is not a lint pass or failure. [Narrowed remaining run](occupancy-narrow-lint.log) was cancelled while waiting when Jayant paused; no check ran. [Current development queue](hospital-admissions-fixed-development.md) now saysVacated in both ward and actual-bed fields;19active/11departed and the original allocation remain unchanged. The later final216validation and built hospital follow-through close this gate.

### Late Source Note, Correction And Exact History

Opened actual staySVR-STY-00900091 from its queue. Anjali's [care page](hospital-admin-care-readonly.md) has no clinical/source capture controls. Fake nurseKavita's hospital context can record a source note. [Late source entry](hospital-nurse-late-source.md) distinguishes supplied2Decembertiming/unknown source author from actual15Decemberrecording actor/time, while the stay remainsDeparted. It does not assert a new care event or inferred duty assignment.

Correction without a reason is [blocked](hospital-correction-validation.md). Entering the reason appends a [separate attributed correction](hospital-nurse-correction.md), preserving the original note, source text and source date. [Stay History](hospital-care-history.md) lists both actual recording events plus prior recommendation/admission/allocation/occupancy/decision/summary/departure. Its correction link targets the exact ordinal source anchor; [observed target](hospital-correction-anchor.json) atviewporttop56/bottom398, with the correction's actual text visible.

[Medicine record](hospital-medicine-separate.md) still has Order Recorded, Supply Not Recorded and Administration Not Recorded. [Discharge](hospital-discharge-unchanged.md) retains separate decision, signed summary1 and physical departure; late note/correction does not reopen or rewrite them.

Nurse has no Account navigation; direct actual stay Account route [returns to My Day](hospital-nurse-account-denied.json) with no account heading. Another recorderDrNandini can [read both source entries](hospital-doctor-source-readonly.md) but has0Record Correction buttons for Kavita's entries. This is fixture UI gating and owner-command simulation, not real clinical privilege or server access certification.

### Patient Context, Source Balances And Clinic Boundary

Anjali's authorized [stay account](hospital-account-after-care.md) remains12000bill /4000patient /8000employer,5000received/4000applied/1000confirmedrefund,0patientbalance/8000employerreceivable/0unapplied. These are supplied source-summary facts, not a new ledger posting. The departed state does not imply the employer receivable is paid.

Actions → Open Patient reaches Rohan's actual patient. Its [Hospital Care history](hospital-patient-history.md) shows one departed stay and2noteentries (original+correction), not two stays or fabricated observations/assessments. The [actual link](hospital-patient-care-link.json) opens the same stay's care-notes section. Switching to North removes the source and [returns to My Day](hospital-wrong-clinic.json), with0late-note text visible. [Warnings/errors](hospital-console.json) empty. Ending profileAnjali/North; temporary tab closed before the user's pause.


## Current Built Hospital Follow-Through — 16 December 2026

The [first16December full validation](full-checks-build-2026-12-16.log) passed752tests/141files, type contracts, shared UI types/lint, app lint, architecture(7workspaces/1708modules),30dependency pins and the complete one-worker185-page optimized build. That build includes the hospital vacancy fix, before the later shared-feedback change below. [Captured source fingerprint](source-fingerprint.json) names that precise source/asset set; do not substitute it for the final post-feedback fingerprint.

The built admissions queue retains [Vacated/1Record](optimized-hospital-vacancy.md) and [30Records without search](optimized-hospital-plural.md). Its [same stay](optimized-hospital-stay.md) and [both care entries](optimized-hospital-care.md) survive the rebuilt runtime. Actions → Open Patient → Documents reaches [Rohan's actual patient documents](hospital-patient-documents.md); [document detail](hospital-document-detail.md) preserves patient, purpose and uploader. Actual [retrieved bytes](hospital-document-bytes.json) are the212-byte fictional supporting record. No stay-specific attachment association is inferred from a patient-level file. After clinic switch the same document shows [Document Not Available In This Workspace](hospital-document-wrong-clinic.md), with no download control or prior patient body.

## Home-Service Handover And Shared Feedback Fix

[Lead before](home-lead-before.md):9handovers/8pending/1completion. Existing Aarav Shah [handover](home-handover-before.md) names Anjali as sender and DrNandini as receiver, preserving allocation1, captured scope and unfinished instructions. Sender's [response options](home-sender-options.md) allow only clarification/withdrawal; acceptance is absent.

The receiver's [My Work](home-receiver-work-before.md) shows two distinct same-patient rows: service allocation and exact handover. The receiver records a limited documentary packet acceptance; [save](home-acceptance-save.md) and [single acceptance history](home-single-acceptance-history.md) retain actual actor/time, accepted limits and independent service work. The form clears fields after save. A subsequent empty submission is a new invalid form attempt, **not** a replay of the same command; no idempotence claim is made from it.

That empty attempt exposed [old success beside a new error](home-response-feedback-before.md). SourceActivityForm now clears saved feedback at the start of each submit; owners, payloads, expected counts and replay keys are unchanged. [Corrected result](home-response-feedback-after.md), [observed state](source-feedback-result.json): validation visible, stale success absent, reset fields remain empty. No string-mirroring test was added for one React state update; actual before/after browser behaviour is the acceptance proof. The [first narrow lint command](source-feedback-checks.log) failed because it ran from the root without the app ESLint config; the [corrected app-scoped lint and app typecheck](source-feedback-checks-corrected.log) pass. Final full validation after this change remains separately recorded.

The receiver's progress account leaves [Accepted—Work Pending](home-progress-pending.md). A later [completion account](home-completion-history.md) is explicitly limited to the accepted packet review, with underlying clinical-team/service work still unestablished; acceptance and progress remain in history. [My Work afterward](home-receiver-work-after.md) changes102→101pending/17→16home-service items, removing only the handover. The actual [allocation](home-allocation-still-open.md) still saysAcceptance Not Recorded/version1, retaining intended timing, uncertainty and instruction gaps. No home attendance, care completion or competence is inferred.

[Lead after](home-lead-after.md):same9handovers/7pending/2completion. [All Handovers](home-all-handovers.md) retains Aarav's Completion Recorded row; Pending Work excludes only that account. Queue scope restored toPending Work. [Console](home-console.json) empty. This is fictional source/account behaviour, not general duty/absence/cover policy.

## Restricted Support Conversation

Used the doctor's [existing report](support-reporter-before.md),Handoff Acknowledgement Concern, North, no local patient association, named receiving functionAnjali. Anjali's [private history](support-owner-private-history.md) retains the original3Decemberimplementation account plus a new private investigation account, with uncertainty/no resolution explicit. A [shared information request](support-owner-shared-request.md) asks the reporter for the handoff date/desk.

The reporter sees [only the shared request](support-reporter-shared-history.md); [visibility assertions](support-private-visibility.json) show neither old private implementation nor new private investigation text/heading. [Reporter choices](support-reporter-options.md) omit owner-only investigation/acceptance actions. A reply without its earlier source link is [blocked](support-reply-missing-link.md). The [earlier-account picker](support-reporter-earlier-options.md) exposes only the shared request as visible entry1, with no private account references/counts. Selecting it records the [exact linked reply](support-reporter-reply.md); this remains a reporter account, not independent effectiveness evidence.

Same-clinic receptionistRohan hasIncidents navigation but direct case access returns [Restricted Case Not Available In This Workspace](support-nonparticipant-denied.json). Thus the check exercises named participation beyond mere module/clinic visibility. Anjali's [final history](support-owner-final-history.md) retains all four accounts, including the private sources and shared reply/request. [Overview](support-owner-final-overview.md) still flagsImplementation Reported; Effectiveness Review Not Recorded. No automatic resolution, legal/severity decision or safety certification. [Console](support-console.json) empty; finalAnjali/North, temporary tab closed.

## R06 Shared-Family State Reconciliation

The original161staff destinations remain grouped by their actual reusable page owners, not counted as161independent new state machines. This matrix combines current actual checks with explicit dated unchanged-owner evidence and the full current owner suites. It does not claim every record/role/parameter permutation was opened manually.

| Actual family | Navigation/action/state evidence |
| --- | --- |
| Shell, record context, lists and personal controls | [215keyboard/focus/narrow matrix](../cross-module-states-215/README.md#shared-keyboard-focus-and-narrow-review--g03); current registry/context/catalogue tests cover every mounted pattern, inherited visibility, invalid parameters and stale record naming. |
| Patient/directory capture and history | [215concurrent directory editors](../cross-module-states-215/README.md#concurrent-directory-edit-and-recovery), explicit stale block/reload/history; patient owner tests cover unknown particulars, removed optional values, stale edits and retry; [188patient-context capture](../core-regression-188/README.md) remains dated evidence for unchanged patient/scheduling owners. |
| Appointment/request/arrival/session | [214actual session/empty-table validation and board proof](../review-flags-214/README.md#current-optimized-build-and-follow-through--15-december-2026); [214exact arrival→consultation→patient and dirty/empty states](../review-flags-214/README.md#development-browser-follow-through--15-december-2026). Scheduling/calendar suites retain reschedule/cancel/capacity/source timing and idempotent command checks. |
| Clinical notes, observations, assessments and histories | [215exact source versions/parent/reload](../cross-module-states-215/README.md#exact-historical-source-wrong-parent-and-reload), signed narrative preservation and read-only sources; [206assessment evidence](../clinical-assessments-206/README.md), [207stay sources](../stay-clinical-207/README.md), current clinical owner/version/source suites. |
| Documents, requests, sharing/corrections | Current216actual patient-versus-consultation document association, exact-byte retrieval and linked receipt/review; [210selection/source choices](../document-choices-210/README.md), current disclosure/correction/document/file/conversation owner suites. No live disclosure inferred. |
| Laboratory/imaging and exact clinical handoff | [193native lab receipt/review proof](../laboratory-clinical-193/README.md), [194imaging source/replacement proof](../imaging-clinical-194/README.md), current lab/imaging/source-chain suites; current216absent native source correctly blocks receipt and manual documentary reference stays explicit. No fabricated source is substituted. |
| Pharmacy, purchasing and stock | [195exact prescription/supply/return samples](../core-regression-195/autoqa-report.md), retained original owner evidence in this index, current dispensing/return/fulfilment/stock/count/purchasing suites; shared source capture/activity validation/error/dirty handling checked through current216home/support consumers. No stock/financial posting inferred. |
| Finance drafts and independent source balances | [209decimal/current receipt/table evidence](../finance-table-209/README.md); current216actual bill freeze/account/collection history and hospital source balances; current estimate/charge/bill/collection/refund/settlement/period/funding suites. |
| Hospital/board/ward/stay | Current216actual queue/detail vacancy discrepancy repaired without altering source facts; late note/correction/history anchors, medicine/summary/departure independence, own-recorder controls, financial-role denial and clinic exclusion. [208patient hospital-history baseline](../patient-hospital-care-208/README.md), current hospital/stay/queue/context suites. |
| Personal/team work, handovers and home services | [211lead→receiver→same-source workflow](../team-work-review-211/README.md); current216sender restrictions, receiver acceptance/progress/completion and independently open allocation; current follow-up/home/request/team-work owner suites. |
| Reporting/dashboard/saved views | [212snapshot/freshness/invalid dates/cohort/source unknowns](../report-review-212/README.md), current report/range/query/source-dependency/saved-selection suites. No unsupported metric or financial denominator invented. |
| People, equipment/facilities, restricted support and configuration | Current216actual support audiences/exact reply/nonparticipant checks; original scoped people/support/configuration owner proof remains in the existing index; current engagement/assignment/attendance/payroll/support/equipment/stewardship/connection/template suites. Real grants/approvals remain deferred. |
| Conditional specialist pages | [213all seven actual source families](../specialist-review-213/README.md), [214shared review-flag wording](../review-flags-214/README.md), current source-owned specialist suites; visibility/unknowns preserved rather than a clinical/legal engine. |
| Loading, unavailable and unexpected-error recovery | Current214/215/216blank/unavailable/error/dirty/stale checks and current wrapper source. The unchanged workspace error boundary retains the [171actual controlled-fault/retry proof](../README.md#record-error-recovery-visibility--expansion-171-4-december-2026); no new fault injection is claimed. InstalledNext16.4.6 supplies the consumed retry callback. The unused ComingSoonPage has no imports or mounted consumers; the access-directory Coming Soon badge is metadata presentation, not an unbuilt active route. |

The later final-validation section records these successful gates. No discretionary engine/module was added to manufacture coverage; original catalogue concepts and explicit deferrals remain intact.


## Final Validation And Built Acceptance — 16 December 2026

[Final validation](final-validation-2026-12-16.log) includes the later shared-feedback fix:752tests/141files, type contracts, shared UI types/lint, app lint, architecture7workspaces/1708modules,30pins and the complete guarded one-worker optimized build (185static pages). It exited0. Earlier full build in this folder predates the feedback change; do not conflate those source sets. [Final source/asset fingerprint](source-fingerprint-final.json) contains1251files and verifies the sole source difference from the earlier fingerprint is SourceActivityForm's saved-feedback reset.

[Fresh catalogue](catalogue-final.json):190original concepts/161staff/29deferred/666central and mounted patterns/0missing. This is structural proof, supplemented by the shared-family and actual workflow evidence above. [Fresh isolated reload/retry](reload-final.json):all83registered owners retain exact state through reload and interrupted-install-marker replay; patient-update, walk-in/routing, consultation start/draft, bill-freeze and preference receipts replay without duplicate writes. This does not claim real API/IndexedDB/multi-user concurrency.

The final built app saves a sender [scope clarification](final-built-source-save.md) on the same completed packet handover; [next empty attempt](final-built-source-error.md) shows only validation, [not stale success](final-built-feedback.json). This empty new form is not described as a same-command replay. [Handover status](final-built-handover-status.md) remainsCompletion Recorded; [history](final-built-handover-history.md) retains acceptance/progress/completion plus one clarification, with no extra account from validation failure. [Final built1Record](final-built-singular-footer.md) and [9Records](final-built-plural-footer.md) are actual rendered counts on this exact build. Pending scope/search restored; [console](final-built-console.json) empty.

[Final desktop](final-patient-table-desktop.jpg) is1280×720; [final narrow](final-patient-table-narrow.jpg) is independently verified390×844, with [document/main390](final-layout.json). Both visually inspected. Viewport reset. One ready local My Day tab retained as a deliverable; fake contextAnjali/North. Current local server is bounded and task-owned. No remote hosting, push or live external action.

This closes the bounded R06/G01/G02acceptance after the shared-family reconciliation and actual connected regression, alongside existing G03proof. G04final documentation/recovery handoff is recorded below. No all-state, clinical safety, real-access or whole-product readiness claim is made.


## Final Recovery Handoff — 16 December 2026

[Acceptance receipt](acceptance-final.json) records the unchanged original30-package scope, all30accepted packages, exact752-test/build/catalogue/reload figures and explicit deferred product phases. Documentation links and diff whitespace checks pass. [Final local health](final-health.json) reportsservice rikuj-care/statusok. Final source/asset fingerprints still match the validated tree; no additional app code changed after the final build.

Local recovery ref refs/checkpoints/staff-ui-acceptance-2026-12-16 at bdfc44dbd158bc618553566ec5ef6001484e50ca preserves the complete source/proof before final status closure. The final accepted documentation is preserved under refs/checkpoints/staff-ui-complete-2026-12-16. Both use a temporary index; main/its real index are unchanged,510protected database files matchHEAD, secret-shaped material/private environment paths are rejected and nothing is pushed. Resolve the final ref through Git for its exact commit; a snapshot cannot embed its own commit hash.

All local staff-UI acceptance work is complete at the stated limits. Real integrations, auth/access, operational policy/engines, other audiences/native apps, QA/work rounds and hosting remain deferred; this is not production or whole-platform completion. A ready local My Day deliverable remains on the bounded production server. Fictional browser-local work/history persists in that browser; the Git recovery snapshots preserve code/assets/evidence, not a database or browser-storage backup.
