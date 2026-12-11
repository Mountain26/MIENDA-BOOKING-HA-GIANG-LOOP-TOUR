"use client";
import { SiteShell } from "@/components/travel/SiteShell";
import { usePathname } from "next/navigation";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const locale = usePathname()?.startsWith("/en") ? "en" : "vi";
  return (
    <SiteShell locale={locale}>
      <div className="travel-container travel-empty" role="alert">
        <p className="travel-eyebrow">MIENDA</p>
        <h1 className="travel-title">
          {locale === "vi"
            ? "Mình tạm dừng một chút nhé."
            : "Let’s take a brief pause."}
        </h1>
        <p>
          {locale === "vi"
            ? "Không tải được nội dung. Chưa có yêu cầu nào được gửi cho nhân viên."
            : "We couldn’t load this content. No request has been sent to staff."}
        </p>
        <button className="travel-button" type="button" onClick={reset}>
          {locale === "vi" ? "Thử lại" : "Try again"}
        </button>
      </div>
    </SiteShell>
  );
}
