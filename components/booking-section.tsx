import styles from "./booking-section.module.css";

export default function BookingSection() {
  return (
    <section className={styles.section} id="contato">
      <div className={styles.container}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Seu próximo passo</p>

          <h2 className={styles.title}>
            Sua próxima tattoo começa com
            <span>uma conversa.</span>
          </h2>

          <p className={styles.description}>
            Conte sua ideia ao estúdio pelo Instagram. O Mimin e o papai ficam responsáveis
            pela supervisão.
          </p>

          <a
            className={styles.button}
            href="#"
            target="_blank"
            rel="noreferrer"
          >
            Chamar no Instagram <span aria-hidden="true">↗</span>
          </a>
        </div>

        <aside className={styles.card} aria-label="Informações do estúdio">
          <p className={styles.cardLabel}>Estúdio de Tatuagem do Mimin</p>
          <p className={styles.handle}>@emimintattoo</p>

          <dl className={styles.details}>
            <div>
              <dt>Localização</dt>
              <dd>Brasília · DF</dd>
            </div>
            <div>
              <dt>Agendamentos</dt>
              <dd>Pelo Instagram</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}