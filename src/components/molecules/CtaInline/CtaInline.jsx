import styles from './CtaInline.module.css';

export function CtaInline({
  title = 'Pronta para sua primeira consulta?',
  description = '8 tarólogas disponíveis para atender você ao vivo, agora. Primeira consulta a R$ 2,96/min.',
  buttonLabel = 'Ver tarólogas disponíveis →',
  extraAvatars = 5,
}) {
  return (
    <aside className={styles.root} aria-label="Consultar tarólogas">
      <div className={styles.head}>
        <div className={styles.avatars}>
          {['F', 'M', 'L'].map((c) => (
            <span key={c} className={styles.avatar}>
              {c}
            </span>
          ))}
          <span className={styles.avatarMore}>+{extraAvatars}</span>
        </div>
        <span className={styles.status}>
          <span className={styles.statusDot} aria-hidden="true" />
          Online agora
        </span>
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <button type="button" className={styles.btn}>
        {buttonLabel}
      </button>
    </aside>
  );
}
