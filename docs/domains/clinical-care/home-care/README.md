# Home care

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="home-care-operations-enquiry-referral-and-first-attendance"></a>

# Home-care operations: enquiry, referral and first attendance

Care/records entity synthesis: [Home-care referral/acceptance/attendance](entities/referral-acceptance-and-attendance.md); [entity index](../../catalogue.md#care-handoff-and-records-entity-group).

**Historical nonprofit/palliative tranche:** candidate inventory and [CanSupport form trace/closeout](referral-form-trace.md) are accepted at their stated public-document/form-observation limits. The [first nonclinical staffing tranche](../../support-operations/workforce/return-duty-trace.md#first-nonclinical-staffing-tranche-closeout) is accepted with narrow return-after-leave and dated contractor scopes retained. Product/customer target remains open. No real patient data, enquiry, referral or booking was submitted.

**Main comparison:** a family enquiry versus a hospital-discharge referral intended for **CanSupport, Delhi**, within its published home-based palliative-care setting. A public AIIMS service page names CanSupport as a referral destination; CanSupport's own referral form and access information support family/professional entry routes. This does not prove an executed discharge partnership, current capacity or any actual accepted case. **Paid-service boundary:** Portea's published home-nursing booking process and terms. **Public-sector model:** MoHFW/NHM Health and Wellness Centre (HWC) palliative-care guidance. Nonprofit free care, government programme delivery and private paid services are three distinct arrangements.

Historical tranche scope starts at enquiry/recommendation and ends at an explicit receiving decision and first attendance confirmation, or pending/declined/unavailable service. Acceptance, booked session and actual attendance are distinct. Treatment, triage, suitability and care-plan decisions belong to qualified authorized teams; this inventory supplies no clinical advice or criteria for choosing home care.

<a id="primary-artifacts-and-version-limits"></a>

## Primary artifacts and version limits

| Source / precise location | What it supports | Limit |
|---|---|---|
| [CanSupport Refer A Patient](https://cansupport.org/refer-a-patient/), public form and helpline referral section; [FAQ](https://cansupport.org/frequently-asked-questions/), “How can I access palliative care services?” | Actual publicly accessible referral/enquiry form, with referrer relationship context; healthcare-provider referral and direct enquiry routes are described. Read-only inspection, no entries/submission. | Read 17 November 2026; no substantive revision/effective date verified. Publicly accessible does **not** mean public-sector. Generic FAQ material is not a local acceptance/booking SOP; clinical criteria on the referral page are not interpreted into advice here. |
| [CanSupport Home Based Palliative Care](https://cansupport.org/programs/home-based-palliative-care/), programme description and multidisciplinary home-visit section | Provider describes **free** home-based palliative care and teams visiting registered patients; professional/caregiver support is within its declared programme. | Institutional self-description, not verified staffing, response time, live eligibility, service-area coverage, cost accounting or outcomes. Does not establish a continuously deployed private nurse/attendant shift. Marketing superlatives and patient stories are not evidence for this inventory. |
| [AIIMS New Delhi Clinical Services](https://www.aiims.edu/index.php?catid=284&id=14477%3Aclinical-services&lang=en&option=com_content&view=article), Pain/Palliative Care service list: “Referral to Non-profit (Free Service) Home Care Support Team CANSUPPORT” | Named hospital's published referral option corroborates the organizational boundary beyond CanSupport's marketing alone. | Read 17 November 2026; no substantive service-policy issue date verified. Not a discharge-transfer SOP, current contact/acceptance decision, referral agreement, automatic responsibility transfer or proof of a completed home visit. Its clinical applicability remains with the treating team. |
| [MoHFW/NHM Operational Guidelines for Palliative Care at HWC, official NHM Himachal Pradesh-hosted copy](https://nhm.hp.gov.in/storage/app/media/uploaded-files/Operational%20Guidelines%20for%20Palliative%20Care%20at%20HWC.pdf), **32 PDF pages**: printed pp. 3–6/PDF pp. 5–8 roles and home visits; **Annexure 3 Home visit case sheet, printed pp. 20–21/PDF pp. 22–23**; Annexure 5 home-based care, printed pp. 24–25/PDF pp. 26–27 | Official programme guidance distinguishes community identification/referral, CHO assessment and home-visit team/scheduling; actual clinical home-visit blank exists. Cover and first case-sheet page visually inspected. | No issue/revision date verified in inspected cover/front matter. Published HWC programme guidance, not a private provider licence, universal home-care contract or proof a named HWC operates it. Only relevant administrative distinctions used; clinical screening/assessment/treatment content not mapped or applied. Initial www host had certificate mismatch; valid non-www official host worked without bypassing certificate checks. |
| [Portea Nursing](https://www.portea.com/nursing/), “How Can I Book Nursing Services Near Me?” and visit-options section; [Partner With Us](https://www.portea.com/partner-with-us/) | Provider describes location/details/requested schedule, matching a nurse and visit confirmation; publishes hospital-partner positioning. Visit/shift units are commercial candidates, not verified fulfilled services. | Vendor description, not a live booking or acceptance guarantee. No numeric nursing tariff/deposit verified; partner logos/claims do not prove a current hospital agreement. Testimonials/clinical recommendations are not used. |
| [Portea Terms & Conditions](https://www.portea.com/terms-conditions/), website-use and **Refund Policy** sections | Actual published commercial/website terms distinguish refund request/verification and refund processing, including payment-method restrictions. | No substantive effective date verified. Website terms are not necessarily the signed service agreement. Price, package inclusions, cancellation entitlement/charge and actual refund credit remain separate. Contracting-entity wording differs between body/footer; verify the actual service-contract issuer, not a brand alone. |

Current primary pages were read on 17 November 2026; they show published processes/claims, not measured service reliability. The HWC guideline is a bounded programme comparison, not a determination of current rules in every state. No broad legal/clinical standards assessment or current provider-accreditation verification performed.

<a id="candidate-inventory"></a>

## Candidate inventory

These are stage/party/record distinctions, not exact field mapping or a software design.

| Candidate / decision | Family enquiry and hospital referral into CanSupport | Paid/public comparison and evidence gap |
|---|---|---|
| Patient, requester, caregiver/representative and payer | Form permits referrer relationship context; person requesting is not necessarily patient, authorized representative or caregiver who will be present. | A family member, payer, employer/insurer and care decision maker can differ. Relationship/contact details alone do not establish authority to consent/share. No actual representative-authority process verified. |
| Home location and access | Intended care address, service area, directions, contact/door access and available caregiver must be checked separately from referring hospital address. | Portea asks location; no confirmed address/access/home-readiness checklist verified for either provider. Address is not proof a provider can serve that home or enter at the scheduled time. |
| Referrer and source episode | Doctor/facility recommendation, discharge date/record, source patient/stay identifiers and care instructions need issuer/author/version association. | AIIMS supplies a published referral option, not this case's referral. Source number is not receiving provider ID; ABHA or matching names alone do not prove identity. No actual local crosswalk verified. |
| Requested service and scope | Enquiry for palliative home care differs from a request for a nurse to remain at home continuously. Current programme suitability/scope must be decided by provider's authorized team. | Skilled nursing, nonclinical attendant, physician consultation and physiotherapy are different services/qualifications. Neither public HWC visit nor CanSupport registration implies a paid 12/24-hour shift. |
| Intake/referral and supporting packet | Actual CanSupport form is an entry artifact. A submitted form, received call, document receipt and completed intake assessment are separate events. | No verified private intake assessment/consent blank, submission receipt or local case ID generation. The HWC home-visit sheet records a clinical visit; it is not substituted for private service intake or acceptance. |
| Assessment and acceptance | Authorized clinical/service team assesses scope, suitability, location/resources and decision; enquiry operator cannot infer suitability from a message. | No named local approval/delegation matrix or acceptance/decline blank verified. Published criteria or “we provide” text is not an individual acceptance or a treatment recommendation. |
| Agreement and consent | Care consent, representative authority, permission to release/receive hospital records and administrative contact permission differ. | No completed care/service agreement or consent verified. A website enquiry or marketing-contact consent does not authorize all care, onward sharing or charges. |
| Staff qualification and assignment | CanSupport describes multidisciplinary teams; who reviews a case, assigns a team and confirms current competence/availability remains to verify. | Portea claims qualified/verified nurse matching; no individual's credentials or roster checked. HWC guidance names programme roles rather than a private paid workforce contract. |
| Schedule / first attendance | A suggested date, accepted booking, assigned staff, actual arrival and first service record require separate evidence. | HWC guidance describes planned/need-based visits; Portea describes confirmation. No provider-specific arrival/service acknowledgement blank or response-time SLA verified. Booking alone proves no delivery. |
| Price, package, deposit and cancellation | Published CanSupport programme is free to patients; no private fee/deposit attached to this path. It still has operating/funding costs and scope limits. | Paid quote/package/unit, deposit received, cancellation eligibility and refund request/approval/credit differ. Public programme funding is not a private tariff. Details below remain evidence-scoped. |
| Status and escalation while service cannot start | Referrer/family need an accountable contact and decision on pending documents, capacity or geographic scope. | No local pending-case owner, escalation clock, continuity/responsibility rule or contingency SOP verified. Sending hospital remains clinically responsible only as its actual policy/clinical team determines; this research does not invent a legal transfer rule. |
| Records access and sharing | Source record custodian/clinical author, authorized recipient/intake staff and visiting team have different tasks. Recipient receiving a referral is not permission for every employee to read it. | CanSupport describes a confidential helpline, not a complete access matrix. HWC guidance discusses confidentiality. Retention, minimum necessary sharing, channels, correction, onward release and who can see medical/financial/address data remain to verify. |
| Service acknowledgement and money evidence | Patient/caregiver acknowledgement, professional visit record and internal supervisor review differ. | Invoice is not visit proof; deposit is not provider acceptance; refunded instruction is not bank credit. Payer and service recipient remain distinct. No real visit/bill/payment examined. |

<a id="money-and-model-boundaries"></a>

## Money and model boundaries

**CanSupport:** a free nonprofit home-based palliative programme, supported by its provider description and AIIMS referral listing. Do not relabel it as a government entitlement, paid nurse-placement business or promise that all medicines/equipment/other services are free. No item-level benefit or funding arrangement verified.

**Government HWC model:** community/health-system role allocation and documented home visits, not an individual private subscription. No CanSupport adoption of this exact blank, universal visit frequency, charge or funding entitlement inferred.

**Portea paid-service boundary:** published options include a short **45-minute visit** and **12/24-hour continuous-care descriptions**. These are vendor-described units, not a quoted price, proof of one worker's shift conditions, guaranteed availability or an inference of suitable care. No amount, package/deposit, staff-replacement charge, cancellation fee or payer reimbursement is invented. Refund Policy describes processing usually **10–15 business days after a cancellation request is received and verified**, original-payment-method rules with exceptions and voucher/third-party restrictions. This is not an unconditional cancellation entitlement or proof of refund credit. Effective service terms and actual issuer require confirmation.

Equipment hire/supply, consumable/medicine purchase, lab sampling and transport remain **separate boundaries**: recommendation, stock/delivery, rental contract/deposit, maintenance/return and pharmacy authorization cannot be inferred from a home-care booking. No equipment suitability, drug or care instruction supplied here.

<a id="fictional-ordinary-routes-and-incomplete-referral-exception"></a>

## Fictional ordinary routes and incomplete-referral exception

No clinical values, diagnosis, real address/person/identifier or actual transmission is used. Both cases are invented administrative illustrations, not evidence of CanSupport handling them.

**FIC-HOME-01 — direct family enquiry:** assume a qualified treating team has independently recommended palliative support within the provider's applicable scope. A family contact enquires about CanSupport and states their relationship; separate patient/representative permission to share the specified record packet is an explicit fictional assumption. Intake receipt is recorded separately from clinical/service review. Assume the authorized receiving team later confirms service scope/location and **accepts** the case, then assigns a team and confirms a first-visit arrangement. Acceptance and booking are two distinct assumed records; no current capacity claim is made. End only when a separate actual arrival/first-attendance record is assumed acknowledged by the appropriate patient/caregiver and visiting professional. This proves no later service completion or clinical outcome.

**FIC-HOME-02 — hospital-discharge referral:** a fictional hospital recommends the same provider and sends an authorized packet; compare with AIIMS's published CanSupport referral option without claiming an actual agreement or transfer. Sending discharge decision/summary, transmission, recipient receipt and acceptance remain separate. **Incomplete-evidence branch:** the packet mentions current care instructions, but the referenced signed page is absent. Intake staff record the missing attachment and communicate the pending state; source custodian/clinical author verify the correct person/episode/version and arrange an authorized copy. No intake clerk/AI completes clinical instructions or infers service suitability from an old note.

Until qualified receiving review and operational confirmation exist, mark **pending evidence**, not accepted or booked. Source hospital/referring clinician and provider's authorized clinical/administrative contacts must determine actual continuity/escalation responsibilities; no new provider responsibility is assumed solely because a discharge occurred or a referral was sent. If a corrected page later arrives, record its actual receipt and review; do not backdate acceptance. If staff are unavailable, that is a separate capacity outcome requiring communicated deferral/decline and a responsible follow-up owner, not a fabricated visit confirmation. No emergency/clinical escalation advice is given.

Ordinary baseline is a human-checked referral/intake log and packet/role/permission checklist: distinguish received, assessed, accepted, assigned, booked, arrived and pending/declined/cancelled. No AI benefit, product target or automated suitability/triage decision is proposed by this inventory.

<a id="recommended-first-actual-artifact-and-review-boundary"></a>

## Recommended first actual artifact and review boundary

Historical17November checkpoint below; CanSupport trace was subsequently completed/accepted. Current paid-operations candidates are linked at the end of this index.

Recommend **CanSupport's publicly visible “Refer A Patient” web form**, read-only as observed on 17 November 2026, for the first detailed intake/referral trace. It is a provider-specific entry artifact that accommodates different referrer relationships. Preserve unverified revision date and palliative-programme scope. Its visible form is **not a complete consent, clinical assessment, home-address/access, acceptance, staff-booking or visit-acknowledgement record**; the next trace should expose those absences rather than invent their fields. No form operation or live receipt/confirmation was tested.

The official HWC **Annexure 3 Home visit case sheet** is a later programme-specific visit-record comparator, not the same workflow or a general paid-service intake form. Portea's documented booking/refund process can be compared at process level while current signed price/contract/assessment specimens remain unverified.

The inventory checkpoint is accepted; the subsequent form trace is accepted at its stated evidence level. See [staff questions](../../../research/deferred-field-validation.md#home-care-intake-referral-and-first-attendance), [source/validation register](../../../research/sources.md#home-care-candidate-inventory-evidence) and [tracker](../../../research/history/research-log.md). At the inventory checkpoint no detailed field map had been started. The later trace is linked above; no patient handling, outreach, purchase, signup, code/schema, commit or push.

<a id="first-home-care-tranche"></a>

## First home-care tranche

[Closeout](referral-form-trace.md#first-home-care-tranche-closeout) is accepted at verified public-document/form-observation level. Internal consent/access, acceptance, staff/session/shift attendance and commercial gaps survive that historical closeout. See [remaining-gap comparison](../../../research/history/research-log.md#research-ordering-history); the [medical records inventory](../../../platform/records/README.md) records the subsequent historical research area; it is not the current next action.

<a id="paid-independent-operations--current-candidates"></a>

## Paid independent operations — current candidates

[Apollo family/Sunlife model comparator](paid-independent-home-care-candidates.md) extends into contracting/staff matching, plan/shift/attendance/cover, hospital handoff, equipment and financial responsibilities. Published terms and model claims are not actual service/access authority or an inspected operating blank. Inventory approved at stated limits. No extra terms-only trace; [single current review](../../../research/coverage-review.md#sequenced-next-online-research-backlog) owns the current research action.

<a id="assessment-and-nursing-review-documentary-extension-20-november-2026"></a>

## Assessment and nursing-review documentary extension 20 November 2026

[Single field/comparison owner](referral-form-trace.md#government-hosted-initial-assessment-and-nursing-review-comparator) adds DGHS-hosted palliative training-guide Annex2/3 blanks, selected complete pages75–79 visually inspected. This extends assessment/review document evidence beyond an enquiry form; receipt of hospital instructions, accepted service, actual attendance/cover and commercial obligations remain open. [Detailed composed hospital/home-care journey](../../../journeys/detailed-hospital-stay-discharge-and-home-care-continuation.md#detailed-hospital-stay-discharge-and-home-care-continuation) retains independent-source and illustrative-join boundaries. No generic paid-nursing adoption/current edition/implementation or clinical action claimed.
