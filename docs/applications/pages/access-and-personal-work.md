# Access and personal work

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="access-and-personal-work"></a>

### Access and personal work

Staff surface, all enabled businesses. Actors maintain their own preferences; identity/access owner maintains session/account facts. Assigned work references domain records rather than replacing them.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `access.login` — Sign in | `/login` | G | Authenticate; return to an authorised destination | Identity/session; no patient list before scope resolved |
| `access.context` — Choose working context | `/context` | G | Select permitted business/site/purpose | Allowed scopes; remembered selection is not a grant |
| `start.day` — My day | `/my-day` | S | Open appointments, assigned work and relevant unresolved actions | Scope-specific links to domain pages, not a universal clinical status |
| `start.work` — My work | `/my-work` | S | Filter own accepted/assigned work; open owning record | Responsibility plus source record; completion follows domain action |
| `start.team` — Team work | `/team-work` | S | Review unowned/pending work and proposed allocation | Work ownership only; no work-round or QA model introduced |
| `personal.inbox` — Notifications | `/notifications` | U | Read notifications and open authorised source | Delivery/read is not clinical receipt/review |
| `personal.preferences` — My preferences | `/preferences` | U | Change language/display/list preferences | User preference scoped by page/context where appropriate |
| `personal.help` — Help and support | `/help` | U | Find guidance or raise support request with minimal disclosure | Support request is not unrestricted chart access |
