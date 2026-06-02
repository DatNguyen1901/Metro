---
title: 'Hoàn thiện landing page MVP đơn giản'
type: 'feature'
created: '2026-06-01'
status: 'done'
baseline_commit: 'NO_VCS'
context:
  - 'docs/Thông tin dự án.md'
  - '_bmad-output/planning-artifacts/prd-metro-tower-landing-page.md'
---

<frozen-after-approval reason="human-owned intent - do not modify unless human renegotiates">

## Intent

**Problem:** Landing page Metro Tower An Khánh đã có khung Hero, CTA, form lead và các section chính, nhưng một số section dưới fold còn mỏng hoặc chưa đủ rõ để demo/triển khai MVP sớm.

**Approach:** Hoàn thiện một pass MVP trên các section Loại căn, Vị trí, Tiện ích, Mặt bằng, Chính sách bán hàng và Form liên hệ bằng dữ liệu đã có, giữ trang đơn giản, responsive, CTA rõ và lead submit qua `/api/leads`.

## Boundaries & Constraints

**Always:** Giữ Next.js App Router, Tailwind, section components hiện tại, content tập trung trong `src/content/landing-page.ts`, CTA đi về `#contact`, form gửi `POST /api/leads`. Nội dung phải bám `docs/Thông tin dự án.md` và các PRD guardrails: chỉ dùng thông tin đã có, đánh dấu đang cập nhật khi thiếu dữ liệu, ưu tiên mobile.

**Ask First:** Nếu cần thêm thư viện mới, thêm CMS/CRM/tracking, tích hợp Google Sheets thật, đổi cấu trúc route, thêm bản đồ ngoài, thêm ảnh/tài sản mới ngoài `public/assets`, hoặc công bố chính sách/giá/pháp lý chưa có nguồn.

**Never:** Không tiếp tục chia nhỏ theo story. Không bịa pháp lý, giá chốt, ưu đãi, thời gian di chuyển, ngân hàng vay, cam kết lợi nhuận, chính sách thanh toán hoặc claim “chính thức”. Không thêm GTM, Meta Pixel, Zalo tracking, booking, thanh toán, đăng nhập.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| MVP_PAGE_SCAN | Người dùng mở landing page trên desktop/mobile | Hero, Tổng quan, Loại căn, Vị trí, Tiện ích, Mặt bằng, Chính sách và Form đều có nội dung đủ để demo, CTA rõ, không section trống | Responsive smoke không báo thiếu section, overflow hoặc clipped text |
| LEAD_SUBMIT | Người dùng gửi form liên hệ hợp lệ | Form POST `/api/leads`, có trạng thái loading/success/error, copy xác nhận rõ tư vấn viên sẽ liên hệ | Nếu API lỗi, hiển thị lỗi retryable; không chỉ log console |
| MISSING_UNVERIFIED_DATA | Chưa có PDF mặt bằng/chính sách/pháp lý/giá chi tiết | Hiển thị “đang cập nhật” hoặc CTA nhận tư vấn/cập nhật, không giả lập file/tải xuống | Guardrail/test/manual copy audit không thấy claim chưa xác minh |

</frozen-after-approval>

## Code Map

- `src/content/landing-page.ts` -- Nguồn dữ liệu cho CTA, unit types, location, amenities, master plan, sales policy.
- `src/components/sections/UnitTypes.tsx` -- Cards loại căn và CTA theo từng loại.
- `src/components/sections/Location.tsx` -- Vị trí, ảnh/sơ đồ, điểm lợi thế khu vực.
- `src/components/sections/Amenities.tsx` -- Nhóm tiện ích và ảnh minh họa.
- `src/components/sections/MasterPlan.tsx` -- Tabs mặt bằng/ảnh plan, zoom modal, CTA mặt bằng.
- `src/components/sections/SalesPolicy.tsx` -- Section chính sách bán hàng dạng thu lead, phải tránh claim chưa duyệt.
- `src/components/sections/ContactForm.tsx` -- Form liên hệ cuối trang, submit `/api/leads`.
- `scripts/story-1-1-responsive-smoke.mjs` -- Responsive smoke cho required IDs, overflow, clipped text.

## Tasks & Acceptance

