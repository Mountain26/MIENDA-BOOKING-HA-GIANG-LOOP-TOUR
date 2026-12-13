import { CornerDownRight, Star } from "lucide-react";
import type { Locale, ServiceKey } from "@/lib/travel/types";
import { seededReviews } from "@/lib/travel/review-seed";
import { text } from "@/lib/travel/i18n";
import { CardCollection } from "./CardCollection";
import styles from "./Reviews.module.css";

export function Reviews({ locale, service }: { locale: Locale; service?: ServiceKey }) {
  const records = seededReviews.filter((review) => !service || review.service === service);
  if (!records.length) return null;
  const average = records.reduce((sum, review) => sum + review.rating, 0) / records.length;
  const formattedAverage = average.toLocaleString(locale === "vi" ? "vi-VN" : "en-GB", { maximumFractionDigits: 1 });
  const t = (vi: string, en: string) => locale === "vi" ? vi : en;
  return (
    <section id="reviews" aria-labelledby="reviews-title" className={styles.section} data-review-section>
      <div className={styles.heading}>
        <div>
          <h2 id="reviews-title">{t("Những câu chuyện sau chuyến đi", "Stories from the road")}</h2>
          <p className={styles.note}>{t("Các đánh giá và phản hồi dưới đây là hư cấu.", "These reviews and replies are fictional.")}</p>
        </div>
        <div className={styles.score}>
          <Star size={20} fill="currentColor" aria-hidden="true" />
          <strong>{formattedAverage}</strong>
          <span>/ 5 · {records.length} {t("câu chuyện", "stories")}</span>
        </div>
      </div>
      <CardCollection className={styles.grid} locale={locale} label={t("Đánh giá và phản hồi", "Reviews and replies")}>
        {records.map((review) => {
          const nameParts = review.author.split(/\s+/);
          const initials = nameParts.length > 1
            ? nameParts[0].charAt(0) + nameParts[nameParts.length - 1].charAt(0)
            : review.author.charAt(0);
          return (
            <article key={review.id} className={styles.card} data-review-source={review.source}>
              <div className={styles.author}>
                <span className={styles.avatar} aria-hidden="true">{initials}</span>
                <div className={styles.identity}>
                  <strong>{review.author}</strong>
                  <div className={styles.stars} role="img" aria-label={`${review.rating} / 5 ${t("sao", "stars")}`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={15} fill={star <= review.rating ? "currentColor" : "none"} aria-hidden="true" />
                    ))}
                  </div>
                </div>
              </div>
              <h3>{text(review.title, locale)}</h3>
              <p className={styles.body}>{text(review.body, locale)}</p>
              <div className={styles.reply}>
                <CornerDownRight size={16} aria-hidden="true" className={styles.replyIcon} />
                <div>
                  <p className={styles.replyLabel}>{t("Phản hồi", "Reply")}</p>
                  <strong>Booking Ha Giang Loop</strong>
                  <p className={styles.replyBody}>{text(review.reply, locale)}</p>
                </div>
              </div>
            </article>
          );
        })}
      </CardCollection>
    </section>
  );
}

export function RatingSummary({ locale, service }: { locale: Locale; service: ServiceKey }) {
  const records = seededReviews.filter((review) => review.service === service);
  if (!records.length) return null;
  const average = records.reduce((sum, review) => sum + review.rating, 0) / records.length;
  return <a href="#reviews" className={styles.summary} aria-label={locale === "vi" ? "Xem đánh giá và phản hồi hư cấu" : "Read fictional reviews and replies"}>
    <Star size={13} fill="currentColor" aria-hidden="true" />
    <strong>{average.toLocaleString(locale === "vi" ? "vi-VN" : "en-GB", { maximumFractionDigits: 1 })}</strong>
    <span>({records.length})</span>
  </a>;
}
