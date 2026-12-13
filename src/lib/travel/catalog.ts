import type {
  Localized,
  Provider,
  ServiceDefinition,
  ServiceKey,
  TravelProduct,
} from "./types";
const l = (vi: string, en: string): Localized => ({ vi, en });
const asset = (file: string) => `/sites/hagiang/${file}`;
const cabinInterior = asset("generated/cabin-interior-v2.webp");
const cabinExterior = asset("generated/cabin-preview.webp");
export const providers: Provider[] = [
  {
    id: "sample-loop",
    name: l("Đối tác hành trình", "loop partner"),
    ownership: "partner",
    demo: true,
    description: l(
      "Hồ sơ nhà cung cấp để kiểm thử tour và lái xe.",
      "supplier record for tours and local drivers.",
    ),
  },
  {
    id: "sample-transport",
    name: l("Đối tác vận chuyển", "transport partner"),
    ownership: "partner",
    demo: true,
    description: l(
      "Không đại diện lịch xe của Thuận Thực hay bất kỳ nhà xe thật nào.",
      "Does not represent Thuận Thực or any real transport operator's schedules.",
    ),
  },
  {
    id: "sample-stay",
    name: l("Đối tác lưu trú", "stay partner"),
    ownership: "partner",
    demo: true,
    description: l(
      "Các lựa chọn lưu trú giữa cao nguyên Hà Giang.",
      "Highland stays and room options.",
    ),
  },
  {
    id: "sample-rental",
    name: l("Đối tác thuê xe", "rental partner"),
    ownership: "partner",
    demo: true,
    description: l(
      "Các lựa chọn xe và trang bị cho hành trình.",
      "fleet catalog, not live vehicle availability.",
    ),
  },
  {
    id: "future-direct",
    name: l("Sản phẩm trực tiếp · mô hình thử", "Direct operation · concept"),
    ownership: "direct",
    demo: true,
    description: l(
      "Định hướng phát triển các hành trình do đội ngũ trực tiếp tổ chức.",
      "A model for future direct operation; no directly operated service is active.",
    ),
  },
];
const serviceDefinitions: ServiceDefinition[] = [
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
      "Chọn điểm đón, giờ khởi hành và không gian nghỉ ngơi cho chuyến xe lên Hà Giang.",
      "Choose your pickup point, departure time and a comfortable ride to Ha Giang.",
    ),
    image: cabinInterior,
  },
  {
    key: "homestays",
    title: l("Homestay & nơi ở", "Homestays & lodges"),
    subtitle: l(
      "Một mái hiên. Cả miền núi ở trước mắt.",
      "A quiet porch. A whole valley beyond.",
    ),
    description: l(
      "So sánh phòng đôi, phòng gia đình và lodge ở Đồng Văn hoặc Du Già.",
      "Compare double rooms, family rooms and lodges in Dong Van or Du Gia.",
    ),
    image: asset("generated/stay-preview.webp"),
  },
  {
    key: "motorbike-rentals",
    title: l("Thuê xe máy", "Motorbike rentals"),
    subtitle: l(
      "Thuê xe số hoặc xe côn theo ngày.",
      "Rent a semi-automatic or manual bike by the day.",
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
      "Khám phá Hà Giang cùng tài xế địa phương.",
      "Explore Ha Giang with a local rider.",
    ),
    description: l(
      "Chọn chuyến Quản Bạ trong ngày hoặc gói lái xe Hà Giang Loop 3 ngày. Cả hai gói có xe máy và mũ bảo hiểm.",
      "Choose a Quan Ba day trip or a three-day Ha Giang Loop rider package. Both include a motorcycle and helmet.",
    ),
    image: asset("generated/rider-v2.webp"),
  },
  {
    key: "transfers",
    title: l("Xe riêng & đưa đón", "Private transfers"),
    subtitle: l(
      "Từ nơi bạn đến, tới nơi bạn muốn ở.",
      "From your arrival to your next adventure.",
    ),
    description: l(
      "Lựa chọn chặng một chiều, khứ hồi và chiếc xe phù hợp với nhóm của bạn.",
      "Choose one-way or return journeys and a vehicle for your group. prices are not supplier quotes.",
    ),
    image: asset("generated/transfer-v2.webp"),
  },
  {
    key: "combos",
    title: l("Combo hành trình", "Travel combos"),
    subtitle: l(
      "Xe, nơi ở và đường lên miền đá.",
      "Your ride, your stay, your mountain journey.",
    ),
    description: l(
      "Ghép xe, tour và lưu trú trong một kế hoạch. Tùy chỉnh lựa chọn trước khi lưu yêu cầu.",
      "Bring bus, tour and accommodation into one plan. Customize your choices before saving a request.",
    ),
    image: asset("generated/stay-preview.webp"),
  },
];
export const services = serviceDefinitions.filter((service) => service.key !== "tours");

