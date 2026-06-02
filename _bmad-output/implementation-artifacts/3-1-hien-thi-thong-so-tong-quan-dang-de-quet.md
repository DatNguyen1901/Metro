---
baseline_commit: NO_VCS
---

# Story 3.1: Hiển thị thông số tổng quan dạng dễ quét

Status: review

## Story

Là khách hàng đang đánh giá dự án,
tôi muốn xem các thông tin cốt lõi ở dạng ngắn gọn,
để nhanh chóng kiểm tra độ phù hợp.

## Acceptance Criteria

1. Section Tổng quan hiển thị đủ: tên dự án, chủ đầu tư, vị trí, loại hình, quy mô, số lượng căn, giá dự kiến/giá bán kế hoạch, và bàn giao.
2. Desktop hiển thị dạng bảng hoặc grid card dễ quét.
3. Mobile hiển thị card xếp dọc dễ đọc, không tràn ngang hoặc chồng text.
4. Thông tin giá ghi là "giá bán kế hoạch từ 75 triệu/m2" hoặc "giá dự kiến từ 75 triệu/m2"; không ghi như giá chốt cuối cùng.

## Tasks / Subtasks

- [x] Chuẩn hóa dữ liệu Tổng quan trong content object (AC: 1, 4)
  - [x] Cập nhật `landingPageContent.overview.stats` để đủ 8 thông số bắt buộc.
  - [x] Đổi thông tin giá từ cách ghi ngắn "Từ 75 triệu/m2" sang cách ghi có ngữ cảnh: "Giá bán kế hoạch từ 75 triệu/m2" hoặc "Giá dự kiến từ 75 triệu/m2".
  - [x] Giữ "Thời gian thực hiện: 2025-2028" ngoài section Tổng quan trong Story 3.1, trừ khi có yêu cầu mới; AC hiện chỉ yêu cầu thông tin bàn giao.
  - [x] Không sửa Hero highlight `"Từ 75 triệu/m2"` trong Story 3.1; AC4 chỉ áp dụng cho section Tổng quan.
  - [x] Không thêm giá chốt, ưu đãi, pháp lý, thời gian di chuyển, ngân hàng vay, hoặc chính sách bán hàng chưa xác minh.
- [x] Hoàn thiện UI `ProjectOverview` dạng scan-friendly (AC: 2, 3)
  - [x] Giữ `Section id="overview"` và vị trí hiện tại ngay sau Hero trong `src/app/page.tsx`.
  - [x] Render từ `landingPageContent.overview`, không hard-code lại dữ liệu dự án trong JSX.
  - [x] Desktop dùng grid/table card rõ nhãn và giá trị; mobile xếp 1 cột với spacing ổn định.
  - [x] Nếu chạm type của `ProjectOverview`, ưu tiên `Array<[string, string]>` thay cho `string[][]` để khớp architecture contract và tránh sai shape dữ liệu.
  - [x] Không tạo nested card, không dùng palette một màu đơn điệu, không làm layout tràn ngang.
- [x] Bảo toàn các section và CTA đã có (AC: 2, 3)
  - [x] Không đổi thứ tự: Hero, Tổng quan, Loại căn, Vị trí, Tiện ích, Mặt bằng, Chính sách, Contact.
  - [x] Không sửa lead pipeline `/api/leads`, `HeroLeadForm`, `ContactFormSection`, hoặc CTA sticky nếu không cần cho AC 3.1.
  - [x] Giữ mobile sticky CTA không bị che bởi section Tổng quan.
- [x] Cập nhật guardrail test cho Story 3.1
  - [x] Thêm `scripts/story-3-1-overview.test.mjs`.
  - [x] Thêm script `test:story:3-1` trong `package.json`.
  - [x] Test assert đủ 8 thông số, giá có ngữ cảnh "giá bán kế hoạch" hoặc "giá dự kiến", ProjectOverview render từ content, section id `overview` còn tồn tại, và không có copy kiểu giá chốt cuối cùng.
  - [x] Test assert layout intent: mobile/base grid là 1 cột và desktop có breakpoint grid/table card như `md:grid-cols-*` hoặc tương đương.
- [x] Verification
  - [x] `npm run test:story:3-1`
  - [x] `npm run test:story:1-1`
  - [x] `npm run test:story:1-1:responsive`
  - [x] `npm run test:story:2-1`
  - [x] `npm run test:story:2-2`
  - [x] `npm run typecheck`
  - [x] `npm run build`

## Dev Notes

### Current State

- `src/app/page.tsx` already renders `<ProjectOverview content={landingPageContent.overview} />` immediately after `<HeroBanner />`.
- `src/components/sections/ProjectOverview.tsx` is a server component. It imports `Section` and `MotionSection`, accepts `{ content: { stats: string[][] } }`, and maps each `[label, value]` pair into a responsive grid card.
- `src/content/landing-page.ts` already has `overview.stats` with the 8 required rows:
  - Tên dự án: Metro Tower An Khánh
  - Chủ đầu tư: Công ty cổ phần Confitex Tây Hà Nội
  - Vị trí: Khu đất C3, phân khu đô thị S3, Sơn Đồng - An Khánh, Hà Nội
  - Loại hình: Căn hộ thương mại, nhà ở, shophouse
  - Quy mô: 27 tầng nổi, 2 tầng hầm, 5 tầng khối đế
  - Số lượng: 207 căn hộ
  - Giá kế hoạch: Từ 75 triệu/m2
  - Dự kiến bàn giao: Quý IV/2028
