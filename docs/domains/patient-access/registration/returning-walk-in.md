# Returning walk in

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="returning-opd-walk-in-with-a-missing-uhid"></a>

# Returning OPD walk-in with a missing UHID

<a id="published-starting-point"></a>

## Published starting point

Santokba Durlabhji Memorial Hospital (SDMH), Jaipur, asks a returning patient or their attendant to quote the previous Unique Hospital Identification Number (UHID) or bring earlier medical records. Its general registration instructions ask for particulars matching the documents and name the OPD Enquiry Desk. The instructions leave the method of retrieving a number, acceptable corroboration, access to possible matches, decision authority and unresolved handoff open. The hospital mentions an OPD sheet in its admission guidance, which establishes that the sheet exists. [SDMH Registration / Consultation items 1, 3 and 4, and Admission item 1](https://labreports.sdmh.in/patient-care-services)

Sundaram Medical Foundation (SMF), a multispecialty hospital in Chennai, Tamil Nadu, explicitly directs returning patients who lack their number to a counter for help retrieving their existing UHID. That is evidence of a staffed retrieval route at SMF. Its public instructions leave the search inputs, handling of several possible records and decision authority open. [SMF outpatient services, Before You Visit](https://smf.in/public/outpatient-service)

<a id="three-fictional-paths"></a>

## Three fictional paths

In each version the patient reports an earlier SDMH visit and arrives without an appointment. These are alternative examples of evidence at the desk. Consultant availability and what SDMH actually does in each case remain open.

| What the patient or attendant presents | What the evidence can support | Where the trace stops |
|---|---|---|
| **1. Earlier record with a legible SDMH UHID.** The patient cannot recall the number. An attendant finds an old SDMH report that labels the number as a UHID. The report has an earlier spelling of the surname. | Staff can read the existing number from the report. If an exact UHID lookup is available, it would retrieve the candidate SDMH record. The spelling discrepancy still raises a separate question about whether that record belongs to today's patient and whether either spelling needs correction. | SDMH asks patients to bring prior records when needed. It leaves open which documents the desk accepts, which other particulars it checks and who may confirm the match. |
| **2. No number and two plausible records.** The old printout has no usable number. For illustration, suppose a permitted search returns two SDMH records with similar names and the same household mobile. The age and surname on the printout fit different candidates. | A search can surface two candidates. A shared mobile may help find them and cannot distinguish between them by itself. Original documents, the date and department of the earlier visit or the record that produced the printout might help corroborate identity if SDMH staff are allowed to use them. A spelling correction would depend on first establishing which record belongs to this person. | The match remains unresolved in this example. The public instructions give no search fields, rules for showing candidate details, escalation role or interim consultation route. Whether the two records represent one person or two people remains open. |
| **3. Referral with a number from a PHC.** The patient also brings a primary health centre (PHC) referral slip. Its printed registration number looks like an SDMH UHID. No SDMH UHID is on the slip. | The PHC number refers to registration at the sending PHC. The slip can identify the sender and the intended destination and carry information for consultation. The earlier SDMH registration remains a separate lookup question. | The blank PHC specimen shows the external number and issuer together. It leaves open whether SDMH records both, retains or forwards the slip, or has any way to corroborate the patient's earlier SDMH visit with it. [MoHFW PHC referral slip, Annexure 2](https://nhmodisha.gov.in/wp-content/uploads/2023/09/Guidelines_for_operationalising_24_hours_functioning_PHCs.pdf#page=29) |

<a id="decisions-and-handoff"></a>

## Decisions and handoff

| Decision | Evidence that could support it | Who can see or act and what is open |
|---|---|---|
| **Find an existing number.** Read a UHID from an earlier artifact or retrieve a candidate number through a permitted search. | A dated SDMH report with the number labelled, or the record returned by an exact lookup. | SDMH tells patients and attendants what to bring. Whether counter staff can search and what results they can see are open. |
| **Confirm today's patient belongs to that record.** Associate the current arrival with one prior registration. | Number and issuing hospital, corroborating particulars, and an earlier visit the patient can identify. The evidence threshold is open. | The patient can explain the discrepancy. Who may compare candidate records and confirm the match at SDMH is open. |
| **Correct one field on a confirmed record.** Decide whether a particular value is wrong, historical or current. | The source of the existing value, a document supporting the proposed value, and when it applies. | Who can request, approve and make a correction, and whether the evidence and prior value remain visible, are open. |
| **Decide whether two records refer to the same person.** Compare both existing records independently of today's arrival. | Dated particulars and earlier visits from both records would help an authorised reviewer judge whether they describe one person. | SDMH publishes no reviewer, decision record or merge policy in the sources inspected. The fictional search results support only a possible duplicate. |

**Unresolved at handoff.** The record status in paths 2 and 3 can remain unverified. SDMH's public instructions leave open whether consultation can proceed, who makes that decision and what the OPD team receives. If there is a handoff, ask whether the treating doctor sees the unresolved status, today's patient-supplied information and the referral with its source, and how those are distinguished from the two unverified patient records. There is no public evidence that candidate records are forwarded. Questions about access, decisions and the handoff are in the [staff register](../../../research/deferred-field-validation.md#reception-registration-and-handoff).

<a id="identifier-scope"></a>

## Identifier scope

| Identifier | Issuer and purpose | Context in this trace |
|---|---|---|
| **SDMH UHID** | SDMH issues it for the patient's hospital registration and asks for it again on revisits. | Local reference for the earlier SDMH registration. SMF retrieves its own hospital's UHID in the comparator. |
| **SDMH IPD number** | SDMH's appointment form offers this hospital reference in the same box as UHID, if known. | Its exact scope and how staff use it at the OPD desk remain open. See the [appointment field trace](field-mappings.md#cross-record-mapping). |
| **PHC Registration Number** | Sending PHC's registration reference, paired with the PHC's identity on the referral specimen. | External to SDMH. A number with the same digits as a UHID still has a different issuer. |
| **ABHA number and ABHA address** | National Health Authority's ABDM account number and digital health address. NHA describes voluntary provision and verification for linking while the hospital or clinic retains its own patient number. | Documented variant for a participating ABDM workflow. The SDMH sources give no ABHA-based revisit lookup or exception procedure. A token from Scan & Share represents a registration queue step. Health-record sharing has its own consent context. [NHA HIP guidelines, section 4.1](https://abdm.gov.in/strapicms/uploads/HIP_HIU_Guidelines_f85df336ec.pdf), [NHA Scan & Share example](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1865633&lang=2&reg=48), [ABHA applicability in the field trace](field-mappings.md#abha-applicability) |

<a id="ai-assessment-for-reading-prior-records"></a>

## AI assessment for reading prior records

Research navigation: [AI and automation opportunities](../../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs).

Evaluate one hypothesis using fictional documents and cases with known outcomes. AI-assisted reading might help a staff member locate the printed issuer and identifier on a difficult scan. Compare it with manual reading followed by an exact, issuer-appropriate number search when legible, and with ordinary staff search using available particulars when the number is absent. These are evaluation comparisons. SDMH's actual search interface is open.

In the assisted case, staff see the source passage, check the transcription and issuer and decide what to enter into the same search. Unclear or missing text stays for manual reading or ordinary search. The assessment ends at reading and search support. Confirmation of the person's record, correction, decisions about two records and any handoff stay with authorised staff. A wrong digit or issuer can direct staff to someone else's record, disclose their history or contribute to care based on the wrong chart.

Compare time to a verified result or explicit escalation, correct issuer-and-number readings per legible document, and wrong-record selections per case reviewed, including errors caught before handoff. Track how often cases with known matches are left unresolved and how often deliberately ambiguous cases are correctly left unresolved. Include shared phones, similar names, low-quality scans and visually similar local and external numbers. Faster handling is useful only if staff maintain verified match accuracy and appropriate escalation. Local case frequency, time and accuracy are unmeasured. [ICMR ethics guidelines, 2023](https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare?q=HR)

<a id="reception-coverage-and-next-area"></a>

## Reception coverage and next area

The tranche establishes the distinction between booking request, confirmation and arrival, and between first registration and reuse of an earlier hospital number. It also shows how an external referral can carry the sending facility's patient registration number. The public evidence leaves SDMH's counter search, verification and correction permissions, duplicate decisions and unresolved OPD handoff open. The clinic comparison documents appointment and arrival instructions. Its record retrieval and handoff also remain open.

The [OPD consultation candidate inventory](../../clinical-care/consultation/README.md) follows this handoff, from the treating doctor's receipt of the patient and available records through the consultation note and any test order or referral. This follows the unresolved reception handoff in the same visit and identifies where a doctor's request becomes the laboratory's input. Diagnostic laboratory work can then follow that request through specimen collection, identification and reporting, including the separate path for a standalone laboratory that receives an external request.

<a id="reception-activity-navigation"></a>

## Reception activity navigation

[OPD request/arrival/queue/handoff home](entities/request-arrival-and-handoff.md) synthesizes the permitted-search/matching and readiness gaps here. The public instructions do not supply an actual matched registration, local queue entry or acknowledged clinician handoff.
