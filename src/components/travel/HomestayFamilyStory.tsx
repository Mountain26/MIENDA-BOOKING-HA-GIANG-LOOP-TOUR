import { HomeLodgeRig } from "@/components/sites/hagiang/HomeLodgeRig";
import { SceneCharacter } from "./SceneCharacter";
import styles from "./ServiceMistScene.module.css";

export function HomestayFamilyStory() {
  return (
    <g className={styles.familyScene} data-scene-part="homestay-family">
      <g transform="translate(920 365) scale(.8)" className={styles.familyLodge}>
        <HomeLodgeRig arrivalLighting />
      </g>
      <g className={`${styles.familyActor} ${styles.familyFather}`} data-family="father">
        <g transform="scale(.72)"><SceneCharacter color="#c6a779" greeting flag flagLabel="ĐI HÀ GIANG THÔI!" /></g>
      </g>
      <g className={`${styles.familyActor} ${styles.familyMother}`} data-family="mother">
        <g transform="scale(.69)"><SceneCharacter color="#b78070" greeting /></g>
      </g>
      <g className={`${styles.familyActor} ${styles.familyChild}`} data-family="child">
        <g transform="scale(.48)"><SceneCharacter color="#8bb9ad" greeting /></g>
      </g>
      <g className={`${styles.familyActor} ${styles.familyHost}`} data-family="host">
        <g className={styles.hostFacing}>
          <g transform="scale(.72)"><SceneCharacter color="#6c8d7a" greeting /></g>
        </g>
      </g>
    </g>
  );
}
