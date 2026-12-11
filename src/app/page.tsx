import { Homepage } from "@/components/sites/hagiang/Homepage";
import { pageMetadata } from "@/lib/travel/metadata";

export const metadata = pageMetadata(
  "Hành trình Hà Giang theo cách của bạn",
  "Khám phá tour, xe cabin, homestay và những cung đường Hà Giang. Bản demo với giá mẫu, chưa gửi yêu cầu cho nhân viên.",
  "/",
  "vi",
);

export default function Home() {
  return <Homepage />;
}
