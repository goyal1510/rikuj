# Reference boundaries

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="external-reference-contracts"></a>

### External reference contracts

These are existing/future foundation interfaces, not untyped IDs or newly created IAM tables. They are explicit dependencies outside this clinical ERD. If persisted as entity records later, Jayant's six shared columns apply there too. Complete foundation schemas and authorisation remain separate work.

| Target used in this dictionary | Minimum contract to resolve before physical design | What it does not imply |
| --- | --- | --- |
| `actor.id` | UUID of the actual human/service/automation write actor; actor kind and connection to known person/account where applicable; deliberate bootstrap strategy | No fake clinician/user, automatic local clinical authority or cross-business access |
| `facility.id` | UUID of the existing establishment/issuing context and its recorded scope | Brand, party, site and facility are not interchangeable; no tenant model chosen |
| `site.id` | UUID of an actual relevant physical/site context with its facility-use relationship | Anatomical side/tooth is not a site ID; no fixed floor hierarchy |
| `party.id` | UUID of an actual individual/body party with capacity/context where relevant | Patient, payer, original collector, creditor and payee need not be the same |
| `storage_object.id` | Managed file identity with object locator, MIME type, size/hash where available and source custody; signed access is generated separately | A stored access token/temporary URL is not the document identity; file receipt is not clinical review |

## Subsequent P1.5 concrete targets

The [physical specification](database/README.md) maps actor → `iam.actors`, facility → `organisation.facilities`, site → `organisation.sites`, party → `organisation.parties`, and local patient → `patient.patient_records`. All have concrete UUID FK targets. Managed storage remains an external lifecycle boundary: the first evidence table constrains `storage_object_id` null until P1.7 validates an actual managed-file contract; it is not a placeholder unchecked FK.
