import { articles, staticTitles, type StaticKey } from "./editorial";
import { publicCatalog as catalog, services } from "./catalog";
import { pathFor, text } from "./i18n";
import type { Locale, ServiceKey, TravelProduct } from "./types";

type RouteInfo = {
  locale: Locale;
  clean: string;
  title: string;
  description: string;
} & (
  | { kind: "home" }
  | { kind: "catalog"; service: ServiceKey }
  | { kind: "product"; product: TravelProduct }
  | { kind: "guides" }
  | { kind: "map" }
  | { kind: "article"; article: (typeof articles)[number] }
  | { kind: "static"; page: StaticKey }
);
export function resolveRoute(segments: string[]): RouteInfo | null {
  const locale: Locale = segments[0] === "en" ? "en" : "vi";
  const parts = locale === "en" ? segments.slice(1) : segments;
  const clean = "/" + parts.join("/");
  const common = {
    locale,
    clean,
    description:
      locale === "vi"
        ? "Khám phá Hà Giang cùng MIENDA. Dịch vụ và yêu cầu trên bản demo là dữ liệu mẫu; chưa gửi cho nhân viên."
        : "Explore Ha Giang with MIENDA. Demo services and requests use sample data and are not sent to staff.",
  };
  if (!parts.length)
    return {
      ...common,
      kind: "home",
      title:
        locale === "vi"
          ? "Hành trình Hà Giang theo cách của bạn"
          : "Your journey through Ha Giang",
    };
  const service = services.find((s) => s.key === parts[0]);
  if (service && parts.length === 1)
    return {
      ...common,
      kind: "catalog",
      service: service.key,
      title: text(service.title, locale),
      description: text(service.description, locale),
    };
  if (service && parts.length === 2) {
    const product = catalog.find(
      (p) => p.service === service.key && p.slug === parts[1],
    );
    return product
      ? {
          ...common,
          kind: "product",
          product,
          title: text(product.title, locale),
          description: text(product.summary, locale),
        }
      : null;
  }
  if (parts[0] === "travel-guide" && parts.length === 1)
    return {
      ...common,
      kind: "guides",
      title: locale === "vi" ? "Cẩm nang Hà Giang" : "Ha Giang travel guide",
    };
  if (parts[0] === "travel-guide" && parts[1] === "ban-do-check-in" && parts.length === 2)
    return { ...common, kind: "map", title: locale === "vi" ? "Bản đồ & check-in Hà Giang" : "Hà Giang map & check-in", description: locale === "vi" ? "Khám phá bản đồ Hà Giang Loop, các điểm check-in và câu chuyện trên đường." : "Explore the Hà Giang Loop map, check-in spots and stories along the route." };
  if (parts[0] === "travel-guide" && parts.length === 2) {
    const article = articles.find((a) => a.slug === parts[1]);
    return article
      ? {
          ...common,
          kind: "article",
          article,
          title: text(article.title, locale),
          description: text(article.summary, locale),
        }
      : null;
  }
  if (parts.length === 1 && Object.hasOwn(staticTitles, parts[0])) {
    const page = parts[0] as StaticKey;
    return {
      ...common,
      kind: "static",
      page,
      title: text(staticTitles[page], locale),
    };
  }
  return null;
}
export function allRoutePaths() {
  const base = [
    "/",
    ...services.map((s) => `/${s.key}`),
    ...catalog.map((p) => `/${p.service}/${p.slug}`),
    "/travel-guide",
    "/travel-guide/ban-do-check-in",
    ...articles.map((a) => `/travel-guide/${a.slug}`),
    ...Object.keys(staticTitles).map((p) => `/${p}`),
  ];
  return (["vi", "en"] as const).flatMap((locale) =>
    base.map((path) => pathFor(path, locale)),
  );
}
export const siteOrigin = () =>
  process.env.NEXT_PUBLIC_SITE_URL || "https://bookinghagiangloop.com";
