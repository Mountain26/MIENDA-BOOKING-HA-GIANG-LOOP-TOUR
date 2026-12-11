"use client";

import { useMemo, useState } from "react";
import Image from "@/components/SiteImage";
import Link from "next/link";
import {
  ArrowRight,
  Bus,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Minus,
  Moon,
  Plus,
  Search,
  Sun,
} from "lucide-react";
import { catalog } from "@/lib/travel/catalog";
import { money, pathFor, text } from "@/lib/travel/i18n";
import type { Locale, TravelProduct } from "@/lib/travel/types";
import { ComboScene } from "./ComboScene";
import { ServiceSupport } from "./ServiceDiscovery";
import styles from "./ComboPage.module.css";

const inventory = catalog.filter((product) => product.service === "combos");
type Plan = {
  pickup: string;
  start: string;
  end: string;
  adults: number;
  children: number;
  mode: "night" | "morning";
  budget: string;
};
const initial: Plan = {
  pickup: "",
  start: "",
  end: "",
  adults: 2,
  children: 0,
  mode: "night",
  budget: "all",
};
function dateValue(offset = 0, value?: string) {
  const date = value ? new Date(`${value}T12:00:00`) : new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function ComboPage({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  const t = (a: string, b: string) => (vi ? a : b);
  const [plan, setPlan] = useState<Plan>(initial);
  const [applied, setApplied] = useState<Plan>(initial);
  const [area, setArea] = useState("");
  const [kind, setKind] = useState("");
  const [sort, setSort] = useState("featured");
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const update = <K extends keyof Plan>(key: K, value: Plan[K]) =>
    setPlan((current) => ({ ...current, [key]: value }));
  const checkin = plan.start
    ? dateValue(plan.mode === "night" ? 1 : 0, plan.start)
    : "";
  const nights =
    checkin && plan.end
      ? Math.max(
          0,
          Math.round(
            (new Date(`${plan.end}T12:00:00`).getTime() -
              new Date(`${checkin}T12:00:00`).getTime()) /
              86400000,
          ),
        )
      : 0;
  const result = useMemo(
    () =>
      inventory
        .filter(
          (p) =>
            (!area || p.location.includes(area)) &&
            (!kind || p.id === kind) &&
            (applied.budget === "all" || p.price <= Number(applied.budget)) &&
            p.capacity >= applied.adults + applied.children,
        )
        .sort((a, b) =>
          sort === "price-asc"
            ? a.price - b.price
            : sort === "price-desc"
              ? b.price - a.price
              : 0,
        ),
    [area, kind, applied, sort],
  );
  const displayDate = (value: string) =>
    value
      ? new Date(`${value}T12:00:00`).toLocaleDateString(vi ? "vi-VN" : "en-GB")
      : t("Chọn ngày", "Choose date");
  function reset() {
    setArea("");
    setKind("");
    setSort("featured");
    setApplied(initial);
    setPlan(initial);
    setSearched(false);
    setError("");
  }
  return (
    <div className={styles.page}>
      <ComboScene locale={locale} />
      <div className={styles.wrap}>
        <form
          id="service-search"
          className={`${styles.search} page-in page-in-5`}
          onSubmit={(event) => {
            event.preventDefault();
            if (!plan.start || !plan.end) {
              setError(
                t(
                  "Chọn ngày đi và ngày về để xem kế hoạch.",
                  "Choose departure and return dates.",
                ),
              );
              return;
            }
            if (plan.start < dateValue()) {
              setError(
                t(
                  "Chọn ngày từ hôm nay trở đi.",
                  "Choose today or a future date.",
                ),
              );
              return;
            }
            if (plan.end <= checkin) {
              setError(
                t(
                  "Ngày về cần sau ngày nhận phòng ít nhất một đêm.",
                  "Return must be at least one night after check-in.",
                ),
              );
              return;
            }
            setError("");
            setApplied({ ...plan });
            setSearched(true);
          }}
        >
          <div className={styles.searchGrid}>
            <fieldset className={styles.journey}>
              <legend>
                <b>1</b>
                {t("HÀNH TRÌNH", "YOUR JOURNEY")}
              </legend>
              <div className={styles.journeyFields}>
                <label>
                  {t("Điểm đón dự kiến", "Planned pickup")}
                  <select
                    aria-label={t("Điểm đón dự kiến", "Planned pickup")}
                    value={plan.pickup}
                    onChange={(event) => update("pickup", event.target.value)}
                  >
                    <option value="">
                      {t("Chọn điểm đón", "Choose pickup")}
                    </option>
                    <option>Hà Nội</option>
                    <option>Hà Giang</option>
                  </select>
                </label>
                <label>
                  {t("Ngày đi (lên xe)", "Departure date")}
                  <input
                    aria-label={t("Ngày đi (lên xe)", "Departure date")}
                    type="date"
                    min={dateValue()}
                    value={plan.start}
                    onChange={(event) => update("start", event.target.value)}
                  />
                </label>
                <label>
                  {t("Ngày về dự kiến", "Planned return")}
                  <input
                    aria-label={t("Ngày về dự kiến", "Planned return")}
                    type="date"
                    min={checkin ? dateValue(1, checkin) : dateValue(1)}
                    value={plan.end}
                    onChange={(event) => update("end", event.target.value)}
                  />
                </label>
              </div>
              <div
                className={styles.modes}
                role="group"
                aria-label={t("Chế độ hành trình", "Journey planning mode")}
              >
                <button
                  type="button"
                  aria-pressed={plan.mode === "night"}
                  onClick={() => update("mode", "night")}
                >
                  <Moon size={14} />
                  {t("Chuyến tối", "Night bus")}
                  <small>{t("nhận phòng hôm sau", "check in next day")}</small>
                </button>
                <button
                  type="button"
                  aria-pressed={plan.mode === "morning"}
                  onClick={() => update("mode", "morning")}
                >
                  <Sun size={14} />
                  {t("Chuyến sáng", "Morning bus")}
                  <small>
                    {t("nhận phòng trong ngày", "check in same day")}
                  </small>
                </button>
              </div>
            </fieldset>
            <fieldset>
              <legend>
                <b>2</b>
                {t("ĐOÀN KHÁCH", "YOUR GROUP")}
              </legend>
              <div className={styles.groupFields}>
                <div className={styles.counterField}>
                  <span>{t("Người lớn", "Adults")}</span>
                  <div className={styles.counter}>
                    <button
                      type="button"
                      aria-label={t("Giảm người lớn", "Fewer adults")}
                      disabled={plan.adults <= 1}
                      onClick={() => update("adults", plan.adults - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <output aria-label={t("Số người lớn", "Adult count")}>
                      {plan.adults}
                    </output>
                    <button
                      type="button"
                      aria-label={t("Tăng người lớn", "More adults")}
                      disabled={plan.adults >= 12}
                      onClick={() => update("adults", plan.adults + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <label>
                  {t("Trẻ em", "Children")}
                  <select
                    aria-label={t("Trẻ em", "Children")}
                    value={plan.children}
                    onChange={(event) =>
                      update("children", Number(event.target.value))
                    }
                  >
                    {Array.from({ length: 7 }, (_, n) => (
                      <option value={n} key={n}>
                        {n === 0 ? t("Không có", "None") : n}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </fieldset>
            <fieldset>
              <legend>
                <b>3</b>
                {t("NGÂN SÁCH / KHÁCH", "BUDGET / PERSON")}
              </legend>
              <label>
                {t("Giá mẫu mong muốn", "Sample price budget")}
                <select
                  aria-label={t("Giá mẫu mong muốn", "Sample price budget")}
                  value={plan.budget}
                  onChange={(event) => update("budget", event.target.value)}
                >
                  <option value="all">{t("Mọi mức giá", "Any budget")}</option>
                  <option value="2000000">
                    {t("Dưới 2 triệu", "Under VND 2 million")}
                  </option>
                  <option value="4000000">
                    {t("Dưới 4 triệu", "Under VND 4 million")}
                  </option>
                </select>
              </label>
            </fieldset>
          </div>
          <div className={styles.searchBottom}>
            <ol className={styles.timeline}>
              <li>
                <small>{t("Lên xe", "Departure")}</small>
                <strong>{displayDate(plan.start)}</strong>
              </li>
              <li>
                <small>{t("Nhận phòng dự kiến", "Planned check-in")}</small>
                <strong>{displayDate(checkin)}</strong>
              </li>
              <li>
                <small>{t("Trở về", "Return")}</small>
                <strong>{displayDate(plan.end)}</strong>
              </li>
            </ol>
            {nights > 0 && (
              <span className={styles.nights}>
                {nights} {t("đêm dự kiến", "planned nights")}
              </span>
            )}
            <button className={styles.submit} type="submit">
              <Search size={17} />
              {t("Tìm combo mẫu", "Find sample combos")}
            </button>
          </div>
          {error && (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          )}
        </form>
        <p className={styles.notice}>
          {t(
            "Kế hoạch minh họa · Chưa tra phòng hay lịch xe thật · Không gửi yêu cầu cho nhân viên. Giá gói cố định theo danh mục mẫu, không tính lại theo ngày hoặc số đêm bạn chọn.",
            "Illustrative plan · No live rooms or bus schedules · Nothing is sent to staff. Sample package prices stay fixed and do not reprice for your dates or nights.",
          )}
        </p>
        <div className={`${styles.resultHeading} page-in page-in-6`}>
          <div>
            <h2 aria-live="polite">
              {result.length} {t("combo mẫu phù hợp", "matching sample combos")}
            </h2>
            <p>
              {searched
                ? `${applied.adults} ${t("người lớn", "adults")} · ${applied.children} ${t("trẻ em", "children")} · ${displayDate(applied.start)} → ${displayDate(applied.end)}`
                : t(
                    "Một chuyến xe, một nơi ở — chọn cách ghép hợp với bạn.",
                    "One ride, one stay — find a combination that suits you.",
                  )}
            </p>
          </div>
          <label>
            {t("Sắp xếp", "Sort")}
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label={t("Sắp xếp combo", "Sort combos")}
            >
              <option value="featured">{t("Gợi ý", "Recommended")}</option>
              <option value="price-asc">
                {t("Giá thấp nhất", "Lowest price")}
              </option>
              <option value="price-desc">
                {t("Giá cao nhất", "Highest price")}
              </option>
            </select>
          </label>
        </div>
        <div className={styles.results}>
          <aside className={styles.filters}>
            <h3>{t("Bộ lọc", "Filters")}</h3>
            <fieldset>
              <legend>{t("GÓI HÀNH TRÌNH", "PACKAGE")}</legend>
              {inventory.map((p) => (
                <label key={p.id}>
                  <input
                    type="radio"
                    name="combo-package"
                    checked={kind === p.id}
                    onChange={() => setKind(p.id)}
                  />
                  {text(p.category, locale)}
                </label>
              ))}
              <label>
                <input
                  type="radio"
                  name="combo-package"
                  checked={!kind}
                  onChange={() => setKind("")}
                />
                {t("Tất cả gói", "All packages")}
              </label>
            </fieldset>
            <fieldset>
              <legend>{t("ĐIỂM ĐẾN", "DESTINATION")}</legend>
              {["Đồng Văn", "Du Già"].map((place) => (
                <label key={place}>
                  <input
                    type="radio"
                    name="combo-area"
                    checked={area === place}
                    onChange={() => setArea(place)}
                  />
                  {place}
                </label>
              ))}
              <label>
                <input
                  type="radio"
                  name="combo-area"
                  checked={!area}
                  onChange={() => setArea("")}
                />
                {t("Tất cả", "All destinations")}
              </label>
            </fieldset>
            <button type="button" onClick={reset}>
              {t("Xóa bộ lọc", "Reset filters")}
            </button>
            <div className={styles.filterNote}>
              <Bus size={22} />
              <strong>{t("Ghép một hành trình", "Plan your journey")}</strong>
              <p>
                {t(
                  "Chi tiết từng gói cho biết các thành phần mẫu. Chưa có giá, phòng hay chuyến xe được xác nhận.",
                  "Each package lists its sample components. No actual fare, room or departure is confirmed.",
                )}
              </p>
            </div>
          </aside>
          <div className={styles.cards}>
            {result.map((product) => (
              <ComboCard
                key={product.id}
                product={product}
                locale={locale}
                plan={applied}
              />
            ))}
            {!result.length && (
              <div className={styles.empty}>
                <Search size={28} />
                <h3>
                  {t("Chưa có gói mẫu phù hợp", "No matching sample package")}
                </h3>
                <p>
                  {t(
                    "Thử giảm số khách hoặc đổi bộ lọc. Đây không phải tình trạng hết chỗ thật.",
                    "Try fewer guests or different filters. This is not a live sold-out notice.",
                  )}
                </p>
                <button type="button" onClick={reset}>
                  {t("Xem tất cả", "Show all")}
                </button>
              </div>
            )}
          </div>
        </div>
        <ServiceSupport service="combos" locale={locale} />
      </div>
    </div>
  );
}

function ComboCard({
  product,
  locale,
  plan,
}: {
  product: TravelProduct;
  locale: Locale;
  plan: Plan;
}) {
  const [image, setImage] = useState(0);
  const vi = locale === "vi";
  const url =
    pathFor(`/combos/${product.slug}`, locale) +
    (plan.start
      ? `?start=${plan.start}&end=${plan.end}&quantity=${plan.adults + plan.children}`
      : "");
  return (
    <article className={styles.card} data-product-id={product.id}>
      <div className={styles.cover}>
        <Image
          src={product.gallery[image]}
          alt={
            vi
              ? "Phong cảnh hoặc minh họa Hà Giang, không phải ảnh nơi ở thực tế"
              : "Ha Giang landscape or illustration, not an actual property photo"
          }
          fill
          sizes="(max-width: 800px) 90vw, 280px"
        />
        <span>{vi ? "HÌNH MINH HỌA" : "ILLUSTRATION"}</span>
        <div className={styles.galleryControls}>
          <button
            type="button"
            aria-label={vi ? "Ảnh trước" : "Previous image"}
            onClick={() =>
              setImage(
                (image + product.gallery.length - 1) % product.gallery.length,
              )
            }
          >
            <ChevronLeft size={16} />
          </button>
          <small>
            {image + 1}/{product.gallery.length}
          </small>
          <button
            type="button"
            aria-label={vi ? "Ảnh tiếp" : "Next image"}
            onClick={() => setImage((image + 1) % product.gallery.length)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className={styles.cardBody}>
        <p className={styles.location}>
          <MapPin size={13} />
          {product.location}
        </p>
        <h3>
          <Link href={url}>{text(product.title, locale)}</Link>
        </h3>
        <p>{text(product.duration, locale)}</p>
        <div className={styles.features}>
          {product.inclusions.map((item) => (
            <span key={item.en}>
              <Check size={14} />
              {text(item, locale)}
            </span>
          ))}
        </div>
        <details>
          <summary>
            {vi
              ? "Thành phần & lịch trình mẫu"
              : "Sample components & itinerary"}
          </summary>
          <p>{text(product.summary, locale)}</p>
          {product.itinerary.map((item) => (
            <p key={item.title.en}>
              <strong>{text(item.title, locale)}</strong>
              <br />
              {text(item.body, locale)}
            </p>
          ))}
        </details>
        <Link className={styles.detailLink} href={url}>
          {vi
            ? "Xem phòng, xe & tùy chỉnh gói"
            : "Explore stays, transport & package choices"}
          <ArrowRight size={15} />
        </Link>
      </div>
      <div className={styles.price}>
        <small>{vi ? "GIÁ GÓI MẪU / KHÁCH" : "SAMPLE PACKAGE / PERSON"}</small>
        <strong>{money(product.price, locale)}</strong>
        <p>
          {vi
            ? "Giá cơ bản của cấu hình mẫu, chưa phải báo giá cho kế hoạch của bạn."
            : "Base sample configuration, not a quote for your plan."}
        </p>
        <Link href={url}>
          {vi ? "Xem combo" : "Explore combo"}
          <ArrowRight size={16} />
        </Link>
        <span>
          {vi
            ? "Không thanh toán · Chỉ lưu demo ở trang chi tiết"
            : "No payment · Demo saving on detail page"}
        </span>
      </div>
    </article>
  );
}
