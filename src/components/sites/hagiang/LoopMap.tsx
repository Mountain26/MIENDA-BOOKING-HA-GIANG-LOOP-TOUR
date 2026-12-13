"use client";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Camera, ChevronDown, Flag, Maximize2, Minus, Move, Mountain, Plus } from "lucide-react";
import { loopDestinations, loopDistances, loopStops } from "@/lib/travel/loop-destinations";
import { pathFor, text } from "@/lib/travel/i18n";
import { LoopMapVehicle } from "./LoopMapVehicle";
import { LoopBike } from "./LoopBike";
import { LoopMapTerrain } from "./LoopMapTerrain";
import { useHomeCopy } from "./homepage-copy";
import { useLoopMapControls } from "./useLoopMapControls";
import styles from "./LoopMap.module.css";
import type { Locale } from "@/lib/travel/types";

const width = 1200, height = 1300, duration = 64;
// Original schematic traced to the owner's north/south route layout.
export const loopRoad = "M320 1155 C315 1120 264 1138 275 1100S257 1067 245 1010 C237 978 279 972 262 944S219 915 243 884S240 834 260 800 C270 768 222 759 233 730S211 706 224 681S229 650 245 630 C260 604 298 635 318 608S348 595 368 568S410 564 435 540 C451 522 405 510 420 491S468 483 443 463S423 449 430 435 C435 409 467 432 472 407S499 391 486 372S488 358 505 345 C531 333 503 318 526 303S541 299 552 285S560 277 575 275 C614 253 635 277 650 252S670 253 690 235 C720 209 716 185 750 181S765 153 790 145 C817 129 787 109 813 99S823 72 840 65 C891 54 853 109 885 130S903 170 925 183S919 228 945 280 C958 309 1004 303 989 337S1036 366 1011 390S1008 408 1020 425 C1035 451 991 453 1002 479S967 500 978 522S974 539 960 550 C939 572 977 589 957 609S976 642 949 661S948 694 935 710 C918 738 881 717 870 748S835 744 819 773S782 784 755 810 C725 838 771 856 736 877S730 915 701 927S662 941 672 963S651 993 635 1010 C616 1038 574 1020 558 1054S519 1069 510 1092S474 1080 455 1109 C430 1147 390 1102 375 1134S345 1169 320 1155Z";
const alternatives = [
  "M260 800C315 796 330 755 365 690S387 595 435 540",
  "M690 235C733 269 759 308 815 307S904 267 945 280",
  "M960 550C997 570 1005 551 1035 578S1076 587 1100 610",
  "M635 1010C587 1000 578 952 533 951S491 917 440 910S327 853 260 800",
];

const branchRoad = loopRoad
  .replace("C270 768 222 759 233 730S211 706 224 681S229 650 245 630 C260 604 298 635 318 608S348 595 368 568S410 564 435 540", "C315 796 330 755 365 690S387 595 435 540")
  .replace("C720 209 716 185 750 181S765 153 790 145 C817 129 787 109 813 99S823 72 840 65 C891 54 853 109 885 130S903 170 925 183S919 228 945 280", "C733 269 759 308 815 307S904 267 945 280")
  .replace("C939 572 977 589 957 609", "C997 570 1005 551 1035 578S1076 587 1100 610 C1076 587 1065 605 1035 578S997 570 960 550 C939 572 977 589 957 609")
  .replace("C616 1038 574 1020 558 1054S519 1069 510 1092S474 1080 455 1109 C430 1147 390 1102 375 1134S345 1169 320 1155Z", "C587 1000 578 952 533 951S491 917 440 910S327 853 260 800 C240 834 267 853 243 884S245 916 262 944S237 978 245 1010 C257 1067 286 1065 275 1100S315 1120 320 1155Z");

