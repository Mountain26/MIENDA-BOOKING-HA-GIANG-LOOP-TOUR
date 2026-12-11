"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Clock3 } from "lucide-react";
import styles from "./MountainScene.module.css";
import { HomeLodgeRig } from "./HomeLodgeRig";
import { HomeBusRig } from "./HomeBusRig";
import { useHomeCopy } from "./homepage-copy";

const outbound = [
  { time: "21:00", place: "Hà Nội", note: "Phố lên đèn" },
  { time: "23:00", place: "Nội Bài", note: "Đón thêm bạn đồng hành" },
  { time: "01:30", place: "Tuyên Quang", note: "Một khoảng nghỉ nhỏ" },
  { time: "04:00", place: "Hà Giang", note: "Chào miền đá nở hoa" },
];
const inbound = [
  { time: "21:00", place: "Hà Giang", note: "Hẹn ngày trở lại" },
  { time: "23:30", place: "Tuyên Quang", note: "Một khoảng nghỉ nhỏ" },
  { time: "02:00", place: "Nội Bài", note: "Thành phố đang gần hơn" },
  { time: "04:00", place: "Hà Nội", note: "Mang về thương nhớ" },
];

/** Independently drawn limestone valley. Ambient weather, scroll depth and the
 * 24-second arrival sequence have separate wrappers and separate clocks. */
