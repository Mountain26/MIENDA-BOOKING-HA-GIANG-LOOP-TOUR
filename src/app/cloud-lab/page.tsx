import type { Metadata } from "next";
import { CloudLab } from "@/components/sites/hagiang/CloudLab";

export const metadata: Metadata = {
  title: "Cloud lab · Booking Ha Giang Loop",
  robots: { index: false, follow: false },
};

export default function CloudLabPage() {
  return <CloudLab />;
}
