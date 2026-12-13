"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ServiceSceneStory } from "./ServiceSceneStory";
import styles from "./ServiceMistScene.module.css";
import type { ServiceKey } from "@/lib/travel/types";

const FIREFLIES: [number, number][] = [
  [120, 470],
  [260, 510],
  [400, 450],
  [540, 520],
  [680, 480],
  [820, 530],
  [960, 460],
  [1100, 510],
  [1240, 470],
  [1360, 520],
  [190, 430],
  [350, 490],
  [490, 530],
  [630, 440],
  [770, 500],
  [910, 540],
  [1050, 480],
  [1200, 430],
  [70, 510],
  [300, 450],
  [590, 470],
  [700, 540],
  [1010, 430],
  [1300, 460],
];
const BIRDS = [
  { height: 84, duration: 24, delay: -4, drift: 14, flap: 3.1, size: 0.78 },
  { height: 172, duration: 29, delay: -14, drift: -25, flap: 4.4, size: 1 },
  { height: 120, duration: 22, delay: -16, drift: 12, flap: 3.7, size: 0.85 },
  { height: 196, duration: 30, delay: -9, drift: -17, flap: 4.1, size: 0.92 },
  { height: 148, duration: 25, delay: -17, drift: 20, flap: 3.4, size: 0.7 },
  { height: 58, duration: 28, delay: -6, drift: 18, flap: 4.8, size: 0.75 },
  { height: 215, duration: 23, delay: -12, drift: -29, flap: 3.9, size: 1.05 },
];

export function ServiceMistScene({ service }: { service: ServiceKey }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    let visible = true;
    const update = () => { scene.dataset.active = String(visible && !document.hidden); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(scene);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return (
    <svg
      ref={ref}
      data-active="true"
      className={styles.canvas}
      viewBox="0 0 1440 560"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      data-mist-scene={service}
    >
      <defs>
        <linearGradient id={`mist-sky-${service}`} x2="0" y2="1">
          <stop stopColor="#1c3a42" />
          <stop offset=".62" stopColor="#3d5c58" />
          <stop offset="1" stopColor="#c3c8ac" />
        </linearGradient>
        <linearGradient id={`mist-ridge-${service}`} x2="0" y2="1">
          <stop stopColor="#5f7d6d" />
          <stop offset="1" stopColor="#a9b99c" />
        </linearGradient>
        <linearGradient id={`mist-distant-ridge-${service}`} x2="0" y2="1">
          <stop stopColor="#586f67" />
          <stop offset=".52" stopColor="#657f72" />
          <stop offset="1" stopColor="#bcc5aa" />
        </linearGradient>
        <radialGradient id={`mist-moon-${service}`}>
          <stop stopColor="#f8dfa4" />
          <stop
            offset=".45"
            stopColor="#f8dfa4"
            stopOpacity=".45"
          />
          <stop
            offset="1"
            stopColor="#f8dfa4"
            stopOpacity="0"
          />
        </radialGradient>
      </defs>
      <path d="M0 0H1440V560H0Z" fill={`url(#mist-sky-${service})`} />
      <g className={styles.moonRise} data-scene-part="rising-moon">
        <circle
          className={styles.moonGlow}
          cx="1030"
          cy="150"
          r="125"
          fill={`url(#mist-moon-${service})`}
        />
        <circle
          className={styles.moonDisc}
          cx="1030"
          cy="150"
          r="50"
          fill="#f6d79a"
        />
      </g>
      <g fill="#10282d" opacity=".8" data-scene-part="bird-field">
        {BIRDS.map((bird, i) => (
          <g
            key={bird.height}
            className={styles.birdFlight}
            data-bird={i}
            style={{
              "--flight-height": `${bird.height}px`,
              "--flight-duration": `${bird.duration}s`,
              "--flight-drift": `${bird.drift}px`,
              "--rest-x": `${180 + i * 165}px`,
              "--flap-duration": `${bird.flap}s`,
              "--flap-delay": `${-i * 0.47}s`,
              animationDelay: `${bird.delay}s`,
            } as CSSProperties}
          >
            <g transform={`scale(${bird.size})`}>
              <path className={styles.farWing} d="M1 0Q3-5 9-6Q6-4 4 0L2 2Z" />
              <path d="M-8 2L-4 0Q-1-1 3-1Q4-3 7-1L9 0L6 1Q3 3-3 2L-7 3Z" />
              <path className={styles.nearWing} d="M2 0Q-2-5-11-6Q-7-4-5-1Q-2 2 2 1Z" />
            </g>
          </g>
        ))}
      </g>
      <path
        className={styles.distantRidge}
        d="M0 357 84 286 153 321 225 204Q243 173 266 206L303 276 347 246 421 334 487 245 555 298 627 190Q649 159 671 198L717 287 756 249 814 313 876 219Q901 188 922 229L964 295 1028 258 1081 321 1170 227Q1193 200 1217 239L1263 308 1327 276 1440 344V560H0Z"
        fill={`url(#mist-distant-ridge-${service})`}
      />
      <path
        d="M0 419Q131 339 241 387L302 331Q322 307 347 337L392 401 459 359 535 418 609 337Q631 309 653 343L701 399 756 359 828 417 896 333 950 388 1031 342 1088 402 1161 348 1222 399Q1332 338 1440 407V560H0Z"
        fill={`url(#mist-ridge-${service})`}
      />
      <path
        d="M0 500Q310 443 661 480T1440 463V560H0Z"
        fill="#b9c4a4"
      />
      <ellipse
        cx="720"
        cy="585"
        rx="980"
        ry="120"
        fill="#f3f1de"
        opacity=".5"
      />
      <g className={styles.fireflies}>
        {FIREFLIES.map(([x, y], i) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <g
              className={styles.fireflyRise}
              style={{
                animationDelay: `${(i % 9) * 0.8}s`,
                animationDuration: `${9 + (i % 5)}s`,
              }}
            >
              <circle
                className={styles.fireflyHalo}
                r={i % 4 === 0 ? 8 : 5.5}
                fill="#ffe6a3"
              />
              <circle
                className={styles.firefly}
                r={i % 5 === 0 ? 2.8 : 1.8}
                fill="#fff8dc"
              />
            </g>
          </g>
        ))}
      </g>
      <ServiceSceneStory service={service} />
    </svg>
  );
}
