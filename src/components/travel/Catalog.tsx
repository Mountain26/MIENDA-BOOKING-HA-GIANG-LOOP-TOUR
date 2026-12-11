"use client";
import { useMemo, useState } from "react";
import Image from "@/components/SiteImage";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { catalog, services } from "@/lib/travel/catalog";
import { money, pathFor, text } from "@/lib/travel/i18n";
import type { Locale, ServiceKey, TravelProduct } from "@/lib/travel/types";
import { Reveal } from "@/components/sites/hagiang/primitives";
import { ServiceLandscape } from "./ServiceLandscape";
import styles from "./Catalog.module.css";
import { ComboPage } from "./ComboPage";
import { StayPage } from "./StayPage";
import { CabinPage } from "./CabinPage";
import { RentalPage } from "./RentalPage";
import {
  ServiceDiscovery,
  ServiceSupport,
  initialPlanning,
} from "./ServiceDiscovery";

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function CatalogPage({
  service,
  locale,
}: {
  service: ServiceKey;
  locale: Locale;
}) {
  if (service === "combos") return <ComboPage locale={locale} />;
  if (service === "homestays") return <StayPage locale={locale} />;
  if (service === "bus-tickets") return <CabinPage locale={locale} />;
  if (service === "motorbike-rentals") return <RentalPage locale={locale} />;
  return <GenericCatalogPage service={service} locale={locale} />;
}

