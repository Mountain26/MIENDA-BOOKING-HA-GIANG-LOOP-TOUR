"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "@/components/SiteImage";
import { ArrowRight, Clock3, Compass, MapPin, ShieldCheck } from "lucide-react";
import {
  articles,
  faqs,
  staticTitles,
  type GuideArticle,
  type StaticKey,
} from "@/lib/travel/editorial";
import { pathFor, text } from "@/lib/travel/i18n";
import { services } from "@/lib/travel/catalog";
import type { Locale } from "@/lib/travel/types";
import styles from "./Editorial.module.css";

export function GuideListing({ locale }: { locale: Locale }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const matches = articles.filter(
    (a) =>
      (category === "all" || a.category.en === category) &&
      `${text(a.title, locale)} ${text(a.summary, locale)}`
        .toLocaleLowerCase()
        .includes(query.toLocaleLowerCase().trim()),
  );
  return (
    <div className="travel-container">
      <header className="travel-page-heading">
        <p className="travel-eyebrow">THE HA GIANG JOURNAL</p>
        <h1 className="travel-title">
          {t("Đi với một chút tò mò.", "Go with a little curiosity.")}
        </h1>
        <p className="travel-lead">
          {t(
            "Những gợi ý gọn gàng cho cung đường, bản làng và hành trình của riêng bạn. Nội dung biên tập mẫu, cần đối chiếu điều kiện thực tế.",
            "Thoughtful notes for mountain roads, village stays and a journey of your own. Sample editorial content; verify current conditions before travel.",
          )}
        </p>
      </header>
      <div className={styles.filters}>
        <label>
          {t("Tìm bài viết", "Find a story")}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Lịch trình, hành lý…", "Routes, packing…")}
          />
        </label>
        <div
          className={styles.tabs}
          role="group"
          aria-label={t("Chuyên mục", "Categories")}
        >
          {[
            { vi: "Tất cả", en: "all" },
            ...articles.map((a) => a.category),
          ].map((c) => (
            <button
              key={c.en}
              type="button"
              aria-pressed={category === c.en}
              onClick={() => setCategory(c.en)}
            >
              {c.en === "all" ? t("Tất cả", "All stories") : text(c, locale)}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.count} role="status">
        {matches.length} {t("bài viết", "stories")}
      </p>
      <div className={styles.grid}>
        {matches.map((a) => (
          <article key={a.slug} className={styles.card}>
            <Link
              href={pathFor(`/travel-guide/${a.slug}`, locale)}
              className={styles.cover}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                src={`/sites/hagiang/${a.image}`}
                alt=""
                fill
                sizes="(max-width:700px) 100vw, 33vw"
              />
            </Link>
            <div className={styles.cardBody}>
              <div className={styles.meta}>
                <span>{text(a.category, locale)}</span>
                <span>
                  <Clock3 size={12} />
                  {a.minutes} {t("phút đọc", "min read")}
                </span>
              </div>
              <h2>
                <Link href={pathFor(`/travel-guide/${a.slug}`, locale)}>
                  {text(a.title, locale)}
                </Link>
              </h2>
              <p>{text(a.summary, locale)}</p>
              <Link
                className={styles.read}
                href={pathFor(`/travel-guide/${a.slug}`, locale)}
              >
                {t("Đọc câu chuyện", "Read the story")}
                <ArrowRight size={17} />
              </Link>
            </div>
          </article>
        ))}
      </div>
      {!matches.length && (
        <div className="travel-empty">
          <h2>{t("Chưa có bài phù hợp", "No matching stories")}</h2>
          <button
            className="travel-button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
          >
            {t("Xóa bộ lọc", "Reset filters")}
          </button>
        </div>
      )}
    </div>
  );
}

export function GuidePage({
  article,
  locale,
}: {
  article: GuideArticle;
  locale: Locale;
}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  return (
    <article className="travel-container">
      <header className="travel-page-heading">
        <Link className={styles.back} href={pathFor("/travel-guide", locale)}>
          ← {t("Cẩm nang Hà Giang", "Travel guide")}
        </Link>
        <p className="travel-eyebrow">
          {text(article.category, locale)} · {article.minutes}{" "}
          {t("phút đọc", "min read")}
        </p>
        <h1 className="travel-title">{text(article.title, locale)}</h1>
        <p className="travel-lead">{text(article.summary, locale)}</p>
        <p className={styles.byline}>
          MIENDA ·{" "}
          {t(
            "Biên tập mẫu · 11/12/2026",
            "Sample editorial · 11 December 2026",
          )}
        </p>
      </header>
      <div className="travel-article-cover">
        <Image
          src={`/sites/hagiang/${article.image}`}
          alt={t(
            "Cảnh quan Hà Giang, ảnh minh họa",
            "Ha Giang landscape, illustrative photograph",
          )}
          fill
          sizes="(max-width:768px) 100vw, 1200px"
        />
      </div>
      <div className="travel-prose">
        <nav
          className={styles.contents}
          aria-label={t("Nội dung bài viết", "Article contents")}
        >
          <strong>{t("Trong câu chuyện này", "In this story")}</strong>
          {article.sections.map((s, i) => (
            <a key={i} href={`#section-${i}`}>
              {text(s.title, locale)}
            </a>
          ))}
        </nav>
        {article.sections.map((s, i) => (
          <section id={`section-${i}`} key={i}>
            <h2>{text(s.title, locale)}</h2>
            <p>{text(s.body, locale)}</p>
          </section>
        ))}
        <aside className="travel-notice">
          {t(
            "Gợi ý biên tập, không thay thế thông tin cập nhật từ đơn vị tổ chức. Giá, lịch và sản phẩm trên site là mẫu.",
            "Editorial inspiration does not replace current information from your organiser. Site prices, schedules and products are examples.",
          )}
        </aside>
        <div className="travel-inline-links">
          <Link className="travel-button" href={pathFor("/tours", locale)}>
            {t("Khám phá tour mẫu", "Explore sample tours")}
          </Link>
          <Link
            className="travel-button travel-button-outline"
            href={pathFor("/easy-riders", locale)}
          >
            Easy Rider
          </Link>
        </div>
        <h2>{t("Đọc tiếp trước chuyến đi", "More for your journey")}</h2>
        {articles
          .filter((a) => a.slug !== article.slug)
          .map((a) => (
            <p key={a.slug}>
              <Link href={pathFor(`/travel-guide/${a.slug}`, locale)}>
                {text(a.title, locale)} →
              </Link>
            </p>
          ))}
      </div>
    </article>
  );
}

function ContactPlanner({ locale }: { locale: Locale }) {
  const [service, setService] = useState("tours");
  const [done, setDone] = useState(false);
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  return (
    <form
      className="travel-form travel-panel"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <h2>{t("Bạn muốn bắt đầu từ đâu?", "Where would you like to begin?")}</h2>
      <p>
        {t(
          "Không nhập thông tin cá nhân. Công cụ này chỉ gợi ý trang dịch vụ, không gửi tin nhắn.",
          "No personal details. This tool suggests a service page; it does not send a message.",
        )}
      </p>
      <label>
        {t("Dịch vụ quan tâm", "Service of interest")}
        <select
          value={service}
          onChange={(e) => {
            setService(e.target.value);
            setDone(false);
          }}
        >
          {services.map((s) => (
            <option key={s.key} value={s.key}>
              {text(s.title, locale)}
            </option>
          ))}
        </select>
      </label>
      <button className="travel-button" type="submit">
        {t("Gợi ý bước tiếp theo", "Suggest a next step")}
      </button>
      {done && (
        <div className="travel-notice" role="status">
          <p>
            {t(
              "Bạn có thể xem các lựa chọn mẫu và thử tạo yêu cầu trên trang dịch vụ. Chưa gửi tin nhắn cho nhân viên.",
              "Explore sample options and try creating a request on the service page. No message has been sent to staff.",
            )}
          </p>
          <Link href={pathFor(`/${service}`, locale)}>
            {t("Xem dịch vụ đã chọn", "View selected service")} →
          </Link>
        </div>
      )}
    </form>
  );
}

export function StaticPage({
  page,
  locale,
}: {
  page: StaticKey;
  locale: Locale;
}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  return (
    <div className="travel-container">
      <header className="travel-page-heading">
        <p className="travel-eyebrow">MIENDA</p>
        <h1 className="travel-title">{text(staticTitles[page], locale)}</h1>
      </header>
      <div className="travel-prose">
        {page === "about" && (
          <>
            <p className="travel-lead">
              {t(
                "Chúng tôi xây dựng MIENDA tại Hà Giang để kết nối du khách với những hành trình và người đồng hành địa phương.",
                "Based in Ha Giang, MIENDA is being built to connect travellers with local journeys and the people who make them possible.",
              )}
            </p>
            <div className="travel-static-grid">
              <section className="travel-panel">
                <Compass aria-hidden="true" />
                <h2>{t("Khởi đầu bằng kết nối", "Begin with connections")}</h2>
                <p>
                  {t(
                    "Mô hình ban đầu là trung gian đặt tour, nơi ở, xe máy và vận chuyển từ các đối tác. Các sản phẩm do chúng tôi trực tiếp vận hành sẽ được phân biệt rõ khi được triển khai.",
                    "Our initial model is an intermediary for partner tours, stays, motorcycle rentals and transport. Any future directly operated products will be clearly distinguished.",
                  )}
                </p>
              </section>
              <section className="travel-panel">
                <ShieldCheck aria-hidden="true" />
                <h2>{t("Con người xác nhận", "People confirm the journey")}</h2>
                <p>
                  {t(
                    "Không thanh toán trực tuyến. Quy trình kinh doanh thật dự kiến là nhận yêu cầu, kiểm tra dịch vụ với đối tác và xác nhận thủ công. Bản demo hiện chưa gửi yêu cầu cho nhân viên.",
                    "No online payments. The intended real workflow is to receive a request, check the service with the partner and confirm manually. This demo does not send requests to staff.",
                  )}
                </p>
              </section>
            </div>
            <h2>
              {t(
                "Đối tác vận chuyển chiến lược",
                "Strategic transport partnership",
              )}
            </h2>
            <p>
              {t(
                "Thuận Thực là đối tác vận chuyển chiến lược, được vận hành bởi anh/em trai của chủ doanh nghiệp. Quan hệ này không đồng nghĩa website có kết nối kho vé. Lịch xe, giá vé và nhà cung cấp mẫu trên bản demo chưa phải dữ liệu vận hành được xác minh của Thuận Thực.",
                "Thuận Thực is a strategic transport partner, operated by the owner’s brother. This relationship does not imply an inventory connection. Demo schedules, fares and sample providers are not verified Thuận Thực operating data.",
              )}
            </p>
            <h2>
              {t(
                "Phản hồi từ những hành trình thật",
                "Feedback from real journeys",
              )}
            </h2>
            <div className="travel-reviews-empty">
              <p>
                {t(
                  "Chưa công bố đánh giá khách hàng. Chỉ bổ sung phản hồi có sự đồng ý và nguồn xác minh; không tạo điểm số hoặc lời chứng thực giả.",
                  "No customer reviews are published yet. Only approved, verifiable feedback will be added; no ratings or testimonials have been fabricated.",
                )}
              </p>
            </div>
            <h2 id="credits">
              {t("Nguồn ảnh & minh họa", "Photography & illustration credits")}
            </h2>
            <p>
              “
              <a href="https://commons.wikimedia.org/wiki/File:Ha_Giang_panorama_bis.jpg">
                Ha Giang panorama bis
              </a>
              ” © Velvet,{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>
              .{" "}
              {t(
                "Bản 1920px, cắt khung bằng CSS; ảnh giữ nguyên giấy phép.",
                "1920px derivative, cropped with CSS; the image retains its license.",
              )}{" "}
              “
              <a href="https://commons.wikimedia.org/wiki/File:Ha_Giang,_Vietnam.jpg">
                Ha Giang, Vietnam
              </a>
              ” · Quangpraha,{" "}
              <a href="https://creativecommons.org/publicdomain/zero/1.0/">
                CC0
              </a>
              .{" "}
              {t(
                "Minh họa SVG nguyên bản của dự án (MIT); Lucide (ISC); Be Vietnam Pro và Lora (OFL).",
                "Original project SVG illustrations (MIT); Lucide (ISC); Be Vietnam Pro and Lora (OFL).",
              )}
            </p>
          </>
        )}
        {page === "contact" && (
          <>
            <div className="travel-notice">
              {t(
                "Kênh liên hệ thương mại chính thức chưa được cấu hình trong bản demo. Chúng tôi không hiển thị số điện thoại, email hay địa chỉ văn phòng chưa được xác nhận.",
                "Official business contact channels are not configured in this demo. Unverified telephone numbers, email addresses and office addresses are not published.",
              )}
            </div>
            <p>
              <MapPin size={18} aria-hidden="true" />{" "}
              {t(
                "Hà Giang, Việt Nam · Chưa công bố địa điểm tiếp khách",
                "Ha Giang, Vietnam · Visitor meeting point not yet published",
              )}
            </p>
            <ContactPlanner locale={locale} />
            <h2>{t("Đã có mã demo?", "Already have a demo reference?")}</h2>
            <p>
              <Link href={pathFor("/booking-lookup", locale)}>
                {t(
                  "Tra cứu trên trình duyệt này",
                  "Look it up in this browser",
                )}{" "}
                →
              </Link>
            </p>
          </>
        )}
        {page === "faq" && (
          <>
            {faqs.map(([q, a], i) => (
              <details key={i}>
                <summary>{text(q, locale)}</summary>
                <p>{text(a, locale)}</p>
              </details>
            ))}
            <p>
              <Link href={pathFor("/contact", locale)}>
                {t("Lên kế hoạch chuyến đi", "Plan your trip")} →
              </Link>
            </p>
          </>
        )}
        {page === "privacy" && (
          <>
            <div className="travel-notice">
              {t(
                "Thông báo cho bản demo. Chính sách thương mại chính thức cần được rà soát trước khi nhận dữ liệu khách thật.",
                "Demo notice. A final business privacy policy must be reviewed before collecting real customer information.",
              )}
            </div>
            <h2>
              {t("Dữ liệu mẫu trên thiết bị", "Sample data on your device")}
            </h2>
            <p>
              {t(
                "Yêu cầu demo chỉ lưu mã ngẫu nhiên, mã sản phẩm, tùy chọn, ngày, số lượng, điểm đón/trả có sẵn và trạng thái mô phỏng trong localStorage của trình duyệt. Không nhập tên, email, số điện thoại hay thông tin nhạy cảm.",
                "Demo requests store random references, product IDs, options, dates, quantities, preset pickup/drop-off points and simulated statuses in browser localStorage. Do not enter names, emails, phone numbers or sensitive information.",
              )}
            </p>
            <h2>
              {t(
                "Không gửi cho nhân viên hay nhà cung cấp",
                "No delivery to staff or providers",
              )}
            </h2>
            <p>
              {t(
                "Không có tích hợp đặt chỗ, thanh toán, tài khoản hoặc phân tích hành vi bên ngoài được cấu hình. Tài nguyên ứng dụng được phục vụ cục bộ. Khi mở liên kết nguồn ảnh bên ngoài, chính sách website đó được áp dụng.",
                "No booking integration, payment, account system or external behavioural analytics is configured. Application assets are served locally. External photo-source links are governed by their own websites.",
              )}
            </p>
            <h2>{t("Xóa dữ liệu demo", "Clear demo data")}</h2>
            <p>
              {t(
                "Từ trang tra cứu, mở quản trị demo để xóa dữ liệu, hoặc xóa dữ liệu website trong trình duyệt. Dữ liệu không đồng bộ giữa thiết bị; quản trị demo dùng cùng bộ lưu trữ trên trình duyệt này.",
                "Follow the dashboard link from demo lookup to clear demo data, or clear site data in your browser. Data is not synchronised between devices; demo administration reads the same browser storage.",
              )}
            </p>
            <Link
              className="travel-button"
              href={pathFor("/booking-lookup", locale)}
            >
              {t("Quản lý dữ liệu demo", "Manage demo data")}
            </Link>
          </>
        )}
        {page === "terms" && (
          <>
            <div className="travel-notice">
              {t(
                "Điều khoản mẫu cho bản thử nghiệm; chưa phải điều khoản thương mại cuối cùng.",
                "Draft terms for this demonstration; not final commercial terms.",
              )}
            </div>
            <h2>{t("Phạm vi sử dụng", "Scope of use")}</h2>
            <p>
              {t(
                "Website hiện để khám phá giao diện và thử quy trình với dữ liệu tổng hợp. Giá, lịch, phòng, xe và số lượng hiển thị không tạo thành báo giá hay cam kết cung cấp. Không sử dụng bản demo để sắp xếp chuyến đi thật.",
                "The website currently demonstrates the interface and workflows using synthetic data. Displayed prices, schedules, rooms, vehicles and quantities are not a quotation or commitment to supply. Do not use the demo to arrange real travel.",
              )}
            </p>
            <h2>
              {t(
                "Yêu cầu không phải giữ chỗ",
                "A request is not a reservation",
              )}
            </h2>
            <p>
              {t(
                "Mã demo không phải vé, hợp đồng, xác nhận của nhân viên hoặc nhà cung cấp. Không có giao dịch tiền hay thanh toán trực tuyến. Trạng thái được đổi trong quản trị chỉ mô phỏng xử lý nội bộ.",
                "A demo reference is not a ticket, contract or confirmation from staff or a provider. No money transaction or online payment occurs. Admin status changes simulate internal processing only.",
              )}
            </p>
            <h2>{t("Nội dung và quyền sử dụng", "Content and permissions")}</h2>
            <p>
              {t(
                "Ảnh có giấy phép và minh họa nguyên bản được ghi nguồn tại trang giới thiệu. Không sao chép nội dung thương hiệu của website tham khảo. Nội dung hướng dẫn cần được đối chiếu với điều kiện thực tế.",
                "Licensed photographs and original illustrations are credited on the about page. Protected reference-site branding is not reused. Guide content must be checked against actual travel conditions.",
              )}
            </p>
            <p>
              <Link href={pathFor("/about", locale) + "#credits"}>
                {t("Xem nguồn và giấy phép", "View credits and licenses")}
              </Link>
            </p>
          </>
        )}
        {page === "booking-policy" && (
          <>
            <p className="travel-lead">
              {t(
                "Trong mô hình kinh doanh dự kiến, yêu cầu sẽ được nhân viên kiểm tra và xác nhận thủ công. Hiện chỉ có quy trình mô phỏng trên thiết bị.",
                "In the intended business model, staff check and confirm requests manually. The current workflow is a device-local simulation.",
              )}
            </p>
            <h2>01 · {t("Chọn dịch vụ", "Choose a service")}</h2>
            <p>
              {t(
                "Xem chi tiết, hạng dịch vụ, số lượng và ngày. Giá mẫu không xác nhận còn chỗ. Các lựa chọn đối tác và trực tiếp vận hành phải được thể hiện riêng khi có sản phẩm thật.",
                "Review details, service class, quantities and dates. Sample prices do not confirm availability. Partner and directly operated products must remain distinguishable when real products are introduced.",
              )}
            </p>
            <h2>02 · {t("Tạo yêu cầu demo", "Create a demo request")}</h2>
            <p>
              {t(
                "Chọn hồ sơ khách giả lập và các điểm có sẵn. Chỉ lưu trên trình duyệt, không gửi cho nhân viên. Mã ngẫu nhiên giúp thử tra cứu; không giữ phòng, ghế hay xe.",
                "Select a synthetic traveller and preset locations. The request stays in this browser and is not sent to staff. A random reference supports demo lookup; no room, seat or vehicle is held.",
              )}
            </p>
            <h2>
              03 ·{" "}
              {t(
                "Xác nhận thủ công trong tương lai",
                "Future manual confirmation",
              )}
            </h2>
            <p>
              {t(
                "Khi vận hành thật, nhân viên cần kiểm tra giá và điều kiện với nhà cung cấp, thông báo rõ trước khi khách đồng ý. Chưa có thời hạn phản hồi, tỷ lệ hủy, hoàn tiền hoặc điều kiện nhà cung cấp nào được xác nhận trong bản demo.",
                "For real operations, staff will need to check price and conditions with the supplier and explain them before the traveller agrees. No response deadline, cancellation percentage, refund rule or provider term is confirmed by this demo.",
              )}
            </p>
            <h2>{t("Thay đổi và hủy", "Changes and cancellations")}</h2>
            <p>
              {t(
                "Bạn có thể hủy yêu cầu demo qua trang tra cứu. Thao tác không liên hệ nhà cung cấp và không tạo nghĩa vụ thương mại. Chính sách thương mại cuối cùng cần được phê duyệt theo từng dịch vụ trước khi mở bán.",
                "You can cancel a demo request through lookup. This does not contact a provider or create commercial obligations. Final commercial policies must be approved for each service before sales begin.",
              )}
            </p>
            <Link
              className="travel-button"
              href={pathFor("/booking-lookup", locale)}
            >
              {t("Thử tra cứu demo", "Try demo lookup")}
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
