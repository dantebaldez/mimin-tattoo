import Image from "next/image";
import styles from "./hero-section.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero} id="inicio">
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            Estúdio de tatuagem · Brasília
          </p>

          <h1 className={styles.title}>
            A arte é permanente.
            <span>O carinho também.</span>
          </h1>

          <p className={styles.description}>
            Tatuagens com identidade, cuidado em cada detalhe e aprovação do
            gerente de quatro patas.
          </p>

          <div className={styles.actions}>
            <a className={styles.primaryAction} href="#trabalhos">
              Conheça os trabalhos <span aria-hidden="true">↗</span>
            </a>
            <a className={styles.secondaryAction} href="#contato">
              Agendar pelo Instagram
            </a>
          </div>

          <p className={styles.note}>Arte na pele. Patas no coração.</p>
        </div>

        <div className={styles.visual}>
          <div className={styles.logoFrame}>
            <Image
							className={styles.logo}
							src="/images/mimin-logo.png"
							alt="Logo do Estúdio de Tatuagem do Mimin"
							width={1254}
							height={1254}
							sizes="(max-width: 760px) 100vw, 48vw"
							loading="eager"
						/>
          </div>
          <p className={styles.caption}>Aprovado pelo amor da vida do pai</p>
        </div>
      </div>
    </section>
  );
}