**Execution:**
- [x] `src/content/landing-page.ts` -- Bổ sung/chuẩn hóa copy MVP cho unit types, location, amenities, master plan, sales policy và contact helper text -- Đảm bảo section đủ nội dung demo nhưng không vượt nguồn.
- [x] `src/components/sections/UnitTypes.tsx` -- Làm cards dễ quét hơn trên mobile/desktop, giữ CTA từng card về form -- Loại căn là section chuyển đổi quan trọng.
- [x] `src/components/sections/Location.tsx` -- Thêm phần context/CTA nhận tư vấn vị trí hoặc cập nhật bản đồ nếu phù hợp, không thêm số phút di chuyển -- Vị trí phải rõ nhưng trung thực.
- [x] `src/components/sections/Amenities.tsx` -- Làm rõ nhóm tiện ích và tầng 5, bảo toàn ảnh qua `next/image` -- Section cần đủ dày cho demo.
- [x] `src/components/sections/MasterPlan.tsx` -- Bổ sung mô tả phân tầng/placeholder nhận mặt bằng nếu thiếu PDF, giữ zoom ảnh hiện có -- Người dùng hiểu cấu trúc tòa nhà mà không cần file giả.
- [x] `src/components/sections/SalesPolicy.tsx` -- Đổi wording tránh “bảng giá đợt 1” như thông tin đã chốt; trình bày nhóm thông tin có thể đăng ký nhận -- Không công bố chính sách chưa xác minh.
- [x] `src/components/sections/ContactForm.tsx` -- Tăng rõ lợi ích sau submit, giữ fields hiện có và `/api/leads` -- Form cuối trang là điểm chuyển đổi chính.
- [x] `scripts/mvp-landing-page.test.mjs` và `package.json` -- Thêm guardrail MVP nếu cần để kiểm copy unsafe, section content, CTA/form route -- Bắt lỗi regressions ngoài story tests hiện có.

**Acceptance Criteria:**
- Given người dùng mở trang trên desktop hoặc mobile, when quét các section chính, then không có section rỗng/sơ sài rõ rệt và CTA đăng ký luôn dẫn tới form hoặc submit lead.
- Given chưa có pháp lý/chính sách/bảng giá chi tiết/PDF, when xem Mặt bằng hoặc Chính sách, then nội dung thể hiện đang cập nhật/nhận tư vấn và không giả file hoặc claim chính thức.
- Given người dùng gửi form hợp lệ, when `/api/leads` trả OK, then form hiển thị xác nhận rõ ràng và reset.
- Given chạy validation, when `test:story:*`, responsive smoke, typecheck và build hoàn tất, then tất cả pass.

## Design Notes

Giữ MVP dạng landing page thực dụng, không redesign toàn bộ. Nên ưu tiên bổ sung copy có cấu trúc, các facts ngắn, CTA rõ và layout card ổn định thay vì thêm animation/phức tạp. Các section operational như chính sách/mặt bằng nên dùng ngôn ngữ “nhận cập nhật/tư vấn” hơn là công bố tài liệu chưa có.

## Verification

**Commands:**
- `npm run test:story:1-1` -- expected: pass
- `npm run test:story:1-1:responsive` -- expected: pass
- `npm run test:story:1-2` -- expected: pass
- `npm run test:story:2-1` -- expected: pass
- `npm run test:story:2-2` -- expected: pass
- `npm run test:story:3-1` -- expected: pass
- `npm run typecheck` -- expected: pass
- `npm run build` -- expected: pass

**Manual checks (if no CLI):**
- Open `http://localhost:3000/` on mobile and desktop widths; confirm no text overlap, CTA sticky does not hide content, and all sections feel demo-ready.

## Suggested Review Order

**Entry Point**

- Page wiring shows the centralized MVP content flow.
  [`page.tsx:17`](../../src/app/page.tsx#L17)

**MVP Content And Claims**

- Centralized content adds MVP section depth and safe CTA data.
  [`landing-page.ts:94`](../../src/content/landing-page.ts#L94)

- Sales policy copy avoids unverified launch-batch claims.
  [`landing-page.ts:141`](../../src/content/landing-page.ts#L141)

**Section Rendering**

- Location renders sourced address/context and centralized CTA.
  [`Location.tsx:43`](../../src/components/sections/Location.tsx#L43)

- Master plan adds floor breakdown with empty-tab guard.
  [`MasterPlan.tsx:26`](../../src/components/sections/MasterPlan.tsx#L26)

- Contact form exposes user benefits while preserving lead submit.
  [`ContactForm.tsx:40`](../../src/components/sections/ContactForm.tsx#L40)

**Guardrails**

- MVP guardrail blocks unsafe claims and checks core wiring.
  [`mvp-landing-page.test.mjs:49`](../../scripts/mvp-landing-page.test.mjs#L49)
