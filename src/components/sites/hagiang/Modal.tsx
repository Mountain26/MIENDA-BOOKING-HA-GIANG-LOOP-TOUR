"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Image from "@/components/SiteImage";
import { ArrowRight, Check, ShieldCheck, X } from "lucide-react";
import { categories, money, type Product } from "./data";
import { localDate } from "./primitives";
import type { SearchQuery } from "./BookingWidget";

export function Modal({
  title,
  children,
  onDismiss,
  wide = false,
}: {
  title: string;
  children: ReactNode;
  onDismiss: () => void;
  wide?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => {
      element?.close();
    };
  }, []);
  return (
    <dialog
      className={`modal ${wide ? "modal-wide" : ""}`}
      ref={dialog}
      aria-labelledby={id}
      onClose={() => {
        if (!dialog.current?.open) onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            dialog.current?.close();
        }
      }}
    >
      <button
        type="button"
        className="modal-close icon-button"
        aria-label="Đóng cửa sổ"
        onClick={() => dialog.current?.close()}
      >
        <X size={21} />
      </button>
      <p className="eyebrow">MIENDA · DEMO</p>
      <h2 id={id}>{title}</h2>
      {children}
    </dialog>
  );
}

export function ServicePreview({
  product,
  query,
  onDismiss,
}: {
  product: Product;
  query: SearchQuery | null;
  onDismiss: () => void;
}) {
  const category = categories.find((item) => item.slug === product.category)!;
  const matching = query?.category === product.category ? query : null;
  const [date, setDate] = useState(matching?.start || "");
  const maxQuantity = product.slug === "transfer-dong-van" ? 3 : 6;
  const [quantity, setQuantity] = useState(
    Math.min(maxQuantity, matching?.guests || 2),
  );
  const [units, setUnits] = useState(
    matching?.end && matching.start
      ? Math.max(
          1,
          Math.round(
            (new Date(matching.end).getTime() -
              new Date(matching.start).getTime()) /
              86400000,
          ),
        )
      : 1,
  );
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const isStay = product.category === "homestay";
  const isRental = product.category === "thue-xe-may";
  const multiplier = isStay
    ? Math.ceil(quantity / 2) * units
    : isRental
      ? quantity * units
      : product.category === "dua-don"
        ? 1
        : quantity;
  const total = product.price * multiplier;
  return (
    <Modal
      title={confirmed ? "Một chuyến đi đang chờ bạn." : product.name}
      onDismiss={onDismiss}
      wide
    >
      {confirmed ? (
        <div className="mock-confirmation" role="status">
          <span className="confirmation-check">
            <Check size={30} />
          </span>
          <h3>Đã hoàn tất đặt thử.</h3>
          <p>
            Đây là xác nhận mô phỏng. Không có đơn hàng được tạo, không có chỗ
            được giữ và không có thông báo nào được gửi.
          </p>
          <div className="booking-summary">
            <strong>{product.name}</strong>
            <span>
              {date} · {quantity} {isRental ? "xe" : "khách"}
            </span>
            <span>
              Tổng minh họa <b>{money(total)}</b>
            </span>
          </div>
          <button
            type="button"
            className="button button-green"
            onClick={onDismiss}
          >
            Tiếp tục khám phá <ArrowRight size={17} />
          </button>
        </div>
      ) : (
        <>
          <div className="preview-image">
            <Image
              src={`/sites/hagiang/${product.image}`}
              alt={
                product.image.endsWith(".svg")
                  ? "Minh họa nguyên bản cho dịch vụ mẫu"
                  : "Phong cảnh Hà Giang, ảnh minh họa hành trình"
              }
              fill
              sizes="(max-width: 650px) 90vw, 680px"
            />
            <span>Hình ảnh minh họa · Dịch vụ giả lập</span>
          </div>
          <p className="preview-description">{product.description}</p>
          <div className="preview-features">
            {product.features.map((feature) => (
              <span key={feature}>
                <Check size={15} />
                {feature}
              </span>
            ))}
          </div>
          <details className="preview-itinerary">
            <summary>Lịch trình & thông tin mẫu</summary>
            <ol>
              {product.itinerary.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </details>
          <form
            className="preview-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (date < localDate()) {
                setError("Hãy chọn ngày từ hôm nay trở đi.");
                return;
              }
              setError("");
              setConfirmed(true);
            }}
          >
            <div className="preview-form-fields">
              <label>
                Ngày bắt đầu
                <input
                  type="date"
                  required
                  min={localDate()}
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                />
              </label>
              <label>
                {isRental ? "Số xe" : "Số khách"}
                <select
                  value={quantity}
                  onChange={(event) => setQuantity(Number(event.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6]
                    .filter((n) => n <= maxQuantity)
                    .map((n) => (
                      <option key={n} value={n}>
                        {n} {isRental ? "xe" : "khách"}
                      </option>
                    ))}
                </select>
              </label>
              {(isStay || isRental) && (
                <label>
                  Số {isStay ? "đêm" : "ngày"}
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={units}
                    required
                    onChange={(event) => setUnits(Number(event.target.value))}
                  />
                </label>
              )}
            </div>
            <p className="preview-total">
              <span>
                {money(product.price)} / {category.unit}
                <small>
                  {isStay
                    ? `${Math.ceil(quantity / 2)} phòng × ${units} đêm (2 khách/phòng)`
                    : isRental
                      ? `${quantity} xe × ${units} ngày`
                      : product.category === "dua-don"
                        ? "Giá theo chuyến riêng"
                        : `${quantity} khách`}
                </small>
              </span>
              <strong>{money(total)}</strong>
            </p>
            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}
            <button className="button button-clay" type="submit">
              Xác nhận đặt thử <ArrowRight size={17} />
            </button>
            <p className="modal-disclosure">
              <ShieldCheck size={14} /> Đặt chỗ mô phỏng. Không thanh toán,
              không nhập thông tin cá nhân.
            </p>
          </form>
        </>
      )}
    </Modal>
  );
}
