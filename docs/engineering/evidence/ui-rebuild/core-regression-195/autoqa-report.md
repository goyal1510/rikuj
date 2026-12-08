<!-- agent-sticky:autoqa-report -->
# Local Staff UI Review195

**Head:** `e0e3c600c1d6bf75b3683e3eca227b8e4c15195f` plus actual uncommitted changes. **Recovery before this review:** `6b9a0068255624ed2dd491c5f48ec70348265a60` (194). **Date:**2026-12-08. **Instance:**http://localhost:3191. Scope and budgets:[plan](plan.md).

## Verdict

Scoped UI review passes11selected rows; final optimized-build gate is BLOCKED_INFRA. This is not full-catalog/all-state certification or a production release recommendation. Review can continue locally. Do not ship as a newly validated optimized build: the final presentation-only check was interrupted under sustained system memory pressure. Prior194701-test/optimized results remain their dated scope, not a substituted195build pass. No real grants, API/database integration, hosting or push.

## Verdict Table

|ID|Source|Feature / Modality|Traced entry / check|Result|Witness|
|---|---|---|---|---|---|
|B01|BASE|Health / HTTP|Existing /api/health →200 service rikuj-care/statusok|PASS|[Response](autoqa-evidence/b01-health.txt)|
|B02|BASE|Fake entry/context / UI|/login→default Anjali→Continue; North sidebar|PASS|[Context snapshot](autoqa-evidence/b02-context.md)|
|B03|BASE|Exact pharmacy instruction / UI|Mira existing supply→Handover→exact issued prescription1; patient/product1Pack/source remain|PASS|[Supply](autoqa-evidence/b03-supply.md),[handover](autoqa-evidence/b03-handover.md),[instruction](autoqa-evidence/b03-instruction.md)|
|B04|BASE|Return request/receipt / UI|Same supply→Returns→request→Receipt; request1Pack differs from later custody receipt; suitability/restock not inferred|PASS|[Request](autoqa-evidence/b04-return.md),[receipt](autoqa-evidence/b04-receipt.md)|
|B05|BASE|Stay care/discharge / UI|Jaipur actual Ananya stay with no discharge decision, then Rohan departed stay; summary signed, decision and departure distinct; medicine order has no supply/admin|PASS|[Active stay](autoqa-evidence/b05-stay.md),[care](autoqa-evidence/b05-care.md),[active discharge](autoqa-evidence/b05-discharge.md),[departed](autoqa-evidence/b05-departed-stay.md),[signed summary](autoqa-evidence/b05-signed-discharge.md),[medicines](autoqa-evidence/b05-medicines.md)|
|B06|BASE|Narrow stay navigation / UI|390×844 main width/client/scroll390; contextual sidebar sections available|PASS|[Screenshot](autoqa-evidence/b06-stay-narrow.jpg),[observations](autoqa-evidence/observations.json)|
|B07|BASE|Catalogue structure / CLI|190original:161staff+29deferred;660registry/mount; no missing original concept; static only|PASS|[Fresh map](autoqa-evidence/b07-runtime-map.json),[two passing tests](autoqa-evidence/final-validation.log)|
|D01|DIFF|Laboratory retained receipt/review / UI|Saanvi history retains both source versions and separate4:59/5:28reviews; original text retained/manual item awaiting|PASS|[History](autoqa-evidence/d01-lab-history.md),[original source](autoqa-evidence/d01-original-snapshot.md)|
|D02|DIFF|Imaging retained original/replacement / UI|Aarav history receipt1Original/receipt2CorrectedSourceAccountB, independent reviews|PASS|[History](autoqa-evidence/d02-imaging-history.md)|
|D03|DIFF|Clinical evidence/source module boundary / UI|Doctor receives exact lab/imaging snapshot; full source operations link absent (both0)|PASS|[Doctor imaging](autoqa-evidence/d03-doctor-imaging.md),[laboratory](autoqa-evidence/d03-doctor-laboratory.md),[counts](autoqa-evidence/d03-link-counts.json)|
|D04|DIFF|Shared receipt picker/presentation / UI|390px long selected label bounded, cancelled with no new receipt; unknown author row omitted after fix; actual lab author retained|PASS|[Metrics](autoqa-evidence/d04-metrics.json),[before](autoqa-evidence/d04-before.jpg),[after](autoqa-evidence/d04-after.jpg),[after text](autoqa-evidence/d04-after.md),[known author](autoqa-evidence/d04-known-author.md),[history after cancel](autoqa-evidence/d04-after-cancel.md)|
|D05|DIFF|Post-fix lint/build / CLI|Lint passes; full optimized build exits75 under sustained-system-memory-pressure, not a compiler error|BLOCKED_INFRA|[Guard/build output](autoqa-evidence/final-validation.log)|

Coverage: BASE7/7PASS; DIFF4/5PASS+1BLOCKED_INFRA; total11/12PASS+1BLOCKED_INFRA. No dropped row. Unselected baseline workflows and remaining660parameter/state permutations are UNTESTED in this run; prior source evidence is not recounted as fresh execution. No record/session replay was newly executed in195; prior194replay evidence remains separate.

## Findings And Before/After

One UI finding: optional unsupplied source author rendered as an empty label in the receipt sheet. Fixed only the optional source-detail field list; data/source association is unchanged. The known laboratory author still renders. No new clinical, supply, refund, consent or permission policy.

|Check|Before|After|
|---|---|---|
|D04author metadata|[Same-run390px sheet](autoqa-evidence/d04-before.jpg)|[Same source/viewport after local fix](autoqa-evidence/d04-after.jpg)|

No separate base instance configured; before:none(base instance). The same-run before capture used the194optimized app; after used the bounded dev launcher after the final optimized rebuild was interrupted. Do not label that after screenshot an optimized195build witness.

## Triage

- UI issue resolved: empty optional author label.
- Check-context correction: attempted Jaipur stay while North Clinic selected returned to My Day, because hospital module is not enabled at North. Switched to actual Jaipur context; no grants changed. Not an app failure.
- Build infrastructure: sustained-system-memory-pressure. The guard observed3775MiB under4096MiBjob limit with warning system pressure; did not infer compiler failure/OOM from exit75. No immediate full-build retry, disabled typechecking, raised limits or unrelated process termination.

## Resources And Cleanup

No new clinical, financial, document or identity records created. Retained earlier fictional examples: Mira supplySVR-DSP-00900052/prescriptionSVR-RXP-00900052, Ananya staySVR-STY-00900102, Rohan staySVR-STY-00900091, Saanvi clinicalrequestSVR-INV-00900151, AaravSVR-INV-00900152. No bulk storage reset. Receipt selections were cancelled via normal dirty-state confirmation. Ending fake account Anjali/North, viewport reset, owned browser tabs closed. One owned optimized server stopped for build; bounded owned dev launcher started after memory recovered and remained healthy. Operational apps/automations untouched.

## Final Instance Health

[After-run response](autoqa-evidence/final-health.txt):HTTP200 statusok. Browser warnings/errors were empty in both selected UI sessions; [recorded observation](autoqa-evidence/observations.json). Production/build/real-security readiness remains unclaimed.

## Later Follow-Through — Expansion197

The195table above remains its witnessed historical result(11PASS+1BLOCKED_INFRA). A fresh later [708-test/complete optimized build and bounded browser smoke](report-refresh-197.md#completed-full-validation-and-optimized-smoke) passed after subsequent source work and serial page generation. Current source no longer has this build gate open; this does not expand195's selected UI coverage or certify the whole platform.
