---
title: "User Stories - Landing Page Metro Tower An Khánh"
status: draft
created: 2026-05-28
updated: 2026-05-28
owner: "John - Product Manager"
related_prd: "_bmad-output/planning-artifacts/prd-metro-tower-landing-page.md"
project: "Metro Tower An Khánh"
---

# User Stories - Landing Page Metro Tower An Khánh

## Epic 1: Nền tảng landing page và điều hướng chuyển đổi

### Story 1.1: Thiết lập cấu trúc trang responsive

Là khách truy cập, tôi muốn xem landing page mượt trên desktop và mobile để có thể đọc thông tin dự án trên mọi thiết bị.

Acceptance Criteria:

- Trang có layout một trang gồm đủ các section: Hero, Tổng quan, Loại căn/Bảng giá, Vị trí, Tiện ích, Mặt bằng tầng, Chính sách bán hàng, Form đăng ký.
- Layout không bị tràn ngang trên mobile.
- Text trong button, card và form không bị chồng lấn.
- Navigation hoặc CTA có thể đưa người dùng tới các section chính.

### Story 1.2: Tạo hệ thống CTA dùng lại

Là khách hàng quan tâm, tôi muốn thấy các nút hành động rõ ràng để biết bước tiếp theo là nhận bảng giá, mặt bằng hoặc tư vấn.

Acceptance Criteria:

- Có CTA chính "Nhận bảng giá & mặt bằng".
- Có CTA phụ theo ngữ cảnh: "Tư vấn căn phù hợp", "Nhận mặt bằng", "Nhận chính sách".
- CTA trong từng section cuộn tới form hoặc mở form đăng ký.
- Trên mobile có CTA sticky ở cạnh dưới màn hình.

## Epic 2: Hero Banner

### Story 2.1: Hiển thị Hero Banner định vị dự án

Là khách truy cập lần đầu, tôi muốn hiểu ngay Metro Tower An Khánh là dự án gì để quyết định có tiếp tục xem trang hay không.

Acceptance Criteria:

- Hero hiển thị H1 "Metro Tower An Khánh".
- Hero hiển thị thông điệp "Căn hộ thương mại số lượng giới hạn tại cửa ngõ phía Tây Hà Nội".
- Hero hiển thị các điểm nổi bật: 207 căn hộ, từ 75 triệu/m2, 27 tầng nổi + 2 tầng hầm, bàn giao Quý IV/2028.
- Hero có hình nền hoặc khối media có thể thay bằng ảnh phối cảnh chính thức.

### Story 2.2: Thu lead nhanh từ Hero

Là khách hàng có nhu cầu nhanh, tôi muốn có cách đăng ký ngay ở đầu trang để không phải tìm form cuối trang.

Acceptance Criteria:

- Trên desktop, Hero có form nhanh hoặc khối CTA nổi bật.
- Trên mobile, Hero có CTA rõ để mở/cuộn tới form.
- Form nhanh không yêu cầu quá 4 trường.
- Sau khi gửi thành công, người dùng thấy thông báo xác nhận.

## Epic 3: Tổng quan dự án

### Story 3.1: Hiển thị thông số tổng quan dạng dễ quét

Là khách hàng đang đánh giá dự án, tôi muốn xem các thông tin cốt lõi ở dạng ngắn gọn để nhanh chóng kiểm tra độ phù hợp.

Acceptance Criteria:

- Section hiển thị tên dự án, chủ đầu tư, vị trí, loại hình, quy mô, số lượng căn, giá dự kiến và bàn giao.
- Desktop hiển thị dạng bảng hoặc grid card.
- Mobile hiển thị card xếp dọc dễ đọc.
- Thông tin giá ghi là "giá bán kế hoạch từ 75 triệu/m2" hoặc "giá dự kiến từ 75 triệu/m2", không ghi như giá chốt cuối cùng.

## Epic 4: Loại căn và bảng giá

### Story 4.1: Hiển thị danh sách loại căn hộ

Là khách hàng mua nhà, tôi muốn xem các loại căn theo diện tích và công năng để xác định căn phù hợp với nhu cầu gia đình.

Acceptance Criteria:

- Hiển thị card cho 1PN, 2PN, 3PN, 4PN và Penthouse/Duplex.
- Mỗi card có diện tích, công năng và đối tượng phù hợp.
- 1PN hiển thị 44-52m2.
- 2PN hiển thị 67-75m2.
- 3PN hiển thị 96-100m2.
- 4PN hiển thị 116-120m2.
- Penthouse/Duplex hiển thị trạng thái "đang cập nhật" nếu chưa có diện tích chính thức.

