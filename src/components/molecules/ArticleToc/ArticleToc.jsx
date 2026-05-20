import Link from 'next/link';
import styles from './ArticleToc.module.css';

export function ArticleToc({ items = [] }) {
  if (!items.length) return null;

  return (
    <nav className={styles.toc} aria-label="Conteúdo do artigo">
      <div className={styles.label}>Conteúdo do artigo</div>
      <ol className={styles.list}>
        {items.map((item, i) => (
          <li key={item.id}>
            <Link href={`#${item.id}`} className={styles.link}>
              <span className={styles.num}>{i + 1}.</span>
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
