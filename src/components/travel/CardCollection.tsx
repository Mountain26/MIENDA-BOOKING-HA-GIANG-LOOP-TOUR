"use client";

import { Children, useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/travel/types";
import styles from "./CardCollection.module.css";

const AUTO_ADVANCE_MS = 3000;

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
  const [selection, setSelection] = useState({ signature: "", slide: 0, page: 0, announcedSlide: null as number | null });
  const reduced = useSyncExternalStore(subscribeMotion, () => matchMedia("(prefers-reduced-motion: reduce)").matches, () => true);
  const collection = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const viewportId = useId();
  const initialSelection = { signature, slide: 0, page: 0, announcedSlide: null };
  if (selection.signature !== signature) setSelection(initialSelection);
  const current = selection.signature === signature ? selection : initialSelection;
  const count = items.length;
  const pages = Math.ceil(count / pageSize);
  const page = Math.min(current.page, Math.max(0, pages - 1));
  const slide = Math.min(current.slide, Math.max(0, count - 1));
  const t = (vi: string, en: string) => locale === "vi" ? vi : en;

  useEffect(() => {
    rail.current?.scrollTo({ left: 0, behavior: "instant" });
  }, [signature]);

  useEffect(() => {
    const root = collection.current;
    const viewport = rail.current;
    if (!mobile || reduced || count < 2 || !root || !viewport || typeof IntersectionObserver === "undefined") return;

    const heldPointers = new Set<number>();
    let visible = false;
    let hovered = matchMedia("(hover: hover)").matches && root.matches(":hover");
    let timer: number | undefined;

    const restart = () => {
      window.clearTimeout(timer);
      if (!visible || hovered || heldPointers.size || document.hidden) return;
      timer = window.setTimeout(() => {
        // Touch can leave a link focused after release. Protect keyboard-visible focus.
        if (document.hidden || !viewport.clientWidth || root.querySelector(":focus-visible")) return;
        const width = viewport.clientWidth;
        const next = (Math.round(viewport.scrollLeft / width) + 1) % count;
        viewport.scrollTo({ left: next * width, behavior: next === 0 ? "instant" : "smooth" });
        restart();
      }, AUTO_ADVANCE_MS);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.01;
      restart();
    }, { threshold: 0.01 });
    const hold = (event: PointerEvent) => {
      heldPointers.add(event.pointerId);
      restart();
    };
    const release = (event: PointerEvent) => {
      if (heldPointers.delete(event.pointerId)) restart();
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      hovered = true;
      restart();
    };
    const leave = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      hovered = false;
      restart();
    };
    const clearHeldPointers = () => {
      heldPointers.clear();
      restart();
    };

    observer.observe(viewport);
    root.addEventListener("pointerdown", hold, true);
    root.addEventListener("pointerenter", enter);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("focusin", restart);
    root.addEventListener("focusout", restart);
    viewport.addEventListener("scroll", restart, { passive: true });
    viewport.addEventListener("scrollend", restart);
    window.addEventListener("pointerup", release, true);
    window.addEventListener("pointercancel", release, true);
    window.addEventListener("blur", clearHeldPointers);
    document.addEventListener("visibilitychange", clearHeldPointers);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      root.removeEventListener("pointerdown", hold, true);
      root.removeEventListener("pointerenter", enter);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("focusin", restart);
      root.removeEventListener("focusout", restart);
      viewport.removeEventListener("scroll", restart);
      viewport.removeEventListener("scrollend", restart);
      window.removeEventListener("pointerup", release, true);
      window.removeEventListener("pointercancel", release, true);
      window.removeEventListener("blur", clearHeldPointers);
      document.removeEventListener("visibilitychange", clearHeldPointers);
    };
  }, [mobile, reduced, count, signature]);

  function move(step: number) {
    if (mobile) {
      const viewport = rail.current;
      if (!viewport) return;
      const next = (slide + step + count) % count;
      const wraps = next !== slide + step;
      viewport.scrollTo({ left: next * viewport.clientWidth, behavior: reduced || wraps ? "instant" : "smooth" });
      setSelection({ ...current, slide: next, announcedSlide: next });
    } else {
      const next = page + step;
      if (next >= 0 && next < pages) setSelection({ ...current, page: next });
    }
  }

  if (!count) return null;
  return (
    <section ref={collection} className={styles.collection} aria-label={label || t("Danh sách lựa chọn", "Options")} data-card-collection data-count={count}>
      <div ref={rail} id={viewportId} className={`${className} ${styles.viewport}`} data-card-viewport
        onScroll={() => {
          const el = rail.current;
          if (mobile && el?.clientWidth) {
            const next = Math.max(0, Math.min(count - 1, Math.round(el.scrollLeft / el.clientWidth)));
            setSelection((previous) => previous.signature !== signature || previous.slide === next ? previous : { ...previous, slide: next });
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
      {count > 1 && (mobile || pages > 1) && <nav className={styles.controls} aria-label={t("Chuyển trang danh sách", "List pagination")}>
        <button type="button" onClick={() => move(-1)} aria-disabled={!mobile && page === 0} aria-controls={viewportId}>
          <ChevronLeft aria-hidden="true" size={18} />
          {t("Trước", "Previous")}
        </button>
        <button type="button" onClick={() => move(1)} aria-disabled={!mobile && page >= pages - 1} aria-controls={viewportId}>
          {t("Tiếp", "Next")}
          <ChevronRight aria-hidden="true" size={18} />
        </button>
        <span className="sr-only" role="status">
          {mobile
            ? current.announcedSlide !== null && `${t("Mục", "Item")} ${current.announcedSlide + 1} / ${count}`
            : `${t("Trang", "Page")} ${page + 1} / ${pages}`}
        </span>
      </nav>}
    </section>
  );
}
