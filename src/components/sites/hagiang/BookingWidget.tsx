"use client";

import { useId, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  MapPin,
  Minus,
  Plus,
  Search,
  ShieldCheck,
} from "lucide-react";
import { categories, type Category } from "./data";
import { addDays, localDate, ServiceIcon } from "./primitives";
import styles from "./BookingWidget.module.css";
import { homeCategories, useHomeCopy } from "./homepage-copy";

export type SearchQuery = {
  category: Category;
  start: string;
  end: string;
  guests: number;
  from: string;
};
export const pickupOptions: Record<Category, string[]> = {
  tour: ["Hà Giang"],
  "xe-cabin": ["Hà Nội", "Hà Giang"],
  homestay: ["Tất cả khu vực", "Đồng Văn", "Du Già"],
  "thue-xe-may": ["Trung tâm Hà Giang"],
  "dua-don": ["Nội Bài → Hà Giang", "Hà Giang → Đồng Văn"],
  combo: ["Hà Nội"],
};

export function BookingWidget({
  category,
  onCategory,
  onSearch,
}: {
  category: Category;
  onCategory: (category: Category) => void;
  onSearch: (query: SearchQuery) => void;
}) {
  const { locale, t } = useHomeCopy();
  const localizedCategories = homeCategories(locale);
  const id = useId();
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [guests, setGuests] = useState(2);
  const [error, setError] = useState("");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const needsEnd = ["homestay", "thue-xe-may", "combo"].includes(category);
  const config = localizedCategories.find((item) => item.slug === category)!;
  const countLabel =
    category === "thue-xe-may"
      ? t("Số xe", "Motorbikes")
      : t("Số khách", "Guests");
  return (
    <section
      className={`booking-widget ${styles.widget}`}
      id="booking"
      aria-labelledby="booking-title"
    >
      <div className="widget-intro">
        <div>
          <span className="booking-kicker">
            {t(
              "HÀ GIANG · ĐI THEO NHỊP CỦA BẠN",
              "HA GIANG · GO AT YOUR OWN PACE",
            )}
          </span>
          <h2 id="booking-title">
            {t(
              "Chuyến đi của bạn bắt đầu từ đây.",
              "Your journey starts here.",
            )}
          </h2>
        </div>
        <span>
          <Check size={13} />{" "}
          {t("Giá minh họa, dễ so sánh", "Sample prices, easy to compare")}
        </span>
      </div>
      <div
        className="booking-tabs"
        role="tablist"
        aria-label={t("Chọn loại dịch vụ", "Choose a service")}
      >
        {localizedCategories.map((item, index) => (
          <button
            key={item.slug}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-${item.slug}`}
            aria-selected={category === item.slug}
            aria-controls={`${id}-panel`}
            tabIndex={category === item.slug ? 0 : -1}
            onClick={() => {
              onCategory(item.slug);
              setError("");
            }}
            onKeyDown={(event) => {
              if (
                !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
              )
                return;
              event.preventDefault();
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? categories.length - 1
                    : (index +
                        (event.key === "ArrowRight" ? 1 : -1) +
                        categories.length) %
                      categories.length;
              onCategory(categories[next].slug);
              tabs.current[next]?.focus();
            }}
          >
            <ServiceIcon category={item.slug} />
            {item.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-${category}`}
      >
        <form
          className={`booking-fields ${needsEnd ? "has-end" : ""}`}
          onSubmit={(event) => {
            event.preventDefault();
            if (start < localDate()) {
              setError(
                t(
                  "Hãy chọn ngày bắt đầu từ hôm nay trở đi.",
                  "Choose today or a future start date.",
                ),
              );
              return;
            }
            if (needsEnd && end <= start) {
              setError(
                t(
                  "Ngày kết thúc cần sau ngày bắt đầu ít nhất một ngày.",
                  "The end date must be at least one day after the start date.",
                ),
              );
              return;
            }
            setError("");
            onSearch({
              category,
              start,
              end: needsEnd ? end : "",
              guests,
              from: String(new FormData(event.currentTarget).get("from")),
            });
          }}
        >
          <label className="booking-field">
            <span>
              <MapPin size={15} />
              {category === "homestay"
                ? t("Nơi muốn ở", "Stay location")
                : category === "dua-don"
                  ? t("Chặng di chuyển", "Route")
                  : t("Điểm xuất phát", "Departure location")}
            </span>
            <select
              key={category}
              name="from"
              aria-label={
                category === "homestay"
                  ? t("Nơi muốn ở", "Stay location")
                  : t("Điểm xuất phát", "Departure location")
              }
            >
              {pickupOptions[category].map((option) => (
                <option key={option} value={option}>
                  {option === "Tất cả khu vực"
                    ? t(option, "All areas")
                    : option === "Trung tâm Hà Giang"
                      ? t(option, "Ha Giang centre")
                      : option}
                </option>
              ))}
            </select>
          </label>
          <label className="booking-field">
            <span>
              <CalendarDays size={15} />
              {category === "homestay"
                ? t("Ngày nhận phòng", "Check-in date")
                : t("Ngày bắt đầu", "Start date")}
            </span>
            <input
              type="date"
              aria-label={t("Ngày bắt đầu", "Start date")}
              value={start}
              required
              min={localDate()}
              onChange={(event) => {
                setStart(event.target.value);
                if (end && end <= event.target.value) setEnd("");
              }}
            />
          </label>
          {needsEnd && (
            <label className="booking-field">
              <span>
                <CalendarDays size={15} />
                {category === "homestay"
                  ? t("Ngày trả phòng", "Check-out date")
                  : t("Ngày kết thúc", "End date")}
              </span>
              <input
                type="date"
                aria-label={t("Ngày kết thúc", "End date")}
                value={end}
                required
                min={start ? addDays(start, 1) : localDate(1)}
                onChange={(event) => setEnd(event.target.value)}
              />
            </label>
          )}
          <div className="booking-field count-field">
            <span id={`${id}-count`}>{countLabel}</span>
            <div
              className="stepper"
              role="group"
              aria-labelledby={`${id}-count`}
            >
              <button
                type="button"
                aria-label={`${t("Giảm", "Decrease")} ${countLabel.toLowerCase()}`}
                disabled={guests <= 1}
                onClick={() => setGuests(Math.max(1, guests - 1))}
              >
                <Minus size={15} />
              </button>
              <output aria-live="polite">
                {guests}{" "}
                <small>
                  {category === "thue-xe-may"
                    ? t("xe", "bikes")
                    : t("người", "guests")}
                </small>
              </output>
              <button
                type="button"
                aria-label={`${t("Tăng", "Increase")} ${countLabel.toLowerCase()}`}
                disabled={guests >= 6}
                onClick={() => setGuests(Math.min(6, guests + 1))}
              >
                <Plus size={15} />
              </button>
            </div>
          </div>
          <button type="submit" className="button button-clay search-button">
            <Search size={18} />
            <span>
              {t("Tìm", "Search")} {config.short.toLowerCase()}
            </span>
            <ArrowRight size={16} />
          </button>
        </form>
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
      </div>
      <p className="widget-note">
        <ShieldCheck size={14} />{" "}
        {t(
          "Bản trải nghiệm: tìm kiếm & đặt chỗ đều là mô phỏng. Không thanh toán.",
          "Demo only: sample availability and local requests. No payments or real reservations.",
        )}
      </p>
    </section>
  );
}
