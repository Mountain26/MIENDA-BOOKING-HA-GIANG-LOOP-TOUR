import type { Localized, ServiceKey } from "./types";

const l = (vi: string, en: string): Localized => ({ vi, en });
const stories: Record<Exclude<ServiceKey, "tours">, [Localized, Localized, Localized]> = {
  combos: [
    l("Nhóm mình thích cách ghép chuyến xe đêm với hai đêm nghỉ lại. Có thêm thời gian ngồi ngoài hiên thay vì vội chuyển chặng.", "We liked combining the night ride with two nights in one place. More time on the terrace, less time rushing between stops."),
    l("Đi cùng gia đình nên mình ưu tiên ít đổi chỗ ở. Gói cuối tuần khá dễ hình dung, chỉ muốn phần giờ nhận phòng rõ hơn một chút.", "Travelling as a family, we wanted fewer changes of accommodation. The weekend plan was easy to picture; clearer check-in timing would help."),
    l("Mình muốn ở lại thêm một đêm và ghép xe về muộn hơn. Có phần so sánh các lựa chọn nên cả nhóm quyết nhanh hơn.", "We wanted an extra night and a later return. Comparing the options made the group decision easier."),
  ],
  "bus-tickets": [
    l("Mình thích không gian cabin riêng để nghỉ trước ngày khám phá. Phần điểm đón và chiều về nên để nổi bật hơn cho người đặt lần đầu.", "A private cabin sounds ideal before a day of exploring. Pickup points and return options could stand out more for first-time travellers."),
    l("Đi hai người nên mình xem cabin đôi trước. Thẻ thông tin gọn, dễ đối chiếu giờ đi và chi phí giữa các hạng xe.", "Travelling as a pair, we looked at double cabins first. The cards make departure times and vehicle classes easy to compare."),
    l("Mình chọn nhịp đi chậm, đến nơi rồi nghỉ một chút mới bắt đầu lịch trình. Muốn có thêm một lưu ý nhỏ về hành lý khi xem chi tiết.", "We would rather arrive and rest before starting the itinerary. A little more baggage information on the detail page would be useful."),
  ],
  homestays: [
    l("Một khoảng sân nhỏ và hiên nhìn ra núi là đúng kiểu mình tìm. Phòng gia đình cũng giúp dễ sắp xếp khi đi cùng em bé.", "A small courtyard and a mountain-facing porch are exactly what we look for. A family room makes travelling with a child easier to plan."),
    l("Mình thiên về phòng yên tĩnh, có không gian ngồi đọc sách. Bộ lọc theo khu vực và số khách khá tiện để chọn một nơi ở lâu hơn.", "We prefer a quiet room and somewhere to read. Area and group-size filters help when choosing a longer stay."),
    l("Thích ý tưởng nghỉ ở bản thay vì chỉ đi qua. Mình vẫn muốn xem rõ hơn bữa sáng và giờ nhận phòng trong từng loại phòng.", "We like the idea of staying in a village rather than passing through. Breakfast and check-in details would help us choose a room."),
  ],
  "motorbike-rentals": [
    l("Danh sách xe số và xe côn đặt cạnh nhau giúp mình dễ chọn hơn. Mình sẽ ưu tiên chiếc vừa sức và kiểm tra xe kỹ trước khi lên đường.", "Seeing semi-automatic and manual bikes together makes choosing easier. I would pick what suits my ability and inspect it before setting off."),
    l("Nhóm mình cần nhận và trả xe cùng một điểm. Phần so sánh trang bị và số ngày thuê giúp dự trù hành trình khá nhanh.", "Our group needs pickup and return at the same place. Comparing equipment and rental days makes planning quicker."),
    l("Mình xem gói nhiều ngày trước. Muốn thông tin mũ bảo hiểm, áo mưa và điều kiện nhận xe có thứ tự rõ hơn một chút.", "I looked at multi-day options first. A clearer order for helmet, rain gear and collection information would help."),
  ],
  "easy-riders": [
    l("Mình không muốn tự lái đường núi nên thích lựa chọn có người đồng hành. Có thời gian ngắm cảnh và dừng lại nhiều hơn là điều mình tìm.", "I would rather explore with a driver than ride mountain roads myself. Time to enjoy the views and stop along the way is what matters."),
    l("Đi theo nhóm nhỏ nên mình muốn giữ cùng nhịp dừng. Các gói theo ngày và theo chặng giúp cả nhóm dễ trao đổi hơn.", "As a small group, we want a shared pace. Day and route options make it easier to discuss the plan together."),
    l("Một ngày đi quanh Quản Bạ nghe vừa sức với lịch của mình. Nếu có thêm phần chuẩn bị hành lý ngắn gọn thì sẽ dễ quyết định hơn.", "A day around Quan Ba sounds right for my schedule. A short packing section would make the choice easier."),
  ],
  transfers: [
    l("Đi cùng bố mẹ nên mình ưu tiên xe riêng và ít phải chuyển chặng. Cách hiển thị điểm đón, điểm đến và số khách dễ xem trên điện thoại.", "Travelling with my parents, we prefer a private car and fewer changes. Pickup, destination and passenger information are easy to read on a phone."),
    l("Mình xem cả chiều đi và chiều về để sắp xếp chuyến bay. Có vài lựa chọn sức chứa khác nhau nên dễ hình dung cách đi của cả nhà.", "I compared outbound and return journeys around our flights. Different vehicle capacities help us picture a family trip."),
    l("Một chặng từ Hà Giang lên Đồng Văn là lựa chọn mình quan tâm. Mình muốn phần thời gian dừng nghỉ được giải thích thêm trong chi tiết.", "The Ha Giang to Dong Van option interests me. More detail about rest stops would be useful."),
  ],
};

