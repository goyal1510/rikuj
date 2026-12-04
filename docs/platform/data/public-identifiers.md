# Public identifier contract

Status: finalised design baseline on 30 November 2026 under Jayant's request to research and finalise the business-prefix pattern. No generator, database objects or migrations have been implemented. This supersedes the earlier suggestion of a random public ID plus a separately generated readable Rikuj reference for every record.

## Current UI Presentation — 2 December 2026

Jayant changed the display direction: public IDs remain stable lookup/URL/API references, but are not the default heading, first table column, badge or repeated label for every entry. This overrides earlier wording that implied every public ID should be prominent in ordinary staff UI. The identifier format, allocation, database columns and scope checks are unchanged.

- Use the domain's meaningful name/description and relevant patient/date context as the primary link and detail heading. Labels need not be unique; their links still address exact scoped records by public ID.
- Keep technical Reference columns optional and hidden by default, with explicit page/user visibility choices and reset behaviour. Search can still find the exact public reference.
- Offer a compact Reference action on details for copying/looking up the reference; do not repeatedly print it in the content.
- Preserve actual source-issued registration, invoice, receipt, accession, authorisation and operator references where they are useful working facts. Do not silently equate those with a generated Rikuj reference.
- Versions, event dates, source attribution and correction meaning remain visible; raw association/event IDs are not useful headings. Related links use meaningful source labels and version context while retaining exact reference targets.
- Never hide an identifier by deleting it, replacing route identity with a non-unique name, changing source records or weakening access boundaries. This is a presentation change only.

## Selected format

```text
{issuer-code}-{record-kind}-{sequence padded to at least 8 digits}

RVP-PAT-00000001
RVP-PAT-00000002
RVP-APT-00000001
RVP-BIL-00000001
```

`public_id` is the readable Rikuj reference used in the UI, permitted API responses, URLs, search and suitable printed records. Internal joins/FKs use immutable UUID `id`; UUIDv7 is the selected internal format through the [server generator contract](uuid-generation-contract.md); its runtime installation/tests are still pending. No additional universal Rikuj business-reference column is introduced.

Eight digits is a minimum display width, not a maximum number of records. For example, `RVP-PAT-99999999` is followed by `RVP-PAT-100000000`. There is no eight/ten-digit rollover, truncation, annual reset or automatic renumbering. The minimum width is fixed in this v1 contract rather than a per-user/per-page preference; do not reformat old public IDs when display preferences change.

## Research supporting the decision

These are source observations; Rikuj's specific grammar, padding and allocation boundaries are our design choices, not a claim that these products prescribe the same scheme.

