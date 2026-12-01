# Remote outpatient consultation candidates

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="remote-outpatient-consultation-candidates-esanjeevani"></a>

# Remote outpatient consultation candidates: eSanjeevani

[Reception](README.md) · [patient/record handoff](entities/request-arrival-and-handoff.md) · [entities](../../catalogue.md#remote-outpatient-consultation-candidates) · [sources](../../../research/sources.md#remote-outpatient-consultation-candidates) · [single current review](../../../research/coverage-review.md) · [tracker](../../../research/history/research-log.md)

**18 November2026 — candidate evidence accepted only at legacy-text/public-FAQ/programme-model/access-limited scope.** Finite NIC downtime outcome accepted, including malformed-query and incomplete-access limits; no retry or detailed downtime trace. Selected next question: one Indian remote outpatient consultation path, including technical interruption and onward records. Four targeted queries complete; one coherent eSanjeevani public-primary family retained, **no comparator**. No detailed field/example trace, current local use or care outcome established. All **37 local ideas remain U**, untested by us.

<a id="originals-provenance-and-access"></a>

## Originals, provenance and access

| Candidate/source | Locator, version/date and inspection | Evidence limit |
|---|---|---|
| **R1 — legacy citizen guide** | [Government of Assam ASACS-hosted original](https://asacs.assam.gov.in/sites/default/files/swf_utility_folder/departments/asacs_lipl_in_oid_7/menu/right_menu/right_menu/userguide_patients.pdf), *eSanjeevaniOPD1.0 [Proto] – A user guide (for Citizens)*. Web PDF reader reports13pages; full extracted text read. Attribution to MoHFW/C-DAC Mohali; no substantive publication/revision date established. Physical PDF-page locators below use reader page index+1. | Direct normal download404; PDF screenshots timed out. **Text-inspected guide, no visual screen/field verification.** Legacy/prototype label is not current UI or operative law. No local file/hash or byte-equivalence claim. |
| **R2 — government programme/download page** | [NHM Assam eSanjeevani page](https://nhm.assam.gov.in/portlets/esanjeevani-opd), normal web text read; footer reviewed/updated13October2026. Lists a patient guide and distinguishes direct and assisted models. Its [search-surfaced guide URL](https://nhm.assam.gov.in/sites/default/files/swf_utility_folder/departments/nhm_lipl_in_oid_6/portlet/level_1/files/userguide_patients_1.pdf) failed normal download404/web timeout. | Current listing does not update the legacy guide's edition or verify adoption. R1 is a same-titled government-hosted candidate; no identity/equality between the two PDF files established. Programme impact/AI/promotional claims and aggregate counters not adopted as results. |
| **R3 — rendered official public help** | [MoHFW eSanjeevani](https://esanjeevani.mohfw.gov.in/#/) → [FAQ](https://esanjeevani.mohfw.gov.in/#/faq) Categories1–2, eight displayed questions, read in public browser18November2026; Category2 expanded, FAQ screenshot checked. Support navigation displayed a public enquiry form; nothing entered/submitted. | No substantive FAQ issue/revision date established;2026 footer is not a version. Web reader403 and ordinary HTML yielded a JS shell; normal browser rendering succeeded without authentication/challenge interaction. This observes **public information**, not patient/doctor systems or consultation use. |

The live homepage also separates direct and assisted service. R2 describes a community health officer helping a patient at a spoke connect with a hub clinician; **that is a different path from R1's direct queue**, not a helper workflow proved by the citizen guide. Neither is evidence for a prescheduled private appointment model. No private comparator was needed; saved Apollo home-care terms were not expanded into a new remote-service contract study.

<a id="candidate-operating-path-from-readable-sources"></a>

## Candidate operating path from readable sources

**R1 text-only locators:** PDF6–7 registration/attachments and generation of patient identity/token; PDF8 token login/cancellation; PDF9 waiting queue; PDF10–11 call/chat/prescription; PDF12 past consultation access; PDF13 support direction. Its token denotes queue position at generation. It describes refreshing when no doctor appears available, and a two-minute activated-call-button window after which the token returns to the queue. Doctor answering precedes video interaction. Prescription viewing link is sent by SMS; printing/history access described. **This pre-call rule is not a mid-call reconnection policy.**

**R3 FAQ statements:** patient service is free; state governments draw the doctor panel; doctor prepares electronic prescription; patient identity described as persistent and remembered using mobile number. These are undated programme assertions, not current patient matching, credential grants or verified completed care. Free to patient is not zero operating cost, private entitlement or selected customer/target.

<a id="relationships-to-review-before-tracing"></a>

## Relationships to review before tracing

The source observations above are not a full source-field mapping. The following missing joins are questions, not invented record fields or mandatory workflow steps.

| Candidate relationship | Scope and precise unresolved evidence |
|---|---|
| Patient, account contact and possible helper | R1's citizen path does not establish a separate helper's authority, shared/reassigned-mobile handling, identity discrepancy resolution, age/representative eligibility or verified patient-to-contact relation. R3's persistent-ID assertion is not an issuer crosswalk to hospital UHID, ABHA or an actual consultation reference. |
| Organisation, platform and clinician | MoHFW/programme, C-DAC technical role, state panel and actual consulting doctor are distinct. No individual current privileges, accepted assignment, service-site responsibility, cover or failed-contact owner verified. Public branding/footer is not an individual grant. |
| Eligibility, consent and sharing | No usable patient/helper consent or representative-verification lifecycle established from readable guide text and inspected FAQ. Guide screenshots remain uninspected, so no claim that consent controls are absent. Uploading, account authentication, device camera permission, clinical agreement and permission for onward disclosure are different. Linked standards/legal PDFs were not treated as newly verified current law. |
| Availability, queue and contact | Registration, patient identifier, token, queue position, enabled call control, doctor answer and actual consultation are separate. No appointment time or confirmed booking imposed on this queue-first source. No verified waiting duration, missed-call handling, token validity across sessions or clinician acceptance log. |
| Technical interruption and return | R1 addresses no-doctor display and not using an activated call control in time; it does **not establish mid-call disconnect/reconnect**, unanswered-call outcome, same-versus-different doctor return, retained queue position, re-registration or accepted continuation. No inference that refresh/requeue resolves interrupted care. No new troubleshooting instructions supplied. |
| Consulted material and issued record | Attached source report/version, clinician receipt/review, authored consultation/prescription, link sent, correct recipient access and understandable output need separate evidence. No visual prescription/report template, amendment/version rule, attachment acknowledgement, delivery/read receipt or corrected-version notification obtained. A generated prescription or successful video connection is not understood/completed care. |
| Pending/onward work | No joined referral/request → destination acceptance → report return/clinician review or accountable unresolved-follow-up receiver established. History access is not accepted future work. Do not invent clinical suitability, triage, treatment, medicines or thresholds. |
| Money and unresolved service | Free-to-patient FAQ does not prove zero staff/platform/connectivity costs or a private fee/refund agreement. No patient charge, refund obligation, operating cost or payment event inferred. No paid comparator selected. |

Reuse [patient](entities/patient.md), [OPD consultation/note](../../clinical-care/consultation/entities/opd-consultation-and-note.md), [staff authority](../../../platform/access/evidence/README.md), [records release/custody](../../../platform/records/entities/release-authority-custody-and-hold.md), [referral/acceptance](../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md) and [payment/allocation](../../finance/self-pay/entities/receipt-allocation-and-refund.md). A remote channel merits this substantive record in reception, not a new area or duplicated person/authority/record/payment definitions.

<a id="bounded-queries-and-exclusions"></a>

## Bounded queries and exclusions

Exactly four queries, then stopped when useful original text was obtained:

1. `site:esanjeevani.mohfw.gov.in patient user guide PDF disconnect prescription`
2. `site:mohfw.gov.in eSanjeevaniOPD patient user guide consultation reconnect`
3. `eSanjeevani OPD "disconnected" "patient" guide pdf`
4. `"eSanjeevaniOPD" "user guide" site:gov.in`

First two issued together; combined results are not query-isolated attribution. Clinical guidelines, unrelated programmes, third-party anecdotes/research, vendor material and foreign guides were not adopted as this operating family. No extra query for a better publication date or missing disconnect instructions. No empirical burden/prevalence claim from search snippets.

Normal NHM/ASACS download failures and screenshot timeouts recorded above; no TLS/challenge bypass, guessed endpoints or alternate-host guessing. Rendered MoHFW navigation was limited to homepage, public FAQ and Support; no patient/CHO login, doctor lookup, schedule selection, OTP, form entry, call, booking, ticket, payment or clinical/patient record. No scripts/API reverse engineering or browser permission granted. No actual file/patient details copied; no service used. Failed visual access is not a reconstructed screenshot field trace.

<a id="candidate-recommendation-and-review-stop"></a>

## Candidate recommendation and review stop

Accepted candidate evidence is **R1's legacy direct queue guide + R3 public FAQ**, with R2 provenance/model context, **only at these text/access/version limits**. It gives a bounded queue/contact/output candidate while leaving the central mid-call interruption and accepted onward-record/work joins unresolved. Do not claim a current eSanjeevani operating chain, private appointment workflow or complete consent/continuity mechanism. No extra legacy text-only trace or invented failure example selected: these would repeat the inventory without resolving mid-call continuity, representative/consent, recipient/version and accepted onward-work gaps. The remote channel remains incomplete.

Ordinary source/recipient/version checks, clear distinction between waiting/contact/document delivery and actual accepted work, current software evidence and later specifically authorised local validation come before AI. No new AI proposal, product/customer selection, clinical advice, architecture/schema/UI, implementation, outreach, code/migrations, commit or push. Exhausted downtime/JITM/JMMCRI/buyer-award gaps remain closed to retry without new authorisation/lead.

<a id="navigation-validation"></a>

## Navigation validation

**199 Markdown files /3,688 local links /0errors; all37 U unchanged.** Owning/reception/entity/source/questions/tracker/current-review routes resolve. Four-query bound and no detailed field/example trace maintained; candidate evidence accepted at its stated limits, not channel completion. Temporary retrieval files removed after checks.
