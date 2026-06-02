---
baseline_commit: NO_VCS
---

# Story 1.1: Thiết lập cấu trúc trang responsive

Status: done

## Story

Là khách truy cập,
tôi muốn xem landing page mượt trên desktop và mobile,
để có thể đọc thông tin dự án Metro Tower An Khánh trên mọi thiết bị.

## Acceptance Criteria

1. Trang có layout một trang gồm đủ các section: Hero, Tổng quan, Loại căn/Bảng giá, Vị trí, Tiện ích, Mặt bằng tầng, Chính sách bán hàng, Form đăng ký.
2. Layout không bị tràn ngang trên mobile.
3. Text trong button, card và form không bị chồng lấn.
4. Navigation hoặc CTA có thể đưa người dùng tới các section chính.

## Tasks / Subtasks

- [x] Audit cấu trúc trang hiện tại và sửa gap section (AC: 1)
  - [x] Kiểm tra `src/app/page.tsx` đang render đủ section theo AC.
  - [x] Thêm section riêng cho `Loại căn/Bảng giá` nếu chưa có. Hiện scaffold chưa có component này.
  - [x] Đặt section theo thứ tự: Hero -> Tổng quan -> Loại căn/Bảng giá -> Vị trí -> Tiện ích -> Mặt bằng tầng -> Chính sách bán hàng -> Form đăng ký.
- [x] Chuẩn hóa responsive layout nền tảng (AC: 2, 3)
  - [x] Kiểm tra toàn bộ section dùng `container`, grid/flex breakpoint rõ ràng, và không tạo horizontal overflow.
  - [x] Đảm bảo `MasterPlan` tabs có `overflow-x-auto` và ảnh mặt bằng dùng `object-contain`.
  - [x] Kiểm tra mobile sticky CTA không che nội dung cuối trang; giữ bottom padding ở form.
- [x] Bảo đảm CTA/navigation tới section chính (AC: 4)
  - [x] Hero CTA cuộn tới `#contact`.
  - [x] Sticky CTA mobile cuộn tới `#contact`.
  - [x] Nếu thêm nav nhanh, chỉ dùng anchor tới các id section hiện có.
- [x] Kiểm tra text và encoding (AC: 2, 3)
  - [x] Chạy app và kiểm tra tiếng Việt render đúng trên browser.
  - [x] Nếu thấy mojibake trong UI, lưu lại file source bằng UTF-8 và sửa copy trong `src/content/landing-page.ts`/component liên quan.
- [x] Verification
  - [x] `npm run typecheck`
  - [x] `npm run build`
  - [x] Kiểm tra thủ công desktop `1440x900`.
  - [x] Kiểm tra thủ công mobile `390x844`.

### Review Findings
- [x] [Review][Patch] Penthouse/Duplex đang hiển thị chi tiết chưa được xác thực [src/content/landing-page.ts:52]
- [x] [Review][Patch] CTA hiện chỉ trỏ về form, chưa có điều hướng tới các section chính theo AC4 [src/components/sections/HeroBanner.tsx:42]
- [x] [Review][Patch] Button multiline dùng fixed height có thể gây clipping/overlap khi label dài [src/components/ui/button.tsx:17]
- [x] [Review][Patch] Responsive smoke test phụ thuộc dev server ngoài tại localhost:3000, dễ fail hoặc test nhầm app [scripts/story-1-1-responsive-smoke.mjs:16]
- [x] [Review][Patch] Responsive smoke test dùng remote debugging port cố định 9223 [scripts/story-1-1-responsive-smoke.mjs:15]
- [x] [Review][Patch] Responsive smoke test chưa kiểm tra clipping/overlap của button, card và form theo AC3 [scripts/story-1-1-responsive-smoke.mjs:81]

## Dev Notes

### Current State

- Next.js App Router boilerplate đã tồn tại.
- `npm install` đã chạy thành công.
- `npm run typecheck` đã pass trước khi story này được tạo.
- `src/app/page.tsx` hiện render:
  - `HeroBanner`
  - `ProjectOverview`
  - `Location`
  - `Amenities`
  - `MasterPlan`
  - `SalesPolicy`
  - `ContactFormSection`
- Gap cần xử lý: chưa có section riêng `Loại căn/Bảng giá`, trong khi Story 1.1 AC1 yêu cầu section này.

### Files to Update

- `src/app/page.tsx`
  - Current state: page composition imports and renders section components.
  - Required change: insert `Loại căn/Bảng giá` section between `ProjectOverview` and `Location`.
  - Preserve: existing section order for all already-rendered modules and `main` as top-level semantic wrapper.
- `src/content/landing-page.ts`
  - Current state: centralized content for hero, overview, location, amenities, masterPlan, salesPolicy.
  - Required change: add typed content for unit types/pricing: 1PN, 2PN, 3PN, 4PN, Penthouse/Duplex.
  - Preserve: do not move content copy into JSX.
- `src/components/sections/`
  - Current state: modular section files exist.
  - Required change: add a new modular section, recommended filename `UnitTypes.tsx` or `ApartmentTypes.tsx`.
  - Preserve: section components stay focused; no cross-section logic.
- `src/components/ui/section.tsx`
  - Current state: shared section wrapper with `container` and responsive vertical padding.
  - Required change: update only if needed for overflow/heading fit.
  - Preserve: do not create nested cards inside page-level section containers.
