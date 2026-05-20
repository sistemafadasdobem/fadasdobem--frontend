import Link from 'next/link';
import { CategoryPill } from '@/components/atoms';
import styles from './ArticleHero.module.css';

export function ArticleHero({
  breadcrumbs = [],
  category = 'Tarot',
  categoryVariant = 'tarot',
  title,
  author = 'Equipe Fadas do Bem',
  readTime,
  date,
}) {
  return (
    <header className={styles.hero}>
      {breadcrumbs.length > 0 ? (
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          {breadcrumbs.map((item, i) => (
            <span key={item.label}>
              {i > 0 ? <span className={styles.sep}>/</span> : null}
              {item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span className={styles.current}>{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      ) : null}

      <div className={styles.head}>
        <CategoryPill variant={categoryVariant} className={styles.pill}>
          {category}
        </CategoryPill>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.meta}>
          <span className={styles.author}>
            <span className={styles.avatar} aria-hidden="true">
              {author?.[0] || 'F'}
            </span>
            {author}
          </span>
          <span className={styles.dot} aria-hidden="true">
            ●
          </span>
          <time dateTime={date}>{date}</time>
          <span className={styles.dot} aria-hidden="true">
            ●
          </span>
          <span>{readTime} min de leitura</span>
        </div>
      </div>

      <figure className={styles.figure}>
        <div className={styles.photo}>
          <span className={styles.photoLabel}>IMAGEM HERO · 3 : 2</span>
        </div>
      </figure>
    </header>
  );
}
