# Stay Care Notes — Expansion196

## Gap And Scope

The regular Stay Care Record page previously exposed only Investigations. The scoped195hospital review showed no general attributed care-note capture even though UI-07includes nursing/clinical capture. This increment adds that missing local UI to the existing care section. No new sidebar route, database table/migration, authentication privilege or clinical policy.

HospitalCaseView gains optional careNotes so old saved stays remain readable. Source fields have shared typed metadata in the existing care-contracts hospital owner. The doctor/nurse use the existing hospital_clinical/hospital_nursing fixture duties; an administrator can read their existing stay page but cannot record clinical notes. Those are local fixture boundaries, not a new real privilege matrix.

Each note keeps supplied author, source timing text, source context and body independently of recording account/time. The source-author field is required and never copied from the current login. No automatic birth of an assessment, medicine order/supply/administration, signed summary, accepted nursing assignment, discharge decision, intervention or patient bill. There are no clinical thresholds or generated advice.

Corrections are new attributed entries pointing at the exact earlier note with a reason. Originals remain unchanged. The local editor permits a recorder to correct their own recorded account; it is not a universal legal amendment rule or authority to rewrite another clinician's note. A second correction must target the latest entry rather than branch from a superseded one. Expected note-count checks reject a stale editor; replay returns the original note and timestamp. A later-recorded source note may be added to a departed stay without backfilling the old signed summary or changing departure/occupancy.

## Owners

- Contract/schema/field metadata: existing `packages/contracts/care/src/hospital-view.ts`.
- Existing hospital owner exports its scoped case resolver; `care-note-repository.ts` reuses it and the existing hospital-duty guards.
- `care-notes.tsx` / `care-note-editor.tsx` compose existing FormSection/RecordFieldList/shadcn Sheet/FormFields, dirty guard and minimal contextual correction actions.
- Existing Stay Care Record page mounts notes above investigations. Stay History includes recording/correction events with exact source anchors; event clocks are recording time, supplied note timing remains in context.
- Fresh review dataset includes attributed source-note examples per generated stay; existing populated browser stores are not reinstalled or replaced to add samples. No new browser store or owner count.

## Validation Plan

Targeted suite initially passed14tests across stay-care, hospital and review-data suites; app typecheck/lint and boundary checks passed before the later history-link refinement. The full post-refinement run is being collected.

Nurse/Jaipur: open existing admitted stay; blank note rejected, record a neutral supplied-paperwork account, append own correction and open both via Stay History; originals and source clocks retained. Doctor opens the same stay and sees notes without correction controls on the nurse's entries; administrator likewise reads but cannot record. Narrow390×844 sheet and source body, dirty cancellation and empty/existing states checked. No new admission, payment, medicine event, signed summary or live care activity.

Keep the broader staff UI goal active. Ward assignments, accepted shift handovers, structured observations, actual clinical authority and downstream integrations remain separate scope; this does not claim they were solved by a free-text note.

## Witnessed Results — 8 December2026

The [full suite passed705tests in132files](full-validation-build-interrupted.log), plus type contracts, workspace lint, architecture boundaries and30catalogue pins. Its explicit Webpack build was stopped by the shared guard under sustained system memory pressure(exit75, standard4096MiB job profile,762MiB observed, pressure2). It is not a successful production build or evidence of a compiler error. No immediate build retry. Once current pressure returned to1normal, used the existing bounded dev launcher for the following browser proof.

- Kavita/Jaipur opened existing admitted Ananya Chauhan stay `SVR-STY-00900102`:[empty notes](empty-note-state.md). Blank submission rejected. [First source note](recorded-note.md) saved at5:55pm with supplied author/timing/context kept separately from recording clock.
- Correcting the transcribed document count without a reason [rejected](missing-correction-reason.md). Reasoned correction saved at5:56pm; [original and correction](preserved-original-correction.md) remain visible with their own text and attribution. No medicine, investigation, admission or discharge event created.
- [History](stay-history.md) shows both recorded events and opens the exact care entry. Initial browser review found the anchor included an internal note UUID; changed it to an append-stable ordinal such as `#stay-care-note-2`. [Final readable link and discard count](readable-source-link.json). No raw internal note ID is a visible label or navigation fragment. No new route/public-ID convention or database choice.
- Dirty Cancel→dismiss retained the exact unsaved textarea value; accepting discard left two recorded articles. No draft was silently saved.
- [Doctor read](doctor-read.md) sees both nurse entries and may record a separate account, with no correction controls for the nurse's source record. [Administrator read](administrator-read.md) sees both and has no write/correction control. [Observed local role counts](role-controls.json). Existing fixture duties only, no production authority claim.
- [390×844 correction sheet](correction-sheet-narrow.jpg): width390/client389/scroll389. [Care page](care-notes-narrow.jpg): width/client/scroll390. Warm shared shell/components unchanged. Console warnings/errors empty; viewport reset, context restored to Anjali/North and temporary tab closed.

After the anchor refinement, [8targeted tests, app typecheck/lint and boundaries passed](final-targeted-validation.log). This includes a fifth care-note test proving source anchors stay stable after a correction and never expose the internal UUID. The earlier705whole-suite count predates that fifth test; it is not relabelled706. Final production validation remains open, alongside the broader staff UI goal.

Fresh review fixtures include source care-note data but the already populated browser was not reset/reinstalled to obtain it. Browser-entered examples remain per-origin and are not backed up by Git. Before:none(separate base instance); prior investigation-only stay content is retained in the195review, not presented as a running196base.

## Later Optimized Validation

[Expansion197](../core-regression-195/report-refresh-197.md#completed-full-validation-and-optimized-smoke) reran the full suite after all196anchor changes:708tests, type/lint/boundary/catalogue and complete optimized Webpack build pass. The built stay history still opens `#stay-care-note-2`, original/correction content remains intact, and390px source view has no horizontal overflow. The earlier interrupted196build remains recorded above; its outstanding current-source validation is now satisfied by this fresh run.
