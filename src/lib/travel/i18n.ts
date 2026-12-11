import type { Locale, Localized } from "./types";
export function text(value: Localized, locale: Locale) {
  return value[locale];
}
export function pathFor(path: string, locale: Locale) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return locale === "en" ? `/en${clean === "/" ? "" : clean}` : clean;
}
export function money(amount: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-GB", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(amount);
}
