import styles from "./site-header.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#inicio" aria-label="Mimin Tattoo, início">
          <span className={styles.brandSubtitle}>Estúdio de tatuagem</span>
          <span className={styles.brandName}>Mimin<span>®</span></span>
        </a>

        <nav className={styles.nav} aria-label="Navegação principal">
          <a href="#trabalhos">Trabalhos</a>
          <a href="#estudio">O estúdio</a>
          <a href="#contato">Contato</a>
        </nav>

        <a className={styles.bookingLink} href="#contato">
          <span>Agendar sessão</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}