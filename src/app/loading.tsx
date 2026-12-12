"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { JourneyLoading } from "@/components/travel/JourneyLoading";

export default function Loading() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    let visible = true;
    const update = () => { scene.dataset.active = String(visible && !document.hidden); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(scene);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return <JourneyLoading sceneRef={ref} locale={pathname.startsWith("/en") ? "en" : "vi"} />;
}