const defaultInclusions = [
  l(
    "Hỗ trợ thông tin hành trình trong mô hình",
    "Trip information support in this",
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
        "Yêu cầu, chưa gửi đến nhân viên",
        "request, not sent to staff",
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
const coreCatalog: TravelProduct[] = [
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
      l("Nhóm tối đa 8 khách", "group up to 8 guests"),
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
          "Đi qua các bản làng, nghỉ trưa và trở về điểm bắt đầu vào cuối ngày trong lịch.",
          "Travel through villages, stop for lunch and return to the starting point in the afternoon schedule.",
        ),
      },
    ],
    inclusions: [
      l(
        "2 đêm homestay theo lịch",
        "2 homestay nights in the itinerary",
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
      "Thêm một ngày cho Lũng Cú, Du Già và những cuộc gặp dọc đường. Chương trình có nhiều khoảng nghỉ.",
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
          "Nghỉ giữa bản làng rồi trở về Hà Giang theo lịch trình.",
          "Pause in the village before returning to Ha Giang on this itinerary.",
        ),
      },
    ],
    inclusions: [
      l("3 đêm lưu trú", "3 accommodation nights"),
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
      "Lịch xe cabin cá nhân, đón tại điểm tập trung ở Hà Nội và Nội Bài.",
      "individual-cabin service with meeting points in Hanoi and Noi Bai.",
    ),
    location: "Hà Nội → Hà Giang",
    price: 350000,
    duration: l("Khoảng 7 giờ", "About 7 hours ·"),
    category: l("Cabin riêng", "Private cabin"),
    providerId: "sample-transport",
    image: cabinInterior,
    gallery: [cabinInterior, cabinExterior, asset("panorama.jpg"), asset("ha-giang.jpg")],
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
      l("Ổ sạc · cấu hình", "Charging point · configuration"),
      l("Chăn và nước", "Blanket and water ·"),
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
      "Chuyến xe ghế ngả ban ngày cho hành trình trở về Hà Nội.",
      "daytime reclining-seat return journey to Hanoi. No operator connection or seat hold.",
    ),
    location: "Hà Giang → Hà Nội",
    price: 280000,
    duration: l("Khoảng 7 giờ", "About 7 hours ·"),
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
      l("Ghế ngả", "Reclining seats ·"),
      l("Điểm nghỉ dọc đường", "Rest stop along the route"),
    ],
  }),
  product({
    slug: "nep-nui-house",
    service: "homestays",
    title: l("Nếp Núi House · Đồng Văn", "Nep Nui House · Dong Van"),
    summary: l(
      "Phòng đôi và phòng gia đình quanh sân chung, có phòng tắm riêng và bữa sáng tùy chọn.",
      "Double and family rooms around a shared courtyard, with private bathrooms and optional breakfast.",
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
      l("Wi-Fi · tiện nghi", "Wi-Fi · amenity"),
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
      "Lodge gỗ ở Du Già có phòng đôi nhìn thung lũng và phòng ba khách, kèm bữa sáng.",
      "Wooden lodge in Du Gia with valley-view doubles and triple rooms, with breakfast included.",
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
      l("Bữa sáng trong gói", "breakfast included"),
    ],
  }),
  product({
    slug: "honda-wave",
    service: "motorbike-rentals",
    title: l("Honda Wave · Xe số", "Honda Wave · Semi-automatic"),
    summary: l(
      "Lựa chọn xe số phổ biến cho người đủ điều kiện lái. Thông số và giá dùng để thử giao diện so sánh.",
      "A semi-automatic option for eligible riders. Specifications and prices are comparison data.",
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
      l("Động cơ 110cc · cấu hình", "110cc engine · configuration"),
      l("Mũ bảo hiểm và áo mưa", "Helmet and rain poncho"),
      l("Dây chằng hành lý", "Luggage straps"),
    ],
    inclusions: [
      l(
        "Xe, mũ bảo hiểm và hướng dẫn nhận xe",
        "Bike, helmet and handover briefing",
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
      l("Động cơ 150cc · cấu hình", "150cc engine · configuration"),
      l("Số tay và yên cao", "Manual gearbox and higher seat"),
      l("Mũ bảo hiểm và dụng cụ cơ bản", "Helmet and basic toolkit"),
    ],
  }),
  product({
    slug: "rider-one-day",
    service: "easy-riders",
    title: l("Easy Rider Quản Bạ · 1 ngày", "Quan Ba Easy Rider · 1 day"),
    summary: l(
      "Chuyến trong ngày từ Hà Giang đến Quản Bạ và về, có tài xế, xe máy và mũ bảo hiểm.",
      "A day trip from Ha Giang to Quan Ba and back, with a rider, motorcycle and helmet.",
    ),
    location: "Hà Giang · Quản Bạ",
    price: 900000,
    duration: l("1 ngày", "1 day"),
    category: l("Trong ngày", "Day trip"),
    providerId: "sample-loop",
    image: asset("generated/rider-v2.webp"),
    unit: l("khách / ngày", "person / day"),
    capacity: 6,
    itinerary: [
      {
        title: l("Buổi sáng · làm quen cung đường", "Morning · meet the road"),
        body: l(
          "Nghe hướng dẫn, điều chỉnh mũ bảo hiểm và bắt đầu từ điểm tập trung.",
          "Briefing, helmet adjustment and departure from the meeting point.",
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
    title: l("Easy Rider Hà Giang Loop · 3 ngày", "Ha Giang Loop Easy Rider · 3 days"),
    summary: l(
      "Dịch vụ lái xe theo hành trình Đồng Văn, Mèo Vạc và Du Già. Lưu trú và bữa ăn chọn riêng.",
      "rider service through Dong Van, Meo Vac and Du Gia. Accommodation and meals selected separately.",
    ),
    location: "Đồng Văn · Mèo Vạc · Du Già",
    price: 2400000,
    duration: l("3 ngày", "3 days"),
    category: l("Nhiều ngày", "Multi-day"),
    providerId: "sample-loop",
    image: asset("generated/rider-v2.webp"),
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
      "Chặng đưa đón cho nhóm nhỏ, chọn một chiều hoặc khứ hồi và điểm đón trả từ danh sách.",
      "private transfer for small groups, with one-way/return and pickup/drop-off choices.",
    ),
    location: "Nội Bài → Hà Giang",
    price: 2800000,
    duration: l("Khoảng 6–7 giờ", "About 6–7 hours ·"),
    category: l("Sân bay", "Airport"),
    providerId: "sample-transport",
    image: asset("generated/transfer-v2.webp"),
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
        "Xe riêng, lái xe và nhiên liệu trong chặng",
        "Private vehicle, driver and fuel on the route",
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
      "Kết nối thành phố với cao nguyên bằng xe riêng, chỗ ngồi và hành lý cần xác nhận khi vận hành thật.",
      "private link between the city and plateau. Seating and luggage need confirmation for a real service.",
    ),
    location: "Hà Giang → Đồng Văn",
    price: 1800000,
    duration: l("Khoảng 4–5 giờ", "About 4–5 hours ·"),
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
      "Xe đêm + Hà Giang Loop 3 ngày + Homestay",
      "Overnight bus + 3-day Ha Giang Loop + homestay",
    ),
    summary: l(
      "Kế hoạch gồm xe đêm, tour 3 ngày và lưu trú. Bạn có thể điều chỉnh thành phần trong yêu cầu.",
      "A plan combining overnight bus, a three-day tour and accommodation. Customize components in your request.",
    ),
    location: "Hà Nội · Đồng Văn · Du Già",
    price: 3900000,
    duration: l("3 ngày 2 đêm + xe đêm", "3 days / 2 nights + overnight bus"),
    category: l("Xe + tour + lưu trú", "Bus + tour + stay"),
    providerId: "sample-loop",
    image: asset("generated/stay-preview.webp"),
    inclusions: [
      l(
        "Xe một chiều, tour 3 ngày và 2 đêm lưu trú",
        "One-way bus, 3-day tour and 2 accommodation nights",
      ),
    ],
    itinerary: [
      {
        title: l("Đêm đầu · lên đường", "First night · departure"),
        body: l(
          "Kết nối Hà Nội và Hà Giang.",
          "bus from Hanoi to Ha Giang, not a real operator schedule.",
        ),
      },
      {
        title: l("3 ngày · trải nghiệm cao nguyên", "3 days · plateau journey"),
        body: l(
          "Theo vòng Quản Bạ – Đồng Văn – Mèo Vạc – Du Già, nghỉ 2 đêm theo.",
          "Follow Quan Ba–Dong Van–Meo Vac–Du Gia, with two overnight stays.",
        ),
      },
    ],
  }),
  product({
    slug: "combo-thu-tha",
    service: "combos",
    title: l(
      "Xe khứ hồi + Lodge 2 đêm",
      "Return bus + 2 nights at a lodge",
    ),
    summary: l(
      "Hai đêm nghỉ lại cùng hành trình xe khứ hồi. Thêm trải nghiệm theo nhu cầu của bạn.",
      "Two nights at a lodge and a return bus. Add experiences to your plan.",
    ),
    location: "Hà Nội · Du Già",
    price: 1850000,
    duration: l("2 đêm lưu trú + xe", "2 stay nights + bus"),
    category: l("Xe + lưu trú", "Bus + stay"),
    providerId: "sample-stay",
    image: asset("generated/room-preview.webp"),
    inclusions: [
      l(
        "2 đêm lưu trú và xe khứ hồi theo cấu hình",
        "2 stay nights and return bus in the configuration",
      ),
    ],
  }),
];

