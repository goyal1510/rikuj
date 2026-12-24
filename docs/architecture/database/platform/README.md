# Whole-platform physical database specification — v1

Status: specification selected 30 November 2026; actual local structural delivery and Drizzle cutover verified 1 December. Business/common guard and hosted readiness remain pending. **No migrations, SQL, database connection, seed, user, app or hosting.** This is now the current platform-wide physical design. The original 75-table specification is preserved as a historical input, not a competing current design.

**Scope:** 438 selected table definitions across 28 private schemas; all 122 existing logical definitions and 285 initial candidate records mapped, plus 17 concrete refinements. These counts describe this version, not a permanent final hospital table count, clinical completeness certification or runtime completion percentage.

## Read in order

1. [Shared architecture decisions G40–G50](shared-contracts.md): selected reference/approval/scope/version/finance/operations/code/file/volume/workflow/reporting contracts.
2. [Domain chapters](#domain-chapters): exact fields/types/R-C-O, concrete relationships, named constraints/transaction guards, ordered indexes and served query.
3. [Build/dependency order](build-order.md): table/constraint graph creation differs from feature activation and actual data insertion.
4. [Acceptance cases](acceptance.md), [static proof](validation.json) and [damaged metadata rejections](checker-negative-cases.json).
5. [Structured physical contract](specification.json). This owns the selected representation; canonical dictionaries own business meaning and source limits. Renderer/checker do not produce migrations.

## Domain chapters

| Chapter | Selected tables | Workstreams |
| --- | --- | --- |
| [Foundation](domains/01-foundation.md) | 72 | C01, C02, C03, C04 |
| [Patient Access](domains/02-patient-access.md) | 37 | C05, C06, C07, C08 |
| [Clinical](domains/03-clinical.md) | 59 | C09, C10, C11, C12 |
| [Hospital](domains/04-hospital.md) | 37 | C13, C14, C15, C16, C17, C18 |
| [Diagnostics](domains/05-diagnostics.md) | 33 | C19, C20, C21, C22 |
| [Supply](domains/06-supply.md) | 23 | C23, C24, C25, C26 |
| [Finance](domains/07-finance.md) | 46 | C27, C28, C29, C30, C31 |
| [Funding](domains/08-funding.md) | 34 | C32, C33, C34, C35, C36 |
| [Connected Support](domains/09-connected-support.md) | 32 | C37, C38, C39, C40, C41 |
| [Platform](domains/10-platform.md) | 65 | C42, C43, C44, C45, C46, C47, C48, C49, C50 |

## Selected schema ownership

| Private schema | Tables |
| --- | --- |
| `analytics` | 6 |
| `applications` | 9 |
| `automation` | 9 |
| `blood` | 8 |
| `catalogue` | 3 |
| `clinical` | 61 |
| `commercial` | 8 |
| `communication` | 3 |
| `community` | 4 |
| `coordination` | 19 |
| `diagnostics` | 21 |
| `finance` | 46 |
| `funding` | 34 |
| `hospital` | 30 |
| `iam` | 25 |
| `identity` | 8 |
| `integration` | 8 |
| `organisation` | 26 |
| `patient` | 8 |
| `pharmacy` | 3 |
| `platform` | 7 |
| `records` | 18 |
| `reference` | 7 |
| `scheduling` | 15 |
| `supply` | 26 |
| `support` | 12 |
| `workflow` | 4 |
| `workforce` | 10 |

A schema is a stable domain namespace, not a new app, customer or department. All browser table/Data API access remains unexposed; runtime roles and row/field/action enforcement require later execution proof. Managed `auth` and `storage` are not rewritten. Shared catalogue defaults remain separate from business-scoped product/licence/presentation facts.

## What changed from the first slice

- Small reference root plus domain-owned typed record, static owner registry and deferred reverse-existence/scope guards replace the growing 61-target union. No unchecked type/UUID lookup or per-record bridge table.
- Domain effects/attestation/disclosure material are separate. New disclosure proposal versions/items remove the circular need for an approval before a proposed selection can exist.
- Real work queues/memberships and independent assignments; business/page defaults and option presentation versions are separate from user preferences and authority.
- All remaining clinical/financial logical records now have physical mappings; hospital/diagnostics/supply/funding/operations/analytics/automation have named fields/endpoints/guards/indexes.
- Additional specialty material/course/session events, source census versus capacity, independent unit-price currency and eligibility scope/verifier links prevent lost or fabricated facts.
- Original baseline current-patient-to-own-revision FK, source rules, uniqueness and bootstrap contracts are retained; managed evidence now references checked application file descriptors, with actual upload execution still gated.

## Required columns and representation rules

Every entity/association expands `id`, `created_at`, `created_by`, `updated_at`, `updated_by`, `public_id`. Internal UUIDv7 and issuer/kind/expandable public numbering retain the [selected contract](../../../platform/data/common-columns.md). No second universal business ID is introduced. Technical helper columns include namespace/sequence/row revision and required business scope. Common source/event/subject/amount groups are applied for their actual meaning; source uncertainty remains representable.

R means NOT NULL; C means nullable with a named conditional/activation guard; O means optional. Known money/quantity/unit/time, outside history and actual local operations have different milestone conditions. Versions/decisions/evidence can be physically present while a module/action remains disabled. Do not infer clinical performance, money, approval or access from a row existing.

## Completion boundary

The platform v1 structural specification and G40–G50 technical choices are documented. Implementation correctness, provider/tool versions, query plans, concurrency, actual role grants/RLS, clinical safety content, locally applicable regulatory/payer/retention rules and dataset entitlement are **not tested or certified**. Actual values remain configured/evidenced before enabling the affected action. This is not an exhaustive specialist clinical template for every possible hospital.

P1.6–P1.9 are now documented in the [whole-platform execution contracts](../../execution/README.md) and [toolchain contract](../../toolchain/README.md). File byte-progress/policy/reconciliation clarifications are recorded in the [narrow physical addendum](../../execution/persistence-addendum.json); the 438-table count is unchanged. Actual local implementation/proof remains the next delivery stage under the active checklist. Hosting remains the final phase. No migration/apply/real external action is authorised by this specification.

## Maintenance and proof

Edit the structured contract and canonical meaning owner deliberately, render with `python3 scripts/docs/render_platform_spec.py`, and run `python3 scripts/docs/check_platform_spec.py --self-test`, the original baseline/coverage validators and docs checker. Preserve the original source/observation distinctions; adding a physical field does not make a candidate observation a verified clinical/legal rule.

## Actual local structural delivery

[Drizzle ownership decision](../../../decisions/025-drizzle-migration-ownership.md) and [native local proof](local-structure-verification.json) now document the implemented 438-table structural baseline. This specification remains the approved model; the common ID/audit layer now has [bounded local behaviour proof](common-guards-verification.json) and hosted native-mechanism parity; real bootstrap, remaining domain guards and positive policies are not complete. The later explicitly authorised [hosted structural verification](hosted-structure-verification.json) now passes against the same Drizzle history, with application writes disabled.

## Proposed Server-View Delta — 17 December 2026

[Physical gap review](server-view-gap-review.md) maps existing configuration/reference/preferences/metric owners to DEC-026, proposes exact supporting fields/owners and dependency/index/access checks. This review has not been merged into specification.json, generated chapters or Drizzle. The438-table/28-schema baseline count remains unchanged. No migrations or hosted queries were performed. [Behaviour contract](../../execution/server-view-contract.md).
