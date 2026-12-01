# Toolchain and compatibility contract

Status: selected P1.9 documentation pins, 30 November 2026. **No package manifest, lockfile, install, binary execution, app scaffold or migration.** [Execution contracts](../execution/README.md) · [Exact evidence/pins](pins.json) · [Repository dependency plan](repository-and-tasks.md).

## Selection and evidence

Select Node **26.13.1 LTS (Lithium)**, pnpm **12.23.0** and one Turborepo task graph. [Official Node release metadata](https://nodejs.org/dist/index.json) and version-specific npm registry metadata were fetched read-only. Exact versions, engines, peers, optional peers, source URL, publication time and registry integrity are captured in JSON. No package tarball/script was executed.

Do not install every latest major or copy a reference lockfile/override list. TypeScript 5.9, ESLint 9, TanStack Table 8 and postgres.js 3 are deliberate compatible-cohort choices; observed latest TS7/ESLint10/Table9/driver4 were not blindly selected. Official Drizzle pages may show release-candidate examples; the selected ORM/Kit cohort is stable. Metadata checks do not certify compilation, security, licensing of every transitive dependency or provider compatibility.

## Exact selected pins

| Package | Version | Role / adoption | Evidence |
| --- | --- | --- | --- |
| `next` | `16.4.6` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/next/16.4.6) |
| `react` | `19.3.1` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/react/19.3.1) |
| `react-dom` | `19.3.1` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/react-dom/19.3.1) |
| `@supabase/supabase-js` | `2.119.2` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@supabase/supabase-js/2.119.2) |
| `@supabase/ssr` | `0.12.7` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@supabase/ssr/0.12.7) |
| `uuid` | `14.0.3` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/uuid/14.0.3) |
| `server-only` | `0.0.1` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/server-only/0.0.1) |
| `zod` | `4.6.7` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/zod/4.6.7) |
| `date-fns` | `4.4.0` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/date-fns/4.4.0) |
| `@date-fns/tz` | `1.5.0` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@date-fns/tz/1.5.0) |
| `decimal.js` | `10.6.0` | runtime; only install with a real consumer | [Version metadata](https://registry.npmjs.org/decimal.js/10.6.0) |
| `drizzle-orm` | `0.45.4` | persistence; only install with a real consumer | [Version metadata](https://registry.npmjs.org/drizzle-orm/0.45.4) |
| `postgres` | `3.4.10` | persistence; only install with a real consumer | [Version metadata](https://registry.npmjs.org/postgres/3.4.10) |
| `radix-ui` | `1.8.1` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/radix-ui/1.8.1) |
| `class-variance-authority` | `0.7.1` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/class-variance-authority/0.7.1) |
| `clsx` | `2.1.1` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/clsx/2.1.1) |
| `tailwind-merge` | `3.7.1` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/tailwind-merge/3.7.1) |
| `lucide-react` | `1.84.0` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/lucide-react/1.84.0) |
| `@tanstack/react-table` | `8.21.3` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@tanstack/react-table/8.21.3) |
| `react-hook-form` | `7.92.0` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/react-hook-form/7.92.0) |
| `@hookform/resolvers` | `7.0.10` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@hookform/resolvers/7.0.10) |
| `react-day-picker` | `9.14.0` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/react-day-picker/9.14.0) |
| `recharts` | `3.11.3` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/recharts/3.11.3) |
| `react-is` | `19.3.1` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/react-is/19.3.1) |
| `sonner` | `2.0.8` | ui; only install with a real consumer | [Version metadata](https://registry.npmjs.org/sonner/2.0.8) |
| `@aws-sdk/client-s3` | `3.1181.0` | provider_when_consumed; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@aws-sdk/client-s3/3.1181.0) |
| `pdf-lib` | `1.17.1` | provider_when_consumed; only install with a real consumer | [Version metadata](https://registry.npmjs.org/pdf-lib/1.17.1) |
| `@pdf-lib/fontkit` | `1.1.1` | provider_when_consumed; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@pdf-lib/fontkit/1.1.1) |
| `pnpm` | `12.23.0` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/pnpm/12.23.0) |
| `turbo` | `2.11.13` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/turbo/2.11.13) |
| `typescript` | `5.9.3` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/typescript/5.9.3) |
| `eslint` | `9.39.5` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/eslint/9.39.5) |
| `eslint-config-next` | `16.4.6` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/eslint-config-next/16.4.6) |
| `tailwindcss` | `4.3.5` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/tailwindcss/4.3.5) |
| `@tailwindcss/postcss` | `4.3.5` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@tailwindcss/postcss/4.3.5) |
| `postcss` | `8.5.34` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/postcss/8.5.34) |
| `shadcn` | `4.23.1` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/shadcn/4.23.1) |
| `drizzle-kit` | `0.31.11` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/drizzle-kit/0.31.11) |
| `supabase` | `3.4.0` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/supabase/3.4.0) |
| `vitest` | `5.1.2` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/vitest/5.1.2) |
| `vite` | `8.4.0` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/vite/8.4.0) |
| `@vitejs/plugin-react` | `6.3.0` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@vitejs/plugin-react/6.3.0) |
| `@vitest/coverage-v8` | `5.1.2` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@vitest/coverage-v8/5.1.2) |
| `@playwright/test` | `1.65.1` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@playwright/test/1.65.1) |
| `@testing-library/react` | `16.3.3` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@testing-library/react/16.3.3) |
| `@testing-library/dom` | `10.4.2` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@testing-library/dom/10.4.2) |
| `@testing-library/user-event` | `14.6.13` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@testing-library/user-event/14.6.13) |
| `@testing-library/jest-dom` | `8.0.0` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@testing-library/jest-dom/8.0.0) |
| `jsdom` | `31.0.1` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/jsdom/31.0.1) |
| `@types/node` | `26.6.11` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@types/node/26.6.11) |
| `@types/react` | `19.3.3` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@types/react/19.3.3) |
| `@types/react-dom` | `19.3.0` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/@types/react-dom/19.3.0) |
| `prettier` | `3.10.1` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/prettier/3.10.1) |
| `knip` | `6.49.0` | development; only install with a real consumer | [Version metadata](https://registry.npmjs.org/knip/6.49.0) |

## Compatibility decisions

| Area | Selection | Metadata/official evidence and practical limit |
| --- | --- | --- |
| Node engine cohort | 26.13.1 | Supabase JS >=22; Next >=20.9; Vitest ^22.12 || ^24 || >=26; jsdom >=26; ESLint9 >=18.18. Metadata ranges accept the selected LTS; actual install remains pending. |
| React pair | 19.3.1 / 19.3.1 | react-dom peer ^19.3.1; @types/react 19.3.3 and @types/react-dom 19.3.0. Matching runtime major and peer ranges; no duplicate React allowed. |
| TypeScript and lint | 5.9.3 / ESLint9.39.5 | typescript-eslint8.74 accepts >=4.8.4 <6.1; Next lint plugins accept ESLint9. Latest TS7/ESLint10 intentionally not selected; peer-compatible stable cohorts selected. |
| TanStack/Radix recipe | Table8.21.3 / radix-ui1.8.1 | Official v8 manual-pagination and shadcn Radix recipe; peers accept React19. Default shadcn Base UI redirect is not the selected Radix source. Registry source hashes captured when adding components. |
| Forms | RHF7.92.0 / resolvers7.0.10 / Zod4.6.7 | Resolvers requires RHF ^7.55 and supports Zod4. Strict server validation remains mandatory; no raw Drizzle-to-form mass assignment. |
| Auth | supabase-js2.119.2 / ssr0.12.7 | SSR peer ^2.114.0 accepts JS2.119.2. Server-managed cookie adapter isolated; beta/unstable API upgrade reviewed. |
| Drizzle/Postgres driver | ORM0.45.4 / Kit0.31.11 / postgres3.4.10 | ORM postgres peer >=3; stable majors deliberately used rather than rc/latest driver4. No claim Kit snapshots and a live engine were tested. Single SQL migration history selected separately. |
| Vite/Vitest | Vite8.4.0 / Vitest5.1.2 / React plugin6.3.0 | Vitest permits Vite8; plugin6 requires Vite8; coverage-v8 exactly5.1.2. Optional compiler/transform/browser peers not needed unless that feature is enabled. |
| DOM tests | Testing Library16.3.3 / DOM10.4.2 / jest-dom8.0.0 / jsdom31.0.1 | React19, DOM10, Vitest5, Node26 ranges align. Native DOM/browser behaviour and Next RSC require real integration/browser tests. |
| Charts | Recharts3.11.3 / react-is19.3.1 | Recharts requires matching React/ReactDOM/react-is supported major. No homemade chart engine; licensed chart data and current scope still apply. |

## Selected library responsibilities

- Next App Router and React own the first responsive staff web. Login stays inside that client. Node runtime is selected for protected domain routes; no Edge-only Drizzle/driver/scanner code.
- shadcn **Radix** components, Tailwind and shared tokens supply controls/sidebar/sheet/cards/dialogs; TanStack Table v8 supplies headless table state with server paging/filter/sort/group contracts. Recharts supplies later scoped charts. No browser-native select replacement for a required shadcn control or bespoke parallel component kit.
- shadcn CLI is a pinned development tool, not a runtime UI library version. Generated component/registry source and licence/provenance hash are reviewed and committed only when added. CLI pin does not freeze a mutable upstream registry. Do not accidentally use Base UI instructions after a default docs redirect while selecting Radix.
- React Hook Form plus Zod4 resolvers handle controlled client forms; exact server DTO schemas remain authoritative. Zod schemas are public input/projection definitions, not an unrestricted generated ORM write schema.
- UUID `v7()` remains the trusted internal generator. date-fns/tz plus Intl implement the explicit date/zone contract; decimal.js only where exact application arithmetic is needed. No floating-point money or guessed DOB/time conversions.
- Supabase SSR/JS handle verified provider sessions through the server adapter. Drizzle with postgres.js serves restricted transactional SQL. S3 SDK is broker-only; pdf-lib/fontkit are for generating our own known PDF renditions, **not** an antivirus, universal PDF sanitizer or clinical parser. Actual font rights, Unicode/complex-script shaping and complete multipage layout need fixture proof before generated documents are enabled.
- Vitest/Vite/Testing Library test domain/contracts/components; Playwright tests real browser journeys; actual local Postgres/Supabase proves constraints/RLS/transactions. A stub response, static metadata pass or jsdom component test cannot replace a real DB/provider-boundary/browser assertion.
- Typed in-process RBAC/ABAC/relationship policy remains the selected evaluator boundary. No CASL/OpenFGA service, TanStack Query, Zustand, Redis/BullMQ, native mobile framework or AI SDK is installed solely because it might be useful. Add through an explicit new consumer/contract. Native patient/staff apps remain deferred.

## Database, scanner and platform preflight

The exact hosted engine is unknown because no project is inspected/connected. The local Supabase CLI image tuple/digest and actual engine must be recorded before migrations; do not infer them from the newest Postgres documentation or silently pick a mismatched Docker image. Baseline features require at least Postgres15; pin/verify the actual supported tuple in P2/P3. This is a declared preflight gate, not a placeholder hidden in an executed test.

Scanner/type-parser image/digest, signature update policy and sandbox capability must be selected/verified before enabling files. No actual scanner/version/scan was tested here; uploads cannot become clean if that adapter is unavailable. Do not send patient documents to a public scanning service. A future authenticated storage broker worker is a runtime of the same care product, not another role-based client or an app to scaffold now.

Supabase CLI pin is 3.4.0. Its [current changelog](https://supabase.com/changelog.md) reports new initial configuration using JSONC; discover actual supported commands/config with that pinned CLI during local setup. Do not copy old config.toml flags from memory. No CLI has been run now.

## Install and upgrade gate later

At actual P2 setup: exact package manager/runtime check, deterministic install, one reviewed lockfile, strict peer report, build-script allowlist, package provenance/advisories/licences, type/lint/unit/integration/browser builds and clean-checkout proof. Do not use force/legacy-peer-deps, broad overrides or an arbitrary downgrade to hide a conflict. Optional peer packages are installed only for enabled features; verify resolver behaviour under the pinned pnpm version. Upgrade pins with metadata/compatibility and relevant tests; recheck official sources if this snapshot is stale.

Hosting is excluded. One hosted development/production Supabase project remains unchanged, not a verified provisioned target. All current tests are documentation consistency only.
