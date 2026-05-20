import styles from './PullQuote.module.css';

export function PullQuote({ children }) {
  return (
    <blockquote className={styles.root}>
      <span className={styles.ornament} aria-hidden="true">
        ✦
      </span>
      <p className={styles.text}>{children}</p>
      <span className={styles.ornament} aria-hidden="true">
        ✦
      </span>
    </blockquote>
  );
}