- Main implementation signal: update Overview price wording for AC4, keep the 8 required facts, and add the Story 3.1 guardrail test. UI changes should stay small unless needed for responsive scanability.
- The current Overview price value says only `Từ 75 triệu/m2`; Story 3.1 should make the caveat explicit so it cannot read like final pricing.
- Hero still has the Story 2.1 proof point `Từ 75 triệu/m2`. Do not change that Hero highlight in this story unless a separate Hero copy requirement is added.
- `scripts/story-1-1-structure.test.mjs` already checks page section order and required IDs including `#overview`.
- `scripts/story-1-1-responsive-smoke.mjs` checks required section IDs, horizontal overflow, and clipped controls at desktop/mobile viewports. Run it because this story changes a visible section near the top of the page.

### Implementation Guidance

- Prefer minimal changes:
  - `src/content/landing-page.ts`: update overview price label/value and any overview copy needed for scan clarity.
  - `src/components/sections/ProjectOverview.tsx`: refine markup/classes only if current layout is not sufficiently scan-friendly.
  - `scripts/story-3-1-overview.test.mjs` and `package.json`: add Story 3.1 guardrail.
- Keep `ProjectOverview` server-rendered. There is no state, form submission, browser API, or event handler in this story.
- Keep content centralized. Do not duplicate project facts in `ProjectOverview.tsx`; all factual values should come from `landingPageContent.overview`.
- A simple data shape such as `string[][]` is acceptable for this story. Only introduce an object shape if it materially improves testability or readability, and update the component type in the same change.
- If editing the component type, prefer `Array<[string, string]>` over `string[][]` because the architecture contract defines `stats: Array<[label, value]>`.
- Keep card radius at `rounded-md` or less, matching existing UI.
- Do not add icons unless they improve scanning without increasing visual noise. If icons are added, use `lucide-react` because it is already installed.
- Avoid turning the section into a marketing hero. This is an operational facts section: dense, clear, and easy to compare.

### Files To Update

- `src/content/landing-page.ts`
  - Ensure `overview.stats` has all AC1 fields and safe price wording.
- `src/components/sections/ProjectOverview.tsx`
  - Optional UI refinement for desktop grid/table card and mobile stacked cards.
  - Preserve `Section id="overview"`.
- `package.json`
  - Add `test:story:3-1`.
- `scripts/story-3-1-overview.test.mjs`
  - New structural guardrail test for Story 3.1.

### Architecture Guardrails

- Stack remains Next.js App Router, TypeScript strict, Tailwind CSS, Framer Motion wrapper, and centralized content in `src/content/landing-page.ts`.
- Section contract from architecture: `ProjectOverview` renders structured project facts in scan-friendly cards from `stats: Array<[label, value]>`.
- Keep page composition in `src/app/page.tsx`; do not move content or section ordering logic into unrelated modules.
- Do not add a CMS, analytics script, GTM, Meta Pixel, Zalo tracking, CRM, booking, payment, or login.
- Do not touch `/api/leads` for this story.
- Preserve UTF-8 Vietnamese text. PowerShell may display mojibake; do not "fix" text by converting encodings unless the file itself is proven corrupted.

### Existing Behavior To Preserve

- Hero from Story 2.1 and quick lead form from Story 2.2 must continue to render and pass their guardrail tests.
- `CtaLink` data attributes and mobile sticky CTA from Story 1.2/2.2 must remain intact.
- `ContactFormSection` must still submit to `/api/leads`.
- Responsive smoke test must still find every required section ID: `hero`, `overview`, `unit-types`, `location`, `amenities`, `master-plan`, `sales-policy`, `contact`.
- Do not reintroduce horizontal overflow near the first viewport.

### Testing Requirements

- New Story 3.1 test should assert:
  - `package.json` includes `test:story:3-1`.
  - `src/app/page.tsx` renders `ProjectOverview` with `landingPageContent.overview`.
  - `ProjectOverview.tsx` preserves `Section id="overview"` and maps `content.stats`.
  - `landingPageContent.overview.stats` includes the 8 required labels/values.
  - Price wording includes either `Giá bán kế hoạch từ 75 triệu/m2` or `Giá dự kiến từ 75 triệu/m2`.
  - Content does not use unsafe final-price wording such as `giá chốt`, `giá chính thức`, or `cam kết giá`.
  - `ProjectOverview` keeps a one-column base/mobile layout and a desktop/tablet breakpoint for scan-friendly grid/table presentation.
  - Story 3.1 does not require changing Hero proof-point copy; tests should target `overview.stats` rather than every occurrence of `75 triệu/m2` on the page.
