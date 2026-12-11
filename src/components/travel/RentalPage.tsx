"use client";

import { useMemo, useState } from "react";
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
  X,
} from "lucide-react";
import { catalog } from "@/lib/travel/catalog";
import { money, pathFor, text } from "@/lib/travel/i18n";
import type { Locale, TravelProduct } from "@/lib/travel/types";
import { ServiceSupport } from "./ServiceDiscovery";
import { RentalScene } from "./RentalScene";
import styles from "./RentalPage.module.css";

const inventory = catalog.filter(
  (product) => product.service === "motorbike-rentals",
);
const maxSampleBikes = Math.min(
  ...inventory.map((product) => product.capacity),
);
type Plan = {
  start: string;
  end: string;
  quantity: number;
  pickup: "office" | "delivery";
};
const initial: Plan = { start: "", end: "", quantity: 1, pickup: "office" };
function localDate() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function daysIn(plan: Plan) {
  return plan.start && plan.end
    ? Math.max(
        1,
        Math.round(
          (new Date(`${plan.end}T12:00:00`).getTime() -
            new Date(`${plan.start}T12:00:00`).getTime()) /
            86400000,
        ),
      )
    : 1;
}

export function RentalPage({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  const t = (a: string, b: string) => (vi ? a : b);
  const [plan, setPlan] = useState<Plan>(initial);
  const [applied, setApplied] = useState<Plan>(initial);
  const [kind, setKind] = useState("");
  const [sort, setSort] = useState("featured");
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [compare, setCompare] = useState<string[]>([]);
  const update = <K extends keyof Plan>(key: K, value: Plan[K]) =>
    setPlan((current) => ({ ...current, [key]: value }));
  const result = useMemo(
    () =>
      inventory
        .filter((product) => !kind || product.slug === kind)
        .sort((a, b) =>
          sort === "price-asc"
            ? a.price - b.price
            : sort === "price-desc"
              ? b.price - a.price
              : 0,
        ),
    [kind, sort],
  );
  const displayDate = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString(vi ? "vi-VN" : "en-GB");
  const selected = inventory.filter((product) => compare.includes(product.id));
  return (
    <div className={styles.page}>
      <RentalScene locale={locale} />
      <div className={styles.wrap}>
        <form
          id="service-search"
          className={`${styles.search} page-in page-in-5`}
          onSubmit={(event) => {
            event.preventDefault();
            if (!plan.start || !plan.end) {
              setError(
                t(
                  "Chọn ngày nhận và ngày trả xe.",
                  "Choose pickup and return dates.",
                ),
              );
              return;
            }
            if (plan.start < localDate()) {
              setError(
                t(
                  "Ngày nhận xe cần từ hôm nay trở đi.",
                  "Pickup must be today or a future date.",
                ),
              );
              return;
            }
            if (plan.end <= plan.start) {
              setError(
                t(
                  "Ngày trả cần sau ngày nhận ít nhất một ngày.",
                  "Return must be at least one day after pickup.",
                ),
              );
              return;
            }
            setError("");
            setApplied({ ...plan });
            setSearched(true);
          }}
        >
          <div className={styles.searchTop}>
            <div
              className={styles.pills}
              role="group"
              aria-label={t("Loại xe", "Bike type")}
            >
              {[
                ["", t("Tất cả", "All bikes")],
                ["honda-wave", t("Xe số", "Semi-automatic")],
                ["honda-xr", t("Xe côn tay", "Manual")],
                ["trail", t("Xe địa hình", "Trail")],
              ].map(([value, label]) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={kind === value}
                  onClick={() => setKind(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div
              className={styles.pickup}
              role="group"
              aria-label={t("Cách nhận xe", "Pickup mode")}
            >
              <button
                type="button"
                aria-pressed={plan.pickup === "office"}
                onClick={() => update("pickup", "office")}
              >
                {t("Nhận tại điểm hẹn", "Meeting point")}
              </button>
              <button
                type="button"
                aria-pressed={plan.pickup === "delivery"}
                onClick={() => update("pickup", "delivery")}
              >
                {t("Dự kiến giao xe", "Plan delivery")}
              </button>
            </div>
          </div>
          <div className={styles.searchFields}>
            <label>
              {t("Ngày nhận xe", "Pickup date")}
              <input
                aria-label={t("Ngày nhận xe", "Pickup date")}
                type="date"
                min={localDate()}
                value={plan.start}
                onChange={(event) => update("start", event.target.value)}
              />
            </label>
            <label>
              {t("Ngày trả xe", "Return date")}
              <input
                aria-label={t("Ngày trả xe", "Return date")}
                type="date"
                min={plan.start || localDate()}
                value={plan.end}
                onChange={(event) => update("end", event.target.value)}
              />
            </label>
            <div className={styles.countField}>
              <span>{t("Số xe", "Bikes")}</span>
              <div>
                <button
                  type="button"
                  disabled={plan.quantity <= 1}
                  aria-label={t("Giảm số xe", "Fewer bikes")}
                  onClick={() => update("quantity", plan.quantity - 1)}
                >
                  <Minus size={14} />
                </button>
                <output aria-label={t("Số xe đã chọn", "Bike count")}>
                  {plan.quantity}
                </output>
                <button
                  type="button"
                  disabled={plan.quantity >= maxSampleBikes}
                  aria-label={t("Tăng số xe", "More bikes")}
                  onClick={() => update("quantity", plan.quantity + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
            <button className={styles.submit} type="submit">
              <Search size={17} />
              {t("Tìm xe mẫu", "Find sample bikes")}
            </button>
          </div>
          {plan.pickup === "delivery" && (
            <p className={styles.deliveryNote}>
              {t(
                "Điểm giao sẽ được chọn trong cấu hình demo ở trang chi tiết. Chưa xác nhận khu vực, phụ phí hay khả năng giao xe thật.",
                "Choose a demo delivery location on the detail page. Actual coverage, fees and delivery are not confirmed.",
              )}
            </p>
          )}
          {error && (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          )}
        </form>
        <div className={`${styles.heading} page-in page-in-6`}>
          <div>
            <h2>
              {searched
                ? `${t("Kế hoạch thuê", "Rental plan")} ${displayDate(applied.start)} → ${displayDate(applied.end)}`
                : t("Chọn xe cho hành trình của bạn", "Choose your ride")}
            </h2>
            <p aria-live="polite">
              {result.length} {t("loại xe mẫu", "sample bike types")} ·{" "}
              {t(
                "Điểm nhận dự kiến: trung tâm Hà Giang",
                "Planned pickup: Ha Giang centre",
              )}
            </p>
          </div>
          <label>
            {t("Sắp xếp", "Sort")}
            <select
              aria-label={t("Sắp xếp xe", "Sort bikes")}
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="featured">{t("Nổi bật", "Recommended")}</option>
              <option value="price-asc">{t("Giá thấp", "Lowest price")}</option>
              <option value="price-desc">
                {t("Giá cao", "Highest price")}
              </option>
            </select>
          </label>
        </div>
        <p className={styles.notice}>
          {t(
            "Ảnh, cấu hình và giá dùng để minh họa. Chọn ngày không tra xe trống thực tế; không gửi yêu cầu cho nhà xe hay thu thập giấy tờ. Điều kiện giấy phép và bảo hiểm cần xác minh trước khi thuê thật.",
            "Images, configurations and prices are illustrative. Dates do not query real availability; no operator is contacted or identity documents collected. Licence and insurance terms require verification before real rental.",
          )}
        </p>
        <div className={styles.cards}>
          {result.map((product) => (
            <RentalCard
              key={product.id}
              product={product}
              locale={locale}
              plan={applied}
              compared={compare.includes(product.id)}
              onCompare={() =>
                setCompare((current) =>
                  current.includes(product.id)
                    ? current.filter((id) => id !== product.id)
                    : [...current, product.id],
                )
              }
            />
          ))}
        </div>
        {!result.length && (
          <div className={styles.empty}>
            <Search size={30} />
            <h3>
              {t(
                "Chưa có xe mẫu thuộc nhóm này",
                "No sample bike in this category",
              )}
            </h3>
            <p>
              {t(
                "Đổi loại xe để xem danh mục minh họa. Đây không phải tình trạng hết xe thật.",
                "Choose another type to explore the sample catalog. This is not a live sold-out status.",
              )}
            </p>
            <button type="button" onClick={() => setKind("")}>
              {t("Xem tất cả xe", "Show all bikes")}
            </button>
          </div>
        )}
        {selected.length > 0 && (
          <section
            className={styles.comparison}
            aria-labelledby="rental-compare-title"
          >
            <div>
              <h2 id="rental-compare-title">
                {t("So sánh xe đã chọn", "Compare selected bikes")}
              </h2>
              <button type="button" onClick={() => setCompare([])}>
                <X size={14} />
                {t("Xóa so sánh", "Clear comparison")}
              </button>
            </div>
            <div className={styles.tableScroll}>
              <table>
                <thead>
                  <tr>
                    <th>{t("Xe", "Bike")}</th>
                    <th>{t("Loại", "Type")}</th>
                    <th>{t("Giá mẫu / ngày", "Sample daily rate")}</th>
                    <th>{t("Trang bị minh họa", "Sample equipment")}</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.map((product) => (
                    <tr key={product.id}>
                      <th>
                        <Link
                          href={pathFor(
                            `/motorbike-rentals/${product.slug}`,
                            locale,
                          )}
                        >
                          {text(product.title, locale)}
                        </Link>
                      </th>
                      <td>{text(product.category, locale)}</td>
                      <td>{money(product.price, locale)}</td>
                      <td>
                        {product.amenities
                          .map((item) => text(item, locale))
                          .join(" · ")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        <ServiceSupport service="motorbike-rentals" locale={locale} />
      </div>
    </div>
  );
}

function RentalCard({
  product,
  locale,
  plan,
  compared,
  onCompare,
}: {
  product: TravelProduct;
  locale: Locale;
  plan: Plan;
  compared: boolean;
  onCompare: () => void;
}) {
  const [image, setImage] = useState(0);
  const vi = locale === "vi";
  const url =
    pathFor(`/motorbike-rentals/${product.slug}`, locale) +
    (plan.start
      ? `?start=${plan.start}&end=${plan.end}&quantity=${plan.quantity}&pickup=${plan.pickup === "delivery" ? "demo-hotel" : "office"}`
      : "");
  const days = daysIn(plan);
  return (
    <article className={styles.card} data-product-id={product.id}>
      <div className={styles.cover}>
        <Image
          src={product.gallery[image]}
          alt={
            vi
              ? "Ảnh minh họa xe, chưa xác nhận xe thực tế"
              : "Illustrative bike image, not a verified vehicle"
          }
          fill
          sizes="(max-width: 650px) 90vw, (max-width: 1100px) 45vw, 370px"
        />
        <span>{text(product.category, locale)}</span>
        <small>
          {product.gallery[image].includes("/generated/")
            ? vi
              ? "ẢNH MINH HỌA AI"
              : "AI ILLUSTRATION"
            : vi
              ? "HÌNH MINH HỌA"
              : "ILLUSTRATION"}
        </small>
        <div className={styles.gallery}>
          <button
            type="button"
            aria-label={vi ? "Ảnh xe trước" : "Previous bike image"}
            onClick={() =>
              setImage(
                (image + product.gallery.length - 1) % product.gallery.length,
              )
            }
          >
            <ChevronLeft size={15} />
          </button>
          <output>
            {image + 1}/{product.gallery.length}
          </output>
          <button
            type="button"
            aria-label={vi ? "Ảnh xe tiếp" : "Next bike image"}
            onClick={() => setImage((image + 1) % product.gallery.length)}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
      <div className={styles.cardBody}>
        <h3>
          <Link href={url}>{text(product.title, locale)}</Link>
        </h3>
        <p className={styles.location}>
          <MapPin size={12} />
          {product.location}
        </p>
        <div className={styles.rate}>
          <span>{vi ? "Giá mẫu / ngày" : "Sample / day"}</span>
          <strong>{money(product.price, locale)}</strong>
        </div>
        <div className={styles.equipment}>
          {product.amenities.slice(0, 2).map((item) => (
            <span key={item.en}>
              <Check size={13} />
              {text(item, locale)}
            </span>
          ))}
        </div>
        <div className={styles.total}>
          <span>
            {days} {vi ? "ngày" : "days"} × {plan.quantity}{" "}
            {vi ? "xe" : "bikes"}
          </span>
          <strong>{money(product.price * days * plan.quantity, locale)}</strong>
        </div>
        <p className={styles.pickupNote}>
          {plan.pickup === "delivery"
            ? vi
              ? "Kế hoạch giao xe · phụ phí và phạm vi chưa xác minh"
              : "Planned delivery · fees and coverage unverified"
            : vi
              ? "Nhận tại điểm hẹn mẫu · Hà Giang"
              : "Sample meeting-point pickup · Ha Giang"}
        </p>
        <Link className={styles.cardAction} href={url}>
          {vi ? "Xem xe & cấu hình demo" : "Explore bike & demo options"}
          <ArrowRight size={16} />
        </Link>
        <label className={styles.compareCheck}>
          <input type="checkbox" checked={compared} onChange={onCompare} />
          {vi ? "Thêm vào so sánh" : "Add to comparison"}
        </label>
      </div>
    </article>
  );
}
