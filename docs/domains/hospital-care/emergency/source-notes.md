# Source notes

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="emergency-arrival-and-handoff-sources"></a>

# Emergency arrival and handoff sources

Candidate-stage check, **18 November 2026**. [Inventory](README.md) · [questions](staff-questions.md).

<a id="source-register"></a>

## Source register

| Key / official artifact | Exact identity and locators | Evidence limits |
|---|---|---|
| **R — ABVIMS and Dr RML Hospital**, [Emergency Medicine manual](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/Emergency_Medicine_Manuald57912e7-6657-419e-a78e-8329fea421b7.pdf) | **RMLH/SOP/ER/04**, issue **01**, **18.04.2024**, revision **00**, revision date **NIL**; **56 PDF pages**. P5 patient flow; p7 registration context; p16 unknown-person procedure; pp39–42 activity/role/generated-record table; pp52–54 transfer checklist/responsibility/documentation. Inspected page numbers match PDF positions. | Published institutional procedure, not witnessed practice, current controlled-copy acceptance or universal clinical/legal standard. Clinical algorithms/treatment protocols are outside research interpretation. No complete access/identity-correction contract. |
| **R-blank**, same [manual pp55–56](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/Emergency_Medicine_Manuald57912e7-6657-419e-a78e-8329fea421b7.pdf#page=55) | Actual two-page **Interhospital Transfer Performa Adult/Pediatric**, carrying the same header metadata. P55 identity/contact/CR/handover/referrer/transport prompts; p56 condition labels, attachments and transfer-completion print/sign/designation/date/time. | A transfer blank, not a completed record, arrival register or initial assessment. CR is not declared equivalent to emergency/UHID/IPD numbers. No dedicated receiving-team/destination acceptance or identity-correction block established. Template approval footer is not per-patient acceptance. |

<a id="retrieval-and-inspection"></a>

## Retrieval and inspection

The official PDF was obtained locally using system curl with normal TLS verification. Python retrieval failed certificate-chain verification and one browser fetch returned 502; the browser's official-source extraction remained readable, and system curl successfully retrieved the original **without disabling TLS verification**. This resolves the local-source access limitation recorded at the preceding recommendation stage; it does not update the document's 2024 date or prove current use.

Candidate-level text inspection covered the relevant administrative passages in pp5–7,16,39–42,52–56; adjacent clinical material was not adopted as guidance. **PDF pp16,39,41,53,54,55,56 visually read** at legible size for scope/roles, handover requirements, blank identity/contact/reference prompts, attachment indicators and completion signature. No full field-order or all-page clinical validation claimed. Original link retained; temporary originals/renders/extracts removed after use.

Bounded searches for an actual emergency blank found the RML handover specimen in the primary manual. No separately inspected original blank initial emergency assessment/register layout was obtained. Completed-record and third-party-copy search leads were excluded without opening or reproducing their data. No actual patient/candidate record, form submission, account or portal used. No further institution was necessary to establish the meaningful procedure-versus-transfer-form distinction.

<a id="applicability-and-missing-evidence"></a>

## Applicability and missing evidence

R p16 uses **EMO Supervisor**, while pp39–42 use **CMO Supervisor** and other role titles. These are preserved, not silently unified. The unknown-person MLC pathway, consent/transfer-authority language and road/air responsibility distinctions are institutional source statements; no present legal entitlement, consent validity, clinical category or universal rule is certified. Current local applicability requires responsible staff and operative policy review.

No verified emergency temporary-number scheme, alias-to-verified mapping, emergency/UHID/IPD equivalence, initial timestamp layout, named emergency-team assignment, actual packet receipt or corrected record/history obtained. No emergency-receiver acknowledgement is inferred from a transport delivery statement or the transfer-completion signer. A source's “attached” prompt describes a declaration to check, not receipt/review of correct documents.

Existing identity, admission, ward receipt, transfer acceptance, records authority and safety concepts are reused through owning homes. Two fictional examples are proof questions only, with no clinical content, completed event or observed local response. No new legal/market campaign or AI hypothesis added.

<a id="two-page-handover-visual-trace-and-closeout"></a>

## Two page handover visual trace and closeout

On **18 November 2026**, the original RML PDF was retrieved again and **pp55–56 visually read in full** at legible size. Checked document control/title, p55 two-column reading order, separate patient/CR/contact/referring-contact/signature/transport prompts, p56 mixed clinical grid, independent attachment declarations and final completion signature/date/time. Template approval panels remain separate from event signatures. Source spelling **Performa** and **Principle diagnosis** retained; no clinical options selected or interpreted. [Owning trace](handover-form-trace.md).

The blank lacks dedicated destination/receiving-team acceptance, packet discrepancy acknowledgement and temporary/verified-ID/duplicate/correction blocks. P56 has no repeated patient/CR body-reference prompt. Sender/referrer, completer, document approver and receiver are not silently equated. Existing procedure locators remain pp16,39–42,52–54; role/action statements are not completed events or universal authority. No new full clinical/legal/current-version validation claimed.

Bounded next-artifact discovery: [Gandhi Hospital, Secunderabad official Hospital Infection Control Manual](https://www.gandhihospital.telangana.gov.in/resource/docs/hicc_manual_gh.pdf), **First Version 2022**, **203 PDF pages**. **PDF p4** version metadata and **Annexure 5, printed p181/PDF p196**, weekly/monthly environmental-cleaning checklist, were text/visually checked. Actual blank has sites/week columns and Housekeeping supervisor/In-charge Nurse signatures, with JIPMER-HICC adaptation credit; no dedicated exception/action/recheck block. This is a next-inventory lead only, not current use, complete follow-up procedure or completed cleaning/verification. No waste/CSSD records or chemical/clinical technique studied by that lead.

One new synthetic-first human-reviewed paperwork hypothesis remains untested; ordinary exact-reference/checklist verification is the baseline. Temporary originals/renders/editing aids removed after use. No actual records, recipient, identity correction, clinical advice or contact obtained.