function JourneyArtwork() {
  const { t } = useHomeCopy();
  return (
    <div className={styles.art} aria-hidden="true">
      <div className={styles.sun} />
      <span className={styles.birds}>⌁ ⌁ ⌁</span>
      <svg
        className={`${styles.layer} ${styles.back}`}
        viewBox="0 0 1200 440"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="hg-distant" x2="0" y2="1">
            <stop stopColor="#719c94" />
            <stop offset="1" stopColor="#ced9bc" />
          </linearGradient>
        </defs>
        <path
          d="M-20 290 40 190 63 195 101 99 122 85 143 108 180 223 209 165 237 174 278 65 300 48 320 76 364 224 405 175 438 198 479 118 497 92 518 112 550 217 585 159 610 173 648 68 669 56 689 82 729 214 769 178 793 193 837 108 854 98 876 131 908 230 960 174 987 190 1031 82 1054 68 1076 96 1114 221 1150 170 1190 197 1230 155V460H-20Z"
          fill="url(#hg-distant)"
        />
        <g fill="#e5e6c7" opacity=".25">
          <path d="m101 99 21-14-12 142-32 44Zm177-34 22-17-5 176-50 56Zm370 3 21-12-14 165-37 20Zm383 14 23-14-8 181-41 20Z" />
        </g>
        <g fill="none" stroke="#e9e8cd" opacity=".3">
          <path d="m132 121 9 82 22 36m147-128 17 96 18 25m179-90 7 91 22 33m164-146 4 102 22 40m179-108 11 76 20 35m171-126 13 89 19 24" />
        </g>
      </svg>
      <svg
        className={`${styles.layer} ${styles.middle}`}
        viewBox="0 0 1200 440"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="hg-limestone" x2="0" y2="1">
            <stop stopColor="#3b7462" />
            <stop offset="1" stopColor="#8fae84" />
          </linearGradient>
        </defs>
        <path
          d="M-20 376 0 267 43 244 76 153 98 138 117 168 147 292 180 249 210 274 245 195 266 186 286 212 328 334 364 275 391 288 424 160 450 136 472 164 509 290 540 264 570 291 602 220 624 212 647 244 682 333 721 302 757 315 789 211 812 193 833 222 874 305 904 264 931 277 970 157 995 139 1017 168 1053 289 1085 251 1110 270 1155 185 1183 171 1210 213V460H-20Z"
          fill="url(#hg-limestone)"
        />
        <g fill="#284f42" opacity=".28">
          <path d="m76 153 22-15-12 151-40 47Zm348 7 26-24-18 190-44 29Zm365 51 23-18-12 139-38 28Zm181-54 25-18-20 173-48 40Z" />
        </g>
        <g fill="none" stroke="#c4d0a0" opacity=".5" strokeWidth="1.2">
          <path d="m106 180 9 105 27 35m-35-100 29 87m136-100 4 86 28 45m152-174 5 108 35 47m-35-106 29 72m166-42 8 80 29 26m182-137 3 102 31 40m171-168-7 116 36 40m174-120-9 79 25 39" />
          <path d="M24 334q48-27 111-9m-117 21q68-25 125-8m34 25q54-27 119-11m-112 23q62-23 126-9m36 15q63-29 139-13m-132 25q64-25 145-12m205-24q59-22 118-13m-110 25q58-22 122-12m99-8q53-22 126-12m-111 24q69-21 124-12" />
        </g>
        <path
          d="M637 288c62 22 4 42-15 65s83 35 51 55-30 23-3 52h-97c-45-37 22-50 36-66s-54-21-49-44 83-34 77-62Z"
          fill="#63ac9d"
        />
        <path
          d="M639 308c5 25-61 40-61 52s60 21 59 37-49 21-40 43"
          fill="none"
          stroke="#bce1bd"
          strokeWidth="3"
          opacity=".7"
        />
      </svg>
      <div className={`${styles.mist} ${styles.mistOne}`} />
      <svg
        className={`${styles.layer} ${styles.front}`}
        viewBox="0 0 1200 440"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-10 470V294l39-30 20 12 32-102 18-14 22 24 29 139 47-26 31 15 44 90 73 68Zm840 0 35-98 33-17 26-58 22-15 26 28 26 39 38-24 29-105 22-15 26 28 33 97 38-32 59 42v130Z"
          fill="#295741"
        />
        <g stroke="#8a9c70" fill="none" opacity=".65">
          <path d="m88 195 8 135 37 47m-39-112 26 62m-66-24 28 23-9 61m849-74 2 67 29 45m133-193-8 122 27 50m-18-120 29 60" />
        </g>
        <path
          d="M-30 372H1230"
          fill="none"
          stroke="#263f30"
          strokeWidth="44"
          opacity=".35"
        />
        <path
          d="M-30 372H1230"
          fill="none"
          stroke="#a6ad7d"
          strokeWidth="33"
        />
        <path
          d="M-30 372H1230"
          fill="none"
          stroke="#e8d9af"
          strokeWidth="22"
        />
        <path
          d="M-30 372H1230"
          fill="none"
          stroke="#b6a981"
          strokeWidth="1.2"
          strokeDasharray="10 13"
        />
        <path
          d="M-30 396H1230"
          stroke="#3a4b3e"
          strokeWidth="6"
          opacity=".4"
        />
        <g fill="#3c4f42" opacity=".55">
          <path d="M150 398h18v42h-18Zm190 0h18v42h-18Zm190 0h18v42h-18Zm190 0h18v42h-18Zm190 0h18v42h-18Z" />
        </g>
        <g fill="#203f30">
          <path d="m25 440 12-56 10 56 11-36 6 36m250 0 11-31 5 31 17-44 4 44m838 0 11-39 8 39 10-29 4 29" />
        </g>
        <g fill="#e9c581">
          <circle cx="63" cy="417" r="2" />
          <circle cx="70" cy="425" r="2" />
          <circle cx="1069" cy="411" r="2" />
          <circle cx="1080" cy="405" r="2" />
        </g>
      </svg>
      <div className={styles.foreground}>
        <svg
          className={styles.lodge}
          viewBox="0 0 210 180"
          data-scene-part="lodge"
        >
          <HomeLodgeRig />
        </svg>
        <svg
          className={styles.vehicle}
          viewBox="0 0 240 108"
          data-scene-part="bus"
        >
          <HomeBusRig />
        </svg>
        {[styles.personOne, styles.personTwo, styles.personThree].map(
          (variant, index) => (
            <svg
              key={index}
              className={`${styles.person} ${variant || ""}`}
              viewBox="0 0 22 48"
              data-scene-part={`passenger-${index + 1}`}
            >
              <g stroke="#2b4337" strokeWidth="4" strokeLinecap="round">
                <path className={styles.leg} d="M10 30 7 45" />
                <path
                  className={`${styles.leg} ${styles.legTwo}`}
                  d="m13 30 4 15"
                />
              </g>
              <path d="M5 15q6-5 12 0l1 17H4Z" fill="#d7a85d" />
              <path
                d="m5 18-3 12m14-12 4 10"
                stroke="#cf9d72"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="11" cy="8" r="6" fill="#d1a078" />
              <path d="M5 7q0-9 11-4l2 5H5Z" fill="#344d3a" />
              <path d="M4 18H1v12h4Z" fill="#678364" />
            </svg>
          ),
        )}
      </div>
      <div className={`${styles.mist} ${styles.mistTwo}`} />
      <span className={styles.artLabel}>
        {t("NHỮNG HÀNH TRÌNH HÀ GIANG", "THE HA GIANG JOURNEY")}
      </span>
    </div>
  );
}

