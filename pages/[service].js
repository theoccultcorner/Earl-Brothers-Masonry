import SeoHead from "../lib/SeoHead";
import { services, site, estimateHref } from "../lib/site";

function Photo({ photo, eager = false }) {
  return <figure className="project">
    <img src={`/img/bg${photo.number}-960.webp`}
      srcSet={`/img/bg${photo.number}-480.webp 480w, /img/bg${photo.number}-960.webp ${photo.number === 7 ? 799 : 960}w`}
      sizes={eager ? "(max-width: 760px) 100vw, 560px" : "(max-width: 460px) 100vw, (max-width: 760px) 50vw, 380px"}
      width={photo.width} height={photo.height} alt={photo.alt}
      loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"} />
    <figcaption>{photo.title}</figcaption>
  </figure>;
}

export default function ServicePage({ service }) {
  return <>
    <SeoHead title={`${service.heading} | Earl Brothers Masonry`} description={service.description} path={`/${service.slug}`} photo={`/img/bg${service.photo.number}.jpg`} service={service} />
    <a className="skip" href="#main">Skip to content</a>
    <header className="header"><div className="wrap header-inner">
      <a className="brand" href="/" aria-label="Earl Brothers Masonry home"><img className="mark" src="/mark.svg" width="44" height="44" alt=""/><span>EARL BROTHERS<small>MASONRY</small></span></a>
      <nav aria-label="Main navigation"><a href="/#services">Services</a><a href="/#work">Projects</a><a href="/#about">About</a></nav>
      <a className="button header-cta" href="#estimate">Get an estimate <span aria-hidden="true">↗</span></a>
    </div></header>
    <main id="main">
      <nav className="wrap crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{service.title}</span></nav>
      <section className="wrap section service-lead">
        <div>
          <p className="eyebrow">Earl Brothers Masonry · Santa Maria, California</p>
          <h1>{service.heading}</h1>
          <p className="intro">{service.intro}</p>
          <div className="actions"><a className="button" href="#estimate">Request an estimate <span aria-hidden="true">↗</span></a><a className="text-link" href={site.phoneHref}>Call {site.phone}</a></div>
        </div>
        <Photo photo={service.photo} eager/>
      </section>
      <section className="wrap section service-details" aria-labelledby="scope-title">
        <p className="eyebrow">Project planning</p><h2 id="scope-title">What to consider</h2>
        <div className="grid">{service.details.map(([heading, text]) => <article className="service" key={heading}><h3>{heading}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="work section"><div className="wrap">
        <p className="eyebrow">Project gallery</p><h2>See our masonry work</h2><p className="intro">Actual examples from the Earl Brothers Masonry project gallery.</p>
        <div className="grid">{service.gallery.map(photo => <Photo photo={photo} key={photo.number}/>)}</div>
        <a className="text-link service-link" href="/#work">Explore the full project gallery ↗</a>
      </div></section>
      <section className="wrap section">
        <p className="eyebrow">More services</p><h2>Explore our masonry services</h2>
        <div className="grid">{services.filter(other => other.slug !== service.slug).map(other => <article className="service" key={other.slug}><h3>{other.title}</h3><p>{other.summary}</p><a className="text-link service-link" href={`/${other.slug}`}>Explore {other.title.toLowerCase()} ↗</a></article>)}</div>
      </section>
      <section className="estimate section" id="estimate"><div className="wrap about">
        <div><p className="eyebrow">Santa Maria · California Central Coast</p><h2>Tell us about your project.</h2><p className="intro">Include the project location, approximate dimensions, photos and the type of masonry you need. We'll talk through the scope, materials and next steps.</p></div>
        <div className="contact"><a className="button" href={estimateHref}>Email for an estimate ↗</a><a className="text-link" href={site.phoneHref}>Call {site.phone}</a><a className="email" href={`mailto:${site.email}`}>{site.email}</a></div>
      </div></section>
    </main>
    <a className="call-widget" href={site.phoneHref} aria-label={`Call now: Earl Brothers Masonry at ${site.phone}`}><svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.3 1l-2.2 2.2Z"/></svg><span>Call now</span></a>
    <footer><div className="wrap footer-inner"><strong>Earl Brothers Masonry</strong><span>Santa Maria, California</span><a href={site.instagram}>Instagram ↗</a></div></footer>
  </>;
}
export function getStaticPaths() {
  return { paths: services.map(service => ({ params: { service: service.slug } })), fallback: false };
}
export function getStaticProps({ params }) {
  const service = services.find(item => item.slug === params.service);
  return service ? { props: { service } } : { notFound: true };
}
