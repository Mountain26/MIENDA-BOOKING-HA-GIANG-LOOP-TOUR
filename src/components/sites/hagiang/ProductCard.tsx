"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { money, type Product } from "./data";
import { ServiceIcon } from "./primitives";
import {
  homeCategories,
  homePath,
  homeProduct,
  serviceRoutes,
  useHomeCopy,
} from "./homepage-copy";
import styles from "./HomepageFull.module.css";

export function ProductCard({
  product: source,
}: {
  product: Product;
  onSelect?: (product: Product) => void;
}) {
  const { locale, t } = useHomeCopy();
  const product = homeProduct(source, locale);
  const category = homeCategories(locale).find(
    (c) => c.slug === product.category,
  )!;
  return (
    <article className={`product-card ${styles.card}`}>
      <div className="product-image">
        <Image
          src={`/sites/hagiang/${product.image}`}
          alt={t(
            "Cảnh quan hoặc minh họa Hà Giang, không phải cơ sở thực tế",
            "Ha Giang landscape or illustration; not a real property listing",
          )}
          fill
          sizes="(max-width:650px) 92vw, (max-width:950px) 46vw, 30vw"
        />
        <span className="product-badge">
          {product.image.startsWith("generated/")
            ? t("Ảnh minh họa AI", "AI illustration")
            : t("Lựa chọn minh họa", "Sample service")}
        </span>
        <span className="product-image-arrow" aria-hidden="true">
          <ArrowUpRight size={19} />
        </span>
      </div>
      <div className="product-info">
        <span className="product-type">
          <ServiceIcon category={product.category} size={14} />
          {category.label}
          <span>·</span>
          {product.duration}
        </span>
        <h3>
          <Link
            href={homePath(
              `/${serviceRoutes[product.category]}/${product.slug}`,
              locale,
            )}
          >
            {product.name}
          </Link>
        </h3>
        <p className="product-location">
          <MapPin size={13} />
          {product.location}
        </p>
        <div className="product-price">
          <span>
            <small>{t("Giá mẫu từ", "Sample price from")}</small>
            <strong>{money(product.price)}</strong>
            <small> / {category.unit}</small>
          </span>
          <span className="card-open" aria-hidden="true">
            <ArrowRight size={18} />
          </span>
        </div>
      </div>
    </article>
  );
}
