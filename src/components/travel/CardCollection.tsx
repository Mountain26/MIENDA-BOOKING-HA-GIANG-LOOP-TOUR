"use client";

import { Children, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Locale } from "@/lib/travel/types";
import styles from "./CardCollection.module.css";

function subscribeViewport(callback: () => void) {
  const query = matchMedia("(max-width: 767px)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function subscribeMotion(callback: () => void) {
  const query = matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function CardCollection({ children, className = "", locale, label, pageSize = 6 }: {
  children: ReactNode;
  className?: string;
  locale: Locale;
  label?: string;
  pageSize?: number;
}) {
  const items = Children.toArray(children);
  const mobile = useSyncExternalStore(subscribeViewport, () => matchMedia("(max-width: 767px)").matches, () => false);
  const signature = `${mobile ? "mobile" : "desktop"}:` + items.map((item, i) => typeof item === "object" && "key" in item ? item.key : i).join("|");
  const [selection, setSelection] = useState({ signature: "", slide: 0, page: 0 });
  const [auto, setAuto] = useState(true);
  const reduced = useSyncExternalStore(subscribeMotion, () => matchMedia("(prefers-reduced-motion: reduce)").matches, () => true);
  const rail = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const hovered = useRef(false);
  if (selection.signature !== signature) setSelection({ signature, slide: 0, page: 0 });
  const current = selection.signature === signature ? selection : { signature, slide: 0, page: 0 };
  const pages = Math.ceil(items.length / pageSize);
  const page = Math.min(current.page, Math.max(0, pages - 1));
  const slide = Math.min(current.slide, Math.max(0, items.length - 1));
  const t = (vi: string, en: string) => locale === "vi" ? vi : en;

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    rail.current?.scrollTo({ left: 0, behavior: "instant" });
  }, [signature, mobile]);
  useEffect(() => {
    if (!mobile || !auto || reduced || items.length < 2) return;
    const timer = window.setInterval(() => {
      if (!visible.current || hovered.current || document.hidden) return;
      const el = rail.current;
      if (!el) return;
      const index = Math.round(el.scrollLeft / el.clientWidth);
      el.scrollTo({ left: ((index + 1) % items.length) * el.clientWidth, behavior: "smooth" });
    }, 4500);
    return () => clearInterval(timer);
  }, [mobile, auto, reduced, items.length]);

  function move(step: number) {
    setAuto(false);
    if (mobile) {
      const next = (slide + step + items.length) % items.length;
      rail.current?.scrollTo({ left: next * rail.current.clientWidth, behavior: reduced ? "instant" : "smooth" });
      setSelection({ signature, slide: next, page });
    } else setSelection({ signature, slide, page: Math.max(0, Math.min(pages - 1, page + step)) });
  }

  if (!items.length) return null;
  return (
    <section className={styles.collection} aria-label={label || t("Danh sách lựa chọn", "Options")} data-card-collection data-count={items.length}>
      <div ref={rail} className={`${className} ${styles.viewport}`} data-card-viewport
        onPointerDown={() => setAuto(false)} onFocusCapture={() => setAuto(false)}
        onMouseEnter={() => { hovered.current = true; }} onMouseLeave={() => { hovered.current = false; }}
        onScroll={() => {
          const el = rail.current;
          if (mobile && el?.clientWidth) {
            const next = Math.max(0, Math.min(items.length - 1, Math.round(el.scrollLeft / el.clientWidth)));
            setSelection((previous) => previous.signature === signature && previous.slide === next ? previous : { signature, slide: next, page });
          }
        }}>
        {items.map((item, index) => {
          const pageVisible = index >= page * pageSize && index < (page + 1) * pageSize;
          return <div key={typeof item === "object" && "key" in item ? item.key : index} className={styles.item}
            data-page-visible={pageVisible} inert={mobile ? index !== slide : !pageVisible} data-card-item>
            {item}
          </div>;
        })}
      </div>
      {items.length > 1 && (mobile || pages > 1) && <nav className={styles.controls} aria-label={t("Chuyển trang danh sách", "List pagination")}>
        <button type="button" onClick={() => move(-1)} disabled={!mobile && page === 0} aria-label={t("Trước", "Previous")}><ChevronLeft size={17} /></button>
        <span aria-live="polite">{mobile ? `${slide + 1} / ${items.length}` : `${t("Trang", "Page")} ${page + 1} / ${pages}`}</span>
        <button type="button" onClick={() => move(1)} disabled={!mobile && page >= pages - 1} aria-label={t("Tiếp", "Next")}><ChevronRight size={17} /></button>
        {mobile && !reduced && <button type="button" onClick={() => setAuto((value) => !value)} aria-label={auto ? t("Dừng tự chuyển", "Pause automatic slides") : t("Bật tự chuyển", "Play automatic slides")} aria-pressed={auto}>
          {auto ? <Pause size={15} /> : <Play size={15} />}
        </button>}
      </nav>}
    </section>
  );
}