/** Original SVG artwork; timing is a design interpretation of the audited patterns. */
export function MountainScene() {
  const { locale, t } = useHomeCopy();
  const ref = useRef<HTMLElement>(null);
  const [returning, setReturning] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 640px)");
    let active = false;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!active || reduced.matches || narrow.matches) {
        element.style.setProperty("--scene-shift", "0px");
        return;
      }
      const bounds = element.getBoundingClientRect();
      const offset = Math.max(
        -120,
        Math.min(280, window.innerHeight * 0.65 - bounds.top),
      );
      element.style.setProperty("--scene-shift", `${offset.toFixed(2)}px`);
    };
    const schedule = () => {
      if (!frame && active) frame = window.requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        element.dataset.active = String(active);
        schedule();
      },
      { rootMargin: "80px", threshold: 0 },
    );
    const mediaChange = () => {
      element.dataset.reduced = String(reduced.matches);
      update();
    };
    element.dataset.reduced = String(reduced.matches);
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduced.addEventListener("change", mediaChange);
    narrow.addEventListener("change", mediaChange);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", mediaChange);
      narrow.removeEventListener("change", mediaChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      className={styles.section}
      ref={ref}
      data-active="false"
      aria-labelledby="journey-title"
      id="hanh-trinh"
    >
      <div className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>
            {t(
              "MỌI CHUYẾN ĐI ĐỀU BẮT ĐẦU TỪ MỘT LẦN LÊN ĐƯỜNG",
              "EVERY JOURNEY BEGINS WITH A FIRST STEP",
            )}
          </p>
          <h2 id="journey-title">
            {t("Ngủ một giấc.", "Sleep through the night.")}
            <br />
            <em>
              {t("Thức dậy giữa miền xanh.", "Wake up in the highlands.")}
            </em>
          </h2>
          <p className={styles.description}>
            {t(
              "Để phố ở lại phía sau. Một chuyến cabin đêm, một nơi ở ấm áp,",
              "Leave the city behind. An overnight cabin, a welcoming place to stay,",
            )}
            <br className={styles.desktopBreak} />{" "}
            {t(
              "và cả cao nguyên đang đợi bạn khám phá.",
              "and a whole highland world waiting to be explored.",
            )}
          </p>
        </div>
        <a className={styles.explore} href="#booking">
          {t("Chọn chuyến đi của bạn", "Choose your journey")}{" "}
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>

      <figure className={styles.figure}>
        <div className={styles.artworkFrame} data-returning={returning}>
          <JourneyArtwork />
        </div>
        <figcaption>
          {t(
            "Minh họa nguyên bản cho hành trình Hà Giang. Lịch xe bên dưới là dữ liệu mẫu.",
            "Original Ha Giang journey illustration. The schedule below is sample data.",
          )}
        </figcaption>
      </figure>

      <div className={styles.schedule}>
        <div className={styles.scheduleTop}>
          <p>
            <Clock3 size={15} aria-hidden="true" />{" "}
            {t(
              "Một đêm trên xe, một ngày mới phía trước",
              "One night on the road, a new day ahead",
            )}
          </p>
          <div
            className={styles.toggle}
            aria-label={t("Chọn chiều hành trình", "Choose journey direction")}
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
        </div>
        <ol
          className={styles.stops}
          aria-live="polite"
          aria-label={
            returning
              ? t("Lịch trình mẫu chiều về", "Sample return schedule")
              : t("Lịch trình mẫu chiều đi", "Sample outbound schedule")
          }
        >
          {(returning ? inbound : outbound).map((stop) => (
            <li key={stop.place}>
              <span className={styles.stopDot} />
              <strong>{stop.time}</strong>
              <span>{stop.place}</span>
              <small>
                {locale === "vi"
                  ? stop.note
                  : (
                      {
                        "Phố lên đèn": "City lights",
                        "Đón thêm bạn đồng hành": "More travelers join",
                        "Một khoảng nghỉ nhỏ": "A little rest stop",
                        "Chào miền đá nở hoa": "Hello, highlands",
                        "Hẹn ngày trở lại": "Until we meet again",
                        "Thành phố đang gần hơn": "Closer to the city",
                        "Mang về thương nhớ": "Bringing memories home",
                      } as Record<string, string>
                    )[stop.note]}
              </small>
            </li>
          ))}
        </ol>
        <p className={styles.disclaimer}>
          {t(
            "Lịch trình minh họa · Không phải thông tin chuyến xe trực tiếp hay xác nhận đặt vé.",
            "Illustrative schedule · Not live bus information or a ticket confirmation.",
          )}
        </p>
      </div>
    </section>
  );
}
