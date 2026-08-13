import Image from "next/image";
import styles from "./page.module.css";

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Rei do Filét & Pizzaria 506",
  alternateName: "Rei do Filet 506",
  foundingDate: "1981",
  servesCuisine: ["Filé mignon", "Pizza", "Culinária brasileira"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avenida São João, 506",
    addressLocality: "São José dos Campos",
    addressRegion: "SP",
    postalCode: "12242-840",
    addressCountry: "BR",
  },
  sameAs: ["https://www.instagram.com/reidofilet.506/"],
};

const mapUrl = "https://www.google.com/maps/search/?api=1&query=Rei+do+Filet+Av.+Sao+Joao+506+Sao+Jose+dos+Campos";
const menuUrl = "https://www.ifood.com.br/delivery/sao-jose-dos-campos-sp/rei-do-filet--pizzaria-506-jardim-esplanada/c0b62c65-9bef-4de6-a547-18bfb2f3bb69";

function Crown() {
  return <svg viewBox="0 0 72 42" aria-hidden="true"><path d="M5 34 1 8l19 13L36 2l16 19L71 8l-4 26H5Zm1 5h60" /></svg>;
}

export default function Home() {
  return (
    <main id="inicio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }} />
      <a className={styles.skip} href="#conteudo">Pular para o conteúdo</a>

      <section className={styles.hero}>
        <Image className={styles.heroImage} src="/images/hero-filet.webp" alt="Filé mignon servido com molho e batatas" fill priority sizes="100vw" />
        <span className={styles.conceptLabel}>Imagem conceitual</span>
        <div className={styles.heroShade} />
        <header className={styles.nav}>
          <a href="#inicio" className={styles.logo} aria-label="Rei do Filét 506 — início">
            <Crown /><span><b>REI DO</b> FILÉT</span><em>506</em>
          </a>
          <nav aria-label="Navegação principal">
            <a href="#historia">Nossa história</a><a href="#sabores">Sabores</a><a href="#endereco">Como chegar</a>
          </nav>
          <a className={styles.navCta} href={menuUrl} target="_blank" rel="noreferrer">Ver cardápio <span>↗</span></a>
        </header>

        <div className={styles.heroContent}>
          <p className={styles.eyebrow}><span /> São José dos Campos · desde 1981</p>
          <h1>O verdadeiro<br /><i>Rei do Filé</i><br />e da Pizza.</h1>
          <p className={styles.lead}>Uma mesa farta, o ponto perfeito e mais de quatro décadas de histórias compartilhadas.</p>
          <div className={styles.actions}>
            <a className={styles.goldButton} href={menuUrl} target="_blank" rel="noreferrer">Explorar o cardápio <span>↗</span></a>
            <a className={styles.ghostButton} href={mapUrl} target="_blank" rel="noreferrer">Como chegar <span>⌖</span></a>
          </div>
        </div>
        <div className={styles.heroSeal}><small>TRADIÇÃO<br />JOSEENSE</small><b>45</b><small>ANOS DE<br />HISTÓRIA</small></div>
        <div className={styles.scrollCue}><span>DESCUBRA O 506</span><i /></div>
      </section>

      <section className={styles.intro} id="conteudo">
        <p className={styles.sideLabel}>A CASA DE SEMPRE</p>
        <div>
          <span className={styles.quote}>“</span>
          <h2>Tem lugares que servem comida.<br />O <i>506</i> serve memórias.</h2>
        </div>
        <p>Filé bem servido, pizza no capricho e aquele encontro que pede mais tempo à mesa. No Jardim Esplanada, uma tradição que passa de geração em geração.</p>
      </section>

      <section className={styles.history} id="historia">
        <div className={styles.historyPhoto}>
          <Image src="/images/mesa-rei.webp" alt="Mesa com pizza artesanal e pratos de filé" fill sizes="(max-width: 800px) 100vw, 55vw" />
          <span className={styles.conceptLabel}>Imagem conceitual</span>
          <div className={styles.photoTag}><b>1981</b><span>O começo de<br />uma tradição</span></div>
        </div>
        <div className={styles.historyCopy}>
          <p className={styles.eyebrowDark}><span /> NOSSA HISTÓRIA</p>
          <h2>Uma casa que<br />cresceu com<br /><i>São José.</i></h2>
          <p>Fundado em 1981, o Rei do Filét se tornou um endereço tradicional de São José dos Campos. No número 506 da Avenida São João, gerações se encontram pelo mesmo motivo: comer bem e celebrar melhor.</p>
          <a href="https://www.instagram.com/reidofilet.506/" target="_blank" rel="noreferrer">Conheça nossa história <span>→</span></a>
        </div>
      </section>

      <section className={styles.flavors} id="sabores">
        <div className={styles.flavorHeading}>
          <p className={styles.eyebrow}><span /> OS CLÁSSICOS DA CASA</p>
          <h2>Do fogo<br />para a <i>mesa.</i></h2>
          <p>Receitas que atravessam o tempo sem perder o sabor de chegar à mesa no ponto.</p>
        </div>
        <div className={styles.cards}>
          <article className={styles.card}>
            <span className={styles.cardIndex}>01</span><span className={styles.cardIcon}>◒</span>
            <h3>Filé Mignon</h3><p>O corte que dá nome à casa. Suculento, generoso e preparado para ser lembrado.</p><a href={menuUrl} target="_blank" rel="noreferrer">Ver opções <span>↗</span></a>
          </article>
          <article className={`${styles.card} ${styles.cardGold}`}>
            <span className={styles.cardIndex}>02</span><span className={styles.cardIcon}>◔</span>
            <h3>Pizzas</h3><p>Massa, recheio e capricho para reunir todo mundo em volta da mesa.</p><a href={menuUrl} target="_blank" rel="noreferrer">Ver sabores <span>↗</span></a>
          </article>
          <article className={styles.card}>
            <span className={styles.cardIndex}>03</span><span className={styles.cardIcon}>⌁</span>
            <h3>Da cozinha</h3><p>Peixes, frango, saladas e outros pratos para cada vontade e ocasião.</p><a href={menuUrl} target="_blank" rel="noreferrer">Ver cardápio <span>↗</span></a>
          </article>
        </div>
      </section>

      <section className={styles.address} id="endereco">
        <div className={styles.addressNumber}>506</div>
        <div className={styles.addressCopy}>
          <p className={styles.eyebrowDark}><span /> NOSSO ENDEREÇO</p>
          <h2>Seu lugar à mesa<br />fica no <i>Esplanada.</i></h2>
          <address>Av. São João, 506<br />Jardim Esplanada<br />São José dos Campos — SP</address>
          <a className={styles.darkButton} href={mapUrl} target="_blank" rel="noreferrer">Traçar rota <span>↗</span></a>
        </div>
        <div className={styles.mapGraphic} aria-hidden="true"><i className={styles.roadOne}/><i className={styles.roadTwo}/><span>506</span><b>REI DO FILÉT</b></div>
      </section>

      <section className={styles.finalCta}>
        <Crown />
        <p>HOJE É DIA DE REI</p>
        <h2>O sabor que chama<br /><i>todo mundo à mesa.</i></h2>
        <div className={styles.actions}><a className={styles.goldButton} href={menuUrl} target="_blank" rel="noreferrer">Pedir agora <span>↗</span></a><a className={styles.ghostButton} href={mapUrl} target="_blank" rel="noreferrer">Visitar o 506 <span>⌖</span></a></div>
      </section>

      <footer className={styles.footer}>
        <a href="#inicio" className={styles.logo}><Crown /><span><b>REI DO</b> FILÉT</span><em>506</em></a>
        <p>Filé no ponto. Pizza no capricho.<br />Desde 1981 em São José dos Campos.</p>
        <div><a href="https://www.instagram.com/reidofilet.506/" target="_blank" rel="noreferrer">Instagram ↗</a><a href={mapUrl} target="_blank" rel="noreferrer">Localização ↗</a></div>
        <small>© {new Date().getFullYear()} · Projeto conceitual não oficial, criado para demonstração comercial.</small>
      </footer>
    </main>
  );
}
