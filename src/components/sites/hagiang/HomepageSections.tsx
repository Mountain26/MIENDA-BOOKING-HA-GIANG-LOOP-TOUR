"use client";
import Link from "next/link";


import Image from "@/components/SiteImage";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Compass,
  MapPin,
  Mountain,
  ShieldCheck,
  Bike,
  MessageCircle,
} from "lucide-react";
import { guides, products, type Category } from "./data";
import { Brand, Reveal, ServiceIcon } from "./primitives";
import { ProductCard } from "./ProductCard";
import { MountainScene } from "./MountainScene";
import {
  homeCategories,
  homePath,
  homepageFaq,
  serviceRoutes,
  useHomeCopy,
} from "./homepage-copy";
import styles from "./HomepageFull.module.css";

export type Guide = (typeof guides)[number];
const englishGuideTitles = [
  "Three days on the Ha Giang Loop",
  "A little preparation, a better journey",
  "Stay a little longer in a highland village",
];

export function HomepageSections() {
  const { locale, t } = useHomeCopy();
  const router = useRouter();
  const categories = homeCategories(locale);
  const [filter, setFilter] = useState<Category | "all">("all");
  const featured =
    filter === "all"
      ? [
          products[0],
          products[4],
          products[10],
          products[2],
          products[6],
          products[8],
        ]
      : products.filter((p) => p.category === filter);
  return (
    <>
      <div className="trust-strip container">
        <span>
          <Compass size={17} />
          {t("Theo nhịp đi của bạn", "Travel at your own pace")}
        </span>
        <span>
          <MapPin size={17} />
          {t("Cảm hứng từ miền cao", "Inspired by the highlands")}
        </span>
        <span>
          <ShieldCheck size={17} />
          {t("Thông tin mẫu, giá rõ ràng", "Clear sample pricing")}
        </span>
        <span className="demo-badge">{t("BẢN TRẢI NGHIỆM", "LOCAL DEMO")}</span>
      </div>
      <section
        className="section container"
        id="experiences"
        aria-labelledby="experiences-title"
      >
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {t(
                  "MỘT CHUYẾN ĐI, NHIỀU ĐIỀU Ở LẠI",
                  "ONE JOURNEY, SO MUCH TO REMEMBER",
                )}
              </p>
              <h2 id="experiences-title">
                {t("Chọn cách bạn", "Find your way to")}
                <br className="mobile-break" />{" "}
                <em>{t("khám phá.", "explore.")}</em>
              </h2>
            </div>
            <p>
              {t(
                "Đi thật xa, hay ở lại thật lâu.",
                "Go a little further, or stay a little longer.",
              )}
              <br />
              {t(
                "Mọi hành trình đều bắt đầu từ điều bạn thích.",
                "Every journey begins with what moves you.",
              )}
            </p>
          </div>
        </Reveal>
        <div className="experience-grid">
          {categories.map((item, index) => (
            <button
              type="button"
              key={item.slug}
              onClick={() =>
                router.push(homePath(`/${serviceRoutes[item.slug]}`, locale))
              }
            >
              <span className="experience-number">0{index + 1}</span>
              <ServiceIcon category={item.slug} size={30} />
              <strong>{item.label}</strong>
              <span>
                {
                  [
                    t("Chạm miền đá", "The limestone loop"),
                    t("Đêm đi, sáng tới", "Arrive with the morning"),
                    t("Ở giữa bình yên", "A peaceful place to stay"),
                    t("Tự do từng chặng", "Freedom on two wheels"),
                    t("Nhẹ nhàng di chuyển", "Comfort along the way"),
                    t("Gọn một lần chọn", "More in one journey"),
                  ][index]
                }
                <ArrowUpRight size={14} />
              </span>
            </button>
          ))}
        </div>
        <div className={styles.extraServices}>
          <Link href={homePath("/easy-riders", locale)}>
            <Bike size={18} />{" "}
            {t(
              "Easy Rider · Đi cùng người lái bản địa",
              "Easy Rider · Travel with a local driver",
            )}{" "}
            <ArrowUpRight size={16} />
          </Link>
          <Link href={homePath("/contact", locale)}>
            {t(
              "Chưa biết chọn gì? Lên kế hoạch cùng chúng tôi",
              "Not sure where to start? Plan with us",
            )}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <div id="journey">
        <MountainScene />
      </div>
      <section
        className="section container"
        id="featured"
        aria-labelledby="featured-title"
      >
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {t("CÓ HẸN VỚI HÀ GIANG", "YOUR HIGHLAND STORY AWAITS")}
              </p>
              <h2 id="featured-title">
                {t("Những lựa chọn", "Places and journeys")}
                <br className="mobile-break" />{" "}
                <em>{t("đáng dừng chân.", "worth slowing down for.")}</em>
              </h2>
            </div>
            <a className="text-link" href="#booking">
              {t("Tìm theo ngày của bạn", "Search your travel dates")}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </Reveal>
        <div
          className="filter-tabs"
          aria-label={t("Lọc dịch vụ nổi bật", "Filter featured services")}
        >
          <button
            type="button"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            {t("Tất cả", "All")}
          </button>
          {categories.map((item) => (
            <button
              type="button"
              key={item.slug}
              aria-pressed={filter === item.slug}
              onClick={() => setFilter(item.slug)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {featured.length}{" "}
          {t("dịch vụ minh họa được hiển thị.", "sample services shown.")}
        </p>
        <div className="product-grid">
          {featured.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 3) * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
        <p className="sample-caption">
          {t(
            "Dịch vụ và giá là dữ liệu mô phỏng. Hình ảnh minh họa, không đại diện cơ sở kinh doanh thực tế.",
            "Services and prices are samples. Images are illustrative and do not represent verified businesses.",
          )}
        </p>
      </section>
      <section
        className={`container ${styles.reviews}`}
        aria-labelledby="reviews-title"
      >
        <div>
          <p className="eyebrow">
            {t("TIẾNG NÓI TỪ NHỮNG HÀNH TRÌNH", "STORIES FROM THE ROAD")}
          </p>
          <h2 id="reviews-title">
            {t(
              "Những điều khách muốn kể.",
              "The stories travelers bring home.",
            )}
          </h2>
          <p>
            {t(
              "Chúng tôi dành chỗ này cho trải nghiệm thật, được chia sẻ với sự đồng ý của khách.",
              "A space for genuine experiences, shared with travelers’ permission.",
            )}
          </p>
        </div>
        <div className={styles.reviewEmpty}>
          <MessageCircle size={27} strokeWidth={1.4} />
          <h3>
            {t(
              "Chưa có đánh giá được xác minh.",
              "No verified reviews published yet.",
            )}
          </h3>
          <p>
            {t(
              "Bản demo không tạo đánh giá, tên khách hoặc điểm số giả. Phản hồi có xác minh và chấp thuận sẽ được bổ sung trước khi công bố.",
              "This demo contains no invented reviews, customer identities or ratings. Verified, approved feedback can be added before launch.",
            )}
          </p>
          <Link className="text-link" href={homePath("/about", locale)}>
            {t("Tìm hiểu cách chúng tôi làm việc", "How we work")}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section
        className="manifesto"
        aria-label={t(
          "Tinh thần hành trình Hà Giang",
          "The spirit of a Ha Giang journey",
        )}
      >
        <div className="container">
          <Reveal>
            <Mountain size={43} strokeWidth={1} />
            <p>
              {t("Đi để thấy núi cao.", "Come for the mountains.")}
              <br />
              {t("Ở lại vì", "Stay for")}{" "}
              <em>{t("những điều giản dị.", "the simple things.")}</em>
            </p>
            <span>
              {t(
                "Một bữa cơm ấm. Một nụ cười hiền.",
                "A warm meal. A welcoming smile.",
              )}
              <br />
              {t(
                "Một Hà Giang sẽ ở lại trong bạn.",
                "A little Ha Giang that stays with you.",
              )}
            </span>
          </Reveal>
        </div>
      </section>
      <section
        className="section container"
        id="guides"
        aria-labelledby="guides-title"
      >
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {t(
                  "CHÚT HÀNH TRANG TRƯỚC CHUYẾN ĐI",
                  "A LITTLE INSPIRATION BEFORE YOU GO",
                )}
              </p>
              <h2 id="guides-title">
                {t("Chuyện kể", "Stories from")}{" "}
                <em>{t("trên đường.", "the road.")}</em>
              </h2>
            </div>
            <Link className="text-link" href={homePath("/travel-guide", locale)}>
              {t("Tất cả cẩm nang", "All travel guides")}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
        <div className="guide-grid">
          {guides.map((guide, index) => (
            <Reveal key={guide.slug} delay={index * 100}>
              <article className="guide-card">
                <div className="guide-image">
                  <Image
                    src={`/sites/hagiang/${guide.image}`}
                    alt={t(
                      "Cảnh quan hoặc minh họa miền núi Hà Giang",
                      "Ha Giang mountain landscape or original illustration",
                    )}
                    fill
                    sizes="(max-width:650px) 92vw, 30vw"
                  />
                </div>
                <span className="guide-kicker">
                  {locale === "vi"
                    ? guide.eyebrow
                    : ["ITINERARIES", "BEFORE YOU GO", "VILLAGE LIFE"][index]}
                  <span>0{index + 1}</span>
                </span>
                <h3>
                  <button
                    type="button"
                    onClick={() =>
                      router.push(
                        homePath(`/travel-guide/${guide.slug}`, locale),
                      )
                    }
                  >
                    {locale === "vi" ? guide.title : englishGuideTitles[index]}
                  </button>
                </h3>
                <span className="guide-read" aria-hidden="true">
                  {t("Đọc câu chuyện", "Read the story")}
                  <ArrowUpRight size={15} />
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section
        className="faq-section container"
        id="faq"
        aria-labelledby="faq-title"
      >
        <Reveal>
          <p className="eyebrow">
            {t("BẠN CÓ THỂ ĐANG TÒ MÒ", "YOU MIGHT BE WONDERING")}
          </p>
          <h2 id="faq-title">
            {t("Trước khi", "Before we")}
            <br />
            <em>{t("mình lên đường.", "hit the road.")}</em>
          </h2>
          <Link className="text-link" href={homePath("/faq", locale)}>
            {t("Tất cả câu hỏi", "All frequently asked questions")}
            <ArrowUpRight size={16} />
          </Link>
        </Reveal>
        <div className="faq-list">
          {homepageFaq.map(([qvi, qen, avi, aen]) => (
            <details key={qen}>
              <summary>
                {t(qvi, qen)}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{t(avi, aen)}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="closing-note container">
        <span>
          <Check size={15} />
          {t(
            "Có những chuyến đi, nghĩ thôi đã thấy vui.",
            "Some journeys feel good before they even begin.",
          )}
        </span>
        <a href="#booking">
          {t("Mình lên kế hoạch nhé", "Let’s plan your journey")}
          <ArrowUpRight size={17} />
        </a>
      </section>
    </>
  );
}

export function Footer() {
  const { locale, t } = useHomeCopy();
  const categories = homeCategories(locale);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-heading">
          <div>
            <p className="eyebrow">MIENDA</p>
            <h2>
              {t("Một chuyến đi.", "One journey.")}
              <br />
              <em>{t("Nhiều điều để nhớ.", "So much to remember.")}</em>
            </h2>
          </div>
          <a
            href="#booking"
            className="footer-round"
            aria-label={t("Bắt đầu lên kế hoạch", "Start planning")}
          >
            <ArrowUpRight size={31} />
          </a>
        </div>
        <div className="footer-grid">
          <div>
            <Brand />
            <p>
              {t(
                "Những cung đường đẹp hơn khi có người đồng hành. Khám phá Hà Giang, theo cách của bạn.",
                "The road is better with good company. Discover Ha Giang, your way.",
              )}
            </p>
            <span className="footer-demo">
              {t("DEMO · KHÔNG ĐẶT CHỖ THẬT", "DEMO · NO REAL RESERVATIONS")}
            </span>
          </div>
          <div>
            <h3>{t("Chọn hành trình", "Choose your journey")}</h3>
            {categories.map((item) => (
              <Link
                key={item.slug}
                href={homePath(`/${serviceRoutes[item.slug]}`, locale)}
              >
                {item.label}
              </Link>
            ))}
            <Link href={homePath("/easy-riders", locale)}>Easy Rider</Link>
          </div>
          <div>
            <h3>{t("Đi cùng bạn", "Here for your journey")}</h3>
            {[
              ["/travel-guide", t("Cẩm nang Hà Giang", "Travel guide")],
              ["/about", t("Về chúng tôi", "About us")],
              ["/contact", t("Liên hệ", "Contact")],
              ["/faq", t("Câu hỏi thường gặp", "FAQ")],
              [
                "/booking-lookup",
                t("Tra cứu yêu cầu demo", "Demo booking lookup"),
              ],
            ].map(([href, label]) => (
              <Link key={href} href={homePath(href, locale)}>
                {label}
              </Link>
            ))}
            <a href="#image-credits">
              {t("Nguồn ảnh & bản quyền", "Image credits & licenses")}
              <ArrowDown size={11} />
            </a>
          </div>
          <div className="footer-promise">
            <Compass size={29} strokeWidth={1.3} />
            <h3>
              {t(
                "Mỗi hành trình bắt đầu bằng một chút tò mò.",
                "Every journey starts with a little curiosity.",
              )}
            </h3>
            <p>
              {t(
                "Dữ liệu mẫu. Yêu cầu chỉ lưu trên trình duyệt này; không gửi đến nhân viên hay giữ chỗ. Không nhận thanh toán.",
                "Sample inventory. Demo requests stay in this browser; nothing is sent to staff or reserved. No payments.",
              )}
            </p>
            {[
              ["/privacy", t("Chính sách riêng tư", "Privacy")],
              ["/terms", t("Điều khoản", "Terms")],
              [
                "/booking-policy",
                t("Chính sách đặt dịch vụ", "Booking policy"),
              ],
            ].map(([href, label]) => (
              <Link key={href} href={homePath(href, locale)}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <details className="image-credits" id="image-credits">
          <summary>
            {t("Nguồn ảnh & minh họa", "Photography & illustration credits")}
          </summary>
          <p className={styles.credits}>
            {t("Ảnh thung lũng", "Valley photograph")} “
            <a
              href="https://commons.wikimedia.org/wiki/File:Ha_Giang_panorama_bis.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Ha Giang panorama bis
            </a>
            ” © Velvet,{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noreferrer"
            >
              CC BY-SA 4.0
            </a>
            .{" "}
            {t(
              "Dùng bản 1920px, cắt khung bằng CSS; ảnh giữ giấy phép CC BY-SA 4.0.",
              "1920px derivative, cropped with CSS; photograph remains under CC BY-SA 4.0.",
            )}{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Ha_Giang,_Vietnam.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Ha Giang, Vietnam
            </a>{" "}
            © Quangpraha,{" "}
            <a
              href="https://creativecommons.org/publicdomain/zero/1.0/"
              target="_blank"
              rel="noreferrer"
            >
              CC0
            </a>
            .{" "}
            {t(
              "Logo, đường đồng mức và minh họa SVG tạo riêng cho dự án (MIT). Biểu tượng Lucide (ISC). Không sử dụng đồ họa hoặc thương hiệu của website tham khảo.",
              "Project logo, contour lines and SVG illustrations are original (MIT). Lucide icons (ISC). No reference-site branding or graphics are used.",
            )}
          </p>
        </details>
        <div className="footer-bottom">
          <span>
            © 2026 MIENDA ·{" "}
            {t("Dữ liệu mô phỏng", "Sample data")}
          </span>
          <a href="#main">
            {t("Về đầu trang", "Back to top")}
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
