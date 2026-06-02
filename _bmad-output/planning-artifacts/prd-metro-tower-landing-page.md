---
title: "PRD - Landing Page Metro Tower An Khánh"
status: draft
created: 2026-05-28
updated: 2026-05-28
owner: "John - Product Manager"
project: "Metro Tower An Khánh"
source_documents:
  - "docs/Thông tin dự án.md"
  - "_bmad-output/planning-artifacts/lo-trinh-du-an-metro-tower-an-khanh.md"
  - "Analyst UX direction from bmad-agent-analyst session"
---

# PRD - Landing Page Metro Tower An Khánh

## 1. Mục tiêu sản phẩm

Xây dựng một landing page bất động sản cho dự án Metro Tower An Khánh nhằm giới thiệu thông tin dự án, làm rõ giá trị nổi bật, hỗ trợ khách hàng chọn loại căn phù hợp và thu thập lead đăng ký tư vấn.

Landing page cần lấy cảm hứng từ cấu trúc landing page bất động sản cao cấp đã tham khảo, nhưng định vị riêng cho Metro Tower An Khánh: nguồn cung giới hạn, căn hộ đô thị phía Tây Hà Nội, thông tin rõ ràng, dễ chuyển đổi.

## 2. Bối cảnh và vấn đề cần giải quyết

Khách hàng truy cập landing page bất động sản thường muốn biết nhanh:

- Dự án là gì, ở đâu, do ai phát triển.
- Giá dự kiến và loại căn phù hợp với nhu cầu.
- Vị trí có lợi thế gì.
- Tiện ích và mặt bằng có đáng quan tâm không.
- Làm sao nhận bảng giá, mặt bằng, chính sách bán hàng.

Tài liệu hiện có đã có thông tin nền tảng nhưng còn thiếu một số dữ liệu cần xác minh như pháp lý, chính sách bán hàng, bản đồ kết nối chi tiết, hình ảnh phối cảnh chính thức, mặt bằng PDF và bảng giá theo từng loại căn. PRD này yêu cầu giao diện phải xử lý các khoảng trống đó bằng nội dung trung thực, có trạng thái "đang cập nhật" hoặc CTA nhận tư vấn thay vì tự công bố thông tin chưa duyệt.

## 3. Người dùng mục tiêu

### 3.1 Người mua để ở

Khách hàng cá nhân hoặc gia đình tìm căn hộ tại khu Tây Hà Nội, quan tâm diện tích, công năng, tiện ích, mật độ cư dân, thời gian bàn giao và môi trường sống.

### 3.2 Nhà đầu tư

Khách hàng quan tâm nguồn cung giới hạn 207 căn, khu vực Sơn Đồng - An Khánh, giá dự kiến từ 75 triệu/m2 và tiềm năng phát triển đô thị phía Tây Hà Nội.

### 3.3 Khách hàng cần tư vấn nhanh

Người đã có nhu cầu cụ thể, muốn nhận bảng giá, mặt bằng, chính sách bán hàng hoặc lịch tư vấn.

## 4. Định vị và thông điệp

Thông điệp chính:

> Metro Tower An Khánh - căn hộ thương mại số lượng giới hạn tại cửa ngõ phía Tây Hà Nội.

Các trụ cột truyền thông:

- Chỉ 207 căn hộ.
- Quy mô 27 tầng nổi, 2 tầng hầm.
- Giá bán kế hoạch từ 75 triệu/m2.
- Mật độ khoảng 10 căn/tầng tại tầng căn hộ điển hình.
- Diện tích căn hộ từ 44m2 đến 120m2.
- Tầng 5 là tầng tiện ích tập trung.
- Định hướng tiêu chuẩn xanh EDGE.
- Dự kiến bàn giao Quý IV/2028.

## 5. Phạm vi phiên bản đầu

### Trong phạm vi