function MapArtwork({ svgRef }: { svgRef: React.RefObject<SVGSVGElement | null> }) {
  const id = useId(), road = id+"-road", bike = id+"-bike", flag = id+"-flag";
  return <svg ref={svgRef} className={styles.art} viewBox={"0 0 "+width+" "+height} aria-hidden="true" data-loop-art>
    <defs><path id={road} d={loopRoad} /><path id={road+"-branches"} d={branchRoad} /><LoopBike bike={bike} flag={flag} /></defs>
    <LoopMapTerrain />
    <g className={styles.secondaryRoad}>{alternatives.map(d => <path key={d} d={d} />)}</g>
    <use href={"#"+road} className={styles.roadEdge} /><use href={"#"+road} className={styles.road} />
    <path className={styles.riverRoad} d={alternatives[2]} />
    {loopDistances.map(leg => <g key={leg.from + leg.to} transform={"translate("+leg.x+" "+leg.y+")"} className={styles.distance}>
      <rect x="-47" y="-15" width="94" height="30" rx="15" /><text textAnchor="middle" dominantBaseline="central">{leg.km.includes("chiều") ? "≈ 25 km" : leg.km+" km"}</text>
    </g>)}
    <g className={styles.parked} transform="translate(320 1155) scale(.58)"><use href={"#"+bike} /><use href={"#"+flag} /></g>
    <g className={styles.parked} transform="translate(960 550) scale(.58)"><use href={"#"+bike} /><use href={"#"+flag} /></g>
    <LoopMapVehicle routeId={road} bikeId={bike} flagId={flag} duration={duration} phase={0} index={0} />
    <LoopMapVehicle routeId={road+"-branches"} bikeId={bike} flagId={flag} duration={72} phase={29} index={1} />
  </svg>;
}

