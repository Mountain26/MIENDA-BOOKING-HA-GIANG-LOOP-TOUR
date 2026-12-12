"use client";

import { createContext, useContext } from "react";
import type { Locale, ServiceKey } from "@/lib/travel/types";
import { categories, type Category, type Product } from "./data";
import { publicCatalog as catalog } from "@/lib/travel/catalog";

export const HomeLocaleContext = createContext<Locale>("vi");
export function useHomeCopy() {
  const locale = useContext(HomeLocaleContext);
  return { locale, t: (vi: string, en: string) => (locale === "en" ? en : vi) };
}
export const serviceRoutes: Record<Category, ServiceKey> = {
  tour: "tours",
  "xe-cabin": "bus-tickets",
  homestay: "homestays",
  "thue-xe-may": "motorbike-rentals",
  "dua-don": "transfers",
  combo: "combos",
};
export function homePath(path: string, locale: Locale) {
  return locale === "en" ? `/en${path === "/" ? "" : path}` : path;
}
const englishCategories: Record<
  Category,
  { label: string; short: string; unit: string }
> = {
  tour: { label: "Loop tours", short: "Tours", unit: "guest" },
  "xe-cabin": { label: "Bus tickets", short: "Buses", unit: "guest" },
  homestay: { label: "Homestays", short: "Stays", unit: "night" },
  "thue-xe-may": {
    label: "Motorbike rentals",
    short: "Motorbikes",
    unit: "day",
  },
  "dua-don": { label: "Private transfers", short: "Transfers", unit: "trip" },
  combo: { label: "Combos", short: "Combos", unit: "guest" },
};
export function homeCategories(locale: Locale) {
  return categories.map((c) => ({
    ...c,
    ...(locale === "en" ? englishCategories[c.slug] : {}),
  }));
}
export function homeProduct(product: Product, locale: Locale): Product {
  if (locale === "vi") return product;
  const item = catalog.find((p) => p.slug === product.slug);
  return item
    ? {
        ...product,
        name: item.title.en,
        description: item.summary.en,
        duration: item.duration.en,
        features: item.highlights.map((x) => x.en),
        tag: "itinerary",
      }
    : product;
}
export const homepageFaq = [
  [
    "Nên dành bao nhiêu ngày cho Hà Giang?",
    "How many days should I spend in Ha Giang?",
    "Ba ngày cho những cung đường nổi bật; bốn ngày để có thêm thời gian nghỉ lại, thăm bản làng và đi theo nhịp của bạn. Xem từng lịch trình để chọn hành trình phù hợp.",
    "Three days for the essential roads, four days for more time in villages and quiet stays. Explore each itinerary to find your pace.",
  ],
  [
    "Tôi nên bắt đầu lên kế hoạch từ đâu?",
    "Where should I start?",
    "Chọn ngày đi, số người và cách di chuyển. Bạn có thể ghép xe cabin, nơi ở và trải nghiệm trong mục Combo hoặc chọn từng dịch vụ riêng.",
    "Choose your dates, group size and way to travel. Combine a cabin ride, a stay and experiences in Combos, or explore each service separately.",
  ],
  [
    "Tôi có cần thanh toán hoặc nhập thông tin cá nhân?",
    "Do I need to pay or enter personal details?",
    "Không có thanh toán trực tuyến. Bạn có thể chọn dịch vụ và lưu kế hoạch để xem lại trên thiết bị này.",
    "There are no online payments. Explore the services and save your plan to revisit on this device.",
  ],
  [
    "Nếu chưa có kinh nghiệm lái xe đường núi?",
    "What if I am not experienced on mountain roads?",
    "Khám phá mục Easy Rider hoặc xe đưa đón. Khi sử dụng dịch vụ thật, cần xác minh điều kiện, giấy phép và an toàn trực tiếp với đơn vị cung cấp.",
    "Explore Easy Rider or private transfer options. Before using a real service, verify the provider’s conditions, licensing and safety arrangements.",
  ],
] as const;
