# Source notes

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="inpatient-medication-record-sources"></a>

# Inpatient medication-record sources

Candidate-stage check, **18 November 2026**. [Inventory](README.md) · [questions](staff-questions.md).

<a id="source-register"></a>

## Source register

| Key / original source | Exact source identity and locator | What it does not prove |
|---|---|---|
| **S — VMMC and Safdarjung Hospital**, [official Nursing Procedure Manual](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Nursing%20Procedure%20Manual.pdf) | Downloaded PDF has **198 physical pages**. Cover PDF p1: creation **28.12.2021**, document **E / NABH / SJH / 01-05**, stated 178 pages, implementation-date cell blank. Control PDF p5 describes annual review and amendments. §29 oral-medication procedure, **printed p42/PDF p48**, header **E / NABH / SJH / NSG-PR / 01-05**, issue 01, revision 00, **28.12.2021**. | Cover's stated page total differs from PDF length including front matter/forms/blank pages. Preserve the two printed document-reference forms. Annual-review requirement is not evidence review occurred or a controlled 2026 version is in use. Approval signatures concern the manual, not any medicine event. |
| **S-chart**, same [official PDF at physical p189](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Nursing%20Procedure%20Manual.pdf#page=189) | Actual blank Medication Order & Administration Chart; separate doctor and Nursing Officer sections. Three day/date groups and repeated time/sign cells visually checked. | No independent visible printed page/date/revision established for this blank. No filled order, supply, administration, omitted dose, amendment or recipient acceptance. Use PDF locator rather than assigning a derived printed page. |
| **S-notes**, same [official PDF at physical p191](https://vmmc-sjh.mohfw.gov.in/sites/default/files/Nursing%20Procedure%20Manual.pdf#page=191) | Actual separate Nurses Progress Notes blank with patient/stay/location header and morning/evening/night narratives, name/sign/time prompts. | Narrative/shift structure does not itself supply accepted pending-owner or medication-line linkage. No completed note or present use. |
| **H — ABVIMS/RML Urology**, [official SOP pp88–89](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/DEPARTMENT%20OF%20UROLOGYa58bdfcd-4c3c-4ca4-9c69-5ad099f8a698.pdf#page=88) | Existing accepted [endorsement trace](../nursing/endorsement-trace.md): **RMLH/SOP/URO/34**, issue 01, **18 April 2024**, printed/PDF pp88–89. Used only for explicit clarification/current-order/next-shift endorsement contrast. | Specialty policy from another hospital, not Safdarjung adoption, a matched chart or actual per-item acceptance. No new all-page/current-version revalidation claimed. |

<a id="retrieval-and-visual-verification"></a>

## Retrieval and visual verification

S was retrieved from its government hospital host. Its scanned pages gave no useful local text extraction; search extraction was a locator aid, not the final layout evidence. Contact sheets located the relevant pages. **PDF pp1,5,48,189,191** were rendered and visually read at legible size; landscape chart/note pages were rotated for reading. This is a candidate-level inspection, not the entire manual's clinical validation or a detailed all-field trace. Visual reading identifies the chart's actual day/date grouping and UHID label rather than accepting search extraction's inconsistent count/spelling. No clinical method, dosing or administration technique reproduced as advice.

The blank chart does not show dedicated stock-issue, scheduled-versus-actual split, stop/change, omission/refusal/unavailable-reason, clarification/escalation or incoming-owner-acceptance fields. That is a statement about this inspected blank, not proof such records/policies do not exist elsewhere. The notes blank is separately identified rather than silently used as a dedicated omission register.

A bounded search also found RML's separate list of forms and a CNBC manual; neither was adopted as a new substantive comparator. The RML list names a medication record but is not its blank, and a separate direct download failed. Expanding into unrelated clinical manuals would not resolve Safdarjung's missing local authority or stock/handoff records. The meaningful comparison therefore reuses the already researched RML endorsement policy only. No current-version/award/legal-scope campaign or contacts undertaken.

Current controlled copy, actual inpatient pharmacy issue/ward receipt layout, order-change/discontinuation instructions, omission/refusal codes, correction/escalation/handoff acceptance and role access remain source/staff gaps. The two fictional cases supply no real data or verified operating event. Temporary source PDFs/renders are inspection aids and removed after use; original links remain.

<a id="medication-chart-visual-trace-and-closeout"></a>

## Medication chart visual trace and closeout

On **18 November 2026**, original S was retrieved again and **PDF pp1,5,48,189,191 visually read**. P189 checked upright for header reading order, source authorship prompts, overlapping drug-description/parameter columns, **12 numbered rows, three day/date groups and six repeated time/sign columns per group**. Cell capacity is not prescribed schedule. No printed scheduled/actual split, exception legend, change/stop block, dispensing/stock reference, related-sheet link or accepted pending-owner field identified. [Owning trace](medication-chart-trace.md). Search extraction's counts are not substituted for visual layout.

The dated §29 procedure supports its own oral-medication inpatient source/check/report/documentation boundary; it is not evidence of an omission-specific resolution procedure, all-route authority, current adoption or actual verification. P191 narrative/signing prompts and existing RML endorsement policy remain separate evidence types. No real chart or independent observation obtained.

One bounded next-artifact discovery found [RML Emergency Medicine manual](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/Emergency_Medicine_Manuald57912e7-6657-419e-a78e-8329fea421b7.pdf), **RMLH/SOP/ER/04**, issue 01, **18.04.2024**, revision 00/NIL. Official-host browser extraction was read for document identity and Managing Patient Flow section. Direct local PDF retrieval failed; no all-page visual inspection or accepted blank obtained. This is a recommended primary **procedure lead**, not emergency inventory, current practice or triage guidance. No other search lead adopted as a second emergency source or form.

The new document-completeness/missing-reference AI hypothesis is synthetic-first and untested against structured human chart/checklist verification; no inference of clinical omission or authority. Temporary PDFs/renders/scripts are inspection/editing aids removed after use. No current-version/clinical/legal verification, records access or contact performed.
