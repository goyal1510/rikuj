# Clinical Recorded Changes — Increment 205

Recorded Changes now projects explicit recording events for consultation notes, signatures, observations, allergy/medicine statements and medicine reviews. Source clocks, clinical author and signer are not recording-actor fallbacks. Legacy entries without explicit recording facts do not acquire fabricated events. Generic clinical record-family labels and patient names appear in this feed, not note bodies, observation values or medicine details. Existing local profile/clinic/patient guards apply; this is not production authentication or a complete platform audit trail.

Central registry routes open exact observation/history versions and immutable medicine reviews. Malformed versions, ambiguous references, wrong parent and wrong clinic do not fall back to the latest record. Historical detail uses shared field presentation; no correction/sign controls appear on these source pages. Note recording/signature capture now has explicit recording metadata. Origin statement version changes do not rewrite previously recorded review snapshots.

## Witnessed Browser Checks

- [Historical observation](historical-observation.md): version 1 retains 36.800 °C after version 2 records 36.700 °C. Read-only source page flags Later Version Exists.
- [Malformed version](invalid-version.md), [wrong parent](wrong-parent.md) and [wrong clinic](wrong-clinic.md) show unavailable; no guessed source.
- [Historical medicine](historical-medicine.md) preserves the old wording. [Exact medicine review](exact-medicine-review.md) retains captured version 2 independently of source version 3.
- [New signed note](new-signed-note.md) belongs only to the returning consultation; [signature source](signed-note-source.md) and [clinical feed](clinical-feed.md) retain separate note/signature recording events. Existing original signed note stays unchanged.
- Reception-only Rohan cannot read clinical source content: [observed redirect](reception-denial.json) reaches My Day. This existing access fallback is not an explanatory Forbidden page; clearer permission navigation remains open. It is not proof of real server access controls.
- Clinical plus Anjali Recording Account returns zero matching rows while summary cards retain their full population. Doctor selection restores twelve clinical recording events.
- Resumed review at localhost on 8 December confirms the same immutable review. [390px review](review-narrow.png): document/main widths 390/390; no horizontal overflow, warning/error console empty. Viewport restored and owned tab closed. The alternative 127.0.0.1 origin had separate browser storage and no matching source; no data was copied between origins.

## Automated Evidence And Limits

[Full validation](full-validation.log): 732 tests / 137 files, type contracts, app typecheck/lint, boundaries and dependency catalogue passed before the final unavailable-source presentation refinement. [Final checks](final-types.log) cover that refinement with app typecheck, focused lint and catalogue tests. [Catalogue](catalogue.json) records 663 registered/mounted runtime patterns, no missing mounts; original 161 staff/conditional and 29 deferred destinations remain distinct from workflow certification.

No new production build passed after these changes: earlier attempts yielded to memory/office priority. The optimized gate remains open. No DB/API/migration, real grants, live actions or hosting. All code and evidence through this increment were saved in user-requested direct-main commit 4ae805b; this explanatory note and subsequent work remain local until another explicit push request. Git contains fixtures/evidence, not browser-storage backups.
