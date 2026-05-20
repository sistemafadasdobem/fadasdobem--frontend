import styles from './BannerFinalCta.module.css';

export function BannerFinalCta({
  statusLabel = '8 tarólogas online agora',
  title = 'Sua primeira consulta está esperando',
  description = 'Agora que você sabe como funciona, é só escolher a taróloga que mais ressoa com você. A primeira consulta sai por R$ 2,96 o minuto.',
  extraCount = 3,
  primaryLabel = 'Consultar agora',
  secondaryLabel = 'Ver todas as tarólogas',
  note = 'Sem assinatura · Pague apenas o tempo da consulta · PIX ou cartão',
}) {
  const avatars = ['F', 'M', 'L', 'A', 'R'];

  return (
    <section className={styles.banner} aria-labelledby="banner-final-cta-title">
      <div className={styles.orbA} aria-hidden="true" />
      <div className={styles.orbB} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.ornament} aria-hidden="true">
          ✦
        </div>
        <span className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          {statusLabel}
        </span>
        <h2 id="banner-final-cta-title" className={styles.title}>
          {title}
        </h2>
        <p className={styles.lead}>{description}</p>
        <div className={styles.avatarsRow}>
          <div className={styles.avStack}>
            {avatars.map((c) => (
              <span key={c} className={styles.av}>
                {c}
                <span className={styles.live} aria-hidden="true" />
              </span>
            ))}
          </div>
          <span className={styles.onlineText}>
            + <strong>{extraCount}</strong> tarólogas disponíveis
          </span>
        </div>
        <div className={styles.buttons}>
          <button type="button" className={styles.btnPrimary}>
            {primaryLabel}
          </button>
          <button type="button" className={styles.btnGhost}>
            {secondaryLabel}
          </button>
        </div>
        <p className={styles.note}>{note}</p>
      </div>
    </section>
  );
}