export function LoopMap({ locale: requestedLocale, dedicated = false }: { locale?: Locale; dedicated?: boolean } = {}) {
  const homeCopy = useHomeCopy();
  const locale = requestedLocale ?? homeCopy.locale;
  const t = (vi: string, en: string) => locale === "vi" ? vi : en;
  const [selected, setSelected] = useState("km0");
  const svgRef = useRef<SVGSVGElement>(null), started = useRef(false);
  const { viewport, canvas, canvasWidth, zoom, changeZoom, fit, centerOn } = useLoopMapControls();
  const storyId = useId();
  const stop = loopStops.find(place => place.id === selected) || loopStops[0];
  const destination = loopDestinations.find(place => place.slug === stop.slug)!;
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !document.hidden && !reduced.matches) {
        if (!started.current) { svg.setCurrentTime(0); started.current = true; }
        svg.setAttribute("data-started", "true"); svg.unpauseAnimations();
      } else svg.pauseAnimations();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(svg); document.addEventListener("visibilitychange", update); reduced.addEventListener("change", update); update();
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); reduced.removeEventListener("change", update); };
  }, []);
  function selectStop(id: string) {
    setSelected(id);
    const point = loopStops.find(place => place.id === id);
    if (point) centerOn(point.x / width, point.y / height);
  }
  return <section className={`container ${styles.section}`} id="loop-map" aria-labelledby="loop-map-title" data-dedicated={dedicated || undefined}>
    <header className={styles.heading}><div>
      {dedicated ? <h1 id="loop-map-title">{t("Bản đồ & check-in Hà Giang", "Hà Giang map & check-in")}</h1> : <h2 id="loop-map-title">{t("Hà Giang, một vòng để nhớ.", "Hà Giang. A loop to remember.")}</h2>}
      <p>{t("Từ Km 0 lên miền đá, qua những khúc cua và trở về. Chạm từng điểm để khám phá câu chuyện trên đường.", "From Km 0 to the karst highlands and back. Select a stop to discover the places along the way.")}</p>
    </div><Link href={pathFor("/travel-guide", locale)}>{t("Cẩm nang Hà Giang", "Hà Giang travel guide")}<ArrowRight size={18} /></Link></header>
    <div className={styles.atlas}>
      <div className={styles.mapBar}><span><Mountain size={18} />HÀ GIANG LOOP</span><span className={styles.panHint}><Move size={15} />{t("Kéo để xem bản đồ", "Drag to explore")}</span><span className={styles.key}><i />{t("Cung đường", "Route")}<i />{t("Nhánh ghé thêm", "Side trip")}</span></div>
      <div className={styles.mapFrame}>
      <div className={styles.viewport} ref={viewport} tabIndex={0} role="region" aria-label={t("Bản đồ Hà Giang: kéo để di chuyển, lăn chuột để thu phóng; bàn phím +, − và 0", "Hà Giang map: drag to pan, scroll to zoom; keyboard +, − and 0")}>
        <div className={styles.stage} style={{ "--map-width": canvasWidth + "px" } as CSSProperties}>
        <div className={styles.canvas} ref={canvas} data-zoomed-out={zoom < .7} style={{ width: canvasWidth }}><MapArtwork svgRef={svgRef} />
          {loopStops.map(place => <button key={place.id} type="button" className={styles.marker} data-side={place.side} data-kind={place.kind} data-branch={"branch" in place || undefined} aria-pressed={selected === place.id} aria-controls={storyId} onClick={() => selectStop(place.id)} style={{ "--point-x": place.x / width * 100+"%", "--point-y": place.y / height * 100+"%" } as CSSProperties}>
            <span className={styles.pin} aria-hidden="true">{place.kind === "start" ? <span>0</span> : place.kind === "flag" ? <Flag size={12} /> : <Camera size={12} strokeWidth={2.3} />}</span><span className={styles.label}>{place.name}</span>
          </button>)}
        </div>
        </div>
      </div>
      <div className={styles.zoomControls} role="group" aria-label={t("Thu phóng bản đồ", "Map zoom")}>
        <button type="button" onClick={() => changeZoom(1)} disabled={zoom >= 3} aria-label={t("Phóng to", "Zoom in")}><Plus size={19} /></button>
        <button type="button" onClick={() => changeZoom(-1)} disabled={zoom <= .25} aria-label={t("Thu nhỏ", "Zoom out")}><Minus size={19} /></button>
        <button type="button" onClick={fit} aria-label={t("Xem toàn tuyến", "Fit whole route")} title={t("Xem toàn tuyến", "Fit whole route")}><Maximize2 size={17} /></button>
        <span aria-hidden="true">{Math.round(zoom * 100)}%</span>
      </div>
      </div>
      <div className={styles.selection} id={storyId}><div className={styles.selectedPlace} aria-live="polite" aria-atomic="true"><Camera size={23} /><div><h3>{stop.name}</h3><p>{text(destination.summary, locale)}</p></div></div><Link href={pathFor("/travel-guide/"+stop.slug, locale)}>{t("Khám phá địa điểm", "Explore this place")}<ArrowRight size={18} /></Link></div>
    </div>
    <div className={styles.stopDirectory} aria-label={t("Chọn nhanh điểm đến", "Choose a destination")}><p>{t("Bạn muốn dừng ở đâu?", "Where would you stop?")}<ChevronDown size={16} /></p><select className={styles.mobileStopSelect} aria-label={t("Chọn điểm dừng trên bản đồ", "Choose a map stop")} value={selected} onChange={event => selectStop(event.target.value)}>{loopStops.map(place => <option key={place.id} value={place.id}>{place.name}</option>)}</select><div>{loopStops.map(place => <button type="button" key={place.id} aria-pressed={selected === place.id} onClick={() => selectStop(place.id)}>{place.name}</button>)}</div></div>
    <details className={styles.distances}><summary>{t("Khoảng cách các chặng · tham khảo", "Stage distances · approximate")}</summary><dl>{loopDistances.map(leg => <div key={leg.from + leg.to}><dt>{leg.from} → {leg.to}</dt><dd>{leg.km.includes("chiều") ? t("≈ 25 km / chiều", "≈ 25 km each way") : leg.km + " km"}</dd></div>)}</dl><p>{t("Đã đối chiếu hai bảng tuyến. Khoảng cách thay đổi theo nhánh và điểm đầu cuối; hình dáng map là sơ đồ minh họa.", "Compared against two route tables. Distances vary by road and endpoints; the map is an illustrated schematic.")}</p></details>
  </section>;
}

