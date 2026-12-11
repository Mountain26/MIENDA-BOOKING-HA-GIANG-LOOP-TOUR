"use client";
import { useEffect, useRef, useState } from "react";
import Image from "@/components/SiteImage";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Expand,
  MapPin,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { catalog, providers, services } from "@/lib/travel/catalog";
import { money, pathFor, text } from "@/lib/travel/i18n";
import type { Locale, TravelProduct } from "@/lib/travel/types";
import { BookingRequest } from "./BookingRequest";
import { CatalogCard } from "./Catalog";
import styles from "./ProductDetail.module.css";

export function ProductDetailPage({
  product: p,
  locale,
}: {
  product: TravelProduct;
  locale: Locale;
}) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const gallery = useRef<HTMLDialogElement>(null);
  const provider = providers.find((v) => v.id === p.providerId)!;
  const service = services.find((v) => v.key === p.service)!;
  const images = [...new Set(p.gallery)];
  const related = catalog.filter(
    (v) => v.service === p.service && v.id !== p.id,
  );
  function openPhoto(index: number) {
    setGalleryIndex(index);
    gallery.current?.showModal();
  }
  useEffect(() => {
    const d = gallery.current;
    if (!d) return;
    const key = (e: KeyboardEvent) => {
      if (!d.open) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setGalleryIndex((v) => (v + 1) % images.length);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setGalleryIndex((v) => (v - 1 + images.length) % images.length);
      }
    };
    d.addEventListener("keydown", key);
    return () => d.removeEventListener("keydown", key);
  }, [images.length]);
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <nav
          className={`${styles.breadcrumb} page-in`}
          aria-label={locale === "vi" ? "Đường dẫn" : "Breadcrumb"}
        >
          <Link href={pathFor("/", locale)}>
            {locale === "vi" ? "Trang chủ" : "Home"}
          </Link>
          <span>/</span>
          <Link href={pathFor(`/${p.service}`, locale)}>
            {text(service.title, locale)}
          </Link>
          <span>/</span>
          <span>{text(p.category, locale)}</span>
        </nav>
        <div className={`${styles.heading} page-in page-in-1`}>
          <div>
            <p className={styles.kicker}>
              {locale === "vi"
                ? "HÀ GIANG · HÀNH TRÌNH CỦA BẠN"
                : "HA GIANG · YOUR JOURNEY"}
            </p>
            <h1>{text(p.title, locale)}</h1>
            <div className={styles.meta}>
              <span>
                <MapPin size={14} />
                {p.location}
              </span>
              <span>
                <Clock3 size={14} />
                {text(p.duration, locale)}
              </span>
              <span className={styles.demo}>
                {locale === "vi" ? "SẢN PHẨM MẪU" : "SAMPLE PRODUCT"}
              </span>
            </div>
          </div>
          <div className={styles.price}>
            <small>{locale === "vi" ? "GIÁ MẪU TỪ" : "SAMPLE FROM"}</small>
            <strong>{money(p.price, locale)}</strong>
            <span>/ {text(p.unit, locale)}</span>
          </div>
        </div>
        <div className={`${styles.gallery} page-in page-in-2`}>
          {images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => openPhoto(i)}
              className={i === 0 ? styles.mainPhoto : styles.sidePhoto}
              aria-label={`${locale === "vi" ? "Mở ảnh minh họa" : "Open illustrative image"} ${i + 1}`}
            >
              <Image
                src={img}
                fill
                priority={i === 0}
                alt={
                  img.includes("/generated/")
                    ? locale === "vi"
                      ? "Ảnh minh họa AI tạm thời, không phải ảnh xác thực về dịch vụ hoặc nhà cung cấp"
                      : "Temporary AI illustration, not a verified photograph of a service or provider"
                    : img.endsWith(".svg")
                      ? locale === "vi"
                        ? "Minh họa nguyên bản về Hà Giang"
                        : "Original Ha Giang illustration"
                      : locale === "vi"
                        ? "Ảnh cảnh quan Hà Giang có giấy phép"
                        : "Licensed Ha Giang landscape photograph"
                }
                sizes={
                  i === 0
                    ? "(max-width: 767px) 95vw, 65vw"
                    : "(max-width: 767px) 45vw, 30vw"
                }
              />
              {i === 0 && (
                <span>
                  <Expand size={13} />
                  {locale === "vi"
                    ? "Xem bộ ảnh minh họa"
                    : "View illustrative gallery"}
                </span>
              )}
            </button>
          ))}
        </div>
        <p className={`${styles.galleryNote} page-in page-in-2`}>
          {locale === "vi"
            ? "Ảnh phong cảnh có giấy phép và ảnh minh họa (có ảnh AI tạm thời), không phải ảnh xác thực của nhà cung cấp, dịch vụ, phòng hay phương tiện đang bán."
            : "Licensed landscapes and illustrations (including temporary AI images); not verified photographs of the providers, services, rooms or vehicles shown."}
        </p>
        <nav
          className={`${styles.sectionNav} page-in page-in-3`}
          aria-label={locale === "vi" ? "Nội dung dịch vụ" : "Service details"}
        >
          <a href="#overview">{locale === "vi" ? "Tổng quan" : "Overview"}</a>
          {p.itinerary.length > 0 && (
            <a href="#itinerary">
              {locale === "vi" ? "Lịch trình" : "Itinerary"}
            </a>
          )}
          {p.options.length > 0 && (
            <a href="#options">{locale === "vi" ? "Lựa chọn" : "Options"}</a>
          )}
          <a href="#included">{locale === "vi" ? "Bao gồm" : "Inclusions"}</a>
          <a href="#request">
            {locale === "vi" ? "Yêu cầu demo" : "Demo request"}
          </a>
        </nav>
        <div className={`${styles.columns} page-in page-in-4`}>
          <div className={styles.content}>
            <section id="overview">
              <p className={styles.kicker}>
                {locale === "vi" ? "ĐIỀU GÌ ĐANG ĐỢI BẠN" : "WHAT TO EXPECT"}
              </p>
              <h2>
                {locale === "vi"
                  ? "Một lựa chọn cho chuyến đi của bạn."
                  : "A little closer to your next adventure."}
              </h2>
              <p className={styles.summary}>{text(p.summary, locale)}</p>
              <div className={styles.highlights}>
                {p.highlights.map((v) => (
                  <div key={v.en}>
                    <Check size={17} />
                    <span>{text(v, locale)}</span>
                  </div>
                ))}
                <div>
                  <Users size={17} />
                  <span>
                    {locale === "vi"
                      ? `Quy mô / sức chứa mẫu: tối đa ${p.capacity} khách`
                      : `Sample group / capacity: up to ${p.capacity} guests`}
                  </span>
                </div>
              </div>
              <div className={styles.provider}>
                <ShieldCheck size={22} />
                <div>
                  <strong>{text(provider.name, locale)}</strong>
                  <span>
                    {provider.ownership === "partner"
                      ? locale === "vi"
                        ? "MÔ HÌNH SẢN PHẨM ĐỐI TÁC"
                        : "PARTNER-PROVIDED MODEL"
                      : locale === "vi"
                        ? "MÔ HÌNH VẬN HÀNH TRỰC TIẾP TƯƠNG LAI"
                        : "FUTURE DIRECT-OPERATION MODEL"}
                  </span>
                  <p>{text(provider.description, locale)}</p>
                </div>
              </div>
            </section>
            {p.service === "tours" && (
              <section>
                <p className={styles.kicker}>
                  {locale === "vi"
                    ? "NGÀY ĐI & ĐIỂM HẸN"
                    : "DEPARTURE & MEETING POINT"}
                </p>
                <h2>
                  {locale === "vi"
                    ? "Kế hoạch khởi hành mẫu"
                    : "Sample departure plan"}
                </h2>
                <div className={styles.provider}>
                  <Clock3 size={22} />
                  <div>
                    <strong>
                      {locale === "vi"
                        ? "Chọn ngày mong muốn trong yêu cầu demo"
                        : "Choose your preferred date in the demo request"}
                    </strong>
                    <p>
                      {locale === "vi"
                        ? "Điểm tập trung minh họa: trung tâm Hà Giang. Không có lịch đoàn hoặc số chỗ được xác nhận trong bản mẫu. Ngày đi, giờ gặp, điểm đón và tình trạng đường phải được nhân viên xác nhận thủ công khi triển khai dịch vụ thật."
                        : "Illustrative meeting area: central Ha Giang. This demo has no confirmed departures or places. Staff must manually confirm the date, meeting time, pickup and road conditions when a live service is implemented."}
                    </p>
                  </div>
                </div>
              </section>
            )}
            {p.schedules.length > 0 && (
              <section>
                <p className={styles.kicker}>
                  {locale === "vi"
                    ? "KHỞI HÀNH & ĐIỂM ĐẾN"
                    : "DEPARTURES & DESTINATIONS"}
                </p>
                <h2>
                  {locale === "vi"
                    ? "Lịch xe minh họa"
                    : "Illustrative bus schedule"}
                </h2>
                <div className={styles.tableWrap}>
                  <table>
                    <thead>
                      <tr>
                        <th>{locale === "vi" ? "Chặng" : "Route"}</th>
                        <th>{locale === "vi" ? "Khởi hành" : "Departs"}</th>
                        <th>{locale === "vi" ? "Đến nơi" : "Arrives"}</th>
                        <th>{locale === "vi" ? "Hạng xe" : "Class"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.schedules.map((s) => (
                        <tr key={s.id}>
                          <th>
                            {s.from} → {s.to}
                          </th>
                          <td>{s.departure}</td>
                          <td>{s.arrival}</td>
                          <td>{text(s.vehicleClass, locale)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className={styles.small}>
                  {locale === "vi"
                    ? "Giờ địa phương Việt Nam. +1 là ngày tiếp theo. Chưa có nhà xe kết nối; không phải lịch Thuận Thực."
                    : "Vietnam local time. +1 means the next day. No operator is connected; these are not Thuận Thực schedules."}
                </p>
              </section>
            )}
            {p.itinerary.length > 0 && (
              <section id="itinerary">
                <p className={styles.kicker}>
                  {locale === "vi"
                    ? "TỪNG NGÀY, MỘT ĐIỀU ĐỂ NHỚ"
                    : "A NEW MEMORY EACH DAY"}
                </p>
                <h2>
                  {locale === "vi" ? "Lịch trình gợi ý" : "Suggested itinerary"}
                </h2>
                <div className={styles.itinerary}>
                  {p.itinerary.map((s, i) => (
                    <details key={s.title.en} open={i === 0}>
                      <summary>
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        {text(s.title, locale)}
                      </summary>
                      <p>{text(s.body, locale)}</p>
                    </details>
                  ))}
                </div>
                <p className={styles.small}>
                  {locale === "vi"
                    ? "Điểm dừng và giờ đi có thể thay đổi theo điều kiện thực tế; chương trình này chỉ là ví dụ để thử giao diện."
                    : "Stops and departure times depend on conditions; this itinerary is only an example for the interface."}
                </p>
              </section>
            )}
            {p.options.length > 0 && (
              <section id="options">
                <p className={styles.kicker}>
                  {locale === "vi" ? "CHỌN THEO NHU CẦU" : "MAKE IT YOURS"}
                </p>
                <h2>
                  {p.service === "homestays"
                    ? locale === "vi"
                      ? "Loại phòng mẫu"
                      : "Sample room types"
                    : locale === "vi"
                      ? "Lựa chọn gói / phương tiện"
                      : "Package / vehicle options"}
                </h2>
                <div className={styles.options}>
                  {p.options.map((o) => (
                    <article key={o.id}>
                      <span>
                        {locale === "vi" ? "LỰA CHỌN MẪU" : "SAMPLE OPTION"}
                      </span>
                      <h3>{text(o.title, locale)}</h3>
                      <p>
                        <Users size={13} />
                        {locale === "vi"
                          ? `Tối đa ${o.capacity} khách`
                          : `Up to ${o.capacity} guests`}
                      </p>
                      <strong>{money(o.price, locale)}</strong>
                      <small>/ {text(p.unit, locale)}</small>
                      <a href="#request">
                        {locale === "vi"
                          ? "Chọn trong yêu cầu demo"
                          : "Choose in demo request"}
                        <ArrowRight size={13} />
                      </a>
                    </article>
                  ))}
                </div>
              </section>
            )}
            {p.amenities.length > 0 && (
              <section>
                <p className={styles.kicker}>
                  {locale === "vi" ? "THÔNG TIN THÊM" : "THE LITTLE DETAILS"}
                </p>
                <h2>
                  {p.service === "homestays"
                    ? locale === "vi"
                      ? "Tiện nghi minh họa"
                      : "Illustrative amenities"
                    : locale === "vi"
                      ? "Thiết bị & thông số mẫu"
                      : "Sample equipment & specifications"}
                </h2>
                <ul className={styles.amenities}>
                  {p.amenities.map((a) => (
                    <li key={a.en}>
                      <Check size={15} />
                      {text(a, locale)}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <section id="included">
              <p className={styles.kicker}>
                {locale === "vi"
                  ? "RÕ RÀNG TRONG TỪNG LỰA CHỌN"
                  : "KNOW WHAT IS INCLUDED"}
              </p>
              <h2>
                {locale === "vi"
                  ? "Bao gồm & không bao gồm"
                  : "Inclusions & exclusions"}
              </h2>
              <div className={styles.inclusions}>
                <div>
                  <h3>
                    {locale === "vi"
                      ? "Bao gồm trong mẫu"
                      : "Included in the sample"}
                  </h3>
                  <ul>
                    {p.inclusions.map((v) => (
                      <li key={v.en}>
                        <Check size={14} />
                        {text(v, locale)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>
                    {locale === "vi"
                      ? "Không bao gồm / cần xác nhận"
                      : "Excluded / requires confirmation"}
                  </h3>
                  <ul>
                    {p.exclusions.map((v) => (
                      <li key={v.en}>
                        <X size={14} />
                        {text(v, locale)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
            <section>
              <h2>
                {locale === "vi"
                  ? "Trước khi tạo yêu cầu"
                  : "Before creating a request"}
              </h2>
              <div className={styles.faq}>
                <details>
                  <summary>
                    {locale === "vi"
                      ? "Tạo yêu cầu có nghĩa là đã đặt chỗ?"
                      : "Does creating a request reserve a place?"}
                  </summary>
                  <p>
                    {locale === "vi"
                      ? "Không. Yêu cầu demo chỉ lưu trong trình duyệt này, không gửi nhân viên hay nhà cung cấp và không giữ chỗ."
                      : "No. A demo request is saved only in this browser, not sent to staff or suppliers, and holds no inventory."}
                  </p>
                </details>
                <details>
                  <summary>
                    {locale === "vi"
                      ? "Giá cuối cùng và khả dụng sẽ được xác nhận thế nào?"
                      : "How will final price and availability be confirmed?"}
                  </summary>
                  <p>
                    {locale === "vi"
                      ? "Khi dịch vụ thật được triển khai, nhân viên sẽ kiểm tra với nhà cung cấp rồi xác nhận thủ công. Hệ thống hiện chưa có kết nối này."
                      : "When a live service is implemented, staff will check with suppliers and confirm manually. This system has no such connection yet."}
                  </p>
                </details>
                <details>
                  <summary>
                    {locale === "vi"
                      ? "Có cần thanh toán trực tuyến?"
                      : "Is online payment required?"}
                  </summary>
                  <p>
                    {locale === "vi"
                      ? "Không có thanh toán trực tuyến. Không nhập thông tin thẻ, giấy tờ, số điện thoại hay dữ liệu cá nhân vào bản demo."
                      : "There is no online payment. Do not enter card, identity, phone or personal information into this demo."}
                  </p>
                </details>
              </div>
              <Link
                className={styles.policyLink}
                href={pathFor("/booking-policy", locale)}
              >
                {locale === "vi"
                  ? "Đọc chính sách yêu cầu đặt chỗ"
                  : "Read the booking request policy"}
                <ArrowRight size={14} />
              </Link>
            </section>
          </div>
          <aside className={styles.booking} id="request">
            <BookingRequest key={p.id} product={p} locale={locale} />
          </aside>
        </div>
        {related.length > 0 && (
          <section className={styles.related}>
            <div>
              <p className={styles.kicker}>
                {locale === "vi"
                  ? "THÊM MỘT LỰA CHỌN"
                  : "ANOTHER WAY TO TRAVEL"}
              </p>
              <h2>
                {locale === "vi" ? "Cùng bạn lên kế hoạch" : "Keep exploring"}
              </h2>
            </div>
            <div className={styles.relatedGrid}>
              {related.map((v) => (
                <CatalogCard key={v.id} product={v} locale={locale} />
              ))}
            </div>
          </section>
        )}
        <Link className={styles.back} href={pathFor(`/${p.service}`, locale)}>
          <ArrowLeft size={15} />
          {locale === "vi" ? "Quay lại danh sách" : "Back to listing"}
        </Link>
        <dialog
          ref={gallery}
          className={styles.lightbox}
          aria-label={
            locale === "vi" ? "Bộ ảnh minh họa" : "Illustrative image gallery"
          }
        >
          <div className={styles.lightboxTop}>
            <p>
              {galleryIndex + 1} / {images.length} ·{" "}
              {locale === "vi" ? "Ảnh minh họa" : "Illustrative images"}
            </p>
            <button
              type="button"
              onClick={() => gallery.current?.close()}
              aria-label={locale === "vi" ? "Đóng bộ ảnh" : "Close gallery"}
            >
              <X size={23} />
            </button>
          </div>
          <div className={styles.lightboxImage}>
            <Image
              src={images[galleryIndex]}
              fill
              alt={
                locale === "vi"
                  ? "Phong cảnh / minh họa cho bản mẫu Hà Giang"
                  : "Landscape / illustration for the Ha Giang demo"
              }
              sizes="90vw"
            />
          </div>
          <div className={styles.galleryControls}>
            <button
              type="button"
              onClick={() =>
                setGalleryIndex((v) => (v - 1 + images.length) % images.length)
              }
              aria-label={locale === "vi" ? "Ảnh trước" : "Previous image"}
            >
              <ArrowLeft size={20} />
            </button>
            <p>
              {locale === "vi"
                ? "Dùng phím mũi tên để chuyển ảnh; Esc để đóng."
                : "Use arrow keys to navigate; Escape to close."}
            </p>
            <button
              type="button"
              onClick={() => setGalleryIndex((v) => (v + 1) % images.length)}
              aria-label={locale === "vi" ? "Ảnh sau" : "Next image"}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </dialog>
      </div>
    </div>
  );
}