- Run full regression gates listed in Verification. If `npm run test:story:1-1:responsive` starts a dev server, do not run it in parallel with `npm run build`; previous validation showed shared `.next` usage can create false failures.

### Latest Technical Notes

- Next.js App Router keeps components in `app/` server-rendered by default unless a file uses `"use client"`; `ProjectOverview` should stay server-rendered because it has no interactivity. Source: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Next.js Image guidance is not directly relevant unless adding media to this section; if media is added, use `next/image` and provide responsive `sizes` for fill/responsive images. Source: https://nextjs.org/docs/15/app/api-reference/components/image
- No new dependency is needed. Tailwind grid utilities and existing shared `Section`/`MotionSection` are sufficient.

### Previous Story Intelligence

- Story 2.2 is in review and verified Hero quick lead form, `/api/leads`, CTA preservation, and responsive smoke. Do not touch those flows for Story 3.1.
- Story 2.2 revalidation on 2026-06-01 found that running responsive smoke and `next build` in parallel can create false failures due shared Next artifacts; run them sequentially.
- Story 2.1 found that transform scaling on large fill images caused responsive overflow. Story 3.1 should avoid decorative transforms that could expand beyond viewport.
- Story 1.1 responsive smoke already guards required section IDs and clipped controls; treat it as a required regression gate after changing overview cards.
- Git history is not available in this environment; prior stories use `baseline_commit: NO_VCS`.

### References

- `_bmad-output/planning-artifacts/user-stories-metro-tower-landing-page.md` - Epic 3, Story 3.1 acceptance criteria.
- `_bmad-output/planning-artifacts/prd-metro-tower-landing-page.md` - FR5, FR6, NFR1, NFR2, NFR6, NFR7, Content Requirements, Section 10.2.
- `_bmad-output/planning-artifacts/architecture-blueprint-metro-tower-landing-page.md` - Section contract for `ProjectOverview`, folder structure, performance budget.
- `_bmad-output/planning-artifacts/developer-context-metro-tower-landing-page.md` - Centralized content, modular sections, no unverified claims, mobile-first testing.
- `docs/Thông tin dự án.md` - Source facts for project name, investor, location, scale, 207 units, price plan, and handover timeline.
- `_bmad-output/implementation-artifacts/1-1-thiet-lap-cau-truc-trang-responsive.md` - Required section order and responsive smoke expectations.
- `_bmad-output/implementation-artifacts/2-1-hien-thi-hero-banner-dinh-vi-du-an.md` - Hero regression learning about overflow.
- `_bmad-output/implementation-artifacts/2-2-thu-lead-nhanh-tu-hero.md` - CTA/lead flow preservation and sequential validation learning.

## Dev Agent Record

### Agent Model Used

GPT-5 Codex

### Debug Log References

- `npm run test:story:3-1` - failed in red phase because `ProjectOverview` still used `string[][]` and Overview price wording was still short.
- `npm run test:story:3-1` - pass after adding Story 3.1 guardrail, tuple stats type, and safe Overview price wording.
- `npm run test:story:1-1` - pass.
- `npm run test:story:2-1` - pass.
- `npm run test:story:2-2` - pass.
- `npm run typecheck` - initially failed because `landingPageContent.overview.stats` inferred `string[][]` against `Array<[string, string]>`.
- `npm run typecheck` - pass after adding `satisfies Array<[string, string]>` to Overview stats.
- `npm run test:story:1-1:responsive` - pass.
- `npm run build` - pass.
- `npm run test:story:1-2` - pass as additional CTA regression.

### Completion Notes List

- Ultimate context engine analysis completed - comprehensive developer guide created.
- Updated Overview price copy to `Giá bán kế hoạch từ 75 triệu/m2` while preserving the 8 required Overview facts.
- Kept Hero proof-point price unchanged and did not add implementation timeline to Overview.
- Tightened `ProjectOverview` stats typing to `Array<[string, string]>` and kept base/mobile one-column plus desktop breakpoint grid.
- Added Story 3.1 structural guardrail test and `test:story:3-1` package script.
- Verified Story 3.1, required regressions, responsive smoke, typecheck, and production build.

### File List

- `package.json`
- `scripts/story-3-1-overview.test.mjs`
- `src/components/sections/ProjectOverview.tsx`
- `src/content/landing-page.ts`
- `_bmad-output/implementation-artifacts/3-1-hien-thi-thong-so-tong-quan-dang-de-quet.md`
- `_bmad-output/implementation-artifacts/sprint-status.yaml`

## Change Log

- 2026-06-01: Created Story 3.1 with comprehensive implementation context and status ready-for-dev.
- 2026-06-01: Applied story validation refinements for type guidance, responsive guardrail, and Story 3.1 scope boundaries.
- 2026-06-01: Implemented Story 3.1 Overview facts guardrail, safe price wording, tuple stats type, and verification suite; moved story to review.
