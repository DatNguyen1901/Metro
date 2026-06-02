---
baseline_commit: NO_VCS
---

# Story 2.2: Thu lead nhanh từ Hero

Status: review

## Story

Là khách hàng có nhu cầu nhanh,
tôi muốn có cách đăng ký ngay ở đầu trang,
để không phải tìm form cuối trang.

## Acceptance Criteria

1. Trên desktop, Hero có form nhanh hoặc khối CTA nổi bật.
2. Trên mobile, Hero có CTA rõ để mở/cuộn tới form.
3. Form nhanh không yêu cầu quá 4 trường.
4. Sau khi gửi thành công, người dùng thấy thông báo xác nhận.

## Tasks / Subtasks

- [x] Thiết kế luồng thu lead nhanh trong Hero (AC: 1, 2)
  - [x] Trên desktop, thêm khối form nhanh trong Hero hoặc một CTA panel nổi bật cạnh nội dung hiện có.
  - [x] Trên mobile, giữ CTA rõ ràng dẫn tới `#contact`; không tạo popup/modal mới nếu không thật cần.
  - [x] Không làm Hero bị tràn ngang, chồng text, hoặc che mất sticky CTA.
- [x] Tái sử dụng lead pipeline hiện có (AC: 3, 4)
  - [x] Gửi dữ liệu qua `POST /api/leads`; không tạo route API mới.
  - [x] Dùng lại `leadSchema` hoặc trích xuất helper chung để validation client/server không lệch nhau.
  - [x] Form nhanh tối đa 4 trường; khuyến nghị: `fullName`, `phone`, `unitType`, `need`.
  - [x] Nếu form nhanh bỏ `unitType` hoặc `need`, phải gửi default hợp lệ như `"Chưa xác định"` và `"Nhận bảng giá"` để không phá schema.
- [x] Bảo toàn hệ thống CTA và Hero đã có (AC: 1, 2)
  - [x] Giữ `CtaLink` cho CTA chính/phụ/sticky và giữ `data-cta-intent`.
  - [x] Giữ phone CTA `tel:` và quick links trong Hero.
  - [x] Không hard-code lại label CTA trong JSX nếu label đã có trong `landingPageContent.ctas`.
- [x] Cập nhật test guardrail cho Story 2.2
  - [x] Thêm `scripts/story-2-2-hero-lead.test.mjs`.
  - [x] Thêm script `test:story:2-2` trong `package.json`.
  - [x] Test assert form/CTA nhanh xuất hiện trong Hero, không quá 4 field, submit dùng `/api/leads`, success message rõ, mobile CTA vẫn trỏ tới `#contact`.
- [x] Verification
  - [x] `npm run test:story:1-1`
  - [x] `npm run test:story:1-1:responsive`
  - [x] `npm run test:story:1-2`
  - [x] `npm run test:story:2-1`
  - [x] `npm run test:story:2-2`
  - [x] `npm run typecheck`
  - [x] `npm run build`

## Dev Notes

### Current State

- `src/app/page.tsx` renders `<HeroBanner content={landingPageContent.hero} ctas={landingPageContent.ctas} />` before all other sections and renders `<ContactFormSection />` at the end.
- `src/components/sections/HeroBanner.tsx` is currently a server component. It renders the hero background/media with `next/image`, H1/subtitle/highlights from `landingPageContent.hero`, `CtaLink` for primary/consultation/sticky CTA, phone CTA, and quick links.
- `src/components/sections/ContactForm.tsx` is a client component with local `status` and `message`. It submits `Object.fromEntries(new FormData(form))` to `/api/leads`, disables the submit button while loading, resets on success, and shows a success/error message.
- `src/app/api/leads/route.ts` validates with `leadSchema`, appends `source: "landing-page"` and `createdAt`, optionally forwards to `GOOGLE_SHEETS_WEBHOOK_URL`, and returns `{ ok: true, lead }`.
- `src/lib/validation.ts` requires `fullName`, `phone`, `unitType`, `need`; `note` is optional with max 500 chars.
- `landingPageContent.ctas.sticky.href` already points to `#contact`; Story 2.2 must keep mobile conversion path working even if a desktop quick form is added.

### Implementation Guidance

