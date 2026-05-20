import styles from './ArticleBlockquote.module.css';

export function ArticleBlockquote({ children, cite }) {
  return (
    <blockquote className={styles.root}>
      <p className={styles.text}>{children}</p>
      {cite ? <cite className={styles.cite}>{cite}</cite> : null}
    </blockquote>
  );
}
