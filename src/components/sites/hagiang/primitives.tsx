"use client";
import Link from "next/link";


import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import {
  Bike,
  BusFront,
  CarFront,
  House,
  Mountain,
  Package,
} from "lucide-react";
import { categories, type Category } from "./data";
import { homePath, useHomeCopy } from "./homepage-copy";
import styles from "./HomepageFull.module.css";

const icons = {
  mountain: Mountain,
  bus: BusFront,
  home: House,
  bike: Bike,
  car: CarFront,
  package: Package,
};
export function ServiceIcon({
  category,
  size = 20,
}: {
  category: Category;
  size?: number;
}) {
  const Icon = icons[categories.find((item) => item.slug === category)!.icon];
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}

export function Brand({ onClick }: { onClick?: () => void }) {
  const { locale, t } = useHomeCopy();
  return (
    <Link
      className={`brand ${styles.brand}`}
      href={homePath("/", locale)}
      aria-label={t(
        "MIENDA — trang chủ",
        "MIENDA — homepage",
      )}
      onClick={onClick}
    >
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="m4 36 14-25 10 18 7-12 11 21H4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="37" cy="10" r="3.5" fill="currentColor" />
      </svg>
      <span>
        MIENDA<span className="brand-period">.</span>
        <small>{t("HÀ GIANG, VIỆT NAM", "HA GIANG, VIETNAM")}</small>
      </span>
    </Link>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reveal = () => {
      element.dataset.reveal = "visible";
    };
    if (
      motion.matches ||
      element.getBoundingClientRect().top < window.innerHeight * 0.94
    ) {
      reveal();
      return;
    }
    element.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(element);
    const change = () => {
      if (motion.matches) {
        reveal();
        observer.disconnect();
      }
    };
    motion.addEventListener("change", change);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", change);
    };
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function localDate(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function addDays(value: string, days: number) {
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