function GenericCatalogPage({
  service,
  locale,
}: {
  service: ServiceKey;
  locale: Locale;
}) {
  const definition = services.find((s) => s.key === service)!;
  const homestayPalette =
    service === "easy-riders" || service === "transfers";
  const inventory = useMemo(
    () => catalog.filter((p) => p.service === service),
    [service],
  );
  const [planning, setPlanning] = useState(initialPlanning);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [guests, setGuests] = useState(1);
  const [date, setDate] = useState("");
  const [end, setEnd] = useState("");
  const [error, setError] = useState("");
  const [applied, setApplied] = useState({
    query: "",
    location: "",
    destination: "",
    guests: 1,
    date: "",
    end: "",
  });
  const [compare, setCompare] = useState<string[]>([]);
  const categories = [
    ...new Set(inventory.map((p) => text(p.category, locale))),
  ];
  const locations = [
    ...new Set(
      inventory.flatMap((p) =>
        service === "bus-tickets"
          ? p.schedules.map((s) => s.from)
          : [p.location],
      ),
    ),
  ];
  const result = useMemo(() => {
    const filtered = inventory.filter(
      (p) =>
        (!category || text(p.category, locale) === category) &&
        (planning.budget === "all" || p.price <= Number(planning.budget)) &&
        (!planning.amenity ||
          p.amenities.some((a) => a.en === planning.amenity)) &&
        (!planning.destination || p.location === planning.destination) &&
        (service === "bus-tickets"
          ? p.schedules.some(
              (s) =>
                (!applied.location || s.from === applied.location) &&
                (!applied.destination || s.to === applied.destination),
            )
          : !applied.location || p.location === applied.location) &&
        `${text(p.title, locale)} ${p.location} ${text(p.summary, locale)}`
          .toLocaleLowerCase()
          .includes(applied.query.toLocaleLowerCase()) &&
        (service === "motorbike-rentals" || p.capacity >= applied.guests),
    );
    return [...filtered].sort((a, b) =>
      sort === "price-asc"
        ? a.price - b.price
        : sort === "price-desc"
          ? b.price - a.price
          : sort === "name"
            ? text(a.title, locale).localeCompare(text(b.title, locale))
            : 0,
    );
  }, [inventory, category, applied, locale, service, sort, planning]);
  const needsEnd =
    planning.mode === "round-trip" ||
    ["homestays", "motorbike-rentals", "combos"].includes(service);
  function reset() {
    setPlanning(initialPlanning);
    setCategory("");
    setQuery("");
    setLocation("");
    setDestination("");
    setGuests(1);
    setDate("");
    setEnd("");
    setApplied({
      query: "",
      location: "",
      destination: "",
      guests: 1,
      date: "",
      end: "",
    });
    setSort("featured");
    setError("");
  }
  return (
    <div
      className={`${styles.page} ${homestayPalette ? styles.homestayPalette : ""}`}
    >
      <ServiceLandscape service={definition} locale={locale} />
      <div className={styles.wrap}>
        <form
          id="service-search"
          className={`${styles.search} page-in page-in-5`}
          onSubmit={(e) => {
            e.preventDefault();
            if (date && date < today()) {
              setError(
                locale === "vi"
                  ? "Chọn ngày từ hôm nay trở đi."
                  : "Choose today or a future date.",
              );
              return;
            }
            if (needsEnd && date && (!end || end <= date)) {
              setError(
                locale === "vi"
                  ? "Ngày kết thúc phải sau ngày bắt đầu."
                  : "End date must be after the start date.",
              );
              return;
            }
            setError("");
            setApplied({ query, location, destination, guests, date, end });
          }}
        >
          <div className={styles.searchTop}>
            <span>
              <SlidersHorizontal size={15} />
              {locale === "vi" ? "LÊN KẾ HOẠCH CỦA BẠN" : "PLAN YOUR JOURNEY"}
            </span>
            <small>
              {locale === "vi"
                ? "Không truy vấn chỗ trống thực tế"
                : "No live availability query"}
            </small>
          </div>
          <ServiceDiscovery
            service={service}
            locale={locale}
            choice={planning}
            onChange={setPlanning}
            date={date}
            end={end}
          />
          <div className={styles.fields}>
            <label>
              <span>
                {locale === "vi"
                  ? "Tìm theo tên / điểm đến"
                  : "Search name / destination"}
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                maxLength={80}
                placeholder={
                  locale === "vi" ? "Ví dụ: Đồng Văn" : "e.g. Dong Van"
                }
              />
            </label>
            <label>
              <span>
                {service === "bus-tickets"
                  ? locale === "vi"
                    ? "Điểm khởi hành"
                    : "Departure location"
                  : locale === "vi"
                    ? "Khu vực / chặng"
                    : "Area / route"}
              </span>
              <select
                aria-label={
                  service === "bus-tickets"
                    ? locale === "vi"
                      ? "Điểm khởi hành"
                      : "Departure location"
                    : locale === "vi"
                      ? "Khu vực / chặng"
                      : "Area / route"
                }
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="">
                  {locale === "vi" ? "Tất cả" : "All locations"}
                </option>
                {locations.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            {service === "bus-tickets" && (
              <label>
                <span>{locale === "vi" ? "Điểm đến" : "Arrival location"}</span>
                <select
                  aria-label={locale === "vi" ? "Điểm đến" : "Arrival location"}
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  <option value="">
                    {locale === "vi" ? "Tất cả điểm đến" : "All destinations"}
                  </option>
                  {[
                    ...new Set(
                      inventory.flatMap((p) => p.schedules.map((s) => s.to)),
                    ),
                  ].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            )}
            <label>
              <span>
                {locale === "vi"
                  ? service === "homestays"
                    ? "Ngày nhận phòng"
                    : service === "motorbike-rentals"
                      ? "Ngày nhận xe"
                      : "Ngày khởi hành"
                  : service === "homestays"
                    ? "Check-in"
                    : service === "motorbike-rentals"
                      ? "Pickup date"
                      : "Departure date"}
              </span>
              <input
                type="date"
                min={today()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
            {needsEnd && (
              <label>
                <span>
                  {locale === "vi"
                    ? service === "homestays"
                      ? "Ngày trả phòng"
                      : "Ngày kết thúc"
                    : service === "homestays"
                      ? "Check-out"
                      : "Return date"}
                </span>
                <input
                  type="date"
                  min={date || today()}
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                />
              </label>
            )}
            <label>
              <span>
                {locale === "vi"
                  ? service === "motorbike-rentals"
                    ? "Số xe"
                    : "Số khách"
                  : service === "motorbike-rentals"
                    ? "Bikes"
                    : "Guests"}
              </span>
              <input
                type="number"
                min={1}
                max={20}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                required
              />
            </label>
            <button type="submit" className={styles.submit}>
              <Search size={16} />
              {locale === "vi" ? "Tìm lựa chọn" : "Find options"}
            </button>
          </div>
          {error && (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          )}
          <p className={styles.note}>
            {locale === "vi"
              ? "Giá, lịch và thông số mẫu. Lựa chọn ngày chỉ dùng để thử kế hoạch, không giữ chỗ hay xác nhận khả dụng."
              : "Sample prices, schedules and specifications. Dates help you try a plan; they do not hold inventory or confirm availability."}
          </p>
        </form>
        <section className={styles.results} aria-labelledby="catalog-title">
          <div className={`${styles.heading} page-in page-in-6`}>
            <div>
              <p className={styles.kicker}>
                {locale === "vi"
                  ? "CHỌN MỘT CÁCH LÊN ĐƯỜNG"
                  : "FIND YOUR WAY TO THE MOUNTAINS"}
              </p>
              <h2 id="catalog-title">{text(definition.title, locale)}</h2>
            </div>
            <label className={styles.sort}>
              <span>{locale === "vi" ? "Sắp xếp" : "Sort by"}</span>
              <select
                aria-label={locale === "vi" ? "Sắp xếp" : "Sort by"}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">
                  {locale === "vi" ? "Gợi ý" : "Featured"}
                </option>
                <option value="price-asc">
                  {locale === "vi" ? "Giá tăng dần" : "Price: low to high"}
                </option>
                <option value="price-desc">
                  {locale === "vi" ? "Giá giảm dần" : "Price: high to low"}
                </option>
                <option value="name">
                  {locale === "vi" ? "Tên A–Z" : "Name A–Z"}
                </option>
              </select>
            </label>
          </div>
          <div
            className={styles.filters}
            aria-label={locale === "vi" ? "Lọc danh mục" : "Category filters"}
          >
            <button
              type="button"
              aria-pressed={!category}
              onClick={() => setCategory("")}
            >
              {locale === "vi" ? "Tất cả" : "All"}
            </button>
            {categories.map((c) => (
              <button
                type="button"
                key={c}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className={styles.resultCount} role="status">
            <span>
              {result.length}{" "}
              {locale === "vi" ? "lựa chọn mẫu" : "sample options"}
              {applied.date
                ? ` · ${applied.date}${applied.end ? ` → ${applied.end}` : ""}`
                : ""}
            </span>
            <button type="button" onClick={reset}>
              {locale === "vi" ? "Xóa bộ lọc" : "Clear filters"}
              <X size={12} />
            </button>
          </div>
          {result.length ? (
            <div className={styles.grid}>
              {result.map((p, index) => (
                <Reveal key={p.id} delay={index * 80}>
                  <CatalogCard
                    product={p}
                    locale={locale}
                    plan={new URLSearchParams({
                      start: applied.date,
                      end: applied.end,
                      quantity: String(applied.guests),
                      mode: planning.mode,
                      pickup: planning.pickup,
                      from: applied.location,
                      to: applied.destination,
                    }).toString()}
                  />
                  {service === "homestays" && planning.view === "rooms" && (
                    <div className={styles.roomPreview}>
                      {p.options
                        .filter(
                          (o) =>
                            planning.budget === "all" ||
                            o.price <= Number(planning.budget),
                        )
                        .map((o) => (
                          <p key={o.id}>
                            <strong>{text(o.title, locale)}</strong>
                            <span>
                              {money(o.price, locale)} /{" "}
                              {locale === "vi" ? "đêm" : "night"}
                            </span>
                          </p>
                        ))}
                    </div>
                  )}
                  {service === "motorbike-rentals" && (
                    <label className={styles.compareCheck}>
                      <input
                        type="checkbox"
                        checked={compare.includes(p.id)}
                        onChange={(e) =>
                          setCompare((v) =>
                            e.target.checked
                              ? [...v, p.id]
                              : v.filter((id) => id !== p.id),
                          )
                        }
                      />
                      {locale === "vi"
                        ? "Thêm vào so sánh"
                        : "Add to comparison"}
                    </label>
                  )}
                </Reveal>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <Search size={32} />
              <h3>
                {locale === "vi"
                  ? "Chưa có lựa chọn mẫu phù hợp"
                  : "No matching sample options"}
              </h3>
              <p>
                {locale === "vi"
                  ? "Thử khu vực khác, ít khách hơn hoặc xóa bộ lọc. Đây không phải thông báo hết chỗ thực tế."
                  : "Try another area, fewer guests or clear the filters. This is not a real sold-out notice."}
              </p>
              <button type="button" className={styles.submit} onClick={reset}>
                {locale === "vi" ? "Xem tất cả" : "Show all options"}
              </button>
            </div>
          )}
          {service === "motorbike-rentals" && compare.length > 0 && (
            <div className={styles.comparison}>
              <h3>
                {locale === "vi"
                  ? "So sánh xe đã chọn"
                  : "Compare selected bikes"}
              </h3>
              <div className={styles.tableWrap}>
                <table>
                  <thead>
                    <tr>
                      <th>{locale === "vi" ? "Xe" : "Bike"}</th>
                      <th>{locale === "vi" ? "Loại" : "Class"}</th>
                      <th>
                        {locale === "vi" ? "Giá mẫu / ngày" : "Sample / day"}
                      </th>
                      <th>
                        {locale === "vi"
                          ? "Thông số minh họa"
                          : "Sample specification"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory
                      .filter((p) => compare.includes(p.id))
                      .map((p) => (
                        <tr key={p.id}>
                          <th>
                            <Link
                              href={pathFor(`/${service}/${p.slug}`, locale)}
                            >
                              {text(p.title, locale)}
                            </Link>
                          </th>
                          <td>{text(p.category, locale)}</td>
                          <td>{money(p.price, locale)}</td>
                          <td>
                            {p.amenities
                              .map((a) => text(a, locale))
                              .join(" · ")}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
              <p>
                {locale === "vi"
                  ? "Điều kiện giấy phép, bảo hiểm, tình trạng xe và đặt cọc cần xác minh trước khi thuê thật."
                  : "Licence, insurance, vehicle condition and deposit requirements must be verified before a real rental."}
              </p>
            </div>
          )}
        </section>
        <ServiceSupport service={service} locale={locale} />
      </div>
    </div>
  );
}
export function CatalogCard({
  product: p,
  locale,
  plan = "",
}: {
  product: TravelProduct;
  locale: Locale;
  plan?: string;
}) {
  return (
    <article className={styles.card} data-product-id={p.id}>
      <Link
        href={
          pathFor(`/${p.service}/${p.slug}`, locale) + (plan ? `?${plan}` : "")
        }
        className={styles.cover}
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={p.image}
          alt=""
          fill
          sizes="(max-width: 767px) 90vw, (max-width: 1100px) 45vw, 400px"
        />
        <span>{text(p.category, locale)}</span>
        <small>
          {p.image.includes("/generated/")
            ? locale === "vi"
              ? "ẢNH MINH HỌA AI"
              : "AI ILLUSTRATION"
            : locale === "vi"
              ? "DỮ LIỆU MẪU"
              : "SAMPLE"}
        </small>
      </Link>
      <div className={styles.cardBody}>
        <p className={styles.location}>
          <MapPin size={12} aria-hidden="true" />
          {p.location}
        </p>
        <h3>
          <Link
            href={
              pathFor(`/${p.service}/${p.slug}`, locale) +
              (plan ? `?${plan}` : "")
            }
          >
            {text(p.title, locale)}
          </Link>
        </h3>
        <p className={styles.summary}>{text(p.summary, locale)}</p>
        <div className={styles.facts}>
          <span>{text(p.duration, locale)}</span>
          <span>
            {p.capacity}{" "}
            {locale === "vi"
              ? "khách · sức chứa mẫu"
              : "guests · sample capacity"}
          </span>
          <span>
            {p.options.length}{" "}
            {locale === "vi"
              ? "lựa chọn phòng / gói"
              : "room / package options"}
          </span>
        </div>
        {p.schedules[0] && (
          <p className={styles.scheduleFact}>
            {p.schedules[0].departure} → {p.schedules[0].arrival} ·{" "}
            {text(p.schedules[0].vehicleClass, locale)}
          </p>
        )}
        <div className={styles.features}>
          {(p.amenities.length ? p.amenities : p.inclusions)
            .slice(0, 2)
            .map((h) => (
              <span key={h.en}>
                <Check size={12} aria-hidden="true" />
                {text(h, locale)}
              </span>
            ))}
        </div>
        <div className={styles.cardBottom}>
          <div>
            <small>{locale === "vi" ? "GIÁ MẪU TỪ" : "SAMPLE FROM"}</small>
            <strong>{money(p.price, locale)}</strong>
            <span>/ {text(p.unit, locale)}</span>
          </div>
          <Link
            href={
              pathFor(`/${p.service}/${p.slug}`, locale) +
              (plan ? `?${plan}` : "")
            }
            aria-label={`${locale === "vi" ? "Xem" : "View"} ${text(p.title, locale)}`}
          >
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </article>
  );
}
