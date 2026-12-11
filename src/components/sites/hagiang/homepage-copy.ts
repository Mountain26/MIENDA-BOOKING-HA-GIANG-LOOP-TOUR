"use client";

import { createContext, useContext } from "react";
import type { Locale, ServiceKey } from "@/lib/travel/types";
import { categories, type Category, type Product } from "./data";
import { catalog } from "@/lib/travel/catalog";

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
        tag: "Sample itinerary",
      }
    : product;
}
export const homepageFaq = [
  [
    "Tôi có thể đặt dịch vụ thật ở đây không?",
    "Can I make a real booking here?",
    "Chưa. Bạn chỉ tạo yêu cầu demo trên trình duyệt này. Không có yêu cầu được gửi đến nhân viên, không giữ chỗ hay xác nhận dịch vụ thật.",
    "Not yet. Requests are demos saved in this browser only. Nothing is sent to staff, inventory is not held, and no real reservation is confirmed.",
  ],
  [
    "Tôi nên bắt đầu lên kế hoạch từ đâu?",
    "Where should I start?",
    "Chọn loại dịch vụ, ngày và số khách để xem dữ liệu mẫu. Mở trang chi tiết để xem lịch trình, so sánh lựa chọn và tạo yêu cầu demo.",
    "Choose a service, date and group size to explore sample inventory. Open its detail page for itineraries, options and a demo request.",
  ],
  [
    "Tôi có cần thanh toán hoặc nhập thông tin cá nhân?",
    "Do I need to pay or enter personal details?",
    "Không. Bản demo không nhận thanh toán hoặc tên, số điện thoại, email thật. Mã yêu cầu và các lựa chọn mẫu được lưu tại máy này; bạn có thể xóa trong trang tra cứu.",
    "No. This demo accepts no payments or real names, phone numbers or emails. Your reference and sample choices stay on this device and can be removed from lookup.",
  ],
  [
    "Nếu chưa có kinh nghiệm lái xe đường núi?",
    "What if I am not experienced on mountain roads?",
    "Khám phá mục Easy Rider hoặc xe đưa đón. Khi sử dụng dịch vụ thật, cần xác minh điều kiện, giấy phép và an toàn trực tiếp với đơn vị cung cấp.",
    "Explore Easy Rider or private transfer options. Before using a real service, verify the provider’s conditions, licensing and safety arrangements.",
  ],
] as const;
