"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Globe2,
  Menu,
  X,
} from "lucide-react";
import headerStyles from "./SiteHeader.module.css";
import type { Locale } from "@/lib/travel/types";
import { services } from "@/lib/travel/catalog";
import { pathFor, text } from "@/lib/travel/i18n";

export function LocaleSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}

function HeaderDropdown({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  const element = useRef<HTMLDetailsElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hovered = useRef(false);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const openExclusive = (current: HTMLDetailsElement) => {
    cancelClose();
    const scope = current.closest("header, dialog");
    scope?.querySelectorAll<HTMLDetailsElement>("details[data-header-dropdown]").forEach((other) => {
      if (other !== current) other.open = false;
    });
    current.open = true;
  };
  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);
  return (
    <details
      ref={element}
      data-header-dropdown
      className={headerStyles.dropdown}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse" || !matchMedia("(hover: hover)").matches || event.currentTarget.closest("dialog")) return;
        hovered.current = true;
        openExclusive(event.currentTarget);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse" || event.currentTarget.closest("dialog")) return;
        hovered.current = false;
        cancelClose();
        closeTimer.current = setTimeout(() => {
          if (element.current && !element.current.matches(":focus-within")) element.current.open = false;
        }, 1150);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          cancelClose();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
      onBlur={(event) => {
        if (!hovered.current && !event.currentTarget.contains(event.relatedTarget))
          event.currentTarget.open = false;
      }}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a"))
          event.currentTarget.open = false;
      }}
      onToggle={(event) => {
        if (event.currentTarget.open) openExclusive(event.currentTarget);
        else { cancelClose(); hovered.current = false; }
      }}
    >
      <summary>
        {label}
        <ChevronDown size={11} aria-hidden="true" />
      </summary>
      <div>{children}</div>
    </details>
  );
}

