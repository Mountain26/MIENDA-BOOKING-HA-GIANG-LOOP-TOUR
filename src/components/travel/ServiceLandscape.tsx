"use client";
import Link from "next/link";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play, RotateCcw } from "lucide-react";
import { text, pathFor } from "@/lib/travel/i18n";
import type { Locale, ServiceDefinition } from "@/lib/travel/types";
import { RouteArtwork } from "./RouteArtwork";
import { ServiceMistScene } from "./ServiceMistScene";
import styles from "./ServiceLandscape.module.css";
const story = {
  tours: ["Những cung đường đáng dừng lại", "Roads worth slowing down for"],
  "bus-tickets": [
    "Một đêm trên xe. Một miền đất mới.",
    "An overnight journey. A new beginning.",
  ],
  homestays: [
    "Bếp ấm. Hiên nhà. Một buổi sáng chậm.",
    "A warm home. A terrace. A slower morning.",
  ],
  "motorbike-rentals": [
    "Chọn xe vừa với hành trình",
    "Find a bike that fits your journey",
  ],
  "easy-riders": [
    "Bạn ngắm cảnh. Người địa phương cầm lái.",
    "You take in the view. A local takes the road.",
  ],
  transfers: [
    "Đúng điểm hẹn. Nhẹ nhàng từng chặng.",
    "Your meeting point. Your own pace.",
  ],
  combos: [
    "Xe đến. Cửa mở. Hành trình bắt đầu.",
    "The bus arrives. Your journey begins.",
  ],
};
export function ServiceLandscape({
  service,
  locale,
}: {
  service: ServiceDefinition;
  locale: Locale;
}) {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [replay, setReplay] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let active = false,
      frame = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)"),
      narrow = matchMedia("(max-width: 767px)");
    const update = () => {
      frame = 0;
      el.style.setProperty(
        "--landscape-depth",
        `${active && !reduced.matches && !narrow.matches ? Math.max(-60, Math.min(180, scrollY)) : 0}px`,
      );
    };
    const queue = () => {
      if (!frame && active) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      el.dataset.active = String(active);
      if (active) queue();
    });
    observer.observe(el);
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      reduced.removeEventListener("change", update);
    };
  }, []);
  const route = service.key;
  const mistScene = ["tours", "easy-riders", "transfers"].includes(route);
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  return (
    <section
      ref={ref}
      className={styles.scene}
      data-service={route}
      data-mist={mistScene ? "true" : undefined}
      data-active="true"
      data-paused={paused}
      aria-labelledby="service-title"
    >
      <div className={styles.artStage} key={replay}>
        {mistScene ? (
          <ServiceMistScene service={route} />
        ) : (
          <RouteArtwork service={route} />
        )}
      </div>
      {mistScene && <div className={styles.copyShade} aria-hidden="true" />}
      {!mistScene && (
        <>
          <div className={styles.shade} aria-hidden="true" />
          <div className={styles.mist} aria-hidden="true" />
          <div className={styles.mistTwo} aria-hidden="true" />
          <div className={styles.curtainLeft} aria-hidden="true" />
          <div className={styles.curtainRight} aria-hidden="true" />
        </>
      )}
      <div className={styles.content}>
        <nav aria-label={t("Đường dẫn", "Breadcrumb")}>
          <Link href={pathFor("/", locale)}>{t("Trang chủ", "Home")}</Link>
          <span>/</span>
          <span>{text(service.title, locale)}</span>
        </nav>
        <p className={styles.eyebrow}>
          MIENDA / {t("HÀ GIANG, VIỆT NAM", "HA GIANG, VIETNAM")}
        </p>
        <h1 id="service-title">
          <span>{text(service.subtitle, locale)}</span>
        </h1>
        <p className={styles.description}>
          {text(service.description, locale)}
        </p>
        <a className={styles.explore} href="#service-search">
          {t("Lên kế hoạch chuyến đi", "Plan your journey")}
          <ArrowDown size={16} />
        </a>
        <p className={styles.storyLabel}>
          {story[route][locale === "vi" ? 0 : 1]}
        </p>
      </div>
      {!mistScene && (
        <div className={styles.controls}>
          <button
            type="button"
            aria-label={
              paused
                ? t("Tiếp tục chuyển động", "Resume motion")
                : t("Tạm dừng chuyển động", "Pause motion")
            }
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
            <span>
              {paused ? t("Tiếp tục", "Resume") : t("Tạm dừng", "Pause")}
            </span>
          </button>
          <button
            type="button"
            aria-label={t("Xem lại", "Replay illustration")}
            onClick={() => setReplay((r) => r + 1)}
          >
            <RotateCcw size={14} />
            <span>{t("Xem lại", "Replay")}</span>
          </button>
        </div>
      )}
    </section>
  );
}
