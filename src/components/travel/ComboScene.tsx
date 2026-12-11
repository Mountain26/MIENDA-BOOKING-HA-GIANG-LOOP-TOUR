"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ServiceMistScene } from "./ServiceMistScene";
import { pathFor } from "@/lib/travel/i18n";
import type { Locale } from "@/lib/travel/types";
import styles from "./ComboPage.module.css";

export function ComboScene({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.dataset.active = String(entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const vi = locale === "vi";
  return (
    <section
      ref={ref}
      className={styles.scene}
      data-active="true"
      aria-labelledby="combo-title"
    >
      <div className={styles.art}>
        <ServiceMistScene service="combos" />
      </div>
      <div className={styles.sceneFade} aria-hidden="true" />
      <div className={styles.sceneContent}>
        <nav className="page-in page-in-1" aria-label={vi ? "Đường dẫn" : "Breadcrumb"}>
          <Link href={pathFor("/", locale)}>{vi ? "Trang chủ" : "Home"}</Link>
          <span>/</span>
          <span>Combo</span>
        </nav>
        <p className="page-in page-in-2">
          {vi
            ? "COMBO HÀ GIANG · XE + NƠI Ở + HÀNH TRÌNH"
            : "HA GIANG COMBOS · BUS + STAY + JOURNEY"}
        </p>
        <h1 id="combo-title" className="page-in page-in-3">
          {vi ? "Xe đưa bạn tới núi," : "Your ride to the mountains,"}
          <br />
          <em>
            {vi
              ? "một mái nhà đợi giữa mây."
              : "a quiet home among the clouds."}
          </em>
        </h1>
        <div className="page-in page-in-4">
          {vi
            ? "Chọn ngày, chọn bạn đồng hành. Ghép một chuyến đi vừa với nhịp của bạn."
            : "Choose your dates and your companions. Put together a journey at your own pace."}
        </div>
      </div>
    </section>
  );
}
