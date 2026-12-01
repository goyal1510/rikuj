# Mcp identification trace

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="mcp2018-identification-page-observed-fields-and-separate-records"></a>

# MCP2018 identification page: observed fields and separate records

**18 November 2026 — visual-order administrative trace accepted with source and local-applicability limits.** The [candidate inventory](README.md) is accepted with source limits. This is the single owning field trace for **M, MCP2018 PDF p3**; patient/party/admission/custody definitions remain in their existing homes. No new entity page, universal mother–baby key, AI hypothesis or clinical/legal action.

<a id="exact-originals-and-source-checks"></a>

## Exact originals and source checks

**M:** MoHFW and Ministry of Women and Child Development, **Mother and Child Protection Card,2018 Version**. [Original40-page PDF, identification page3](https://nhm.gov.in/New-Update-2022-24/CH-Programmes/HBNC-%26-HBYC-Resource-%20Material/Revised-India-MCP-Card-English-%2828-05-2018%29.pdf#page=3); cover p1 supplies edition and the instruction to carry the card to service visits. Retrieved 18 November 2026, 3,111,870 bytes, SHA-256 `c945c4ea0bd37755a81274c2b48e9068d107567543404848a88a2d41fe5763b3`. Full-page p3 and cover visually checked. Host-folder date does not update the edition; latest controlled/local acceptance remains unknown. Clinical/benefit panels elsewhere are not imported as current guidance.

**L comparison only:** [NHM LR Register format-1](https://nhm.gov.in/images/pdf/Dakshata_Implementation/GoI_Recommended_Casesheets_LR_Register_Reporting_Tool/LR_Register_format-1.pdf),3 pages,1,674,405 bytes, SHA-256 `95c7b05eeac47ba9a4d47cc096d9acfe6da623d6f186408e6cd83b168f95f8ce`. P1 full spread; pp2–3 split presentation, visually rechecked. Undated recommended specimen, not named-hospital practice. Format-1 has no extractable text in this retrieval: labels are read visually. **Source-attribution correction:** the inventory's earlier claim of wording differences between format-1 spread/split pages was unsupported; distinct wording/layout occurs in the separately offered **[format-2](https://nhm.gov.in/images/pdf/Dakshata_Implementation/GoI_Recommended_Casesheets_LR_Register_Reporting_Tool/LR_Register_format-2.pdf)**. Keep page presentations and alternative formats separate, without asserting exhaustive equivalence or creating a merged form. Comparisons below use format-1 pp2–3 only.

**C context:** [accepted civil-registration source bundle and later Rajasthan directions](README.md#original-sources-and-version-limits). Institutional informant, Registrar, later naming, correction and late-registration authority remain distinct. Those sources were not re-fetched in this field trace; substituted civil-form layouts remain uninspected. No new current-law claim or filing instruction is derived from M.

<a id="how-to-read-the-field-groups"></a>

## How to read the field groups

Groups below follow p3 **top→bottom, left→right within a printed row**. Each exact label has one row; headings provide stable links. Blank lines/boxes are observed shapes, not accepted electronic formats. **No required-field asterisk, mandatory-field legend, recorder-signature block or completion/correction instruction appears on p3.** Absence of a mark does not establish optionality. Yes/No and outcome options do not establish mandatory choices, exclusivity or skip logic.

**Supplier/recorder rule applying to every row:** p3 does not allocate who supplies, verifies or writes individual values. Names/roles in prompts describe subjects/contacts, not documented authorizations. Unless a row explicitly says otherwise, supplier, recorder, requiredness and correction authority are **unknown from this page**. Stage-dependent availability, permissible blank/not-applicable marking and local acceptance need current instructions. No values from real records are used.

<a id="heading-photo-and-risk-prompt"></a>

## Heading photo and risk prompt

| Visual order /exact label | Describes /observed format | Boundary |
|---|---|---|
| Header: **State logo** |Branding placeholder beside issuing-ministry logos/title. |Not a person's state, delivery location or civil jurisdiction field; no logo editor/approval actor specified. |
| **paste photo of child here** |One photo area under the title. |Child picture prompt, not a mother photo or verified identity/parentage. No size, capture consent, multiple-child allocation or issuer attestation printed. |
| **Is the pregnancy high risk?** — **Yes /No** |Two labelled coloured boxes below the photo. |Clinical classification prompt; no assessment made here. Colour is not a recorded response or a tested default. No marking/author/countersigning rule printed. |

<a id="family-identification-names-age-and-contact"></a>

## Family identification names age and contact

Printed section heading: **FAMILY IDENTIFICATION**.

| Visual order /exact label | Describes /observed shape | Boundary |
|---|---|---|
| **Mother’s Name** |Mother/person named; one line. |Does not identify a pregnancy by itself or verify legal identity. |
| **Age** — right of Mother’s Name |Age associated with that row; short line. |No unit, date-of-birth field, as-of date or calculation method stated. |
| **Father’s Name** |Named father; line below. |Not automatically the husband, attendant, informant or authorized representative. Printed prompt does not determine parentage or universal legal requirement. |
| **Address** |One address line. |No separate mother/child/current/permanent or civil place-of-occurrence address on this row. |
| **Mobile No. Mother** |Mother-labelled contact line, left. |No digit/country pattern, ownership, shared-phone or verified-recipient rule. |
| **Mobile No. Father** |Father-labelled contact line, right. |Distinct prompt; does not prove who receives a message or may consent/collect a record. |

<a id="mother-reference-benefit-and-bank-prompts"></a>

## Mother reference benefit and bank prompts

Continuation of FAMILY IDENTIFICATION, immediately below contacts.

| Visual order /exact label | Describes /observed shape | Boundary |
|---|---|---|
| **MCTS/RCH ID (Mother)** |Mother-labelled programme reference; line. |No issuer/version, number length, per-person versus per-pregnancy persistence, generation or match rule. Not the child's reference or an ABHA/local hospital number by inference. |
| **Eligible for PMMVY** — **Yes /No** |Eligibility assertion, two boxes. |No current eligibility decision, evidence/approver or payment proof;2018 wording is not a current benefit determination. |
| **Bank & Branch Name** |Financial institution description; line. |No stated account holder, verification/consent or payment authorization. Not a patient identifier. |
| **Account No.** |Financial reference, left line. |No accepted pattern, holder association or successful transfer. No fictional bank value supplied. |
| **IFSC** |Separate right-hand code line. |No printed format/validation; not interchangeable with account number or branch name. |

<a id="pregnancy-record"></a>

## Pregnancy record

Printed section heading: **PREGNANCY RECORD**.

| Visual order /exact label | Describes /observed shape | Boundary |
|---|---|---|
| **No. of Pregnancies / Previous Live Births** |Combined history prompt on one line. |No separately structured columns/counting instructions; not a multiple-baby identifier or current pregnancy's baby count. No clinical calculation performed. |
| **Last Delivery Conducted at** |Historical delivery-place prompt; line. |Not current intended institution or actual current delivery location. |
| **Date of Last Menstrual Period** |Clinical/date source prompt; line. |No input format or recorder method; no date/value inferred or clinical calculation. |
| **Expected Date of Delivery** |Expected date prompt; line. |Not actual birth date or accepted admission/booking; no value calculated. |
| **Name of Identified Delivery Institution** |Intended institution; line. |Intention is not referral acceptance, arrival, admission, actual delivery or civil jurisdiction. |
| **Pregnancy Outcome** — **Live Birth /Still Birth** |Two labelled boxes. |Clinical/reporting categories require appropriate source evidence. No “Multiple” option or per-baby outcome blocks on this page; no category selected by this research. |

<a id="birth-record-and-child-references"></a>

## Birth record and child references

Printed section heading: **BIRTH RECORD**.

| Visual order /exact label | Describes /observed shape | Boundary |
|---|---|---|
| **Child’s Name** |One child-name line. |No unnamed-baby convention, birth order, alias-history or legal-name verification field. Blank name does not prove civil registration without name. |
| **Date of Birth** |Left date line. |No printed format, time-of-birth or timezone field; not the date of registration/certificate issue. |
| **Birth Weight** |Right line on same row. |No printed unit on M p3; do not import L's kilograms label or supply clinical values. |
| **Current Place of Delivery** |Place line. |Different from intended institution, last delivery place, family address and Registrar's entry. No coded facility link or acceptance proof. |
| **Male /Female** |Two boxes, left of next reference. No separate “Sex” heading printed here. |L separately labels Sex and includes Other; no automatic value conversion or clinical/legal determination. |
| **Birth Registration No.** |Reference line on right of those boxes. |Does not state issuer/format, submission/acceptance/certificate status or recipient receipt. Not an invitation to copy a hospital/LR number. |
| **MCTS/RCH ID (Child)** |Separate child-labelled programme reference; line. |No source rule for generation or derivation from mother number. One displayed child block cannot establish handling of two babies. |

<a id="institutional-identification-contacts-and-location"></a>

## Institutional identification contacts and location

Printed section heading: **INSTITUTIONAL IDENTIFICATION**.

| Visual order /exact label | Describes /observed shape | Boundary |
|---|---|---|
| **AWW** |Role/contact prompt, left line. |No stated identifier type or proof that the named worker authored the card. |
| **LGD Code** |Right-hand code line. |No expansion, format or exact entity/unit to which code refers specified here; not an assumed hospital/patient key. |
| **AWC No.** |Segmented boxes on next line. |Visual boxes do not establish checked length, issuer or equivalence with LGD Code. |
| **Village** |Left location line. |Not automatically delivery place or civil-registration locality. |
| **Ward** |Middle location line. |No jurisdiction/coding rule. |
| **Block** |Right location line. |No verified geographic hierarchy or linkage to the civil Registrar. |
| **Postal Account** |Left line on next row; exact unusual wording retained. |Meaning/holder unexpanded. Do not silently rename it post office, bank account or postal address. |
| **Postal Code** |Right code line. |No printed format/validation; no silent mandatory digit rule. |
| **ASHA** |Left role/contact line. |Not a recorded accepted assignment or signature. |
| **ANM** |Right role/contact line. |Does not by itself confer card-editing, verification or civil-reporting authority. |
| **Hospital Phone No.** |One contact line. |Not a destination acceptance, named receiver or current service-availability guarantee. |

<a id="facility-register-date-and-referral-prompts"></a>

## Facility register date and referral prompts

Continuation of INSTITUTIONAL IDENTIFICATION.

| Visual order /exact label | Describes /observed shape | Boundary |
|---|---|---|
| **SHC / Clinic** |Left institution/service-context line. |Slash-labelled prompt; not proof those facility types are interchangeable or share a record. |
| **PHC / Town** |Right line. |Exact mixed facility/place wording retained; no inferred ID/type conversion. |
| **Hospital / FRU** |Left line on next row. |Facility/context reference, not an accepted destination or referral-capability determination. |
| **District** |Right line. |Not automatically the delivery-occurrence or civil-registration district. |
| **Sub-centre Reg. No.** |Left reference line. |What is registered, issuer and relationship to mother/pregnancy/child remain undefined; not automatically a facility-licence number. |
| **Date** |Right of Sub-centre Reg. No. |Association suggested by placement; exact event/date meaning is not defined. Not automatically DOB, admission or certificate date. |
| **Fixed VHSND day** |One line. Cover p1 expands the service-day context. |No printed weekday/date choice or proof of a confirmed personal appointment. |
| **Referred to** |Several short adjacent blank lines. |No labelled mother/baby/reason/date/receiver/acceptance blocks; not a reliable per-person destination mapping or clinical referral decision. |

<a id="aadhaar-and-final-contact-block"></a>

## Aadhaar and final contact block

| Visual order /exact label | Describes /observed shape | Boundary |
|---|---|---|
| **Child’s Aadhaar No.** |First line in outlined box. |Different person/reference from mother Aadhaar, RCH and birth registration. No format, verification or compulsory-at-birth rule established by this specimen. |
| **Mother’s Aadhaar No.** |Second line in same box. |Does not identify the pregnancy or authorize use/sharing. C's “if available” statutory context is separately scoped in the inventory, not rewritten as M runtime validation. |
| **ASHA Mobile Number** |Bold label and line below box. |Contact, not signed ownership/receipt or a proven notification endpoint. |
| **ANM Mobile Number** |Next bold contact label/line. |Not evidence of a named verifier's accepted work. |
| **Ambulance Toll Free Phone Number** |Final bold contact line. |Not a transport request, booking, dispatch, actual journey or receiving-facility acceptance. |

Printed footer is page3. No separately labelled card-instance ID, separate pregnancy-event ID, repeated-child section, dated author signature, recipient acknowledgement or original/corrected-value block is shown. This is a source absence, not a proposed field set or universal requirement. The page's source date and blank geometry are separate from current local use.

<a id="separate-labour-register-and-civil-record-comparisons"></a>

## Separate labour-register and civil-record comparisons

| M field group | L pp2–3 comparison, not a joined record | Unresolved boundary |
|---|---|---|
| Mother programme reference /pregnancy |L p2: **Registration No. /MCTS No.**, client details and separate admission Date/Time. |M's mother reference is not proved equal to either L number; no common pregnancy/admission association. |
| Child block /outcome |L p3: **Identification No.**, **Single /Multiple**, separate mother/baby outcomes. |L allows Multiple but does not establish repeated baby-ID allocation. M's one child block and its two outcome boxes cannot be expanded silently. |
| Birth weight /options |L p3 labels **Weight (kgs)** and **Sex (Male /Female /Other)**. |M has no printed weight unit or Other option; no copying of units/options between forms. No clinical values assigned. |
| Referred to /date |L p3 Mother/Baby Reason/Referred to separately; discharge includes Date and Time with mother/baby observations. |M has unassigned short Referred-to lines; L still lacks accepted receiver/transport/packet receipt and per-baby repeated blocks. Shared date placement is not simultaneous discharge proof. |
| Staff/contact and civil number |L p3 **Conducted by /Signature of LR I/C**; C institution's medical officer in-charge/authorized informant→Registrar→issued certificate. |These roles do not establish M's recorder or signing authority. Card contact, clinical author, institutional informant and Registrar are not interchangeable; a recorded number does not prove issued/received certificate. |

<a id="fictional-case-one-ordinary-pregnancy-record-followed-by-one-newborn"></a>

## Fictional case one ordinary pregnancy record followed by one newborn

**FIC-MCP-01 — entirely invented administrative notes.** Aliases/tokens below are deliberately nonreal research values, not valid names/number formats or a completed card. A hypothetical authorized source describes a pregnancy-related registration for **FIC-MOTHER-A**, then a separate source record identifies one newborn **FIC-CHILD-A**. No treatment, clinical course, parentage decision or real registration is asserted.

| Fictional value /assumption | M field that could describe it | What remains to check |
|---|---|---|
| FIC-MOTHER-A; hypothetical programme token **FIC-RCH-M-A** |Mother’s Name; MCTS/RCH ID (Mother). |A current authorized recorder would need attributable source identity/issuer and correct person. No generation/format or per-pregnancy persistence proved. **FIC-PREG-A** is only our case tag: M has no dedicated pregnancy-ID field. |
| Intended institution **FIC-INSTITUTION-A** |Name of Identified Delivery Institution. |No accepted appointment/admission. L's Registration No./admission date would require separate source evidence, not automatic transfer from M. |
| FIC-CHILD-A; hypothetical token **FIC-RCH-C-A**; narrative DOB **10 January 2027** |Child’s Name; MCTS/RCH ID (Child); Date of Birth. |These values are not derived from mother token. M's accepted date format is unknown. Separate source/person association must be checked; clinical fields, age and financial/Aadhaar values are unfilled in the fiction. |
| Reported place **FIC-INSTITUTION-A**, if a separate attributable source states it |Current Place of Delivery. |Same text as intended institution would not prove delivery, receipt or civil entry. No outcome box is selected by this research. |
| Civil reference **not established** |Birth Registration No. has a line. |Keep unknown, rather than insert hospital or RCH number. No report submission, registration, certificate or recipient receipt assumed. |

**Next actor:** p3 names ASHA/ANM contacts but does not assign recording/verification to them. L's LR I/C signatory belongs to L, not M. A current local card custodian/authorized recorder remains unidentified here. If an institutional civil report is at issue, C names the medical officer in-charge/authorized informant and then Registrar; those duties do not prove a report was made. The research outcome is **separately described mother/pregnancy/child records with association and downstream acceptance unverified**. No correction is treated as completed: M has no printed correction block or signed history.

<a id="fictional-case-two-multiple-babies-unnamed-child-and-different-destinations"></a>

## Fictional case two multiple babies unnamed child and different destinations

**FIC-MCP-02 — entirely invented paperwork conflict.** Research notes distinguish mother **FIC-MOTHER-B**, pregnancy-case tag **FIC-PREG-B**, and babies **FIC-CHILD-B1 /FIC-CHILD-B2**. A hypothetical source describes multiple births; one child's name is still absent from that source. These case labels are not actual identifiers or a new form layout. No medical condition, destination suitability or clinical transfer decision is supplied.

- **Separate subjects:** M's Mother’s Name/MCTS-RCH mother line could describe FIC-MOTHER-B; Child’s Name/MCTS-RCH child line could describe **one** identified child at a time. L's Multiple option can represent the source's multiplicity, but neither page establishes how to repeat the child blocks, number twins or associate every child. This example's per-person research notes are not a requirement to issue duplicate MCP cards.
- **Named versus unnamed:** one hypothetical child record has the alias FIC-CHILD-B1; B2 remains unnamed in the source. No mother name, twin suffix or “Baby of…” name is invented for B2. Leaving M's name blank would not itself record an unnamed civil registration. C §14 permits later naming of a birth already registered without name; the example has **no established civil entry**, so that state is not assumed for either baby.
- **Different proposed destinations:** research notes retain **FIC-DEST-M**, **FIC-DEST-B1** and **FIC-DEST-B2** for mother/B1/B2 separately. M's Referred-to lines do not label their subjects. L has separate Mother/Baby destination columns but no observed pair of repeated baby-destination columns. Neither supports treating one unlabelled destination as all three people's accepted destination. No departure, transport or clinical course assumed.
- **Original versus claimed revision:** a fictional unsigned message later proposes **FIC-DEST-B2-ALT** in place of B2's original proposal. The research account preserves both as original proposal and claimed revision; it does **not** overwrite the original or declare the revision accepted. M/L have no verified local correction-history mechanism. C's signed civil-register correction rule is not automatically M's health-record amendment procedure.

**Who/what could resolve the ambiguity:** the original source custodian would need separate attributable mother and each-baby records, current local multiple/unnamed-baby instructions, issuer-specific references and authorized amendment evidence. The sending/receiving teams would need to identify who actually accepts each person's current packet/responsibility and confirms the destination/receipt. M does not name that owner; L's LR I/C signature alone proves no receiving acceptance or authority over M. Parent/guardian authority for later civil naming and Registrar action would need their own C-scoped evidence; no legal parentage decided here.

**Outcome remains unresolved:** all three destination/recipient associations, B2's local naming/reference, the claimed change and both babies' civil status are unverified. No baby inherits the other's or mother's number, name, outcome, discharge event or certificate. A blank line/signature/contact cannot close any of those gaps.

<a id="ordinary-controls-ai-assessment-and-clearing-uncertainty"></a>

## Ordinary controls AI assessment and clearing uncertainty

Use the approved current local card/template and manual source comparison first: keep mother and child labels distinct, check issuer/record/version, reconcile intended versus reported institution and retain conflicting originals for the authorized custodian. A list of missing/ambiguous source values and an attributable recipient/notification log may suffice. Simple required-reference/type checks can help **only after** the local requirement and reference meaning are established; equal names/numbers or completed boxes are not identity evidence.

A specific transcription/completeness assistant could be evaluated later only against manual/template work with actual authorized reviewers, representative handwriting/languages, ambiguous/multiple/unnamed cases and total correction effort. This blank supplies no measured transcription burden, wrong-link rate, review protocol or advantage over ordinary checks. **No new workflow-specific AI hypothesis is added.** There is no basis for automatic mother–baby matching, inferred parentage, outcome selection, autonomous amendment, civil filing or accepted-receipt claims. Wrong-person linkage, a lost second baby, changed destinations or false civil completion would be consequential errors; their rates and net reviewer benefit are unmeasured. [Published speech/forecast evidence](../../../research/software/measured-ai-evidence.md) is adjacent, not validation of this workflow. All 37 local hypotheses stay U.

| Remaining uncertainty | Attributable evidence needed to clear it | Current boundary |
|---|---|---|
| Who updates which person's/pregnancy's record? |Current local accepted template/instructions, delegated recorder/custodian and original source association. |M contacts are not an access matrix; no such local artifact obtained. |
| How are multiple/unnamed babies separately tracked? |Accepted per-baby reference/naming procedure and source records showing each association without loss or duplication. |No repeat-block or automatic identifier rule from M/L; no real baby studied. |
| Was an original entry validly changed? |Original plus attributable authorized correction/version evidence and current record-specific rule. |M/L correction mechanism missing; C procedure is a separate civil context. |
| Did mother and each baby reach an accepted receiver? |Separate current packet/recipient, sending and receiving authority, acknowledgement and actual transfer/discharge evidence. |A proposed destination, contact or LR signature is insufficient. |
| Was a birth reported, registered and a certificate issued/received? |Attributable institutional report/receipt, jurisdictional entry, issued certificate and intended recipient evidence, with C authority as applicable. |M's number line is not this chain. Later Rajasthan directions and uninspected civil layouts remain in the inventory; no filing or legal advice. |

<a id="reused-homes-and-review-stop"></a>

## Reused homes and review stop

Reuse [patient/person](../../patient-access/registration/entities/patient.md), [facility/party roles](../../organisation/facilities/entities/establishment-parties.md), [IPD admission](../admission/entities/ipd-admission-and-bed-allocation.md), [discharge/summary](../discharge/entities/summary-departure-and-bed-readiness.md), [referral/receiving acceptance](../../../journeys/referrals-and-transfer/entities/referral-and-receiving-acceptance.md) and [record authority/custody](../../../platform/records/entities/release-authority-custody-and-hold.md). New maternity/child source labels stay here; definitions and old form findings are not duplicated across new entity pages.

Source order, all p3 prompts, comparison labels, source-attribution correction and both fictional outcomes checked. No detailed L or civil-form trace performed. Current local versions, permissions, parentage, clinical outcomes, real mother/baby links and accepted handoffs remain unverified. Accepted at documentary level; further traces require a separately selected scope. No contacts, private values, live systems, forms submitted, clinical/legal decisions, code/schema/ERD, database/application changes, commits or pushes; first customer/product remains open.

Navigation validation: 154 Markdown files and 2,654 local file/anchor links passed, zero errors; 37 local hypotheses remain U. Walked current review/entity field links→visual groups→original M page and separate L/C context, then reused person/authority/receiving homes→fictional unresolved cases and staff questions.

<a id="recurring-child-service-dates-and-missed-dose-record-extension"></a>

## Recurring child service dates and missed dose record extension

**20 November 2026 — separate new-purpose inspection of MCP2018 PDF/printed36–37.** This extends the existing source-owned trace, not the original identification-page scope. Same [2018 original](https://nhm.gov.in/New-Update-2022-24/CH-Programmes/HBNC-%26-HBYC-Resource-%20Material/Revised-India-MCP-Card-English-%2828-05-2018%29.pdf#page=36), one ordinary fetch,40pages/3111870bytes and identical SHA256 `c945c4ea0bd37755a81274c2b48e9068d107567543404848a88a2d41fe5763b3`. Peer inspected cover and two complete substantive pages; root independently inspected both complete landscape renders. No further clinical pages were followed.

| Observed administrative field/group | Location and relationship | Unresolved meaning or evidence |
| --- | --- | --- |
| Next Vaccination Date; Date of Vaccination, printed mm/dd/yyyy |36–37: planned return versus recorded service date | Not every group prints a next-date label; the prompt alone neither defines a clinical deadline nor proves actual administration |
| SIA / OTHER: Vaccine Name; Date of Vaccination |37: separately named record rows | Acronym not expanded; no eligibility or tested date validation inferred |
| Separate administration panel: Child Age; Date of Administration |37: a different named service purpose | Not silently merged into vaccination records; no clinical schedule adopted |
| Missed Dose Tracking, columns in visual order: Name & Dose of Missed Vaccine; Date of Vaccine Dose Missed; Reason Why Vaccine Dose Missed; Next Session Date for Missed Dose; Sign of ANM |37: missed service, explanation, proposed next session and table-specific attribution | Missed-date semantics not defined. No separate actual follow-up-given date or closure field appears in this table; next session is not resolution |

**What the mapping adds:** recurring care can have a documented missed occasion and a proposed replacement without proving the replacement happened. The table-specific signature does not define authority for every card entry. The printed date mask is source formatting, not a chosen database format. These two pages repeat no child-name/registration header: being bound with [identification page3](#exact-originals-and-source-checks) does not verify association with a particular child or establish matching across facilities. No batch/stock, consent, correction-history, patient-access or actual event linkage is established. Printed completion graphics are not completed records.

All fields above are blank-source observations. Vaccine/age pairings, doses, clinical schedules, adverse-event guidance and current recommendations are deliberately not transcribed or adopted. This remains a2018 programme specimen with current edition/local adoption unverified, not a clinical or statutory instruction. No new entities/schema/app design, actual child data, AI hypothesis or implementation; all37 AI U, staff feedback after build.
