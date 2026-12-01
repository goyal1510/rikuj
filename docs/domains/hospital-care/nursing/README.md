# Nursing

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="same-ward-nursing-shift-handover-candidate-inventory"></a>

# Same-ward nursing shift handover candidate inventory

Care/records entity synthesis: [Ward receipt/nursing assignment/pending work](entities/ward-receipt-assignment-and-pending-work.md); [entity index](../../catalogue.md#care-handoff-and-records-entity-group).

One outgoing and incoming nursing shift in the same inpatient ward. Begin with staff preparing the patient information and assignment for handover. End at documented taking over or an unresolved discrepancy with responsibility and communication still to verify. The accepted [admission documentary tranche](../admission/README.md#first-admission-tranche) describes earlier arrival/initial-record distinctions without establishing actual receipt. Admission receipt, an assessment update and bed occupancy each retain their own evidence.

A change of ward, medical review, treatment decisions, discharge and inter-facility referral are later boundaries. This inventory considers how existing observations, orders, reports and outstanding work are communicated. It gives no clinical instructions.

<a id="settings-and-evidence"></a>

## Settings and evidence

| Setting | Evidence | Boundary and limitation |
|---|---|---|
| **AIIMS New Delhi, Nursing Services Manual** | **Chapter 9, Handing and Taking Over**, printed pp. 33–35/PDF pp. 41–43, describes bedside handover led by the outgoing team's senior-most nursing officer, attendance by incoming staff, recording the change, checking charts and signing the inventory/assignment book after taking over. It addresses duty-time accountability. [Institutional manual, Chapter 9](https://www.aiims.edu/images/pdf/Departments_Centers/Nursing%20Services/NURSING%20SERVICES%20MANUAL%2C%20AIIMS%20NEW%20DELHI%20-25-2-21.pdf#page=41) | Published hospital procedure. No matching blank inventory/assignment book, duty roster or patient-handover sheet was verified. The chapter's book signature does not show how individual patient acceptance is recorded. |
| **ABVIMS and Dr Ram Manohar Lohia Hospital (RML), Urology, New Delhi** | **RMLH/SOP/URO/34**, issue 01, 18 April 2024, **Nursing Handover / Endorsement Guidelines**, printed/PDF pp. 88–89. Face-to-face shift endorsement is given by the Head Nurse with incoming nurses present. It includes census, patient information, current orders and pending investigation results. Clarifications and endorsement conflicts are addressed, with conflicts assigned to the Head Nurse. [Urology SOP, pp. 88–89](https://rmlh.mohfw.gov.in/WriteReadData/LINKS/DEPARTMENT%20OF%20UROLOGYa58bdfcd-4c3c-4ca4-9c69-5ad099f8a698.pdf#page=88) | Department-specific comparator. Its conditions for outgoing nurses completing notes and answering questions need to be read within this SOP. No matched blank patient handover record or completed acknowledgement was verified. Its page-footer approval signatures approve the SOP. They are separate from shift acknowledgement. |
| **MoHFW Maternal and Newborn Health Toolkit, 2013, contextual specimen** | **Annexure 9**, printed p. 118/PDF p. 136, is an actual blank sample handing/taking-over register for a labour room. It has date/shift columns, equipment availability/functionality, case information, referrals, remarks and a signature row. The notes assign register maintenance to the in-charge. **Annexure 8**, printed p. 117/PDF p. 135, supplies a separate duty-roster specimen. [Toolkit, Annexures 8–9](https://nhm.gov.in/images/pdf/programmes/maternal-health/guidelines/MNH_Toolkit_23_11_2013.pdf#page=135) | National maternity-service context. No evidence of adoption by either hospital above. It supplies a blank register candidate while an institutional patient-handover blank remains missing. Its general signature row leaves outgoing/incoming acceptance meanings open. Its printed shift windows need source-specific interpretation. |

The targeted search located the two hospital procedures and the contextual blank above. These establish different policies and record candidates. They supply no proof of present implementation or of Jaipur's internal tools, shift times or permissions.

<a id="candidate-inventory"></a>

## Candidate inventory

**Saved-only nursing assignment/endorsement checkpoint,18November2026 — accepted at source-purpose/version learning-navigation limits.** Acceptance establishes no observed staff/patient assignment, taking over, received unfinished work or clinical completion. This learning index follows source meanings and exact existing owners, not a universal nursing hierarchy, staffing ratio, shift length or required handover/task model. Full tables stay in their owners. No searches/downloads/new family, current delegation/adoption/source check, new patient/correction or extension of the existing disputed-status fiction.

| Retained concept and plain meaning | Exact existing observation/mapping/source owner | Supported relationship and material missing join |
|---|---|---|
| Patient, local stay/current location versus census presence | [Admission/initial-record fields](../admission/ward-receipt.md#relevant-fields-in-visual-order), [RML census/endorsement topics](endorsement-trace.md#published-stages-roles-and-checks), [patient/source-reference home](../../patient-access/registration/entities/patient.md) | SJH's UHID/IP/location prompts and RML census topic have different purposes. Census/bed/name alone is not verified person/stay/location or assigned care. No shared reference, occupancy history, source correction or patient-level assignment proven. |
| Roster/shift/staff attendance versus actual patient/task assignment | [AIIMS assignment-book context](endorsement-trace.md#meaningful-comparison-with-aiims-new-delhi), [assignment/endorsement home](entities/ward-receipt-assignment-and-pending-work.md#nursing-assignment-and-endorsement), [maternity-context specimens](#settings-and-evidence) | AIIMS mentions an inventory/assignment book;2013 toolkit has separate roster/register specimens, not a generic patient-assignment form. Being rostered or present does not establish who accepted a patient or unfinished work. No inspected matching institutional assignment/taking-over blank or completed record. |
| Assigning/in-charge/leader, outgoing/incoming nurse/team and treating/notified doctor | [RML stages/roles](endorsement-trace.md#published-stages-roles-and-checks), [AIIMS comparison](endorsement-trace.md#meaningful-comparison-with-aiims-new-delhi), [admission notification boundary](../admission/ward-receipt.md#receiving-action-and-responsibility) | RML names Head Nurse endorsement/conflict role; AIIMS names outgoing senior leadership. Neither establishes general patient-assignment approval, staff substitution or authority to amend clinical orders/reports. Notification is not doctor review. A shift change does not prove transfer of every clinical responsibility. |
| Patient arrival/initial assessment and sign-off versus current shift assignment | [SJH initial-record fields](../admission/ward-receipt.md#relevant-fields-in-visual-order), [ward receipt home](entities/ward-receipt-assignment-and-pending-work.md#ward-receipt-and-initial-assessment) | Admission/assessment and nursing/senior sign-off prompts differ; no defined ward-arrival/taking-over clock or current nurse assignment follows. Senior signature meaning and actual received patient/papers remain open. No clock derivation or assessment/care deadline applied. |
| Handover note/book, discussion and source documents/version | [RML published stages](endorsement-trace.md#published-stages-roles-and-checks), [AIIMS book mention](endorsement-trace.md#meaningful-comparison-with-aiims-new-delhi), [record custody/authority](../../../platform/records/entities/release-authority-custody-and-hold.md) | Prose names endorsement topics/charts/book and contextual register has record capacity; no matched institutional patient/unfinished-work form obtained. Correct selected original/copy/version, attributed author, recipient/access and actually received information remain unjoined. An external MRD-release role does not establish internal nursing access/delegation. |
| Current observation/account versus recorded/performed/received/reviewed work | [Source topics and questions](endorsement-trace.md#published-stages-roles-and-checks), [lab result/receipt/review](../../diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence), [clinical note attribution](../../clinical-care/consultation/entities/opd-consultation-and-note.md#clinical-note) | Author/date/source and nature of an entry matter. A handover word such as “done,” copied note, signature or notification does not establish clinical state, actual care, received report or review. No clinical values, monitoring/handling instructions or inferred completion/omission. |
| Unfinished request/report and version-specific follow-up | [Pending-report boundary](entities/ward-receipt-assignment-and-pending-work.md#pending-work-and-completion-evidence), [lab-report references/version](../../diagnostics/laboratory/entities/lab-report.md#observed-fields-and-variations) | RML includes results/pending results, not a task-acceptance/closure field. Released, delivered/picked up, nursing receipt and clinician review differ. Prior-version acknowledgement is not amended-version receipt. Actual stay/request/sample/report/version association, communication and incoming acceptance of unfinished follow-up remain missing. |
| Clinical order, pharmacy supply and administration evidence | [Medicine order/administration fields](../medication/entities/medicine-order-and-administration.md#source-specific-observed-fields), [pharmacy supply routes](../../pharmacy/dispensing/dispensing-trace.md#saved-prescription-supply-and-reported-issue-navigation-check-18-november-2026) | Ordering instruction, reported issue, actual handover and nursing administration entry remain separate. Blank chart cells do not prove omitted/given/refused care; a signed or typed entry is an attributable claim needing context, not independent observation. No administration schedule, clinical recommendation or new patient/medicine case. |
| Changed/corrected information, clarification and endorsement conflict | [RML conflict scope](endorsement-trace.md#published-stages-roles-and-checks), [existing assignment-gap fiction limits](endorsement-trace.md#missing-assignment-at-endorsement), [lab amendment authority](../../diagnostics/laboratory/report-release.md#verification-release-and-delivery-evidence) | Head Nurse endorsement-conflict responsibility is not blanket clinical/source-amendment power. Preserve original source/author/date, question/response and recipient/version distinction; current change/assignment authority and what remains unresolved are unknown. Existing fictional resolution premises are not a local correction process and are not extended. |
| Communication, receipt/acknowledgement, accepted unfinished work and later completion | [RML/AIIMS procedure comparison](endorsement-trace.md#meaningful-comparison-with-aiims-new-delhi), [pending-work gaps](entities/ward-receipt-assignment-and-pending-work.md#pending-work-and-completion-evidence) | Attendance/discussion, book signature, information received, assigned responsibility and completed next work have different meanings. SOP approval is not patient-level acceptance, and signature is not the sole possible acknowledgement. No verified taking-over/accepted-work/closure record or universal responsibility-transfer time. |
| Ward articles/equipment and family communication as separate boundaries | [Contextual register and institutional scope](endorsement-trace.md#meaningful-comparison-with-aiims-new-delhi), [RML family/conflict topics](endorsement-trace.md#published-stages-roles-and-checks) | Equipment availability/functionality, inventory custody and patient-care assignment differ. RML family-interaction topic proves no family authority, message delivery or permitted disclosure. No equipment/care instructions or blanket information-access rule inferred. |

<a id="what-this-checkpoint-adds-and-remaining-relationships"></a>

### What this checkpoint adds and remaining relationships

The [two saved navigation routes](endorsement-trace.md#saved-nursing-assignment-and-pending-report-navigation-check-18-november-2026) connect plain concepts to source-scoped evidence without copying tables or joining institutions. RML Urology2024 endorsement prose, AIIMS2021 book/signature mentions and2013 national maternity roster/register specimen remain different. Initial-record, lab/order/report, pharmacy/administration and record-authority sources retain their own scope/version. No institutional patient taking-over blank, actual observed shift/assignment or accepted unfinished-work chain obtained.

Three relationships remain most material: **correct person/stay/location/source version → attributable current patient/work assignment; outgoing information/unfinished work → actual incoming communication receipt and accepted responsibility; and later corrected/result/instruction version → authorised redistribution/review and accepted remaining or completed work.** Roster/census presence, name, chart word, sign-off or notification alone supplies none. No universal task/status/permission workflow, field/types/keys/cardinalities/requiredness, ERD/schema/dictionary or ideal care model.

A specifically identified public assignment/taking-over artifact might clarify intended format/authority, but no online follow-up/query payload is proposed here. Actual association, assignment, original/corrected history, received information and unfinished-work acceptance require later specifically authorised local attributable evidence; no private records/outreach initiated. Ordinary correct patient/source/version, attributable assignment, human communication and received unfinished work precede AI; all37 hypotheses remain untested, no forced new idea or validated local value.

**Earlier question — parked for later specifically authorised local attributable evidence:** at one ward shift change, what attributable evidence distinguishes incoming staff attendance from acceptance of a particular patient's unfinished work? Later evidence question only, no patient record access, required acknowledgement/signature format, current source hunt or chosen workflow. Stop for review.

<a id="two-fictional-cases"></a>

## Two fictional cases

<a id="ordinary-same-ward-handover"></a>

### Ordinary same-ward handover

Outgoing Nurse A and Incoming Nurse B are rostered in Fictional Ward W. They check the patient/stay references against the current assignment and location list, discuss the existing observations and source records, clarify questions and record taking over. The example assumes a named patient assignment and acknowledgement for illustration. No matched public record establishes that either comparator hospital uses those exact entries.

AIIMS supplies the bedside and outgoing-lead procedure. RML supplies its own Head Nurse endorsement procedure. Who signs for each patient, whether the patient list is complete and when responsibility formally changes remain local questions. A later chart update would need its own author and time. The example ends at the fictional acknowledgement.

<a id="pending-laboratory-report-and-a-disputed-status"></a>

### Pending laboratory report and a disputed status

At shift change, the outgoing note says a report is pending, while the report system shows a released version. Incoming Nurse B asks which request, sample and version belong to this stay. The [laboratory report tranche](../../diagnostics/laboratory/report-release.md) already distinguishes authorisation, release, delivery, acknowledgement and subsequent review. A released report leaves nursing receipt and review to verify.

RML's pending-results topic supports raising the discrepancy during endorsement, and its Head Nurse conflict role provides an escalation candidate. Suppose the team records the unresolved status and a named follow-up owner. That record is fictional. Who may assign the owner, access the report, correct the note and communicate a later result remains open. A Head Nurse settling an endorsement conflict gives no evidence of authority to alter the lab's issued report. This case ends with the discrepancy and receiving acknowledgement unresolved.

<a id="first-detailed-trace-to-review"></a>

## First detailed trace to review

The [RML endorsement trace](endorsement-trace.md) maps the published policy, compares AIIMS and follows a fictional pending report through handover and amendment. The inventory is accepted. The bounded handover tranche is closed at the public evidence level, with patient-level acceptance and task ownership still needing local records.

See the [coverage and next-area recommendation](endorsement-trace.md#bounded-closeout-and-next-area) and [staff questions](../../../research/deferred-field-validation.md#same-ward-nursing-shift-handover).

<a id="first-handover-tranche"></a>

## First handover tranche

The candidate inventory and [policy trace](endorsement-trace.md) cover one shift-change boundary. No matching institutional handover blank or observed taking over was verified. The [planned discharge candidate inventory](../discharge/README.md) continues the larger journey while broader nursing work remains open.

<a id="validation-notes"></a>

## Validation notes

Research checked on 17 November 2026. All three source URLs responded successfully, and local links and inventory tables were checked. AIIMS Chapter 9, the RML endorsement pages and the toolkit register were inspected as public PDF pages. The hospital procedures were downloaded from institutional domains. The national blank is a specimen. Its signatures and printed timing do not establish another institution's policy. No real patient information, observed shift or live staff roster was used.