export function SiteHeader({
  locale,
  variant = "light",
  contentId = "page-content",
  pathOverride,
}: {
  locale: Locale;
  variant?: "light" | "transparent";
  contentId?: string;
  pathOverride?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero =
        variant === "transparent"
          ? document.querySelector<HTMLElement>(".hero")
          : null;
      const threshold = hero ? Math.max(64, hero.offsetHeight - 90) : 64;
      setScrolled(window.scrollY > threshold);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    return () => {
      removeEventListener("scroll", queue);
      cancelAnimationFrame(frame);
    };
  }, [variant]);
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const clean =
    (pathOverride ?? path)
      .replace(/^\/en(?=\/|$)/, "")
      .replace(/\/+$/, "") || "/";
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const serviceLinks = [
    ["combos", t("Combo", "Combos")],
    ["bus-tickets", t("Xe cabin", "Cabin bus")],
    ["homestays", "Homestay"],
    ["motorbike-rentals", t("Thuê xe máy", "Motorbikes")],
    ["easy-riders", "Easy Rider"],
    ["transfers", t("Xe riêng", "Transfers")],
  ];
  const navigationGroups = [
    {
      label: t("Cẩm nang", "Guides"),
      links: [
        ["travel-guide", t("Cẩm nang Hà Giang", "Ha Giang travel guide")],
        ["travel-guide/ban-do-check-in", t("Bản đồ & check-in", "Map & check-in")],

        ["faq", t("Câu hỏi thường gặp", "Frequently asked questions")],
      ],
    },
    {
      label: t("Về chúng tôi", "About us"),
      links: [
        ["about", t("Câu chuyện của chúng tôi", "Our story")],
        ["contact", t("Liên hệ", "Contact")],
        ["booking-policy", t("Chính sách đặt dịch vụ", "Booking policy")],
      ],
    },
  ];
  return (
    <>
      <LocaleSync locale={locale} />
      <a className="travel-skip" href={`#${contentId}`}>
        {t("Đến nội dung chính", "Skip to content")}
      </a>
      <header
        className={`travel-header ${headerStyles.header}`}
        data-variant={variant}
        data-scrolled={scrolled}
        data-navigation="mienda-shared"
      >
        <div className="travel-header-inner">
          <Link
            href={pathFor("/", locale)}
            className="travel-brand"
            aria-label={t("Miền Đá — Trang chủ", "Miền Đá — Home")}
          >
            <svg viewBox="0 0 44 38" fill="none" aria-hidden="true">
              <path d="M2 33 14 9l10 17 8-13 10 20H2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="m9 19 5-10 5 9" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <circle cx="30" cy="6" r="2.8" fill="currentColor" />
            </svg>
            <span className={headerStyles.wordmark}>
              <span>miền đá.</span>
              <small>HÀ GIANG, VIỆT NAM</small>
            </span>
          </Link>
          <nav
            className="travel-nav"
            aria-label={t("Điều hướng chính", "Main navigation")}
          >
            {serviceLinks.map(([url, label]) => (
              <Link
                key={url}
                href={pathFor(`/${url}`, locale)}
                aria-current={clean === `/${url}` ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
            {navigationGroups.map((group) => (
              <HeaderDropdown key={group.label} label={group.label}>
                {group.links.map(([url, label]) => (
                  <Link key={url} href={pathFor(`/${url}`, locale)}>
                    {label}
                  </Link>
                ))}
              </HeaderDropdown>
            ))}
          </nav>
          <div className="travel-header-actions">
            <HeaderDropdown
              label={
                <>
                  <Globe2 size={13} />
                  {locale.toUpperCase()}
                </>
              }
            >
              <Link
                href={pathFor(clean, "vi")}
                hrefLang="vi"
                lang="vi"
                aria-current={locale === "vi" ? "true" : undefined}
              >
                Tiếng Việt
              </Link>
              <Link
                href={pathFor(clean, "en")}
                hrefLang="en"
                lang="en"
                aria-current={locale === "en" ? "true" : undefined}
              >
                English
              </Link>
            </HeaderDropdown>
            <Link
              className={headerStyles.lookup}
              href={pathFor("/booking-lookup", locale)}
            >
              {t("Tra cứu", "Lookup")}
            </Link>
            <button
              className="travel-menu"
              type="button"
              aria-label={t("Mở menu", "Open menu")}
              onClick={() => dialog.current?.showModal()}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dialog}
        className="travel-mobile-menu"
        aria-label={t("Điều hướng di động", "Mobile navigation")}
      >
        <div className="travel-menu-top">
          <strong>miền đá.</strong>
          <button
            type="button"
            aria-label={t("Đóng menu", "Close menu")}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <nav className={headerStyles.mobileNav}>
          {serviceLinks.map(([url, label]) => (
            <Link
              key={url}
              href={pathFor(`/${url}`, locale)}
              aria-current={clean === `/${url}` ? "page" : undefined}
              onClick={() => dialog.current?.close()}
            >
              {label}
              <ArrowUpRight size={17} />
            </Link>
          ))}
          {navigationGroups.map((group) => (
            <HeaderDropdown key={group.label} label={group.label}>
              {group.links.map(([url, label]) => (
                <Link
                  key={url}
                  href={pathFor(`/${url}`, locale)}
                  onClick={() => dialog.current?.close()}
                >
                  {label}
                  <ArrowUpRight size={17} />
                </Link>
              ))}
            </HeaderDropdown>
          ))}
          <Link
            href={pathFor("/booking-lookup", locale)}
            onClick={() => dialog.current?.close()}
          >
            {t("Tra cứu", "Lookup")}
            <ArrowUpRight size={17} />
          </Link>
        </nav>
        <p>
          {t(
            "Hẹn nhau giữa miền đá nở hoa.",
            "Meet you in the highlands.",
          )}
        </p>
      </dialog>
    </>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  return (
    <footer className="travel-footer">
      <div className="travel-container">
        <div className="travel-footer-top">
          <div>
            <p className="travel-eyebrow">MIENDA</p>
            <h2>
              {t("Đi xa hơn.", "A little further.")}
              <br />
              <em>{t("Mang về nhiều hơn.", "A lot to remember.")}</em>
            </h2>
          </div>
          <Link
            className="travel-button travel-button-light"
            href={pathFor("/combos", locale)}
          >
            {t("Tìm hành trình của bạn", "Find your journey")}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="travel-footer-columns">
          <div>
            <h3>MIENDA</h3>
            <p>
              {t(
                "Kết nối hành trình, nơi ở và những con đường Hà Giang. Giá và sản phẩm đang là thông tin.",
                "Journeys, stays and roads through Ha Giang. Products and prices shown here are data.",
              )}
            </p>
            <Link href={pathFor("/contact", locale)}>
              {t("Thông tin liên hệ", "Contact information")}
            </Link>
          </div>
          <div>
            <h3>{t("Dịch vụ", "Explore")}</h3>
            {services.map((s) => (
              <Link key={s.key} href={pathFor(`/${s.key}`, locale)}>
                {text(s.title, locale)}
              </Link>
            ))}
          </div>
          <div>
            <h3>{t("Thông tin", "Information")}</h3>
            {[
              ["about", t("Về chúng tôi", "About us")],
              ["travel-guide", t("Cẩm nang Hà Giang", "Travel guide")],
              ["faq", "FAQ"],
              ["booking-lookup", t("Tra cứu", "lookup")],
            ].map(([url, label]) => (
              <Link key={url} href={pathFor(`/${url}`, locale)}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>{t("Chính sách &", "Policies &")}</h3>
            {[
              ["privacy", t("Quyền riêng tư", "Privacy")],
              ["terms", t("Điều khoản", "Terms")],
              ["booking-policy", t("Chính sách đặt dịch vụ", "Booking policy")],
              ["demo-admin", t("Quản trị", "administration")],
            ].map(([url, label]) => (
              <Link key={url} href={pathFor(`/${url}`, locale)}>
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div className="travel-footer-bottom">
          <span>© 2026 MIENDA</span>
          <span>
            {t(
              "Hà Giang · Đi theo nhịp của bạn",
              "Ha Giang · Travel at your own pace",
            )}
          </span>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <div className="travel-site" lang={locale}>
      <SiteHeader locale={locale} />
      <main id="page-content" className="travel-main">
        {children}
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
