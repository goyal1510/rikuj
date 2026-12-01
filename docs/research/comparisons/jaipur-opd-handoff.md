# Jaipur opd handoff

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="jaipur-clinic-and-hospital-opd-handoff-comparison"></a>

# Jaipur clinic and hospital OPD handoff comparison

**18 November 2026 — concise documentary comparison, accepted with documented limits.** Backlog item 6: enquiry/appointment or arrival → patient registration/matching → treating-team handoff, including one outside reference. Reuses the accepted reception studies; current public-page checks below resolve only field/channel distinctions. **No new entities: source-specific variations and missing relationships only.** No product/schema decision, actual record, contact or care action.

<a id="sources-and-common-evidence-boundary"></a>

## Sources and common evidence boundary

APC: [Advance Pulmo Care homepage, booking/FAQ and Before Your Visit](https://drrakeshgodara.com/) and [privacy policy](https://drrakeshgodara.com/privacy), **updated October 2026**. SDMH: [own appointment form](https://labreports.sdmh.in/appointment) and [Registration/Consultation instructions](https://labreports.sdmh.in/patient-care-services), **no substantive form/policy version established**. These four pages were reread **18 November 2026** without entering data, clicking a booking/messaging action or testing backend behaviour. A current-access page is published information, not operational confirmation or today's availability.

**Both directly support** requests/coordination distinct from confirmation, people supplying particulars, and prior records being relevant to attendance. **Neither supplies** a matched current registration/lookup record, accepted identity/duplicate decision, named assignment/receiving acknowledgement or verified patient/packet-to-treating-team chain. The websites cannot show how often work is repeated or a handoff fails.

<a id="same-bounded-handoff-compared"></a>

## Same bounded handoff compared

| Record/role boundary | APC clinic's own evidence | SDMH hospital OPD's own evidence | Variation or gap to retain |
|---|---|---|---|
| Request and confirmation | Form/policy asks name, age, mobile, concern, preferred date/time and optional history. Policy says browser prepares WhatsApp message; user must send it, and clinic confirms separately. | Department/doctor and three date preferences; notice says await confirmation. Public form presents no patient-entered time or confirmed reference. | Prepared/sent/received/confirmed are separate. A selected slot or SDMH's static thank-you text, visible without submission, is not witnessed acknowledgement. |
| Person supplying request | Single patient/contact set; no dedicated separate booker/relationship fields observed in the inspected form. | Separate patient name/mobile/email and appointment-person name/mobile/relationship; family-name context. | Booker, patient, contact and representative roles exist; whether each is separately recorded depends on context. No assumption the person filling APC form is always the patient. |
| Reference and matching | No dedicated clinic patient-number/UHID/IPD field or public matching procedure observed. Pre-visit page mentions registration. | Optional **UHID or IPD Number, if known**; instructions describe first UHID after registration form/payment and prior UHID or old records on revisit. | Absence on APC's website does not mean no clinic register. SDMH's combined field does not make UHID and IPD interchangeable, nor accept another issuer's number. |
| Arrival and registration actor | Published walk-in accommodation is conditional; no current counter blank, matching authority or duplicate process obtained. | Enquiry Desk/form assistance and document-consistent particulars are described. Actual counter blank/search screen and decision authority absent. | Only SDMH documents this counter route in these sources; no size/ownership explanation or claim it works better. Request fields are not verified registration fields. |
| Treating-team responsibility | Clinic-team coordination published; APC and RBH hospital channel explicitly separate. | Requested consultant and OPD sheet mentioned in admission instructions; no inspected routine OPD receiving record. | Neither request nor registration proves who actually consults, receives documents or accepts pending work. Shared doctor profile does not join APC/RBH records. |
| Prior reports and record movement | Asks visitors to bring previous reports/discharge/imaging and prescriptions; policy permits scoped partner sharing, without an observed transaction. | Revisit instructions ask for previous UHID or earlier records. | Bring/present, receive, associate correct version and clinician review differ. No matched upload/receipt, cross-site permission or automatic record exchange demonstrated. |

These are observed documentation differences, not effects caused by “small/private” versus “hospital.” No matched live workflow or common-case sample supports that causal claim. Detailed labels stay in the [SDMH trace](../../domains/patient-access/registration/field-mappings.md) and [APC source/policy home](../../domains/support-operations/public-enquiries/README.md#buyer-requirements-versus-local-operation).

<a id="two-fictional-evidence-paths"></a>

## Two fictional evidence paths

**FIC-JAI-COMP-01 — ordinary request/arrival**, invented person P. In an APC-like illustration, a prepared message is not received until sent; separate clinic confirmation and arrival remain to evidence. In an SDMH-like illustration, date/doctor preferences do not prove confirmation; arrival/counter registration and the person-to-local-record match remain separate. In either version, only an attributable responsible-team receipt could establish the final handoff. No actual message, booking, registration, staff assignment or clinical event is assumed.

**FIC-JAI-COMP-02 — outside referral reference**, invented Site R sends a referral bearing **R's own source reference** plus an older report version. P later presents at SDMH without a known SDMH UHID. This is not an actual APC-issued referral or a known local format. R's number cannot be treated as SDMH UHID/IPD merely because it is legible. Matching/correction authority must establish any association; an ambiguous match stays unresolved. Person arrival does not prove report receipt, current version, authorised sharing or clinician review. A later report amendment needs separate recipient/version evidence. No actual accepted referral form, identity decision or receiving acknowledgement obtained; **stop the field/flow line here**. The [returning-patient study](../../domains/patient-access/registration/returning-walk-in.md) and [referral/receiving home](../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md) retain those distinctions; the historical PHC specimen is not imported as a Jaipur requirement.

<a id="jss-stays-a-separate-dated-comparison"></a>

## JSS stays a separate dated comparison

The accepted [JSS rural/distributed study](jss-rural-distributed-care.md#sources-periods-and-confidence) uses **2024–25** reported site/worker/referral/telephone relationships and historical **2019–20** Bahmni referral-template reporting. It supplies an attributed organisation/site relationship, not current Jaipur registration or a matched JSS source-to-hub form. No shared global patient number, permissions, automatic referral exchange or current receipt is verified. Its single targeted template search was already closed without a specimen; no new lead justifies reopening it. Rural/distributed labels alone establish neither disconnection nor a different identity rule. Do not place these report periods beside today's public Jaipur forms as contemporaneous execution evidence.

<a id="domain-variations-and-decisive-staff-question"></a>

## Domain variations and decisive staff question

Reuse [patient/booker](../../domains/patient-access/registration/entities/patient.md), [request/arrival/handoff](../../domains/patient-access/registration/entities/request-arrival-and-handoff.md), [OPD note](../../domains/clinical-care/consultation/entities/opd-consultation-and-note.md), [referral acceptance](../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md) and [record authority/custody](../../platform/records/entities/release-authority-custody-and-hold.md). Keep source/channel, separate booker, preferred time versus dates, optional local reference/type, issuer, site/encounter association and packet/version/recipient evidence **context-dependent**. No mandatory fields or model selected.

**Most consequential unanswered question:** at each site, which current authorised record and role connect the request or outside reference to the verified local patient/visit **and** acknowledge that the treating team received the current packet? Whether that association/receipt is already shared or reconstructed at each boundary would materially affect later understanding; public pages cannot decide it. Seek current accepted blank/procedure and separately authorised staff evidence before design. No matched current counter/receiver artifact was obtained; no artificial complete flow, benefit estimate or new AI task added. All 37 existing hypotheses remain untested.

<a id="documentary-comparison-validation"></a>

## Documentary comparison validation

Local Markdown validation: **142 files, 2,588 local links, zero missing files or heading anchors**. Entity navigation, tracker, research plan, shared source/question indexes and the single research-wide review updated. Variations only; no new entities or AI hypotheses, with 37 existing hypotheses still untested. No contact, real record handling, application-code change, commit or push.
