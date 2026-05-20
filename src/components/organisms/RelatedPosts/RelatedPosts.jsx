import Link from 'next/link';
import { CategoryPill, OrnamentDivider } from '@/components/atoms';
import styles from './RelatedPosts.module.css';

export function RelatedPosts({ posts = [], subtitle }) {
  return (
    <section className={styles.root}>
      <OrnamentDivider className={styles.ornamentDesktop} />
      <div className={styles.head}>
        <h2 className={styles.title}>Continue lendo</h2>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>
      <div className={styles.grid}>
        {posts.map((post) => (
          <article key={post.slug || post.title} className={styles.card}>
            <Link href={post.href || '#'} className={styles.cardLink}>
              <div className={styles.photo}>
                <CategoryPill variant={post.categoryVariant}>{post.category}</CategoryPill>
              </div>
              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <p className={styles.excerpt}>{post.excerpt}</p>
                <div className={styles.meta}>
                  {post.readTime} min · {post.date}
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
