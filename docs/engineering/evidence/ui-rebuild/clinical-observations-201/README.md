# Consultation Observations — Increment201

## Scope And Canonical Meaning

The existing consultation overview now captures independent observations. This fills a real gap left by narrative-only consultation notes. Its local projection follows the existing [finding dictionary](../../../../domains/clinical-care/dictionary/clinical-context.md#finding): quantity/text/boolean/coded/missing are exclusive representations; method/conditions are supplied context; original source timing and person/organisation remain separate from recording time/account. No measurement, diagnosis, clinical interpretation, normal range, unit conversion, code lookup or decision is performed by saving.

The shared care-contracts clinical-observation-view owns value kinds, labels, strict validation, field metadata and presentation. Quantity uses the existing exact decimal grammar(18integer/6fractional digits), retaining supplied text precision. Values outside that technical representation or with unknown units can remain source text rather than rounded/interpreted quantities. A quantity needs a source unit OR an explicit dimensionless basis, never both. Coded values require the supplied code system; no code system is selected for the user. Missing needs an actual reason; absent Boolean does not become false. Optional method is not invented. Full anatomy/code-system/unit registries, charting, trends, ranges, clinical authority and device integration remain open/deferred.

## Ownership And Preservation

Observations belong to the existing scoped consultation owner, with optional observations on the read DTO so existing persisted contacts remain valid. No new store, app, route or migration. The assigned fixture doctor can capture/correct; existing consultation read visibility is unchanged. Owner commands recheck doctor/patient/business/clinic, expected observation version, strict payload and save-reference reuse. New measurements are separate observations; corrections append versions to the selected observation with a fresh required reason. Existing note drafts, signatures, addenda, arrivals, plans and financial data are not rewritten. A note signature is not an observation attestation. Historical exact note-version pages do not display current observations as though they were part of the signed version.

The existing shared Sheet/ConfiguredFields/FormSelection/Collapsible/RecordFieldList components are reused. No custom dropdown/input replacement. Correction dialogs open from the current observation but capture their expected version when opened; command rejection protects against later changes. Previous correction reasons are not silently reused. Page references stay in URLs/on-demand lookup, not routine observation content.

Patient Clinical History adds an observation-count link to the same consultation's #observations section. This is not a new patient-wide global record or a duplicate observation store. New fictional review datasets include source-only observation context; established browser records were not reset to obtain it.

## Automated Evidence

[Initial targeted output](targeted-validation.log):14tests/3files and app typecheck pass. Four new tests exercise exact decimal/source-time retention and note-signature preservation; retry/nonmatching payload; append-only corrections/stale/blank/foreign-context failure; five exclusive value branches, false versus missing, source code-system and unit/dimensionless requirements; compatibility with contacts without observations.

[Full source checks](full-validation.log):717tests/134files, type-contract checks, app typecheck/lint, architecture boundaries and catalogue checks pass. A subsequent presentation-only refinement clears old correction reasons on each dialog opening; browser verifies this and later build/lint results are recorded separately. Final whole-app lint passed after the reason-field refinement. The optimized build was interrupted during compilation by sustained system memory pressure(exit75,1149MiB observed, standard4096MiB job); no production-build pass is claimed. [Exact output](optimized-build-interrupted.log). No automatic same-workload retry.

## Witnessed Browser Checks

Existing Ananya Shah consultation SVR-CON-00900002, patient SVR-PAT-00900002, North Clinic; fictional records only. Signed note version1 remains signed with original2December text/time. Empty capture fails. Quantity36.800 with no unit/basis fails; supplied °C saves as36.800°C without rounding. Correction36.700 fails without reason, then appends version2 with reason while original36.800 remains under Previous Versions. Opening another correction has blank reason. [Retained source history](corrected-history.md). No second measurement or clinical outcome inferred.

Prior Weight is separately Not Available because the supplied paperwork contains no value/unit. The recording account/time and source's missing event time remain distinct. [Patient Clinical History](patient-history.md) shows2Observations and opens the exact same consultation anchor; note remains one signed version. Read-only Anjali can see current observations with no capture/correction buttons: [read-only evidence](read-only.md). Unit tests separately reject direct non-doctor/wrong-clinic commands.

390×844form screenshot [reviewed](observation-form-narrow.png); page client/scroll widths390/390 and sheet389/389, no page overflow. Dirty close/dismiss retains exact text; confirmed discard adds no observation. Desktop read layout reviewed and console warnings/errors empty. Original Anjali/North context restored; temporary tabs closed. These are local fixture checks, not real authorization, clinical safety certification or API integration.
