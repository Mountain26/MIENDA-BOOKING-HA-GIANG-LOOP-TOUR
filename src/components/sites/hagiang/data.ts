const categoryDefinitions = [
  {
    slug: "tour",
    label: "Tour Hà Giang",
    short: "Tour",
    icon: "mountain",
    description: "Những cung đường đáng nhớ, cùng người bản địa.",
    unit: "khách",
  },
  {
    slug: "xe-cabin",
    label: "Xe cabin",
    short: "Xe cabin",
    icon: "bus",
    description: "Ngủ một giấc. Thức dậy giữa miền đá nở hoa.",
    unit: "vé",
  },
  {
    slug: "homestay",
    label: "Homestay",
    short: "Homestay",
    icon: "home",
    description: "Một chốn dừng chân, một câu chuyện vùng cao.",
    unit: "đêm",
  },
  {
    slug: "thue-xe-may",
    label: "Thuê xe máy",
    short: "Xe máy",
    icon: "bike",
    description: "Tự do khám phá, theo nhịp đi của riêng bạn.",
    unit: "ngày",
  },
  {
    slug: "dua-don",
    label: "Xe đưa đón",
    short: "Đưa đón",
    icon: "car",
    description: "Kết nối những điểm đến, nhẹ nhàng từng chặng.",
    unit: "chuyến",
  },
  {
    slug: "combo",
    label: "Combo",
    short: "Combo",
    icon: "package",
    description: "Xe, nơi ở và trải nghiệm trong một hành trình.",
    unit: "khách",
  },
] as const;
export type Category = (typeof categoryDefinitions)[number]["slug"];
export const categories = categoryDefinitions.filter((category) => category.slug !== "tour");
export type Product = {
  slug: string;
  category: Category;
  name: string;
  location: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  tag: string;
  features: string[];
  itinerary: string[];
};
const productDefinitions: Product[] = [
  {
    slug: "loop-3-ngay",
    category: "tour",
    name: "Hà Giang Loop · 3 ngày chạm miền đá",
    location: "Quản Bạ · Đồng Văn · Mèo Vạc",
    description:
      "Đi qua những con đèo ngoạn mục, ngắm dòng Nho Quế và nghỉ tại bản làng. Lịch trình với hướng dẫn viên bản địa.",
    price: 3200000,
    duration: "3 ngày 2 đêm",
    image: "panorama.jpg",
    tag: "Hành trình được yêu thích",
    features: [
      "Hướng dẫn viên bản địa",
      "2 đêm homestay",
      "Bữa ăn theo lịch trình",
      "Nhóm tối đa 8 khách",
    ],
    itinerary: [
      "Ngày 1 · Hà Giang – Cổng trời Quản Bạ – Yên Minh. Làm quen nhịp sống vùng cao.",
      "Ngày 2 · Đồng Văn – Mã Pí Lèng – Mèo Vạc. Dành thời gian ngắm núi và đi bộ nhẹ.",
      "Ngày 3 · Du Già – Hà Giang. Trở về qua những thung lũng yên bình.",
    ],
  },
  {
    slug: "loop-4-ngay",
    category: "tour",
    name: "Đi chậm giữa cao nguyên · 4 ngày",
    location: "Đồng Văn · Lũng Cú · Du Già",
    description:
      "Thêm một ngày để dừng lâu hơn ở những bản làng, những góc núi và những phiên chợ.",
    price: 4500000,
    duration: "4 ngày 3 đêm",
    image: "ha-giang.jpg",
    tag: "Đi chậm, trải nghiệm sâu",
    features: [
      "Lịch trình thư thả",
      "3 đêm homestay",
      "Hướng dẫn viên",
      "Nhóm nhỏ",
    ],
    itinerary: [
      "Ngày 1 · Quản Bạ và Yên Minh.",
      "Ngày 2 · Lũng Cú và phố cổ Đồng Văn.",
      "Ngày 3 · Mã Pí Lèng và Mèo Vạc.",
      "Ngày 4 · Du Già và trở về Hà Giang.",
    ],
  },
  {
    slug: "cabin-ha-noi",
    category: "xe-cabin",
    name: "Cabin đêm Hà Nội → Hà Giang",
    location: "Mỹ Đình → Hà Giang",
    description:
      "Chuyến đêm với cabin riêng, chăn sạch và điểm dừng nghỉ. Chọn điểm đón và khung giờ phù hợp với hành trình.",
    price: 350000,
    duration: "21:00 – 04:00",
    image: "generated/cabin-interior-v2.webp",
    tag: "Chuyến đêm",
    features: ["Cabin đơn", "Điều hòa", "Chăn & nước uống", "Một chiều"],
    itinerary: [
      "20:30 · Có mặt tại điểm đón Mỹ Đình.",
      "21:00 · Khởi hành theo lịch.",
      "04:00 · Đến điểm trả trung tâm Hà Giang.",
    ],
  },
  {
    slug: "limousine-ha-noi",
    category: "xe-cabin",
    name: "Limousine ban ngày · ghế ngả",
    location: "Hà Nội → Hà Giang",
    description:
      "Xe limousine ghế ngả, có điều hòa và nước uống. Xem chặng đi và khung giờ trong từng lựa chọn.",
    price: 300000,
    duration: "07:00 – 13:30",
    image: "generated/limousine-preview.webp",
    tag: "Chuyến sáng",
    features: ["Ghế ngả", "Điều hòa", "Nước uống", "Một chiều"],
    itinerary: [
      "06:30 · Đón tại điểm hẹn.",
      "07:00 · Khởi hành.",
      "13:30 · Đến Hà Giang, thời gian dự kiến.",
    ],
  },
  {
    slug: "nep-nui-house",
    category: "homestay",
    name: "Nếp Núi House",
    location: "Đồng Văn, Hà Giang",
    description:
      "Homestay với nhà gỗ ấm áp, hiên nhìn ra núi và bữa sáng giản dị. Một khoảng nghỉ yên bình giữa miền núi.",
    price: 650000,
    duration: "2 khách · phòng riêng",
    image: "generated/stay-preview.webp",
    tag: "View núi",
    features: [
      "Phòng riêng 2 khách",
      "Bữa sáng",
      "Phòng tắm riêng",
      "Hiên ngắm núi",
    ],
    itinerary: [
      "Nhận phòng từ 14:00.",
      "Bữa sáng từ 07:00 đến 09:00.",
      "Trả phòng trước 11:00.",
    ],
  },
  {
    slug: "hien-may-lodge",
    category: "homestay",
    name: "Hiên Mây Lodge",
    location: "Du Già, Hà Giang",
    description:
      "Mô hình nhà nghỉ bên thung lũng, dành cho những buổi sáng không vội.",
    price: 850000,
    duration: "2 khách · bungalow",
    image: "generated/room-preview.webp",
    tag: "Bữa sáng đi kèm",
    features: [
      "Bungalow riêng",
      "Bữa sáng",
      "Vườn nhỏ",
      "Không gian yên tĩnh",
    ],
    itinerary: [
      "Nhận phòng từ 14:00.",
      "Tản bộ trong bản theo lịch trình tự do.",
      "Trả phòng trước 11:00.",
    ],
  },
  {
    slug: "honda-wave",
    category: "thue-xe-may",
    name: "Honda Wave · gọn nhẹ mỗi cung đường",
    location: "Trung tâm Hà Giang",
    description:
      "Xe số 110cc cho hành trình khám phá. Người lái cần giấy phép phù hợp và kinh nghiệm đi đường núi.",
    price: 180000,
    duration: "24 giờ · xe số",
    image: "generated/motorcycle-preview.webp",
    tag: "Lựa chọn linh hoạt",
    features: [
      "2 mũ bảo hiểm",
      "Áo mưa",
      "Dây chằng hành lý",
      "Kiểm tra xe trước giao",
    ],
    itinerary: [
      "Nhận xe tại điểm hẹn.",
      "Kiểm tra phanh, lốp và đèn cùng nhân viên.",
      "Trả xe sau 24 giờ; nhiên liệu không bao gồm.",
    ],
  },
  {
    slug: "honda-xr",
    category: "thue-xe-may",
    name: "Honda XR 150 · khám phá xa hơn",
    location: "Trung tâm Hà Giang",
    description:
      "Mẫu xe côn tay dành cho người có kinh nghiệm. Chọn ngày nhận, trả và trang bị phù hợp với bạn.",
    price: 450000,
    duration: "24 giờ · xe côn tay",
    image: "generated/trail-bike-preview.webp",
    tag: "Cho người có kinh nghiệm",
    features: ["Mũ bảo hiểm", "Áo mưa", "Baga hành lý", "Kiểm tra kỹ thuật"],
    itinerary: [
      "Nhận và kiểm tra xe tại trung tâm.",
      "Chọn cung đường phù hợp kỹ năng.",
      "Trả xe theo thời gian đã thống nhất.",
    ],
  },
  {
    slug: "dua-don-noi-bai",
    category: "dua-don",
    name: "Nội Bài → Hà Giang · xe riêng 7 chỗ",
    location: "Sân bay Nội Bài → Hà Giang",
    description:
      "Chuyến xe riêng cho nhóm gia đình. Tự chọn giờ đón trong yêu cầu.",
    price: 2800000,
    duration: "Khoảng 5–6 giờ",
    image: "generated/transfer-v2.webp",
    tag: "Riêng tư cho cả nhóm",
    features: [
      "Tối đa 6 khách",
      "Xe 7 chỗ",
      "Điểm đón linh hoạt",
      "Giá theo chuyến",
    ],
    itinerary: [
      "Gặp tài xế tại điểm hẹn.",
      "Dừng nghỉ trên đường.",
      "Trả tại trung tâm Hà Giang.",
    ],
  },
  {
    slug: "transfer-dong-van",
    category: "dua-don",
    name: "Hà Giang → Đồng Văn · xe riêng",
    location: "Hà Giang → Đồng Văn",
    description:
      "Kết nối trung tâm và cao nguyên với một chuyến xe riêng trong danh mục.",
    price: 1900000,
    duration: "Khoảng 4–5 giờ",
    image: "generated/private-transfer-preview.webp",
    tag: "Đón theo lịch hẹn",
    features: [
      "Xe riêng 4 chỗ",
      "Tối đa 3 khách",
      "Dừng nghỉ linh hoạt",
      "Một chiều",
    ],
    itinerary: [
      "Đón ở trung tâm Hà Giang.",
      "Qua Quản Bạ và Yên Minh.",
      "Trả tại điểm hẹn Đồng Văn.",
    ],
  },
  {
    slug: "combo-cham-ha-giang",
    category: "combo",
    name: "Chạm Hà Giang · xe + home + xe máy",
    location: "Hà Nội · Hà Giang · Đồng Văn",
    description:
      "Gói gồm vé cabin khứ hồi, một đêm homestay và hai ngày xe số. Tự do lên lịch trình của bạn.",
    price: 1450000,
    duration: "3 ngày 2 đêm",
    image: "generated/stay-preview.webp",
    tag: "Gọn một lần chọn",
    features: [
      "Cabin khứ hồi",
      "1 đêm homestay",
      "2 ngày xe số",
      "Lịch trình gợi ý",
    ],
    itinerary: [
      "Đêm 1 · Cabin Hà Nội – Hà Giang.",
      "Ngày 1 · Nhận xe và khám phá cao nguyên.",
      "Ngày 2 · Trả xe, lên cabin trở về Hà Nội.",
    ],
  },
  {
    slug: "combo-thu-tha",
    category: "combo",
    name: "Cuối tuần thảnh thơi · xe + bungalow",
    location: "Hà Nội · Du Già",
    description:
      "Gói xe và phòng cho một chuyến đi thư thả; các chặng di chuyển nội vùng chưa bao gồm.",
    price: 1950000,
    duration: "3 ngày 2 đêm",
    image: "generated/room-preview.webp",
    tag: "Một khoảng nghỉ xanh",
    features: [
      "Cabin khứ hồi",
      "2 đêm bungalow",
      "Bữa sáng",
      "2 khách / phòng",
    ],
    itinerary: [
      "Đêm đầu · Lên xe từ Hà Nội.",
      "Hai ngày tự do tại Hà Giang và Du Già.",
      "Buổi tối cuối · Xe đêm trở về.",
    ],
  },
];
export const products = productDefinitions.filter((product) => product.category !== "tour");
export const money = (value: number) =>
  new Intl.NumberFormat("vi-VN").format(value) + "đ";
