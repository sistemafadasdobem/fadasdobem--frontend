import styles from './ArticleVideo.module.css';

export function ArticleVideo({
  label = 'Vídeo · YouTube · 4:32',
  title = 'Veja como funciona uma consulta ao vivo.',
  caption = 'Tour pela plataforma de consulta — texto, voz e vídeo.',
}) {
  return (
    <figure className={styles.root}>
      <div className={styles.wrap}>
        <div className={styles.placeholder}>
          <button type="button" className={styles.playBtn} aria-label="Reproduzir vídeo">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
          <span className={styles.videoLabel}>{label}</span>
        </div>
      </div>
      <figcaption className={styles.caption}>
        <strong>{title}</strong> {caption}
      </figcaption>
    </figure>
  );
}
