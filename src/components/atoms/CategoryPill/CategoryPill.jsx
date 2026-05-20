import styles from './CategoryPill.module.css';

const MAP = {
  amor: ['var(--cat-amor-bg)', 'var(--cat-amor-fg)'],
  orac: ['var(--cat-orac-bg)', 'var(--cat-orac-fg)'],
  astro: ['var(--cat-astro-bg)', 'var(--cat-astro-fg)'],
  auto: ['var(--cat-auto-bg)', 'var(--cat-auto-fg)'],
  tarot: ['var(--cat-tarot-bg)', 'var(--cat-tarot-fg)'],
};

export function CategoryPill({ variant = 'tarot', children, className = '' }) {
  const [bg, fg] = MAP[variant] || MAP.tarot;
  return (
    <span
      className={[styles.pill, className].filter(Boolean).join(' ')}
      style={{ background: bg, color: fg }}
    >
      <span className={styles.spark} aria-hidden="true">
        ✦
      </span>
      {children}
    </span>
  );
}