- `src/app/globals.css`
  - Current state: Tailwind base/components/utilities and CSS variables.
  - Required change: only add global overflow guard if inspection proves necessary.
  - Preserve: do not add broad CSS hacks that hide real layout overflow.

### Architecture Guardrails

- Use Next.js App Router, TypeScript, Tailwind CSS.
- Keep page mostly server-rendered. Client components are allowed only where interactivity is required.
- Keep all real project images rendered through `next/image`.
- Content and asset mapping must remain centralized in `src/content/landing-page.ts`.
- Shared UI primitives live in `src/components/ui/*`.
- Do not introduce CMS, carousel, or third-party tracking in this story.
- Do not hard-code unverified legal, travel-time, or sales policy claims.

### Unit Types Content Required

Use project-approved facts from existing planning docs:

- `1PN`: 44-52m2, 1 phòng ngủ, 1 WC, phù hợp người độc thân/cặp vợ chồng trẻ.
- `2PN`: 67-75m2, 2 phòng ngủ, 2 WC, phù hợp gia đình trẻ.
- `3PN`: 96-100m2, 3 phòng ngủ, 2 WC, phù hợp gia đình 2-3 thế hệ.
- `4PN`: 116-120m2, 4 phòng ngủ, 3 WC, căn góc cao cấp.
- `Penthouse/Duplex`: thông tin chi tiết đang cập nhật.

CTA trong section này có thể trỏ tới `#contact`. Preselect form state thuộc Story 4.2, không bắt buộc trong Story 1.1.

### Responsive Requirements

- No horizontal overflow at common mobile widths: `360`, `390`, `414`.
- Buttons must wrap or stack rather than squeeze text.
- Cards must use stable gaps and responsive grids:
  - mobile: one column
  - tablet/desktop: two or more columns where content fits
- Avoid viewport-width font scaling. Use Tailwind breakpoint sizes.
- Ensure long Vietnamese text fits inside buttons/cards/forms.

### Testing Requirements

- Required commands:
  - `npm run typecheck`
  - `npm run build`
- Manual visual checks:
  - Desktop viewport around `1440x900`
  - Mobile viewport around `390x844`
- Acceptance verification:
  - Confirm all 8 required sections are present in DOM.
  - Confirm no horizontal scroll on mobile.
  - Confirm no button/card/form text overlap.
  - Confirm CTA anchors navigate to existing section ids.

### Latest Technical Notes

- Official Next.js App Router CSS guidance supports Tailwind/global CSS imported from the root layout; this project already imports `./globals.css` in `src/app/layout.tsx`.
- Official Next.js Image guidance confirms `<Image />` extends the native image element with automatic optimization; keep image usage aligned with the architecture blueprint.

References:

- `_bmad-output/planning-artifacts/user-stories-metro-tower-landing-page.md` - Epic 1, Story 1.1.
- `_bmad-output/planning-artifacts/prd-metro-tower-landing-page.md` - Scope, NFR1-NFR4, Definition of Done.
- `_bmad-output/planning-artifacts/architecture-blueprint-metro-tower-landing-page.md` - Folder structure, runtime architecture, image strategy.
- `_bmad-output/planning-artifacts/developer-context-metro-tower-landing-page.md` - development priorities and guardrails.
- `src/app/page.tsx` - current page composition.
- `src/content/landing-page.ts` - current centralized content.
- `src/components/sections/*` - existing section implementation patterns.
- Next.js CSS docs: https://nextjs.org/docs/app/getting-started/css
- Next.js Image docs: https://nextjs.org/docs/app/api-reference/components/image

## Dev Agent Record

### Agent Model Used

GPT-5 Codex

### Debug Log References

- `npm run test:story:1-1` - pass
- `npm run test:story:1-1:responsive` - pass; auto-starts Next dev on an available port, uses dynamic browser debugging port, and verifies required section ids, no horizontal overflow, and no clipped text controls at `1440x900` and `390x844`
- `npm run typecheck` - pass
- `npm run build` - pass
- `Invoke-WebRequest http://localhost:3000` - HTTP 200

### Completion Notes List

- Added `UnitTypes` section to satisfy the missing Loại căn/Bảng giá section in Story 1.1 AC1.
- Added centralized `unitTypes` content in `src/content/landing-page.ts` for 1PN, 2PN, 3PN, 4PN, and Penthouse/Duplex.
- Inserted `UnitTypes` between `ProjectOverview` and `Location` in `src/app/page.tsx`, preserving required page order.
- Updated shared `Button` styling to allow text wrapping and centered multi-line labels on narrow viewports.
- Added story-specific structural and headless responsive smoke tests with no new runtime dependencies.
- Resolved code review findings: Penthouse/Duplex claims limited to updating state, hero quick links cover all main sections, and responsive smoke test is self-contained and less port-fragile.
- Dev server is running at `http://localhost:3000`.

### File List

- `package.json`
- `scripts/story-1-1-structure.test.mjs`
- `scripts/story-1-1-responsive-smoke.mjs`
- `src/app/page.tsx`
- `src/components/sections/UnitTypes.tsx`
- `src/components/ui/button.tsx`
- `src/content/landing-page.ts`
- `_bmad-output/implementation-artifacts/1-1-thiet-lap-cau-truc-trang-responsive.md`
- `_bmad-output/implementation-artifacts/sprint-status.yaml`

## Change Log

- 2026-05-28: Implemented Story 1.1 responsive page structure and moved story to review.
- 2026-05-28: Resolved code review patch findings and moved story to done.
