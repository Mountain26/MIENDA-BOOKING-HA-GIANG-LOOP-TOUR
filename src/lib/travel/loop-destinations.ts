import type { Localized } from "./types";

const l = (vi: string, en: string): Localized => ({ vi, en });
const tourism = "https://vietnam.travel/things-to-do/ha-giang-loop-four-day-road-trip/";
const overview = "https://vietnam.travel/things-to-do/ha-giang-loop/";
const routeGuide = "https://mapilengpass.com/ha-giang-loop-map/";

export const loopStops = [
  { id: "km0", name: "Hà Giang · Km 0", x: 320, y: 1155, side: "bottom", slug: "cot-moc-km0", kind: "start" },
  { id: "bac-sum", name: "Đèo Bắc Sum", x: 245, y: 1010, side: "left", slug: "deo-bac-sum", kind: "pass" },
  { id: "quan-ba", name: "Cổng trời Quản Bạ", x: 260, y: 800, side: "left", slug: "cong-troi-quan-ba", kind: "view" },
  { id: "pine", name: "Rừng thông Yên Minh", x: 245, y: 630, side: "bottom", slug: "yen-minh-rung-thong", kind: "forest" },
  { id: "tree", name: "Cây cô đơn", x: 365, y: 690, side: "right", slug: "yen-minh-rung-thong", kind: "view", branch: true },
  { id: "yen-minh", name: "Yên Minh", x: 435, y: 540, side: "right", slug: "yen-minh-rung-thong", kind: "town" },
  { id: "tham-ma", name: "Dốc Thẩm Mã", x: 430, y: 435, side: "left", slug: "doc-tham-ma", kind: "pass" },
  { id: "chin-khoanh", name: "Dốc Chín Khoanh", x: 505, y: 345, side: "left", slug: "doc-chin-khoanh", kind: "pass" },
  { id: "sung-la", name: "Sủng Là", x: 575, y: 275, side: "left", slug: "sung-la-lung-cam", kind: "village" },
  { id: "vuong", name: "Dinh thự họ Vương", x: 690, y: 235, side: "bottom", slug: "dinh-thu-ho-vuong", kind: "heritage" },
  { id: "lo-lo", name: "Lô Lô Chải", x: 790, y: 145, side: "left", slug: "lung-cu-lo-lo-chai", kind: "village" },
  { id: "lung-cu", name: "Cột cờ Lũng Cú", x: 840, y: 65, side: "right", slug: "lung-cu-lo-lo-chai", kind: "flag" },
  { id: "dong-van", name: "Phố cổ Đồng Văn", x: 945, y: 280, side: "right", slug: "pho-co-dong-van", kind: "town" },
  { id: "ma-pi-leng", name: "Mã Pí Lèng", x: 1020, y: 425, side: "left", slug: "deo-ma-pi-leng", kind: "pass" },
  { id: "pa-vi", name: "Pả Vi", x: 960, y: 550, side: "left", slug: "pa-vi-meo-vac", kind: "village" },
  { id: "nho-que", name: "Sông Nho Quế", x: 1100, y: 610, side: "bottom", slug: "song-nho-que", kind: "river", branch: true },
  { id: "meo-vac", name: "Mèo Vạc", x: 935, y: 710, side: "right", slug: "pa-vi-meo-vac", kind: "town" },
  { id: "mau-due", name: "Mậu Duệ", x: 755, y: 810, side: "right", slug: "mau-due-duong-ve", kind: "town" },
  { id: "du-gia", name: "Du Già", x: 635, y: 1010, side: "right", slug: "du-gia-thung-lung", kind: "village" },
  { id: "lung-tam", name: "Lùng Tám", x: 440, y: 910, side: "right", slug: "lung-tam-det-lanh", kind: "village", branch: true },
] as const;

export const loopDistances = [
  { from: "Hà Giang", to: "Quản Bạ", km: "45–50", x: 160, y: 1120 },
  { from: "Quản Bạ", to: "Yên Minh", km: "≈ 50", x: 165, y: 710 },
  { from: "Yên Minh", to: "Đồng Văn", km: "45–50", x: 535, y: 475 },
  { from: "Đồng Văn", to: "Lũng Cú", km: "≈ 25 / chiều", enKm: "≈ 25 / way", x: 1030, y: 160 },
  { from: "Đồng Văn", to: "Mèo Vạc", km: "≈ 22", x: 1100, y: 475 },
  { from: "Mèo Vạc", to: "Du Già", km: "≈ 75", x: 885, y: 920 },
  { from: "Du Già", to: "Hà Giang", km: "≈ 80", x: 510, y: 1170 },
] as const;

