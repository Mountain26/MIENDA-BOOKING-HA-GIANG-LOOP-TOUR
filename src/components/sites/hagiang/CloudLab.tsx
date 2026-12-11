"use client";

import { useRef, useState } from "react";
import Image from "@/components/SiteImage";
import Link from "next/link";
import { MiendaCloudCurtain } from "./MiendaCloudCurtain";
import { MiendaAmbientClouds } from "./MiendaAmbientClouds";
import styles from "./CloudLab.module.css";

export function CloudLab() {
  const scene = useRef<HTMLDivElement>(null);
  const [comparison, setComparison] = useState(false);
  const [paused, setPaused] = useState(false);
  const [sample, setSample] = useState<number | null>(null);

  function replay() {
    scene.current?.getAnimations({ subtree: true }).forEach(animation => {
      animation.currentTime = 0;
      animation.play();
    });
    setSample(null);
    setPaused(false);
  }

  function seek(seconds: number) {
    scene.current?.getAnimations({ subtree: true }).forEach(animation => {
      animation.pause();
      animation.currentTime = seconds * 1000;
    });
    setSample(seconds);
    setPaused(true);
  }

  function togglePause() {
    scene.current?.getAnimations({ subtree: true }).forEach(animation => {
      if (paused) animation.play();
      else animation.pause();
    });
    setPaused(!paused);
    setSample(null);
  }

  return (
    <main className={styles.lab}>
      <header className={styles.header}>
        <Link href="/">← Booking Ha Giang Loop</Link>
        <h1>Phòng thử mây Hà Giang</h1>
        <p>Màn mây mở thung lũng, rồi nhường chỗ cho những dải sương trôi.</p>
        <div className={styles.controls}>
          <button onClick={replay}>Phát lại / Replay</button>
          <button onClick={togglePause} aria-pressed={paused}>Tạm dừng / Pause</button>
          <button onClick={() => setComparison(!comparison)} aria-pressed={comparison}>So sánh / Compare</button>
          {[0, 1, 2, 3.2, 5].map(time => <button key={time} aria-pressed={sample === time} onClick={() => seek(time)}>{time}s</button>)}
        </div>
        <p className={styles.note} role="status">{sample === null ? (paused ? "Đang tạm dừng" : "Đang phát") : `Mẫu tĩnh tại ${sample}s`} · Chế độ giảm chuyển động giữ ảnh và mây tĩnh.</p>
      </header>
      <div className={styles.grid} data-comparison={comparison} ref={scene}>
        <section className={styles.frame} data-lab-scene="effects" aria-label="Ảnh với hiệu ứng mây">
          <Image src="/sites/hagiang/panorama.jpg" alt="Núi và thung lũng Hà Giang" fill sizes={comparison ? "(max-width: 800px) 100vw, 50vw" : "100vw"} priority />
          <div className={styles.shade} />
          <MiendaAmbientClouds edgeMist />
          <MiendaCloudCurtain />
          <div className={styles.copy}><span>HÀ GIANG · MÂY VÀ ĐÁ</span><h2>Một miền thương,<br /><em>mở giữa tầng mây.</em></h2><Link href="/#booking">Khám phá hành trình →</Link></div>
          <span className={styles.label}>Ảnh + mây mới</span>
        </section>
        {comparison && <section className={styles.frame} data-lab-scene="plain" aria-label="Cùng ảnh không có hiệu ứng mây">
          <Image src="/sites/hagiang/panorama.jpg" alt="Cùng góc nhìn Hà Giang để đối chiếu" fill sizes="(max-width: 800px) 100vw, 50vw" />
          <div className={styles.shade} />
          <div className={styles.copy}><span>HÀ GIANG · MÂY VÀ ĐÁ</span><h2>Một miền thương,<br /><em>mở giữa tầng mây.</em></h2><Link href="/#booking">Khám phá hành trình →</Link></div>
          <span className={styles.label}>Cùng ảnh · không hiệu ứng</span>
        </section>}
      </div>
      <footer className={styles.header}>
        <p>Ảnh “Ha Giang panorama bis” — Velvet, <a href="https://commons.wikimedia.org/wiki/File:Ha_Giang_panorama_bis.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Cắt khung và phủ màu bằng CSS.</p>
        <p>So sánh dùng cùng ảnh Hà Giang để nhìn rõ tác động của mây. Các mốc 0–5s dừng cả màn mở và mây trôi; Phát lại bắt đầu từ đầu.</p>
      </footer>
    </main>
  );
}
