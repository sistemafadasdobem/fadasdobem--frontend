import styles from './ArticleFigure.module.css';

export function ArticleFigure({ title, caption }) {
  return (
    <figure className={styles.root}>
      <div className={styles.photo}>
        <span className={styles.label}>FIGURE · 3:2 EDITORIAL</span>
      </div>
      <figcaption className={styles.caption}>
        <strong className={styles.captionStrong}>{title}</strong> {caption}
      </figcaption>
    </figure>
  );
}