- Landing page một trang, responsive desktop và mobile.
- Các section: Hero Banner, Tổng quan, Loại căn/Bảng giá, Vị trí, Tiện ích, Mặt bằng tầng, Chính sách bán hàng, Form đăng ký.
- CTA lặp lại theo ngữ cảnh: nhận bảng giá, nhận mặt bằng, nhận chính sách, tư vấn căn phù hợp.
- Form đăng ký lead.
- Nội dung dự án dựa trên tài liệu đã cung cấp.
- Trạng thái xử lý dữ liệu chưa có: "đang cập nhật", "nhận thông tin khi có chính sách mới".

### Ngoài phạm vi

- Tích hợp CRM thật.
- Tích hợp thanh toán, booking online hoặc đặt cọc.
- Công bố pháp lý, chính sách bán hàng hoặc bảng giá chi tiết khi chưa có nguồn xác minh.
- Dashboard quản trị nội dung.
- Tính năng đăng nhập người dùng.

## 6. Luồng trải nghiệm chính

1. Khách truy cập landing page từ quảng cáo hoặc link trực tiếp.
2. Hero cho khách hiểu ngay dự án, vị trí, mức giá dự kiến và nguồn cung giới hạn.
3. Khách xem tổng quan để kiểm tra các thông số cốt lõi.
4. Khách xem loại căn để xác định sản phẩm phù hợp.
5. Khách xem vị trí, tiện ích và mặt bằng để đánh giá giá trị sống.
6. Khách xem chính sách bán hàng ở trạng thái nhận thông tin cập nhật.
7. Khách gửi form để nhận bảng giá, mặt bằng hoặc tư vấn.

## 7. Functional Requirements

### Hero Banner

FR1: Hệ thống phải hiển thị section Hero ở đầu trang với tên dự án, định vị ngắn, 4 điểm nổi bật và CTA chính.

FR2: Hero phải có CTA chính "Nhận bảng giá & mặt bằng" và CTA phụ "Tư vấn căn phù hợp".

FR3: Hero phải hiển thị form nhanh trên desktop hoặc khu vực CTA nổi bật trên mobile.

FR4: Hero phải hỗ trợ hình ảnh nền/render dự án, với fallback nếu chưa có ảnh chính thức.

### Tổng quan dự án

FR5: Hệ thống phải hiển thị các thông số tổng quan gồm tên dự án, chủ đầu tư, vị trí, loại hình sản phẩm, quy mô, số lượng căn hộ, giá dự kiến và thời gian bàn giao.

FR6: Tổng quan phải được trình bày dạng bảng/card dễ quét trên desktop và mobile.

### Loại căn và bảng giá

FR7: Hệ thống phải hiển thị các loại căn 1PN, 2PN, 3PN, 4PN và Penthouse/Duplex.

FR8: Mỗi loại căn phải hiển thị diện tích, công năng, đối tượng phù hợp và CTA nhận thông tin riêng.

FR9: Với dữ liệu chưa có như giá theo từng căn hoặc thông tin Penthouse chi tiết, hệ thống phải hiển thị trạng thái "đang cập nhật" hoặc CTA nhận tư vấn.

### Vị trí

FR10: Hệ thống phải hiển thị địa chỉ dự án: Khu đất C3, phân khu đô thị S3, Sơn Đồng - An Khánh, Hà Nội.

FR11: Section vị trí phải giải thích lợi thế cửa ngõ phía Tây Hà Nội và khu vực phát triển đô thị nhanh.

FR12: Section vị trí phải có khu vực dành cho bản đồ hoặc ảnh sơ đồ kết nối, với fallback placeholder nếu chưa có tài sản thiết kế.

### Tiện ích

FR13: Hệ thống phải nhóm tiện ích thành các cụm: thương mại - dịch vụ, văn phòng, sức khỏe - cộng đồng, vận hành - đỗ xe.

FR14: Section tiện ích phải làm nổi bật tầng 5 là tầng tiện ích tập trung gồm bể bơi, phòng gym và khu sinh hoạt cộng đồng.

### Mặt bằng tầng

FR15: Hệ thống phải hiển thị cơ cấu phân tầng từ 2 tầng hầm đến tầng 27.

