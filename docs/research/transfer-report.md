# Documentation transfer and validation

Date: 30 November 2026. Owner: Codex. Scope: Rikuj documentation and implementation preparation only.

## What changed

- Replaced the one-line repository README with current entry points and actual delivery status.
- Organised 211 research documents into domain, application, platform, architecture, journey and research owners. The old root navigation README was replaced by Rikuj's new entry paths rather than imported as another competing index.
- Relocated 2,257 content sections into 282 imported destination documents. Additional documents are purposeful indexes, the active checklist, decision register, documentation rules and a worked trace. Increased file count comes mainly from separating dictionaries/page/access contracts from oversized catch-all pages; it is not more research, more entities or more approved implementation scope.
- Preserved the original heading anchor references with explicit anchors and rewrote local links when sections moved. Explicit record-definition anchors travel with their definitions, not the preceding paragraph.
- Normalised temporary project labels in the imported prose. Original healthcare field terminology, observation dates, factual reference-project inspection and source applicability remain distinguishable. No external project's code, dependencies, secrets or migration history was imported.
- Separated historical logs/methods from the active execution queue. The [implementation checklist](../product/implementation-checklist.md) owns current work; no earlier autonomous research instruction is active.

## Content dispositions

| Content | Treatment | Current authority |
| --- | --- | --- |
| Published sources and precise form/process traces | Retain with source dates, settings and limitations | Evidence of that source's scope, not universal current practice |
| Common workflows and fictional stress cases | Relocate to domain/journey owners | Reviewable research synthesis; not witnessed production work |
| Conceptual models and clinical/foundation dictionaries | Extract to canonical logical-design owners | Proposed definitions, not approved physical tables |
| Page/action/access/reporting comparisons | Extract to applications and platform owners | Candidate contracts; application and policy implementation pending |
| Earlier method, tracker and navigation audit | Retain as historical context | No current commands or implementation acceptance |
| Current direction, architecture proposal and checklist | New Rikuj entry paths | Separate confirmed requirements from open decisions |

The [machine-readable transfer inventory](transfer-manifest.json) records each source file hash, source section hash, destination and disposition. It contains source-relative paths and the inspected commit, not credentials or machine-specific source paths. The source checkout was read-only throughout; the optional hash check verifies those original inputs have not changed since inventory.

## Verified structure and dictionary preservation

- All 68 clinical logical definitions and 437 record-specific field rows remain present, grouped by meaning rather than one file per field.
- All 54 additional foundation definitions and 417 record-specific field rows remain present in their three owning dictionaries.
- All 122 definitions explicitly inherit Common. The six column names remain `id`, `created_at`, `created_by`, `updated_at`, `updated_by`, `public_id`.
- Public-ID allocation, UUID generation, scopes, physical mapping, constraints, actual permissions and runtime access have not been declared implemented.
- Each imported section's manifest destination exists. Local document links and heading anchors are checked by the repository validator. The captured result is in [validation.json](validation.json).

## Reproduce the checks

From Rikuj's root:

```sh
python3 scripts/docs/check_docs.py
```

For the optional original-input hash check, pass the original input checkout as `--source-root` locally. The saved result includes the number of hashes checked but does not store the external path. Future source research may legitimately change that checkout; a later hash mismatch means the baseline differs, not that Rikuj must overwrite local changes.

The [transfer-time coverage check](transfer-coverage.json) reconstructed each original document from its ordered source sections and checked the imported section content at its destination. It verifies relocation coverage, not that every source claim is substantively correct. Definitions retain their earlier reviewed/proposed status; this transfer is not a fresh legal, clinical or all-source semantic audit.

## Limits and next action

No dependency installation, app scaffold, database creation, migration, Supabase connection, browser app test, live transaction, Git commit/push or hosting action was performed. Mermaid sources were preserved; this increment does not claim rendering validation. Local links are checked, not all external URLs. Source and logical counts are not a product completion percentage.

At this transfer checkpoint, phase 0 was the completed increment and P1.1 was next. Later progress is maintained only in the [active checklist](../product/implementation-checklist.md), including the subsequent application, organisation and access contracts. There is no need for a new general research loop or staff interviews before this bounded preparation step.