type Destination = {
  slug: string;
  title: Localized;
  summary: Localized;
  setting: Localized;
  experience: Localized;
  connection: Localized;
  sources: { title: string; url: string }[];
};
const source = (url = tourism, title = "Vietnam Tourism") => [{ title, url }];
export const loopDestinations: Destination[] = [
  {
    slug: "cot-moc-km0", title: l("Cột mốc Km 0: bắt đầu một vòng Hà Giang", "Km 0: where the Hà Giang Loop begins"),
    summary: l("Điểm hẹn ở trung tâm Hà Giang trước khi qua Bắc Sum và lên cao nguyên đá.", "A meeting point in central Hà Giang before Bắc Sum and the karst plateau."),
    setting: l("Km 0 là dấu mốc khởi hành trên sơ đồ hành trình này. Từ khu vực trung tâm Hà Giang, tuyến đi hướng lên Bắc Sum, Quản Bạ rồi Yên Minh; chặng về qua Du Già khép lại vòng cung. Hình dáng bản đồ giúp bạn hình dung mối nối giữa các vùng, còn đường đi thực tế cần xem lại trước chuyến đi.", "Km 0 marks the start of this illustrated itinerary. From central Hà Giang, the route heads towards Bắc Sum, Quản Bạ and Yên Minh. The return through Du Già closes the circuit. The map explains the connections between places; check the actual roads separately before departure."),
    experience: l("Chụp một tấm ảnh cùng cột mốc và cả nhóm trước khi khởi hành. Một khung hình đủ rộng để thấy địa điểm sẽ kể chuyện rõ hơn ảnh chỉ có người. Sau đó dành ít phút kiểm tra đồ dùng và thống nhất điểm dừng đầu tiên với người đi cùng.", "Take a group photograph with the milestone before setting off. Leave enough room in the frame to show the place as well as the people. Afterwards, check your belongings and agree on the first stop with your companions."),
    connection: l("Chặng Hà Giang–Quản Bạ thường được ghi khoảng 45–50 km trong các hướng dẫn đã đối chiếu. Đây là khoảng cách cả chặng, không phải số km từ cột mốc đến riêng đèo Bắc Sum.", "The Hà Giang–Quản Bạ stage is approximately 45–50 km in the compared route guides. That is the whole stage, not the distance from the milestone to Bắc Sum alone."), sources: source(routeGuide, "Ma Pi Leng Pass Guides · bảng chặng đường"),
  },
  {
    slug: "deo-bac-sum", title: l("Đèo Bắc Sum: những khúc cua đầu tiên", "Bắc Sum Pass: the first mountain bends"),
    summary: l("Chặng lên núi nối khu vực Hà Giang với hướng đi Quản Bạ.", "The first climb from Hà Giang towards Quản Bạ."),
    setting: l("Bắc Sum nằm trên hướng đi từ Hà Giang lên Quản Bạ. Đường bắt đầu đổi cao độ, những khúc cua xuất hiện liên tiếp và cảnh quan mở dần từ thung lũng lên sườn núi. Trên bản đồ, đây là điểm đầu tiên sau Km 0 để bạn nhận ra hành trình đã bước vào vùng đường đèo.", "Bắc Sum lies on the approach from Hà Giang to Quản Bạ. The road gains height through repeated bends as the valley gives way to mountain slopes. On the map, it is the first stop after Km 0 and the beginning of the mountain-road section."),
    experience: l("Một góc nhìn từ nơi dừng xe phù hợp có thể ghi được nhiều lớp đường và sườn đồi. Nếu có sương, hãy giữ bầu không khí đó trong ảnh thay vì cố tìm một tầm nhìn xa. Tránh đứng giữa khúc cua để chụp đoàn xe đi tới.", "A suitable stopping place can frame several layers of road and hillside. If mist limits the view, photograph that atmosphere instead of chasing a distant panorama. Keep the road and its bends clear when photographing your group."),
    connection: l("Bắc Sum và Cổng trời Quản Bạ thuộc cùng chặng Hà Giang–Quản Bạ. Không cộng thêm một lần khoảng cách 45–50 km cho mỗi điểm: số này mô tả cả chặng từ thành phố.", "Bắc Sum and Quản Bạ Heaven’s Gate belong to the same Hà Giang–Quản Bạ stage. Do not add 45–50 km for each stop: that figure describes the stage from the city."), sources: source(routeGuide, "Ma Pi Leng Pass Guides"),
  },
  {
    slug: "cong-troi-quan-ba", title: l("Cổng trời Quản Bạ và góc nhìn xuống Tam Sơn", "Quản Bạ Heaven’s Gate and the Tam Sơn valley"),
    summary: l("Một điểm nhìn để hiểu vì sao con đường lên cao nguyên luôn có những khoảng dừng.", "A viewpoint that gives the climb its sense of scale."),
    setting: l("Cổng trời Quản Bạ mở tầm nhìn xuống thung lũng Tam Sơn và cảnh quan Núi Đôi. Đường đi qua khu vực này nối chặng từ Hà Giang với hướng Yên Minh. Một địa danh có thể xuất hiện trên bản đồ bằng cả tên cổng trời, thị trấn và núi; đó không phải ba chặng đường tách biệt.", "Quản Bạ Heaven’s Gate looks over the Tam Sơn valley and the Twin Mountains landscape. It connects the climb from Hà Giang with the road towards Yên Minh. A map may show the gate, the town and the mountains as different landmarks, rather than separate long stages."),
    experience: l("Thử một ảnh toàn cảnh để giữ đường nét của thung lũng, rồi một ảnh gần hơn với nhóm bạn ở phía trước. Mây và độ trong của không khí quyết định phần cảnh nhìn thấy; không cần cố tái hiện một ảnh mẫu nếu hôm đó thời tiết khác.", "Start with a wide view of the valley, then make a closer photograph with your companions in the foreground. Clouds and visibility shape what you can see. Let the day’s conditions determine the photograph rather than copying a reference."),
    connection: l("Sau Quản Bạ, chặng đi Yên Minh được các bảng hướng dẫn ghi khoảng 50 km. Nhánh ghé Lùng Tám và các điểm dừng trong thung lũng cần tính riêng khi lập lịch thực tế.", "The next stage from Quản Bạ to Yên Minh is approximately 50 km in the compared guides. A visit to Lùng Tám or other valley stops adds its own time to the itinerary."), sources: source(overview),
  },
  {
    slug: "yen-minh-rung-thong", title: l("Yên Minh: rừng thông và những nhánh đường", "Yên Minh: pine forest and alternative roads"),
    summary: l("Đọc đúng hai nhánh trên sơ đồ trước khi chọn đường qua rừng thông hay điểm cây cô đơn.", "Understand the alternative branches before choosing the forest road or the lone-tree stop."),
    setting: l("Khu vực Yên Minh được biết đến với những đồi thông trên hành trình lên Đồng Văn. Bảng tham khảo có hai nhánh giữa Quản Bạ và Yên Minh: nhánh qua rừng thông và nhánh ghi điểm cây cô đơn. Bản đồ giữ hai nét đường để thể hiện lựa chọn này, không gộp chúng thành một tuyến duy nhất.", "Pine-covered hills are part of the Yên Minh approach towards Đồng Văn. The supplied reference shows two branches from Quản Bạ: one by the pine forest and one marked by a lone tree. This map preserves both lines instead of merging them into one road."),
    experience: l("Ở rừng thông, có thể chọn khung hình dọc để thấy thân cây và lớp tán thay vì chỉ chụp bãi dừng. Với điểm cây cô đơn, hãy xác nhận đúng vị trí cùng người dẫn đường vì tên gọi trên các sơ đồ có thể không thống nhất.", "In the forest, a vertical frame can show the trunks and canopy rather than only the stopping area. For the lone-tree landmark, confirm the exact location with your guide: informal place names can vary between maps."),
    connection: l("Khoảng 50 km là tham khảo cho chặng Quản Bạ–Yên Minh, không xác nhận chiều dài của từng nhánh nhỏ. Từ Yên Minh lên Đồng Văn còn khoảng 45–50 km tùy cách chọn đường và tính điểm đầu cuối.", "Approximately 50 km refers to the Quản Bạ–Yên Minh stage, not a measured length for each alternative branch. Yên Minh to Đồng Văn is roughly another 45–50 km, depending on the road and endpoints used."), sources: source(routeGuide, "Ma Pi Leng Pass Guides"),
  },
  {
    slug: "doc-tham-ma", title: l("Dốc Thẩm Mã: nhìn lại con đường vừa đi", "Thẩm Mã: looking back at the climbing road"),
    summary: l("Những đoạn cua nối nhau trên hướng từ Yên Minh lên cao nguyên Đồng Văn.", "A chain of bends on the climb from Yên Minh towards Đồng Văn."),
    setting: l("Thẩm Mã là điểm đường đèo trên hướng Yên Minh–Đồng Văn. Cảnh quan đáng chú ý ở đây là đường uốn qua các sườn núi đá, thường được ngắm từ một vị trí cao hơn. Trên sơ đồ, Thẩm Mã nằm trước chuỗi điểm Chín Khoanh, Sủng Là và Sà Phìn.", "Thẩm Mã is a mountain-road landmark on the Yên Minh–Đồng Văn approach. Its defining view is the road bending through rocky slopes, often seen from higher ground. On this schematic it comes before Chín Khoanh, Sủng Là and Sà Phìn."),
    experience: l("Để đường cong làm chủ thể chính và đặt người ở một bên khung hình. Nếu khu vực đông, hãy đợi một nhịp thay vì bước ra mép đường. Việc chụp người dân hoặc trẻ em cần sự đồng ý; cảnh quan không đòi hỏi phải có một nhân vật địa phương trong ảnh.", "Let the curve of the road lead the photograph and place people to one side. If the stopping area is busy, wait rather than stepping into the road. Ask permission before photographing residents; a landscape does not require a local person as a prop."),
    connection: l("Thẩm Mã thuộc chặng Yên Minh–Đồng Văn, không phải tên thay thế cho dốc Chín Khoanh. Hai điểm được vẽ riêng để bạn theo dõi thứ tự dừng trên đường lên.", "Thẩm Mã belongs to the Yên Minh–Đồng Văn stage. It is not another name for Chín Khoanh; the two landmarks have separate markers to keep the sequence clear."), sources: source(routeGuide, "Ma Pi Leng Pass Guides"),
  },
  {
    slug: "doc-chin-khoanh", title: l("Dốc Chín Khoanh: từ Phố Cáo lên Sủng Là", "Chín Khoanh: the road from Phố Cáo to Sủng Là"),
    summary: l("Đúng tên Chín Khoanh, đúng vị trí trong chuỗi đường lên Đồng Văn.", "The distinct hairpin section between Phố Cáo and Sủng Là."),
    setting: l("Dốc Chín Khoanh là đoạn đường nối khu vực Phố Cáo với Sủng Là. Những khúc cua xếp theo sườn núi tạo nên hình dáng dễ nhận ra trên sơ đồ. Đây là một điểm khác với Thẩm Mã, nên dành cho mỗi con dốc một góc nhìn riêng.", "Chín Khoanh is the winding section between Phố Cáo and Sủng Là. Its stacked bends make a distinctive shape on a route diagram. It is a separate landmark from Thẩm Mã, not an alternative spelling of that pass."),
    experience: l("Một ảnh rộng sẽ giúp thấy quan hệ giữa con dốc và thung lũng. Sau ảnh toàn cảnh, thử giữ một chi tiết nhỏ như mặt đường, bờ đá hoặc lớp núi phía sau để bộ ảnh có cả quy mô và chất liệu.", "A wide photograph explains how the slope sits above the valley. Follow it with a smaller detail, such as road texture, a stone edge or a distant ridge, to give the sequence both scale and a sense of place."),
    connection: l("Có thể nối điểm này với Sủng Là và Dinh thự họ Vương trong cùng hướng đi lên Đồng Văn. Khoảng cách của cả chặng không nên dùng làm khoảng cách riêng giữa hai điểm check-in.", "This stop connects naturally with Sủng Là and the Vương residence on the way towards Đồng Văn. A whole-stage distance should not be read as the distance between two neighbouring viewpoints."), sources: source("https://baoquangninh.vn/doc-chin-khoanh-o-ha-giang-nhin-tu-tren-cao-post3343352.html", "Báo Quảng Ninh · thông tin TTXTDL Hà Giang"),
  },
  {
    slug: "sung-la-lung-cam", title: l("Sủng Là và Lũng Cẩm: nhà, đá và thung lũng", "Sủng Là and Lũng Cẩm: houses, stone and valley"),
    summary: l("Một khoảng dừng khám phá bản làng giữa chặng Yên Minh–Đồng Văn.", "A village stop along the Yên Minh–Đồng Văn stage."),
    setting: l("Sủng Là là thung lũng trên hướng đi qua Phố Cáo và Chín Khoanh. Lũng Cẩm thường được nhắc cùng Nhà của Pao trong các gợi ý tham quan khu vực này. Thay vì chỉ nhìn những khúc cua từ trên cao, điểm dừng đưa hành trình xuống gần mái nhà, lối đi và những bờ đá.", "Sủng Là is the valley reached beyond Phố Cáo and Chín Khoanh. Lũng Cẩm is commonly associated with Pao’s House in local visit guides. It brings the journey down from distant road views to houses, village lanes and stone boundaries."),
    experience: l("Đi chậm trong những lối được phép tham quan và hỏi trước khi bước vào không gian sinh hoạt. Một bức ảnh về cánh cửa hay bờ đá có thể kể về địa điểm mà không làm gián đoạn cuộc sống trong làng.", "Walk through permitted visitor areas and ask before entering living spaces. A doorway or a stone boundary can tell a story about the village without interrupting the people who live there."),
    connection: l("Sau Sủng Là, có thể tiếp tục về Sà Phìn để ghé Dinh thự họ Vương, rồi chọn hướng Đồng Văn hoặc nhánh Lũng Cú. Giá vé và giờ mở cửa không được mặc định từ sơ đồ tuyến.", "From Sủng Là, continue towards Sà Phìn and the Vương residence before choosing Đồng Văn or the Lũng Cú detour. Opening hours and admission are separate from the route diagram."), sources: source("https://hagiangparamotor.com/blog/nha-cua-pao-lung-cam-sung-la", "Hà Giang Paramotor · cẩm nang Lũng Cẩm"),
  },
  {
    slug: "dinh-thu-ho-vuong", title: l("Dinh thự họ Vương ở Sà Phìn", "The Vương family residence at Sà Phìn"),
    summary: l("Một điểm dừng kiến trúc và lịch sử trước khi nối sang Lũng Cú hoặc Đồng Văn.", "An architectural and historical stop before Lũng Cú or Đồng Văn."),
    setting: l("Dinh thự họ Vương nằm ở Sà Phìn và được nhắc trong các hướng dẫn khám phá cao nguyên đá. Trên sơ đồ tham khảo, đây là điểm gần nơi tách hướng lên phía Lũng Cú. Cách gọi Dinh Vua Mèo trong lời giới thiệu du lịch cũng chỉ khu di tích này.", "The Vương family residence stands at Sà Phìn and appears in guides to the karst plateau. On this schematic it sits near the northern detour towards Lũng Cú. Travel guides may also call it the Hmong King’s Palace."),
    experience: l("Dành thời gian nhìn các lớp sân, cửa và vật liệu kiến trúc thay vì chỉ chụp mặt ngoài. Nếu muốn hiểu về những người từng sống ở đây, hãy tìm phần thuyết minh tại di tích; đừng dùng một tên gọi du lịch để suy ra toàn bộ lịch sử của địa điểm.", "Look at the courtyards, doorways and building materials rather than only the entrance. For the lives and history connected to the residence, use the interpretation provided at the site instead of relying on its tourism nickname."),
    connection: l("Lũng Cú là nhánh ghé thêm ở phía bắc. Map thể hiện cả hướng vòng qua Lũng Cú và đường nối về Đồng Văn để người xem hiểu vì sao lịch trình có thể dài hơn tuyến đi thẳng.", "Lũng Cú is an additional northern visit. The map shows that detour alongside the connection towards Đồng Văn, explaining why an itinerary with the flag tower takes longer than the direct stage."), sources: source(tourism),
  },
  {
    slug: "lung-cu-lo-lo-chai", title: l("Lũng Cú và Lô Lô Chải dưới chân núi Rồng", "Lũng Cú and Lô Lô Chải below Dragon Mountain"),
    summary: l("Cột cờ và bản làng là hai điểm ghé riêng trong cùng nhánh phía bắc.", "The flag tower and village are distinct stops on the northern detour."),
    setting: l("Cột cờ Lũng Cú nằm trên núi Rồng; Lô Lô Chải là bản làng ở khu vực phía dưới. Trên bản đồ, hai điểm đứng gần nhau nhưng được đánh dấu riêng để không biến cả chuyến ghé thành một lần chụp cờ. Không đồng nhất cột cờ với điểm cực Bắc địa lý.", "Lũng Cú’s flag tower stands on Dragon Mountain, with Lô Lô Chải village below. They are close together but have separate map markers: a village visit offers a different experience from the tower. The flag tower is not the same place as Vietnam’s geographic northernmost point."),
    experience: l("Ở cột cờ, chọn một góc thấy cả địa hình phía dưới. Khi xuống làng, chú ý các ngôi nhà và đời sống xung quanh; xin phép trước khi chụp người hoặc vào sân nhà. Lối tiếp cận, phương tiện được vào và việc phân luồng có thể thay đổi, nên hỏi lại tại địa phương.", "At the tower, include some of the landscape below in your photograph. In the village, notice the houses and everyday life, and ask before photographing people or entering courtyards. Local vehicle access and traffic arrangements can change; check them locally."),
    connection: l("Các bảng khoảng cách đối chiếu ghi Đồng Văn–Lũng Cú khoảng 25 km một chiều. Con số này không phải tổng vòng ghé từ Sà Phìn qua làng rồi về thị trấn, và không bao gồm thời gian tham quan.", "The compared distance tables put Đồng Văn–Lũng Cú at approximately 25 km one way. This is not the full loop from Sà Phìn through the village and back to town, nor does it include visiting time."), sources: source("https://csdl.vietnamtourism.gov.vn/dest/?item=459", "Cơ sở dữ liệu du lịch · Cột cờ Lũng Cú"),
  },
  {
    slug: "pho-co-dong-van", title: l("Phố cổ Đồng Văn: dừng lại giữa cao nguyên đá", "Đồng Văn Old Quarter: a pause on the karst plateau"),
    summary: l("Điểm thị trấn trên sơ đồ nối nhánh Lũng Cú với chặng Mã Pí Lèng.", "The town stop connecting Lũng Cú with the Mã Pí Lèng stage."),
    setting: l("Đồng Văn có khu phố cổ và không gian chợ, nằm trong hành trình khám phá cao nguyên đá. Phố cổ nằm sau nhánh Lũng Cú và trước hướng sang Mã Pí Lèng trong hành trình này. Đừng nhầm Đồng Văn với Phố Cáo, một điểm khác trên đường từ Yên Minh lên.", "Đồng Văn has an old quarter and market area within the karst plateau journey. The town connects the Lũng Cú detour with the road towards Mã Pí Lèng. It is distinct from Phố Cáo, which lies earlier on the approach from Yên Minh."),
    experience: l("Thay vì chỉ giữ một ảnh toàn phố, có thể kể một chuỗi ngắn gồm mặt tiền, một chi tiết vật liệu và sinh hoạt ở không gian công cộng. Nếu ghé quán hoặc khu mua bán, hãy tôn trọng người đang sử dụng không gian đó.", "Build a short sequence with a street view, a material detail and a scene in a public space. In cafés and trading areas, make room for the people who use them rather than treating the street as a photo set."),
    connection: l("Từ Đồng Văn tới Mèo Vạc qua Mã Pí Lèng được ghi khoảng 22 km trong các bảng tuyến đã đối chiếu. Đây là chặng nên dành thời gian ngắm cảnh, không suy ra thời gian đi chỉ từ số km.", "The compared route tables put Đồng Văn to Mèo Vạc over Mã Pí Lèng at approximately 22 km. Allow for viewpoints; the kilometre count alone does not determine how long the stage takes."), sources: source(tourism),
  },
  {
    slug: "deo-ma-pi-leng", title: l("Mã Pí Lèng: đường trên cao, sông ở phía dưới", "Mã Pí Lèng: the high road above the river"),
    summary: l("Đoạn đường đèo nối Đồng Văn và Mèo Vạc, nhìn xuống cảnh quan sông Nho Quế.", "The pass between Đồng Văn and Mèo Vạc above the Nho Quế landscape."),
    setting: l("Mã Pí Lèng là đoạn đường đèo giữa Đồng Văn và Mèo Vạc. Sông Nho Quế nằm sâu phía dưới, tạo nên sự khác biệt giữa điểm nhìn từ đường cao và trải nghiệm xuống khu vực sông. Map giữ đường đèo trên tuyến chính, còn nhánh xuống sông có nét riêng.", "Mã Pí Lèng is the pass between Đồng Văn and Mèo Vạc. The Nho Quế lies below, so a viewpoint on the high road is different from a visit down to the river. The map keeps the pass on the main line and the river visit on a separate branch."),
    experience: l("Tại điểm dừng được phép, để con sông hoặc lớp núi dẫn mắt vào ảnh. Một tấm ảnh đẹp không cần bước ra ngoài khu vực bảo vệ hay lên một mỏm đá. Độ trong của không khí sẽ quyết định lượng chi tiết thấy được phía xa.", "At a permitted viewpoint, let the river or ridgelines lead the photograph. A good image does not require stepping beyond barriers or onto a rock ledge. Visibility determines how much of the distant landscape appears."),
    connection: l("Khoảng 22 km là tham khảo cho cả Đồng Văn–Mèo Vạc, bao gồm hướng qua đèo. Nếu thêm nhánh sông Nho Quế hoặc dừng tại Pả Vi, hãy tính riêng thời gian kết nối và tham quan.", "Approximately 22 km refers to the complete Đồng Văn–Mèo Vạc stage across the pass. A river excursion or a Pả Vi stop needs additional connection and visiting time."), sources: source(tourism),
  },
  {
    slug: "song-nho-que", title: l("Sông Nho Quế: một nhánh ghé dưới chân đèo", "Nho Quế River: a separate visit below the pass"),
    summary: l("Phân biệt ngắm sông từ Mã Pí Lèng với việc đi xuống khu vực sông.", "Seeing the river from Mã Pí Lèng is different from going down to it."),
    setting: l("Sông Nho Quế gắn với cảnh quan hẻm vực dưới Mã Pí Lèng. Dòng nước và những vách núi là hình ảnh quen thuộc trong các giới thiệu về chặng Đồng Văn–Mèo Vạc. Ngắm sông từ đường đèo và đi xuống khu vực mặt nước là hai trải nghiệm cần bố trí thời gian riêng.", "The Nho Quế is part of the canyon landscape below Mã Pí Lèng. Its water and steep surrounding cliffs feature in descriptions of the Đồng Văn–Mèo Vạc stage. The river has a separate marker from the pass above it."),
    experience: l("Một ảnh từ trên cao kể về quy mô hẻm vực; một ảnh ở gần mặt nước cho cảm giác hoàn toàn khác. Nếu muốn đi thuyền, cần kiểm tra điểm tiếp cận, đơn vị vận hành và điều kiện trong ngày. Bài này không xác nhận giá vé hay một hoạt động đang mở.", "A view from above explains the canyon’s scale; a photograph close to the water tells a different story. If you want a boat excursion, check the access point, operator and conditions on the day. This article does not confirm ticket prices or current operating status."),
    connection: l("Nhánh sông trên map tách khỏi đường chính ở khu vực hướng Pả Vi–Mèo Vạc để dễ đọc sơ đồ. Nét vẽ không chỉ định một bến thuyền hoặc lối xuống cụ thể.", "The map separates the river branch from the main road around the Pả Vi–Mèo Vạc area for clarity. Its line does not identify a specific boat landing or descent road."), sources: source(tourism),
  },
  {
    slug: "pa-vi-meo-vac", title: l("Pả Vi và Mèo Vạc: sau những khúc đèo", "Pả Vi and Mèo Vạc: beyond the mountain pass"),
    summary: l("Hai điểm riêng trên đường rời Mã Pí Lèng để nối về Mậu Duệ.", "Two distinct stops between Mã Pí Lèng and the Mậu Duệ return."),
    setting: l("Mèo Vạc là điểm nối sau chặng đường đèo từ Đồng Văn. Pả Vi được đặt riêng trên sơ đồ trước thị trấn, theo bố cục bảng tham khảo. Việc tách hai điểm giúp bạn hình dung một chuyến ghé bản làng khác với điểm nghỉ hoặc kết nối ở thị trấn.", "Mèo Vạc follows the pass from Đồng Văn. Pả Vi has its own marker before the town, preserving the supplied route reference. Separating them distinguishes a village visit from a town stop or onward connection."),
    experience: l("Dành thời gian quan sát không gian bản và phố trước khi chọn ảnh. Nếu có hoạt động sinh hoạt hoặc mua bán, hỏi trước khi chụp gần. Với điểm dừng nghỉ, nên biết chỗ đón lại và giờ hẹn của đoàn để không bị tách nhịp chuyến đi.", "Look around the village and town before choosing a photograph. Ask before making close images of everyday work or trading. At a rest stop, agree on the pickup place and meeting time with your companions."),
    connection: l("Hướng về qua Mậu Duệ và Du Già là một phương án của Loop. Khoảng cách tham khảo Mèo Vạc–Du Già là khoảng 75 km; đừng nhầm với một tuyến về khác qua Bảo Lâm và Bắc Mê.", "Returning through Mậu Duệ and Du Già is one Loop variant. Mèo Vạc–Du Già is approximately 75 km in the compared tables. It should not be confused with a return through Bảo Lâm and Bắc Mê."), sources: source(routeGuide, "Ma Pi Leng Pass Guides"),
  },
  {
    slug: "mau-due-duong-ve", title: l("Mậu Duệ: đọc nhánh đường về Du Già", "Mậu Duệ: understanding the Du Già return"),
    summary: l("Điểm nối quan trọng ở nửa phía nam của sơ đồ Loop.", "A connection on the southern half of the Loop schematic."),
    setting: l("Mậu Duệ nằm trên hướng đường từ Mèo Vạc về phía Du Già trong phương án hành trình này. Trên bảng, nét đường đổi từ vùng phía đông sang một chuỗi thung lũng ở nửa dưới bản đồ. Đây là lý do điểm nối này cần có tên riêng thay vì một đường cong về thẳng Hà Giang.", "Mậu Duệ lies on this itinerary’s connection from Mèo Vạc towards Du Già. In the supplied reference, the eastern road turns into the valley stages on the lower half of the map. Naming the connection explains the route better than a single sweeping line back to Hà Giang."),
    experience: l("Cảnh quan ở một chặng nối cũng đáng được ghi lại: có thể chọn một góc thung lũng từ nơi dừng phù hợp, hoặc những thay đổi của đường và sườn núi. Giữ thời gian nghỉ trong kế hoạch, không chỉ đếm các điểm có tên nổi tiếng.", "A connecting stage has its own landscape. From a suitable stopping place, photograph a valley or the changing relationship between road and hillside. Include rest time in the plan rather than counting only famous named stops."),
    connection: l("Khoảng 75 km trên map là tham khảo cho cả Mèo Vạc–Du Già qua vùng Mậu Duệ. Chưa có số km riêng cho mỗi đoạn nhỏ được xác nhận trong bộ nội dung này.", "The approximate 75 km on the map covers the full Mèo Vạc–Du Già stage via the Mậu Duệ area. This content does not claim a measured distance for each smaller segment."), sources: source(routeGuide, "Ma Pi Leng Pass Guides"),
  },
  {
    slug: "du-gia-thung-lung", title: l("Du Già: thung lũng ở chặng khép vòng", "Du Già: the valley on the return leg"),
    summary: l("Ruộng, bản làng và một lựa chọn nghỉ lại trước khi về Hà Giang.", "Fields, villages and a possible overnight stop before Hà Giang."),
    setting: l("Du Già có cảnh quan ruộng lúa, nương ngô và các thung lũng giữa núi đá. Đây là điểm ở phía nam trong phương án Loop qua Mậu Duệ, khác với hướng quay về theo quốc lộ qua Bắc Mê. Bản đồ giữ cả đường về Hà Giang và nhánh nối về Lùng Tám để đọc được các lựa chọn.", "Du Già has rice terraces, cornfields and valleys among the limestone hills. It lies on the southern return via Mậu Duệ, rather than the national-road variant through Bắc Mê. The map distinguishes the return to Hà Giang from the alternative connection towards Lùng Tám."),
    experience: l("Một góc nhìn đủ rộng để thấy ruộng và làng sẽ giúp bộ ảnh khác với chặng đèo phía bắc. Nếu nghỉ lại, có thể dành thời gian đi bộ ở nơi được chủ nhà hướng dẫn. Khi ghé thác hoặc xuống nước, hãy kiểm tra điều kiện tại chỗ thay vì dựa vào ảnh trước đó.", "A wide view of fields and village gives this part of the photo sequence a different character from the northern passes. If staying overnight, ask your host about nearby walks. Check local conditions before visiting a waterfall or entering the water."),
    connection: l("Hai bảng khoảng cách đã đối chiếu đều ghi khoảng 80 km cho Du Già–Hà Giang. Đây là số tham khảo cho đường đi, không phải khoảng cách đường thẳng; đường về cụ thể và điểm đầu cuối có thể khác nhau.", "Both compared route tables give approximately 80 km for Du Già–Hà Giang. This is a road-distance guide, not a straight-line measurement; the exact return and endpoints can differ."), sources: source("https://dantoc.vietnamtourism.gov.vn/en/du-gia-an-alluring-stop-in-the-tuyen-quang-experience-journey/", "VNAT · Du Già"),
  },
  {
    slug: "lung-tam-det-lanh", title: l("Lùng Tám: câu chuyện của những tấm vải lanh", "Lùng Tám: the story of linen craft"),
    summary: l("Một nhánh ghé tìm hiểu nghề dệt ở vùng Quản Bạ.", "A side visit to explore linen-making around Quản Bạ."),
    setting: l("Lùng Tám được biết đến với nghề dệt lanh của phụ nữ Mông. Nếu những điểm khác trên map kể về đường và núi, đây là nơi câu chuyện chuyển sang vật liệu, công việc và người làm nghề. Nhánh từ vùng Du Già về Quản Bạ được vẽ riêng, không mặc định mọi lịch trình đều ghé qua.", "Lùng Tám is known for Hmong women’s linen-making. Where other stops focus on roads and mountains, this visit shifts attention to materials, work and craft. The alternative connection towards Quản Bạ is drawn separately; it is not part of every itinerary."),
    experience: l("Hỏi người hướng dẫn hoặc cơ sở đang đón khách về công đoạn được phép quan sát. Khi chụp, có thể ưu tiên bàn tay, sợi vải và dụng cụ sau khi đã được đồng ý. Nếu mua đồ, hỏi trực tiếp về vật liệu và người làm thay vì chỉ chọn theo màu sắc.", "Ask your guide or the workshop receiving visitors which processes you may observe. With permission, photograph hands, fibres and tools. When buying something, ask about the material and its maker as well as choosing a colour."),
    connection: l("Sơ đồ đánh dấu Lùng Tám là nhánh tùy chọn. Chưa ghi số km cho nhánh nhỏ này vì khoảng cách phụ thuộc đường nối thực tế; hãy đối chiếu tuyến trước khi thêm vào ngày về.", "The schematic marks Lùng Tám as optional. No distance is assigned to this smaller branch because it depends on the actual connection chosen; check the route before adding it to the return day."), sources: source("https://vietnamtourism.gov.vn/post/68705", "Cục Du lịch Quốc gia Việt Nam · Lùng Tám"),
  },
];

export const destinationArticles = loopDestinations.map((place) => ({
  slug: place.slug,
  category: l("Điểm đến trên Loop", "Loop destinations"),
  title: place.title,
  summary: place.summary,
  image: place.slug === "lung-tam-det-lanh" || place.slug === "du-gia-thung-lung" ? "panorama.jpg" : "ha-giang.jpg",
  minutes: 3,
  updated: "2026-12-13",
  sources: place.sources,
  sections: [
    { title: l("Địa điểm và câu chuyện", "The place and its story"), body: place.setting },
    { title: l("Gợi ý trải nghiệm và góc ảnh", "Experiences and photographs"), body: place.experience },
    { title: l("Nối vào hành trình của bạn", "Connecting your itinerary"), body: place.connection },
  ],
}));
