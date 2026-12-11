"use client";
import Link from "next/link";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Search, ShieldCheck } from "lucide-react";
import { catalog } from "@/lib/travel/catalog";
import { money, pathFor, text } from "@/lib/travel/i18n";
import type { Locale } from "@/lib/travel/types";
import { choose, issueLabel, pickupLabel, statusLabel } from "@/lib/demo/copy";
import {
  DemoError,
  transitions,
  type DemoBooking,
} from "@/lib/demo/repository";
import { browserRepository, useDemoBookings } from "@/lib/demo/use-demo";
import styles from "./Booking.module.css";

export function DemoBookingSummary({
  booking,
  locale,
}: {
  booking: DemoBooking;
  locale: Locale;
}) {
  const t = (vi: string, en: string) => choose(locale, vi, en);
  return (
    <div className={styles.result}>
      <div className={styles.statusLine}>
        <strong>{booking.reference}</strong>
        <span className={styles.badge}>
          {statusLabel(booking.status, locale)}
        </span>
      </div>
      <dl>
        <div>
          <dt>{t("Khách giả lập", "Synthetic traveler")}</dt>
          <dd>
            {booking.traveler === "solo"
              ? t("Demo · một mình", "Demo · solo")
              : booking.traveler === "couple"
                ? t("Demo · cặp đôi", "Demo · couple")
                : t("Demo · nhóm nhỏ", "Demo · small group")}
          </dd>
        </div>
        <div>
          <dt>{t("Ngày tạo", "Created")}</dt>
          <dd>
            {new Date(booking.createdAt).toLocaleDateString(
              locale === "vi" ? "vi-VN" : "en-GB",
            )}
          </dd>
        </div>
      </dl>
      {booking.items.map((item) => {
        const product = catalog.find((p) => p.id === item.productId);
        if (!product) return null;
        const option = product.options.find((o) => o.id === item.optionId);
        const schedule = product.schedules.find((s) => s.id === item.routeId);
        return (
          <div key={item.productId}>
            <div className={styles.listLine}>
              <Link
                className={styles.adminLink}
                href={pathFor(`/${product.service}/${product.slug}`, locale)}
              >
                {text(product.title, locale)}
              </Link>
              <strong>× {item.quantity}</strong>
            </div>
            <p className={styles.small}>
              {item.startDate}
              {item.endDate ? ` → ${item.endDate}` : ""} ·{" "}
              {option
                ? text(option.title, locale)
                : text(product.duration, locale)}
              {item.tripType === "round-trip"
                ? ` · ${t("Khứ hồi", "Round trip")}`
                : ""}
            </p>
            {schedule && (
              <p className={styles.small}>
                {schedule.departure} · {schedule.from} → {schedule.to}
              </p>
            )}
            {[
              "motorbike-rentals",
              "bus-tickets",
              "transfers",
              "easy-riders",
            ].includes(product.service) && (
              <p className={styles.small}>
                {pickupLabel(item.pickupId, locale)} →{" "}
                {pickupLabel(item.dropoffId, locale)}
                {item.pickupMode === "demo-hotel"
                  ? ` · ${t("Giao khách sạn giả lập", "Synthetic hotel delivery")}`
                  : ""}
              </p>
            )}
          </div>
        );
      })}
      <div className={styles.summary}>
        <span>
          {t("Tổng mẫu, không thanh toán", "Sample total, no payment")}
        </span>
        <strong>{money(booking.total, locale)}</strong>
      </div>
      <p className={styles.small}>
        {t(
          "Mọi trạng thái chỉ mô phỏng trong trình duyệt. Chưa được gửi cho nhân viên hay nhà cung cấp; không có chỗ nào được giữ.",
          "Every status is a browser-only simulation. Nothing has been sent to staff or a supplier, and no availability is held.",
        )}
      </p>
    </div>
  );
}

