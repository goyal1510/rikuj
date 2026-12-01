# Conditional partner company and public surfaces

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="conditional-partner-company-and-public-surfaces"></a>

### Conditional partner company and public surfaces

Each row has the surface prefix in its key. Partner scope is explicitly accepted business-to-business work, company scope is service operations, and public scope is published non-sensitive content. Paths can repeat across surfaces because deployment/domains remain unselected.

| Page key and label | Proposed path | Placement | User task and candidate actions | Facts, handoff and important limit |
| --- | --- | --- | --- | --- |
| `partner.login` — Partner sign in | `/login` | G | Authenticate and choose permitted business relationship | Not a hospital staff account with global record search |
| `partner.work` — Shared requests | `/requests` | S | View only permitted sent/received work | Referral/accepted work/source references distinct |
| `partner.detail` — Shared request detail | `/requests/{request}/detail` | R | Accept/respond or supply permitted evidence | Report authority/receipt and money not implied by message |
| `partner.documents` — Shared documents | `/documents` | S | Inspect permitted released versions and acknowledgement | Exact recipient/purpose, not shared drive of full charts |
| `partner.finance` — Partner statements | `/statements` | S | Review relevant transactions/settlement evidence | Conditional contracted relationship; no clinical browsing |
| `company.login` — Company operations sign in | `/login` | G | Authenticate company function with explicit customer scope | Support position not a clinical role |
| `company.customers` — Customers and service scope | `/customers` | S | Inspect service agreements/onboarding/configuration work | Customer legal/operator/service boundaries still selected design |
| `company.customer` — Customer service detail | `/customers/{customer}/detail` | R | Review authorised setup, requests and usage scope | No default full patient-record drill-down |
| `company.support` — Support requests | `/support` | S | Triage bounded requests and permitted evidence | Remove unnecessary patient content; controlled assistance not impersonation by default |
| `company.health` — Service health and delivery | `/service-health` | S | Review aggregate failures/usage and named ownership | No credentials or unbounded clinical payload in diagnostics |
| `company.access` — Support access requests | `/access-requests` | S | Review purpose/time/scope and accountable assistance | Approval/termination model open; not routine permanent access |
| `public.home` — Facility home | `/` | S | Read published facility/service/contact information | Existing website may remain owner |
| `public.services` — Public services | `/services` | S | Read published scope and request/enquiry entry | Directory profile not guarantee of availability or entitlement |
| `public.locations` — Public locations and contacts | `/locations` | S | Find intended location and contact route | No private patient or staff data |
| `public.enquiry` — Enquiry or booking request | `/enquiries/new` | R | Send minimal enquiry through agreed route | Privacy/abuse controls and communication policy unresolved; no confirmed appointment |
