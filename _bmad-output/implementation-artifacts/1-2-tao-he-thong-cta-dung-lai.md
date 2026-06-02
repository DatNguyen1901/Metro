---
baseline_commit: NO_VCS
---

# Story 1.2: Tạo hệ thống CTA dùng lại

Status: review

## Story

Là khách hàng quan tâm,
tôi muốn thấy các nút hành động rõ ràng,
để biết bước tiếp theo là nhận bảng giá, mặt bằng hoặc tư vấn.

## Acceptance Criteria

1. Có CTA chính "Nhận bảng giá & mặt bằng".
2. Có CTA phụ theo ngữ cảnh: "Tư vấn căn phù hợp", "Nhận mặt bằng", "Nhận chính sách".
3. CTA trong từng section cuộn tới form hoặc mở form đăng ký.
4. Trên mobile có CTA sticky ở cạnh dưới màn hình.

## Tasks / Subtasks

- [x] Tạo cấu hình CTA dùng lại trong content layer (AC: 1, 2)
  - [x] Thêm `cta` hoặc `ctas` vào `src/content/landing-page.ts` với các variant: primary, consultation, floorPlan, policy, sticky.
  - [x] Mỗi CTA phải có label, href/action target, và semantic intent để dùng lại trong section.
  - [x] Không hard-code copy CTA mới trực tiếp trong JSX nếu copy có thể dùng lại.
- [x] Tạo component CTA dùng lại, không phá Button primitive (AC: 1, 2, 3)
  - [x] Tạo component đề xuất `src/components/ui/cta-link.tsx` hoặc `src/components/sections/SectionCta.tsx`.
  - [x] Component phải dùng lại `Button` hiện có, hỗ trợ `asChild`, icon tùy chọn, `variant`, `size`, `className`.
  - [x] CTA link mặc định trỏ tới id hợp lệ như `#contact`; không thêm modal/dialog nếu chưa cần.
- [x] Thay thế CTA rải rác trong các section hiện có (AC: 1, 2, 3)
  - [x] `HeroBanner`: CTA chính là "Nhận bảng giá & mặt bằng"; CTA phụ phải là "Tư vấn căn phù hợp" và cuộn tới form.
  - [x] `UnitTypes`: CTA từng card dùng hệ thống CTA, vẫn cho phép label riêng từ unit status nếu cần.
  - [x] `MasterPlan`: thêm CTA "Nhận mặt bằng" trong section; nếu chưa có PDF, CTA cuộn tới `#contact`, không tạo download giả.
  - [x] `SalesPolicy`: CTA "Nhận chính sách" hoặc "Nhận chính sách mới nhất" dùng hệ thống CTA.
  - [x] Mobile sticky CTA dùng hệ thống CTA và vẫn nằm cạnh dưới màn hình.
- [x] Kiểm tra responsive và accessibility của CTA (AC: 3, 4)
  - [x] CTA có kích thước chạm phù hợp trên mobile, không bị fixed-height clipping.
  - [x] Icon nếu chỉ trang trí phải `aria-hidden`, text CTA vẫn rõ ràng cho screen reader.
  - [x] Các anchor `href` phải trỏ tới id đang tồn tại trong DOM.
- [x] Verification
  - [x] `npm run test:story:1-1`
  - [x] `npm run test:story:1-1:responsive`
  - [x] Thêm hoặc cập nhật test story 1.2 để assert các CTA labels/targets bắt buộc.
  - [x] `npm run typecheck`
  - [x] `npm run build`

## Dev Notes

### Current State

- Story 1.1 đã hoàn tất và page hiện có đủ section nền tảng.
- `src/components/ui/button.tsx` đã chuyển sang `min-h-*` để CTA nhiều dòng không bị clipping.
- `HeroBanner` hiện có CTA chính, phone CTA, quick links tới section, và mobile sticky CTA.
- `UnitTypes` đang render CTA theo từng loại căn bằng `Button asChild` và `href="#contact"`.
- `SalesPolicy` đang render CTA riêng trỏ `#contact`.
- `MasterPlan` hiện chỉ có nút "Phóng to"; chưa có CTA "Nhận mặt bằng".
- Chưa có abstraction CTA dùng lại; copy CTA đang rải trong JSX.

### Files to Update

- `src/content/landing-page.ts`
  - Add reusable CTA config.
  - Preserve centralized content pattern from Story 1.1.
  - Do not add unverified sales claims or fake PDF paths.
- `src/components/ui/button.tsx`
  - Preserve existing variants and min-height behavior.
  - Update only if CTA component needs a small reusable affordance; avoid breaking current callers.
- `src/components/ui/cta-link.tsx` or `src/components/sections/SectionCta.tsx`
  - New reusable CTA wrapper around `Button`.
  - Keep it server-compatible unless client behavior becomes necessary.
- `src/components/sections/HeroBanner.tsx`
  - Replace direct CTA copy with reusable CTA config/component.
  - Keep phone link behavior intact.
  - Keep quick links added by Story 1.1.
- `src/components/sections/UnitTypes.tsx`
  - Reuse CTA component for card CTA.
  - Do not implement form preselect state in this story; that belongs to Story 4.2.
