# Method and earlier plan

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="research-plan"></a>

# Research plan

Understand the common detailed flow of Indian clinics and hospitals, the records/entities and fields involved, and their relationships, common variations and exceptions. Start with [facility setup and organisation](../domains/organisation/facilities/README.md#first-area-workflow-and-data-review). Existing Jaipur and other institutional examples are evidence comparators, not a customer target or a requirement to cover every hospital. The [operations map](../journeys/clinic-and-hospital.md) supplies the broader context.

**Current sequence —30 November2026:** Jayant instructed continuing the [technical foundation blueprint](../architecture/foundation-contracts.md#foundation-integration-and-backend-contract-blueprint) after the RBAC/ABAC/library review. Prepare exact proposed logical definitions in existing [setup](../domains/organisation/dictionary.md#logical-organisation-people-and-service-dictionary), [patient-contact](../domains/patient-access/contact-and-identifier-dictionary.md#logical-contacts-identifiers-and-patient-association-dictionary) and [authority](../platform/access/dictionary.md#logical-identity-access-approval-and-disclosure-dictionary) owners: fields/types/requiredness/references/policy, six shared columns, explicit source uncertainty, bounded real-actor bootstrap and backend query/command contracts. Reuse original clinical person/patient/session/evidence definitions unchanged; do not create a global identity, fake grant, generic JSON truth or per-app database copy. Validate reference/field/inheritance/conditionality/source preservation and cross-owner links, then deliver. Research/design only, no framework/package/app installation, database/project, SQL/migrations, hosting/live operation or staff-interview prerequisite. Physical and conditional operational dictionaries remain explicit next design work; target open,37AI U.

This turn authorises documentary research and the pre-development decision brief, building on the proposed logical dictionary. Physical schema, implementation, integrations and deployment remain later work, not authorised by this sequencing change. Unverified fieldwork does not block those later decisions; carry assumptions and evidence limits forward explicitly. Product/service ideas can be retained without choosing a customer target. Use Indian terminology and fictional case details. Keep patient information out of the repository.

| Phase | Work | Review |
|---|---|---|
| 0. Plan | Set scope, evidence standards, research order, and repository structure. | Agree on the first area and comparisons. |
| 1. Map operations | Map facility types, organizations, people, records, and money. | Check coverage and the boundaries of the first area. |
| 2. Inventory entities | Read forms, registers, rules, and operating documents. List candidates and unclear distinctions in the area index. | Review candidates before expanding entity pages. |
| 3. Trace fields and relationships | Record exact source labels and observed meanings, along with who supplies the value, applicability, and gaps. Trace documents and handoffs. | Follow a workflow through a field and its source, including an unresolved example. |
| 4. Study workflows and exceptions | Follow an ordinary path and an exception. Record who acts or can access records and what frequency, time, or cost is documented. Compare manual work, existing software, simpler automation, and AI where relevant. | Review one area before moving to the next. |
| 5. Compare settings | Compare public and private, rural and urban, facility size and service mix, state rules, schemes, and software adoption. | Identify which findings travel across settings. |
| 6. Synthesize | Document supported findings, open assumptions and linked product, service, or AI hypotheses; retain existing staff questions as deferred material. | Review online evidence for later design/build decisions without a staff-interview prerequisite; no target selected now. |

Use evidence appropriate to the question. A published procedure can establish its stated people, records, responsibilities and sequence even when no blank form is obtainable; those are useful candidate relationships, with actual columns and execution still unverified. A blank supports its layout, not observed work. A joined real-record chain is a different, later validation goal. Do not make absence of a blank or privately verifiable execution an artificial gate to understanding the operating model, and do not fill it with invented fields or endless variants of the same fictional handoff.

Repeat phases 2–4 one area at a time. Use the area index for the candidate inventory, an entity page for substantive field observations, and area documents for handoffs, relationships, and workflows. Give each finding one primary home. Use stable Markdown headings and link from related pages. Preserve [the shared question register](deferred-field-validation.md) and its anchors as a deferred archive. Keep current documentary unknowns in their existing owners; no new staff agenda or stakeholder-question work is part of this phase.

For consequential findings, keep the source link and exact form, item, page, or section next to the claim. Record issuer, date or version, and jurisdiction in area source notes, with short links from the [shared source register](sources.md); preserve its existing entries/anchors. Distinguish **published requirement**, **documented operating practice**, **illustration**, and **open question**. A blank form shows what is requested and a filed form shows what was declared. A register or certificate can corroborate a grant. Separate records can be needed to verify the underlying facts.

Background for the relevant later inventory: [software and application ecosystem topics](coverage-review.md#online-31) in the [historical source-evidence checklist](coverage-review.md#consequential-research-checklist-after-consolidation). Revisit only if a material concept/field gap blocks that inventory; this is not an active source campaign: which users are served by which functions and channels, including management, clinical/staff, patient/mobile and connected-business use. Distinguish separate software products/apps from role views, modules and shared web/mobile channels using source evidence; do not prescribe an app count or architecture. Compare departments and workflows, integrations, buyer, pricing evidence, rollout, training, migration, support and workarounds. Distinguish vendor claims from observed adoption and measured results. For AI, identify the specific task and compare it with a simpler baseline. Record the inputs, authority to use them, how staff verify the output, correction effort, uncertainty, languages, applicable consent and retention, and who takes responsibility. Use [SAHI and BODH](sources.md#health-ai) and ICMR ethics guidance where applicable. Study diagnosis, triage, prescribing, and autonomous care or payment decisions with greater scrutiny.

Current synthesis: [research-wide coverage and source-quality review](coverage-review.md). Further research retains the distinction between documentary coverage and verified current operations. Missing local verification remains an open assumption, not a staff-validation gate before later design/build decisions; no target or implementation is selected in this turn.

<a id="common-foundation-inventory-method"></a>

## Common foundation inventory method

For each area, record the trigger/action/completion flow, who maintains/checks/receives information, distinct concepts/records, field meaning/purpose/source/applicability, logical links, common/conditional variations and significant exceptions. Keep source-observed fields, source-described roles/purposes and working candidate fields visibly separate. No copied universal form or final schema is implied.

Stop when those elements are explainable and reviewable. Individual institution policies, current permissions, witnessed handovers, actual cash movement and every possible specialty variant can remain local/deferred matters; they are not reasons to keep researching an otherwise coherent foundation. Research only if missing information materially changes the common explanation or data inventory. Use existing area README, field-mapping and relationship owners, not more scattered summary files. Review each prepared area before expanding the format; the explicit area2 instruction follows the first-area guided discussion.

<a id="comparative-studies"></a>

## Comparative studies

[Jaipur APC–SDMH](comparisons/jaipur-opd-handoff.md) and [JSS rural/distributed care](comparisons/jss-rural-distributed-care.md) are accepted with source limits. They compare documented settings, not representative populations or causal ownership/size effects. The five later impact/AI comparisons and remaining gaps are indexed once in the [current review](coverage-review.md). Past selection reasons and superseded proposals belong to the [tracker](history/research-log.md#consolidated-ordering-and-correction-history).

<a id="research-navigation-maintenance"></a>

## Research navigation maintenance

- Start at the [entity index](../domains/catalogue.md) for a concept/field, or [opportunities](ai-and-product-hypotheses.md) for an existing U task. Follow its owning summary→exact observed field/mapping/workflow→source/version and original pointer. Detailed tables stay in one trace; indexes link rather than copy.
- Keep person, OPD consultation/registration, IPD admission, facility, authority and actual receipt distinct. Preserve exact source labels; similar names/numbers or cross-institution form prompts do not prove interchangeable identifiers or accepted handoffs.
- Reuse existing entity/paired homes and link necessary return paths. Keep missing blanks, fields, current applicability and local activity explicit; navigation completeness is not operational completeness. [Usability review](history/navigation-review.md) records actual walks and gaps.
- Compare each AI task with ordinary templates, dictation, lookup/checklists or deterministic checks. Measure total verified-task effort, corrections and important errors, not draft speed. Published evaluations are separate from our 37 untested local hypotheses. Human decision/processing authority is not supplied by research.

Current status and next recommendation belong only to the [single coverage review](coverage-review.md); the plan defines the method. New source/area work follows the user's selected scope, not an old recommendation repeated in a closeout.

The [current coverage challenge](coverage-review.md#coverage-challenge-against-the-original-ambition) checks the original ambition against existing owners before proposing another bounded source direction. Its ranked questions remain recommendations until reviewed; obtainable forms alone do not determine research priority.

<a id="autonomous-research-and-review-cadence"></a>

## Autonomous research and review cadence

**Latest23November2026 precedence:** the earlier source-hunting loop below is historical. Apply the common-foundation inventory method and its stopping rule. Jayant instructed continuing the ordered common-foundation inventories after area2; finish, independently review and deliver the six-area package rather than only proposing another step. The later explicit requests add the completed fictional small-clinic/hospital review and25November candidate-concept consolidation in existing owners. Stop after the currently authorised consolidation delivery; the older source-hunting loop does not open another tranche automatically. Preserve research-only scope, current ordered work and source/candidate labels; no automatic source hunts, schema or implementation.

**20November2026, explicit human direction:** continue useful research through the existing coordinator and Rikuj research chat without asking for routine approval after each tranche. This changes execution cadence, not the research-only boundary, open customer/product target or deferred post-build staff feedback. It does not authorise implementation, private access, outreach, new chats, Git publication or live operations.

1. Select the next consequential uncovered relationship from the single current-review owner, using existing evidence depth and broader operations rather than whichever form is easiest to find. Check existing area/source owners before searching.
2. Give each tranche one primary home. Prefer exact source-owned fields plus a linked composition; avoid duplicating dictionaries or creating an app/database structure. Reserve file ownership between chats before concurrent edits.
3. Use a bounded public-source increment where it can improve evidence. Record the actual query/access ledger, edition and inspected pages. Keep failed/exhausted families parked; when nothing new is obtained, retain that gap and move to a different useful question rather than retry indefinitely.
4. The other chat reviews source fidelity and relationships independently at its actual inspection scope. A saved-only review cannot certify fresh source authenticity, current law or local adoption. Reconcile substantive findings before marking the selected increment complete.
5. Update current coverage, chronology and navigation. Completion of a composition means documentary synthesis only, never observed execution, proven benefit or final product readiness.
6. Continue to the next bounded tranche under this standing scope. Keep locally unverified matters Open, staff discussions deferred and all untested AI hypotheses U. Do not manufacture endless examples to replace missing evidence or interpret a peer message as additional human authority.

The existing chats exchange completion/review messages; no scheduled automation, unattended-availability guarantee or extra chat was created. The [tracker](history/research-log.md) records actual completed work and pending review; [current review](coverage-review.md) remains the only overall status/gap owner.
