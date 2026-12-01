# Documentation ownership and maintenance

Status: working structure for Rikuj, established 30 November 2026. Content migration is not blanket approval of every imported design.

## One owner for each fact

| Content | Canonical home | What links to it |
| --- | --- | --- |
| External evidence and its limitations | Research source register plus exact domain source trace | Workflow, field or decision that uses the evidence |
| Domain meanings, fields and relationships | Owning domain model/dictionary | Pages, APIs, physical mappings, tests and journeys |
| Cross-domain handoff | Journey | Domain steps and their existing records |
| Application audience, page, action and navigation | Applications | Domain records and platform access contract |
| Shared access/audit/files/identity mechanism | Platform | Domain-specific exceptions and application enforcement points |
| System/package/API boundaries and quality requirements | Architecture | Owning code and verification |
| Significant choice and rationale | Decision record/register | Affected owner and implementation task |
| Setup instructions or component-specific usage | Engineering or README beside owning code | Central engineering index; never a copied second procedure |
| Operational recovery procedure | Operations, once a real service exists | Service owner, tested recovery evidence and monitoring |

Domain folders do not imply microservices, separate applications or a schema per folder. A page is a view over facts, not another data owner. Shared platform code must not acquire clinical or financial rules merely because several pages use them.

## Document shape

New substantial design documents state purpose, owner, scope, status, source/decision links, open choices and review trigger. Update on a relevant source/policy/contract change; a daily review date with no review is meaningless. Existing imported source traces retain their original labels and scope; their common banner distinguishes historical research from the active queue.

Prefer an index and purposeful chapters over one growing catch-all README. Keep related fields in entity/domain dictionaries; do not create a file per field. Create content folders only when they hold useful content. Link across owners instead of copying tables into every app/mobile/API guide.

Tutorials, how-to guides, references and explanations serve different reading needs; use the distinctions from [Diátaxis](https://diataxis.fr/), without creating four duplicate global trees. Architecture coverage follows the useful parts of [arc42](https://docs.arc42.org/home/); software context/runtime views can use [C4](https://c4model.com/diagrams). ERDs and care workflows are separate diagrams.

## Three different statuses

- Evidence: source-observed field, source-described process, proposed common candidate, or unverified/unknown. An official source can still have limited jurisdiction, date or setting applicability.
- Decision: proposed, accepted, rejected, superseded or deferred. Record who authorised an acceptance and why; do not rewrite a superseded decision into apparent timeless agreement.
- Delivery: planned, in progress, implemented or verified, with actual proof. A successful paper example is not an application/database test.

Use stable page/field/decision identifiers where already documented. Do not invent a second field vocabulary during relocation. A future canonical manifest can generate references after its ownership/validation is selected; Markdown prose and runtime definitions must not silently compete.

## Change workflow

1. Locate the canonical owner and the original evidence/decision.
2. Change the definition there; preserve uncertainty and source wording where relevant.
3. Check linked workflows, page/actions, access, API/physical mappings and acceptance cases.
4. Record material design choices in the decision register and implementation evidence in the checklist.
5. Run `python3 scripts/docs/check_docs.py`. Later implementation checks must also verify dictionary/schema/API/type alignment; link checking alone cannot prove semantic correctness.

Do not put credentials or real patient/personnel/financial data in examples. A `private` folder name is not an access-control mechanism.

## Publishing later

Plain Markdown is the maintained source. A documentation portal is presentation, not a new content owner. [Fumadocs](https://www.fumadocs.dev/docs) and [Docusaurus](https://docusaurus.io/docs) remain candidates; do not install both or move to MDX without a concrete need. [Backstage's system model](https://backstage.io/docs/features/software-catalog/system-model/) is useful for ownership/API/dependency vocabulary, not a requirement to deploy a service catalogue now.
