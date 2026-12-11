"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import type { Locale } from "@/lib/travel/types";
import { LocaleSync } from "@/components/travel/SiteShell";
import { RouteCloudReveal } from "@/components/travel/RouteCloudReveal";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { BookingWidget, type SearchQuery } from "./BookingWidget";
import { products, type Category } from "./data";
import { ProductCard } from "./ProductCard";
import { Footer, HomepageSections } from "./HomepageSections";
import { HomeLocaleContext, useHomeCopy } from "./homepage-copy";

export function getSearchMatches(query: SearchQuery) {
  return products.filter((product) => {
    if (product.category !== query.category) return false;
    if (query.category === "homestay" && query.from !== "Tất cả khu vực")
      return product.location.includes(query.from);
    if (query.category === "xe-cabin" && query.from === "Hà Giang")
      return false;
    if (query.category === "dua-don")
      return query.from.startsWith("Nội Bài")
        ? product.slug === "dua-don-noi-bai"
        : product.slug === "transfer-dong-van" && query.guests <= 3;
    return true;
  });
}
function SearchResults({
  query,
  onClear,
}: {
  query: SearchQuery;
  onClear: () => void;
}) {
  const { locale, t } = useHomeCopy();
  const heading = useRef<HTMLHeadingElement>(null);
  const matches = getSearchMatches(query);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "center",
    });
  }, [query]);
  return (
    <section
      className="search-results container"
      aria-labelledby="results-heading"
    >
      <div className="results-top">
        <div>
          <p className="eyebrow">
            {t("KẾT QUẢ MÔ PHỎNG", "SAMPLE SEARCH RESULTS")}
          </p>
          <h2 ref={heading} id="results-heading" tabIndex={-1}>
            {matches.length
              ? t(
                  `${matches.length} lựa chọn cho chuyến đi của bạn.`,
                  `${matches.length} options for your journey.`,
                )
              : t(
                  "Mình thử một lựa chọn khác nhé?",
                  "Shall we try another option?",
                )}
          </h2>
          <p className="result-query">
            {query.from === "Tất cả khu vực"
              ? t(query.from, "All areas")
              : query.from}{" "}
            ·{" "}
            {new Date(`${query.start}T12:00:00`).toLocaleDateString(
              locale === "en" ? "en-GB" : "vi-VN",
            )}
            {query.end
              ? ` – ${new Date(`${query.end}T12:00:00`).toLocaleDateString(locale === "en" ? "en-GB" : "vi-VN")}`
              : ""}{" "}
            · {query.guests}{" "}
            {query.category === "thue-xe-may"
              ? t("xe", "bikes")
              : t("khách", "guests")}
          </p>
        </div>
        <button
          className="icon-button"
          type="button"
          onClick={onClear}
          aria-label={t("Đóng kết quả tìm kiếm", "Close search results")}
        >
          <X size={22} />
        </button>
      </div>
      <p className="results-disclosure" role="status">
        {t(
          "Dữ liệu mẫu, không phải chỗ trống thực tế. Mở trang chi tiết để xem lựa chọn và thử tạo yêu cầu demo.",
          "Sample inventory, not live availability. Open a detail page to explore options and create a local demo request.",
        )}
      </p>
      {matches.length ? (
        <div className="product-grid">
          {matches.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <Search size={30} />
          <h3>
            {t("Chưa có dữ liệu mẫu phù hợp.", "No matching sample inventory.")}
          </h3>
          <p>
            {t(
              "Thử đổi chặng hoặc giảm số khách. Xe cabin mẫu hiện có chuyến từ Hà Nội đi Hà Giang.",
              "Try another route or a smaller group. The current cabin bus sample runs from Hanoi to Ha Giang.",
            )}
          </p>
          <a className="button button-green" href="#booking">
            {t("Thay đổi tìm kiếm", "Change search")}
          </a>
        </div>
      )}
    </section>
  );
}
function HomepageContent() {
  const { locale, t } = useHomeCopy();
  const [category, setCategory] = useState<Category>("tour");
  const [query, setQuery] = useState<SearchQuery | null>(null);
  return (
    <>
      <LocaleSync locale={locale} />
      <a className="skip-link" href="#main-content">
        {t("Đến nội dung chính", "Skip to main content")}
      </a>
      <Header />
      <RouteCloudReveal />
      <main id="main" lang={locale}>
        <Hero />
        <div className="container booking-overlap" id="main-content">
          <BookingWidget
            category={category}
            onCategory={setCategory}
            onSearch={setQuery}
          />
        </div>
        {query && (
          <SearchResults
            query={query}
            onClear={() => {
              setQuery(null);
              document.getElementById("booking")?.scrollIntoView();
            }}
          />
        )}
        <HomepageSections />
      </main>
      <Footer />
    </>
  );
}
export function Homepage({ locale = "vi" }: { locale?: Locale }) {
  return (
    <HomeLocaleContext.Provider value={locale}>
      <HomepageContent />
    </HomeLocaleContext.Provider>
  );
}
