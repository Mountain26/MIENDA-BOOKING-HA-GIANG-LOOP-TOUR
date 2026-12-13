import { withBasePath } from "@/lib/site-path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Homepage } from "@/components/sites/hagiang/Homepage";
import { LoopMap } from "@/components/sites/hagiang/LoopMap";
import { LoopMapStory } from "@/components/travel/LoopMapStory";
import { SiteShell } from "@/components/travel/SiteShell";
import { CatalogPage } from "@/components/travel/Catalog";
import { ProductDetailPage } from "@/components/travel/ProductDetail";
import { BookingLookup } from "@/components/travel/BookingLookup";
import { DemoAdmin } from "@/components/travel/DemoAdmin";
import {
  GuideListing,
  GuidePage,
  StaticPage,
} from "@/components/travel/Editorial";
import { allRoutePaths, resolveRoute, siteOrigin } from "@/lib/travel/routes";
import { pageMetadata } from "@/lib/travel/metadata";
import { pathFor } from "@/lib/travel/i18n";

type Props = { params: Promise<{ path: string[] }> };
// All demo routes are enumerated; reject unknown routes before streaming a shell.
export const dynamicParams = false;
export function generateStaticParams() {
  return allRoutePaths()
    .filter((p) => p !== "/")
    .map((p) => ({ path: p.slice(1).split("/") }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = resolveRoute((await params).path);
  if (!route) return { title: "Page not found", robots: { index: false } };
  return pageMetadata(
    route.title,
    route.description,
    route.clean,
    route.locale,
  );
}
export default async function Page({ params }: Props) {
  const route = resolveRoute((await params).path);
  if (!route) notFound();
  if (route.kind === "home") return <Homepage locale={route.locale} />;
  const locale = route.locale;
  let content;
  switch (route.kind) {
    case "catalog":
      content = (
        <CatalogPage
          key={`catalog-${route.service}-${locale}`}
          service={route.service}
          locale={locale}
        />
      );
      break;
    case "product":
      content = (
        <ProductDetailPage
          key={`product-${route.product.id}-${locale}`}
          product={route.product}
          locale={locale}
        />
      );
      break;
    case "guides":
      content = <GuideListing key={`guides-${locale}`} locale={locale} />;
      break;
    case "map":
      content = <><LoopMap key={`map-${locale}`} locale={locale} dedicated /><LoopMapStory locale={locale} /></>;
      break;
    case "article":
      content = (
        <GuidePage
          key={`article-${route.article.slug}-${locale}`}
          article={route.article}
          locale={locale}
        />
      );
      break;
    case "static":
      content =
        route.page === "booking-lookup" ? (
          <BookingLookup key={`lookup-${locale}`} locale={locale} />
        ) : route.page === "demo-admin" ? (
          <DemoAdmin key={`admin-${locale}`} locale={locale} />
        ) : (
          <StaticPage
            key={`static-${route.page}-${locale}`}
            page={route.page}
            locale={locale}
          />
        );
      break;
  }
  const url = new URL(withBasePath(pathFor(route.clean, locale)), siteOrigin()).href;
  const structured =
    route.kind === "article"
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: route.title,
          description: route.description,
          inLanguage: locale,
          author: { "@type": "Organization", name: "MIENDA" },
          mainEntityOfPage: url,
        }
      : {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "MIENDA",
              item: new URL(withBasePath(pathFor("/", locale)), siteOrigin()).href,
            },
            { "@type": "ListItem", position: 2, name: route.title, item: url },
          ],
        };
  return (
    <SiteShell locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structured).replace(/</g, "\\u003c"),
        }}
      />
      {content}
    </SiteShell>
  );
}