export function BookingLookup({ locale }: { locale: Locale }) {
  const t = (vi: string, en: string) => choose(locale, vi, en);
  const { bookings, warning, ready } = useDemoBookings();
  const [reference, setReference] = useState("");
  const [searched, setSearched] = useState("");
  const [message, setMessage] = useState("");
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reference = new URLSearchParams(window.location.search).get("ref");
    if (reference && /^DEMO-[A-F0-9]{12}$/i.test(reference))
      queueMicrotask(() => {
        setReference(reference.toUpperCase());
        setSearched(reference.toUpperCase());
      });
  }, []);
  const booking = bookings.find((b) => b.reference === searched);
  function submit(event: FormEvent) {
    event.preventDefault();
    setSearched(reference.trim().toUpperCase());
    setMessage("");
    requestAnimationFrame(() => result.current?.focus());
  }
  function cancel() {
    if (!booking) return;
    try {
      browserRepository().transition(booking.reference, "cancelled");
      setMessage(
        t(
          "Đã hủy yêu cầu demo trên máy này.",
          "Demo request cancelled on this device.",
        ),
      );
    } catch (cause) {
      setMessage(
        issueLabel(cause instanceof DemoError ? cause.code : "unknown", locale),
      );
    }
  }
  return (
    <div className={styles.page}>
      <p className={`${styles.eyebrow} page-in`}>
        {t("HÀNH TRÌNH CỦA BẠN · DEMO", "YOUR JOURNEY · DEMO")}
      </p>
      <h1 className="page-in page-in-1">
        {t("Tra cứu yêu cầu mẫu", "Find your demo request")}
      </h1>
      <p className="page-in page-in-2">
        {t(
          "Tra mã được tạo từ dịch vụ mẫu trong cùng trình duyệt. Không dùng thông tin hay mã đặt chỗ thật tại đây.",
          "Look up a reference created from sample services in this browser. Do not enter real customer details or actual reservation numbers.",
        )}
      </p>
      <div className={`${styles.box} page-in page-in-3`}>
        <p className={styles.notice}>
          <ShieldCheck size={17} aria-hidden="true" />{" "}
          {t(
            "Không kết nối hệ thống nhà xe hay nhà cung cấp. Xóa bộ nhớ trình duyệt sẽ xóa các yêu cầu demo.",
            "There is no bus-company or supplier-system connection. Clearing browser storage removes demo requests.",
          )}
        </p>
        <form className={styles.lookupForm} onSubmit={submit}>
          <label className={styles.field}>
            {t("Mã demo", "Demo reference")}
            <input
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="DEMO-012345ABCDEF"
              required
              pattern="[Dd][Ee][Mm][Oo]-[A-Fa-f0-9]{12}"
              maxLength={17}
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <button className={styles.submit} type="submit">
            <Search size={16} aria-hidden="true" />
            {t("Tra cứu demo", "Look up demo")}
          </button>
        </form>
        {warning && (
          <p className={styles.error} role="alert">
            {warning === "storage-unavailable"
              ? issueLabel("storage-unavailable", locale)
              : t(
                  "Một phần dữ liệu demo không hợp lệ đã bị bỏ qua. Bạn có thể xóa bộ nhớ demo trong trang quản trị mẫu.",
                  "Invalid demo records were ignored. You can clear demo storage in the demo dashboard.",
                )}
          </p>
        )}
        {!ready && (
          <p className={styles.small} role="status">
            {t(
              "Đang đọc dữ liệu trên máy này…",
              "Reading this device's demo data…",
            )}
          </p>
        )}
        {searched && ready && (
          <div tabIndex={-1} ref={result} aria-live="polite">
            {booking ? (
              <>
                <DemoBookingSummary booking={booking} locale={locale} />
                {transitions[booking.status].includes("cancelled") && (
                  <button
                    className={styles.danger}
                    type="button"
                    onClick={cancel}
                  >
                    {t("Hủy yêu cầu demo", "Cancel demo request")}
                  </button>
                )}
              </>
            ) : (
              <div className={styles.empty}>
                <h2>
                  {t("Chưa thấy mã demo này", "No matching demo reference")}
                </h2>
                <p>
                  {t(
                    "Hãy kiểm tra mã hoặc sử dụng đúng trình duyệt đã tạo yêu cầu. Không có dữ liệu đặt chỗ thật nào được tra cứu.",
                    "Check the reference and use the browser where it was created. No real booking records are searched.",
                  )}
                </p>
                <Link className={styles.submit} href={pathFor("/tours", locale)}>
                  {t("Khám phá tour mẫu", "Explore sample tours")}
                </Link>
              </div>
            )}
          </div>
        )}
        {message && (
          <p className={styles.notice} role="status">
            {message}
          </p>
        )}
        {!!bookings.length && (
          <details>
            <summary className={styles.small}>
              {t(
                "Mã demo gần đây trên trình duyệt này",
                "Recent demo references in this browser",
              )}
            </summary>
            <div className={styles.actions}>
              {[...bookings]
                .reverse()
                .slice(0, 5)
                .map((b) => (
                  <button
                    className={styles.secondary}
                    key={b.reference}
                    type="button"
                    onClick={() => {
                      setReference(b.reference);
                      setSearched(b.reference);
                      setMessage("");
                    }}
                  >
                    {b.reference}
                  </button>
                ))}
            </div>
          </details>
        )}
        <div className={styles.actions}>
          <Link className={styles.secondary} href={pathFor("/demo-admin", locale)}>
            {t("Xem trang quản trị demo", "Open demo dashboard")}
          </Link>
          <Link className={styles.secondary} href={pathFor("/contact", locale)}>
            {t("Thông tin liên hệ", "Contact information")}
          </Link>
        </div>
      </div>
    </div>
  );
}