FR16: Section mặt bằng phải làm nổi bật tầng 6-25 là tầng căn hộ điển hình với khoảng 10 căn/tầng.

FR17: Hệ thống phải có CTA tải/nhận mặt bằng chi tiết, nhưng không giả lập file PDF nếu tài sản chưa tồn tại.

### Chính sách bán hàng

FR18: Hệ thống phải hiển thị section chính sách bán hàng dưới dạng nhận thông tin cập nhật.

FR19: Section chính sách phải liệt kê các nhóm thông tin khách hàng có thể đăng ký nhận: bảng giá, tiến độ thanh toán, chính sách vay, ưu đãi mở bán, hồ sơ pháp lý.

FR20: Section chính sách không được hiển thị cam kết ưu đãi, lợi nhuận hoặc điều kiện vay khi chưa có dữ liệu xác minh.

### Form đăng ký

FR21: Hệ thống phải cung cấp form đăng ký gồm họ tên, số điện thoại, loại căn quan tâm và nhu cầu tư vấn.

FR22: Form phải validate các trường bắt buộc trước khi gửi.

FR23: Sau khi gửi form thành công, hệ thống phải hiển thị thông báo xác nhận rõ ràng.

FR24: Trên mobile, hệ thống phải có CTA sticky giúp khách mở form hoặc cuộn tới form.

## 8. Non-Functional Requirements

NFR1: Landing page phải responsive tốt trên desktop, tablet và mobile.

NFR2: Nội dung trên mobile không được bị chồng lấn, tràn khỏi button/card/form.

NFR3: Thời gian tải trang cảm nhận phải nhanh; hình ảnh cần có kích thước tối ưu và lazy loading cho nội dung bên dưới hero.

NFR4: CTA chính phải luôn dễ nhận biết và xuất hiện ở các điểm chuyển đổi quan trọng.

NFR5: Form phải có trạng thái lỗi, loading và thành công.

NFR6: Nội dung giá, pháp lý, chính sách và tiến độ phải có khả năng cập nhật mà không làm sai thông tin nếu dữ liệu chưa được duyệt.

NFR7: Giao diện phải tạo cảm giác bất động sản cao cấp nhưng thực dụng, tránh layout marketing rườm rà hoặc quá nhiều nội dung khó quét.

NFR8: Màu sắc, typography và khoảng cách phải nhất quán trong toàn trang.

NFR9: Các nút CTA phải đạt kích thước chạm phù hợp trên mobile.

NFR10: Form không được yêu cầu quá nhiều trường trong phiên bản đầu.

## 9. Content Requirements

### Nội dung bắt buộc

- Metro Tower An Khánh.
- Chủ đầu tư: Công ty cổ phần Confitex Tây Hà Nội.
- Loại hình: căn hộ thương mại, nhà ở, shophouse.
- Quy mô: 27 tầng nổi, 2 tầng hầm.
- Số lượng căn hộ: 207 căn.
- Giá bán kế hoạch: từ 75 triệu/m2.
- Thời gian thực hiện: 2025-2028.
- Dự kiến bàn giao: Quý IV/2028.
- Vị trí: Khu đất C3, phân khu đô thị S3, Sơn Đồng - An Khánh, Hà Nội.
- Loại căn: 1PN, 2PN, 3PN, 4PN, Penthouse/Duplex.
- Tiện ích: bể bơi, phòng gym, khu sinh hoạt cộng đồng, thương mại dịch vụ, văn phòng, đỗ xe thông minh.
- Thiết kế: định hướng EDGE, ban công/logia, hành lang giữa, lõi thang máy trung tâm.

### Nội dung cần đánh dấu chưa xác minh

- Pháp lý chi tiết.
- Chính sách bán hàng.
- Tiến độ thanh toán.
- Ngân hàng hỗ trợ vay.
- Ưu đãi mở bán.
- File mặt bằng PDF.
- Bản đồ kết nối theo số phút di chuyển.
- Hình ảnh phối cảnh chính thức.