### Story 4.2: CTA theo từng loại căn

Là khách hàng quan tâm một loại căn cụ thể, tôi muốn đăng ký nhận thông tin đúng loại căn đó để tư vấn viên phản hồi chính xác hơn.

Acceptance Criteria:

- Mỗi card loại căn có CTA riêng.
- Khi click CTA, form nhận biết hoặc hiển thị loại căn đã chọn nếu stack hỗ trợ state.
- Nếu không có state, CTA cuộn tới form và người dùng có thể chọn loại căn thủ công.
- Event click CTA loại căn được định danh riêng cho tracking.

## Epic 5: Vị trí

### Story 5.1: Trình bày vị trí dự án

Là khách hàng, tôi muốn biết dự án nằm ở đâu và lợi thế khu vực là gì để đánh giá tính phù hợp khi ở hoặc đầu tư.

Acceptance Criteria:

- Section hiển thị địa chỉ: Khu đất C3, phân khu đô thị S3, Sơn Đồng - An Khánh, Hà Nội.
- Section giải thích vị trí cửa ngõ phía Tây Hà Nội.
- Nội dung nhấn mạnh khu vực có tốc độ phát triển đô thị nhanh và hưởng lợi từ hạ tầng mới.
- Không hiển thị số phút di chuyển nếu chưa có dữ liệu xác minh.

### Story 5.2: Khu vực bản đồ hoặc sơ đồ kết nối

Là khách truy cập, tôi muốn xem bản đồ hoặc sơ đồ kết nối để hiểu trực quan vị trí dự án.

Acceptance Criteria:

- Có khu vực dành cho bản đồ hoặc ảnh sơ đồ kết nối.
- Nếu chưa có tài sản, hiển thị placeholder chuyên nghiệp, không để khoảng trắng lỗi.
- Placeholder có CTA nhận tư vấn vị trí hoặc cập nhật bản đồ.

## Epic 6: Tiện ích

### Story 6.1: Nhóm tiện ích theo cụm trải nghiệm

Là khách hàng mua để ở, tôi muốn hiểu tiện ích phục vụ đời sống hàng ngày như thế nào thay vì chỉ xem danh sách dài.

Acceptance Criteria:

- Tiện ích được nhóm thành: thương mại - dịch vụ, văn phòng, sức khỏe - cộng đồng, vận hành - đỗ xe.
- Mỗi nhóm có mô tả ngắn và danh sách tiện ích liên quan.
- Section có thể dùng icon hoặc ảnh minh họa.
- Nội dung không phóng đại ngoài thông tin nguồn.

### Story 6.2: Làm nổi bật tầng 5 tiện ích tập trung

Là khách hàng quan tâm chất lượng sống, tôi muốn biết điểm nhấn tiện ích chính của tòa nhà để ghi nhớ giá trị khác biệt.

Acceptance Criteria:

- Section có block riêng cho tầng 5.
- Block tầng 5 nêu bể bơi, phòng gym và khu sinh hoạt cộng đồng.
- Block này nổi bật hơn các tiện ích phụ nhưng không phá vỡ nhịp trang.

## Epic 7: Mặt bằng tầng

### Story 7.1: Hiển thị cơ cấu phân tầng tòa nhà

Là khách hàng, tôi muốn hiểu tòa nhà được phân bổ công năng ra sao để đánh giá mật độ sống và tiện ích.

Acceptance Criteria:

- Hiển thị 2 tầng hầm là khu đỗ xe thông minh và kỹ thuật.
- Hiển thị tầng 1 là sảnh đón cư dân và tiện ích dịch vụ.
- Hiển thị tầng 2 là thương mại và bán lẻ.
- Hiển thị tầng 3-4 là văn phòng cho thuê.
- Hiển thị tầng 5 là tiện ích tập trung.
- Hiển thị tầng 6-25 là tầng căn hộ điển hình.
- Hiển thị tầng 26-27 là Penthouse/Duplex.

### Story 7.2: Nhấn mạnh mật độ khoảng 10 căn/tầng

Là khách hàng quan tâm môi trường sống, tôi muốn thấy mật độ căn hộ để đánh giá sự thoáng và riêng tư.

Acceptance Criteria:

