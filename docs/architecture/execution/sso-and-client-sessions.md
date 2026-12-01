# Cross-application sign-in and client sessions

Status: selected architectural direction and provider feasibility research, 30 November 2026; DEC-023. Owner: Codex for identity/session boundaries and proof; Jayant for material product policy. No running SSO, client registration, dependency installation, database change or hosted configuration.

Purpose: sign in once, then open another permitted Rikuj application without entering credentials again when the central session is still valid. Each application independently checks access. This extends [initial application ownership](../../applications/initial-application-boundaries.md), not the number of apps to scaffold immediately.

## What the personal reference actually does

Read-only source review of the personal `jayantgoyal` checkout at HEAD `274d72be12134b407109838a7c1b4a6bee8031a3`; existing local changes preserved. No environment files, real sessions, server, database or browser tested. Paths below are reference-repository-relative, not Rikuj files.

| Observed owner | Source behaviour | Limit of this evidence |
| --- | --- | --- |
| `apps/auth/web`; `docs/shared-systems/authentication/README.md` | Central Auth owns interactive sign-in/recovery/MFA; sibling entry points redirect to it | Source topology, not witnessed deployed behaviour |
| `packages/web/auth/src/cookies.ts`; `browser.ts`; `server.ts` | Production shared session cookie uses the parent domain; localhost has separate development handling; compatibility promotes validated legacy sessions | Browser client exists; cookie options do not explicitly establish Rikuj's proposed HTTP-only server-only model |
| `packages/web/auth/src/redirects.ts`; `entry.ts`; `apps/auth/web/src/lib/auth/returns.ts` | Normalised relative returns and allowlisted absolute origins; auth response cookies/cache headers carried through redirects | Useful patterns; canonical origins and trusted proxy configuration must be Rikuj-owned |
| `apps/studio/web/src/proxy.ts`; `apps/admin/web/src/proxy.ts` | Session verification followed by product/capability/MFA checks | Shared login does not grant membership in every app |
| `packages/web/auth/src/logout.ts`; `apps/auth/web/src/app/actions/logout.ts` | Central sign-out chooses provider local/global scope | Shared-session local logout is not proof of independent per-app logout |

The transferable ideas are central login ownership, reusable adapters, explicit returns and independent app permissions. Do not copy cookie names, domain lists, compatibility machinery or product membership rules. Reference tests were not run and this is not a security audit.

## Options and selected direction

| Option | Strength | Trade-off and Rikuj treatment |
| --- | --- | --- |
| Parent-domain session cookie, as in the reference | Simple sibling-web sign-in on one controlled parent domain | Broader cookie trust; does not cover unrelated domains/native clients. Not selected as the default across staff, patient, partner and company audiences |
| Central identity session plus separate app sessions using standard OAuth/OIDC handoff | Shared login experience with app-local session ownership and separate audience checks; can support different domains | More protocol, registration, logout and refresh work; selected target direction, subject to provider and local proof |
| Separate accounts/sign-in implementation per app | Initially isolated implementation | Repeated credentials and identity reconciliation; rejected as the planned suite experience |

A cookie with a parent `Domain` is sent to matching subdomains; a server-side list of trusted hosts does not restrict that browser behaviour to selected siblings. A host-only cookie avoids that deliberate parent-domain sharing. These cookie mechanics support the trust comparison, not a claim that a host-only deployment alone prevents every same-site attack. [MDN Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie).

Use a standards-based provider; do not implement an OAuth authorization server ourselves. Supabase's documented OAuth server flow is a candidate: a registered client initiates authorization with PKCE, central authorization UI handles the user/approval interaction, and the client exchanges the returned code. This is distinct from `signInWithOAuth()`, which signs a user into Supabase through another identity provider. Actual project availability, plan constraints, client claims, consent, session verification and logout behaviour remain unverified. No Free-tier entitlement is inferred. [Supabase OAuth flows](https://supabase.com/docs/guides/auth/oauth-server/oauth-flows).

This requirement is suite SSO. Hospital-owned Microsoft/Google/SAML identity federation is a separate optional future requirement; it is not necessary just to move between Rikuj apps.

## One ordinary browser journey

