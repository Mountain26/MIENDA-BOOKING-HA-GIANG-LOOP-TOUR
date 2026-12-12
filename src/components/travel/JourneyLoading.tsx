import type { Ref } from "react";
import type { Locale } from "@/lib/travel/types";
import styles from "./JourneyLoading.module.css";

export function JourneyLoading({ locale = "vi", sceneRef }: { locale?: Locale; sceneRef?: Ref<HTMLElement> }) {
  const vi = locale === "vi";
  return (
    <section ref={sceneRef} className={styles.page} role="status" aria-live="polite" aria-busy="true" data-journey-loading data-active="true" lang={locale}>
      <div className={styles.content}>
        <div className={styles.brand} aria-hidden="true">
          <svg viewBox="0 0 44 38" fill="none"><path d="M2 33 14 9l10 17 8-13 10 20H2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><circle cx="30" cy="6" r="2.8" fill="currentColor" /></svg>
          <span>miền đá.</span>
        </div>
        <svg className={styles.landscape} viewBox="0 0 640 280" fill="none" aria-hidden="true">
          <circle cx="467" cy="73" r="31" fill="#edd198" />
          <path d="M37 221 99 151 131 172 190 72Q197 60 207 75L248 151 286 127 339 193 391 107Q399 93 409 111L454 176 492 141 563 213Z" fill="#d9e2ce" />
          <path d="m197 68 8 89 35 35-46-16-17-40Z" fill="#c2d2b7" />
          <path d="M25 244 99 188 136 206 200 153Q211 144 222 159L253 206 301 164Q311 152 322 167L363 219 413 161Q424 147 434 165L468 210 518 177 611 244Z" fill="#9db79c" />
          <path d="m303 161 9 61 25 15-38-11-19-21Z" fill="#87a689" />
          <path d="M13 267q73-41 159-31t145 11q85-37 168-9t142 17v15H13Z" fill="#658c72" />
          <g className={styles.mist} fill="#f7f6ee" opacity=".74">
            <ellipse cx="180" cy="198" rx="125" ry="13" />
            <ellipse cx="458" cy="211" rx="135" ry="12" />
          </g>
          <path d="M-15 239Q177 185 352 219T660 211" stroke="#f7f6ee" strokeWidth="31" />
          <path d="M-15 239Q177 185 352 219T660 211" stroke="#ddcba3" strokeWidth="15" />
          <g transform="translate(280 179)">
            <g className={styles.busMotion}>
              <ellipse cx="42" cy="42" rx="42" ry="4" fill="#264f3b" opacity=".14" />
              <path d="M2 11Q2 3 11 3h55q17 0 22 20v13H2Z" fill="#c6764f" />
              <path d="M5 8h59q10 0 15 8H5Z" fill="#e0a16c" />
              <path d="M9 14h50v14H9Z" fill="#f4e2b4" />
              <path d="M66 14h6q9 3 11 14H66Z" fill="#b4c9b0" />
              <path d="M22 14v14m13-14v14m13-14v14" stroke="#b1744c" strokeWidth="2" />
              <path d="M4 31h80v6H4Z" fill="#315b43" />
              <path d="M69 29h11v9H69Z" fill="#e8bb84" />
              <path d="M2 37h86v3H2Z" fill="#f2d59e" />
              <circle cx="19" cy="38" r="7" fill="#294b39" /><circle cx="70" cy="38" r="7" fill="#294b39" />
              <circle cx="19" cy="38" r="3" fill="#e4d4ac" /><circle cx="70" cy="38" r="3" fill="#e4d4ac" />
              <path d="M83 29h5v4h-5Z" fill="#fff1bd" />
            </g>
          </g>
          <path d="M18 272h604" stroke="#d8e1ce" strokeWidth="1" />
        </svg>
        <h1>{vi ? "Miền xanh đang đợi." : "The highlands are calling."}</h1>
        <p className={styles.message}>{vi ? "Đang mở cung đường của bạn…" : "Finding your way to the mountains…"}</p>
        <div className={styles.progress} aria-hidden="true"><span /></div>
        <p className={styles.place}>HÀ GIANG, {vi ? "VIỆT NAM" : "VIETNAM"}</p>
      </div>
    </section>
  );
}
