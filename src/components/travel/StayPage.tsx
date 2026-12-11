"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "@/components/SiteImage";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { catalog } from "@/lib/travel/catalog";
import { money, pathFor, text } from "@/lib/travel/i18n";
import type { Locale, ProductOption, TravelProduct } from "@/lib/travel/types";
import { ServiceMistScene } from "./ServiceMistScene";
import { ServiceSupport } from "./ServiceDiscovery";
import styles from "./StayPage.module.css";

const inventory = catalog.filter((product) => product.service === "homestays");
type Plan = {
  query: string;
  start: string;
  end: string;
  adults: number;
  children: number;
  budget: string;
};
const initial: Plan = {
  query: "",
  start: "",
  end: "",
  adults: 2,
  children: 0,
  budget: "all",
};
function dateValue() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function matchesBudget(price: number, budget: string) {
  return (
    budget === "all" ||
    (budget === "under500" && price < 500000) ||
    (budget === "500to900" && price >= 500000 && price <= 900000) ||
    (budget === "over900" && price > 900000)
  );
}

export function StayPage({ locale }: { locale: Locale }) {
  const vi = locale === "vi",
    t = (a: string, b: string) => (vi ? a : b);
  const [plan, setPlan] = useState<Plan>(initial),
    [applied, setApplied] = useState<Plan>(initial);
  const [areas, setAreas] = useState<string[]>([]),
    [types, setTypes] = useState<string[]>([]),
    [amenities, setAmenities] = useState<string[]>([]);
  const [capacity, setCapacity] = useState("all"),
    [view, setView] = useState("properties"),
    [sort, setSort] = useState("recommended");
  const [error, setError] = useState(""),
    [mapOpen, setMapOpen] = useState(false),
    [filtersOpen, setFiltersOpen] = useState(false);
  const update = <K extends keyof Plan>(key: K, value: Plan[K]) =>
    setPlan((current) => ({ ...current, [key]: value }));
  const toggle = (
    value: string,
    current: string[],
    setter: (next: string[]) => void,
  ) =>
    setter(
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  const nights =
    applied.start && applied.end
      ? Math.round(
          (new Date(`${applied.end}T12:00:00`).getTime() -
            new Date(`${applied.start}T12:00:00`).getTime()) /
            86400000,
        )
      : 1;
  const roomMatches = (option: ProductOption) =>
    option.capacity >= applied.adults + applied.children &&
    matchesBudget(option.price, applied.budget) &&
    (capacity === "all" || option.capacity >= Number(capacity));
  const properties = useMemo(
    () =>
      inventory
        .filter(
          (product) =>
            (!areas.length || areas.includes(product.location)) &&
            (!types.length || types.includes(product.id)) &&
            (!amenities.length ||
              amenities.every((amenity) =>
                product.amenities.some((item) => item.en === amenity),
              )) &&
            `${text(product.title, locale)} ${product.location} ${text(product.summary, locale)}`
              .toLocaleLowerCase()
              .includes(applied.query.toLocaleLowerCase()) &&
            product.options.some(
              (option) =>
                option.capacity >= applied.adults + applied.children &&
                matchesBudget(option.price, applied.budget) &&
                (capacity === "all" || option.capacity >= Number(capacity)),
            ),
        )
        .sort((a, b) =>
          sort === "price-asc"
            ? a.price - b.price
            : sort === "price-desc"
              ? b.price - a.price
              : sort === "name"
                ? text(a.title, locale).localeCompare(text(b.title, locale))
                : 0,
        ),
    [areas, types, amenities, applied, capacity, sort, locale],
  );
  const rooms = properties
    .flatMap((product) =>
      product.options
        .filter(roomMatches)
        .map((option) => ({ product, option })),
    )
    .sort((a, b) =>
      sort === "price-asc"
        ? a.option.price - b.option.price
        : sort === "price-desc"
          ? b.option.price - a.option.price
          : 0,
    );
  function reset() {
    setAreas([]);
    setTypes([]);
    setAmenities([]);
    setCapacity("all");
    setSort("recommended");
    setPlan(initial);
    setApplied(initial);
    setError("");
  }
  const filtersCount =
    areas.length +
    types.length +
    amenities.length +
    (capacity !== "all" ? 1 : 0);
  const total = view === "properties" ? properties.length : rooms.length;
  return (
    <div className={styles.page}>
      <StayScene locale={locale} />
      <div className={styles.wrap}>
        <form
          id="service-search"
          className={`${styles.search} page-in page-in-5`}
          onSubmit={(event) => {
            event.preventDefault();
            if (!plan.start || !plan.end) {
              setError(
                t(
                  "Chọn ngày nhận phòng và trả phòng để lập kế hoạch.",
                  "Choose check-in and check-out dates to plan your stay.",
                ),
              );
              return;
            }
            if (plan.start < dateValue() || plan.end <= plan.start) {
              setError(
                t(
                  "Ngày nhận phòng cần từ hôm nay; trả phòng phải sau nhận phòng.",
                  "Check-in must be today or later; check-out must follow check-in.",
                ),
              );
              return;
            }
            setError("");
            setApplied({ ...plan });
          }}
        >
          <div className={styles.searchGrid}>
            <fieldset>
              <legend>
                <b>1</b>
                {t("LƯU TRÚ", "YOUR STAY")}
              </legend>
              <div className={styles.dates}>
                <label>
                  {t("Tìm kiếm", "Search")}
                  <input
                    type="search"
                    aria-label={t("Tìm homestay", "Search homestays")}
                    placeholder={t("Tên nhà, khu vực…", "Stay name, area…")}
                    value={plan.query}
                    onChange={(event) => update("query", event.target.value)}
                  />
                </label>
                <label>
                  {t("Nhận phòng", "Check-in")}
                  <input
                    type="date"
                    aria-label={t("Ngày nhận phòng", "Check-in date")}
                    min={dateValue()}
                    value={plan.start}
                    onChange={(event) => update("start", event.target.value)}
                  />
                </label>
                <label>
                  {t("Trả phòng", "Check-out")}
                  <input
                    type="date"
                    aria-label={t("Ngày trả phòng", "Check-out date")}
                    min={plan.start || dateValue()}
                    value={plan.end}
                    onChange={(event) => update("end", event.target.value)}
                  />
                </label>
              </div>
            </fieldset>
            <fieldset>
              <legend>
                <b>2</b>
                {t("ĐOÀN KHÁCH", "YOUR GROUP")}
              </legend>
              <div className={styles.group}>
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
                      disabled={plan.adults >= 8}
                      onClick={() => update("adults", plan.adults + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <label>
                  {t("Trẻ em", "Children")}
                  <select
                    aria-label={t("Số trẻ em", "Child count")}
                    value={plan.children}
                    onChange={(event) =>
                      update("children", Number(event.target.value))
                    }
                  >
                    {Array.from({ length: 5 }, (_, value) => (
                      <option key={value} value={value}>
                        {value === 0 ? t("Không có", "None") : value}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </fieldset>
            <fieldset>
              <legend>
                <b>3</b>
                {t("NGÂN SÁCH / ĐÊM", "BUDGET / NIGHT")}
              </legend>
              <label>
                {t("Khoảng giá mẫu", "Sample price range")}
                <select
                  aria-label={t("Ngân sách mỗi đêm", "Nightly budget")}
                  value={plan.budget}
                  onChange={(event) => update("budget", event.target.value)}
                >
                  <option value="all">{t("Mọi mức giá", "Any budget")}</option>
                  <option value="under500">
                    {t("Dưới 500.000đ", "Under VND 500,000")}
                  </option>
                  <option value="500to900">
                    {t("500.000 – 900.000đ", "VND 500,000–900,000")}
                  </option>
                  <option value="over900">
                    {t("Trên 900.000đ", "Over VND 900,000")}
                  </option>
                </select>
              </label>
            </fieldset>
          </div>
          <div className={styles.searchBottom}>
            <p>
              {t(
                "Chọn ngày để tính số đêm và tổng giá minh họa. Chưa kiểm tra phòng trống thật.",
                "Choose dates for a stay length and illustrative total. Live availability is not checked.",
              )}
            </p>
            <button className={styles.submit} type="submit">
              <Search size={17} />
              {t("Tìm homestay mẫu", "Find sample stays")}
            </button>
          </div>
          {error && (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          )}
        </form>
        <div className={`${styles.heading} page-in page-in-6`}>
          <div>
            <h2 aria-live="polite">
              {total}{" "}
              {view === "properties"
                ? t("nơi ở mẫu phù hợp", "matching sample stays")
                : t("loại phòng mẫu phù hợp", "matching sample room types")}
            </h2>
            <p>
              {applied.start
                ? `${nights} ${t("đêm dự kiến", "planned nights")} · ${applied.start} → ${applied.end}`
                : t(
                    "Chọn một mái hiên, tìm một nhịp đi chậm.",
                    "A welcoming home, a slower rhythm.",
                  )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMapOpen(!mapOpen)}
            aria-expanded={mapOpen}
          >
            <MapPin size={16} />
            {t("Sơ đồ khu vực", "Area overview")}
          </button>
        </div>
        {mapOpen && (
          <section
            className={styles.areaMap}
            aria-label={t(
              "Sơ đồ khu vực minh họa",
              "Illustrative area overview",
            )}
          >
            <div>
              {["Đồng Văn", "Du Già"].map((area, index) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => setAreas(areas.includes(area) ? [] : [area])}
                  aria-pressed={areas.includes(area)}
                >
                  <span>{index + 1}</span>
                  <MapPin size={22} />
                  {area}
                </button>
              ))}
            </div>
            <p>
              {t(
                "Sơ đồ chọn khu vực minh họa, không phải tọa độ hay vị trí homestay thực tế.",
                "A sample area selector, not a map of actual property locations.",
              )}
            </p>
          </section>
        )}
        <div className={styles.layout}>
          <button
            type="button"
            className={styles.filterToggle}
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <SlidersHorizontal size={16} />
            {t("Bộ lọc", "Filters")}
            {filtersCount ? ` (${filtersCount})` : ""}
          </button>
          <aside
            className={styles.filters}
            data-open={filtersOpen}
            aria-label={t("Bộ lọc nơi ở", "Stay filters")}
          >
            <h3>
              {t("Bộ lọc", "Filters")}
              <button
                className={styles.closeFilters}
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label={t("Đóng bộ lọc", "Close filters")}
              >
                <X size={18} />
              </button>
            </h3>
            <fieldset>
              <legend>{t("LOẠI HÌNH", "STAY TYPE")}</legend>
              {inventory.map((product) => (
                <label key={product.id}>
                  <input
                    type="checkbox"
                    checked={types.includes(product.id)}
                    onChange={() => toggle(product.id, types, setTypes)}
                  />
                  {text(product.category, locale)}
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>
                {t("SỨC CHỨA MẪU / PHÒNG", "SAMPLE ROOM CAPACITY")}
              </legend>
              <select
                aria-label={t("Sức chứa phòng", "Room capacity")}
                value={capacity}
                onChange={(event) => setCapacity(event.target.value)}
              >
                <option value="all">{t("Mọi phòng", "All rooms")}</option>
                <option value="2">
                  {t("Từ 2 khách", "At least 2 guests")}
                </option>
                <option value="3">
                  {t("Từ 3 khách", "At least 3 guests")}
                </option>
                <option value="4">
                  {t("Từ 4 khách", "At least 4 guests")}
                </option>
              </select>
            </fieldset>
            <fieldset>
              <legend>{t("KHU VỰC", "AREA")}</legend>
              {["Đồng Văn", "Du Già"].map((area) => (
                <label key={area}>
                  <input
                    type="checkbox"
                    checked={areas.includes(area)}
                    onChange={() => toggle(area, areas, setAreas)}
                  />
                  {area}
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>{t("TIỆN ÍCH MINH HỌA", "SAMPLE AMENITIES")}</legend>
              {[
                ...new Map(
                  inventory
                    .flatMap((product) => product.amenities)
                    .map((amenity) => [amenity.en, amenity]),
                ).values(),
              ].map((amenity) => (
                <label key={amenity.en}>
                  <input
                    type="checkbox"
                    checked={amenities.includes(amenity.en)}
                    onChange={() => toggle(amenity.en, amenities, setAmenities)}
                  />
                  {text(amenity, locale)}
                </label>
              ))}
            </fieldset>
            <button type="button" onClick={reset}>
              {t("Xóa bộ lọc", "Reset filters")}
            </button>
          </aside>
          <section
            className={styles.results}
            aria-label={t("Kết quả nơi ở", "Stay results")}
          >
            <div className={styles.toolbar}>
              <label>
                {t("Sắp xếp", "Sort")}
                <select
                  aria-label={t("Sắp xếp homestay", "Sort stays")}
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                >
                  <option value="recommended">
                    {t("Phù hợp nhất", "Recommended")}
                  </option>
                  <option value="price-asc">
                    {t("Giá thấp nhất", "Lowest price")}
                  </option>
                  <option value="price-desc">
                    {t("Giá cao nhất", "Highest price")}
                  </option>
                  <option value="name">{t("Theo tên", "By name")}</option>
                </select>
              </label>
              <div
                className={styles.views}
                role="group"
                aria-label={t("Kiểu kết quả", "Result view")}
              >
                <button
                  type="button"
                  aria-pressed={view === "properties"}
                  onClick={() => setView("properties")}
                >
                  {t("Theo nơi ở", "By property")}
                  <b>{properties.length}</b>
                </button>
                <button
                  type="button"
                  aria-pressed={view === "rooms"}
                  onClick={() => setView("rooms")}
                >
                  {t("Theo phòng", "By room")}
                  <b>{rooms.length}</b>
                </button>
              </div>
            </div>
            {total ? (
              <div className={styles.cards}>
                {view === "properties"
                  ? properties.map((product) => (
                      <StayCard
                        key={product.id}
                        product={product}
                        startingPrice={Math.min(
                          ...product.options
                            .filter(roomMatches)
                            .map((option) => option.price),
                        )}
                        locale={locale}
                        plan={applied}
                        nights={nights}
                      />
                    ))
                  : rooms.map(({ product, option }) => (
                      <StayCard
                        key={`${product.id}-${option.id}`}
                        product={product}
                        option={option}
                        locale={locale}
                        plan={applied}
                        nights={nights}
                      />
                    ))}
              </div>
            ) : (
              <div className={styles.empty}>
                <Search size={28} />
                <h3>
                  {t(
                    "Chưa có lựa chọn mẫu phù hợp",
                    "No matching sample stays",
                  )}
                </h3>
                <p>
                  {t(
                    "Thử đổi khu vực, sức chứa hoặc ngân sách. Đây không phải thông báo hết phòng thật.",
                    "Try another area, capacity or budget. This is not a live sold-out notice.",
                  )}
                </p>
                <button type="button" onClick={reset}>
                  {t("Xem tất cả", "Show all")}
                </button>
              </div>
            )}
            <p className={styles.notice}>
              {t(
                "Danh mục giả lập · Ảnh minh họa tạm · Tên nhà, tiện nghi và mức giá dùng để xem giao diện. Chưa có phòng, vị trí hay dịch vụ nào được xác nhận.",
                "Synthetic catalog · Temporary illustrative images · Names, amenities and prices demonstrate the interface. No actual room, location or service is confirmed.",
              )}
            </p>
          </section>
        </div>
        <section className={styles.comparison}>
          <h2>{t("So sánh nhanh nơi ở mẫu", "Compare sample stays")}</h2>
          <div>
            <table>
              <thead>
                <tr>
                  <th>{t("Nơi ở", "Stay")}</th>
                  <th>{t("Khu vực", "Area")}</th>
                  <th>{t("Loại phòng", "Room types")}</th>
                  <th>{t("Giá mẫu / đêm", "Sample / night")}</th>
                  <th>{t("Sức chứa mẫu", "Sample capacity")}</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((product) => (
                  <tr key={product.id}>
                    <th>
                      <Link
                        href={pathFor(`/homestays/${product.slug}`, locale)}
                      >
                        {text(product.title, locale)}
                      </Link>
                    </th>
                    <td>{product.location}</td>
                    <td>{product.options.length}</td>
                    <td>{money(product.price, locale)}</td>
                    <td>
                      {product.capacity} {t("khách", "guests")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <ServiceSupport service="homestays" locale={locale} />
      </div>
    </div>
  );
}

function StayCard({
  product,
  option,
  locale,
  plan,
  nights,
  startingPrice,
}: {
  product: TravelProduct;
  option?: ProductOption;
  locale: Locale;
  plan: Plan;
  nights: number;
  startingPrice?: number;
}) {
  const [image, setImage] = useState(0),
    vi = locale === "vi";
  const params = new URLSearchParams();
  if (plan.start) {
    params.set("start", plan.start);
    params.set("end", plan.end);
    params.set("quantity", "1");
  }
  if (option) params.set("option", option.id);
  const url =
    pathFor(`/homestays/${product.slug}`, locale) +
    (params.size ? `?${params}` : "");
  const price = option?.price ?? startingPrice ?? product.price;
  return (
    <article
      className={styles.card}
      data-product-id={product.id}
      data-room-id={option?.id}
    >
      <div className={styles.cover}>
        <Image
          src={product.gallery[image]}
          alt={
            vi
              ? "Ảnh minh họa nơi ở Hà Giang, không phải cơ sở lưu trú thực tế"
              : "Illustrative Ha Giang stay, not an actual property"
          }
          fill
          sizes="(max-width: 600px) 90vw, (max-width: 1000px) 300px, 330px"
        />
        <span>
          {product.gallery[image].includes("/generated/")
            ? vi
              ? "ẢNH MINH HỌA AI · SẼ THAY ẢNH THẬT"
              : "AI ILLUSTRATION · PLACEHOLDER"
            : vi
              ? "ẢNH MINH HỌA TẠM"
              : "PLACEHOLDER IMAGE"}
        </span>
        <div className={styles.gallery}>
          <button
            type="button"
            aria-label={vi ? "Ảnh trước" : "Previous image"}
            onClick={() =>
              setImage(
                (image + product.gallery.length - 1) % product.gallery.length,
              )
            }
          >
            <ChevronLeft size={18} />
          </button>
          <small>
            {image + 1}/{product.gallery.length}
          </small>
          <button
            type="button"
            aria-label={vi ? "Ảnh tiếp" : "Next image"}
            onClick={() => setImage((image + 1) % product.gallery.length)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className={styles.cardBody}>
        <p className={styles.location}>
          <MapPin size={13} />
          {product.location}
        </p>
        <h3>
          <Link href={url}>
            {option ? text(option.title, locale) : text(product.title, locale)}
          </Link>
        </h3>
        {option && <p>{text(product.title, locale)}</p>}
        <p className={styles.capacity}>
          {option
            ? `${option.capacity} ${vi ? "khách / phòng mẫu" : "guests / sample room"}`
            : `${product.options.length} ${vi ? "loại phòng mẫu" : "sample room types"} · ${vi ? "Tối đa" : "Up to"} ${product.capacity} ${vi ? "khách" : "guests"}`}
        </p>
        <div className={styles.amenities}>
          {product.amenities.slice(0, 4).map((amenity) => (
            <span key={amenity.en}>
              <Check size={12} />
              {text(amenity, locale)}
            </span>
          ))}
        </div>
        <p className={styles.summary}>{text(product.summary, locale)}</p>
        <div className={styles.cardBottom}>
          <div>
            <small>
              {plan.start
                ? `${nights} ${vi ? "đêm · tổng mẫu từ" : "nights · sample total from"}`
                : vi
                  ? "GIÁ MẪU / ĐÊM TỪ"
                  : "SAMPLE / NIGHT FROM"}
            </small>
            <strong>{money(price * nights, locale)}</strong>
          </div>
          <Link href={url}>
            {vi ? "Xem chi tiết" : "View details"}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

function StayScene({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null),
    vi = locale === "vi";
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.active = String(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      className={styles.scene}
      ref={ref}
      data-active="true"
      aria-labelledby="stay-title"
    >
      <div className={styles.art}>
        <ServiceMistScene service="homestays" />
      </div>
      <div className={styles.shade} />
      <div className={styles.fade} />
      <div className={styles.sceneContent}>
        <nav className="page-in page-in-1" aria-label={vi ? "Đường dẫn" : "Breadcrumb"}>
          <Link href={pathFor("/", locale)}>{vi ? "Trang chủ" : "Home"}</Link>
          <span>/</span>
          <span>Homestay</span>
        </nav>
        <p className="page-in page-in-2">
          {vi
            ? "HOMESTAY HÀ GIANG · MỘT MÁI HIÊN GIỮA NÚI"
            : "HA GIANG STAYS · A HOME IN THE HIGHLANDS"}
        </p>
        <h1 id="stay-title" className="page-in page-in-3">
          {vi ? "Giữa miền đá, thức dậy" : "Wake up in the highlands,"}
          <br />
          <em>
            {vi
              ? "cùng một thung lũng xanh."
              : "with a valley at your doorstep."}
          </em>
        </h1>
        <div className="page-in page-in-4">
          {vi
            ? "Một căn phòng ấm, một hiên nhà bình yên. Tìm nơi dừng chân vừa với hành trình Hà Giang của bạn."
            : "A welcoming room, a peaceful porch. Find a stay that fits your Ha Giang journey."}
        </div>
      </div>
    </section>
  );
}
