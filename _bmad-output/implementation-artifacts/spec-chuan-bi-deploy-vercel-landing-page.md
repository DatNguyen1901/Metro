---
title: 'Chuan bi deploy Vercel cho landing page Metro Tower An Khanh'
type: 'chore'
created: '2026-06-01'
status: 'done'
baseline_commit: 'NO_VCS'
context:
  - '{project-root}/_bmad-output/planning-artifacts/developer-context-metro-tower-landing-page.md'
  - '{project-root}/_bmad-output/planning-artifacts/architecture-blueprint-metro-tower-landing-page.md'
---

<frozen-after-approval reason="human-owned intent - do not modify unless human renegotiates">

## Intent

**Problem:** Landing page MVP da chay local va build duoc, nhung chua co goi cau hinh/hang muc kiem tra ro rang de day len Vercel va lay link public cho khach hang. Neu deploy thieu bien moi truong hoac huong dan lead capture, form co the bao thanh cong nhung nguoi van hanh khong biet du lieu di dau.

**Approach:** Chuan bi project cho production deploy tren Vercel bang cach audit cau hinh Next.js, metadata/site URL, env mau, API `/api/leads`, va them tai lieu deploy ngan gon. Khong them tinh nang moi; chi lam ro cau hinh, giam rui ro deploy sai, va xac minh bang typecheck, guardrail tests, build.

## Boundaries & Constraints

**Always:** Giu Next.js App Router hien tai; giu form gui qua `/api/leads`; giu Google Sheets webhook la tuy chon qua `GOOGLE_SHEETS_WEBHOOK_URL`; moi thay doi phai phuc vu deploy hoac tai lieu van hanh; khong dua claim moi ve gia, phap ly, uu dai, vay von, hoac thoi gian di chuyen vao landing page.

**Ask First:** Tao repo GitHub moi, dang nhap Vercel/GitHub, chay lenh deploy that qua CLI, cau hinh domain that, hoac nhap/cap nhat webhook/secret that tren dich vu ben ngoai.

**Never:** Khong them CRM/CMS/tracking moi; khong doi luong lead sang ben thu ba khac; khong hard-code secret vao source; khong sua noi dung landing page ngoai cac metadata/cau hinh can thiet cho deploy; khong xoa hoac thay the test guardrail hien co.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Deploy without webhook | Vercel deploy has no `GOOGLE_SHEETS_WEBHOOK_URL` | Build succeeds; `/api/leads` validates and returns success locally/preview, but docs state leads are not persisted externally | Deployment guide explicitly warns this is demo-only lead behavior |
| Deploy with webhook | Vercel has `GOOGLE_SHEETS_WEBHOOK_URL` and optional `LEAD_API_SECRET` | Valid lead POST is forwarded server-side to webhook; secret is sent only as Bearer header | If webhook returns non-2xx, API returns 502 with user-safe message |
| Site URL configured | `NEXT_PUBLIC_SITE_URL` is set to Vercel preview or custom domain | Metadata base and share URLs resolve to intended public URL | Docs instruct updating env before production/custom-domain launch |
| Invalid lead payload | Missing/invalid name, phone, unit type, or need | API returns 400 with validation errors | Existing zod validation remains the source of truth |

</frozen-after-approval>

## Code Map

- `package.json` -- exposes build, typecheck, and guardrail test scripts used before deployment.
- `.env.example` -- current env contract for Vercel: site URL, optional Google Sheets webhook, optional lead API secret.
- `src/app/layout.tsx` -- metadataBase and Open Graph metadata depend on `NEXT_PUBLIC_SITE_URL`.
- `src/app/api/leads/route.ts` -- lead API validates payload and optionally forwards to Google Sheets webhook.
- `src/lib/validation.ts` -- zod schema shared by lead form behavior and API acceptance.
- `next.config.ts` -- image optimization config relevant to production hosting.
- `scripts/mvp-landing-page.test.mjs` -- MVP guardrail that should continue passing after deploy-prep.
- `README.md` or `docs/deploy-vercel.md` -- deploy handoff document to create/update for the user.

## Tasks & Acceptance

**Execution:**
- [x] `src/app/layout.tsx` -- audit metadata and adjust only if necessary so `NEXT_PUBLIC_SITE_URL` has a safe production fallback and no invalid URL behavior -- prevents broken Open Graph/canonical base on Vercel.
- [x] `.env.example` -- clarify which variables are required vs optional for Vercel deploy -- prevents confusing demo-only form submissions with persisted leads.
- [x] `src/app/api/leads/route.ts` -- audit error behavior and comments/messages for deployment clarity without changing the endpoint contract -- keeps `/api/leads` stable.
- [x] `README.md` or `docs/deploy-vercel.md` -- add concise Vercel deployment instructions: GitHub import path, env vars, build command, preview URL, custom domain, and form lead caveat -- gives the user a repeatable handoff.
- [x] `package.json` or scripts folder -- add a deploy-prep/check script only if it materially reduces manual error and reuses existing commands -- keeps workflow simple.
- [x] Existing tests/build -- run typecheck, guardrail tests, and production build -- confirms deployment readiness.

**Acceptance Criteria:**
- Given a fresh Vercel import of this repo, when the user follows the deploy guide, then they know the required build command and env variables to configure.
- Given no Google Sheets webhook is configured, when a customer submits the form, then the guide clearly states the lead will not be persisted externally.
- Given `GOOGLE_SHEETS_WEBHOOK_URL` is configured, when `/api/leads` receives a valid payload, then the documented expected behavior matches the server route.
- Given the deploy-prep changes are complete, when `npm run typecheck`, guardrail tests, and `npm run build` run, then all pass.

## Spec Change Log

## Verification

**Commands:**
- `npm run typecheck` -- expected: TypeScript completes without errors.
- `npm run test:mvp` -- expected: MVP landing page guardrail passes.
- `npm run test:story:1-1` -- expected: structure guardrail passes.
- `npm run test:story:1-1:responsive` -- expected: responsive smoke guardrail passes.
- `npm run test:story:1-2` -- expected: CTA guardrail passes.
- `npm run test:story:2-1` -- expected: hero display guardrail passes.
- `npm run test:story:2-2` -- expected: hero lead guardrail passes.
- `npm run test:story:3-1` -- expected: overview guardrail passes.
- `npm run build` -- expected: Next.js production build succeeds.

**Manual checks (if no CLI):**
- Review deploy guide and confirm it answers: where to deploy, what env vars to set, what link Vercel returns, and what happens to submitted leads.

## Suggested Review Order

**Deploy Contract**

- Start with the operator handoff for Vercel import, envs, and lead caveats.
  [`deploy-vercel.md:13`](../../docs/deploy-vercel.md#L13)

- The no-webhook behavior is explicitly demo-only, not customer-ready.
  [`deploy-vercel.md:49`](../../docs/deploy-vercel.md#L49)

- The env sample mirrors the same production contract.
  [`.env.example:3`](../../.env.example#L3)

**Runtime Safety**

- Metadata now rejects invalid or non-http site URL schemes.
  [`layout.tsx:7`](../../src/app/layout.tsx#L7)

- Webhook network failures now return controlled 502 responses.
  [`route.ts:27`](../../src/app/api/leads/route.ts#L27)

**Verification**

- One deploy readiness command covers typecheck, guardrails, responsive smoke, and build.
  [`package.json:18`](../../package.json#L18)
