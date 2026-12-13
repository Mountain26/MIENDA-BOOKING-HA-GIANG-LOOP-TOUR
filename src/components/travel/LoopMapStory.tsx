import Link from "next/link";
import Image from "@/components/SiteImage";
import { pathFor } from "@/lib/travel/i18n";
import type { Locale } from "@/lib/travel/types";
import styles from "./LoopMapStory.module.css";

export function LoopMapStory({ locale }: { locale: Locale }) {
  const t = (vi: string, en: string) => locale === "vi" ? vi : en;
  return <article className={`container ${styles.article}`} aria-labelledby="loop-story-title">
    <div className={styles.intro}>
      <h2 id="loop-story-title">{t("Vì sao gọi là Hà Giang Loop?", "Why is it called the Hà Giang Loop?")}</h2>
      <p className={styles.lead}>{t("Một vòng đường đưa ta trở lại nơi bắt đầu. Những điều gặp trên đường thì ở lại lâu hơn.", "A circuit brings you back to where you started. What you encounter along the way stays with you.")}</p>
      <p>{t("Trong tiếng Anh, “loop” có nghĩa là vòng lặp hoặc vòng khép kín. Hà Giang Loop là cách gọi quen thuộc của hành trình xuất phát từ khu vực trung tâm Hà Giang, lên Quản Bạ, Yên Minh, Đồng Văn, qua Mã Pí Lèng tới Mèo Vạc rồi trở về. Đó là tên một cung khám phá đường bộ, không phải tên của một con đường duy nhất.", "In English, a loop is a circuit that returns to its starting point. The Hà Giang Loop is the familiar name for a road journey from central Hà Giang through Quản Bạ, Yên Minh and Đồng Văn, across Mã Pí Lèng to Mèo Vạc, then back. It describes a connected journey rather than a single road.")}</p>
      <p>{t("Vòng trên bản đồ này chọn hướng về qua Mậu Duệ và Du Già. Có người ghé thêm Lũng Cú, có người dành thời gian ở bản làng hoặc đi theo một đường về khác. Vì vậy không có một số kilômét hay lịch trình duy nhất đại diện cho tất cả chuyến Loop. Các đường nhánh chính là những lựa chọn làm nên chuyến đi của riêng bạn.", "This map uses the return through Mậu Duệ and Du Già. Some travellers add Lũng Cú, spend longer in villages or choose another return road. There is no single distance or schedule that describes every Loop journey. The branches are choices that shape your own trip.")}</p>
    </div>
    <figure className={styles.widePhoto}>
      <Image src="/sites/hagiang/generated/loop-landscape-story.webp" width={1440} height={960} sizes="(max-width:767px) 100vw, 1200px" alt={t("Ảnh minh họa AI: đường uốn qua các lớp núi đá vôi và thung lũng xanh", "AI illustration: a winding road through limestone ridges and a green valley")} />
      <figcaption>{t("Những khúc cua nối thung lũng với cao nguyên — ảnh minh họa AI, không phải ảnh tư liệu của một đèo cụ thể.", "Bends connecting valley and plateau — AI illustration, not a documentary photograph of a specific pass.")}</figcaption>
    </figure>
    <div className={styles.prose}>
      <h2>{t("Miền đá có một câu chuyện dài hơn con đường", "The plateau tells a story older than the road")}</h2>
      <p>{t("Cao nguyên đá Đồng Văn gia nhập Mạng lưới Công viên địa chất toàn cầu năm 2010 và hiện là Công viên địa chất toàn cầu UNESCO. Những lớp đá, địa hình và dấu tích địa chất giúp kể lại lịch sử tự nhiên của vùng. Danh hiệu Công viên địa chất toàn cầu UNESCO không đồng nghĩa với việc cả Hà Giang Loop là một Di sản thế giới UNESCO; hai cách ghi nhận này cần được gọi đúng tên.", "Đồng Văn Karst Plateau joined the Global Geoparks Network in 2010 and is a UNESCO Global Geopark. Its rocks, landforms and geological record reveal the region’s natural history. A UNESCO Global Geopark designation is distinct from inscription as a UNESCO World Heritage Site; the whole Hà Giang Loop should not be described as a World Heritage Site.")}</p>
      <p>{t("Nhưng di sản không chỉ nằm trong đá. Nó còn hiện diện ở những ngôi nhà trình tường, mái ngói, các phiên chợ và tri thức gắn với đời sống miền núi. Hành trình qua đây cũng đi qua không gian sinh sống của nhiều cộng đồng, trong đó có người Mông, Dao, Tày và Lô Lô. Mỗi nơi có cách sống và câu chuyện riêng, không thể gói chung vào một bộ trang phục hay một bức ảnh check-in.", "Heritage is also present in earthen houses, tiled roofs, markets and knowledge connected to mountain life. The journey passes through the homes of communities including Hmong, Dao, Tày and Lô Lô people. Each place has its own life and stories, which cannot be reduced to a costume or a check-in photograph.")}</p>
    </div>
    <div className={styles.culture}>
      <figure>
        <Image src="/sites/hagiang/generated/loop-culture-story.webp" width={1440} height={960} sizes="(max-width:767px) 100vw, 600px" alt={t("Ảnh minh họa AI: khung dệt gỗ và vải lanh trong một khoảng sân miền núi", "AI illustration: a wooden loom and linen in a highland courtyard")} />
        <figcaption>{t("Sợi lanh, khung dệt và không gian nhà đất — ảnh minh họa AI lấy cảm hứng từ đời sống vùng cao, không tái hiện một cơ sở hay bản làng xác định.", "Linen, a loom and an earthen courtyard — an AI illustration inspired by highland life, not a depiction of a specific workshop or village.")}</figcaption>
      </figure>
      <div>
        <h2>{t("Dừng lại để nghe chuyện của người làm nên nơi chốn", "Make time for the people behind the place")}</h2>
        <p>{t("Ở Lùng Tám, nghề dệt lanh của phụ nữ Mông là một cách để hiểu mối liên hệ giữa nguyên liệu, kỹ năng và sinh kế. Một tấm vải không chỉ có màu sắc: nó còn mang công sức của người se sợi, dệt và hoàn thiện. Khi có cơ hội ghé thăm nơi đang đón khách, hãy hỏi về từng công đoạn và xin phép trước khi chụp ảnh.", "At Lùng Tám, Hmong women’s linen-making connects materials, skill and livelihoods. A textile holds the work of preparing fibres, weaving and finishing, as well as its colour. When visiting a workshop that welcomes guests, ask about the process and seek permission before taking photographs.")}</p>
        <p>{t("Lô Lô Chải, dưới chân núi Rồng ở khu vực Lũng Cú, được UN Tourism ghi danh trong danh sách Best Tourism Villages năm 2025. Đó là câu chuyện về một bản làng và du lịch cộng đồng, không phải danh hiệu UNESCO cho toàn bộ cung đường. Có thể dành một khoảng đi bộ, trò chuyện hoặc nghỉ lại để trải nghiệm nơi này ngoài tấm ảnh cột cờ.", "Lô Lô Chải, below Dragon Mountain in the Lũng Cú area, was named among UN Tourism’s Best Tourism Villages in 2025. That recognition concerns a village and community tourism, not a UNESCO designation for the whole route. A walk, conversation or overnight stay offers more than a photograph of the flag tower.")}</p>
      </div>
    </div>
    <div className={styles.prose}>
      <h2>{t("Mang về ảnh đẹp, để lại sự tôn trọng", "Bring home photographs, leave respect behind")}</h2>
      <p>{t("Hỏi trước khi chụp người hoặc bước vào sân nhà; không coi phiên chợ và sinh hoạt thường ngày là một sân khấu. Chọn nơi dừng phù hợp, giữ đường đi thông thoáng, mang rác theo mình và tôn trọng hướng dẫn của người đón tiếp. Một chuyến Loop đáng nhớ có thể bắt đầu bằng bản đồ, nhưng phần hay nhất thường đến từ cách mình hiện diện ở mỗi điểm dừng.", "Ask before photographing people or entering a courtyard, and do not treat a market or everyday life as a performance. Choose suitable stopping places, keep roads clear, take your litter with you and respect your hosts’ guidance. A memorable Loop may begin with a map, but its best moments often come from how you spend time at each stop.")}</p>
      <Link className={styles.more} href={pathFor("/travel-guide", locale)}>{t("Đọc thêm Cẩm nang Hà Giang →", "Explore the Hà Giang travel guide →")}</Link>
      <details className={styles.references}><summary>{t("Nguồn tham khảo cho bài viết", "Article references")}</summary>
        <a href="https://www.unesco.org/en/iggp/dong-van-karst-plateau-unesco-global-geopark">UNESCO · Đồng Văn Karst Plateau</a>
        <a href="https://tourism-villages.unwto.org/en/villages/lo-lo-chai/">UN Tourism · Lô Lô Chải</a>
        <a href="https://vietnam.travel/things-to-do/ha-giang-loop-four-day-road-trip/">Vietnam Tourism · Hà Giang Loop</a>
        <a href="https://vietnamtourism.gov.vn/post/68705">{t("Cục Du lịch Quốc gia Việt Nam · Nghề dệt Lùng Tám", "Vietnam National Authority of Tourism · Lùng Tám linen")}</a>
      </details>
    </div>
  </article>;
}

