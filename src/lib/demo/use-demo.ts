"use client";
import { useEffect, useState } from "react";
import { catalog } from "@/lib/travel/catalog";
import {
  createDemoRepository,
  DEMO_CHANGED_EVENT,
  DemoError,
  readDemo,
  type DemoBooking,
} from "./repository";
export function browserRepository() {
  try {
    return createDemoRepository(window.localStorage, catalog);
  } catch {
    throw new DemoError("storage-unavailable");
  }
}
export function useDemoBookings() {
  const [bookings, setBookings] = useState<DemoBooking[]>([]);
  const [warning, setWarning] = useState<
    "corrupt" | "storage-unavailable" | null
  >(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const refresh = () => {
      try {
        const state = readDemo(window.localStorage, catalog);
        setBookings(state.bookings);
        setWarning(state.warning);
      } catch {
        setBookings([]);
        setWarning("storage-unavailable");
      }
      setReady(true);
    };
    queueMicrotask(refresh);
    window.addEventListener(DEMO_CHANGED_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(DEMO_CHANGED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return { bookings, warning, ready };
}