- Prefer a small reusable client component for lead submission, for example `src/components/sections/HeroLeadForm.tsx` or `src/components/lead/LeadForm.tsx`, instead of turning the whole `HeroBanner` into a client component. Keep Hero layout and images server-rendered where possible.
- If adding a desktop quick form, place it inside the existing Hero grid without nesting cards inside cards. A compact form panel is acceptable; keep radius at `rounded-md` and use existing `Button`, `Input`, and select styling conventions from `ContactForm.tsx`.
- Keep the quick form dense: two required fields plus optional selects is enough. Do not add email, appointment date, budget, financing, or consent fields in this story.
- Use the same success copy style as `ContactFormSection`: after a successful submit, show a clear Vietnamese confirmation near the form or CTA panel.
- Handle API errors with a visible retryable message; do not silently fail or only log to console.
- If the same submit logic is needed in both ContactForm and Hero quick form, extract a small shared helper instead of duplicating fetch/status parsing. Keep it local and simple; no global form framework migration is required.

### Files To Update

- `src/components/sections/HeroBanner.tsx`
  - Add desktop quick lead form slot or prominent CTA panel.
  - Preserve current hero image usage, title/subtitle/highlights, CTA links, phone CTA, quick links, and sticky CTA.
- `src/components/sections/ContactForm.tsx`
  - Only update if extracting shared constants/helper or aligning success/error behavior.
  - Preserve final full form and `id="contact"` anchor.
- `src/content/landing-page.ts`
  - Add quick form copy/defaults only if content needs to be configurable.
  - Keep CTA labels centralized.
- `src/lib/validation.ts`
  - Reuse existing schema; only adjust if the quick form requires defaults or shared option constants.
- `src/app/api/leads/route.ts`
  - Should not need a new endpoint. Preserve Google Sheets webhook behavior.
- `package.json`
  - Add `test:story:2-2`.
- `scripts/story-2-2-hero-lead.test.mjs`
  - New structural guardrail test for this story.

### Architecture Guardrails

- Stack: Next.js App Router, TypeScript strict, Tailwind CSS, `next/image`, Framer Motion, Shadcn-style UI primitives, Zod validation.
- Lead capture must remain same-origin through `/api/leads`; Google Sheets integration stays behind env vars.
- Do not add CRM, booking, payment, login, CMS, analytics script, GTM, Meta Pixel, or Zalo tracking in Story 2.2.
- Do not scatter analytics calls. Story 10.1 owns tracking hooks.
- Do not introduce unverified claims about legal status, discounts, payment schedules, bank support, travel time, or final pricing.
- Preserve UTF-8 Vietnamese text; PowerShell may display mojibake, but files should remain UTF-8.

### Existing Behavior To Preserve

- `CtaLink` must keep `data-cta-intent` for future tracking.
- Mobile sticky CTA must remain visible and must not overlap the main content in an incoherent way.
- Hero fill images must keep `sizes`; do not reintroduce transform scale that previously caused responsive overflow.
- `ContactFormSection` must still submit valid leads to `/api/leads` and show success/error states.
- API route must continue returning success locally when `GOOGLE_SHEETS_WEBHOOK_URL` is empty after validation succeeds.

### Testing Requirements

- New Story 2.2 test should assert:
  - Hero includes a quick lead form component or a clearly named Hero lead CTA panel.
  - Any quick form fields are no more than 4 user-facing inputs/selects/textareas.
  - Submit path uses `/api/leads`.
  - Success state message exists near the quick form.
  - Mobile sticky CTA and main Hero CTA still use `CtaLink`/`data-cta-intent`.
  - `leadSchema` still validates required fields and the quick form provides valid `unitType` and `need` values.
- Run the responsive smoke test because this story changes the first viewport, where overflow and sticky CTA overlap are highest risk.

### Latest Technical Notes

- Next.js 15 Image docs still require `sizes` for responsive `fill` images to avoid inefficient `srcset` selection; preserve current Hero image `sizes`. Source: https://nextjs.org/docs/15/app/api-reference/components/image
- React Hook Form is already installed, but current forms use native `FormData` plus Zod/server validation. Do not migrate the whole form stack unless the implementation actually needs field-level errors in this story. Source: https://www.react-hook-form.com/
- Zod supports the existing `z.string().min()` and `.regex()` validation style; keep server validation authoritative and avoid duplicating incompatible regex rules client-side. Source: https://zod.dev/api

### Previous Story Intelligence

