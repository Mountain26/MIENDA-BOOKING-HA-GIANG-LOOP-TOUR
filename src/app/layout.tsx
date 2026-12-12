import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lora } from "next/font/google";
import "./globals.css";
import "./travel.css";
import { ScrollReset } from "@/components/travel/ScrollReset";
import { JourneyTransition } from "@/components/travel/JourneyTransition";
import { withBasePath } from "@/lib/site-path";

const vietnam = Be_Vietnam_Pro({
  variable: "--font-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const editorial = Lora({
  variable: "--font-editorial",
  subsets: ["latin", "vietnamese"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://bookinghagiangloop.com",
  ),
  title: {
    default: "MIENDA · Your journey starts here",
    template: "%s | MIENDA",
  },
  description:
    "MIENDA: tours, bus tickets, homestays and local experiences. Sample inventory and device-local demo booking requests; no online payment.",
  robots: { index: false, follow: false },
  icons: { icon: withBasePath("/icon.svg") },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${vietnam.variable} ${editorial.variable}`}>
      <head>
        <link rel="license" href={withBasePath("/sites/hagiang/credits.json")} />
      </head>
      <body>
        <ScrollReset />
        <JourneyTransition>{children}</JourneyTransition>
      </body>
    </html>
  );
}