1. Meera opens the staff application and signs in through the identity entry. The provider identity binds to her real application actor; staff access is evaluated under current assignments.
2. Later she opens another Rikuj application. It has no local session yet and starts a registered authorization request. The browser briefly visits the central identity origin.
3. If that central session remains valid and the required interaction/assurance is satisfied, credentials need not be entered again. Any necessary consent, MFA, recovery or reauthentication remains visible rather than silently bypassed.
4. The exact registered app callback receives a short-lived authorization code. Its server verifies the pending transaction and exchanges the code using PKCE. It establishes its own host-only secure HTTP-only session cookie; provider tokens remain server-side.
5. That app checks its own permitted audience, actor binding, current business/site/representation and requested action. If Meera lacks permission, she sees access denied rather than hospital data. Being staff does not automatically let her view a patient account as its subject or become company support.

Same browser profile and an available central session are assumptions, not guarantees for incognito, a different device or another browser. No invisible iframe or third-party-cookie dependency is required for the selected top-level redirect flow. Access/refresh/ID tokens never go in a return URL; only protocol code/state are permitted there and must be scrubbed from logs and browser navigation after handling. Return destinations contain no patient particulars.

## Protocol and session contracts to finish before activation

| Concern | Required boundary and proof |
| --- | --- |
| Registered client | Exact client identity, permitted callback/logout URLs, scopes and audience; no wildcard previews or caller-supplied arbitrary return origin. Separate environment registrations where required |
| Pending authorization | Unpredictable state, PKCE S256 and OIDC nonce where applicable; bind to initiating browser/client/redirect and short expiry; consume once; reject mismatch, replay and unrequested callbacks |
| Token validation | Verify issuer/signature/expiry, actual recipient/client/scope and required assurance under the chosen provider contract. Do not assume the Supabase `aud` claim differentiates apps or trust an `X-App-Id` header |
| App session | App-local opaque browser handle; server-side protected token custody and expiry/revocation association. Final backing store, encryption/key lifecycle and rotation are still a design gate, not existing infrastructure |
| Refresh | Serialize refresh per provider session/grant, including multiple requests/instances; retry cannot invalidate another successful rotation. Never copy a refresh credential between sibling apps |
| Current authority | Keep the existing current actor/session validity port plus RBAC/ABAC/relationship checks on every protected path. Token validity is not a current clinic grant; support and patient representation stay explicit |
| Cookies and mutations | Host-only Secure/HTTP-only cookies; appropriate SameSite callback behaviour proven for the selected response mode; exact Origin and session-bound CSRF for business mutations; auth responses private/no-store |
| Return/proxy handling | Static exact origins and canonical relative destinations; reject credentials, protocol-relative/encoded escapes and untrusted forwarded headers. No return URL grants access |
| Failure and recovery | Denied authorization, cancelled MFA, expired code/session and provider outage produce safe retry without partial actor creation or silent authority escalation |

These are proposed contracts and acceptance requirements, not a claim that installing an SDK supplies them. Shared identity is the provider's stable issuer/subject association. App session, provider grant, actor, person, employment and healthcare record are different facts.

## Logout meanings

| User intention | Target semantics | What must be established |
| --- | --- | --- |
| Sign out of this app | Invalidate that app session and credentials it exclusively owns; preserve other app sessions when supported | Actual provider grant/session separation; clearing a browser cookie alone is insufficient |
| Sign out of Rikuj in this browser | End the central browser sign-in and associated app sessions for that browser | A supported correlated revocation/notification strategy; otherwise do not advertise immediate suite-wide logout |
| Sign out of all devices | Revoke the user's intended sessions across devices and clients | Provider capability plus application session checks; not merely clearing the current browser's cookies |
| Remove staff access | Deny that staff scope through current authority even if identity sign-in remains valid | Existing actor/grant revocation fences; does not erase an unrelated authorised patient capacity |

An app session can outlive the central browser cookie unless it is explicitly revoked or rechecked. Conversely, clearing only an app cookie can cause immediate automatic sign-in again on next entry. Expiring signed JWTs and distributed provider operations do not establish instantaneous global revocation. Final session correlation and observable failure semantics are activation gates; provider `local`/`global` labels must not be relabelled as these UX meanings without proof.

## Mobile and reusable APIs

