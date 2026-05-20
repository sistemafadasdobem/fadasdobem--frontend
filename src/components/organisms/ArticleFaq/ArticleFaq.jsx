import styles from './ArticleFaq.module.css';

export function ArticleFaq({
  title = 'Perguntas frequentes',
  intro = 'Respostas rápidas para as dúvidas mais comuns sobre a primeira consulta.',
  items = [],
}) {
  return (
    <section className={styles.faq} id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className={styles.title}>
        {title}
      </h2>
      <p className={styles.intro}>{intro}</p>
      <div className={styles.list}>
        {items.map((item) => (
          <details key={item.question} className={styles.item}>
            <summary className={styles.summary}>{item.question}</summary>
            <div className={styles.answer}>{item.answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
