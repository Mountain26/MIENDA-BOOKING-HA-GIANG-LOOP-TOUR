import { Star } from "lucide-react";
import type { Locale, ServiceKey } from "@/lib/travel/types";
import { seededReviews } from "@/lib/travel/review-seed";
import { text } from "@/lib/travel/i18n";
import { CardCollection } from "./CardCollection";
import styles from "./Reviews.module.css";

export function Reviews({ locale, service }: { locale: Locale; service?: ServiceKey }) {
  const records = seededReviews.filter((review) => !service || review.service === service);
  const average = records.reduce((sum, review) => sum + review.rating, 0) / records.length;
  const t = (vi: string, en: string) => locale === "vi" ? vi : en;
  return (
    <section id="reviews" className={styles.section} data-review-section>
      <div className={styles.heading}>
        <div><h2>{t("Những câu chuyện sau chuyến đi", "Stories from the road")}</h2>
          <p className={styles.note}>{t("Câu chuyện và phản hồi dựng sẵn để xem giao diện.", "Fictional stories and replies for this preview.")}</p>
        </div>
        <div className={styles.score}><Star size={21} fill="currentColor" /><strong>{average.toLocaleString(locale === "vi" ? "vi-VN" : "en-GB", { maximumFractionDigits: 1 })}</strong><span>/ 5 · {records.length} {t("câu chuyện", "stories")}</span></div>
      </div>
      <CardCollection className={styles.grid} locale={locale} label={t("Đánh giá và phản hồi", "Reviews and replies")}>
        {records.map((review) => <article key={review.id} className={styles.card} data-review-source={review.source}>
          <div className={styles.author}><span className={styles.avatar} aria-hidden="true">{review.author.charAt(0)}</span><strong>{review.author}</strong></div>
          <div className={styles.stars} role="img" aria-label={`${review.rating} / 5 ${t("sao", "stars")}`}>
            {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={14} className={star <= review.rating ? styles.filled : styles.unfilled} />)}
          </div>
          <h3>{text(review.title, locale)}</h3><p>{text(review.body, locale)}</p>
          <div className={styles.reply}><strong>{t("Phản hồi từ chúng mình", "Our reply")} · Booking Ha Giang Loop</strong><p>{text(review.reply, locale)}</p></div>
        </article>)}
      </CardCollection>
    </section>
  );
}

export function RatingSummary({ locale, service }: { locale: Locale; service: ServiceKey }) {
  const records = seededReviews.filter((review) => review.service === service);
  if (!records.length) return null;
  const average = records.reduce((sum, review) => sum + review.rating, 0) / records.length;
  return <a href="#reviews" className={styles.summary} aria-label={locale === "vi" ? "Xem câu chuyện dựng sẵn và phản hồi" : "Read preview stories and replies"}>
    <Star size={13} fill="currentColor" aria-hidden="true" />
    <strong>{average.toLocaleString(locale === "vi" ? "vi-VN" : "en-GB", { maximumFractionDigits: 1 })}</strong>
    <span>({records.length})</span>
  </a>;
}
