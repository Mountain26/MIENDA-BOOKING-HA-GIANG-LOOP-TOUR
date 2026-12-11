import Link from "next/link";
import { SiteHeader } from "@/components/travel/SiteShell";

// A static bilingual fallback avoids pathname-dependent hydration mismatches on
// Next's pre-rendered /_not-found boundary. All links target known demo routes.
export default function NotFound() {
  return (
    <div className="travel-site">
      <SiteHeader locale="vi" pathOverride="/" />

      <main id="page-content" className="travel-container travel-empty">
        <p className="travel-eyebrow">404 · A DIFFERENT TURN</p>
        <h1 className="travel-title" style={{ marginInline: "auto" }}>
          <span lang="vi">Lạc đường một chút?</span>
          <br />
          <span lang="en">Let’s find another road.</span>
        </h1>
        <p lang="vi">
          Trang này chưa có trên bản đồ. Quay về trang chủ để chọn một hành
          trình khác.
        </p>
        <p lang="en">
          This page isn’t on our map. Return home to find another journey.
        </p>
        <div
          className="travel-inline-links"
          style={{ justifyContent: "center" }}
        >
          <Link className="travel-button" href="/" lang="vi">
            Về trang chủ
          </Link>
          <Link
            className="travel-button travel-button-outline"
            href="/en"
            lang="en"
          >
            Back to English homepage
          </Link>
        </div>
      </main>
    </div>
  );
}
