"use client";

import { BikeRig, BusRig, CarRig, PersonRig } from "./RouteArtwork";
import { HomeBusRig } from "@/components/sites/hagiang/HomeBusRig";
import { HomeLodgeRig } from "@/components/sites/hagiang/HomeLodgeRig";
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
const BIRDS: [number, number, number][] = [
  [180, 130, 0],
  [420, 100, 1.5],
  [700, 150, 3],
  [960, 110, 4.5],
  [1240, 140, 2],
  [1360, 90, 5.5],
  [80, 170, 6.5],
];

const BUS_SERVICES: ServiceKey[] = [
  "combos",
  "homestays",
  "bus-tickets",
  "tours",
];

export function ServiceMistScene({ service }: { service: ServiceKey }) {
  const night = service === "bus-tickets";
  const isBus = BUS_SERVICES.includes(service);
  const isBike =
    service === "motorbike-rentals" || service === "easy-riders";
  const lodge = service === "combos" || service === "homestays";
  const stop = service === "bus-tickets";
  const base = isBus
    ? { x: 640, y: 408, s: 0.55 }
    : isBike
      ? { x: 680, y: 430, s: 0.46 }
      : { x: 660, y: 435, s: 0.46 };
  const guestCount = lodge || stop ? 2 : service === "transfers" ? 1 : 0;
  return (
    <svg
      className={styles.canvas}
      viewBox="0 0 1440 560"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      data-mist-scene={service}
    >
      <defs>
        <linearGradient id={`mist-sky-${service}`} x2="0" y2="1">
          <stop stopColor={night ? "#1a3340" : "#1c3a42"} />
          <stop offset=".62" stopColor={night ? "#2c4a48" : "#3d5c58"} />
          <stop offset="1" stopColor={night ? "#a6baa8" : "#c3c8ac"} />
        </linearGradient>
        <linearGradient id={`mist-ridge-${service}`} x2="0" y2="1">
          <stop stopColor={night ? "#2e4d54" : "#5f7d6d"} />
          <stop offset="1" stopColor={night ? "#203c40" : "#a9b99c"} />
        </linearGradient>
        <radialGradient id={`mist-moon-${service}`}>
          <stop stopColor={night ? "#f4eccb" : "#f8dfa4"} />
          <stop
            offset=".45"
            stopColor={night ? "#f4eccb" : "#f8dfa4"}
            stopOpacity=".45"
          />
          <stop
            offset="1"
            stopColor={night ? "#f4eccb" : "#f8dfa4"}
            stopOpacity="0"
          />
        </radialGradient>
      </defs>
      <path d="M0 0H1440V560H0Z" fill={`url(#mist-sky-${service})`} />
      <circle
        className={styles.moonGlow}
        cx="1030"
        cy="150"
        r="150"
        fill={`url(#mist-moon-${service})`}
      />
      <circle
        cx="1030"
        cy="150"
        r="50"
        fill={night ? "#f4eccb" : "#f6d79a"}
        opacity=".92"
      />
      <g
        className={styles.birds}
        fill="none"
        stroke={night ? "#cdd9cd" : "#e7ead9"}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".55"
      >
        {BIRDS.map(([x, y, delay]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className={styles.bird} style={{ animationDelay: `${delay}s` }}>
              <path d="M-8 0q4-4 8 0q4-4 8 0" />
            </g>
          </g>
        ))}
      </g>
      <path
        d="M0 357 84 286 153 321 225 204Q243 173 266 206L303 276 347 246 421 334 487 245 555 298 627 190Q649 159 671 198L717 287 756 249 814 313 876 219Q901 188 922 229L964 295 1028 258 1081 321 1170 227Q1193 200 1217 239L1263 308 1327 276 1440 344V560H0Z"
        fill="#aebfa5"
        opacity=".35"
      />
      <path
        d="M0 419Q131 339 241 387L302 331Q322 307 347 337L392 401 459 359 535 418 609 337Q631 309 653 343L701 399 756 359 828 417 896 333 950 388 1031 342 1088 402 1161 348 1222 399Q1332 338 1440 407V560H0Z"
        fill={`url(#mist-ridge-${service})`}
      />
      <path
        d="M0 500Q310 443 661 480T1440 463V560H0Z"
        fill={night ? "#2a443e" : "#b9c4a4"}
      />
      <ellipse
        cx="720"
        cy="585"
        rx="980"
        ry="120"
        fill={night ? "#a9b9a6" : "#f3f1de"}
        opacity={night ? ".3" : ".5"}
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
      <g className={styles.stage}>
        {lodge && (
          <g transform="translate(840 310) scale(.8)">
            <HomeLodgeRig />
          </g>
        )}
        {stop && (
          <g transform="translate(920 392)">
            <path d="M0 96V0h70" stroke="#6f7f5f" strokeWidth="6" fill="none" />
            <rect
              x="18"
              y="0"
              width="70"
              height="30"
              rx="5"
              fill="#e7d4a4"
              stroke="#6f7f5f"
              strokeWidth="3"
            />
          </g>
        )}
        {service !== "tours" && (
          <g transform="translate(884 372)">
            <path d="M0 76V0" stroke="#6f7f5f" strokeWidth="3" />
            <g className={styles.flag}>
              <path d="M2 8h44l-9 10 9 10H2Z" fill="#c76a3a" />
            </g>
          </g>
        )}
        <g className={styles.vehicle}>
          <g transform={`translate(${base.x} ${base.y}) scale(${base.s})`}>
            {isBus ? (
              service === "bus-tickets" || service === "combos" ? (
                <HomeBusRig />
              ) : (
                <BusRig />
              )
            ) : isBike ? (
              <BikeRig passenger={service === "easy-riders"} />
            ) : (
              <CarRig />
            )}
          </g>
        </g>
        {Array.from({ length: guestCount }, (_, i) => (
          <g
            key={i}
            className={
              service === "bus-tickets" ? styles.boarder : styles.guest
            }
            style={{ animationDelay: `${i * 0.5}s` }}
          >
            <g
              transform={`translate(${(service === "bus-tickets" ? 880 : 800) + i * 18} 452) scale(.48)`}
            >
              <PersonRig color={["#dbac69", "#8ca879"][i]} backpack />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
