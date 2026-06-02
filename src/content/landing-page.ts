export const landingPageContent = {
  ctas: {
    primary: {
      intent: "primary",
      label: "Nhận bảng giá & mặt bằng",
      href: "#contact",
    },
    consultation: {
      intent: "consultation",
      label: "Tư vấn căn phù hợp",
      href: "#contact",
    },
    floorPlan: {
      intent: "floorPlan",
      label: "Nhận mặt bằng",
      href: "#contact",
    },
    policy: {
      intent: "policy",
      label: "Nhận chính sách",
      href: "#contact",
    },
    location: {
      intent: "location",
      label: "Nhận tư vấn vị trí",
      href: "#contact",
    },
    sticky: {
      intent: "sticky",
      label: "Tư vấn căn phù hợp",
      href: "#contact",
    },
  },
  hero: {
    title: "Metro Tower An Khánh",
    subtitle: "Căn hộ thương mại số lượng giới hạn tại cửa ngõ phía Tây Hà Nội",
    image: "/assets/HeroBanner.png",
    backgroundImage: "/assets/imgi_5_Chung-cu-Metro-Tower-An-khanh.jpg",
    hotline: "0961 223 318",
    highlights: ["207 căn hộ", "Từ 75 triệu/m2", "27 tầng nổi + 2 tầng hầm", "Bàn giao Quý IV/2028"],
  },
  overview: {
    stats: [
      ["Tên dự án", "Metro Tower An Khánh"],
      ["Chủ đầu tư", "Công ty cổ phần Confitex Tây Hà Nội"],
      ["Vị trí", "Khu đất C3, phân khu đô thị S3, Sơn Đồng - An Khánh, Hà Nội"],
      ["Loại hình", "Căn hộ thương mại, nhà ở, shophouse"],
      ["Quy mô", "27 tầng nổi, 2 tầng hầm, 5 tầng khối đế"],
      ["Số lượng", "207 căn hộ"],
      ["Giá bán kế hoạch", "Giá bán kế hoạch từ 75 triệu/m2"],
      ["Dự kiến bàn giao", "Quý IV/2028"],
    ] satisfies Array<[string, string]>,
  },
  unitTypes: {
    summary: "Các loại căn được trình bày theo diện tích và công năng đã có trong tài liệu dự án. Giá chi tiết theo từng căn sẽ được tư vấn khi có bảng cập nhật.",
    items: [
      {
        label: "1PN",
        area: "44-52m2",
        layout: "1 phòng ngủ, 1 WC, phòng khách, bếp, 1 ban công",
        audience: "Người độc thân, cặp vợ chồng trẻ",
        status: "Nhận bảng giá",
      },
      {
        label: "2PN",
        area: "67-75m2",
        layout: "2 phòng ngủ, 2 WC, phòng khách, bếp, 2 ban công",
        audience: "Gia đình trẻ",
        status: "Nhận bảng giá",
      },
      {
        label: "3PN",
        area: "96-100m2",
        layout: "3 phòng ngủ, 2 WC, phòng khách, bếp, 2 ban công",
        audience: "Gia đình 2-3 thế hệ",
        status: "Nhận bảng giá",
      },
      {
        label: "4PN",
        area: "116-120m2",
        layout: "4 phòng ngủ, 3 WC, 2 phòng master, 2 ban công",
        audience: "Căn góc cao cấp, gia đình cần không gian rộng",
        status: "Nhận bảng giá",
      },
      {
        label: "Penthouse/Duplex",
        area: "Đang cập nhật",
        layout: "Đang cập nhật",
        audience: "Đang cập nhật",
        status: "Nhận thông tin cập nhật",
      },
    ],
  },
  location: {
    address: "Khu đất C3, phân khu đô thị S3, Sơn Đồng - An Khánh, Hà Nội",
    summary:
      "Metro Tower An Khánh nằm tại cửa ngõ phía Tây Hà Nội, trong khu vực có tốc độ phát triển đô thị nhanh và hưởng lợi từ định hướng hạ tầng mới.",
    image: "/assets/imgi_100_Chung-cu-Metro-Tower-An-khanh-1024x722.jpg",
    points: [
      "Cửa ngõ phía Tây Hà Nội, khu vực phát triển đô thị nhanh.",
      "Hưởng lợi từ các quy hoạch đồng bộ và hạ tầng giao thông mới của thành phố Hà Nội.",
      "Hưởng lợi từ định hướng hạ tầng và quy hoạch mới.",
    ],
  },
  amenities: {
    featured: {
      title: "Tầng 5 tiện ích tập trung",
      description: "Tài liệu dự án ghi nhận tầng 5 là khu tiện ích tập trung với bể bơi, phòng gym và khu sinh hoạt cộng đồng.",
    },
    groups: [
      ["Thương mại - dịch vụ", "Khối đế thương mại, F&B, bán lẻ, dịch vụ cư dân."],
      ["Sức khỏe - cộng đồng", "Bể bơi, phòng gym, khu sinh hoạt cộng đồng tại tầng 5."],
      ["Văn phòng", "Tầng 3-4 bố trí khu văn phòng cho thuê."],
      ["Vận hành - đỗ xe", "2 tầng hầm, bãi đỗ xe thông minh và hệ thống kỹ thuật."],
    ] satisfies Array<[string, string]>,
    images: [
      "/assets/imgi_18_671272562_122104664426809588_5817896350.jpg",
      "/assets/imgi_31_670708399_122104435154809588_8121759026.jpg",
      "/assets/imgi_42_669868914_122102167112809588_4306529453.jpg",
    ],
  },
  masterPlan: {
    summary: "Cơ cấu tòa nhà được phân bổ từ 2 tầng hầm đến tầng 27, giúp khách hàng nhanh chóng hình dung mật độ và công năng từng cụm tầng.",
    floors: [
      ["2 tầng hầm", "Khu đỗ xe thông minh và hệ thống kỹ thuật"],
      ["Tầng 1", "Sảnh đón cư dân và tiện ích dịch vụ"],
      ["Tầng 2", "Thương mại và dịch vụ bán lẻ"],
      ["Tầng 3-4", "Văn phòng cho thuê"],
      ["Tầng 5", "Bể bơi, phòng gym, khu sinh hoạt cộng đồng"],
      ["Tầng 6-25", "Tầng căn hộ điển hình, khoảng 10 căn/tầng"],
      ["Tầng 26-27", "Penthouse/Duplex, thông tin chi tiết đang cập nhật"],
    ] satisfies Array<[string, string]>,
    note: "File PDF mặt bằng và bảng giá chi tiết sẽ được gửi khi có tài liệu được duyệt.",
    tabs: [
      { label: "Tổng thể", image: "/assets/imgi_97_668655063_122102314778809588_5232364378.jpg" },
      { label: "Mặt bằng 1PN", image: "/assets/imgi_80_668655063_122102314778809588_5232364378.jpg" },
      { label: "Mặt bằng 2PN", image: "/assets/imgi_79_670393910_122102314742809588_3659373177.jpg" },
      { label: "Mặt bằng 3PN", image: "/assets/imgi_78_670417151_122102314712809588_7053603021.jpg" },
    ],
  },
  salesPolicy: {
    intro:
      "Chính sách bán hàng, pháp lý chi tiết, tiến độ thanh toán và ưu đãi mở bán chưa được công bố như thông tin chính thức trên landing page. Khách hàng có thể để lại thông tin để nhận cập nhật khi có tài liệu được duyệt.",
    items: ["Bảng giá cập nhật", "Tiến độ thanh toán", "Chính sách vay", "Ưu đãi mở bán", "Hồ sơ pháp lý"],
  },
  contact: {
    benefits: ["Nhận bảng giá và mặt bằng khi có bản cập nhật", "Tư vấn loại căn phù hợp nhu cầu", "Nhận chính sách bán hàng khi được duyệt"],
  },
};

export type LandingPageContent = typeof landingPageContent;
