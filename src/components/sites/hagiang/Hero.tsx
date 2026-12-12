"use client";

import { useEffect, useRef } from "react";
import Image from "@/components/SiteImage";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import styles from "./Hero.module.css";
import { MiendaAmbientClouds } from "./MiendaAmbientClouds";
import { MiendaCloudCurtain } from "./MiendaCloudCurtain";
import { useHomeCopy } from "./homepage-copy";

export function Hero() {
  const { locale, t } = useHomeCopy();
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = hero.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        element.dataset.active = String(entry.isIntersecting);
      },
      { rootMargin: "40px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      className={`hero ${styles.hero}`}
      aria-labelledby="hero-title"
      ref={hero}
      data-active="true"
      data-locale={locale}
    >
      <Image
        src="/sites/hagiang/panorama.jpg"
        alt={t(
          "Những lớp núi xanh và thung lũng yên bình ở Hà Giang",
          "Layered green mountains and peaceful valleys in Ha Giang",
        )}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 950px) 1920px, 100vw"
        className="hero-photo"
      />
      <div className="hero-shade" aria-hidden="true" />
      <svg
        className="hero-topography"
        viewBox="0 0 600 700"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth=".65">
          <path d="M570 50C300-60 150 130 270 310S100 600 30 680" />
          <path d="M600 75C320-40 180 135 290 310S130 610 60 700" />
          <path d="M620 100C350-20 205 140 315 310S160 620 90 720" />
          <path d="M640 125C370 0 230 150 340 310S185 625 120 730" />
          <path d="M660 150C400 20 255 155 365 310S215 635 150 740" />
          <path d="M680 175C425 40 280 160 390 310S245 640 180 750" />
          <path d="M700 200C450 60 305 170 415 310S275 650 210 760" />
        </g>
      </svg>
      <div className="hero-content container">
        <div className="hero-coordinates">
          <span>MIENDA</span>
          <span>
            {t("23°16′ BẮC / 105°18′ ĐÔNG", "23°16′ NORTH / 105°18′ EAST")}
          </span>
        </div>
        <p className="hero-eyebrow">
          {t(
            "RỜI PHỐ MỘT CHÚT. GẶP MỘT MIỀN THƯƠNG.",
            "LEAVE THE CITY. FIND YOUR OWN HIGHLAND STORY.",
          )}
        </p>
        <h1 id="hero-title">
          <span className="hero-line">
            <span>Hà Giang.</span>
          </span>
          <span className="hero-accent-lines">
            <span className="hero-line hero-line-accent hero-line-second">
              <span>{t("Đi để thương,", "Go for the views,")}</span>
            </span>
            <span className="hero-line hero-line-accent hero-line-third">
              <span>{t("ở để nhớ.", "stay for the feeling.")}</span>
            </span>
          </span>
        </h1>
        <p className="hero-copy">
          {t(
            "Những con đường ôm núi. Những bản làng trong mây.",
            "Mountain roads. Villages among the clouds.",
          )}
          <br className="desktop-break" />{" "}
          {t(
            "Một chuyến đi, nhiều điều ở lại.",
            "One journey. A thousand things to remember.",
          )}
        </p>
        <div
          className="hero-trip-notes"
          aria-label={t("Cảm hứng hành trình", "Journey inspiration")}
        >
          <span>{t("Combo & trải nghiệm", "Combos & experiences")}</span>
          <span>{t("Xe cabin đêm", "Overnight cabin buses")}</span>
          <span>{t("Homestay miền núi", "Highland homestays")}</span>
        </div>
        <a href="#booking" className="button hero-cta">
          {t("Tìm hành trình của bạn", "Find your journey")}{" "}
          <ArrowUpRight size={18} />
        </a>
        <div className="hero-bottom">
          <a href="#booking" className="scroll-cue">
            <span>
              <ArrowDown size={16} />
            </span>{" "}
            {t("CUỘN ĐỂ KHÁM PHÁ", "SCROLL TO EXPLORE")}
          </a>
          <p>
            {t("Không vội đến.", "Take your time.")}
            <br />
            <span>
              {t(
                "Chỉ cần tận hưởng đường đi.",
                "Enjoy the road along the way.",
              )}
            </span>
          </p>
        </div>
      </div>
      <MiendaCloudCurtain />
      <MiendaAmbientClouds edgeMist vivid />
      <div className="hero-ground-fade" aria-hidden="true" />
      <span className="hero-edge-caption" aria-hidden="true">
        THE NORTHERN WAY OF WANDERING
      </span>
    </section>
  );
}
