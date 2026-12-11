"use client";
import { SiteHeader } from "@/components/travel/SiteShell";
import { useHomeCopy } from "./homepage-copy";
/** Homepage composes exactly the same navigation component as every route. */
export function Header() {
  const { locale } = useHomeCopy();
  return (
    <SiteHeader
      locale={locale}
      variant="transparent"
      contentId="main-content"
    />
  );
}
