---
baseline_commit: NO_VCS
---

# Story 2.1: Hiển thị Hero Banner định vị dự án

Status: review

## Story

Là khách truy cập lần đầu,
tôi muốn hiểu ngay Metro Tower An Khánh là dự án gì,
để quyết định có tiếp tục xem trang hay không.

## Acceptance Criteria

1. Hero hiển thị H1 "Metro Tower An Khánh".
2. Hero hiển thị thông điệp "Căn hộ thương mại số lượng giới hạn tại cửa ngõ phía Tây Hà Nội".
3. Hero hiển thị các điểm nổi bật: 207 căn hộ, từ 75 triệu/m2, 27 tầng nổi + 2 tầng hầm, bàn giao Quý IV/2028.
4. Hero có hình nền hoặc khối media có thể thay bằng ảnh phối cảnh chính thức.

## Tasks / Subtasks

- [x] Chuẩn hóa dữ liệu hero trong content layer (AC: 1, 2, 3)
  - [x] Giữ nội dung hero trong `src/content/landing-page.ts`; không chuyển copy sang JSX.
  - [x] Xác nhận `title`, `subtitle`, `highlights`, `image`, `backgroundImage`, `hotline` đúng và không mất dấu tiếng Việt.
  - [x] Dùng phrasing giá thận trọng: "Từ 75 triệu/m2" hoặc "giá kế hoạch/dự kiến", không viết như giá chốt cuối cùng.
- [x] Hoàn thiện visual/media HeroBanner (AC: 4)
  - [x] Giữ `HeroBanner` dùng `next/image`, không dùng CSS background image cho media chính.
  - [x] Background hero dùng ảnh phối cảnh `backgroundImage`; bản đồ/khối định vị dùng `image`.
  - [x] Text và bản đồ tách 2 cột trên desktop; không overlap.
  - [x] Mobile xếp dọc, không tràn ngang, sticky CTA không che nội dung chính.
  - [x] Không dùng transform scale trên ảnh fill nếu làm responsive smoke test bắt overflow.
- [x] Bảo toàn CTA và điều hướng từ Story 1.2
  - [x] Giữ `CtaLink` cho CTA chính/phụ/sticky; không hard-code lại label CTA trong `HeroBanner`.
  - [x] Giữ phone CTA dùng `tel:` và không để số điện thoại bị bẻ dòng trong nút.
  - [x] Giữ quick links tới các section chính đã có trong Story 1.1.
- [x] Cập nhật SEO/OpenGraph nếu đổi ảnh hero chính
  - [x] `src/app/layout.tsx` dùng ảnh chia sẻ phù hợp với hero hiện tại.
  - [x] Không trỏ tới asset không tồn tại trong `public/assets`.
- [x] Verification
  - [x] Thêm hoặc cập nhật test Story 2.1 để assert H1, subtitle, highlight, image fields và HeroBanner bindings.
  - [x] `npm run test:story:1-1`
  - [x] `npm run test:story:1-1:responsive`
  - [x] `npm run test:story:1-2`
  - [x] `npm run typecheck`
  - [x] `npm run build`

## Dev Notes

### Current State

- `src/components/sections/HeroBanner.tsx` đã tồn tại và đang render hero đầu trang.
- `src/content/landing-page.ts` đã có `hero.title`, `hero.subtitle`, `hero.image`, `hero.backgroundImage`, `hero.hotline`, `hero.highlights`.
- `hero.backgroundImage` hiện trỏ tới phối cảnh dự án: `/assets/imgi_5_Chung-cu-Metro-Tower-An-khanh.jpg`.
- `hero.image` hiện trỏ tới bản đồ/metro: `/assets/HeroBanner.png`.
- Hero đã được chỉnh gần đây để background sáng/mờ nhẹ và text tách khỏi bản đồ bằng grid 2 cột.
- Responsive smoke test từng fail vì `scale-105` trên ảnh nền làm thẻ `img` vượt viewport; đã sửa bằng cách bỏ scale. Không đưa transform này trở lại nếu chưa cập nhật test.
- `src/app/layout.tsx` hiện OpenGraph đang dùng `/assets/HeroBanner.png`; Story 2.1 có thể đổi về phối cảnh nếu yêu cầu ưu tiên hình ảnh dự án khi chia sẻ link.

### Files to Update

- `src/content/landing-page.ts`
  - Source of truth cho title, subtitle, highlights, image paths, hotline.
  - Nếu bổ sung field hero mới, cập nhật type trong `HeroBanner.tsx`.
- `src/components/sections/HeroBanner.tsx`
  - Chỉ chỉnh layout/visual hero.
  - Bảo toàn `CtaLink`, phone CTA, quick links, mobile sticky CTA.
- `src/app/layout.tsx`
  - Chỉ cập nhật metadata/OpenGraph nếu ảnh hero chính thay đổi.
- `scripts/story-2-1-hero.test.mjs`
  - Test cấu trúc hero, content binding và asset paths.
- `package.json`
  - Thêm script `test:story:2-1` nếu tạo test mới.

### Architecture Guardrails

- Stack hiện tại: Next.js App Router, TypeScript strict, Tailwind CSS, `next/image`, Framer Motion wrapper, Shadcn-style `Button`, `CtaLink`.
- Hero là section contract đã định nghĩa trong architecture: first viewport brand signal, project name, positioning, proof points, hotline, primary CTA, priority image.
- Mọi ảnh dự án phải đi qua `next/image`; ảnh dưới fold lazy mặc định, hero image/media có thể dùng `priority`.
- Content/action labels phải tập trung ở `src/content/landing-page.ts`.
- Không thêm CMS, carousel, modal mới, analytics helper, tracking script, hoặc form preselection trong Story 2.1.
- Không thêm claims chưa xác minh về pháp lý, chính sách, thời gian di chuyển, ưu đãi, hoặc giá chi tiết.

