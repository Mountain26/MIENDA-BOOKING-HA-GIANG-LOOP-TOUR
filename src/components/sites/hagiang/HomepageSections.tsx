"use client";
import { Reviews } from "@/components/travel/Reviews";
import { CardCollection } from "@/components/travel/CardCollection";
import Link from "next/link";


import Image from "@/components/SiteImage";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Compass,
  MapPin,
  Mountain,
  ShieldCheck,
  Bike,
} from "lucide-react";
import { guides, products, type Category } from "./data";
import { Brand, Reveal, ServiceIcon } from "./primitives";
import { ProductCard } from "./ProductCard";
import { MountainScene } from "./MountainScene";
import { LoopMap } from "./LoopMap";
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
      ? categories.flatMap((category) =>
          products
            .filter((product) => product.category === category.slug)
            .slice(0, category.slug === "combo" ? 2 : 1),
        )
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
          {t("Thông tin rõ ràng, dễ lựa chọn", "Clear pricing, easy planning")}
        </span>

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
        <CardCollection className="experience-grid" locale={locale}>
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
        </CardCollection>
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
      <LoopMap />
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
          {t("dịch vụ được hiển thị.", "services shown.")}
        </p>
        <CardCollection className="product-grid" locale={locale}>
          {featured.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 3) * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </CardCollection>

      </section>
      <div className="container"><Reviews locale={locale} /></div>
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
        <CardCollection className="guide-grid" locale={locale}>
          {guides.map((guide, index) => (
            <Reveal key={guide.slug} delay={index * 100}>
              <article className="guide-card">
                <div className="guide-image">
                  <Image
                    src={`/sites/hagiang/${guide.image}`}
                    alt={t(
                      "Cảnh quan hoặc miền núi Hà Giang",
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
        </CardCollection>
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
                t("Tra cứu yêu cầu", "booking lookup"),
              ],
            ].map(([href, label]) => (
              <Link key={href} href={homePath(href, locale)}>
                {label}
              </Link>
            ))}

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
                "Những cung đường mới, những trải nghiệm đáng nhớ. Hẹn bạn ở Hà Giang.",
                "New roads, memorable experiences. See you in Ha Giang.",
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

        <div className="footer-bottom">
          <span>
            © 2026 MIENDA ·{" "}
            {t("Hà Giang, Việt Nam", "Ha Giang, Vietnam")}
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