- Section mặt bằng nêu rõ tầng 6-25 có khoảng 10 căn/tầng.
- Thông tin được trình bày như một điểm nhấn riêng.
- CTA "Nhận mặt bằng chi tiết" xuất hiện trong section.
- Nếu chưa có PDF mặt bằng, CTA mở form thay vì tải file giả.

## Epic 8: Chính sách bán hàng

### Story 8.1: Tạo section nhận chính sách bán hàng

Là khách hàng quan tâm mua căn hộ, tôi muốn đăng ký nhận chính sách mới nhất để không bỏ lỡ bảng giá, tiến độ thanh toán và ưu đãi khi có.

Acceptance Criteria:

- Section có tiêu đề "Nhận chính sách bán hàng Metro Tower An Khánh mới nhất".
- Section liệt kê các nhóm thông tin có thể nhận: bảng giá, tiến độ thanh toán, chính sách vay, ưu đãi mở bán, hồ sơ pháp lý.
- Nội dung ghi rõ chính sách sẽ được tư vấn theo từng thời điểm mở bán.
- Không hiển thị cam kết lợi nhuận hoặc ưu đãi chưa xác minh.

### Story 8.2: CTA nhận chính sách

Là khách hàng muốn mua hoặc đầu tư, tôi muốn để lại thông tin ngay tại section chính sách để được tư vấn.

Acceptance Criteria:

- Section có CTA "Nhận chính sách mới nhất".
- CTA cuộn tới form hoặc mở form.
- Form có option nhu cầu "Nhận chính sách bán hàng".

## Epic 9: Form đăng ký

### Story 9.1: Xây dựng form đăng ký lead

Là khách hàng, tôi muốn gửi thông tin liên hệ nhanh để nhận bảng giá, mặt bằng hoặc tư vấn loại căn.

Acceptance Criteria:

- Form có các trường: họ tên, số điện thoại, loại căn quan tâm, nhu cầu tư vấn.
- Họ tên và số điện thoại là bắt buộc.
- Loại căn quan tâm có các lựa chọn: 1PN, 2PN, 3PN, 4PN, Penthouse/Duplex, Shophouse, Chưa xác định.
- Nhu cầu tư vấn có các lựa chọn: nhận bảng giá, nhận mặt bằng, nhận chính sách, mua để ở, đầu tư, tư vấn vay.

### Story 9.2: Validate và trạng thái form

Là khách hàng, tôi muốn biết form đã gửi thành công hay lỗi gì để không phải đoán.

Acceptance Criteria:

- Nếu thiếu trường bắt buộc, form hiển thị lỗi cạnh trường.
- Số điện thoại phải có validation cơ bản.
- Khi đang gửi, button có trạng thái loading hoặc disabled.
- Khi gửi thành công, hiển thị thông báo cảm ơn rõ ràng.
- Khi gửi lỗi, hiển thị thông báo lỗi có thể thử lại.

## Epic 10: Tracking và kiểm thử chuyển đổi

### Story 10.1: Gắn hook tracking cho CTA và form

Là đội marketing, tôi muốn đo các hành vi chính để đánh giá hiệu quả landing page.

Acceptance Criteria:

- Có event cho click CTA Hero.
- Có event cho click CTA từng loại căn.
- Có event cho click nhận mặt bằng.
- Có event cho click nhận chính sách.
- Có event cho submit form thành công.
- Có event cho click sticky CTA mobile.

### Story 10.2: Kiểm thử responsive và nội dung

Là Product Manager, tôi muốn đảm bảo trang không lỗi hiển thị và không công bố thông tin chưa xác minh trước khi bàn giao.

Acceptance Criteria:

- Kiểm tra desktop và mobile trước khi bàn giao.
- Không có text tràn khỏi button/card/form.
- Không có section trống hoặc ảnh lỗi.
- Các thông tin chưa xác minh hiển thị ở trạng thái "đang cập nhật" hoặc dẫn CTA nhận tư vấn.
- Các CTA đều dẫn tới đúng form hoặc hành động được định nghĩa.

## Developer Notes

- PRD liên quan: `_bmad-output/planning-artifacts/prd-metro-tower-landing-page.md`.
- Dữ liệu có thể hard-code trong phiên bản đầu nếu chưa có CMS, nhưng nên gom vào object/config để dễ cập nhật.
- Không tự tạo số phút di chuyển, chính sách bán hàng, pháp lý hoặc bảng giá chi tiết nếu chưa có nguồn.
- Nếu chưa có backend lead, có thể triển khai form với handler giả, console/log hoặc trạng thái pending theo quyết định kỹ thuật tiếp theo.
