# Referral form trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="cansupport-referral-form-receiving-decisions-and-first-attendance"></a>

# CanSupport referral form, receiving decisions and first attendance

Accepted at stated evidence level, 18 November 2026. The [home-care candidate inventory](README.md) is accepted with service-model and evidence boundaries. This closes a first home-care tranche **at verified public-document/form-observation level**, not proof of actual intake, care suitability, acceptance or delivery. Product target remains open. No form was filled/submitted; all cases below remain fictional local research.

<a id="artifact-and-observation-method"></a>

## Artifact and observation method

[CanSupport Refer A Patient](https://cansupport.org/refer-a-patient/), live desktop browser **17 November 2026**: visual inspection of the whole form across two scroll positions, with the page's accessibility state for labels. Only scrolling/read-only observation; no typing, validation attempt, submit, call or enquiry. **No substantive form revision/effective date verified.** Copyright/footer year is not one. Screenshots were used for inspection, not retained as a new deliverable.

The page places broad palliative referral context on the left and form on the right. Its **programme/clinical context is specific to CanSupport**, not the definition of every home-care service. [Home programme description](https://cansupport.org/programs/home-based-palliative-care/) focuses on advanced/terminal cancer and describes free multidisciplinary visits to registered patients; its [FAQ](https://cansupport.org/frequently-asked-questions/) gives broader palliative-care access information. Do not turn either into an individual eligibility decision. Clinical/service suitability stays with the authorized receiving team. City-labelled helpline contacts are not a verified complete geographic service boundary or live capacity guarantee.

<a id="visible-form-in-actual-visual-order"></a>

## Visible form in actual visual order

Read left-to-right within each row, then down. All seven data labels visibly carry an asterisk; this is an observed required-field marking, **not tested server/client validation**. Placeholders guide entry, not independent evidence.

| Visual location / exact label | Visible input/context | Meaning and source/role boundary |
|---|---|---|
| Row 1 left: **Your name** | Placeholder “Enter your full name” | Person contacting/referring. Not necessarily patient, legally authorized representative, payer or verified doctor. No identity/signature check on this form. |
| Row 1 right: **Email** | Placeholder “Enter your email” | Contact email associated with the enquiry context. Not necessarily patient email, a verified clinical channel, consent or evidence of receipt. |
| Row 2 left: **Patient name** | Placeholder “Enter patient name” | Claimed patient name. No DOB, issuer-scoped patient/visit ID, ABHA or identity-match result. Matching names do not establish a correct record association. |
| Row 2 right: **Mobile no.** | Placeholder “Enter your mobile number” | Contact number; the word “your” points to enquirer context but no separate patient/caregiver phone distinction is printed. No ownership/verification tested. |
| Row 3 left: **Relationship with patient** | Example placeholder names Doctor, Daughter, Social Worker etc. | Declared relationship/role. Not proof of clinical authority, family representation, permission to share or responsibility for home access. |
| Row 3 right: **Subject** | Blank single-line control | Topic/purpose supplied by enquirer. No controlled service choice, urgency, programme eligibility or approved requested scope inferred. |
| Full-width next row: **Comment or Message** | Placeholder “Write your message..”; counter **“0 of 200 max characters.”** in untouched form | Short free text, not an uploaded clinical packet or signed care instruction. Counter is observed; exact limit/enforcement/Unicode counting was not tested. Do not infer an attachment or complete history from this field. |
| Below: **Submit** | Visible button; left untouched | Submission control, not an actual transmission or receipt here. No success message, email notification, case reference, recipient read or processing outcome was tested. |

Below the form, “Call Our Helpline” describes telephone referral and confidential counselling. It is an alternate entry route, not a source of proof that a named referral was accepted. Header, local helpline and footer display differing days/hours; this trace does not select a guaranteed response window or copy contacts as operating instructions.

**Extraction discrepancy:** earlier static web extraction exposed “Patient Message no.” An actual browser/accessibility inspection showed no visible user-facing field with that label. It is **not** mapped as a referral/case ID or proof a reference is issued. No hidden value/implementation logic was inspected or relied on. Visual order, not raw extraction order, controls this map.

<a id="absent-information-and-events"></a>

## Absent information and events

The visible form has **no dedicated home address/directions/access or service-area field; treating/referring facility/doctor credential/reference; clinical upload/discharge summary/instruction attachment; requested nurse/attendant service selector; caregiver presence/payer; consent/declaration/representative attestation; acceptance/decline or assessment result; assigned staff/qualification; visit slot/arrival; signature/acknowledgement; quote/deposit/cancellation or visit-payment record**. There is no visible care-consent checkbox or signing area. Footer privacy/terms links and a required relationship entry do not fill those absences.

A message may mention some of these topics, but narrative presence is not verification, structured assignment, consent or decision. Do not squeeze clinical records into a short enquiry, infer a correct address/identity or replace a missing signed instruction. First-assessment and actual-visit records belong to later evidence, not unseen fields invented for this form.

<a id="form-versus-the-organizations-published-process"></a>

## Form versus the organization's published process

| Stage | What public material establishes | What remains unverified |
|---|---|---|
| Family/professional entry | Form relationship examples and helpline route; FAQ describes professional referral or direct enquiry. | Actual submission/receipt, authorized representation and record-release permission. |
| Hospital referral | [AIIMS Clinical Services](https://www.aiims.edu/index.php?catid=284&id=14477%3Aclinical-services&lang=en&option=com_content&view=article) names CanSupport as a nonprofit/free home-care referral option. | Executed partnership, actual discharge/referral/packet receipt, acceptance or responsibility handover. An advertised destination is not a receiving promise. |
| Intake/registration | Home programme says teams visit registered patients. | Registration procedure/ID, intake assessment, authorized decision maker, acceptance scope/date, service-area/capacity checks and decline/pending owner. No verified current internal intake/assessment/consent blank found. |
| Qualified team and home visits | CanSupport describes doctor/nurse/counsellor/physiotherapist team visits and caregiver support. | Named current staff credentials, assignment authority, rota, booked first visit, actual arrival, patient/caregiver acknowledgement and visit record. No inference of continuous attendant deployment. |
| Access/privacy/retention | Confidential helpline description; [Privacy Policy](https://cansupport.org/privacy-policy/) and [Terms and Conditions](https://cansupport.org/terms-and-conditions/) publish website-information/cookie statements. Terms include donation/refund provisions. | No operative clinical record-release/access matrix, care consent, retention period, deletion/transfer policy or staff authorization verified by those pages. Website/donation terms do not establish these clinical processes. No legal compliance conclusion made. |

Programme pages are institutional descriptions, not measured response/delivery outcomes. Web rereading of programme/privacy pages timed out; official HTML downloads were readable. The accepted inventory's official **HWC home-visit case sheet** remains a separate government-programme clinical record, not CanSupport's intake or acceptance form. This form's nonprofit setting is distinct from public-sector HWC delivery and private paid home nursing.

**Paid-service comparison only where documented:** [Portea's nursing booking description](https://www.portea.com/nursing/) describes location/requested details and schedule, nurse matching and confirmed visit time. [Portea website terms/refund policy](https://www.portea.com/terms-conditions/) distinguish cancellation request/verification from refund processing. These are that provider's claims/terms, not CanSupport rules or fulfilled visits. Neither proves numeric price/deposit, service agreement, actual arrival or refund credit. CanSupport's donation-refund provisions are not patient-service cancellation rules. No charges or legal entitlements are invented.

<a id="two-fictional-referral-paths"></a>

## Two fictional referral paths

Continue the inventory's **FIC-HOME-01/02** without real names, contacts, addresses or clinical content. The local examples are reasoning records; nothing was entered into the live form. Qualification/suitability and permissions below are explicit assumptions needing independent evidence in a real case.

**Family enquiry — FIC-HOME-01.** An invented family contact uses the seven visible entry concepts with a topic “home-care enquiry” and a short administrative message requesting contact. A relative's relationship is declared; patient/representative authority and permission to share specified records are **separately assumed**, not created by that declaration. Provider intake logs actual receipt through its approved channel, verifies needed address/service area and obtains authorized source records. Those are hypothetical later records, not features discovered on the form.

Assume a qualified authorized team independently records suitability and explicit service acceptance for this case, then a separate operational owner records staff assignment and first-visit confirmation. A reference links the correct patient/source episode without reusing an external hospital number as provider ID. First delivery could be verified by a dated visit/arrival record attributed to the visiting professional and appropriate patient/caregiver acknowledgement under policy, with actual scope and unresolved issues reviewed by the service owner. **No such local blank/process was verified**; it is the evidence needed to substantiate the fictional conclusion. A booking message alone does not prove arrival or clinical outcome.

**Hospital referral — FIC-HOME-02.** A fictional hospital considers discharge-related home support and sends an authorized referral/record packet; AIIMS's published referral option is only a comparison, not an agreement for this fictional hospital. Source doctor/discharge author and records custodian own source correctness/release; receiving intake records receipt. The packet cites a signed instruction page that is missing. Intake records **pending information**, tells the named referrer and family administrative contact, and assigns a follow-up owner. Source clinical author/custodian verifies correct person, episode/version and authorized copy; no clerk or AI supplies the missing instruction.

A later copy needs actual receipt and qualified review. Even a complete packet does not prove a team is available: if staff are unavailable, record that distinct capacity outcome, revised proposal/decline and responsible communication rather than “booked.” Current provider delegation, follow-up clock, escalation and continuity responsibilities remain unverified. Actual clinical teams must determine ongoing care; a discharge/referral sent does not establish a new provider's acceptance or transfer of responsibility. End **pending** until decision, assignment and arrival evidence separately exist; no clinical escalation advice is given.

<a id="structured-baseline-and-one-ai-reading-hypothesis"></a>

## Structured baseline and one AI reading hypothesis

Research navigation: [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs).

**Baseline:** a structured human intake/checklist can preserve who contacted whom, patient/source-reference association, authority/permission, address/service-area check, received versus missing packet items, and separate receipt/assessment/acceptance/assignment/booking/arrival states. Staff verify source document/date/author and use ordinary exact-reference/version/count checks. This is a proposed comparison baseline, not a claim that CanSupport uses a particular spreadsheet/system. Short messages and telephone contacts do not substitute for source records.

**Source-linked hypothesis:** an authorized staff-reviewed reader could compare a separately supplied, authorized synthetic referral/discharge packet with that checklist, identifying missing referenced pages and drafting a **source-linked administrative handover**. Grounding is the form's role/contact/message distinction plus the programme's registered-patient/team-visit boundary. Output must retain document/page/issuer/version and explicitly label not received, unreadable, conflicting and not yet approved. It must not infer diagnosis, clinical instructions, suitability, identity equivalence, representation/consent, acceptance, staff availability or a visit. It must not be automatically submitted or condensed into the 200-character form as clinical advice.

Compare manual/checklist, searchable text/deterministic matching and AI-plus-human review on the same synthetic packets. Include a doctor versus daughter role ambiguity, missing signed page, wrong-episode attachment, stale address, booking without arrival and unaccepted referral. Independent human reference answers should establish each required item and true event state. Measure:

- Omitted reference items and unflagged missing pages, with denominators; false missing flags on present items.
- Wrong person/referrer/caregiver/issuer/date/version attribution, unsupported clinical statements and **invented consent/acceptance/attendance** separately.
- Corrections and cases correctly left unresolved; active reviewer minutes for opening, source lookup, verification and correction, separate from waiting for reply/approval.

No model trial, actual review time or benefit result collected. Access/processing/retention permission, authorized reviewer, minimized data and approved channel must be established before any real use. The reviewed website privacy text does not establish permission to send health records to an AI system. No real packet, recording, contact or personnel data processed.

<a id="first-home-care-tranche-closeout"></a>

## First home-care tranche closeout

| Verified evidence class | Covered | Retained gap |
|---|---|---|
| Observed public form | Visual rows, exact labels, required marks, 200-character counter and absent decisions | No submission/receipt/validation test, operative version or current internal intake/consent form |
| Named organization/hospital publication | Direct/professional entry, AIIMS referral destination, CanSupport free programme and registered-patient team visits | Individual eligibility/geography/capacity, authority, acceptance, assignment and delivery unverified |
| Separate service models | Government HWC comparison and directly documented Portea booking/refund boundary | No general home-care definition, universal contract, current price or completed paid-service case |
| Fiction/hypothesis | Family path, incomplete hospital referral, source/callback ownership and ordinary/AI review measures | No actual outcome, legal continuity determination, measured performance or product target |

Closed and accepted **at verified public-document/form-observation level**. Current consent, access/retention, service acceptance, staffing, first attendance and contract/price gaps survive closeout. Equipment/medicine/transport remain separate boundaries. See [staff questions](../../../research/deferred-field-validation.md#cansupport-form-and-home-care-closeout), [source notes](../../../research/sources.md#cansupport-referral-form-and-closeout-evidence) and [next-area comparison](../../../research/history/research-log.md#research-ordering-history). No contact, commitment, transaction, implementation, commit or push.

<a id="home-care-activity-home"></a>

## Home-care activity home

[Home-care referral/acceptance/attendance](entities/referral-acceptance-and-attendance.md) synthesizes this form/programme evidence without copying fields or cases. [External referral acceptance](../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md), [discharge summary](../../hospital-care/discharge/entities/summary-departure-and-bed-readiness.md) and [record-release authority/custody](../../../platform/records/entities/release-authority-custody-and-hold.md) remain separately sourced; no actual agreement, record transfer or attendance is established by these links.

<a id="government-hosted-initial-assessment-and-nursing-review-comparator"></a>

## Government-hosted initial assessment and nursing review comparator

**20November2026 — selected blank-form research, not care instructions.** DGHS hosts the National Programme for Palliative Care *Facilitator Guide for Community Health Workers*: [primary PDF](https://dghs.mohfw.gov.in/uploads/assets/dMwR8ZP5O6nrDquZmKWecaZh8Y9erEyXQypsiUJh.pdf). Root read/rendered complete Annex2pp75–77 and Annex3pp78–79. This is a training/programme comparator, not a current controlled private home-nursing form or observed service. Metadata creation2019/modification2023 does not establish substantive edition/effective date.

Annex2 attributes an initial-assessment layout to Kozhikode's Institute of Palliative Medicine. Annex3 attributes a nursing-review layout to the Consortium of Palliative Care Clinics, Kozhikode. Selected short labels and paraphrased groups:

| Location | Observed group; labels retained selectively |
|---|---|
| Annex2p75 header | “Home care team”, “Ref No.”; patient particulars, date/time and clinical context |
| Annex2pp75–77 body | Function, presenting needs, care, family context, intervening treatment, volunteer contact, medicines, interventions and future planning |
| Annex3p78 header | Date, person particulars, “Place”, reference, “Team Leader” and “Members” |
| Annex3pp78–79 body | Current condition/needs, examination, intervening care, medicines/plans, support and proposed next work |
| Annex3p79 footer | “Review date”, “Name”, “Sign”, then discussion space; what date/name/sign attest remains undefined |

The pages do not explicitly supply hospital-packet version/receipt, accepted service scope, attendance check-in/out, shift-cover acceptance or commercial settlement. Annex2 has no final signature box; Annex3's continuation page does not repeat the patient/reference header. A blank establishes no performed care.

<a id="candidate-relationships-and-evidence-limits"></a>

### Candidate relationships and evidence limits

Map the source-specific person/reference and team context to the existing [home-care activity home](entities/referral-acceptance-and-attendance.md), with source issuer and meaning unresolved. A printed reference does not prove equivalence to a hospital UHID, admission number, CanSupport enquiry or either adjacent annex's reference. Do not infer automatic initial-to-repeat review linkage, visit sequence or common staff authority.

The new comparator improves evidence for **assessment and subsequent-review document purposes**. It does not close the existing receiving gaps: who accepted the hospital's current instructions, which packet/version arrived, who has a qualified current assignment, whether attendance happened, who accepts unfinished work or whether an update reached the treating doctor. Those remain separate relationships requiring evidence. A plan narrative is not acceptance of work; a signature is not every recipient's acknowledgement. No clinical fields are populated, requiredness/types/keys designed or workflow deadline inferred.

[Hospital-to-home-care composition](../../../journeys/detailed-hospital-stay-discharge-and-home-care-continuation.md#detailed-hospital-stay-discharge-and-home-care-continuation) uses this only as a bounded comparator. CanSupport's charitable enquiry, government-programme assessment and independently contracted nursing/attendant services remain different models. Staff feedback remains after build; all37 AI hypotheses remain U.

**Inspection ledger:** two discovery query objects run once: `palliative home care visit register form guidelines Kerala government site:dhs.kerala.gov.in`, domain `dhs.kerala.gov.in`; `home care patient assessment care plan form India hospital blank pdf`, domains `mohfw.gov.in`,`nhsrcindia.org`,`palliumindia.org`. The first included a redundant site token, so it is not counted as an independent domain-verified result; no search retry. Primary DGHS PDF opened/downloaded normally:79pages,1577528bytes,SHA256 `3eed8c2eebe32ef4b082620d86479b5676dce5b7ff668e89a1179ac632426f14`. Cover and complete selected blank pages visually inspected after Poppler rendering; no clinical teaching chapters/whole guide review claimed. On Annex3p79, some line beginnings, including the medicines/care-plans prompt, are clipped in the source/render. Body descriptions are paraphrases, not a claim that every source word is visually legible. Local rendering dependencies used after system extraction/import unavailable; no packages installed. No form completion, patient data, source-family retry, account, enquiry, contact or implementation.
