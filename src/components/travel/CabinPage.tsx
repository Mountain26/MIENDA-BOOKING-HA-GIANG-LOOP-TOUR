"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "@/components/SiteImage";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  Bus,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Minus,
  Plus,
  Search,
} from "lucide-react";
import { catalog } from "@/lib/travel/catalog";
import { money, pathFor, text } from "@/lib/travel/i18n";
import type { Locale, TravelProduct } from "@/lib/travel/types";
import { ServiceMistScene } from "./ServiceMistScene";
import { ServiceSupport } from "./ServiceDiscovery";
import styles from "./CabinPage.module.css";

const inventory = catalog.filter(
  (product) => product.service === "bus-tickets",
);
type Plan = {
  from: string;
  to: string;
  start: string;
  end: string;
  guests: number;
  mode: "one-way" | "round-trip";
};
const initial: Plan = {
  from: "",
  to: "",
  start: "",
  end: "",
  guests: 2,
  mode: "round-trip",
};
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function CabinScene({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.dataset.active = String(entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const vi = locale === "vi";
  return (
    <section
      className={styles.scene}
      ref={ref}
      data-active="true"
      aria-labelledby="cabin-title"
    >
      <div className={styles.art}>
        <ServiceMistScene service="bus-tickets" />
      </div>
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.sceneFade} aria-hidden="true" />
      <div className={styles.sceneContent}>
        <nav className="page-in page-in-1" aria-label={vi ? "Đường dẫn" : "Breadcrumb"}>
          <Link href={pathFor("/", locale)}>{vi ? "Trang chủ" : "Home"}</Link>
          <span>/</span>
          <span>{vi ? "Xe cabin" : "Cabin buses"}</span>
        </nav>
        <p className="page-in page-in-2">
          {vi
            ? "XE CABIN HÀ GIANG · MỘT ĐÊM TRÊN ĐƯỜNG"
            : "HA GIANG CABIN BUSES · AN OVERNIGHT JOURNEY"}
        </p>
        <h1 id="cabin-title" className="page-in page-in-3">
          {vi ? "Ngủ một giấc trên xe," : "Fall asleep on the road,"}
          <br />
          <em>
            {vi ? "thức dậy giữa miền xanh." : "wake up in the highlands."}
          </em>
        </h1>
        <div className="page-in page-in-4">
          {vi
            ? "Chọn chặng, ngày đi và cách nghỉ trên xe. Một hành trình nhẹ nhàng, dành nhiều thời gian hơn cho những cung đèo."
            : "Choose your route, dates and a way to rest. An easier journey, with more time for the mountain passes."}
        </div>
      </div>
    </section>
  );
}

export function CabinPage({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  const t = (a: string, b: string) => (vi ? a : b);
  const [plan, setPlan] = useState<Plan>(initial);
  const [applied, setApplied] = useState<Plan>(initial);
  const [sort, setSort] = useState("departure");
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const update = <K extends keyof Plan>(key: K, value: Plan[K]) =>
    setPlan((current) => ({ ...current, [key]: value }));
  const result = useMemo(
    () =>
      inventory
        .filter(
          (product) =>
            product.capacity >= applied.guests &&
            product.schedules.some(
              (s) =>
                (!applied.from || s.from === applied.from) &&
                (!applied.to || s.to === applied.to),
            ),
        )
        .sort((a, b) =>
          sort === "price"
            ? a.price - b.price
            : (a.schedules[0]?.departure ?? "").localeCompare(
                b.schedules[0]?.departure ?? "",
              ),
        ),
    [applied, sort],
  );
  const prettyDate = (value: string) =>
    new Date(`${value}T12:00:00`).toLocaleDateString(vi ? "vi-VN" : "en-GB");
  const reset = () => {
    setPlan(initial);
    setApplied(initial);
    setError("");
    setSearched(false);
    setSort("departure");
  };
  return (
    <div className={styles.page}>
      <CabinScene locale={locale} />
      <div className={styles.wrap}>
        <form
          className={`${styles.search} page-in page-in-5`}
          id="service-search"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!plan.start || plan.start < today()) {
              setError(
                t(
                  "Chọn ngày đi từ hôm nay trở đi.",
                  "Choose today or a future departure date.",
                ),
              );
              return;
            }
            if (
              plan.mode === "round-trip" &&
              (!plan.end || plan.end < plan.start)
            ) {
              setError(
                t(
                  "Chọn ngày về cùng hoặc sau ngày đi.",
                  "Choose a return date on or after departure.",
                ),
              );
              return;
            }
            if (plan.from && plan.to && plan.from === plan.to) {
              setError(
                t(
                  "Điểm đi và điểm đến cần khác nhau.",
                  "Departure and destination must be different.",
                ),
              );
              return;
            }
            setError("");
            setApplied({
              ...plan,
              end: plan.mode === "round-trip" ? plan.end : "",
            });
            setSearched(true);
          }}
        >
          <div
            className={styles.modes}
            role="group"
            aria-label={t("Loại hành trình", "Trip type")}
          >
            <button
              type="button"
              aria-pressed={plan.mode === "round-trip"}
              onClick={() => update("mode", "round-trip")}
            >
              {t("Khứ hồi", "Round trip")}
            </button>
            <button
              type="button"
              aria-pressed={plan.mode === "one-way"}
              onClick={() => update("mode", "one-way")}
            >
              {t("Một chiều", "One way")}
            </button>
          </div>
          <div className={styles.searchFields}>
            <label>
              {t("Điểm đi", "From")}
              <select
                aria-label={t("Điểm đi", "From")}
                value={plan.from}
                onChange={(event) => update("from", event.target.value)}
              >
                <option value="">
                  {t("Tất cả điểm đi", "All departures")}
                </option>
                {["Hà Nội", "Nội Bài", "Hà Giang"].map((place) => (
                  <option key={place}>{place}</option>
                ))}
              </select>
            </label>
            <button
              className={styles.swap}
              type="button"
              aria-label={t("Đổi chiều hành trình", "Swap direction")}
              onClick={() =>
                setPlan((current) => ({
                  ...current,
                  from: current.to,
                  to: current.from,
                }))
              }
            >
              <ArrowLeftRight size={18} />
            </button>
            <label>
              {t("Điểm đến", "To")}
              <select
                aria-label={t("Điểm đến", "To")}
                value={plan.to}
                onChange={(event) => update("to", event.target.value)}
              >
                <option value="">
                  {t("Tất cả điểm đến", "All destinations")}
                </option>
                {["Hà Giang", "Hà Nội", "Nội Bài"].map((place) => (
                  <option key={place}>{place}</option>
                ))}
              </select>
            </label>
            <label>
              {t("Ngày đi", "Departure date")}
              <input
                aria-label={t("Ngày đi", "Departure date")}
                type="date"
                min={today()}
                value={plan.start}
                onChange={(event) => update("start", event.target.value)}
              />
            </label>
            {plan.mode === "round-trip" && (
              <label>
                {t("Ngày về", "Return date")}
                <input
                  aria-label={t("Ngày về", "Return date")}
                  type="date"
                  min={plan.start || today()}
                  value={plan.end}
                  onChange={(event) => update("end", event.target.value)}
                />
              </label>
            )}
            <div className={styles.guestField}>
              <span>{t("Số khách", "Travellers")}</span>
              <div className={styles.counter}>
                <button
                  type="button"
                  aria-label={t("Giảm số khách", "Fewer travellers")}
                  disabled={plan.guests <= 1}
                  onClick={() => update("guests", plan.guests - 1)}
                >
                  <Minus size={14} />
                </button>
                <output aria-label={t("Số khách dự kiến", "Traveller count")}>
                  {plan.guests}
                </output>
                <button
                  type="button"
                  aria-label={t("Tăng số khách", "More travellers")}
                  disabled={plan.guests >= 12}
                  onClick={() => update("guests", plan.guests + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
            <button className={styles.submit} type="submit">
              <Search size={18} />
              {t("Tìm vé mẫu", "Find sample tickets")}
            </button>
          </div>
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
        </form>
        <p className={styles.notice}>
          {t(
            "Kế hoạch minh họa · Không tra lịch/chỗ trống thật, không giữ ghế. Giá dưới đây là vé một chiều mẫu; chiều về cần chọn và xác nhận riêng. Không đại diện lịch vận hành của Thuận Thực.",
            "Illustrative plan · No live schedules, availability or seat holds. Prices below are sample one-way fares; a return journey needs a separate choice and approval. These are not Thuận Thực operating schedules.",
          )}
        </p>
        <div className={`${styles.resultHeading} page-in page-in-6`}>
          <div>
            <h2 aria-live="polite">
              {searched
                ? `${t("Chuyến đi", "Departing")} ${prettyDate(applied.start)}${applied.end ? ` · ${t("về", "return")} ${prettyDate(applied.end)}` : ""}`
                : t(
                    "Chọn một chuyến đi nhẹ nhàng",
                    "Find your way to the highlands",
                  )}
            </h2>
            <p>
              {result.length} {t("lựa chọn mẫu", "sample options")}
              {searched
                ? ` · ${applied.guests} ${t("khách", "travellers")}`
                : ` · ${t("Lịch và giá chỉ để trải nghiệm giao diện", "Illustrative schedules and fares")}`}
            </p>
          </div>
          <div
            className={styles.sort}
            role="group"
            aria-label={t("Sắp xếp chuyến xe", "Sort departures")}
          >
            <button
              type="button"
              aria-pressed={sort === "departure"}
              onClick={() => setSort("departure")}
            >
              {t("Giờ đi sớm", "Earliest departure")}
            </button>
            <button
              type="button"
              aria-pressed={sort === "price"}
              onClick={() => setSort("price")}
            >
              {t("Giá thấp", "Lowest price")}
            </button>
          </div>
        </div>
        <div className={styles.cards}>
          {result.map((product) => (
            <CabinCard
              key={product.id}
              product={product}
              locale={locale}
              plan={applied}
            />
          ))}
        </div>
        {!result.length && (
          <div className={styles.empty}>
            <Search size={30} />
            <h3>
              {t(
                "Chưa có lịch mẫu khớp lựa chọn",
                "No sample schedule matches",
              )}
            </h3>
            <p>
              {t(
                "Đổi điểm đi, điểm đến hoặc giảm số khách. Đây không phải thông báo hết vé thực tế.",
                "Try another route or fewer travellers. This is not a live sold-out notice.",
              )}
            </p>
            <button type="button" onClick={reset}>
              {t("Xem tất cả chuyến mẫu", "Show all sample journeys")}
            </button>
          </div>
        )}
        <section
          className={styles.comparison}
          aria-labelledby="cabin-comparison"
        >
          <div className={styles.sectionTitle}>
            <Bus size={24} />
            <h2 id="cabin-comparison">
              {t("So sánh lịch xe minh họa", "Compare illustrative schedules")}
            </h2>
          </div>
          <p>
            {t(
              "Tham khảo cấu hình mẫu trước khi xem chi tiết. Nhà cung cấp, giờ chạy và giá thật cần được xác minh riêng.",
              "Explore the sample configuration before opening a detail page. Real operators, schedules and fares still need verification.",
            )}
          </p>
          <div className={styles.tableScroll}>
            <table>
              <thead>
                <tr>
                  <th>{t("Lựa chọn", "Option")}</th>
                  <th>{t("Chặng mẫu", "Sample route")}</th>
                  <th>{t("Giờ đi", "Departure")}</th>
                  <th>{t("Giờ đến", "Arrival")}</th>
                  <th>{t("Giá mẫu / chiều", "Sample / way")}</th>
                </tr>
              </thead>
              <tbody>
                {inventory.flatMap((product) =>
                  product.schedules.map((schedule) => (
                    <tr key={schedule.id}>
                      <th>
                        <Link
                          href={pathFor(`/bus-tickets/${product.slug}`, locale)}
                        >
                          {text(product.category, locale)}
                        </Link>
                      </th>
                      <td>
                        {schedule.from} → {schedule.to}
                      </td>
                      <td>{schedule.departure}</td>
                      <td>{schedule.arrival}</td>
                      <td>{money(product.price, locale)}</td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </section>
        <ServiceSupport service="bus-tickets" locale={locale} />
      </div>
    </div>
  );
}

function CabinCard({
  product,
  locale,
  plan,
}: {
  product: TravelProduct;
  locale: Locale;
  plan: Plan;
}) {
  const vi = locale === "vi";
  const [photo, setPhoto] = useState(0);
  const schedules = product.schedules.filter(
    (schedule) =>
      (!plan.from || schedule.from === plan.from) &&
      (!plan.to || schedule.to === plan.to),
  );
  const [selected, setSelected] = useState("");
  const schedule =
    schedules.find((item) => item.id === selected) ?? schedules[0];
  const query = new URLSearchParams();
  if (plan.start) {
    query.set("start", plan.start);
    query.set("quantity", String(plan.guests));
    query.set("mode", plan.mode);
    if (plan.end) query.set("end", plan.end);
  }
  query.set("from", schedule.from);
  query.set("to", schedule.to);
  const url = `${pathFor(`/bus-tickets/${product.slug}`, locale)}?${query}`;
  return (
    <article
      className={styles.card}
      data-cabin-product={product.id}
      data-product-id={product.id}
    >
      <div className={styles.cover}>
        <Image
          src={product.gallery[photo]}
          alt={
            vi
              ? "Ảnh minh họa phương tiện, không phải xe khai thác thực tế"
              : "Illustrative transport image, not an actual operating vehicle"
          }
          fill
          sizes="(max-width: 650px) 90vw, (max-width: 1100px) 45vw, 390px"
        />
        <span>
          {vi
            ? "ẢNH MINH HỌA AI · DỮ LIỆU MẪU"
            : "AI ILLUSTRATION · SAMPLE DATA"}
        </span>
        <div className={styles.gallery}>
          <button
            type="button"
            aria-label={vi ? "Ảnh xe trước" : "Previous vehicle image"}
            onClick={() =>
              setPhoto(
                (photo + product.gallery.length - 1) % product.gallery.length,
              )
            }
          >
            <ChevronLeft size={16} />
          </button>
          <small>
            {photo + 1}/{product.gallery.length}
          </small>
          <button
            type="button"
            aria-label={vi ? "Ảnh xe tiếp" : "Next vehicle image"}
            onClick={() => setPhoto((photo + 1) % product.gallery.length)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className={styles.cardBody}>
        <p className={styles.category}>
          {text(product.category, locale)}
          <span>{vi ? "Đối tác mẫu" : "Sample partner"}</span>
        </p>
        <h3>
          <Link href={url}>{text(product.title, locale)}</Link>
        </h3>
        <div className={styles.schedule}>
          <div>
            <strong>{schedule.departure}</strong>
            <span>{schedule.from}</span>
          </div>
          <div>
            <Clock3 size={15} />
            <span>{text(product.duration, locale)}</span>
            <i />
          </div>
          <div>
            <strong>{schedule.arrival}</strong>
            <span>{schedule.to}</span>
          </div>
        </div>
        {schedules.length > 1 && (
          <label className={styles.departureChoice}>
            {vi ? "Điểm đón / chuyến mẫu" : "Pickup / sample departure"}
            <select
              aria-label={vi ? "Chọn chuyến mẫu" : "Choose sample departure"}
              value={schedule.id}
              onChange={(event) => setSelected(event.target.value)}
            >
              {schedules.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.from} · {item.departure}
                </option>
              ))}
            </select>
          </label>
        )}
        <div className={styles.features}>
          {product.amenities.map((item) => (
            <span key={item.en}>
              <Check size={13} />
              {text(item, locale)}
            </span>
          ))}
        </div>
        <details>
          <summary>
            {vi ? "Điểm đón, hành lý & lưu ý" : "Pickup, luggage & notes"}
          </summary>
          <p>{text(product.summary, locale)}</p>
          <p>
            {vi
              ? "Điểm đón, hành lý, loại cabin và chiều về đều cần kiểm tra với đơn vị vận chuyển trước khi xác nhận thật."
              : "Pickup, luggage, cabin class and the return journey must be verified with the operator before a real confirmation."}
          </p>
        </details>
        <div className={styles.price}>
          <small>
            {vi ? "GIÁ MẪU / KHÁCH / CHIỀU" : "SAMPLE / GUEST / WAY"}
          </small>
          <strong>{money(product.price, locale)}</strong>
          <span>
            {plan.guests}{" "}
            {vi
              ? "khách · cộng một chiều mẫu"
              : "guests · sample one-way total"}
            : {money(product.price * plan.guests, locale)}
          </span>
          <Link href={url}>
            {vi ? "Xem & chọn vé mẫu" : "Explore sample ticket"}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}
