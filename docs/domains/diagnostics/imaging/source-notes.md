# Source notes

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="diagnostic-imaging-sources-and-retrieval"></a>

# Diagnostic imaging sources and retrieval

Checked **18 November 2026** for the [candidate inventory](README.md). Public original materials; no patient account, report or real order accessed. Clinical, preparation, exposure, positioning, radiation safety and other technical operating instructions are excluded from the saved study.

<a id="source-register"></a>

## Source register

| Key / source | Verified administrative scope and exact locator | Limits |
|---|---|---|
| **R1 — ABVIMS & Dr. Ram Manohar Lohia Hospital, New Delhi, Department of Radiology Manual and Standard Operating Procedures**: [institution-hosted PDF](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/1f11b467-4fee-41ca-b7bb-c43e316f1e94.pdf) | 87 PDF pages. Cover names institution/department. **§6 pp16–17** outpatient workflow; **§7 pp19–20** request/scheduling and differentiated consent wording; **§9–10 pp21–22** report signing/dispatch; **§16 p28** consent record; **§21 pp33–34** amendments; **§24 pp36–37** record/register custody; **SOP 1 pp48–49** X-ray identity/record route; **Report Generation p57**; **recall flow p73**, **record list p76**. Page numbers here are the visible printed and one-based PDF numbers, which coincide at these inspected locations. | Undated manual issue/effective version not established; references to other dated publications do not date its adoption. A current downloadable SOP is documentary evidence, not witnessed implementation. Index entries are offset in places: locate the actual numbered page/content, not just its index promise. No real signed request/report/register or current requisition blank obtained. |
| **M1 — Mahajan Imaging & Labs, Defence Colony**: [own location page](https://www.mahajanimaging.com/location/defence-colony) | Named offsite centre/location; **Facilities Available** lists Digital X-Ray. Its footer links the report-access endpoint M3. | Undated public self-report; brand/location not verified legal operator, executed referral arrangement, device ownership or permission. No RML relationship inferred. Other locations in navigation are not evidence of identical processes. |
| **M2 — Mahajan plain-X-ray service page**: [right-forearm X-ray listing](https://www.mahajanimaging.com/detail/x-ray-right-forearm-ap-lateral) | Administrative **Additional Information** includes a report estimate of 24 working hours, qualified by a schedule/availability disclaimer; the page's sample-type field is a placeholder. | Network service listing, not proof of this study's current availability at Defence Colony or a site-specific SLA. Body-site/view text is used only to identify the published example; no indication, technical description or preparation advice is imported. A reused laboratory-style webpage label is not evidence of an imaging sample workflow. |
| **M3 — official-linked public report landing**: [Mahajan MIS landing](https://mis.mahajanimaging.net/Mahajan/Design/Online_Lab/Default1.aspx) | Public landing displays diagnostic service headings including Radiology, plus Online Lab Report and Mobile/OTP input prompts. Link followed from the centre's own site. | No OTP sent or authentication attempted. No actual report/images/link permissions, study ID, authorised proxy process, radiology coverage or successful delivery verified. Patient report availability must not be inferred from the heading/icon or URL. |
| **A1 — AERB regulatory requirements**: [official diagnostic-radiology page](https://aerb.gov.in/english/regulatory-requirements-and-guidelines-for-upcoming-radiology-facility) | **Procurement of X-ray Equipment**, **Operation of X-ray Equipment**, and employer/licensee responsibilities. Operation requires the competent authority's licence. | Only the record/responsibility/permission distinction is used. No safety-code method, device validation or local licence review performed. Reuses [existing setup](../../organisation/facilities/README.md#candidate-inventory) and [commissioning/availability](../../support-operations/equipment/README.md) research; this page is not evidence that either compared site is licensed. |

<a id="important-source-boundaries"></a>

## Important source boundaries

- R1 **p17**, outpatient rows 1.10–1.14: film particulars/scan ID, routine X-ray reporting and film/report folders routed via designated staff to OPDs/wards. It explicitly treats emergency/fracture-clinic films differently. These excluded routes do not erase the selected routine reporting path.
- R1 **pp21–22** has general report signing/dispatch prose, while **p57** visually separates the non-emergency X-ray panel from a CT/MRI generation flow. The CT/MRI flow's typist, saved computer copy and signature boxes are not silently imposed on every X-ray. The general OPD prose includes Senior Resident/Faculty signing; exact accepted X-ray sign-off needs local confirmation.
- R1 **pp20, 28 and 48** contain different levels of consent language: general imaging, X-ray exception/general-admission wording, and named special-procedure consent. This inventory reports the distinction without deciding a routine OPD patient's clinical/legal consent pathway. Consent forms referenced in the manual are not independently obtained current blanks.
- R1 **pp33–34 / p73** supports amendment/communication/recordkeeping, not proof the intended clinician received or reviewed a corrected report. Its dispatch register list likewise is not an actual acknowledged receipt. No universal request/study/report/version identifiers inferred from a scan-ID mention.
- M2's working-hour estimate and R1's departmental dispatch target are different documentary statements; neither is measured end-to-end receipt/review time. No numerical comparison, current performance ranking or causal size effect is made.

<a id="retrieval-and-inspection"></a>

## Retrieval and inspection

RML's web PDF retrieval returned an error, but direct normal-HTTPS curl download succeeded. The 87-page PDF cover/index and relevant administrative sections were text-inspected; **pp48–49 and p57 were rendered and visually inspected**, confirming the SOP scope and the separate X-ray versus CT/MRI panels. Those contextual checks are not the detailed procedure/field trace requested only after candidate review. The document's full technical material is not transcribed into the research.

Mahajan's Defence Colony canonical location URL was read successfully. Relative links from a service detail page initially resolved to incorrect nested paths (including a Page not found Reports page); these were not treated as successful report access. Its explicit footer Online Report link supplied M3. A different Gurugram URL returned access denied and is not used as the named setting. M3 was read as a public landing only. The generic Book Your Test destination is titled as blood-test/home collection material; it was not adopted as evidence of X-ray appointment acceptance. No booking, login, communication or credentials used.

Searches also surfaced scheme-referral OMs and proposed ESIC empanelment tenders. Those would add payer-specific or prospective-contract scope rather than establish an executed RML-to-centre arrangement, so they are not adopted as a third route or current scheme rule in this inventory. No further payer study was started. AERB's existing source was reopened only for the operating-permission distinction.

The comparison is intentionally asymmetric and bounded. The exact outside-centre request/consent/study/report specimens, legal operator, referring-clinic agreement, permission instruments, current turnaround, receipt/clinical review and corrections remain for [staff validation](staff-questions.md). No current local execution is certified.

<a id="outpatient-workflow-trace"></a>

## Outpatient workflow trace

Follow-up after candidate acceptance, **18 November 2026**: [owning process trace and closeout](outpatient-workflow-trace.md). Earlier “not yet detailed” wording records the candidate checkpoint.

- R1 was downloaded again through normal HTTPS after web retrieval timed out. **Printed/PDF pp16–17** were extracted, rendered and visually read in full for step order, row boundaries and the activity/responsibility columns. The actual request/intake blank remains absent; process-specified film particulars are not labelled as observed blank boxes.
- **§9–10 pp21–22**, **§21 pp33–34**, and **recall flow p73** were rendered and visually inspected for signing, attribution, amendments, communication and register-custody distinctions. **p18** was text-read for the continuation and broad all-reports wording. The earlier visually checked **p57** modality split remains context. No CT/MRI computer/typing sequence is asserted as an X-ray sequence. The OPD sign-off statement spanning pp21–22 is cited independently.
- The row numbering is retained, including ultrasound **1.8**, CT/MRI **1.15**, and mixed-scope **1.6–1.7**. Exclusion/qualification is explicit. Room/counter details are historical published destinations, not current patient directions. No preparation, positioning, exposure, image interpretation or other technical instructions enter the saved trace.
- The canonical **M1** centre page and **M3** public landing were reopened. M1 still lists digital X-ray; M3 shows service headings and mobile/OTP prompts. No OTP/login, report/image, patient data, booking or communication was accessed. M2 and the earlier booking-link limitation are reused from the accepted candidate study, not falsely described as an acquired centre request form or adopted procedure.
- The two existing fictional case references are retained. The conditional correction pattern is distinguished from a verified clerical error and from actual centre resolution. No new clinical finding or successful receipt/review is fabricated. The AI assessment is a paperwork hypothesis only, with no evaluation or input authority established.
- The OT/CSSD next-domain recommendation uses existing scope gaps and linked related studies; no OT/CSSD source search, procedure study or operational work has started. Temporary public PDFs/renders are inspection aids, not new issued forms or repository source copies.