Native apps should use the external system browser and authorization-code PKCE, not an embedded password webview or a bundled client secret. Browser session reuse can reduce repeated login, subject to platform/browser behaviour. Native credentials belong in platform secure storage; tokens must not be passed from the web app to a native app by query string. [RFC 8252](https://www.rfc-editor.org/rfc/rfc8252.html).

A native client calls the same versioned, audience-appropriate domain API with its supported bearer transport; it does not need a duplicate mobile business API. The API must validate the real client/audience/session and current authority. A patient native app cannot call a staff-only operation just because both authenticate with the same provider. Mobile callback ownership, secure-store lifecycle, bearer renewal/revocation and any offline behaviour remain an explicit client contract before mobile activation. No mobile library/framework is selected here.

## Repository and persistence impact

Keep `apps/care/web` as the first real client, with initial sign-in inside it. Keep framework-neutral identity/session ports separate from the Supabase adapter; apps must not import another app's auth implementation. When a second real client needs SSO, centralize the interactive entry in a real identity surface (candidate `apps/identity/web`) and let clients use registered protocol adapters. This path is proposed, not a new scaffold or a reason to create speculative app packages now.

Moving from initial staff-origin login to a central origin requires an explicit cutover: a staff cookie does not automatically establish a central-origin session. Allow a one-time fresh sign-in or a separately proven migration; do not quietly broaden the cookie domain as a fallback. If multiple clients become the first implementation scope, establish the central entry before their login work instead.

The 438-table specification does **not** prove a complete multi-client session store. Before SSO runtime work, resolve these owners and update the physical specification where application persistence is needed:

- Provider-managed client registrations and exact application/configured origin metadata; an application membership is not an OAuth client registration.
- Short-lived, single-use authorization transaction state/nonce/verifier storage and cleanup.
- App-local session handles, protected credential custody, refresh coordination, revocation/correlation and device/browser semantics.
- Audit events for entry, denial, session termination and configuration change without codes/tokens/clinical particulars.

Prefer supported provider-owned records for provider facts; do not duplicate managed Auth tables. Any new application-owned entity/association inherits the six common columns and the existing actor/audit contracts. Transient protocol storage needs an explicit lifecycle/security decision, not automatically a new durable business entity. No extra tables, schemas, dependencies or physical types are selected by this research increment.

## Local acceptance gate

All rows are **planned, not executed**. Owner: Codex during the relevant local auth implementation, before enabling multiple clients. Use fictional users, isolated local services and registered exact local callback origins.

| ID | Required demonstration |
| --- | --- |
| SSO-01 | Sign in to app A; open permitted app B through a central redirect without repeated credentials while the central session is valid |
| SSO-02 | Same identity denied app B or a clinic outside its current scope; no counts/files/details leak |
| SSO-03 | Staff, patient/helper, partner and company contexts do not inherit one another's permissions |
| SSO-04 | Reject wrong client/redirect/state/verifier/nonce, expired code, callback replay and malicious returns |
| SSO-05 | App-only, browser-suite and all-device logout meet their advertised scope; provider outage and unobservable revocation fail safely |
| SSO-06 | Concurrent refresh, multi-tab/instance use and failed callback retry preserve correct sessions without credential duplication |
| SSO-07 | Preview/localhost cookies, registered ports, proxy headers and callback modes do not widen production trust; tokens absent from logs/cache/URLs |
| SSO-08 | Grant removal/current session invalidity denies API, files and exports independently of cached UI/token claims |
| SSO-09 | Native external-browser handoff and callback ownership work under the eventual platform contract; no web cookie copying or separate mobile business logic |
| SSO-10 | Initial-login-to-central-origin cutover is explicit; existing sessions cannot silently gain a new audience |

## What is resolved and what remains

Resolved as design: central suite login experience, separate app sessions, independent access, standards-based handoff, reference reuse limits and no duplicate mobile business API. Pending: concrete provider feasibility/plan/config, exact domains/client registrations, session-store and logout correlation contracts, physical refinements if needed, client adapter selection and executed proof. Review when a second client is authorised, identity provider capabilities change, or login/session scope changes. Nothing here authorises hosting or a remote Auth operation.

[API contract](api-contract.md) · [Application boundaries](../../applications/initial-application-boundaries.md) · [Access enforcement](../../platform/access/initial-enforcement-contract.md) · [Checklist](../../product/implementation-checklist.md)

## Initial single-client protocol refinement

The [manual contract](manual-flow-contract.md) specifies initial password/recovery/TOTP/context transports and server-managed host-only sessions. This resolves documentary input/result ownership; it does not prove provider configuration, live session verification or cross-application SSO.
