import styles from "./studio-section.module.css";

export default function StudioSection() {
  return (
    <section className={styles.section} id="estudio">
      <div className={styles.container}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Por trás da tinta</p>

          <h2 className={styles.title}>
            Tatuagem é coisa séria.
            <span>O gerente, nem tanto.</span>
          </h2>

          <p className={styles.description}>
            O Estúdio do Mimin une uma identidade profissional ao jeito
            irreverente do seu gerente de quatro patas. Aqui, a arte fica na
            pele e o carinho faz parte da história.
          </p>

          <a className={styles.link} href="#contato">
            Vamos conversar sobre sua ideia <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className={styles.card}>
          <span className={styles.cardLabel}>A filosofia da casa</span>

          <svg
            className={styles.paw}
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
          >
            <ellipse cx="50" cy="67" rx="24" ry="19" />
            <ellipse cx="23" cy="43" rx="9" ry="13" transform="rotate(-25 23 43)" />
            <ellipse cx="42" cy="30" rx="9" ry="13" transform="rotate(-8 42 30)" />
            <ellipse cx="62" cy="30" rx="9" ry="13" transform="rotate(8 62 30)" />
            <ellipse cx="80" cy="43" rx="9" ry="13" transform="rotate(25 80 43)" />
          </svg>

          <p className={styles.motto}>
            Arte na pele.
            <span>Patas no coração.</span>
          </p>

          <div className={styles.details}>
            <span>Brasília · DF</span>
            <span>Agendamentos por direct</span>
          </div>
        </div>
      </div>
    </section>
  );
}