- `src/components/sections/MasterPlan.tsx`
  - Add "Nhận mặt bằng" CTA that scrolls to `#contact`.
  - Preserve Radix Tabs/Dialog zoom behavior.
- `src/components/sections/SalesPolicy.tsx`
  - Reuse CTA component/config for policy CTA.
- `scripts/`
  - Add focused Story 1.2 structure test or extend existing tests if simpler.

### Architecture Guardrails

- Use Next.js App Router, TypeScript, Tailwind CSS.
- Prefer server components for CTA rendering; do not introduce client state/modal unless required by AC.
- Reuse Shadcn-style `Button`; do not create a second button design system.
- Use lucide icons when adding icons to CTA.
- Keep content and action labels centralized in `src/content/landing-page.ts`.
- Do not add analytics/tracking event helpers in this story; PRD has that later under Story 10.1.
- Do not introduce CMS, carousel, form preselection state, or third-party libraries.

### CTA Requirements

Required CTA intents:

- `primary`: label "Nhận bảng giá & mặt bằng", href `#contact`, recommended variant `accent`.
- `consultation`: label "Tư vấn căn phù hợp", href `#contact`, recommended variant `secondary` or `outline` depending on section background.
- `floorPlan`: label "Nhận mặt bằng", href `#contact`.
- `policy`: label "Nhận chính sách" or "Nhận chính sách mới nhất", href `#contact`.
- `sticky`: mobile bottom CTA, href `#contact`.

All CTA labels must stay short enough for mobile. If a label wraps, the button must expand vertically without clipping.

### Previous Story Intelligence

- Story 1.1 review found that CTA coverage was too narrow when all CTA links only pointed to contact without section-level navigation. Preserve hero quick links while building reusable CTA.
- Story 1.1 responsive smoke test now starts Next dev automatically and checks no horizontal overflow plus clipped text controls at `1440x900` and `390x844`. Reuse this test rather than replacing it.
- Penthouse/Duplex content must stay in "Đang cập nhật" state until verified; do not use CTA work as an excuse to add unverified product claims.
- No git repository is present; baseline is `NO_VCS`.

### Testing Requirements

- Add a story-specific test, recommended `scripts/story-1-2-cta.test.mjs`, that verifies:
  - Required CTA labels exist in content or rendered component source.
  - Required CTA hrefs point to `#contact`.
  - Hero uses primary and consultation CTAs.
  - MasterPlan exposes the floor plan CTA.
  - SalesPolicy exposes the policy CTA.
  - Mobile sticky CTA is still present in `HeroBanner`.
- Add `test:story:1-2` script to `package.json`.
- Run:
  - `npm run test:story:1-1`
  - `npm run test:story:1-1:responsive`
  - `npm run test:story:1-2`
  - `npm run typecheck`
  - `npm run build`

### References

- `_bmad-output/planning-artifacts/user-stories-metro-tower-landing-page.md` - Epic 1, Story 1.2 acceptance criteria.
- `_bmad-output/planning-artifacts/prd-metro-tower-landing-page.md` - FR2, FR8, FR17, FR24, NFR4, NFR9.
- `_bmad-output/planning-artifacts/architecture-blueprint-metro-tower-landing-page.md` - component structure, UI primitives, analytics deferred guidance.
- `_bmad-output/planning-artifacts/developer-context-metro-tower-landing-page.md` - keep mobile sticky CTA, centralized content, no scattered tracking.
- `_bmad-output/implementation-artifacts/1-1-thiet-lap-cau-truc-trang-responsive.md` - previous story implementation and review learnings.

## Dev Agent Record

### Agent Model Used

GPT-5 Codex

### Debug Log References

- `npm run test:story:1-2` - pass
- `npm run test:story:1-1` - pass
- `npm run test:story:1-1:responsive` - pass
- `npm run typecheck` - pass
- `npm run build` - pass

### Completion Notes List

- Added centralized reusable CTA config in `src/content/landing-page.ts` for primary, consultation, floor plan, policy, and sticky CTA intents.
- Added `CtaLink` wrapper that reuses the existing `Button` primitive and exposes `data-cta-intent` for future tracking hooks.
- Rewired Hero, UnitTypes, MasterPlan, and SalesPolicy CTAs to use the shared CTA system.
- Added the missing "Nhận mặt bằng" CTA to MasterPlan without creating a fake PDF/download.
- Preserved mobile sticky CTA and existing phone CTA behavior.
- Added Story 1.2 CTA structure test and package script.

### File List

- `package.json`
- `scripts/story-1-2-cta.test.mjs`
- `src/app/page.tsx`
- `src/components/sections/HeroBanner.tsx`
- `src/components/sections/MasterPlan.tsx`
- `src/components/sections/SalesPolicy.tsx`
- `src/components/sections/UnitTypes.tsx`
- `src/components/ui/cta-link.tsx`
- `src/content/landing-page.ts`
- `_bmad-output/implementation-artifacts/1-2-tao-he-thong-cta-dung-lai.md`
- `_bmad-output/implementation-artifacts/sprint-status.yaml`

## Change Log

- 2026-05-28: Created Story 1.2 with implementation context and status ready-for-dev.
- 2026-05-28: Implemented reusable CTA system and moved story to review.
