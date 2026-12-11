import type {
  Localized,
  Provider,
  ServiceDefinition,
  TravelProduct,
} from "./types";
const l = (vi: string, en: string): Localized => ({ vi, en });
const asset = (file: string) => `/sites/hagiang/${file}`;
export const providers: Provider[] = [
  {
    id: "sample-loop",
    name: l("Đối tác hành trình mẫu", "Sample loop partner"),
    ownership: "partner",
    demo: true,
    description: l(
      "Hồ sơ nhà cung cấp giả lập để kiểm thử tour và lái xe.",
      "Synthetic supplier record for tours and local drivers.",
    ),
  },
  {
    id: "sample-transport",
    name: l("Đối tác vận chuyển mẫu", "Sample transport partner"),
    ownership: "partner",
    demo: true,
    description: l(
      "Không đại diện lịch xe của Thuận Thực hay bất kỳ nhà xe thật nào.",
      "Does not represent Thuận Thực or any real transport operator's schedules.",
    ),
  },
  {
    id: "sample-stay",
    name: l("Đối tác lưu trú mẫu", "Sample stay partner"),
    ownership: "partner",
    demo: true,
    description: l(
      "Tên nhà và phòng là nội dung minh họa, chưa có hợp đồng cung ứng.",
      "Property and room names are illustrative; no supply agreement is implied.",
    ),
  },
  {
    id: "sample-rental",
    name: l("Đối tác thuê xe mẫu", "Sample rental partner"),
    ownership: "partner",
    demo: true,
    description: l(
      "Danh mục xe giả lập, không phải tình trạng xe thực tế.",
      "Synthetic fleet catalog, not live vehicle availability.",
    ),
  },
  {
    id: "future-direct",
    name: l("Sản phẩm trực tiếp · mô hình thử", "Direct operation · concept"),
    ownership: "direct",
    demo: true,
    description: l(
      "Hồ sơ mô phỏng cho khả năng vận hành trực tiếp trong tương lai; chưa có dịch vụ trực tiếp hoạt động.",
      "A model for future direct operation; no directly operated service is active.",
    ),
  },
];
export const services: ServiceDefinition[] = [
  {
    key: "tours",
    title: l("Tour Hà Giang Loop", "Ha Giang Loop tours"),
    subtitle: l(
      "Qua đèo, chạm mây. Gặp một Hà Giang khác.",
      "Ride the passes. Meet another side of Ha Giang.",
    ),
    description: l(
      "Hành trình 3 ngày 2 đêm và 4 ngày 3 đêm, nhóm nhỏ và những khoảng dừng đáng nhớ.",
      "Three- and four-day small-group itineraries, mountain passes and time for the places in between.",
    ),
    image: asset("panorama.jpg"),
  },
  {
    key: "bus-tickets",
    title: l("Vé xe Hà Giang", "Bus tickets"),
    subtitle: l(
      "Ngủ một giấc. Thức dậy giữa miền xanh.",
      "Fall asleep in the city. Wake up in the mountains.",
    ),
    description: l(
      "So sánh chặng, giờ khởi hành và hạng xe trong lịch minh họa. Không phải lịch vận hành của nhà xe thật.",
      "Explore sample routes, departure times and vehicle classes. These are not real operator schedules.",
    ),
    image: asset("generated/cabin-preview.webp"),
  },
  {
    key: "homestays",
    title: l("Homestay & nơi ở", "Homestays & lodges"),
    subtitle: l(
      "Một mái hiên. Cả miền núi ở trước mắt.",
      "A quiet porch. A whole valley beyond.",
    ),
    description: l(
      "Tìm một căn phòng ở Đồng Văn hay một nhà gỗ giữa thung lũng. Tên và giá lưu trú đều là dữ liệu mẫu.",
      "Find a room in Dong Van or a wooden valley lodge. Property names and prices are illustrative.",
    ),
    image: asset("generated/stay-preview.webp"),
  },
  {
    key: "motorbike-rentals",
    title: l("Thuê xe máy", "Motorbike rentals"),
    subtitle: l(
      "Chọn chiếc xe. Tìm nhịp đi của bạn.",
      "Find your wheels. Set your own pace.",
    ),
    description: l(
      "So sánh xe số và xe côn, chọn ngày nhận trả, điểm nhận và thiết bị đi kèm.",
      "Compare semi-automatic and manual bikes, pickup modes, rental dates and equipment.",
    ),
    image: asset("generated/motorcycle-preview.webp"),
  },
  {
    key: "easy-riders",
    title: l("Easy Rider · Lái xe bản địa", "Easy Riders & local drivers"),
    subtitle: l(
      "Bạn ngắm núi. Người đồng hành giữ nhịp đường.",
      "You take in the mountains. Your rider knows the rhythm.",
    ),
    description: l(
      "Gợi ý dịch vụ lái xe theo ngày, điểm đến và quy mô nhóm. Các gói dịch vụ là minh họa.",
      "Explore sample driver packages by duration, destination and group size.",
    ),
    image: asset("generated/easy-rider-preview.webp"),
  },
  {
    key: "transfers",
    title: l("Xe riêng & đưa đón", "Private transfers"),
    subtitle: l(
      "Từ nơi bạn đến, tới nơi bạn muốn ở.",
      "From your arrival to your next adventure.",
    ),
    description: l(
      "Lựa chọn chặng một chiều, khứ hồi và loại xe phù hợp. Giá mẫu không phải báo giá nhà cung cấp.",
      "Choose one-way or return journeys and a vehicle for your group. Sample prices are not supplier quotes.",
    ),
    image: asset("generated/private-transfer-preview.webp"),
  },
  {
    key: "combos",
    title: l("Combo hành trình", "Travel combos"),
    subtitle: l(
      "Xe, nơi ở và đường lên miền đá.",
      "Your ride, your stay, your mountain journey.",
    ),
    description: l(
      "Ghép xe, tour và lưu trú trong một kế hoạch. Tùy chỉnh lựa chọn trước khi lưu yêu cầu demo.",
      "Bring bus, tour and accommodation into one plan. Customize your choices before saving a demo request.",
    ),
    image: asset("generated/stay-preview.webp"),
  },
];
const defaultInclusions = [
  l(
    "Hỗ trợ thông tin hành trình trong mô hình mẫu",
    "Trip information support in this demo",
  ),
  l(
    "Các hạng mục ghi rõ trong lựa chọn của bạn",
    "The items explicitly listed in your chosen option",
  ),
];
const defaultExclusions = [
  l(
    "Chi tiêu cá nhân và dịch vụ ngoài mô tả",
    "Personal expenses and services not listed",
  ),
  l(
    "Bảo hiểm hoặc quyền lợi chưa được xác nhận bằng văn bản",
    "Insurance or benefits not confirmed in writing",
  ),
];
function product(
  p: Pick<
    TravelProduct,
    | "slug"
    | "service"
    | "title"
    | "summary"
    | "location"
    | "price"
    | "duration"
    | "category"
    | "providerId"
    | "image"
  > &
    Partial<TravelProduct>,
): TravelProduct {
  return {
    id: p.slug,
    unit: l("khách", "person"),
    gallery:
      p.service === "homestays"
        ? [
            p.image,
            asset(
              p.image.endsWith("stay-preview.webp")
                ? "generated/room-preview.webp"
                : "generated/stay-preview.webp",
            ),
            asset("panorama.jpg"),
          ]
        : [p.image, asset("panorama.jpg"), asset("ha-giang.jpg")],
    highlights: [
      l(
        "Giá và chỗ trống chỉ để minh họa",
        "Sample prices and availability only",
      ),
      l(
        "Yêu cầu demo, chưa gửi đến nhân viên",
        "Demo request, not sent to staff",
      ),
    ],
    itinerary: [],
    inclusions: defaultInclusions,
    exclusions: defaultExclusions,
    amenities: [],
    options: [],
    schedules: [],
    capacity: 8,
    demo: true,
    ...p,
  };
}
export const catalog: TravelProduct[] = [
  product({
    slug: "loop-3-ngay",
    service: "tours",
    title: l(
      "Hà Giang Loop · 3 ngày 2 đêm",
      "Ha Giang Loop · 3 days, 2 nights",
    ),
    summary: l(
      "Cung đường Quản Bạ, phố cổ Đồng Văn, đèo Mã Pí Lèng và thung lũng Du Già trong một hành trình nhóm nhỏ.",
      "A small-group journey through Quan Ba, Dong Van, Ma Pi Leng and the Du Gia valley.",
    ),
    location: "Quản Bạ · Đồng Văn · Du Già",
    price: 3200000,
    duration: l("3 ngày 2 đêm", "3 days / 2 nights"),
    category: l("3 ngày 2 đêm", "3 days / 2 nights"),
    providerId: "sample-loop",
    image: asset("panorama.jpg"),
    highlights: [
      l("Nhóm mẫu tối đa 8 khách", "Sample group up to 8 guests"),
      l("Hai đêm lưu trú cộng đồng", "Two nights in local stays"),
      l("Lựa chọn có lái xe hoặc tự lái", "Rider or self-ride option"),
    ],
    itinerary: [
      {
        title: l(
          "Ngày 1 · Hà Giang → Quản Bạ → Yên Minh",
          "Day 1 · Ha Giang → Quan Ba → Yen Minh",
        ),
        body: l(
          "Làm quen đoàn, nghe hướng dẫn an toàn, dừng ở thung lũng và nghỉ tại Yên Minh.",
          "Meet the group, take a safety briefing, stop at valley viewpoints and stay in Yen Minh.",
        ),
      },
      {
        title: l(
          "Ngày 2 · Đồng Văn → Mã Pí Lèng → Mèo Vạc",
          "Day 2 · Dong Van → Ma Pi Leng → Meo Vac",
        ),
        body: l(
          "Dành thời gian đi bộ phố cổ và ngắm đèo. Điểm dừng thay đổi theo điều kiện đường và thời tiết.",
          "Allow time for the old quarter and mountain views. Stops depend on road and weather conditions.",
        ),
      },
      {
        title: l("Ngày 3 · Du Già → Hà Giang", "Day 3 · Du Gia → Ha Giang"),
        body: l(
          "Đi qua các bản làng, nghỉ trưa và trở về điểm bắt đầu vào cuối ngày trong lịch mẫu.",
          "Travel through villages, stop for lunch and return to the starting point in the sample afternoon schedule.",
        ),
      },
    ],
    inclusions: [
      l(
        "2 đêm homestay theo lịch mẫu",
        "2 homestay nights in the sample itinerary",
      ),
      l("Các bữa ăn theo chương trình", "Meals listed in the itinerary"),
      l("Xe và mũ bảo hiểm theo gói đã chọn", "Bike and helmet as selected"),
    ],
    options: [
      {
        id: "easy-rider",
        title: l("Có lái xe bản địa", "With local rider"),
        price: 3200000,
        capacity: 1,
      },
      {
        id: "self-ride",
        title: l(
          "Tự lái · cần kiểm tra điều kiện",
          "Self-ride · eligibility required",
        ),
        price: 2600000,
        capacity: 1,
      },
    ],
  }),
  product({
    slug: "loop-4-ngay",
    service: "tours",
    title: l(
      "Đi chậm giữa cao nguyên · 4 ngày 3 đêm",
      "The slow mountain loop · 4 days, 3 nights",
    ),
    summary: l(
      "Thêm một ngày cho Lũng Cú, Du Già và những cuộc gặp dọc đường. Chương trình mẫu có nhiều khoảng nghỉ.",
      "An extra day for Lung Cu, Du Gia and encounters along the way, with more room to pause.",
    ),
    location: "Đồng Văn · Lũng Cú · Du Già",
    price: 4500000,
    duration: l("4 ngày 3 đêm", "4 days / 3 nights"),
    category: l("4 ngày 3 đêm", "4 days / 3 nights"),
    providerId: "sample-loop",
    image: asset("ha-giang.jpg"),
    itinerary: [
      {
        title: l("Ngày 1 · Quản Bạ & Yên Minh", "Day 1 · Quan Ba & Yen Minh"),
        body: l(
          "Bắt đầu chậm, làm quen địa hình và nghỉ ở Yên Minh.",
          "Start slowly, get familiar with the terrain and stay in Yen Minh.",
        ),
      },
      {
        title: l("Ngày 2 · Lũng Cú & Đồng Văn", "Day 2 · Lung Cu & Dong Van"),
        body: l(
          "Khám phá cảnh quan vùng biên và dành buổi chiều ở phố cổ.",
          "Explore northern landscapes and spend the afternoon in the old quarter.",
        ),
      },
      {
        title: l(
          "Ngày 3 · Mã Pí Lèng & Mèo Vạc",
          "Day 3 · Ma Pi Leng & Meo Vac",
        ),
        body: l(
          "Một ngày dành cho đèo và những điểm ngắm thung lũng.",
          "A day for the pass and valley viewpoints.",
        ),
      },
      {
        title: l("Ngày 4 · Du Già & trở về", "Day 4 · Du Gia & return"),
        body: l(
          "Nghỉ giữa bản làng rồi trở về Hà Giang theo lịch trình mẫu.",
          "Pause in the village before returning to Ha Giang on this sample itinerary.",
        ),
      },
    ],
    inclusions: [
      l("3 đêm lưu trú mẫu", "3 sample accommodation nights"),
      l("Lái xe và xe máy trong gói", "Rider and motorcycle in the package"),
      l("Bữa ăn theo hành trình", "Itinerary meals"),
    ],
  }),
  product({
    slug: "cabin-ha-noi",
    service: "bus-tickets",
    title: l(
      "Hà Nội → Hà Giang · Cabin đêm",
      "Hanoi → Ha Giang · Overnight cabin",
    ),
    summary: l(
      "Lịch minh họa xe cabin cá nhân, đón tại điểm tập trung mẫu ở Hà Nội và Nội Bài.",
      "Illustrative individual-cabin service with sample meeting points in Hanoi and Noi Bai.",
    ),
    location: "Hà Nội → Hà Giang",
    price: 350000,
    duration: l("Khoảng 7 giờ · mẫu", "About 7 hours · sample"),
    category: l("Cabin riêng", "Private cabin"),
    providerId: "sample-transport",
    image: asset("generated/cabin-preview.webp"),
    unit: l("vé một chiều", "one-way ticket"),
    capacity: 20,
    schedules: [
      {
        id: "night-hanoi",
        from: "Hà Nội",
        to: "Hà Giang",
        departure: "21:00",
        arrival: "04:00 (+1)",
        vehicleClass: l("Cabin riêng", "Private cabin"),
        demo: true,
      },
      {
        id: "night-airport",
        from: "Nội Bài",
        to: "Hà Giang",
        departure: "23:00",
        arrival: "04:00 (+1)",
        vehicleClass: l("Cabin riêng", "Private cabin"),
        demo: true,
      },
    ],
    amenities: [
      l("Ổ sạc · cấu hình mẫu", "Charging point · sample configuration"),
      l("Chăn và nước · mẫu", "Blanket and water · sample"),
    ],
    inclusions: [
      l(
        "Một lượt vận chuyển theo chặng đã chọn",
        "One journey on the selected route",
      ),
    ],
    exclusions: [
      l(
        "Trung chuyển ngoài điểm đón đã thỏa thuận",
        "Transfers outside agreed meeting points",
      ),
      l(
        "Hành lý quá khổ cần xác nhận riêng",
        "Oversized luggage needs separate approval",
      ),
    ],
  }),
  product({
    slug: "limousine-ha-noi",
    service: "bus-tickets",
    title: l(
      "Hà Giang → Hà Nội · Limousine ban ngày",
      "Ha Giang → Hanoi · Daytime limousine",
    ),
    summary: l(
      "Lịch mẫu xe ghế ngả ban ngày cho chiều về Hà Nội. Không kết nối nhà xe hay giữ ghế.",
      "Sample daytime reclining-seat return journey to Hanoi. No operator connection or seat hold.",
    ),
    location: "Hà Giang → Hà Nội",
    price: 280000,
    duration: l("Khoảng 7 giờ · mẫu", "About 7 hours · sample"),
    category: l("Limousine", "Limousine"),
    providerId: "sample-transport",
    image: asset("generated/limousine-preview.webp"),
    unit: l("vé một chiều", "one-way ticket"),
    capacity: 9,
    schedules: [
      {
        id: "day-return",
        from: "Hà Giang",
        to: "Hà Nội",
        departure: "08:00",
        arrival: "15:00",
        vehicleClass: l("Ghế ngả limousine", "Reclining limousine seat"),
        demo: true,
      },
    ],
    amenities: [
      l("Ghế ngả · mẫu", "Reclining seats · sample"),
      l("Điểm nghỉ dọc đường", "Rest stop along the route"),
    ],
  }),
  product({
    slug: "nep-nui-house",
    service: "homestays",
    title: l("Nếp Núi House · Đồng Văn", "Nep Nui House · Dong Van"),
    summary: l(
      "Nhà lưu trú hư cấu cho bản demo, với phòng đôi và phòng gia đình quanh khoảng sân nhỏ.",
      "A fictional demo guesthouse with double and family rooms around a small courtyard.",
    ),
    location: "Đồng Văn",
    price: 650000,
    duration: l("Mỗi đêm", "Per night"),
    category: l("Phòng riêng", "Private room"),
    providerId: "sample-stay",
    image: asset("generated/stay-preview.webp"),
    unit: l("phòng / đêm", "room / night"),
    capacity: 4,
    options: [
      {
        id: "double",
        title: l("Phòng đôi · 2 khách", "Double room · 2 guests"),
        price: 650000,
        capacity: 2,
      },
      {
        id: "family",
        title: l("Phòng gia đình · 4 khách", "Family room · 4 guests"),
        price: 950000,
        capacity: 4,
      },
    ],
    amenities: [
      l("Phòng tắm riêng", "Private bathroom"),
      l("Wi-Fi · tiện nghi mẫu", "Wi-Fi · sample amenity"),
      l("Khoảng sân chung", "Shared courtyard"),
      l("Bữa sáng tùy chọn", "Optional breakfast"),
    ],
    inclusions: [
      l(
        "Phòng theo loại và số đêm đã chọn",
        "Selected room type and number of nights",
      ),
    ],
    exclusions: [
      l(
        "Bữa ăn ngoài mô tả, giặt là và di chuyển",
        "Unlisted meals, laundry and transport",
      ),
    ],
  }),
  product({
    slug: "hien-may-lodge",
    service: "homestays",
    title: l("Hiên Mây Lodge · Du Già", "Hien May Lodge · Du Gia"),
    summary: l(
      "Lodge gỗ minh họa giữa thung lũng, khu sinh hoạt chung và chỗ nghỉ cho cặp đôi hoặc nhóm nhỏ.",
      "An illustrative wooden valley lodge with shared living space for couples and small groups.",
    ),
    location: "Du Già",
    price: 850000,
    duration: l("Mỗi đêm", "Per night"),
    category: l("Lodge thung lũng", "Valley lodge"),
    providerId: "sample-stay",
    image: asset("generated/room-preview.webp"),
    unit: l("phòng / đêm", "room / night"),
    capacity: 3,
    options: [
      {
        id: "valley-double",
        title: l("Phòng đôi nhìn thung lũng", "Valley-view double"),
        price: 850000,
        capacity: 2,
      },
      {
        id: "triple",
        title: l("Phòng ba khách", "Triple room"),
        price: 1100000,
        capacity: 3,
      },
    ],
    amenities: [
      l("Hiên ngắm thung lũng", "Valley-view porch"),
      l("Phòng tắm riêng", "Private bathroom"),
      l("Không gian đọc sách", "Reading corner"),
      l("Bữa sáng mẫu trong gói", "Sample breakfast included"),
    ],
  }),
  product({
    slug: "honda-wave",
    service: "motorbike-rentals",
    title: l("Honda Wave · Xe số", "Honda Wave · Semi-automatic"),
    summary: l(
      "Lựa chọn xe số phổ biến cho người đủ điều kiện lái. Thông số và giá dùng để thử giao diện so sánh.",
      "A semi-automatic option for eligible riders. Specifications and prices are sample comparison data.",
    ),
    location: "Trung tâm Hà Giang",
    price: 180000,
    duration: l("Theo ngày", "Daily rental"),
    category: l("Xe số", "Semi-automatic"),
    providerId: "sample-rental",
    image: asset("generated/motorcycle-preview.webp"),
    unit: l("xe / ngày", "bike / day"),
    capacity: 2,
    amenities: [
      l("Động cơ 110cc · cấu hình mẫu", "110cc engine · sample configuration"),
      l("Mũ bảo hiểm và áo mưa", "Helmet and rain poncho"),
      l("Dây chằng hành lý", "Luggage straps"),
    ],
    inclusions: [
      l(
        "Xe, mũ bảo hiểm và hướng dẫn nhận xe mẫu",
        "Bike, helmet and sample handover briefing",
      ),
    ],
    exclusions: [
      l(
        "Nhiên liệu và chi phí hư hỏng chưa thỏa thuận",
        "Fuel and unagreed damage costs",
      ),
      l(
        "Điều kiện giấy phép, bảo hiểm phải xác nhận trước khi thuê thật",
        "Licence and insurance conditions require verification before real rental",
      ),
    ],
  }),
  product({
    slug: "honda-xr",
    service: "motorbike-rentals",
    title: l("Honda XR · Xe côn", "Honda XR · Manual trail bike"),
    summary: l(
      "Xe côn cho người có kinh nghiệm và đủ điều kiện. Không phải khuyến nghị tự lái nếu chưa đáp ứng yêu cầu.",
      "Manual bike option for experienced, eligible riders. Not a recommendation to ride without meeting requirements.",
    ),
    location: "Trung tâm Hà Giang",
    price: 450000,
    duration: l("Theo ngày", "Daily rental"),
    category: l("Xe côn tay", "Manual"),
    providerId: "sample-rental",
    image: asset("generated/trail-bike-preview.webp"),
    unit: l("xe / ngày", "bike / day"),
    capacity: 2,
    amenities: [
      l("Động cơ 150cc · cấu hình mẫu", "150cc engine · sample configuration"),
      l("Số tay và yên cao", "Manual gearbox and higher seat"),
      l("Mũ bảo hiểm và dụng cụ cơ bản", "Helmet and basic toolkit"),
    ],
  }),
  product({
    slug: "rider-one-day",
    service: "easy-riders",
    title: l("Một ngày cùng người bản địa", "A day with a local rider"),
    summary: l(
      "Gói lái xe minh họa từ Hà Giang đến Quản Bạ và trở lại, dừng nghỉ theo nhịp của nhóm.",
      "Sample driver package from Ha Giang to Quan Ba and back, with breaks paced to your group.",
    ),
    location: "Hà Giang · Quản Bạ",
    price: 900000,
    duration: l("1 ngày", "1 day"),
    category: l("Trong ngày", "Day trip"),
    providerId: "sample-loop",
    image: asset("generated/easy-rider-preview.webp"),
    unit: l("khách / ngày", "person / day"),
    capacity: 6,
    itinerary: [
      {
        title: l("Buổi sáng · làm quen cung đường", "Morning · meet the road"),
        body: l(
          "Nghe hướng dẫn, điều chỉnh mũ bảo hiểm và bắt đầu từ điểm tập trung mẫu.",
          "Briefing, helmet adjustment and departure from the sample meeting point.",
        ),
      },
      {
        title: l(
          "Buổi chiều · thung lũng & trở về",
          "Afternoon · valley & return",
        ),
        body: l(
          "Dừng ngắm cảnh, ăn trưa tự túc và trở về theo điều kiện thực tế.",
          "Viewpoint stops, lunch at your own expense and a return adapted to conditions.",
        ),
      },
    ],
    inclusions: [
      l(
        "Lái xe, xe máy, mũ bảo hiểm trong ngày",
        "Rider, motorcycle and helmet for the day",
      ),
    ],
  }),
  product({
    slug: "rider-loop-three-days",
    service: "easy-riders",
    title: l("Lái xe đồng hành · 3 ngày", "Your loop rider · 3 days"),
    summary: l(
      "Dịch vụ lái xe mẫu theo hành trình Đồng Văn, Mèo Vạc và Du Già. Lưu trú và bữa ăn chọn riêng.",
      "Sample rider service through Dong Van, Meo Vac and Du Gia. Accommodation and meals selected separately.",
    ),
    location: "Đồng Văn · Mèo Vạc · Du Già",
    price: 2400000,
    duration: l("3 ngày", "3 days"),
    category: l("Nhiều ngày", "Multi-day"),
    providerId: "sample-loop",
    image: asset("generated/easy-rider-preview.webp"),
    unit: l("khách / gói", "person / package"),
    capacity: 8,
    inclusions: [
      l(
        "3 ngày lái xe, xe máy và mũ bảo hiểm",
        "3 days of rider service, motorcycle and helmet",
      ),
    ],
    exclusions: [
      l(
        "Lưu trú, bữa ăn và vé tham quan",
        "Accommodation, meals and admission fees",
      ),
    ],
  }),
  product({
    slug: "dua-don-noi-bai",
    service: "transfers",
    title: l(
      "Nội Bài ↔ Hà Giang · Xe riêng",
      "Noi Bai ↔ Ha Giang · Private car",
    ),
    summary: l(
      "Chặng đưa đón mẫu cho nhóm nhỏ, chọn một chiều hoặc khứ hồi và điểm đón trả từ danh sách demo.",
      "Sample private transfer for small groups, with one-way/return and demo pickup/drop-off choices.",
    ),
    location: "Nội Bài → Hà Giang",
    price: 2800000,
    duration: l("Khoảng 6–7 giờ · mẫu", "About 6–7 hours · sample"),
    category: l("Sân bay", "Airport"),
    providerId: "sample-transport",
    image: asset("generated/private-transfer-preview.webp"),
    unit: l("xe / chiều", "vehicle / one way"),
    capacity: 6,
    options: [
      {
        id: "sedan",
        title: l("Xe 4 chỗ · tối đa 3 khách", "4-seat car · up to 3 guests"),
        price: 2800000,
        capacity: 3,
      },
      {
        id: "mpv",
        title: l("Xe 7 chỗ · tối đa 6 khách", "7-seat MPV · up to 6 guests"),
        price: 3400000,
        capacity: 6,
      },
    ],
    inclusions: [
      l(
        "Xe riêng, lái xe và nhiên liệu trong chặng mẫu",
        "Private vehicle, driver and fuel on the sample route",
      ),
    ],
    exclusions: [
      l(
        "Điểm dừng thêm, chờ lâu và phát sinh ngoài chặng",
        "Additional stops, extended waiting and route extras",
      ),
    ],
  }),
  product({
    slug: "transfer-dong-van",
    service: "transfers",
    title: l(
      "Hà Giang ↔ Đồng Văn · Xe riêng",
      "Ha Giang ↔ Dong Van · Private car",
    ),
    summary: l(
      "Kết nối thành phố với cao nguyên bằng xe riêng mẫu, chỗ ngồi và hành lý cần xác nhận khi vận hành thật.",
      "Illustrative private link between the city and plateau. Seating and luggage need confirmation for a real service.",
    ),
    location: "Hà Giang → Đồng Văn",
    price: 1800000,
    duration: l("Khoảng 4–5 giờ · mẫu", "About 4–5 hours · sample"),
    category: l("Nội tỉnh", "Local transfer"),
    providerId: "sample-transport",
    image: asset("generated/private-transfer-preview.webp"),
    unit: l("xe / chiều", "vehicle / one way"),
    capacity: 3,
    options: [
      {
        id: "sedan-local",
        title: l("Xe 4 chỗ · tối đa 3 khách", "4-seat car · up to 3 guests"),
        price: 1800000,
        capacity: 3,
      },
    ],
  }),
  product({
    slug: "combo-cham-ha-giang",
    service: "combos",
    title: l(
      "Chạm Hà Giang · Xe + Loop + Homestay",
      "Meet Ha Giang · Bus + Loop + Stay",
    ),
    summary: l(
      "Kế hoạch mẫu gồm xe đêm, tour 3 ngày và lưu trú. Bạn có thể điều chỉnh thành phần trong yêu cầu demo.",
      "A sample plan combining overnight bus, a three-day tour and accommodation. Customize components in your demo request.",
    ),
    location: "Hà Nội · Đồng Văn · Du Già",
    price: 3900000,
    duration: l("3 ngày 2 đêm + xe đêm", "3 days / 2 nights + overnight bus"),
    category: l("Xe + tour + lưu trú", "Bus + tour + stay"),
    providerId: "sample-loop",
    image: asset("generated/stay-preview.webp"),
    inclusions: [
      l(
        "Xe một chiều, tour mẫu 3 ngày và 2 đêm lưu trú",
        "One-way bus, sample 3-day tour and 2 accommodation nights",
      ),
    ],
    itinerary: [
      {
        title: l("Đêm đầu · lên đường", "First night · departure"),
        body: l(
          "Xe mẫu từ Hà Nội đến Hà Giang; không phải lịch xe thật.",
          "Sample bus from Hanoi to Ha Giang, not a real operator schedule.",
        ),
      },
      {
        title: l("3 ngày · trải nghiệm cao nguyên", "3 days · plateau journey"),
        body: l(
          "Theo vòng Quản Bạ – Đồng Văn – Mèo Vạc – Du Già, nghỉ 2 đêm theo mẫu.",
          "Follow Quan Ba–Dong Van–Meo Vac–Du Gia, with two sample overnight stays.",
        ),
      },
    ],
  }),
  product({
    slug: "combo-thu-tha",
    service: "combos",
    title: l(
      "Thư thả cuối tuần · Xe + Lodge",
      "The slow weekend · Bus + Lodge",
    ),
    summary: l(
      "Hai đêm lưu trú và xe khứ hồi trong cấu hình combo minh họa. Thêm trải nghiệm theo nhu cầu demo.",
      "Two accommodation nights and a return bus in an illustrative combo. Add experiences to your demo plan.",
    ),
    location: "Hà Nội · Du Già",
    price: 1850000,
    duration: l("2 đêm lưu trú + xe", "2 stay nights + bus"),
    category: l("Xe + lưu trú", "Bus + stay"),
    providerId: "sample-stay",
    image: asset("generated/room-preview.webp"),
    inclusions: [
      l(
        "2 đêm lưu trú và xe khứ hồi theo cấu hình mẫu",
        "2 stay nights and return bus in the sample configuration",
      ),
    ],
  }),
];
export function getProduct(service: string, slug: string) {
  return catalog.find((p) => p.service === service && p.slug === slug);
}
