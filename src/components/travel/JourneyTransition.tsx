"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { JourneyLoading } from "./JourneyLoading";
import styles from "./JourneyLoading.module.css";

export function JourneyTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [completedPath, setCompletedPath] = useState<string | null>(null);
  const active = completedPath !== pathname;

  useEffect(() => {
    const timer = window.setTimeout(() => setCompletedPath(pathname), 1000);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [active]);

  return (
    <>
      {active && <div className={styles.overlay} data-journey-overlay><JourneyLoading locale={pathname.startsWith("/en") ? "en" : "vi"} /></div>}
      <div className={styles.routeContent} data-journey-content inert={active} aria-hidden={active || undefined}>{children}</div>
    </>
  );
}
