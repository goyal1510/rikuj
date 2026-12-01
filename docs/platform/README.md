# Shared platform contracts

Status: organised research and proposed design; not implemented software. Use the [active checklist](../product/implementation-checklist.md) for delivery status.

- [RBAC, ABAC, relationships and trusted attributes](access/hybrid-access-model.md)
- [Actor, role, scope, decision and disclosure dictionary](access/dictionary.md)
- [Field-policy profiles](access/field-policy-profiles.md)
- [Approver resolution](access/approver-resolution.md)
- [Exact clinical field overlay](access/clinical-field-overlay.md)
- [Record-gap contracts](access/record-gap-contracts.md)
- [Operational domain gap register](access/domain-gap-register.md)
- [Field/access acceptance checks](access/field-access-review.md)
- [Six common columns](data/common-columns.md)
- [Logical types](data/logical-types.md)
- [Reusable subject/provenance/time/amount fields](data/reusable-field-groups.md)
- [Records, consent, custody and sharing evidence](records/README.md)

## Current implementation baseline

[Selected initial access and bootstrap contract](access/initial-enforcement-contract.md) — selected paper contract; no runtime implementation or actual grants.

## UUID generation reference

[UUIDv7 inspection and recommendation](data/uuid-generation-review.md) — actual reference helper and limits; later selected server generator linked below, not installed or applied.

## Finalised public identifiers

[Readable public-ID contract](data/public-identifiers.md): immutable issuer code, record kind and per-issuer/type sequence, eight-digit minimum width, concurrency/retry/bootstrap semantics, external/financial exceptions and PID-01–20 acceptance cases. Design finalised; no allocator or migrations implemented.

## Selected UUID, audit and initial actor contracts

[Server UUIDv7 generation](data/uuid-generation-contract.md) · [Audit write enforcement](data/audit-write-contract.md) · [Initial actor/administrator bootstrap](access/initial-bootstrap-contract.md). P1.4 design complete; no runtime implementation.

## Physical database mapping

The [P1.5 physical specification](../architecture/database/README.md) now selects schema/table/FK representations for the first slice, including technical identifier metadata, versioned vocabulary, typed references, scoped grants and audit/operation records. It does not implement them or replace the logical domain dictionaries.
