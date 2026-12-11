"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ServiceMistScene } from "./ServiceMistScene";
import { pathFor } from "@/lib/travel/i18n";
import type { Locale } from "@/lib/travel/types";
import styles from "./RentalPage.module.css";

export function RentalScene({ locale }: { locale: Locale }) {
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
      aria-labelledby="rental-title"
    >
      <div className={styles.art} aria-hidden="true">
        <ServiceMistScene service="motorbike-rentals" />
      </div>
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.heroContent}>
        <nav className="page-in page-in-1" aria-label={vi ? "Đường dẫn" : "Breadcrumb"}>
          <Link href={pathFor("/", locale)}>{vi ? "Trang chủ" : "Home"}</Link>
          <span>/</span>
          <span>{vi ? "Thuê xe máy" : "Motorbike rentals"}</span>
        </nav>
        <p className="page-in page-in-2">
          {vi
            ? "THUÊ XE MÁY HÀ GIANG · CHỌN XE & NGÀY NHẬN"
            : "HA GIANG MOTORBIKES · YOUR BIKE, YOUR DATES"}
        </p>
        <h1 id="rental-title" className="page-in page-in-3">
          {vi ? "Chọn chiếc xe vừa ý," : "Find your wheels,"}
          <br />
          <em>{vi ? "mở một cung đường mới." : "take a new road."}</em>
        </h1>
        <div className="page-in page-in-4">
          {vi
            ? "Xe số hay xe côn, nhận tại điểm hẹn hoặc lên kế hoạch giao xe. Chọn một cấu hình mẫu cho hành trình của bạn."
            : "Semi-automatic or manual, meeting-point pickup or planned delivery. Explore sample options for your journey."}
        </div>
      </div>
    </section>
  );
}