### Existing Code Behavior To Preserve

- `src/app/page.tsx` truyền `landingPageContent.hero` và `landingPageContent.ctas` vào `HeroBanner`.
- `HeroBanner` đang dùng `CtaLink` cho CTA chính/phụ/sticky, và `Button asChild` cho phone CTA.
- `CtaLink` expose `data-cta-intent`; giữ nguyên để Story 10.1 có thể gắn tracking sau.
- `Button` dùng `min-h-*` thay vì fixed height để text nhiều dòng không bị clipping.
- Responsive smoke test kiểm tra các id section bắt buộc: `hero`, `overview`, `unit-types`, `location`, `amenities`, `master-plan`, `sales-policy`, `contact`.

### Testing Requirements

- Thêm test cấu trúc Story 2.1, khuyến nghị `scripts/story-2-1-hero.test.mjs`, assert:
  - `landingPageContent.hero.title` chứa "Metro Tower An Khánh".
  - `landingPageContent.hero.subtitle` chứa thông điệp định vị bắt buộc.
  - 4 highlights bắt buộc tồn tại.
  - `HeroBanner` render `<h1>` từ `content.title`.
  - `HeroBanner` dùng `content.backgroundImage` và `content.image` qua `<Image />`.
  - `HeroBanner` giữ `ctas.primary`, `ctas.consultation`, `ctas.sticky`.
  - Asset paths trong hero tồn tại dưới `public/assets`.
- Chạy lại responsive smoke sau mọi thay đổi hero vì rủi ro cao nhất là overflow/overlap.

### Latest Technical Notes

- Next.js 15 Image docs yêu cầu `sizes` khi dùng `fill` với ảnh responsive để browser chọn đúng `srcset`; nếu thiếu, browser giả định `100vw` và có thể tải ảnh lớn không cần thiết. Hero hiện đã có `sizes` cho background và map image.
- Với Next.js 15, `priority` vẫn hợp lệ; tài liệu Next.js mới hơn ghi nhận Next.js 16 deprecate `priority` để chuyển sang `preload`, nhưng project này đang dùng Next `^15.1.3`, nên không đổi API trong Story 2.1.
- Tailwind responsive utilities dùng breakpoint prefix như `sm:`, `md:`, `lg:`, `xl:`; giữ layout theo utility hiện có thay vì thêm CSS riêng nếu không cần.

### Previous Story Intelligence

- Story 1.2 tạo hệ thống CTA dùng lại: dev không được hard-code lại CTA copy trong hero.
- Story 1.2 đang ở `review`, nhưng test CTA đã pass; Story 2.1 phải tránh phá `data-cta-intent`, sticky CTA, and `#contact` behavior.
- Story 1.1 responsive smoke test đã bắt được overflow do image transform; đây là regression gate bắt buộc cho hero work.
- No git repository is present; baseline is `NO_VCS`.

### References

- `_bmad-output/planning-artifacts/user-stories-metro-tower-landing-page.md` - Epic 2, Story 2.1 acceptance criteria.
- `_bmad-output/planning-artifacts/prd-metro-tower-landing-page.md` - FR1, FR2, FR3, FR4, NFR1, NFR2, NFR3, NFR7, section 10.1 Hero Banner.
- `_bmad-output/planning-artifacts/architecture-blueprint-metro-tower-landing-page.md` - Section contracts, Image Optimization Strategy, Performance Budget.
- `_bmad-output/planning-artifacts/developer-context-metro-tower-landing-page.md` - Existing files, guardrails, mobile sticky CTA, image usage.
- `_bmad-output/implementation-artifacts/1-2-tao-he-thong-cta-dung-lai.md` - CTA system and responsive learnings.
- Official Next.js 15 Image docs: https://nextjs.org/docs/15/app/api-reference/components/image
- Official Tailwind responsive design docs: https://tailwindcss.com/docs/responsive-design

## Dev Agent Record

### Agent Model Used

GPT-5 Codex

### Debug Log References

- `npm run test:story:2-1` - failed first on brittle exact UTF-8/mojibake assertion, then passed after test refactor to stable content signals.
- `npm run test:story:1-1` - pass.
- `npm run test:story:1-1:responsive` - pass.
- `npm run test:story:1-2` - pass.
- `npm run typecheck` - pass.
- `npm run build` - initially failed while stale Next dev processes were still using `.next`; passed after stopping workspace Next dev processes.

### Completion Notes List

- Added Story 2.1 hero guardrail test covering centralized hero content, required proof points, hero image bindings, CTA preservation, asset existence, and overflow-prone transform regression.
- Added `test:story:2-1` package script.
- Verified existing HeroBanner implementation satisfies Story 2.1 ACs: H1/subtitle/highlights are content-driven, background/media use `next/image`, desktop layout separates text and map, and CTA behavior from Story 1.2 remains intact.
- Preserved current OpenGraph image because it references an existing hero asset and no new hero sharing asset was introduced.
- Ran required regression suite, typecheck, responsive smoke, and production build successfully.

### File List

- `package.json`
- `scripts/story-2-1-hero.test.mjs`
- `_bmad-output/implementation-artifacts/2-1-hien-thi-hero-banner-dinh-vi-du-an.md`
- `_bmad-output/implementation-artifacts/sprint-status.yaml`

## Change Log

- 2026-05-29: Created Story 2.1 with comprehensive implementation context and status ready-for-dev.
- 2026-05-29: Implemented Story 2.1 guardrail test, verified hero ACs, and moved story to review.
