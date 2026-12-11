"use client";

import { usePathname } from "next/navigation";

export function RouteCloudReveal() {
  const pathname = usePathname();
  return (
    <div key={pathname} className="route-cloud" aria-hidden="true">
      <span className="route-cloud-half route-cloud-left" />
      <span className="route-cloud-half route-cloud-right" />
    </div>
  );
}