- Story 2.1 verified Hero content bindings and image usage. Build on that file instead of replacing Hero.
- Story 2.1 found that `scale-105` on a fill image caused responsive smoke overflow. Do not add transform scaling to full-viewport Hero images.
- Story 1.2 created reusable CTA behavior. Do not bypass `CtaLink` for primary, consultation, or sticky CTA.
- Story 1.1 responsive smoke test checks required section IDs and clipped controls at desktop/mobile sizes. Treat it as a required regression gate after Hero changes.
- Git history was not available in this environment; previous story metadata uses `baseline_commit: NO_VCS`.

### References

- `_bmad-output/planning-artifacts/user-stories-metro-tower-landing-page.md` - Epic 2, Story 2.2 acceptance criteria.
- `_bmad-output/planning-artifacts/prd-metro-tower-landing-page.md` - FR2, FR3, FR21, FR22, FR23, FR24, NFR2, NFR4, NFR5, NFR9, NFR10.
- `_bmad-output/planning-artifacts/architecture-blueprint-metro-tower-landing-page.md` - Section contracts, API route contract, performance budget, lead API.
- `_bmad-output/planning-artifacts/developer-context-metro-tower-landing-page.md` - Guardrails, lead form integration, mobile sticky CTA.
- `_bmad-output/implementation-artifacts/1-2-tao-he-thong-cta-dung-lai.md` - CTA reuse patterns and responsive CTA requirements.
- `_bmad-output/implementation-artifacts/2-1-hien-thi-hero-banner-dinh-vi-du-an.md` - Hero implementation patterns and regression learnings.

## Dev Agent Record

### Agent Model Used

GPT-5 Codex

### Debug Log References

- `npm run test:story:2-2` - failed in red phase because `src/components/sections/HeroLeadForm.tsx` did not exist.
- `npm run test:story:2-2` - pass after implementing Hero quick lead form and package script.
- `npm run test:story:1-1` - pass.
- `npm run test:story:1-1:responsive` - one rerun failed while waiting for a random-port Next dev server to answer, then passed on immediate rerun; no UI assertion failed.
- `npm run test:story:1-2` - pass.
- `npm run test:story:2-1` - pass.
- `npm run typecheck` - pass.
- `npm run build` - pass.
- 2026-06-01 revalidation: `npm run test:story:2-2` - pass.
- 2026-06-01 revalidation: `npm run test:story:2-1` - pass.
- 2026-06-01 revalidation: `npm run test:story:1-2` - pass.
- 2026-06-01 revalidation: `npm run test:story:1-1` - pass.
- 2026-06-01 revalidation: `npm run typecheck` - pass.
- 2026-06-01 revalidation: `npm run test:story:1-1:responsive` - timed out when run in parallel with `npm run build`; after stopping the leftover test/dev-server processes, rerun passed.
- 2026-06-01 revalidation: `npm run build` - first parallel run failed while `.next` was shared with the responsive dev server; sequential rerun passed.

### Completion Notes List

- Added desktop-only Hero quick lead form with 4 fields: `fullName`, `phone`, `unitType`, `need`.
- Quick form posts to existing `/api/leads`, uses loading/success/error states, resets on success, and shows visible Vietnamese confirmation/error messages.
- Preserved existing Hero CTAs, mobile sticky CTA, phone CTA, quick links, Hero `next/image` usage, and `/api/leads` route behavior.
- Added Story 2.2 structural guardrail test and `test:story:2-2` package script.
- Verified required story regression suite, responsive smoke, typecheck, and production build.
- Revalidated Story 2.2 completion gates on 2026-06-01; no code changes required.

### File List

- `package.json`
- `scripts/story-2-2-hero-lead.test.mjs`
- `src/components/sections/HeroBanner.tsx`
- `src/components/sections/HeroLeadForm.tsx`
- `_bmad-output/implementation-artifacts/2-2-thu-lead-nhanh-tu-hero.md`
- `_bmad-output/implementation-artifacts/sprint-status.yaml`

## Change Log

- 2026-05-29: Created Story 2.2 with comprehensive implementation context and status ready-for-dev.
- 2026-05-29: Implemented desktop Hero quick lead form, added Story 2.2 guardrail test, verified regressions, and moved story to review.
- 2026-06-01: Revalidated Story 2.2 completion gates; status remains review.
