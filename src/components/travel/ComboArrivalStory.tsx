import { HomeBusRig } from "@/components/sites/hagiang/HomeBusRig";
import { HomeLodgeRig } from "@/components/sites/hagiang/HomeLodgeRig";
import { SceneCharacter } from "./SceneCharacter";
import styles from "./ServiceMistScene.module.css";

export function ComboArrivalStory() {
  return (
    <g data-scene-part="combo-arrival">
      <g transform="translate(920 365) scale(.8)" className={styles.comboLodge}>
        <HomeLodgeRig animatedEntry />
      </g>
      <g className={styles.vehicle} data-scene-part="service-vehicle">
        <g transform="translate(640 440) scale(.58)"><HomeBusRig /></g>
      </g>
      {[0, 1].map((index) => (
        <g key={index} className={index ? styles.comboGuestTwo : styles.comboGuestOne} data-combo-guest={index + 1}>
          <g transform="scale(.72)">
            <SceneCharacter color={index ? "#8fa58a" : "#d7a66a"} walking greeting flag={index === 0} />
          </g>
        </g>
      ))}
      <g className={styles.comboHost} data-scene-part="combo-host">
        <g className={styles.comboHostFacing}>
          <g transform="scale(.72)"><SceneCharacter color="#6c8d7a" walking greeting /></g>
        </g>
      </g>
    </g>
  );
}
