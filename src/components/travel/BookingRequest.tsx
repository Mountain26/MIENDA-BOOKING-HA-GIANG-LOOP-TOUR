"use client";
import Link from "next/link";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { catalog } from "@/lib/travel/catalog";
import { money, pathFor, text } from "@/lib/travel/i18n";
import type { Locale, TravelProduct } from "@/lib/travel/types";
import { browserRepository } from "@/lib/demo/use-demo";
import {
  DemoError,
  itemTotal,
  normalizeInput,
  pickupPresets,
  requiresEnd,
  today,
  type DemoBooking,
  type DemoItem,
} from "@/lib/demo/repository";
import { choose, issueLabel, pickupLabel } from "@/lib/demo/copy";
import styles from "./Booking.module.css";

function schedulePoint(
  location: string | undefined,
  fallback: DemoItem["pickupId"],
): DemoItem["pickupId"] {
  const points: Record<string, DemoItem["pickupId"]> = {
    "Hà Nội": "hanoi-demo-stop",
    "Nội Bài": "noi-bai-demo-stop",
    "Hà Giang": "ha-giang-center",
    "Đồng Văn": "dong-van-center",
    "Du Già": "du-gia-center",
  };
  return location ? (points[location] ?? fallback) : fallback;
}

export function BookingRequest({
  product,
  locale,
}: {
  product: TravelProduct;
  locale: Locale;
}) {
  const t = (vi: string, en: string) => choose(locale, vi, en);
  const id = useId();
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [option, setOption] = useState(product.options[0]?.id ?? "");
  const [route, setRoute] = useState(product.schedules[0]?.id ?? "");
  const [tripType, setTripType] = useState<DemoItem["tripType"]>("one-way");
  const [pickup, setPickup] = useState<DemoItem["pickupId"]>(
    schedulePoint(product.schedules[0]?.from, "ha-giang-center"),
  );
  const [dropoff, setDropoff] = useState<DemoItem["dropoffId"]>(
    schedulePoint(product.schedules[0]?.to, "dong-van-center"),
  );
  const [pickupMode, setPickupMode] =
    useState<DemoItem["pickupMode"]>("office");
  const [traveler, setTraveler] = useState<"solo" | "couple" | "group">("solo");
  const [extras, setExtras] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState<DemoBooking | null>(null);
  const result = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const valid = (value: string | null) =>
      !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= today();
    queueMicrotask(() => {
      const startValue = params.get("start"),
        endValue = params.get("end");
      if (valid(startValue)) setStart(startValue!);
      if (valid(endValue) && endValue! > (startValue || today()))
        setEnd(endValue!);
      const requestedOption = product.options.find(
        (item) => item.id === params.get("option"),
      );
      if (requestedOption) setOption(requestedOption.id);
      const count = Number(params.get("quantity"));
      if (
        Number.isInteger(count) &&
        count >= 1 &&
        count <= Math.min(12, product.capacity)
      )
        setQuantity(count);
      if (
        params.get("mode") === "round-trip" &&
        ["bus-tickets", "transfers"].includes(product.service)
      )
        setTripType("round-trip");
      if (
        params.get("pickup") === "demo-hotel" &&
        product.service === "motorbike-rentals"
      )
        setPickupMode("demo-hotel");
      const schedule = product.schedules.find(
        (s) =>
          (!params.get("from") || s.from === params.get("from")) &&
          (!params.get("to") || s.to === params.get("to")),
      );
      if (schedule) {
        setRoute(schedule.id);
        setPickup(schedulePoint(schedule.from, "ha-giang-center"));
        setDropoff(schedulePoint(schedule.to, "dong-van-center"));
      }
    });
  }, [product]);
  const transport = ["bus-tickets", "transfers"].includes(product.service);
  const endRequired =
    requiresEnd(product) ||
    tripType === "round-trip" ||
    (product.service === "combos" &&
      extras.some(
        (slug) => catalog.find((p) => p.id === slug)?.service === "homestays",
      ));
  const selected = product.options.find((o) => o.id === option);
  const quantityLabel =
    product.service === "homestays"
      ? t("Số phòng", "Rooms")
      : ["motorbike-rentals", "transfers"].includes(product.service)
        ? t("Số xe", "Vehicles")
        : t("Số khách", "Travelers");
  const maxQuantity = ["homestays", "motorbike-rentals", "transfers"].includes(
    product.service,
  )
    ? 12
    : Math.min(12, product.capacity);
  const baseItem: DemoItem = {
    productId: product.id,
    optionId: option,
    quantity,
    startDate: start,
    endDate: end,
    tripType,
    routeId: route,
    pickupMode,
    pickupId: pickup,
    dropoffId: dropoff,
  };
  const items = [
    baseItem,
    ...extras.map((productId) => {
      const extra = catalog.find((p) => p.id === productId)!;
      return {
        ...baseItem,
        productId,
        optionId: extra.options[0]?.id ?? "",
        quantity: 1,
        tripType: "one-way" as const,
        routeId: extra.schedules[0]?.id ?? "",
      };
    }),
  ];
  const total = items.reduce((sum, item) => {
    const p = catalog.find((p) => p.id === item.productId);
    return (
      sum +
      (p && requiresEnd(p) && (!start || !end || end <= start)
        ? 0
        : itemTotal(item, catalog))
    );
  }, 0);
  const extraChoices =
    product.service === "combos"
      ? catalog
          .filter(
            (p) =>
              p.id !== product.id &&
              ["bus-tickets", "homestays", "tours"].includes(p.service),
          )
          .filter(
            (p, index, all) =>
              all.findIndex((o) => o.service === p.service) === index,
          )
      : [];
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!consent) {
      setError(
        t(
          "Hãy xác nhận đây chỉ là thao tác demo.",
          "Confirm that this is only a demo action.",
        ),
      );
      return;
    }
    try {
      const input = normalizeInput({ locale, traveler, items }, catalog);
      const saved = browserRepository().create(input);
      setBooking(saved);
      requestAnimationFrame(() => result.current?.focus());
    } catch (cause) {
      setError(
        issueLabel(cause instanceof DemoError ? cause.code : "unknown", locale),
      );
      requestAnimationFrame(() => errorRef.current?.focus());
    }
  }
  return (
    <section
      className={styles.box}
      id="booking-request"
      aria-labelledby={`${id}-heading`}
    >
      <p className={styles.eyebrow}>
        {t("LÊN KẾ HOẠCH CÙNG CHÚNG MÌNH", "LET'S PLAN YOUR JOURNEY")}
      </p>
      <h2 id={`${id}-heading`}>
        {t("Yêu cầu đặt dịch vụ mẫu", "Demo booking request")}
      </h2>
      <p className={styles.notice}>
        <ShieldCheck size={16} aria-hidden="true" />{" "}
        {t(
          "Chỉ lưu trong trình duyệt này. Không gửi cho nhân viên, không giữ chỗ và không xác nhận đặt dịch vụ thật. Không nhập thông tin cá nhân.",
          "Saved in this browser only. Nothing is sent to staff, reserved or confirmed. Do not enter personal information.",
        )}
      </p>
      {booking ? (
        <div
          className={styles.success}
          ref={result}
          tabIndex={-1}
          role="status"
        >
          <CheckCircle2 size={28} aria-hidden="true" />
          <h3>
            {t(
              "Đã lưu yêu cầu demo trên máy này",
              "Demo request saved on this device",
            )}
          </h3>
          <p className={styles.small}>
            {t(
              "Đây không phải xác nhận đặt chỗ. Mã chỉ tra cứu được trong cùng trình duyệt, cho đến khi xóa dữ liệu demo.",
              "This is not a booking confirmation. The reference works only in this browser until demo data is cleared.",
            )}
          </p>
          <code className={styles.reference}>{booking.reference}</code>
          <p className={styles.small}>
            {t("Tổng mẫu", "Sample total")}:{" "}
            <strong>{money(booking.total, locale)}</strong>
          </p>
          <div className={styles.actions}>
            <a
              className={styles.submit}
              href={`${pathFor("/booking-lookup", locale)}?ref=${booking.reference}`}
            >
              {t("Tra cứu demo", "Look up demo")}{" "}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <button
              className={styles.secondary}
              type="button"
              onClick={() => {
                setBooking(null);
                setConsent(false);
              }}
            >
              {t("Tạo yêu cầu khác", "Create another request")}
            </button>
          </div>
        </div>
      ) : (
        <form className={styles.form} onSubmit={submit}>
          <label className={styles.field}>
            {t("Hành khách giả lập", "Synthetic traveler preset")}
            <select
              aria-label={t("Hành khách giả lập", "Synthetic traveler preset")}
              value={traveler}
              onChange={(e) => setTraveler(e.target.value as typeof traveler)}
            >
              <option value="solo">
                {t("Khách demo · một mình", "Demo traveler · solo")}
              </option>
              <option value="couple">
                {t("Khách demo · cặp đôi", "Demo travelers · couple")}
              </option>
              <option value="group">
                {t("Khách demo · nhóm nhỏ", "Demo travelers · small group")}
              </option>
            </select>
          </label>
          {!!product.options.length && (
            <label className={styles.field}>
              {t("Loại phòng / xe / gói", "Room / vehicle / package")}
              <select
                aria-label={t(
                  "Loại phòng / xe / gói",
                  "Room / vehicle / package",
                )}
                value={option}
                onChange={(e) => {
                  setOption(e.target.value);
                  setQuantity(1);
                }}
              >
                {product.options.map((o) => (
                  <option key={o.id} value={o.id}>
                    {text(o.title, locale)} · {money(o.price, locale)}
                  </option>
                ))}
              </select>
              <span className={styles.small}>
                {t("Sức chứa mẫu mỗi lựa chọn", "Sample capacity per option")}:{" "}
                {selected?.capacity ?? product.capacity}
              </span>
            </label>
          )}
          {!!product.schedules.length && (
            <label className={styles.field}>
              {t("Chuyến xe mẫu", "Sample departure")}
              <select
                aria-label={t("Chuyến xe mẫu", "Sample departure")}
                value={route}
                onChange={(e) => {
                  setRoute(e.target.value);
                  const next = product.schedules.find(
                    (s) => s.id === e.target.value,
                  );
                  setPickup(schedulePoint(next?.from, "ha-giang-center"));
                  setDropoff(schedulePoint(next?.to, "dong-van-center"));
                }}
              >
                {product.schedules.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.departure} · {s.from} → {s.to} ·{" "}
                    {text(s.vehicleClass, locale)}
                  </option>
                ))}
              </select>
            </label>
          )}
          {transport && (
            <label className={styles.field}>
              {t("Hình thức chuyến đi", "Journey type")}
              <select
                aria-label={t("Hình thức chuyến đi", "Journey type")}
                value={tripType}
                onChange={(e) => setTripType(e.target.value as typeof tripType)}
              >
                <option value="one-way">{t("Một chiều", "One way")}</option>
                <option value="round-trip">
                  {t(
                    "Khứ hồi · tổng giá mẫu gấp đôi",
                    "Round trip · sample fare doubles",
                  )}
                </option>
              </select>
            </label>
          )}
          <div className={styles.row}>
            <label className={styles.field}>
              {product.service === "homestays"
                ? t("Ngày nhận phòng", "Check-in date")
                : t("Ngày bắt đầu", "Start date")}
              <input
                aria-label={t("Ngày bắt đầu", "Start date")}
                type="date"
                required
                min={today()}
                value={start}
                onChange={(e) => {
                  setStart(e.target.value);
                  if (end && end <= e.target.value) setEnd("");
                }}
              />
            </label>
            <label className={styles.field}>
              {quantityLabel}
              <input
                type="number"
                required
                min={1}
                max={maxQuantity}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </label>
          </div>
          {endRequired && (
            <label className={styles.field}>
              {product.service === "homestays"
                ? t("Ngày trả phòng", "Check-out date")
                : tripType === "round-trip"
                  ? t("Ngày về", "Return date")
                  : t("Ngày trả xe / kết thúc", "Return / end date")}
              <input
                aria-label={t("Ngày kết thúc", "End date")}
                type="date"
                required
                min={start || today(1)}
                value={end}
                onChange={(e) => setEnd(e.target.value)}
              />
              <span className={styles.small}>
                {t(
                  "Phải sau ngày bắt đầu, tối đa 30 ngày.",
                  "After the start date, maximum 30 days.",
                )}
              </span>
            </label>
          )}
          {[
            "motorbike-rentals",
            "bus-tickets",
            "transfers",
            "easy-riders",
          ].includes(product.service) && (
            <fieldset>
              <legend>
                {t("Điểm đón / trả mẫu", "Demo pickup / drop-off")}
              </legend>
              <div className={styles.form}>
                {product.service === "motorbike-rentals" && (
                  <label className={styles.field}>
                    {t("Cách nhận xe", "Pickup mode")}
                    <select
                      aria-label={t("Cách nhận xe", "Pickup mode")}
                      value={pickupMode}
                      onChange={(e) =>
                        setPickupMode(e.target.value as typeof pickupMode)
                      }
                    >
                      <option value="office">
                        {t("Nhận tại điểm mẫu", "Collect at demo office")}
                      </option>
                      <option value="demo-hotel">
                        {t(
                          "Giao đến khách sạn giả lập",
                          "Deliver to synthetic hotel preset",
                        )}
                      </option>
                    </select>
                  </label>
                )}
                <label className={styles.field}>
                  {t("Điểm đón", "Pickup point")}
                  <select
                    aria-label={t("Điểm đón", "Pickup point")}
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value as typeof pickup)}
                  >
                    {pickupPresets.map((p) => (
                      <option key={p} value={p}>
                        {pickupLabel(p, locale)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={styles.field}>
                  {t("Điểm trả", "Drop-off point")}
                  <select
                    aria-label={t("Điểm trả", "Drop-off point")}
                    value={dropoff}
                    onChange={(e) =>
                      setDropoff(e.target.value as typeof dropoff)
                    }
                  >
                    {pickupPresets.map((p) => (
                      <option key={p} value={p}>
                        {pickupLabel(p, locale)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </fieldset>
          )}
          {!!extraChoices.length && (
            <fieldset>
              <legend>
                {t(
                  "Tùy chỉnh · dịch vụ bổ sung mẫu",
                  "Customize · sample add-ons",
                )}
              </legend>
              <div className={styles.checks}>
                {extraChoices.map((p) => (
                  <label className={styles.check} key={p.id}>
                    <input
                      type="checkbox"
                      checked={extras.includes(p.id)}
                      onChange={(e) =>
                        setExtras((current) =>
                          e.target.checked
                            ? [...current, p.id]
                            : current.filter((id) => id !== p.id),
                        )
                      }
                    />
                    <span>
                      {text(p.title, locale)}
                      <br />
                      <small>
                        {t("Một đơn vị bổ sung", "One extra unit")} ·{" "}
                        {money(p.options[0]?.price ?? p.price, locale)}
                      </small>
                    </span>
                  </label>
                ))}
              </div>
              <p className={styles.small}>
                {t(
                  "Các mục này được cộng thêm vào combo mẫu. Homestay cần ngày trả phòng.",
                  "These items are added to the sample combo. A homestay add-on requires a check-out date.",
                )}
              </p>
            </fieldset>
          )}
          <div className={styles.summary}>
            <span>
              {t(
                "Tổng ước tính theo dữ liệu mẫu; chưa kiểm tra chỗ trống",
                "Estimate from sample prices; availability has not been checked",
              )}
            </span>
            <strong>
              {Number.isFinite(total) && total > 0
                ? money(total, locale)
                : t("Chọn ngày", "Choose dates")}
            </strong>
          </div>
          <label className={styles.check}>
            <input
              type="checkbox"
              checked={consent}
              required
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>
              {t(
                "Tôi hiểu đây là yêu cầu demo cục bộ, không phải đặt chỗ thật.",
                "I understand this is a local demo request, not a real reservation.",
              )}
            </span>
          </label>
          {error && (
            <p
              className={styles.error}
              role="alert"
              tabIndex={-1}
              ref={errorRef}
            >
              {error}
            </p>
          )}
          <button type="submit" className={styles.submit}>
            {t("Lưu yêu cầu demo", "Save demo request")}{" "}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <Link className={styles.small} href={pathFor("/booking-policy", locale)}>
            {t(
              "Đọc chính sách đặt dịch vụ & giới hạn demo",
              "Read booking policy & demo limitations",
            )}
          </Link>
        </form>
      )}
    </section>
  );
}
