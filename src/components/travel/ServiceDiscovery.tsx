"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock3, MapPin } from "lucide-react";
import { catalog } from "@/lib/travel/catalog";
import { text, pathFor, money } from "@/lib/travel/i18n";
import type { Locale, ServiceKey } from "@/lib/travel/types";
import styles from "./ServiceDiscovery.module.css";
export type PlanningChoices = {
  mode: string;
  pickup: string;
  view: string;
  budget: string;
  amenity: string;
  destination: string;
};
export const initialPlanning: PlanningChoices = {
  mode: "one-way",
  pickup: "office",
  view: "properties",
  budget: "all",
  amenity: "",
  destination: "",
};
export function ServiceDiscovery({
  service,
  locale,
  choice,
  onChange,
  date,
  end,
}: {
  service: ServiceKey;
  locale: Locale;
  choice: PlanningChoices;
  onChange: (v: PlanningChoices) => void;
  date: string;
  end: string;
}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const update = (key: keyof PlanningChoices, value: string) =>
    onChange({ ...choice, [key]: value });
  const checkin = (() => {
    if (!date) return "";
    const d = new Date(`${date}T12:00:00`);
    if (!Number.isFinite(d.getTime())) return "";
    if (choice.mode !== "morning") d.setDate(d.getDate() + 1);
    return d.toLocaleDateString(locale === "vi" ? "vi-VN" : "en-GB");
  })();
  const modes =
    service === "bus-tickets"
      ? [
          ["one-way", t("Một chiều", "One way")],
          ["round-trip", t("Khứ hồi", "Round trip")],
        ]
      : service === "transfers" || service === "easy-riders"
        ? [
            ["one-way", t("Theo chặng", "Point to point")],
            ["day-hire", t("Trọn ngày", "Day hire")],
            ["round-trip", t("Khứ hồi", "Round trip")],
          ]
        : service === "combos"
          ? [
              [
                "night",
                t("Xe đêm · nhận phòng hôm sau", "Night bus · stay next day"),
              ],
              [
                "morning",
                t("Xe sáng · đến trong ngày", "Morning bus · arrive same day"),
              ],
            ]
          : [];
  return (
    <div className={styles.discovery} data-discovery={service}>
      {!!modes.length && (
        <div
          className={styles.segmented}
          role="group"
          aria-label={t("Chế độ hành trình", "Journey planning mode")}
        >
          {modes.map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={
                choice.mode === key ||
                (choice.mode === "one-way" && key === "night")
              }
              onClick={() => update("mode", key)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {service === "motorbike-rentals" && (
        <div
          className={styles.segmented}
          role="group"
          aria-label={t("Cách nhận xe", "Pickup mode")}
        >
          {[
            ["office", t("Nhận tại điểm mẫu", "Collect at demo office")],
            [
              "demo-hotel",
              t("Giao khách sạn giả lập", "Synthetic hotel delivery"),
            ],
          ].map(([key, label]) => (
            <button
              type="button"
              aria-pressed={choice.pickup === key}
              key={key}
              onClick={() => update("pickup", key)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {service === "homestays" && (
        <div
          className={styles.segmented}
          role="group"
          aria-label={t("Cách xem lưu trú", "Stay view")}
        >
          {[
            ["properties", t("Theo nơi ở", "Properties")],
            ["rooms", t("Theo loại phòng", "Room types")],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={choice.view === key}
              onClick={() => update("view", key)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className={styles.refinements}>
        {["homestays", "combos"].includes(service) && (
          <label>
            {t("Ngân sách giá từ", "Starting-price budget")}
            <select
              aria-label={t("Ngân sách giá từ", "Starting-price budget")}
              value={choice.budget}
              onChange={(e) => update("budget", e.target.value)}
            >
              <option value="all">{t("Mọi mức giá", "Any budget")}</option>
              <option value={service === "homestays" ? "800000" : "2500000"}>
                {t("Lựa chọn tiết kiệm", "Lower sample prices")}
              </option>
            </select>
          </label>
        )}
        {service === "homestays" && (
          <label>
            {t("Tiện nghi", "Amenities")}
            <select
              aria-label={t("Tiện nghi", "Amenities")}
              value={choice.amenity}
              onChange={(e) => update("amenity", e.target.value)}
            >
              <option value="">{t("Tất cả tiện nghi", "All amenities")}</option>
              {[
                ...new Map(
                  catalog
                    .filter((p) => p.service === service)
                    .flatMap((p) => p.amenities)
                    .map((a) => [a.en, a]),
                ).values(),
              ].map((a) => (
                <option key={a.en} value={a.en}>
                  {text(a, locale)}
                </option>
              ))}
            </select>
          </label>
        )}
        {["transfers", "easy-riders"].includes(service) && (
          <label>
            {t("Điểm đến gợi ý", "Destination preference")}
            <select
              aria-label={t("Điểm đến gợi ý", "Destination preference")}
              value={choice.destination}
              onChange={(e) => update("destination", e.target.value)}
            >
              <option value="">{t("Mọi điểm đến", "Any destination")}</option>
              {[
                ...new Set(
                  catalog
                    .filter((p) => p.service === service)
                    .map((p) => p.location),
                ),
              ].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      {(service === "combos" ||
        choice.mode === "round-trip" ||
        choice.mode === "day-hire") && (
        <ol
          className={styles.planningLine}
          aria-label={t("Kế hoạch hành trình mẫu", "Sample journey plan")}
        >
          <li>
            <span>01</span>
            <div>
              <small>{t("Khởi hành", "Departure")}</small>
              <strong>{date || t("Chọn ngày đi", "Choose a date")}</strong>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <small>
                {service === "combos"
                  ? t("Nhận phòng dự kiến", "Proposed check-in")
                  : t("Cách di chuyển", "Travel mode")}
              </small>
              <strong>
                {service === "combos"
                  ? choice.mode === "morning"
                    ? `${t("Trong ngày", "Same day")} ${checkin}`
                    : `${t("Sáng hôm sau", "Next morning")} ${checkin}`
                  : choice.mode === "day-hire"
                    ? t("Một ngày · chưa chốt giờ", "Day hire · time to agree")
                    : t("Khứ hồi", "Round trip")}
              </strong>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <small>{t("Kết thúc / trở về", "Finish / return")}</small>
              <strong>{end || t("Chưa chọn ngày", "Date to choose")}</strong>
            </div>
          </li>
        </ol>
      )}
    </div>
  );
}
const content: Record<
  ServiceKey,
  {
    title: [string, string];
    intro: [string, string];
    steps: [string, string][];
    faq: [string, string, string, string][];
  }
> = {
  tours: {
    title: [
      "Một vòng cao nguyên. Nhiều cách để đi.",
      "One loop. More than one way to travel.",
    ],
    intro: [
      "Ba ngày để chạm những cung đường nổi bật, hoặc thêm một ngày để dành nhiều thời gian cho bản làng. Chọn gói phù hợp thay vì chạy theo số điểm dừng.",
      "Three days for the essential roads, or an extra day to linger in villages. Choose a pace rather than a checklist.",
    ],
    steps: [
      ["Hà Giang · Quản Bạ", "Ha Giang · Quan Ba"],
      ["Đồng Văn · Mã Pí Lèng", "Dong Van · Ma Pi Leng"],
      ["Du Già · Trở về", "Du Gia · Return"],
    ],
    faq: [
      [
        "3N2Đ hay 4N3Đ?",
        "3D2N or 4D3N?",
        "Hai lịch trình mẫu có nhịp dừng khác nhau. Mở chi tiết để so sánh ngày đi, nơi ở và các mục bao gồm. Chưa có lịch khởi hành thật được xác nhận.",
        "The sample itineraries have different pacing. Open the details to compare days, stays and inclusions. No live departure is confirmed.",
      ],
      [
        "Tự lái hay đi cùng Easy Rider?",
        "Self-ride or Easy Rider?",
        "Có thể xem gói có người lái tại trang Easy Rider. Điều kiện giấy phép, bảo hiểm và năng lực lái cần được xác minh trước chuyến thật.",
        "Explore driver-led packages on the Easy Rider page. Licence, insurance and riding suitability must be verified before real travel.",
      ],
    ],
  },
  "bus-tickets": {
    title: [
      "Từ phố lên cao nguyên, theo nhịp của bạn.",
      "From the city to the highlands.",
    ],
    intro: [
      "So sánh cabin và limousine theo chặng, giờ và hạng dịch vụ. Các giờ dưới đây hoàn toàn là ví dụ; không đại diện lịch vận hành Thuận Thực.",
      "Compare cabin and limousine examples by route, time and class. Times below are illustrative, not Thuận Thực operating schedules.",
    ],
    steps: [
      ["Chọn điểm đón", "Choose pickup"],
      ["So sánh chuyến & hạng xe", "Compare departures & classes"],
      ["Yêu cầu kiểm tra thủ công", "Request manual review"],
    ],
    faq: [
      [
        "Cabin và limousine khác nhau thế nào?",
        "Cabin or limousine?",
        "Hai hạng mẫu giúp so sánh cách nghỉ và sức chứa. Thông số xe, hành lý và chỗ ngồi cần xác minh với đơn vị vận hành khi đặt thật.",
        "The sample classes illustrate resting space and capacity. Fleet specifications, luggage and seating need operator verification.",
      ],
      [
        "Khứ hồi có giữ chỗ cả hai chiều không?",
        "Does a return request reserve both legs?",
        "Không. Chọn khứ hồi chỉ chuẩn bị ngày và phép tính mẫu. Chưa có ghế được giữ, chưa gửi cho nhân viên.",
        "No. Return mode prepares dates and illustrative pricing only. No seat is held and nothing is sent to staff.",
      ],
    ],
  },
  homestays: {
    title: [
      "Chọn một hiên nhà, không chỉ một chiếc giường.",
      "Find a place to stay a little longer.",
    ],
    intro: [
      "Phòng riêng và không gian gia đình, bữa sáng và khoảng sân nhỏ. So sánh tiện nghi, loại phòng và giá theo đêm trước khi lựa chọn.",
      "Private rooms, family spaces and quiet terraces. Compare amenities, room types and per-night sample prices.",
    ],
    steps: [
      ["Chọn bản làng", "Choose your setting"],
      ["Chọn loại phòng", "Find your room"],
      ["Dự kiến số đêm", "Plan your nights"],
    ],
    faq: [
      [
        "Ảnh có phải phòng thực tế không?",
        "Are these real room photographs?",
        "Không. Chỉ dùng phong cảnh có giấy phép và minh họa nguyên bản. Cần bộ ảnh và thông tin cơ sở được duyệt trước khi mở bán thật.",
        "No. These are licensed landscapes and original illustrations. Approved property photographs and information are needed before live sales.",
      ],
      [
        "Giá tính theo phòng hay khách?",
        "Is the price per room or guest?",
        "Các lựa chọn lưu trú mẫu tính theo phòng mỗi đêm. Biểu mẫu chi tiết hiển thị loại phòng và sức chứa minh họa.",
        "Sample stays are priced per room per night. The detail form shows room type and illustrative occupancy.",
      ],
    ],
  },
  "motorbike-rentals": {
    title: [
      "Chiếc xe phù hợp làm chuyến đi nhẹ hơn.",
      "The right bike changes the journey.",
    ],
    intro: [
      "So sánh xe số và xe côn, số ngày và cách nhận xe. Dành thời gian kiểm tra chiếc xe thật cùng đơn vị cho thuê trước khi lên đường.",
      "Compare semi-automatic and manual bikes, rental days and pickup modes. Inspect the actual vehicle with the provider before setting off.",
    ],
    steps: [
      ["Chọn dòng xe", "Compare motorcycles"],
      ["Nhận & kiểm tra xe", "Collect & inspect"],
      ["Trả xe theo thỏa thuận", "Return as agreed"],
    ],
    faq: [
      [
        "Giá mẫu đã bao gồm bảo hiểm chưa?",
        "Does the sample price include insurance?",
        "Không có cam kết bảo hiểm hay mức đặt cọc thật. Kiểm tra mục bao gồm và xác minh hợp đồng thuê trước chuyến thực tế.",
        "No real insurance or deposit arrangement is promised. Review inclusions and verify the rental agreement before real travel.",
      ],
      [
        "Có giao xe đến khách sạn không?",
        "Can a bike be delivered to a hotel?",
        "Có chế độ khách sạn giả lập để thử luồng chọn. Không thu địa chỉ thật và chưa có dịch vụ giao xe được xác nhận.",
        "A synthetic hotel mode demonstrates the choice. No real address is collected or delivery service confirmed.",
      ],
    ],
  },
  "easy-riders": {
    title: [
      "Người hiểu cung đường. Bạn giữ những khoảnh khắc.",
      "A local knows the road. You keep the memories.",
    ],
    intro: [
      "Gói một ngày hoặc hành trình nhiều ngày với người lái mẫu. Xem thời lượng, địa điểm và quy mô nhóm trước khi lên kế hoạch.",
      "A day out or a multi-day route with a sample local driver. Compare duration, destinations and group sizes.",
    ],
    steps: [
      ["Gặp tại điểm hẹn", "Meet your driver"],
      ["Khám phá theo nhịp nhóm", "Travel at your pace"],
      ["Dừng lại khi muốn nhớ lâu", "Make time to remember"],
    ],
    faq: [
      [
        "Tôi có cần tự lái không?",
        "Do I need to ride myself?",
        "Gói Easy Rider mô tả hành trình có người lái. Chưa có người lái được phân công trong bản demo; năng lực và điều kiện cần xác minh khi vận hành.",
        "Easy Rider describes a driver-led journey. No driver is assigned in the demo; suitability and terms need verification before live operation.",
      ],
      [
        "Có đi theo nhóm được không?",
        "Can a group travel together?",
        "Có số khách và sức chứa mẫu trong từng gói. Mỗi yêu cầu vẫn cần kiểm tra thực tế với nhà cung cấp; không mặc định đủ xe và lái xe.",
        "Each package lists sample group capacity. A real provider must check the required drivers and vehicles.",
      ],
    ],
  },
  transfers: {
    title: [
      "Một điểm hẹn rõ ràng. Một chặng đi thảnh thơi.",
      "A clear meeting point. A calmer journey.",
    ],
    intro: [
      "So sánh xe riêng theo tuyến và sức chứa; chuẩn bị chiều đi, chiều về hoặc nhu cầu trọn ngày để nhân viên kiểm tra khi vận hành thật.",
      "Compare private vehicles by route and capacity, planning one way, return or day-hire needs for future manual review.",
    ],
    steps: [
      ["Điểm đón rõ ràng", "Agree on pickup"],
      ["Xe phù hợp với nhóm", "A vehicle for your group"],
      ["Kết nối đúng hành trình", "Connect your journey"],
    ],
    faq: [
      [
        "Giá tính theo người hay chuyến?",
        "Is pricing per person or vehicle?",
        "Giá mẫu xe đưa đón tính theo xe/chuyến. Số xe và chế độ khứ hồi thay đổi phép tính minh họa trong form.",
        "Sample transfer pricing is per vehicle per trip. Vehicle quantity and return mode change the illustrative calculation.",
      ],
      [
        "Trọn ngày có giá cố định không?",
        "Is day hire a fixed price?",
        "Chưa có bảng giá trọn ngày thật. Chế độ này ghi nhận ý định lên kế hoạch; báo giá và thời lượng phải được xác nhận riêng, không tính là giữ chỗ.",
        "There is no approved day-hire tariff. The mode records a planning preference; a price and duration must be separately agreed.",
      ],
    ],
  },
  combos: {
    title: [
      "Đừng ghép những khoảng chờ. Ghép một chuyến đi.",
      "Bring the journey together, not the waiting.",
    ],
    intro: [
      "Chuẩn bị xe, nơi ở và tour trong cùng một kế hoạch. Xem những gì đã có trong gói trước khi thêm thành phần bổ sung để tránh trùng lặp.",
      "Plan transport, stays and a tour together. Check the base package before adding extra components to avoid duplicates.",
    ],
    steps: [
      ["Xe đến cao nguyên", "Arrive in the highlands"],
      ["Nghỉ lại tại bản làng", "Settle into a local stay"],
      ["Bắt đầu hành trình", "Begin your loop"],
    ],
    faq: [
      [
        "Thêm dịch vụ có thay thế phần trong combo không?",
        "Do add-ons replace base inclusions?",
        "Không. Add-on hiện được cộng thêm vào combo mẫu. Xem kỹ danh sách bao gồm và tổng tiền; đây chưa phải công cụ tối ưu báo giá thật.",
        "No. Current add-ons are additional to the sample combo. Review inclusions and totals; this is not a live quote optimiser.",
      ],
      [
        "Xe đêm và xe sáng khác nhau thế nào?",
        "Night bus or morning bus?",
        "Lựa chọn giúp hình dung ngày nhận phòng và thời gian kết nối. Chưa có lịch xe hay giờ phòng được giữ theo lựa chọn này.",
        "The choice helps plan a check-in day and connections. No bus schedule or room time is reserved by selecting it.",
      ],
    ],
  },
};
export function ServiceSupport({
  service,
  locale,
}: {
  service: ServiceKey;
  locale: Locale;
}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const c = content[service];
  const inventory = catalog.filter((p) => p.service === service);
  const [returning, setReturning] = useState(false);
  const sampleStops: [string, string][] =
    service === "bus-tickets"
      ? [
          ["Hà Nội · điểm đón mẫu", "Hanoi · sample pickup"],
          ["Nội Bài · điểm dừng mẫu", "Noi Bai · sample stop"],
          ["Hà Giang · điểm đến mẫu", "Ha Giang · sample arrival"],
        ]
      : service === "transfers"
        ? [
            ["Nội Bài · ví dụ điểm đón", "Noi Bai · sample pickup"],
            ["Dừng nghỉ theo thỏa thuận", "Breaks by arrangement"],
            ["Hà Giang · ví dụ điểm trả", "Ha Giang · sample drop-off"],
          ]
        : c.steps;
  const stops = returning ? [...sampleStops].reverse() : sampleStops;
  return (
    <div className={styles.support}>
      {service === "bus-tickets" && (
        <section className={styles.schedules}>
          <div>
            <p className={styles.eyebrow}>
              {t("SO SÁNH CHUYẾN MẪU", "SAMPLE DEPARTURES")}
            </p>
            <h2>
              {t(
                "Chặng đi, hạng xe, giá rõ ràng.",
                "Your route. Your class. A clear sample fare.",
              )}
            </h2>
          </div>
          <div className={styles.scheduleGrid}>
            {inventory.flatMap((p) =>
              p.schedules.map((s) => (
                <article key={s.id}>
                  <div>
                    <Clock3 size={16} />
                    <strong>
                      {s.departure} → {s.arrival}
                    </strong>
                  </div>
                  <h3>
                    {s.from} → {s.to}
                  </h3>
                  <p>{text(s.vehicleClass, locale)}</p>
                  <strong className={styles.fare}>
                    {money(p.price, locale)}
                  </strong>
                  <Link href={pathFor(`/${service}/${p.slug}`, locale)}>
                    {t("Xem hạng & lịch mẫu", "View class & sample schedule")}
                    <ArrowRight size={15} />
                  </Link>
                </article>
              )),
            )}
          </div>
        </section>
      )}
      <section className={styles.story}>
        <div>
          <p className={styles.eyebrow}>
            {t("MIENDA / TRƯỚC KHI LÊN ĐƯỜNG", "MIENDA / BEFORE YOU GO")}
          </p>
          <h2>{c.title[locale === "vi" ? 0 : 1]}</h2>
          <p>{c.intro[locale === "vi" ? 0 : 1]}</p>
          {["bus-tickets", "transfers"].includes(service) && (
            <div
              className={styles.segmented}
              role="group"
              aria-label={t("Chiều hành trình mẫu", "Sample route direction")}
            >
              <button
                type="button"
                aria-pressed={!returning}
                onClick={() => setReturning(false)}
              >
                {t("Chiều đi", "Outbound")}
              </button>
              <button
                type="button"
                aria-pressed={returning}
                onClick={() => setReturning(true)}
              >
                {t("Chiều về", "Return")}
              </button>
            </div>
          )}
        </div>
        <ol className={styles.timeline} aria-live="polite">
          {stops.map((s, i) => (
            <li key={s[0]}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <MapPin size={16} />
                <strong>{s[locale === "vi" ? 0 : 1]}</strong>
                <p>
                  {t(
                    "Gợi ý hành trình · chưa phải lịch vận hành",
                    "Planning inspiration · not an operating schedule",
                  )}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.included}>
        <div>
          <Check size={24} />
          <h3>{t("Đối chiếu trước khi chọn", "Compare before choosing")}</h3>
          <p>{text(inventory[0].inclusions[0], locale)}</p>
        </div>
        <div>
          <Clock3 size={24} />
          <h3>{t("Chừa thời gian kết nối", "Leave a connection buffer")}</h3>
          <p>
            {t(
              "Ngày và giờ mẫu giúp lên kế hoạch; không xác nhận chỗ trống.",
              "Sample dates and times help you plan; they do not confirm availability.",
            )}
          </p>
        </div>
        <div>
          <MapPin size={24} />
          <h3>
            {t("Kiểm tra cùng đơn vị tổ chức", "Check with your provider")}
          </h3>
          <p>
            {t(
              "Yêu cầu thật cần nhân viên kiểm tra và xác nhận thủ công. Không thanh toán trực tuyến.",
              "Real requests need manual staff review and confirmation. No online payments.",
            )}
          </p>
        </div>
      </section>
      <section className={styles.faq}>
        <div>
          <p className={styles.eyebrow}>
            {t("GIẢI ĐÁP CHO HÀNH TRÌNH", "YOUR JOURNEY, EXPLAINED")}
          </p>
          <h2>
            {t(
              "Một vài điều bạn có thể muốn biết.",
              "A few things you may want to know.",
            )}
          </h2>
          <Link href={pathFor("/faq", locale)}>
            {t("Xem tất cả câu hỏi", "Read all FAQs")} →
          </Link>
        </div>
        <div>
          {c.faq.map(([vi, en, a, b]) => (
            <details key={en}>
              <summary>{t(vi, en)}</summary>
              <p>{t(a, b)}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
