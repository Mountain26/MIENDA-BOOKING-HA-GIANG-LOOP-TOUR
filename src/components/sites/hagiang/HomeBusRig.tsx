import type { CSSProperties } from "react";
import styles from "./MountainScene.module.css";

export function HomeBusRig({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <g
      data-scene-part="bus"
      style={{ "--cycle": "14s" } as CSSProperties}
    >
      <ellipse cx="122" cy="99" rx="110" ry="7" fill="#244f37" opacity=".25" />
      <path
        d="M10 28a17 17 0 0 1 17-17h170c18 0 31 17 31 39v35H10Z"
        fill="#cf6940"
      />
      <path d="M17 15h177c11 0 18 6 23 14H17Z" fill="#e49b63" />
      <path d="M11 60h213v25H11Z" fill="#a94e32" />
      <path d="M25 27h150v29H25Z" fill="#e7d6a3" />
      <path d="M186 27h17c11 4 16 15 16 29h-33Z" fill="#a6c8bd" />
      <path d="m195 30 13 23h-13Z" fill="#e4eee1" opacity=".5" />
      <g stroke="#a45d3d" strokeWidth="4">
        <path d="M49 27v29m25-29v29m25-29v29m25-29v29m25-29v29" />
      </g>
      <path
        d="M29 31v20m25-20v20m25-20v20m25-20v20m25-20v20m25-20v20"
        stroke="#fff2d2"
        strokeWidth="3"
      />
      <path d="M24 64h150v12H24Z" fill="#305e4a" />
      <text
        transform={mirrored ? "translate(196 0) scale(-1 1)" : undefined}
        x="98"
        y="73"
        textAnchor="middle"
        fill="#f7dcac"
        fontSize="6"
        letterSpacing="2"
      >
        LOOP · CABIN
      </text>
      <path d="M182 60h32v28h-32Z" fill="#303e32" />
      <g className={styles.door} data-scene-part="door">
        <path d="M182 60h32v28h-32Z" fill="#d9955d" />
        <path d="M186 63h10v16h-10Zm13 0h11v16h-11Z" fill="#b8d2be" />
        <path d="M198 60v28" stroke="#8e5839" strokeWidth="2" />
      </g>
      <path d="M9 85h220v7H9Z" fill="#e8bf80" />
      <path d="M221 68h9v9h-9Z" fill="#ffe6a1" className={styles.lamp} />
      <rect
        x="8"
        y="69"
        width="5"
        height="9"
        rx="1"
        fill="#f5b773"
        className={styles.lamp}
      />
      <g fill="#253e33" stroke="#e9d7ac" strokeWidth="4">
        <circle cx="49" cy="90" r="14" />
        <circle cx="191" cy="90" r="14" />
      </g>
      <g fill="#8eaa90">
        <circle cx="49" cy="90" r="5" />
        <circle cx="191" cy="90" r="5" />
      </g>
    </g>
  );
}
