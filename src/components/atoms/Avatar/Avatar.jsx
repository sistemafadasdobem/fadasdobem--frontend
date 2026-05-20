import styles from './Avatar.module.css';

export function Avatar({ initial, size = 44, live = false }) {
  return (
    <span
      className={styles.avatar}
      style={{ width: size, height: size, fontSize: size * 0.32 }}
      aria-hidden={!initial}
    >
      {initial}
      {live ? <span className={styles.live} /> : null}
    </span>
  );
}
