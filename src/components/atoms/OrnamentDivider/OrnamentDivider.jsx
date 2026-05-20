import styles from './OrnamentDivider.module.css';

export function OrnamentDivider({ className = '' }) {
  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')} aria-hidden="true">
      <span className={styles.line} />
      <span className={styles.star}>✦</span>
      <span className={styles.line} />
    </div>
  );
}