## 10. Section Specification

### 10.1 Hero Banner

Mục tiêu: thuyết phục khách ở 5 giây đầu.

Nội dung:

- H1: Metro Tower An Khánh.
- Subheadline: Căn hộ thương mại số lượng giới hạn tại cửa ngõ phía Tây Hà Nội.
- Proof points: 207 căn, từ 75 triệu/m2, 27 tầng nổi + 2 tầng hầm, bàn giao Quý IV/2028.
- CTA chính và CTA phụ.

### 10.2 Tổng quan

Mục tiêu: tăng niềm tin bằng dữ liệu rõ.

Hiển thị dạng bảng/card gồm các thông số chính của dự án.

### 10.3 Loại căn/Bảng giá

Mục tiêu: giúp khách tự phân loại nhu cầu.

Hiển thị card theo từng loại căn. CTA mỗi card dẫn tới form với nhu cầu được chọn trước nếu khả thi.

### 10.4 Vị trí

Mục tiêu: chứng minh lợi thế khu vực.

Không được tự bịa thời gian di chuyển. Chỉ dùng các câu có căn cứ hoặc nội dung chung: cửa ngõ phía Tây, khu vực phát triển nhanh, hưởng lợi từ hạ tầng mới.

### 10.5 Tiện ích

Mục tiêu: hình dung đời sống và vận hành trong tòa nhà.

Nội dung chia nhóm, nhấn mạnh tầng 5.

### 10.6 Mặt bằng tầng

Mục tiêu: làm rõ cấu trúc tòa và mật độ căn hộ.

Hiển thị timeline hoặc diagram phân tầng.

### 10.7 Chính sách bán hàng

Mục tiêu: tạo lead từ nhu cầu nhận thông tin.

Không công bố thông tin chưa có. CTA chính là nhận chính sách mới nhất.

### 10.8 Form đăng ký

Mục tiêu: chuyển đổi.

Form ngắn, rõ lợi ích sau khi gửi.

## 11. Analytics and Conversion Events

EV1: Click CTA Hero - Nhận bảng giá & mặt bằng.

EV2: Click CTA loại căn.

EV3: Click CTA nhận mặt bằng.

EV4: Click CTA nhận chính sách.

EV5: Submit form thành công.

EV6: Click sticky CTA trên mobile.

EV7: Scroll tới từng section chính.

## 12. Success Metrics

- Tỷ lệ click CTA chính.
- Tỷ lệ submit form.
- Tỷ lệ khách chọn loại căn cụ thể.
- Tỷ lệ cuộn đến section loại căn và form cuối trang.
- Tỷ lệ lỗi form.

Counter-metrics:

- Tỷ lệ thoát ở hero cao.
- Tỷ lệ form abandon cao.
- Lead thiếu số điện thoại hợp lệ.

## 13. Open Questions

OQ1: Có ảnh phối cảnh chính thức hoặc video dự án chưa?

OQ2: Có file mặt bằng tầng điển hình và mặt bằng từng loại căn chưa?

OQ3: Chính sách bán hàng và tiến độ thanh toán đã được duyệt chưa?

OQ4: Có quy định pháp lý/compliance nào về nội dung quảng cáo dự án này không?

OQ5: Form lead sẽ gửi về đâu: email, Google Sheet, CRM hay API?

OQ6: Landing page dùng stack nào: static HTML, Next.js, WordPress, hoặc nền tảng khác?

OQ7: Có cần hỗ trợ tracking Google Ads, Meta Pixel hoặc Zalo tracking không?

## 14. Definition of Done

- Landing page có đầy đủ 8 section trong phạm vi.
- Responsive tốt trên mobile và desktop.
- CTA hoạt động và điều hướng tới form hoặc mở form.
- Form validate đúng và có trạng thái thành công/lỗi.
- Nội dung chưa xác minh không bị trình bày như thông tin chính thức.
- Các event tracking cơ bản được gắn hoặc để sẵn hook.
- Developer có thể map từng requirement sang user story tương ứng.
