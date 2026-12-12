import styles from "./ServiceMistScene.module.css";

/** Feet are at (0, 0), so a person always meets the ground or their seat. */
export function SceneCharacter({
  color = "#d7a66a",
  walking = false,
  greeting = false,
  flag = false,
  flagLabel = "HÀ GIANG LOOP",
  helmet = false,
}: {
  color?: string;
  walking?: boolean;
  greeting?: boolean;
  flag?: boolean;
  flagLabel?: string;
  helmet?: boolean;
}) {
  return (
    <g className={`${walking ? styles.walking : ""} ${greeting ? styles.greeting : ""}`}>
      <ellipse cy="1" rx="12" ry="2.5" fill="#173c35" opacity=".17" />
      <g className={styles.bodyBob}>
        <g stroke="#29483e" strokeWidth="5" strokeLinecap="round" fill="none">
          <path className={styles.leftLeg} d="M-4-20-5-10-8 0" />
          <path className={styles.rightLeg} d="M4-20 5-10 8 0" />
        </g>
        <path d="M-8-39Q0-44 8-39L9-20H-9Z" fill={color} />
        <path d="M-6-39v17" stroke="#fff4d3" strokeWidth="1.3" opacity=".5" />
        <path className={styles.leftArm} d="M-7-36-12-27-9-23" stroke="#dab38b" strokeWidth="4" strokeLinecap="round" fill="none" />
        <g className={styles.rightArm}>
          <path d="M7-36 13-28 17-30" stroke="#dab38b" strokeWidth="4" strokeLinecap="round" fill="none" />
          {flag && (
            <g data-scene-part="handheld-flag">
              <path d="M17-27V-79" stroke="#e4c98e" strokeWidth="2" />
              <g className={styles.flag}>
                <path d="M18-78H86L80-68 86-57H18Z" fill="#c46c45" />
                <text x="22" y="-65" fontSize="6.5" fontWeight="800" fill="#fff1cf">{flagLabel}</text>
              </g>
            </g>
          )}
        </g>
        <path d="M-3-45v6h6v-6" fill="#d5ab80" />
        <circle cy="-49" r="8" fill="#dfb88f" />
        <path d={helmet ? "M-9-48Q-10-63 3-59Q10-58 10-48Z" : "M-8-50Q-9-61 2-58Q10-58 9-48L5-52Z"} fill={helmet ? "#e3ce96" : "#35483b"} />
        {helmet && <path d="M-8-48H9M7-48 3-40" fill="none" stroke="#51675a" strokeWidth="1.5" />}
      </g>
    </g>
  );
}

export function SeatedRider({ color = "#d7a66a", passenger = false }: { color?: string; passenger?: boolean }) {
  return (
    <g data-scene-part={passenger ? "seated-passenger" : "seated-driver"}>
      <path d="M-8-39Q0-44 8-38L10-17H-9Z" fill={color} />
      <path d="M0-17 19-5 10 13" stroke="#29483e" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d={passenger ? "M6-34 19-24 28-28" : "M6-34 21-25 40-29"} stroke="#dab38b" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cy="-49" r="8" fill="#dfb88f" />
      <path d="M-9-48Q-10-62 2-60Q10-59 10-48Z" fill={passenger ? "#c57b54" : "#e3ce96"} />
      <path d="M-8-48H10M7-48 3-40" stroke="#51675a" strokeWidth="1.5" fill="none" />
    </g>
  );
}
