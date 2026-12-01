# Mmc opd downtime candidates

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="opd-downtime-bounded-mmcsamt-and-nic-candidate-outcomes"></a>

# OPD downtime: bounded MMC/SAMT and NIC candidate outcomes

<a id="mmcsamt-opd-downtime-bounded-candidate-outcome"></a>

[Software lifecycle](README.md) · [medical records](../../platform/records/README.md) · [reception](../../domains/patient-access/registration/entities/request-arrival-and-handoff.md) · [billing](../../domains/finance/self-pay/entities/receipt-allocation-and-refund.md) · [entities](../../domains/catalogue.md#opd-downtime-and-restored-source-candidates) · [sources](../sources.md#opd-downtime-and-restored-source-candidates) · [current review](../coverage-review.md) · [tracker](../history/research-log.md)

**18 November2026 — MMC and finite NIC outcomes accepted at their bounded search/access/currentness limits.** Coverage challenge accepted with readability corrections. Selected question: **OPD downtime → temporary records → restored-source reconciliation**. Initial MMC check: three public artifacts, within the five-artifact cap; no search queries or other institutional family in that check. The separately authorised finite NIC check follows below. The saved lead supplies backup/retrieval, authorship/access and general review policy, **not an obtained downtime/re-entry/reconciliation procedure or blank**. No detailed field/example trace is recommended from it. All **37 hypotheses remain U**, untested by us.

<a id="exact-artifacts-identity-and-bounded-inspection"></a>

## Exact artifacts, identity and bounded inspection

| Artifact | Access and inspection | Limit |
|---|---|---|
| **I — MMC information-management policy** | [Saved institutional original](https://connect.mmchospital.in/assets/scope_of_service/10._MMC-Chapter-10_IMS2.pdf), normally downloaded18November2026; **17 PDF pages, 1,031,708bytes**, SHA256 `dde06094d59e4fe47d6a5db72956613a194b8cbbaf07bd852f34b3a72c37483d`. Complete native text read; PDF1–4,7–8,10,13–14,17 rendered and visually read. Physical PDF numbers used below. | Cover: created15May2019, last revision1May2022, IMS identifier/17pages. History p2: original issue02/date20May2019, reviewed1May2023. Running header: AAC identifier, Issue02/Rev01,1May2022 and63-page denominator. Do not reconcile these differing events/identifiers or infer a later controlled edition. |
| **Institutional homepage/navigation check** | [connect.mmchospital.in](https://connect.mmchospital.in/) public HTML inspected for policy/form/manual/index/download links. Returned hospital navigation links to mmchospital.in, including patient-care; no relevant operational-policy/form index link identified. | A homepage check is not a site-wide absence finding. Privacy/refund links and brochure/accreditation-image links are not downtime records; they were not opened as substitutes. No accreditation claim validated. |
| **Linked patient-care page** | [Same institution's patient-care page](https://mmchospital.in/patient-care), public HTML/navigation inspected for relevant index/form links. No downtime/recovery policy or relevant policy/form index link obtained. | No further crawl, guessed directory/file paths, search engine or login. No inference about internal manuals or forms. |

I's p4 is its internal five-topic **contents** page, not a separate operational form library. No embedded PDF URI links were found. P2's amendment-sheet blank and p3's manual-copy control concern the **manual itself**, not temporary patient recording or a restored-record correction. The allowed cap is a maximum, not a reason to fetch unrelated material. Stop after these three artifacts.

<a id="supported-policy-candidates-versus-the-missing-downtime-joins"></a>

## Supported policy candidates versus the missing downtime joins

These are source-scoped **procedure candidates**, not inspected downtime fields, current role assignments or an operational sequence.

| Candidate foothold / original locator | What I actually states | What it does not establish |
|---|---|---|
| Backup custody — §1.6 item5, PDF7–8 | IT department responsible for electronic backup/secure storage; electronic data described on server, external hard drive and separate DVD storage. | No verified backup made, frequency, recoverable point, successful restore, usable/readable record, completeness or permission to overwrite another source. Multiple media are not recovery acceptance. |
| Retrieval and identity — §1.6 items6–7, PDF8; §2.5, PDF10 | Retrieval using patient MRD number; tracker cards when files retrieved. Separately, registration assigns six-digit UHID and gives a registration card. | No defined MRD↔UHID equivalence, temporary outage reference, issuer/crosswalk, duplicate-resolution procedure or provisional-to-restored association. Tracker card is not a recovery/re-entry log. |
| Record context — §1.6 case-sheet ordering, PDF8 | Record assembly lists several document types, including investigation reports and an accounts-department checklist. | No attachment/version inventory or conflict reconciliation; the accounts checklist is not open-bill/payment allocation or financial-work recovery. This largely inpatient ordering does not supply an OPD downtime packet. |
| Attribution and chronology — §§2.6,3.1–3.5, PDF10 | Authorised entries attributed by signature/name/date/time; page identifier, chronological documentation and approved forms. Written-error marking retains the erroneous entry; removal/erasure is prohibited by the policy. | No distinct actual care/event versus later entry/re-entry timestamps, delayed-entry convention, approving correction role, electronic amendment history or precedence between paper and digital copies. Do not turn a handwritten-error provision into IT overwrite authority. |
| Authorship versus access — §3.8 PDF12, §4.3 PDF13 | Inpatient record-type authorship table; management-authorised individual EMR levels distinguish viewing, entry and alteration. Existing [staff-authority study](../../platform/access/evidence/README.md#published-authority-boundaries) owns those broader distinctions. | No grant to a current individual, named downtime coordinator, IT restore authorisation, temporary access, reconciliation signatory or restored-use acceptance. Broad access prose does not erase individual limits. Clinical authorship, record correction, IT restore and management approval are different powers. |
| General record review — §5.2 PDF14 and §5.6 PDF17 | Quality review addresses timeliness, legibility/completeness, deficiency analysis and corrective action; audit team includes MS, nursing in-charge and quality coordinator. | Routine sampled audit is not post-outage record-by-record reconciliation or sign-off that restored records support resumed work. No recovery checklist blank or receiving acceptance record supplied. |

P3's manual-control approval table and p1's signed cover identify policy-control roles, not each recovery decision. No care-team clinical countersignature requirement is converted into a restore approval. Retention/disclosure policy is not reinterpreted as permission for this research to access patient files or backups, and its period/disposal wording is not adopted as current law or operational advice.

<a id="exact-unresolved-candidate-relationships"></a>

## Exact unresolved candidate relationships

The lead does not establish the following; these are evidence questions, **not invented fields or mandatory workflow steps**:

- Who declares downtime, permits temporary recording and keeps a responsible reception/records/billing receiver? What source governs during the outage and after restoration—paper, digital or a scoped combination? I supplies no default priority rule.
- Which source-issued temporary record/reference belongs with which original patient/OPD attendance and later restored record? How are conflicting references, duplicate entries, document versions and missing attachments resolved without erasing originals?
- How are actual consultation/care/event time and later documentation/re-entry time distinguished? What supports an authorised correction without backdating?
- Who checks completeness and association, who may amend each clinical/administrative/financial source, and who approves/acknowledges any reconciliation? A management access level is not a specific delegated correction decision.
- If billing was interrupted, what establishes original bills/receipts, later posting/allocation and unresolved work? No open-financial-work restart rule follows from a named accounts checklist.
- What evidence separately proves hardware/network restoration, data readability, complete recovered content, resolved source conflicts and **actual resumed authorised work**? A backup, login, successful technical restore or closed support ticket alone cannot establish all of them; support closure is not clinical sign-off.

No local outage frequency, delay, error, financial loss, clinical consequence or staff burden measured. No systems/accounts/backups/patient files accessed; no restore, drill, test, remediation or reporting performed.

<a id="candidate-recommendation-and-next-direction"></a>

## Candidate recommendation and next direction

**Return a bounded no-downtime-artifact outcome, with the above ordinary policy footholds retained.** Do not promote I into a downtime field trace, reconstruct a paper form, or add a fictional reconciliation to fill its silence. Published policy is not witnessed execution, current adoption, accepted authority or restored service.

NIC eHospital operational/support documentation was selected as the one further direction for the same question. The finite follow-up below records all four queries, screened results and primary-page access limits; no suitable operational artifact selected. Existing R8 remains registration-output evidence only.
Reuse existing patient/OPD record, identifier issuer, document/version/custody, staff authority, software change and billing/allocation homes. Ordinary authorised source definitions, preserved originals, accountable reconciliation and current software capability need evidence before any AI comparison; later local validation would still require separately authorised attributable practice/records evidence. **No new AI proposal, customer/product choice, architecture/schema/UI, implementation, outreach, commit or push.**

<a id="nic-ehospital-finite-follow-up-18-november2026"></a>

## NIC eHospital finite follow-up —18 November2026

**Finite NIC outcome accepted, including malformed first query and incomplete public-page access; no exhaustive-inspection or absence claim.** Four searches complete, no fifth query or other hospital family. **No suitable public operational downtime/re-entry/source-reconciliation artifact obtained.** This is an access- and search-bounded outcome, not proof NIC lacks such procedures or offline registration capability. No detailed trace/example or reconstructed record.

<a id="exact-searches-and-screened-results"></a>

### Exact searches and screened results

Queries were issued in two pairs. The search tool combined each pair's results; result classes below describe batch-level screening, not an independently isolated attribution of each hit to a single query.

| Query, in order | Relevant result class and disposition |
|---|---|
| `site.ehospital.gov.in manual offline registration downtime reconciliation` | The `site.` prefix was malformed and did not enforce a domain restriction. Counted against the cap, not rerun. General eHospital material and non-NIC patient-feedback CSV-upload material surfaced; the latter is a different task and not adopted. |
| `site:ehospital.gov.in "offline" "registration"` | Programme/module pages and existing patient-registration manual surfaced. No explicit outage→temporary source→reconciliation/acceptance family identified. Third-party framework/example results not used. |
| `site:ehospital.nic.in "offline" registration manual` | Results included public programme/module pages rather than an obtained offline-registration operating procedure. A search match/capability description is not a witnessed offline feature, training demonstration or reconciliation rule. |
| `site:ehospital.gov.in downtime "registration" manual reconciliation` | Existing registration manual, module/queue descriptions, ABHA instructions and a18July2022-named release note surfaced. Indexed registration/validation or authentication material was not treated as downtime procedure; release-note content not opened as a substitute. No suitable candidate identified. |

No claim that every result was inspected in full. Live registration, onboarding, login, queue/status and helpdesk records were not opened or used. Search result titles/snippets alone do not establish procedures, versions, fields or actual practice. The [already accepted R8 registration-output trace](../../domains/patient-access/registration/nic-opd-output-trace.md) remains separate; its manual was not re-read or redescribed as new recovery evidence.

<a id="public-primary-pages-and-access-limits"></a>

### Public primary pages and access limits

Only the NIC/eHospital programme family is retained here, without a backup/access comparator:

- **[NIC eHospital project page](https://www.nic.gov.in/project/ehospital/):** normal public text read, page footer last-updated27May2026. Describes programme services and technical helpdesk assistance; no downtime, provisional/manual association or post-outage acceptance procedure identified on this page. A page-update stamp is not a manual edition, current facility adoption or an operative local SOP. No support request sent.
- **[eHospital module list](https://ehospital.gov.in/ehospitalsso/ehosModuleList.jsp):** normal public text read. Registration/appointment, billing and queue capabilities described, without an operative edition/date established. It supplies no inspected outage declaration, delayed-entry, source-priority, reconciliation/conflict or restored-use acceptance instructions. Registration without ABHA is not shown to mean registration without network/system availability.
- **[Public hospital FAQ](https://server2.ehospital.gov.in/ehospital/faqHospital.jsp):** normal web retrieval timed out; one ordinary verified-TLS download attempt also timed out after30seconds. Indexed general FAQ text is not full-page inspection. Stop; no TLS/challenge bypass, credential use or guessed endpoint.
- **[NextGen public landing](https://nextgen.ehospital.nic.in/):** normal web retrieval timed out. The search-surfaced [gov.in landing](https://nextgen.ehospital.gov.in/) returned a651-byte HTML JavaScript application shell in one ordinary download, with no readable document links in that response. Search-indexed service text is not full rendered-document navigation. No scripts/APIs/endpoints explored, account opened or client functionality tested. Access is incomplete, so no claim that the rendered site contains no manuals.

No new versioned operational manual, downtime blank or training artifact is selected. Generic cloud, support or module claims cannot supply missing source authority or a mandatory recovery sequence. No offline feature, automatic synchronisation, conflict rule or successful reconciliation is inferred from silence or a page title.

<a id="finite-stopping-outcome-and-remaining-evidence"></a>

### Finite stopping outcome and remaining evidence

The [unresolved relationships above](#exact-unresolved-candidate-relationships) remain open: authorised temporary recording and issuer/reference association; event versus later entry time; paper/digital precedence; document/version/attachment and open-financial-work conflicts; separately delegated authorship/correction/restore/approval; completeness/reconciliation and accepted resumed work. The NIC result adds no fields or permission to fill those gaps. Hardware/network restored, backup made, readable data, complete content, reconciled sources and actual resumed work remain distinct; support closure is not clinical sign-off.

**Stop this question's public-source check here.** Both MMC and this finite NIC check leave real reconciliation for later separately authorised staff/local evidence. No more synonym queries, other hospital expansion, MMC retry or reopened JITM/JMMCRI/buyer-award lead. At the NIC checkpoint, remote consultation remained next and unsearched. It is now separately selected in the [remote consultation candidate home](../../domains/patient-access/registration/remote-outpatient-consultation-candidates.md); this does not reopen downtime. Ordinary source definitions, preserved originals, accountable checking and current software evidence precede AI; all37 hypotheses remain U. No systems/accounts/patient or backup files, operational drill/test/restore, remediation, outreach, schema/code, implementation or shipping.

<a id="navigation-and-review-boundary"></a>

## Navigation and review boundary

Finite NIC outcome accepted; no detailed downtime trace/example, retry or expanded downtime source family. Source/currentness/permission and execution limits remain open. Temporary downloads/renders removed after validation.

**198 Markdown files /3,669 local links /0errors; all37 U unchanged.** Existing owning/software/medical-records/reception/billing/entity/source/tracker/current-review routes resolve. MMC three-artifact and NIC four-search bounds held; no detailed trace/example or duplicate owner. Previous title anchor retained.