const replies = [
  l("Cảm ơn bạn đã chia sẻ! Chúng mình ghi nhận nhịp đi bạn mong muốn và sẽ ưu tiên phần thông tin dễ so sánh, dễ lựa chọn hơn.", "Thank you for sharing! We have noted your preferred pace and will keep making the information easier to compare and choose from."),
  l("Cảm ơn góp ý rất cụ thể của bạn. Chúng mình sẽ làm rõ hơn các mốc thời gian và những điều cần chuẩn bị để cả nhóm dễ lên kế hoạch.", "Thank you for the specific feedback. We will make timing and preparation details clearer so your group can plan more easily."),
  l("Rất vui khi bạn tìm được một cách đi hợp với mình. Những góp ý về chi tiết dịch vụ sẽ giúp chúng mình tiếp tục hoàn thiện trải nghiệm.", "We are glad you found a way to travel that suits you. Your comments about the service details help us improve the experience."),
];
const names = ["An Nhiên", "Minh Kha", "Hà My", "Gia Linh", "Tuấn Phong", "Lena M."];

/** Fictional, owner-requested preview content. Never a verified-customer feed. */
export const seededReviews = Object.entries(stories).flatMap(([service, bodies], serviceIndex) =>
  Array.from({ length: 6 }, (_, index) => ({
    id: `preview-review-${service}-${index + 1}`,
    source: "fictional-seed" as const,
    service: service as Exclude<ServiceKey, "tours">,
    author: names[(index + serviceIndex) % names.length],
    rating: index === 4 && serviceIndex % 2 === 0 ? 3 : (index + serviceIndex) % 3 === 0 ? 4 : 5,
    title: [l("Một nhịp đi hợp với mình", "A pace that suits us"), l("Gọn gàng, dễ lên kế hoạch", "Simple to plan"), l("Thêm chút chi tiết sẽ tốt hơn", "A few more details would help")][index % 3],
    body: bodies[index % 3],
    reply: replies[(index + serviceIndex) % replies.length],
  })),
);