export const guides = [
  {
    slug: "lich-trinh-3-ngay",
    title: "Một vòng Hà Giang, ba ngày đáng nhớ",
    eyebrow: "LỊCH TRÌNH",
    image: "panorama.jpg",
    intro:
      "Một hành trình gợi ý qua Quản Bạ, Đồng Văn và Mèo Vạc. Để lại khoảng trống cho những lần muốn dừng chân.",
    sections: [
      [
        "Ngày 1 · Làm quen với miền đá",
        "Bắt đầu từ trung tâm Hà Giang, đi về hướng Quản Bạ và nghỉ tại Yên Minh. Khởi hành ban ngày, chia chặng ngắn và dành thời gian nghỉ.",
      ],
      [
        "Ngày 2 · Những cung đường mở ra",
        "Đi tiếp tới Đồng Văn và Mã Pí Lèng. Kiểm tra thời tiết trước khi đi, chọn điểm dừng an toàn và không dừng giữa đường để chụp ảnh.",
      ],
      [
        "Ngày 3 · Trở về, theo nhịp của bạn",
        "Trở lại Hà Giang qua cung đường phù hợp sức khỏe và thời tiết. Dự phòng thời gian để không phải di chuyển vội vào buổi tối.",
      ],
    ],
  },
  {
    slug: "chuan-bi-hanh-trinh",
    title: "Mang gì cho chuyến đi miền cao?",
    eyebrow: "TRƯỚC KHI ĐI",
    image: "ha-giang.jpg",
    intro:
      "Hành lý nhẹ, một chút chuẩn bị và tâm thế sẵn sàng cho những thay đổi của thời tiết.",
    sections: [
      [
        "Gọn nhẹ nhưng đủ ấm",
        "Mang áo khoác, lớp áo mỏng, áo mưa, giày bám tốt và túi chống nước. Chuẩn bị thuốc cá nhân theo nhu cầu của bạn.",
      ],
      [
        "Chọn phương tiện phù hợp",
        "Chỉ tự lái khi có giấy phép phù hợp và đủ kinh nghiệm. Bạn có thể chọn tour có người lái hoặc xe đưa đón để thoải mái ngắm cảnh.",
      ],
      [
        "Tôn trọng nơi mình đến",
        "Xin phép trước khi chụp ảnh người dân, giữ lại rác, hạn chế tiếng ồn và hỏi rõ tập quán tại nơi lưu trú.",
      ],
    ],
  },
  {
    slug: "o-lai-mot-ban-lang",
    title: "Ở lại một bản làng, hiểu thêm một vùng đất",
    eyebrow: "Ở & TRẢI NGHIỆM",
    image: "generated/stay-preview.webp",
    intro:
      "Chọn một nơi ở không chỉ bằng khung cửa đẹp, mà còn bằng cách bạn muốn trải nghiệm chuyến đi.",
    sections: [
      [
        "Chọn nơi ở theo hành trình",
        "Đồng Văn phù hợp cho chặng giữa cao nguyên; Du Già là một gợi ý nếu lịch trình có thêm thời gian. Xem kỹ khoảng cách thực tế.",
      ],
      [
        "Hỏi rõ trước khi đi",
        "Kiểm tra loại phòng, nhà tắm, giờ nhận phòng, bữa ăn và điều kiện hủy trực tiếp với cơ sở lưu trú khi đặt dịch vụ thật.",
      ],
      [
        "Một buổi sáng không vội",
        "Thử dậy sớm, đi bộ trong khu vực được phép và dành thời gian thưởng thức một bữa sáng địa phương.",
      ],
    ],
  },
];