| Source inspected on 30 November 2026 | What its documentation supports | Rikuj treatment |
| --- | --- | --- |
| [ERPNext document naming settings](https://docs.frappe.io/erpnext/document-naming-settings) | Prefix-based series for master/transaction names and distinct series; configurable document patterns | Use a readable prefix and sequence, but not arbitrary editable patterns or counter resets in ordinary UI |
| [Stripe invoice numbering](https://docs.stripe.com/invoicing/customize#invoice-numbering) | Customer/account numbering scopes; connected merchants have their own sequences | Make the issuing namespace explicit; do not take numbering ownership from whichever clinic a user currently selected |
| [GitLab IDs and scoped IIDs](https://docs.gitlab.com/api/rest/#id-vs-iid) | A global object ID can coexist with a project-scoped visible number | Separate internal identity from the visible scoped reference; no requirement for a third universal ID |
| [Medplum identifier namespaces](https://www.medplum.com/blog/demystifying-fhir-systems) | Healthcare source numbers need an issuing namespace to distinguish equal values from different systems | Preserve hospital UHID/lab/source references with their own issuer; do not relabel them as a new Rikuj public ID |
| [PostgreSQL sequence functions](https://www.postgresql.org/docs/18/functions-sequence.html) and [atomic upsert](https://www.postgresql.org/docs/18/sql-insert.html#SQL-ON-CONFLICT) | Atomic allocation/upsert mechanisms; native sequences can have gaps | Allocate in the database under concurrency; do not promise gapless clinical references or compute `MAX + 1` |
| [OWASP IDOR prevention](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html) | All object references require object-level authorisation, even complex/random ones | Sequential public IDs are deliberately predictable; complete scope/action checks remain mandatory |

ERPNext and Stripe do not demonstrate that eight digits is intrinsically better than ten. Eight is selected here because Jayant proposed eight/ten-digit readable numbers and eight keeps initial references shorter while remaining expandable.

## Issuer code and numbering scope

1. Reserve a globally unique code during operating-business onboarding: 3–8 uppercase ASCII letters/digits, beginning with a letter. Examples are `RVP` and `SUNRISE`; these are fictional aliases, not verified companies or assigned codes.
2. The code identifies a permanent **numbering namespace**, associated with its actual issuing/maintaining business. It may resemble the business name, but is not recalculated from the editable legal/trading name and is not an access or identity-verification assertion.
3. Two unrelated businesses cannot reserve the same code. Resolve collisions during onboarding, for example with another meaningful code such as `RVP2`; never append a mutable name silently while inserting a patient.
4. Default to one namespace for an operating business's Rikuj records, with an independent counter for each registered record kind. Clinics/sites of that same operator share the relevant series: North and South cannot each issue `RVP-PAT-00000001` independently.
5. Distinct independent operators get separate namespaces even if one commercial account/group manages them. Common branding, software account, building or shared staff does not combine namespaces. A numbering namespace is not a replacement for record authority, facility/issuer-local registration or access scope.
6. A business with several local facility-issued patient registrations can share one technical numbering namespace while preserving each registration's actual facility issuer. One human can have distinct local registrations; the public ID never asserts a global person match.
7. Reserve `SYS` for genuinely platform-owned records: actors, shared configuration and numbering infrastructure where appropriate. Business-owned clinical/financial records must not fall back to `SYS` because ownership or access is missing. A disputed/unknown source can be preserved through an authorised restricted intake context; it does not acquire made-up local authority.

The same numeric sequence may occur elsewhere, but the **full public ID** stays unique across the Rikuj installation by its reserved issuer/type namespace plus allocation constraints:

```text
RVP-PAT-00000001    patient registration in issuer namespace RVP
SUN-PAT-00000001    different registration in namespace SUN
RVP-APT-00000001    appointment, a different record kind
```

Full-ID uniqueness does not mean globally shared healthcare identity or permission. A staff member may use a full ID to find a record only within their authorised data population.

## Record-kind registry and canonical grammar

Use 3–8 uppercase ASCII letters/digits beginning with a letter for record-kind codes, assigned in a single reviewed typed registry. A code identifies exactly one stable logical record family/lookup owner. Do not derive it dynamically from a table/schema/page label, truncate names, or let users create arbitrary codes that become executable table lookups.

Initial mapping for the first and supporting slices:

| Logical record | Code | Example |
| --- | --- | --- |
| patient_record | PAT | `RVP-PAT-00000001` |
| appointment_request | APQ | `RVP-APQ-00000001` |
| appointment | APT | `RVP-APT-00000001` |
| attendance | ATT | `RVP-ATT-00000001` |
| clinical_contact | CON | `RVP-CON-00000001` |
| evidence_version | DOC | `RVP-DOC-00000001` |
| bill | BIL | `RVP-BIL-00000001` |
| collection | COL | `RVP-COL-00000001` |
| actor | ACT | `SYS-ACT-00000001` |

Assign remaining entity/association codes as their physical definitions are selected in P1.5; do not create all researched tables just to fill a prefix registry. Every application-owned persisted entity/association still has the six common columns, including its own public ID. Technical association IDs need not be exposed in a staff table simply because they exist.

Canonical formatting uses hyphens, uppercase codes and a positive ASCII-decimal sequence padded to a minimum of eight digits. Do not store alternate representations with different padding, whitespace, case or Unicode lookalike characters. Search may normalise user-entered case/outer whitespace through an explicit parser; stored IDs and returned links remain canonical. A bare number is insufficient outside its explicit issuer and record-kind context.

Use a positive signed 64-bit integer allocation range initially (up to 9,223,372,036,854,775,807 per series), with a variable-length text public ID. This is far beyond millions but is a finite range; exhausted allocation fails explicitly and never cycles. Keep sequence arithmetic as exact integer/BigInt in server code; never convert large sequences to a JavaScript floating-point Number. Public API references remain strings.

## Allocation, retries and lookup

Select a protected allocator keyed by **immutable namespace identity + record-kind identity**, with an atomic database counter update and uniqueness constraints. Use a counter record per active pair rather than provisioning a PostgreSQL sequence for every customer/table pair. Exact physical tables, SQL, defaults, grants and indexes are P1.5; this fixes the behaviour without introducing a migration here.

The trusted domain command resolves the issuer from the actual target operating/record context and verifies permission. It does not accept an arbitrary issuer code, sequence, public ID or audit writer from a client create payload. The formatter alone is a pure shared utility; allocation is a protected database operation.

1. Validate the actor, exact intended operation, fields and target namespace. Claim/resolve a scoped idempotency key and input identity before creating another business effect.
2. Reuse the already committed result for the same operation/key; changed material input under that key is a conflict, not an overwrite/new number. Uniqueness and transactional ordering must also cover simultaneous requests using the same key.
3. For a new intended record, obtain the next value through an atomic insert/update of that pair's counter. Never use a prior browser count, process-memory counter or `SELECT MAX(...) + 1`.
4. Create the record, actual UUID/public ID and operation result in the same short transaction. If one action creates several records/counters, acquire them in a consistent order. Do not hold counter locks during uploads, email or payer/network calls.
5. Enforce one mapping per record kind, unique namespace codes, unique counter pairs, unique allocated pair/sequence and unique full public ID at the relevant record owner. P1.5 must specify concrete constraints and the protected insert paths; application string formatting alone cannot enforce this.
6. Return/expose the reference only after the creating transaction commits. Timeouts/retries resolve the operation result; they do not blindly insert again. A generated UUID/public ID does not itself deduplicate a repeated patient registration.

A rolled-back, never-exposed tentative counter increment may roll back with the transaction. **A committed or exposed public ID is never reassigned**, including after cancellation, deletion or an aborted later workflow. Numbers can have gaps; the record count, event order and completed-care count cannot be inferred from the suffix. Generic public IDs have no gapless-accounting promise.

If contention becomes material, measure the issuer/type hot spot first. Range allocation may be reviewed later only if it preserves uniqueness, permanent reservations, commit/retry behaviour and the same public format; it cannot silently weaken the contract. Performance proof is still required before claiming a throughput figure.

## Bootstrap without recursive ID allocation

Numbering metadata is itself subject to the six common-column rule. It cannot depend recursively on a counter row generating its own public ID.

Use a bounded trusted bootstrap/native-sequence path for the reserved `SYS` metadata kinds: namespace definitions, kind definitions and counter records. Each such technical record still gets a UUID, the four actual audit fields and a formatted public ID, for example `SYS-NSP-00000001`, `SYS-RKT-00000001` or `SYS-SEQ-00000001`. A small finite set of native system-kind sequences can allocate these without a per-business counter lookup. Native PostgreSQL sequence objects are infrastructure, not application entity tables requiring the six columns.

The initial namespace/kind registration occurs through the real commissioned bootstrap actor described in the [access contract](../access/initial-enforcement-contract.md#initial-administrator-bootstrap). No fake actor is inserted for numbering. The [UUID](uuid-generation-contract.md), [audit](audit-write-contract.md) and [initial-actor bootstrap](../access/initial-bootstrap-contract.md) semantics are now selected in P1.4; physical provisioning order and executable checks remain P1.5/P3. The `SYS` path is not a caller-controlled fallback for ordinary business records or an ongoing superuser bypass.

## Changes, versions, imports and transfers

Once the first record is issued, freeze the namespace code. Business rename/rebrand changes display data only. Closed/deleted businesses retire their codes permanently; do not give the same code to a new operator. Before first issuance a deliberate onboarding correction can change a reservation under audit, but an exposed code/reference remains reserved.

Existing IDs never change when a patient attends another site, a staff assignment ends, a table is renamed, a business subscription changes or an authorised record exchange occurs. Store real current scope/authority separately; never derive it from a parsed prefix. If a successor business or independent receiver creates a new local record, it gets its own new public ID and a source/lineage association; the old ID and original issuer stay preserved.

Updating a mutable record preserves its public ID. A distinct immutable version/association record gets its own public ID; exact note/report/plan version relationships remain domain-owned. Correcting a clinical fact or voiding a financial document is not renaming its reference.

Imported hospital UHIDs, outside lab numbers, scheme references and source-system IDs stay in the existing [issuer-identifier model](../../domains/patient-access/contact-and-identifier-dictionary.md), not silently inserted into Rikuj's sequence. Retrying the same accepted source operation resolves the same local result. Later whole-system restore/migration must preserve issued IDs and advance/reconstruct counters safely before enabling writes; a copied test fixture never resets a production allocator.

## Financial document exception

There is no third universal business number. Nevertheless, `public_id` is not an unconditional promise that every statutory/external document can use the same series.

Published [CBIC Rule 46 material](https://cbic-gst.gov.in/pdf/amended-01012022-CGST-Rules-2017-Part-A.pdf) and the [GST taxpayer welcome kit](https://tutorial.gst.gov.in/downloads/news/welcome_kit_for_new_taxpyers.pdf) describe tax-invoice numbering constraints, including a 16-character limit and financial-year uniqueness. These are source-versioned references; their indexed text was available, but the PDF bodies could not be fetched during this review. This is not a fresh determination of current applicability, exemption or e-invoice obligations for any hospital/pharmacy/customer.

Design consequence: validate the exact issuing entity, document type, current applicable rules and required external number before enabling a financial workflow. `RVP-BIL-00000001` happens to be 16 characters; a longer issuer code or larger suffix can exceed that, so a generic growing ID cannot be assumed compliant forever. A financial `document_number` series is needed only where the applicable domain/external requirement demands it. Reuse the public ID when valid; otherwise retain both meanings explicitly. Do not impose invoice/fiscal-year numbering on patient or appointment references.

## UI, APIs and access

Show the full public ID as the primary Rikuj reference in relevant UI lists/details and copy controls. Keep the business/site name as current context; it may differ from an old name suggested by the permanent issuer code. Sort suffixes numerically when needed, not lexically after width growth, and do not treat public ID ordering as clinical event/commit chronology.

Routes may carry the full ID, for example `/patients/RVP-PAT-00000001`. Server resolution validates canonical kind/context and applies the same permissions to detail, filters, counts, attachments and writes. Global uniqueness does not grant global search or reveal that another business's patient exists. Never interpolate parsed type codes into SQL identifiers.

Predictability exposes that nearby references may exist and may suggest volume; that is a conscious trade-off for readable sequential IDs. Anonymous patient-report access must not rely on this ID as a secret. If a future flow needs a share/verification link, use a separately scoped, expiring authorisation mechanism—not another public-ID scheme or another universal table column.

## Required acceptance cases before implementation is called complete

| ID | Case | Expected result; currently documentary only |
| --- | --- | --- |
| PID-01 | First two RVP patient registrations | `RVP-PAT-00000001`, then `RVP-PAT-00000002` |
| PID-02 | RVP appointment and another business's patient | Each can use suffix 1; full IDs differ |
| PID-03 | North/South concurrently create RVP patients | Distinct values from the same RVP/PAT allocation domain |
| PID-04 | Independent operator requests reserved code RVP | Reservation rejected; distinct code chosen before issuance |
| PID-05 | Same operation/key retried after success or unknown response | Same committed UUID/public ID/result; no duplicate registration |
| PID-06 | Two simultaneous requests use the same operation key | One intended record/result; altered material input conflicts |
| PID-07 | Insert fails before commit | No visible new reference; rollback/reservation handling follows the selected transaction contract |
| PID-08 | Issued record cancelled/deleted; later new record | Issued number is not recycled; gaps are acceptable |
| PID-09 | Suffix advances beyond 99,999,999 | Grows to `100000000`; no truncation/reset |
| PID-10 | Sequence exceeds JavaScript safe-integer range | Exact integer arithmetic and string formatting; no rounded/duplicate reference |
| PID-11 | Namespace rename/closure or business/site change | Existing IDs unchanged; retired code remains reserved |
| PID-12 | Two sites require combined access; actor has one | Public ID resolves only through the applicable complete/explicit partial-view policy |
| PID-13 | Actor guesses another business's valid ID | Deny without unauthorised existence/content/count disclosure |
| PID-14 | Clinical evidence gets a distinct version record | New version's own ID plus explicit lineage; prior version not overwritten |
| PID-15 | Outside UHID equals another hospital's UHID | Keep each source namespace; neither becomes a Rikuj identity match |
| PID-16 | First namespace/type/counter rows are provisioned | All six columns, real bootstrap actor, no recursive counter generation |
| PID-17 | Existing source/restore replay | Preserve issued references; no counter rewind or duplicate effects |
| PID-18 | An invoice ID outgrows the applicable document-number format | Financial gate prevents issuing an invalid document number; patient reference scheme remains unchanged |
| PID-19 | Sequence reaches its selected integer limit | Explicit controlled exhaustion; never wrap to 1 |
| PID-20 | Multiple locks in a multi-record command | Consistent order, short transaction and bounded retry; no network work under counter locks |

The public-ID behaviour is finalised. Physical constraints, runtime allocator/format registry, concurrent tests and permitted financial document series remain implementation tasks. The subsequent UUID/audit/bootstrap contracts complete P1.4 design; runtime allocator/guards/provisioning remain future implementation work.

[Common columns](common-columns.md) · [UUIDv7 review](uuid-generation-review.md) · [Decision register](../../decisions/README.md) · [Implementation checklist](../../product/implementation-checklist.md)

## Allocator implementation checkpoint — 1 December 2026

`allocateRecordIds` is the shared server primitive. It allocates the command's requested namespace/kind pairs in stable order, using invoker SQL and atomic counter update/initial creation; public text uses the single `platform.format_public_id` function. Namespace and kind are registered facts, not table names interpolated from a caller. The helper returns exact string-valued sequences and generated UUIDv7 keys. The owning command checks idempotency before calling it, inserts the intended rows in the same transaction and exposes identities only after commit.

`platform.identifier_counters.data_space_id` is now nullable **only for the global SYS allocation domain**; a native guard compares it with the allocating namespace. Business counters still require their real business scope. Counter rows themselves remain SYS-issued. The one installed native sequence is the finite technical `SYS-SEQ` counter-row path, NO CYCLE; no generic SYS fallback for clinical/business records exists. Other first-actor/namespace/kind bootstrap numbering and actual commissioning remain deferred with administrator setup.

Registered references are canonical, immutable and bounded by the counter's allocated high-water value. Committed row deletion/truncation and counter rewind are denied. Namespace code/scope freeze after first issuance; retirement blocks new numbers and cannot be reopened. Numbers may grow beyond eight digits and JavaScript safe integers; bigint exhaustion raises a controlled failure instead of wrapping. Namespace row SHARE protection and a first-issue update before SHARE acquisition avoid a lock-upgrade cycle; short per-pair counter locks remain until commit. The counter allocation statement time is retained only if that transaction commits; `last_committed_issue_at` is not a database commit clock.

Proof: [30 local checks](../../architecture/database/platform/common-guards-verification.json). Eight independent connections exercised ordinary allocation and concurrent creation of the first counter for a previously unused family. Two same-key operations produced one committed effect; altered input failed; failed effects could retry. This is bounded correctness proof, not a throughput target, clinical command implementation, complete first administrator bootstrap or positive permissions.
