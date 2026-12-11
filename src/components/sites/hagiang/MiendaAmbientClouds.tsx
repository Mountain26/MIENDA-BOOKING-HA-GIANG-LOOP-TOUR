import type { CSSProperties } from "react";
import styles from "./MiendaClouds.module.css";

const clouds = [
  {
    top: "58%",
    width: "clamp(200px, 26vw, 410px)",
    duration: "58s",
    delay: "-14s",
    bob: "6.8s",
    phase: "-2s",
    opacity: 0.53,
  },
  {
    top: "43%",
    width: "clamp(170px, 21vw, 330px)",
    duration: "81s",
    delay: "-48s",
    bob: "8.6s",
    phase: "-4.3s",
    opacity: 0.39,
  },
  {
    top: "76%",
    width: "clamp(300px, 42vw, 660px)",
    duration: "69s",
    delay: "-29s",
    bob: "9.4s",
    phase: "-6.1s",
    opacity: 0.78,
  },
  {
    top: "65%",
    width: "clamp(220px, 30vw, 470px)",
    duration: "93s",
    delay: "-72s",
    bob: "7.8s",
    phase: "-1.5s",
    opacity: 0.61,
  },
];

export function MiendaAmbientClouds({
  paused = false,
  edgeMist = false,
  vivid = false,
}: {
  paused?: boolean;
  edgeMist?: boolean;
  vivid?: boolean;
}) {
  return (
    <>
      <div
        className={styles.ambient}
        aria-hidden="true"
        data-cloud-ambient=""
        data-paused={paused}
        data-vivid={vivid}
      >
        {clouds.map((cloud, index) => {
          const seconds = vivid
            ? Math.round(parseFloat(cloud.duration) * 0.72)
            : parseFloat(cloud.duration);
          const opacity = vivid
            ? Math.min(1, cloud.opacity + 0.12)
            : cloud.opacity;
          return (
            <div
              key={index}
              className={styles.drift}
              style={
                {
                  top: cloud.top,
                  width: cloud.width,
                  opacity,
                  "--crossing": `${seconds}s`,
                  "--phase": cloud.delay,
                  "--breath": cloud.bob,
                  "--breath-phase": cloud.phase,
                } as CSSProperties
              }
            >
              <div className={styles.bob}>
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          );
        })}
      </div>
      {edgeMist && (
        <div className={styles.edge} aria-hidden="true" data-cloud-edge="">
          <div className={styles.edgeLobes}>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
    </>
  );
}
