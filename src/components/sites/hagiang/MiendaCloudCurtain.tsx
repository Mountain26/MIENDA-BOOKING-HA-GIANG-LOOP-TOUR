import styles from "./MiendaClouds.module.css";

/** Decorative only: the containing hero must establish a positioning context. */
export function MiendaCloudCurtain() {
  return (
    <div className={styles.curtains} aria-hidden="true" data-cloud-curtain="">
      <div className={`${styles.bank} ${styles.west}`} data-curtain="west">
        <i />
        <i />
        <i />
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
      <div className={`${styles.bank} ${styles.east}`} data-curtain="east">
        <i />
        <i />
        <i />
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
      <div className={styles.veil} data-curtain="center" />
    </div>
  );
}
