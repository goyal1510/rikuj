# Patient and helper comparison

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="patient-family-profiles-and-selected-record-sharing-comparator"></a>

## Patient family profiles and selected record sharing comparator

**20November2026 — bounded public documentation, not a permission model or product recommendation.** Saved reception, records-release and cross-business studies leave the account/mobile controller, patient, booker, payer, collector and representative distinct. A new public-help pass sought evidence of how a patient-facing application describes family records. It did not establish a fitting new official ABHA dependent-profile operating guide. That is a discovery limit, not evidence that no such workflow exists. Closed HIP/HDM/legacy eSanjeevani source routes were not reopened.

<a id="what-new-first-party-documents-actually-support"></a>

### What new first-party documents actually support

| Publisher record | Selected observation; source/evidence limit |
|---|---|
| [DRiefcase terms](https://www.driefcase.com/terms-and-conditions/), opening and definitions read | Consumer health-locker terms distinguish an account user and a related family customer using that account. They explicitly separate these terms from professional practice-management services. This is the publisher's contractual terminology, not verified legal authority, accepted terms or enacted permission. Only retrieved opening/definitions were inspected; later eligibility/nominee clauses surfaced in search are not adopted as inspected findings. |
| [DRiefcase Paytm-subdomain FAQ](https://paytm.driefcase.com/FAQ.aspx), selected family/upload/share/offline/correction/reminder text read | Describes family records under one account/email, recommends a primary-caregiver account user, and describes app/mobile-friendly web channels. Describes selected documents shared as attachments or links, with a visibility-until date for links and recipient registration. Also describes uploads/digitisation, processing-error handling, downloaded offline copies and same-account reminders across devices. These are undated vendor help claims; Paytm-subdomain context may differ from the main site/current app. No price, security, turnaround, unlimited-use or benefit claim is adopted. |

No live app/account or current field screens were inspected. These findings demonstrate a **published family-account concept and selected-sharing description**, not actually enforced person-specific permissions, authenticated representatives, working link expiry, an ABDM conformance result or lawful disclosure. The consumer product page timed out; neither its search excerpt nor a later failed terms fetch supplied additional facts. No alternate-copy or account route was attempted.

<a id="relationship-mapping-for-our-research"></a>

### Relationship mapping for our research

| Distinction | Existing source owner to retain | What this comparator does not settle |
|---|---|---|
| Person using the account versus person named in a document | [Patient/booker fields](../../domains/patient-access/registration/field-mappings.md#patient-and-booker-details-in-form-order), [patient concept](../../domains/patient-access/registration/entities/patient.md) | Separate identity/active-person selection, per-person scope, correct document association or independent adult family members' choices. One email/account does not prove all subjects are the same person. |
| Declared relationship versus authority for the requested action | [Request/release authority](entities/release-authority-custody-and-hold.md#request-and-authority) | Verified representative status, minors/capacity, permission scope/period, changed caregiver or separate entitlement to view, download or share. Source product terminology is not our role hierarchy or a current-law conclusion. |
| Locker upload/processing versus institution-issued original | [Original/copy custody](entities/release-authority-custody-and-hold.md#custody-selection-release-and-receipt), [report/version](../../domains/diagnostics/laboratory/entities/lab-report.md) | Authentic source, unchanged contents, complete packet, laboratory amendment, clinical review or authority to edit the issuing institution's record. A digitisation correction and clinical-source amendment are different. |
| Selected sharing versus recipient's authorised use | [ABDM evidence stages](abdm-consent-request-trace.md#record-mappings-and-separate-evidence-stages) | Recipient identity/relationship, access actually granted/enforced, read/download receipt, permitted onward use or accepted clinical work. The vendor's general sharing feature is not automatically the ABDM consent procedure. |
| Link visibility versus attachments/cached copies | [Cross-business sharing boundaries](../../journeys/connected-businesses.md#same-patient-connections-across-five-businesses) | Whether expiry/revocation affects a saved attachment, screenshot, printed copy or prior offline download. Source originals, authorised downstream retention and account-held copies need separate evidence. No deletion or retention rule supplied. |
| Shared device/account/reminders versus clinical responsibility | [Home-care acceptance/attendance](../../domains/clinical-care/home-care/entities/referral-acceptance-and-attendance.md), [actual pharmacy supply](../../domains/pharmacy/dispensing/entities/prescription-and-dispensing.md) | Who saw a reminder, attended, supplied medicines, reviewed instructions or accepted care. A technical account role does not confer clinical authority or unrestricted access across businesses. |

<a id="remaining-app-access-research-questions"></a>

### Remaining app-access research questions

An adult patient managing their own documents, a booker helping with an appointment, a parent/guardian handling a dependent's records, a person paying a bill, a caregiver coordinating work and a hospital sending an issued record concern different relationships. These are research cases to distinguish, not asserted legal categories, an approved product split or a new fictional clinical journey.

A useful next operational artifact would show the identity/active-subject context, specific intended action, represented person's verified authority context, selected record/version/recipient and attributable change/recovery/withdrawal handling. No such universal form, UI control set or mandatory database fields is established here. Keep absent authority evidence Open, without demanding staff feedback before later build decisions.

Existing [AI document-handoff hypotheses](../../research/ai-and-product-hypotheses.md#patient-and-care-document-handoffs) remain U: source-linked reading must not infer that matching mobile/name, document possession or a relationship label permits merging people, changing another institution's source or granting access. Any future assessment needs wrong-subject/shared-device and changed-helper cases plus human review; no private dataset, access automation or evaluated AI benefit is introduced.

**Finite inspection ledger:** query1 `ABHA app manage family dependent profiles patient consent official`, domains `abdm.gov.in`; query2 `DRiefcase family member profiles health records caregiver consent`, domains `driefcase.com`, each run once, no site tokens. Official results supplied no fitting newly inspected operating-help artifact; existing policy/HIP, generic UHI/hackathon and promotional entries not opened/adopted. Opened three first-party vendor URLs: consumer product page timeout, terms opening/definitions read, FAQ selected public text read. A subsequent terms target-line request timed out; no retry; FAQ follow-through supplied selected sharing/offline/context. Privacy-policy/search-only terms detail, UAT/telemedicine/login portals, case-study patients, app stores and contact links were not opened. No substantive page revision/effective date or identity between subdomain help/current product established. No installation/login/OTP/account/ABHA creation, profile/child record, record upload/download/share, private data, contact, source-family retry, implementation or Git operation. All37 hypotheses U; staff feedback after build.
