"use client";
import Link from "next/link";

import { useRef, useState } from "react";
import { ArrowUpRight, Database, ShieldCheck } from "lucide-react";
import { publicCatalog as catalog, providers, services } from "@/lib/travel/catalog";
import { money, pathFor, text } from "@/lib/travel/i18n";
import type { Locale } from "@/lib/travel/types";
import { choose, issueLabel, statusLabel } from "@/lib/demo/copy";
import {
  DemoError,
  today,
  transitions,
  type DemoStatus,
} from "@/lib/demo/repository";
import { browserRepository, useDemoBookings } from "@/lib/demo/use-demo";
import { DemoBookingSummary } from "./BookingLookup";
import styles from "./Booking.module.css";

export function DemoAdmin({ locale }: { locale: Locale }) {
  const t = (vi: string, en: string) => choose(locale, vi, en);
  const { bookings, warning, ready } = useDemoBookings();
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [service, setService] = useState("all");
  const [ownership, setOwnership] = useState("all");
  const [message, setMessage] = useState("");
  const [canClear, setCanClear] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs = [
    t("Yêu cầu", "requests"),
    t("Dịch vụ", "products"),
    t("Nhà cung cấp", "suppliers"),
  ];
  const query = search.toLocaleLowerCase();
  const requests = [...bookings].reverse().filter(
    (b) =>
      (status === "all" || b.status === status) &&
      (b.reference.toLowerCase().includes(query) ||
        b.items.some((i) =>
          text(catalog.find((p) => p.id === i.productId)!.title, locale)
            .toLowerCase()
            .includes(query),
        )),
  );
  const products = catalog.filter(
    (p) =>
      (service === "all" || p.service === service) &&
      (text(p.title, locale).toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query)),
  );
  const suppliers = providers.filter(
    (p) =>
      (ownership === "all" || p.ownership === ownership) &&
      (text(p.name, locale).toLowerCase().includes(query) ||
        p.id.includes(query)),
  );
  function act(action: () => void, success: string) {
    try {
      action();
      setMessage(success);
    } catch (cause) {
      setMessage(
        issueLabel(cause instanceof DemoError ? cause.code : "unknown", locale),
      );
    }
  }
  function seed() {
    const product = catalog.find((p) => p.service === "tours") ?? catalog[0];
    if (!product) return;
    act(
      () => {
        browserRepository().create({
          locale,
          traveler: "solo",
          items: [
            {
              productId: product.id,
              optionId: product.options[0]?.id ?? "",
              quantity: 1,
              startDate: today(7),
              endDate: "",
              tripType: "one-way",
              routeId: product.schedules[0]?.id ?? "",
              pickupMode: "office",
              pickupId: "ha-giang-center",
              dropoffId: "dong-van-center",
            },
          ],
        });
      },
      t(
        "Đã tạo một yêu cầu hoàn toàn để thử xử lý.",
        "Created one fully request for processing.",
      ),
    );
  }
  return (
    <div className={styles.page}>
      <p className={`${styles.eyebrow} page-in`}>QUẢN LÝ KẾ HOẠCH</p>
      <h1 className="page-in page-in-1">
        {t("Bàn điều hành", "operations desk")}
      </h1>
      <p className="page-in page-in-2">
        {t(
          "Thử quy trình xử lý yêu cầu thủ công với dữ liệu. Đây không phải trang quản trị thương mại; không kết nối nhân viên, khách hàng, đối tác hay hệ thống xe.",
          "Explore a manual request workflow using data. This is not a commercial admin system and connects to no staff, customers, suppliers or bus inventory.",
        )}
      </p>
      <p className={`${styles.notice} page-in page-in-2`}>
        <ShieldCheck size={17} aria-hidden="true" />{" "}
        {t(
          "Không có dữ liệu khách hàng thật hay bảo vệ đăng nhập trong trang web. Chỉ dùng các lựa chọn. Trước vận hành thật cần xác thực, phân quyền và cơ sở dữ liệu máy chủ.",
          "This has no real customer data or login protection. Use presets only. Live operations require authentication, authorization and a server database.",
        )}
      </p>
      <div className={`${styles.stats} page-in page-in-3`}>
        <div className={styles.stat}>
          <strong>{bookings.length}</strong>
          <span>{t("Yêu cầu cục bộ", "Local requests")}</span>
        </div>
        <div className={styles.stat}>
          <strong>{catalog.length}</strong>
          <span>{t("Dịch vụ", "products")}</span>
        </div>
        <div className={styles.stat}>
          <strong>{providers.length}</strong>
          <span>{t("Đối tác", "suppliers")}</span>
        </div>
      </div>
      <div
        className={`${styles.tabs} page-in page-in-4`}
        role="tablist"
        aria-label={t("Các khu vực", "workspace sections")}
      >
        {tabs.map((label, index) => (
          <button
            key={index}
            type="button"
            role="tab"
            id={`demo-tab-${index}`}
            aria-controls="demo-panel"
            aria-selected={tab === index}
            tabIndex={tab === index ? 0 : -1}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            onClick={() => {
              setTab(index);
              setSearch("");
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
                    ? 2
                    : (index + (event.key === "ArrowRight" ? 1 : -1) + 3) % 3;
              setTab(next);
              setSearch("");
              tabRefs.current[next]?.focus();
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {warning && (
        <p className={styles.error} role="alert">
          {warning === "storage-unavailable"
            ? issueLabel("storage-unavailable", locale)
            : t(
                "Đã bỏ qua dữ liệu bị lỗi. Các yêu cầu hợp lệ vẫn có thể xem; xóa để bắt đầu lại nếu cần.",
                "Corrupt records were ignored. Valid requests remain visible; clear the to start fresh if needed.",
              )}
        </p>
      )}
      {message && (
        <p className={styles.notice} role="status">
          {message}
        </p>
      )}
      <section
        id="demo-panel"
        role="tabpanel"
        aria-labelledby={`demo-tab-${tab}`}
      >
        <div className={styles.filters}>
          <label className={styles.field}>
            {t("Tìm trong danh sách", "Search this list")}
            <input
              className={styles.filter}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={
                tab === 0
                  ? "DEMO-…"
                  : t("Tên hoặc địa điểm", "name or destination")
              }
            />
          </label>
          {tab === 0 ? (
            <label className={styles.field}>
              {t("Trạng thái", "status")}
              <select
                className={styles.filter}
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                <option value="all">
                  {t("Tất cả trạng thái", "All statuses")}
                </option>
                {(Object.keys(transitions) as DemoStatus[]).map((s) => (
                  <option key={s} value={s}>
                    {statusLabel(s, locale)}
                  </option>
                ))}
              </select>
            </label>
          ) : tab === 1 ? (
            <label className={styles.field}>
              {t("Loại dịch vụ", "Service category")}
              <select
                className={styles.filter}
                value={service}
                onChange={(event) => setService(event.target.value)}
              >
                <option value="all">
                  {t("Tất cả dịch vụ", "All services")}
                </option>
                {services.map((s) => (
                  <option key={s.key} value={s.key}>
                    {text(s.title, locale)}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label className={styles.field}>
              {t("Mô hình cung cấp", "Provider ownership")}
              <select
                className={styles.filter}
                value={ownership}
                onChange={(event) => setOwnership(event.target.value)}
              >
                <option value="all">
                  {t("Tất cả mô hình", "All ownership types")}
                </option>
                <option value="partner">
                  {t("Đối tác cung cấp", "Partner supplied")}
                </option>
                <option value="direct">
                  {t("Tự vận hành", "Direct operation · synthetic")}
                </option>
              </select>
            </label>
          )}
        </div>
        {tab === 0 ? (
          <>
            <div className={styles.actions}>
              <button className={styles.secondary} type="button" onClick={seed}>
                <Database size={15} aria-hidden="true" />
                {t("Tạo một yêu cầu", "Create a request")}
              </button>
              <Link
                className={styles.secondary}
                href={pathFor("/booking-lookup", locale)}
              >
                {t("Mở tra cứu", "Open lookup")}
              </Link>
            </div>
            <p className={styles.small}>
              {t(
                "Luồng: mới → đang xem xét → chấp nhận/từ chối. Có thể hủy theo trạng thái. Chấp nhận trong không phải xác nhận dịch vụ thật.",
                "flow: submitted → under review → accepted/declined. Cancellation is available for eligible states. acceptance is not a real service confirmation.",
              )}
            </p>
            {!ready ? (
              <p role="status">{t("Đang đọc…", "Loading local…")}</p>
            ) : requests.length ? (
              <div className={styles.list}>
                {requests.map((b) => (
                  <article className={styles.request} key={b.reference}>
                    <div>
                      <span className={styles.badge}>
                        {statusLabel(b.status, locale)}
                      </span>
                      <h3>{b.reference}</h3>
                      <p>
                        {b.items
                          .map((i) => {
                            const p = catalog.find((p) => p.id === i.productId);
                            return p ? text(p.title, locale) : i.productId;
                          })
                          .join(" + ")}
                      </p>
                      <p>
                        {b.items[0].startDate} · {money(b.total, locale)}
                      </p>
                      <details>
                        <summary>
                          {t(
                            "Xem chi tiết yêu cầu",
                            "View request details",
                          )}
                        </summary>
                        <DemoBookingSummary booking={b} locale={locale} />
                      </details>
                    </div>
                    <div className={styles.requestSide}>
                      {transitions[b.status].length ? (
                        <form
                          className={styles.form}
                          onSubmit={(event) => {
                            event.preventDefault();
                            const value = new FormData(event.currentTarget).get(
                              "next-status",
                            ) as DemoStatus;
                            act(
                              () => {
                                browserRepository().transition(
                                  b.reference,
                                  value,
                                );
                              },
                              t(
                                "Đã cập nhật trạng thái, không gửi thông báo.",
                                "status updated. No notification was sent.",
                              ),
                            );
                          }}
                        >
                          <label className={styles.field}>
                            {t("Chuyển trạng thái", "Next status")}
                            <select
                              key={b.status}
                              name="next-status"
                              aria-label={`${t("Trạng thái mới cho", "New status for")} ${b.reference}`}
                            >
                              {transitions[b.status].map((s) => (
                                <option value={s} key={s}>
                                  {statusLabel(s, locale)}
                                </option>
                              ))}
                            </select>
                          </label>
                          <button className={styles.submit} type="submit">
                            {t("Áp dụng trong", "Apply in")}
                          </button>
                        </form>
                      ) : (
                        <p className={styles.small}>
                          {t(
                            "Đã kết thúc luồng",
                            "workflow complete",
                          )}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className={styles.empty}>
                <h3>
                  {t("Chưa có yêu cầu phù hợp", "No matching requests")}
                </h3>
                <p>
                  {t(
                    "Thử tạo yêu cầu từ trang dịch vụ hoặc dùng nút dữ liệu ở trên.",
                    "Create a request from a service detail page, or use the synthetic-data button above.",
                  )}
                </p>
                <Link className={styles.submit} href={pathFor("/combos", locale)}>
                  {t("Xem combo", "Browse combos")}
                </Link>
              </div>
            )}
          </>
        ) : tab === 1 ? (
          <>
            <p className={styles.small}>
              {t(
                "Danh mục chỉ đọc. Dữ liệu giá/sức chứa chưa được nhà cung cấp xác minh; không phải tồn kho trực tiếp.",
                "Read-only catalog. Prices and capacity are not supplier-verified and are not live inventory.",
              )}
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>{t("Dịch vụ", "Product")}</th>
                    <th>{t("Nhà cung cấp", "Supplier")}</th>
                    <th>{t("Giá từ", "price from")}</th>
                    <th>{t("Sức chứa", "capacity")}</th>
                    <th>{t("Chi tiết", "Details")}</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <strong>{text(p.title, locale)}</strong>
                        <br />
                        {p.location}
                      </td>
                      <td>
                        {text(
                          providers.find((s) => s.id === p.providerId)!.name,
                          locale,
                        )}
                      </td>
                      <td>
                        {money(p.price, locale)} / {text(p.unit, locale)}
                      </td>
                      <td>{p.capacity}</td>
                      <td>
                        <Link
                          className={styles.adminLink}
                          href={pathFor(`/${p.service}/${p.slug}`, locale)}
                        >
                          {t("Mở dịch vụ", "Open product")}{" "}
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!products.length && (
              <p className={styles.empty}>
                {t(
                  "Không có dịch vụ phù hợp.",
                  "No matching products.",
                )}
              </p>
            )}
          </>
        ) : (
          <>
            <p className={styles.small}>
              {t(
                "Các hồ sơ này hoàn toàn. Mối quan hệ chiến lược thực tế với Thuận Thực không phải kết nối tồn kho hay xác minh lịch xe.",
                "These supplier records are synthetic. The real strategic relationship with Thuận Thực does not imply an inventory connection or verified bus schedules.",
              )}
            </p>
            <div className={styles.list}>
              {suppliers.map((p) => (
                <article className={styles.request} key={p.id}>
                  <div>
                    <span className={styles.badge}>
                      {p.ownership === "partner"
                        ? t("Đối tác", "Partner ·")
                        : t("Tự vận hành", "Direct · synthetic")}
                    </span>
                    <h3>{text(p.name, locale)}</h3>
                    <p>{text(p.description, locale)}</p>
                    <details>
                      <summary>
                        {t("Dịch vụ liên quan", "Related services")}
                      </summary>
                      {catalog
                        .filter((item) => item.providerId === p.id)
                        .map((item) => (
                          <p key={item.id}>
                            <Link
                              className={styles.adminLink}
                              href={pathFor(
                                `/${item.service}/${item.slug}`,
                                locale,
                              )}
                            >
                              {text(item.title, locale)}
                            </Link>
                          </p>
                        ))}
                    </details>
                  </div>
                  <span className={styles.small}>
                    {catalog.filter((item) => item.providerId === p.id).length}{" "}
                    {t("dịch vụ", "products")}
                  </span>
                </article>
              ))}
            </div>
            {!suppliers.length && (
              <p className={styles.empty}>
                {t(
                  "Không có nhà cung cấp phù hợp.",
                  "No matching suppliers.",
                )}
              </p>
            )}
          </>
        )}
      </section>
      <details className={`${styles.box} ${styles.storage}`}>
        <summary>
          {t(
            "Quản lý bộ nhớ trên máy này",
            "Manage this device's storage",
          )}
        </summary>
        <p className={styles.small}>
          {t(
            "Xóa toàn bộ yêu cầu trong trình duyệt này. Không tác động dữ liệu nào trên máy chủ vì không có máy chủ đặt chỗ.",
            "Remove all requests in this browser. No server data is affected because this has no booking server.",
          )}
        </p>
        <label className={styles.check}>
          <input
            type="checkbox"
            checked={canClear}
            onChange={(event) => setCanClear(event.target.checked)}
          />
          {t(
            "Tôi muốn xóa dữ liệu trên thiết bị",
            "I want to clear local data",
          )}
        </label>
        <div className={styles.actions}>
          <button
            className={styles.danger}
            type="button"
            disabled={!canClear}
            onClick={() =>
              act(
                () => {
                  browserRepository().clear();
                  setCanClear(false);
                },
                t(
                  "Đã xóa dữ liệu trên máy này.",
                  "Local data cleared.",
                ),
              )
            }
          >
            {t("Xóa dữ liệu", "Clear data")}
          </button>
        </div>
      </details>
    </div>
  );
}
