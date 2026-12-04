import Image from "next/image";
import styles from "./tattoo-gallery.module.css";

const references = [
  {
    src: "https://images.unsplash.com/photo-1546432635-c2476e6a2a25?auto=format&fit=crop&w=1200&q=80",
    alt: "Detalhe de uma pessoa trabalhando com máquina de tatuagem",
    label: "O processo",
    credit: "Andrew Leu",
    href: "https://unsplash.com/photos/person-holding-tattoo-machine-jNVIeG9p2_s",
  },
  {
    src: "https://images.unsplash.com/photo-1787308094157-73e9eb65e2e7?auto=format&fit=crop&w=1200&q=80",
    alt: "Braço tatuado segurando um ramo de flores",
    label: "Arte e natureza",
    credit: "Ray Freimanis",
    href: "https://unsplash.com/photos/hand-holding-white-flowers-with-tattoo-X-q7mSuHNhM",
  },
  {
    src: "https://images.unsplash.com/photo-1769605767720-6b512d96aa4e?auto=format&fit=crop&w=1200&q=80",
    alt: "Artista trabalhando em uma tatuagem no braço de uma pessoa",
    label: "Mãos à obra",
    credit: "Bradley Andrews",
    href: "https://unsplash.com/photos/tattoo-artist-working-on-a-clients-arm-iM9e8a-aYfI",
  },
  {
    src: "https://images.unsplash.com/photo-1764605512907-4c31068a7ccc?auto=format&fit=crop&w=1200&q=80",
    alt: "Máquina e equipamento de tatuagem em fundo escuro",
    label: "Ferramentas da arte",
    credit: "Ilya Godze",
    href: "https://unsplash.com/photos/tattoo-machine-and-power-supply-on-black-surface-O4S3Mm6oBBc",
  },
];

export default function TattooGallery() {
  return (
    <section className={styles.section} id="trabalhos">
      <div className={styles.container}>
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>Tinta, traço e inspiração</p>
            <h2 className={styles.title}>O universo da tatuagem</h2>
          </div>

          <p className={styles.description}>
            Uma seleção de referências visuais enquanto o gerente aguarda o
            portfólio oficial do estúdio.
          </p>
        </div>

        <div className={styles.grid}>
          {references.map((item) => (
            <figure className={styles.card} key={item.src}>
              <div className={styles.imageFrame}>
                <Image
                  className={styles.image}
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <span className={styles.label}>{item.label}</span>
              </div>

              <figcaption className={styles.caption}>
								Foto:{" "}
								<a href={item.href} target="_blank" rel="noreferrer">
									{item.credit}
								</a>{" "}
								/ Unsplash
							</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}