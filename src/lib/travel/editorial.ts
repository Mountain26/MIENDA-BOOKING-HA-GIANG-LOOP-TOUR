import type { Localized } from "./types";
import { destinationArticles } from "./loop-destinations";
const l = (vi: string, en: string): Localized => ({ vi, en });
export type GuideArticle = {
  slug: string; category: Localized; title: Localized; summary: Localized;
  image: string; minutes: number;
  sections: { title: Localized; body: Localized }[];
  updated?: string;
  sources?: { title: string; url: string }[];
};
const originalArticles: GuideArticle[] = [
  {
    slug: "lich-trinh-3-ngay",
    category: l("Lịch trình", "Itineraries"),
    title: l(
      "Ba ngày trên cung đường Hà Giang",
      "Three days along the Ha Giang Loop",
    ),
    summary: l(
      "Một lịch trình cân bằng giữa những đoạn đường, khoảng nghỉ và thời gian khám phá.",
      "A rhythm of mountain roads, restful stops and time to explore.",
    ),
    image: "panorama.jpg",
    minutes: 6,
    sections: [
      {
        title: l(
          "Ngày đầu: làm quen nhịp núi",
          "Day one: find your mountain rhythm",
        ),
        body: l(
          "Khởi đầu tại Hà Giang, dành thời gian trao đổi lịch trình với đơn vị tổ chức trước khi lên đường. Lịch trình đi về phía Quản Bạ và Yên Minh, có những điểm dừng để nghỉ và ngắm cảnh. Không biến số kilômét thành mục tiêu của chuyến đi.",
          "Begin in Ha Giang and review the itinerary with your organiser before setting off. This route heads towards Quan Ba and Yen Minh, with breaks to rest and enjoy the landscape. Distance need not be the goal of your journey.",
        ),
      },
      {
        title: l(
          "Ngày hai: dành thời gian cho Đồng Văn",
          "Day two: make time for Dong Van",
        ),
        body: l(
          "Một ngày dành cho Đồng Văn và cảnh quan Mã Pí Lèng. Thời tiết, điều kiện đường và nhịp đi của đoàn quyết định thời gian dừng thực tế. Các hoạt động trên sông, nếu có, phải được nhà cung cấp xác nhận riêng.",
          "A day explores Dong Van and the Ma Pi Leng landscape. Weather, road conditions and the pace of your group determine the actual stops. Any river activity needs separate confirmation from the provider.",
        ),
      },
      {
        title: l(
          "Ngày ba: trở về có khoảng thở",
          "Day three: leave room for the return",
        ),
        body: l(
          "Có thể cân nhắc một chặng qua Du Già nếu phù hợp với tuyến và điều kiện thực tế. Giữ một khoảng đệm trước chuyến xe về; không lên lịch kết nối quá sát. Bài viết là gợi ý biên tập, không phải cam kết một tuyến cố định.",
          "A stretch through Du Gia may fit some routes and conditions. Leave a buffer before your onward bus rather than planning a tight connection. This is editorial inspiration, not a promise of a fixed operating route.",
        ),
      },
      {
        title: l("Đi cùng người lái địa phương", "Travel with a local rider"),
        body: l(
          "Nếu không muốn tự lái, hãy xem lựa chọn Easy Rider và thảo luận về hành lý, thời lượng và nhịp dừng. Chọn hành trình phù hợp với thời gian, sở thích và quy mô nhóm của bạn.",
          "If you prefer not to ride yourself, explore an Easy Rider package and discuss luggage, duration and stops. Services on this website are examples; no driver or place is being held for you.",
        ),
      },
    ],
  },
  {
    slug: "chuan-bi-hanh-trinh",
    category: l("Chuẩn bị", "Planning"),
    title: l(
      "Mang ít hơn, chuẩn bị kỹ hơn",
      "Pack lighter. Prepare with care.",
    ),
    summary: l(
      "Một danh sách ngắn cho hành trình linh hoạt: hành lý, thời gian và những câu cần hỏi trước chuyến đi.",
      "A compact planning checklist: luggage, timing and questions to ask before you travel.",
    ),
    image: "ha-giang.jpg",
    minutes: 5,
    sections: [
      {
        title: l("Hành lý gọn và dễ lấy", "Keep your luggage manageable"),
        body: l(
          "Ưu tiên đồ dùng thiết yếu, lớp áo linh hoạt và túi bảo vệ đồ khỏi mưa. Hỏi nhà cung cấp về giới hạn hành lý thực tế, nơi gửi hành lý lớn và đồ bảo hộ đã bao gồm. Không mặc định mọi dịch vụ đều có cùng tiêu chuẩn.",
          "Prioritise essentials, flexible clothing layers and a rain cover for your belongings. Ask your provider about luggage limits, large-bag storage and included protective equipment. Standards and inclusions vary by service.",
        ),
      },
      {
        title: l("Xác nhận cách di chuyển", "Confirm how you will travel"),
        body: l(
          "Với người tự lái, cần kiểm tra yêu cầu giấy phép, bảo hiểm và điều kiện thuê áp dụng trước khi chọn xe. Nếu không chắc, trao đổi với nhà cung cấp và cân nhắc dịch vụ có người lái. Website không xác minh điều kiện lái xe của bạn.",
          "For self-riding, verify applicable licence, insurance and rental requirements before choosing a motorcycle. If unsure, discuss them with the provider and consider a driver-led option. This does not verify your riding eligibility.",
        ),
      },
      {
        title: l("Chừa thời gian kết nối", "Allow a connection buffer"),
        body: l(
          "Ghi lại giờ đón và điểm đón do nhà cung cấp xác nhận, kiểm tra lại trước ngày đi. Những giờ chạy hiển thị trong trang web chỉ là thông tin. Đừng dùng chúng để sắp xếp một kết nối thực tế.",
          "Keep the pickup time and meeting point confirmed by your provider and reconfirm before travel. Times shown in this are data. Do not use them to arrange a real connection.",
        ),
      },
      {
        title: l("Trước khi quyết định", "Before deciding"),
        body: l(
          "Hỏi rõ tổng giá, hạng dịch vụ, các khoản không bao gồm, chính sách thay đổi và người hỗ trợ khi lịch trình thay đổi. Đặt yêu cầu không đồng nghĩa đã được giữ chỗ; cần có xác nhận thủ công trong quy trình kinh doanh thật.",
          "Ask about the full price, service class, exclusions, amendment terms and support if plans change. A request is not a reservation; the real business workflow requires manual confirmation.",
        ),
      },
    ],
  },
  {
    slug: "o-lai-mot-ban-lang",
    category: l("Văn hóa & lưu trú", "Culture & stays"),
    title: l(
      "Ở lại một bản làng, chậm hơn một chút",
      "Stay in a village. Slow down a little.",
    ),
    summary: l(
      "Chọn một nơi ở theo nhịp sinh hoạt, không gian và trải nghiệm bạn mong muốn.",
      "Choose a stay around its setting, daily rhythm and the experience you hope to have.",
    ),
    image: "panorama.jpg",
    minutes: 4,
    sections: [
      {
        title: l("Chọn không gian phù hợp", "Choose a setting that fits"),
        body: l(
          "Phòng riêng, phòng gia đình và giường chung mang đến những trải nghiệm khác nhau. Hỏi trước về không gian sinh hoạt, nhà tắm, bữa ăn và thời gian nhận phòng. Ảnh trên trang web không xác nhận hình ảnh của bất kỳ cơ sở có thật nào.",
          "Private rooms, family rooms and shared sleeping spaces offer different experiences. Ask about shared areas, bathrooms, meals and check-in arrangements. illustrations do not represent verified photographs of a real property.",
        ),
      },
      {
        title: l("Làm khách một cách tử tế", "Be a considerate guest"),
        body: l(
          "Xin phép trước khi chụp người dân hoặc không gian riêng, tôn trọng hướng dẫn của chủ nhà và hạn chế tiếng ồn. Lắng nghe câu chuyện của nơi mình đến; không biến trải nghiệm địa phương thành một danh sách phải hoàn thành.",
          "Ask before photographing people or private spaces, follow your host’s guidance and keep noise considerate. Make room for the stories of the place you visit rather than treating local life as a checklist.",
        ),
      },
      {
        title: l("Nói rõ điều bạn cần", "Explain what you need"),
        body: l(
          "Trao đổi riêng với đơn vị tiếp nhận thật về nhu cầu ăn uống hoặc hỗ trợ cần thiết khi kênh liên hệ chính thức được mở. Không nhập thông tin cá nhân hoặc thông tin nhạy cảm vào trang web này.",
          "Discuss any dietary or assistance needs privately with the actual provider once an official contact channel is available. Do not enter personal or sensitive information on this website.",
        ),
      },
    ],
  },
];
export const articles: GuideArticle[] = [...originalArticles, ...destinationArticles];
export const staticTitles = {
  about: l(
    "Những hành trình bắt đầu từ Hà Giang",
    "Journeys that begin in Ha Giang",
  ),
  contact: l("Cùng lên kế hoạch chuyến đi", "Let’s plan your journey"),
  faq: l("Trước khi bạn lên đường", "Before you set off"),
  privacy: l("Quyền riêng tư trong trang web", "Privacy"),
  terms: l("Điều khoản sử dụng trang web", "terms of use"),
  "booking-policy": l(
    "Yêu cầu trước. Xác nhận sau.",
    "Request first. Confirm manually.",
  ),
  "booking-lookup": l("Tra cứu yêu cầu", "Look up a request"),
  "demo-admin": l("Không gian quản trị", "administration"),
} satisfies Record<string, Localized>;
export type StaticKey = keyof typeof staticTitles;
export const faqs = [
  [
    l(
      "Yêu cầu của tôi có được gửi cho nhân viên không?",
      "Is my request sent to staff?",
    ),
    l(
      "Không. Trang web chỉ lưu các lựa chọn trong trình duyệt này. Không có email, tin nhắn, giữ chỗ hay xác nhận thật được gửi đi.",
      "No. This website saves choices in this browser only. It sends no email, message, reservation or real confirmation.",
    ),
  ],
  [
    l("Có cần thanh toán trực tuyến không?", "Do I need to pay online?"),
    l(
      "Không có thanh toán trực tuyến. Trong mô hình kinh doanh dự kiến, nhân viên sẽ kiểm tra và xác nhận thủ công trước khi thỏa thuận bước tiếp theo.",
      "There is no online payment. In the intended business workflow, staff will check availability and confirm manually before agreeing on next steps.",
    ),
  ],
  [
    l(
      "Thuận Thực có cung cấp chỗ trống trực tiếp ở đây không?",
      "Is Thuận Thực live inventory available here?",
    ),
    l(
      "Chưa. Thuận Thực là đối tác vận chuyển chiến lược có quan hệ gia đình với chủ doanh nghiệp. Chưa có kết nối kho vé bên ngoài; giờ xe và giá tham khảo không phải dữ liệu vận hành đã xác minh của Thuận Thực.",
      "No. Thuận Thực is a strategic transport partner with a family relationship to the business owner. No external ticket inventory is connected; times and prices are not verified Thuận Thực operating data.",
    ),
  ],
  [
    l("Có thể tùy chỉnh combo không?", "Can I customise a combo?"),
    l(
      "Có thể thử chọn các thành phần trong biểu mẫu combo. Tổng tiền là phép tính, không phải báo giá hay tình trạng chỗ thực tế.",
      "You can try selecting components in the combo form. The total is an estimate, not a quotation or live availability.",
    ),
  ],
  [
    l(
      "Tôi có cần nhập tên hay số điện thoại không?",
      "Do I enter a name or phone number?",
    ),
    l(
      "Không. Chỉ sử dụng hồ sơ khách và các lựa chọn có sẵn. Không lưu thông tin khách thật trong trang web.",
      "No. Use the traveller profile and preset choices. Do not store real customer details on this website.",
    ),
  ],
  [
    l(
      "Làm sao thay đổi hoặc hủy yêu cầu?",
      "How do I change or cancel a request?",
    ),
    l(
      "Tra cứu mã trên cùng trình duyệt. Bạn có thể hủy yêu cầu hoặc thử chuyển trạng thái trong không gian quản trị. Đây không phải thao tác với nhà cung cấp thật.",
      "Look up the reference in the same browser. Cancel a request or try status processing in administration. These actions do not contact a real provider.",
    ),
  ],
];
