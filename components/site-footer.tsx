import styles from "./site-footer.module.css";

const year = new Date().getFullYear();

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <a className={styles.brand} href="#inicio">
            <span className={styles.name}>Mimin<span>®</span></span>
            <span className={styles.subtitle}>Estúdio de tatuagem</span>
          </a>

          <p className={styles.tagline}>Arte na pele. Patas no coração.</p>

          <nav className={styles.links} aria-label="Links do rodapé">
            <a href="#trabalhos">Trabalhos</a>
            <a href="#estudio">O estúdio</a>
            <a href="#contato">Contato</a>
            <a
              href="https://www.instagram.com/estudiodomimin/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© {year} Estúdio de Tatuagem do Mimin</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </div>
    </footer>
  );
}