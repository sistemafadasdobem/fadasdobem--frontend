import Link from 'next/link';
import styles from './PostTags.module.css';

export function PostTags({ label = 'Tópicos do artigo', tags = [] }) {
  return (
    <div className={styles.root}>
      <div className={styles.label}>{label}</div>
      <div className={styles.list}>
        {tags.map((tag) => (
          <Link key={tag} href="#" className={styles.tag}>
            {tag}
          </Link>
        ))}
      </div>
    </div>
  );
}
