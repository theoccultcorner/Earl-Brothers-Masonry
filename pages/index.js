import SeoHead from "../lib/SeoHead";
import { services } from "../lib/site";

const phone = "tel:+18058637747";
const email = "earlbrothersmasonry@gmail.com";
const instagram = "https://www.instagram.com/earlbrothersmasonry";

const projects = [
  [9, "Outdoor fireplace", "Stucco fireplace with a chimney and raised hearth"],
  [5, "Retaining walls & stairs", "Curved block retaining walls alongside masonry stairs"],
  [4, "Stone veneer exterior", "Stone veneer wrapping the lower story of a home"],
  [2, "Stone chimney", "Stacked stone chimney against a blue-gray house"],
  [3, "Stone facade detail", "Stone veneer around a window beneath a gable"],
  [6, "Block retaining wall", "Stepped block retaining wall along a sloping yard"],
  [7, "Block construction", "Block walls under construction beneath wood framing"],
  [8, "Brick paving", "Red brick paving laid across an outdoor area"],
  [10, "Retaining wall build", "Long retaining wall under construction around a raised yard"],
  [11, "Garage stonework", "Stone trim framing a wood garage door"],
  [12, "Garage exterior", "Wide view of the garage and stone-trimmed entry"]
];

function Project({ project }) {
  const [number, title, alt] = project;
  return <figure className="project">
    <img src={`/img/bg${number}-960.webp`} srcSet={`/img/bg${number}-480.webp 480w, /img/bg${number}-960.webp ${number === 7 ? 799 : 960}w`} sizes="(max-width: 460px) calc(100vw - 36px), (max-width: 760px) 50vw, 380px" alt={alt} width="960" height="720" loading="lazy" decoding="async" />
    <figcaption>{title}</figcaption>
  </figure>;
}

export default function Home() {
  return <>
    <SeoHead title="Masonry Contractor in Santa Maria, CA | Earl Brothers Masonry"
      description="Santa Maria masonry contractors for brick, stone veneer, block and retaining walls, outdoor fireplaces and brick paving across California's Central Coast. Request an estimate."
      preloadHero />
    <a className="skip" href="#main">Skip to content</a>
    <header className="header home-header">
      <div className="wrap header-inner">
        <a className="brand" href="/" aria-label="Earl Brothers Masonry home">
          <img className="mark" src="/mark.svg" width="44" height="44" alt="" />
          <span>EARL BROTHERS<small>MASONRY</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a><a href="#work">Projects</a><a href="#about">About</a>
        </nav>
        <a className="button header-cta" href="#estimate">Get an estimate <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Santa Maria · California Central Coast</p>
            <h1 id="hero-title">Crafted in<br />brick, block<br /><em>&amp; stone.</em></h1>
            <p>Your Santa Maria masonry team for brick and stonework, retaining walls and outdoor fireplaces across California's Central Coast.</p>
            <div className="actions">
              <a className="button" href="#estimate">Request an estimate <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#work">See our work <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-photo-caption"><span className="hero-photo-index">01</span><span>REAL PROJECTS<br /><strong>California Central Coast</strong></span></div>
        </div>
      </section>
      <div className="proof"><div className="wrap proof-inner">
        <span><strong>20 years</strong> of masonry experience</span>
        <span><strong>Santa Maria</strong> locally founded</span>
        <span><strong>Central Coast</strong> service area</span>
      </div></div>
      <section className="wrap section" id="services">
        <p className="eyebrow">01 / Services</p>
        <div className="section-heading"><h2>Craftsmanship in<br />every detail.</h2><p>Explore our masonry services for homes and outdoor spaces, from stone finishes to retaining walls and gathering places.</p></div>
        <div className="grid">
          {services.map(({ number, title, summary, slug, photo }) => <article className="service" key={number}>
            <a className="service-photo" href={`/${slug}`} tabIndex={-1} aria-hidden="true"><img src={`/img/bg${photo.number}-960.webp`} srcSet={`/img/bg${photo.number}-480.webp 480w, /img/bg${photo.number}-960.webp 960w`} sizes="(max-width: 700px) calc(100vw - 36px), 32vw" width="960" height="720" loading="lazy" decoding="async" alt="" /></a>
            <div className="service-copy">
            <span className="service-number">{number}</span><h3>{title}</h3><p>{summary}</p>
            <a className="text-link service-link" href={`/${slug}`}>Explore {title.toLowerCase()} <span aria-hidden="true">↗</span></a></div>
          </article>)}
        </div>
      </section>
      <section className="work section" id="work"><div className="wrap">
        <p className="eyebrow">02 / Project gallery</p>
        <div className="section-heading"><h2>Built to be seen.</h2><p>Explore completed details and in-progress builds from our crew. Real masonry, real projects.</p></div>
        <div className="grid featured-projects">{projects.slice(0, 3).map(project => <Project key={project[0]} project={project} />)}</div>
        <details><summary>View 8 more project photos</summary>
          <div className="grid gallery-more">{projects.slice(3).map(project => <Project key={project[0]} project={project} />)}</div>
        </details>
      </div></section>
      <section className="wrap section about" id="about">
        <div><p className="eyebrow">03 / About the crew</p><h2>Local roots.<br />Lasting work.</h2></div>
        <div className="about-copy">
          <p>Earl Brothers Masonry was founded by three Santa Maria locals with 20 years of masonry experience. We work with brick, block and stone across California’s Central Coast.</p>
          <p>Tell us what you’re planning and where the work will take place. We’ll talk through the scope, materials and next steps for your estimate.</p>
          <a className="text-link" href={instagram}>Find us on Instagram <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section className="estimate section" id="estimate"><div className="wrap about">
        <div><p className="eyebrow">04 / Estimates</p><h2>Let’s build<br />something lasting.</h2><p className="intro">Include your project location, what you’d like built and any photos or approximate dimensions you have. Ask us about a free brickwork estimate.</p></div>
        <div className="contact">
          <a className="button" href={`mailto:${email}?subject=Masonry%20estimate%20request&body=Project%20location%3A%0AWhat%20I%E2%80%99d%20like%20built%3A%0AApproximate%20dimensions%3A%0APreferred%20timeline%3A%0ABest%20number%20to%20reach%20me%3A%0A`}>Email for an estimate <span aria-hidden="true">↗</span></a>
          <a className="text-link" href={phone}>Call (805) 863-7747</a>
          <a className="email" href={`mailto:${email}`}>{email}</a>
        </div>
      </div></section>
    </main>
    <a className="call-widget" href={phone} aria-label="Call now: Earl Brothers Masonry at (805) 863-7747">
      <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.3 1l-2.2 2.2Z" />
      </svg>
      <span>Call now</span>
    </a>
    <footer><div className="wrap footer-inner"><strong>Earl Brothers Masonry</strong><span>Santa Maria, California</span><a href={instagram}>Instagram ↗</a></div></footer>
  </>;
}