/** Owner-requested fictional inventory for layout/filter/pagination review. */
const previewVariants: Record<Exclude<ServiceKey, "tours">, [string, string, string, number][]> = {
  "bus-tickets": [
    ["Cabin riêng · Chuyến đêm", "Private cabin · Overnight bus", "Hà Nội · Hà Giang", 320000],
    ["Cabin riêng · Vé một chiều", "Private cabin · One-way ticket", "Hà Nội · Hà Giang", 560000],
    ["Limousine ghế ngả · Chuyến sáng", "Reclining-seat limousine · Morning departure", "Hà Giang · Hà Nội", 290000],
    ["Cabin riêng · Có ổ sạc", "Private cabin · Charging point", "Hà Nội · Hà Giang", 390000],
    ["Limousine ghế ngả · Vé một chiều", "Reclining-seat limousine · One-way ticket", "Hà Giang · Hà Nội", 280000],
    ["Cabin riêng · Có chăn và nước", "Private cabin · Blanket and water", "Hà Nội · Hà Giang", 350000],
  ],
  homestays: [
    ["Hiên Đá · Phòng riêng có sân chung", "Stone Terrace · Private rooms with shared courtyard", "Đồng Văn", 480000],
    ["Nếp Sương · Phòng đôi nhìn thung lũng", "Morning Mist · Valley-view double room", "Du Già", 420000],
    ["Mây Qua Nhà · Phòng gia đình", "Cloud House · Family room", "Đồng Văn", 780000],
    ["Bếp Ấm · Lodge có bữa sáng", "Warm Hearth · Lodge with breakfast", "Du Già", 550000],
    ["Gió Núi · Phòng riêng có Wi-Fi", "Mountain Breeze · Private rooms with Wi-Fi", "Đồng Văn", 620000],
    ["Sân Hoa · Lodge có phòng ba khách", "Flower Courtyard · Lodge with triple room", "Du Già", 690000],
  ],
  "motorbike-rentals": [
    ["Xe số 110 cc · Thuê theo ngày", "110 cc semi-automatic · Daily rental", "Hà Giang", 160000],
    ["Xe côn 150 cc · Thuê theo ngày", "150 cc manual · Daily rental", "Hà Giang", 390000],
    ["Xe số · Kèm dây chằng hành lý", "Semi-automatic · Luggage straps included", "Hà Giang", 190000],
    ["Xe côn địa hình · Yên cao", "Manual trail bike · Higher seat", "Hà Giang", 460000],
    ["Xe số · Kèm mũ bảo hiểm và áo mưa", "Semi-automatic · Helmet and rain poncho included", "Hà Giang", 175000],
    ["Xe côn · Kèm dụng cụ cơ bản", "Manual bike · Basic toolkit included", "Hà Giang", 350000],
  ],
  "easy-riders": [
    ["Easy Rider · Quản Bạ trong ngày", "Easy Rider · Quan Ba day trip", "Hà Giang · Quản Bạ", 850000],
    ["Easy Rider · Gói lái xe 3 ngày", "Easy Rider · 3-day rider package", "Đồng Văn", 2200000],
    ["Easy Rider · Xe máy và lái xe trong ngày", "Easy Rider · Motorcycle and rider for the day", "Hà Giang · Đồng Văn", 1250000],
    ["Easy Rider 3 ngày · Lưu trú chọn riêng", "3-day Easy Rider · Accommodation separate", "Du Già", 1100000],
    ["Easy Rider trong ngày · Kèm mũ bảo hiểm", "Easy Rider day trip · Helmet included", "Hà Giang · Du Già", 1850000],
    ["Easy Rider 3 ngày · Kèm xe máy và mũ bảo hiểm", "3-day Easy Rider · Motorcycle and helmet included", "Hà Giang · Đồng Văn", 2600000],
  ],
  transfers: [
    ["Xe riêng · Đón tại sân bay Nội Bài", "Private car · Noi Bai airport pickup", "Nội Bài · Hà Giang", 2300000],
    ["Xe riêng 4 chỗ · Hà Giang–Đồng Văn", "4-seat private car · Ha Giang–Dong Van", "Hà Giang · Đồng Văn", 1450000],
    ["Đưa đón Nội Bài · Chọn xe 4 hoặc 7 chỗ", "Noi Bai transfer · 4- or 7-seat vehicle", "Nội Bài · Hà Giang", 2800000],
    ["Xe riêng · Hà Giang–Hà Nội", "Private car · Ha Giang–Hanoi", "Hà Giang · Hà Nội", 2400000],
    ["Xe riêng 4 chỗ · Hà Giang–Du Già", "4-seat private car · Ha Giang–Du Gia", "Hà Giang · Du Già", 1750000],
    ["Xe riêng · Tối đa 3 khách đi Đồng Văn", "Private car to Dong Van · Up to 3 guests", "Hà Giang · Đồng Văn", 1950000],
  ],
  combos: [
    ["Xe khứ hồi + 2 đêm ở Du Già", "Return bus + 2 nights in Du Gia", "Hà Nội · Du Già", 2150000],
    ["Xe khứ hồi + 2 đêm ở Đồng Văn", "Return bus + 2 nights in Dong Van", "Hà Nội · Đồng Văn", 4650000],
    ["Lodge Du Già 2 đêm + Vé xe khứ hồi", "2 nights at a Du Gia lodge + return bus", "Hà Nội · Du Già", 2450000],
    ["Xe đêm + Trải nghiệm Loop 3 ngày + Homestay", "Overnight bus + 3-day Loop tour + homestay", "Hà Nội · Đồng Văn", 3500000],
    ["Xe khứ hồi + 2 đêm tại lodge ở Du Già", "Return bus + 2 nights at a Du Gia lodge", "Hà Nội · Du Già", 4250000],
    ["Lưu trú Đồng Văn 2 đêm + Vé xe khứ hồi", "2 nights in Dong Van + return bus", "Hà Nội · Đồng Văn", 3850000],
  ],
};
const seededCatalog = Object.entries(previewVariants).flatMap(([key, variants]) => {
  const service = key as Exclude<ServiceKey, "tours">;
  const templates = coreCatalog.filter((item) => item.service === service);
  return variants.map(([vi, en, location, price], index): TravelProduct => {
    const preferred = service === "bus-tickets"
      ? templates.find((item) => item.slug.includes(vi.includes("Limousine") ? "limousine" : "cabin"))
      : service === "motorbike-rentals"
        ? templates.find((item) => item.slug.includes(vi.includes("Xe số") ? "wave" : "xr"))
        : service === "transfers"
          ? templates.find((item) => item.slug.includes(location.includes("Nội Bài") || location.includes("Hà Nội") ? "noi-bai" : "dong-van"))
          : service === "easy-riders"
            ? templates.find((item) => item.slug === (vi.includes("3 ngày") ? "rider-loop-three-days" : "rider-one-day"))
          : service === "combos"
            ? templates.find((item) => item.slug.includes(vi.includes("Trải nghiệm") || vi.includes("Nhóm") ? "cham" : "thu-tha"))
            : undefined;
    const template = preferred ?? templates[index % templates.length];
    const slug = service + "-hanh-trinh-" + (index + 1);
    const ratio = price / template.price;
    return {
      ...template, id: slug, slug, title: l(vi, en), location, price,
      options: template.options.map((option) => ({ ...option, price: Math.round(option.price * ratio / 10000) * 10000 })),
      schedules: template.schedules.map((schedule) => ({
        ...schedule, id: slug + "-" + schedule.id,
        from: location.split(" · ")[0] || schedule.from,
        to: location.split(" · ")[1] || schedule.to,
      })),
      highlights: [l("Xem các hạng mục đi kèm", "See what is included")],
    };
  });
});
export const catalog: TravelProduct[] = [...coreCatalog, ...seededCatalog];

export const publicCatalog = catalog.filter((product) => product.service !== "tours");

export function getProduct(service: string, slug: string) {
  return catalog.find((p) => p.service === service && p.slug === slug);
}
