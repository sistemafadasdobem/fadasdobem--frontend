import Link from 'next/link';
import styles from './PostSidebar.module.css';

const CAT_DOT = {
  amor: 'var(--cat-amor-fg)',
  orac: 'var(--cat-orac-fg)',
  astro: 'var(--cat-astro-fg)',
  auto: 'var(--cat-auto-fg)',
  tarot: 'var(--cat-tarot-fg)',
};

export function PostSidebar({
  variant = 'full',
  onlineCount = 8,
  categories = [],
  popularTags = [],
}) {
  const showOnline = variant === 'full' || variant === 'online';
  const showPrimeira = variant === 'full' || variant === 'primeira';
  const showWidgets = variant === 'full';

  return (
    <aside className={[styles.sidebar, styles[variant]].filter(Boolean).join(' ')}>
      {showOnline ? (
        <div className={[styles.marketing, styles.marketingOnline].join(' ')}>
          <span className={styles.badge}>
            <span className={styles.liveDot} aria-hidden="true" />
            Ao vivo
          </span>
          <h4 className={styles.marketingTitle}>Tarólogas online agora</h4>
          <div className={styles.avatarsRow}>
            <div className={styles.avStack}>
              {['F', 'M', 'L', 'A'].map((c) => (
                <span key={c} className={styles.av}>
                  {c}
                  <span className={styles.avLive} aria-hidden="true" />
                </span>
              ))}
            </div>
            <p className={styles.onlineCount}>
              <strong>{onlineCount}</strong> disponíveis
            </p>
          </div>
          <button type="button" className={styles.btnPrimary}>
            Consultar agora
          </button>
        </div>
      ) : null}

      {showPrimeira ? (
        <div className={styles.marketing}>
          <span className={styles.badge}>★ Primeira consulta</span>
          <h4 className={styles.marketingTitle}>Conheça por menos</h4>
          <p className={styles.price}>
            R$ 2,96<span className={styles.priceUnit}>/min</span>
          </p>
          <span className={styles.priceHint}>no chat ou voz, de 15 a 40 min</span>
          <ul className={styles.features}>
            <li>Texto, voz ou vídeo</li>
            <li>Tarólogas selecionadas</li>
            <li>Pague via PIX ou cartão</li>
          </ul>
          <button type="button" className={styles.btnPrimary}>
            Começar agora
          </button>
        </div>
      ) : null}

      {showWidgets ? (
        <>
          <div className={styles.box}>
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Buscar no blog..."
              aria-label="Buscar no blog"
            />
          </div>

          <div className={styles.box}>
            <h3 className={styles.sideTitle}>Categorias</h3>
            <ul className={styles.catList}>
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={cat.href || '#'} className={styles.catLink}>
                    <span className={styles.catLabel}>
                      <span
                        className={styles.catDot}
                        style={{ background: CAT_DOT[cat.variant] || CAT_DOT.tarot }}
                        aria-hidden="true"
                      />
                      {cat.label}
                    </span>
                    <span className={styles.catCount}>{cat.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.box}>
            <h3 className={styles.sideTitle}>Tags populares</h3>
            <div className={styles.tagCloud}>
              {popularTags.map((tag) => (
                <Link key={tag} href="#" className={styles.tag}>
                  <span className={styles.hash}>#</span>
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </aside>
  );
}
