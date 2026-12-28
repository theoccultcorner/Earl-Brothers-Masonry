import Head from "next/head";
import { organization, services, site } from "./site";

export default function SeoHead({ title, description, path = "/", photo = "/img/nextjs_header.jpg", service, preloadHero = false }) {
  const canonical = site.origin + path;
  const graph = [organization];
  if (service) {
    graph.push({
      "@type": "Service", "@id": canonical + "#service", name: service.title,
      serviceType: service.title, url: canonical, description,
      provider: { "@id": organization["@id"] }, areaServed: site.areas,
      image: site.origin + photo
    }, {
      "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.origin + "/" },
        { "@type": "ListItem", position: 2, name: service.title, item: canonical }
      ]
    });
  } else {
    graph.push({ "@type": "WebSite", "@id": site.origin + "/#website", name: site.name, url: site.origin + "/", publisher: { "@id": organization["@id"] } });
    graph.push({ "@type": "ItemList", name: "Masonry services", itemListElement: services.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.title, url: site.origin + "/" + item.slug })) });
  }
  const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <Head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={site.name} />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={site.origin + photo} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={site.origin + photo} />
    <link rel="icon" href="/mark.svg" type="image/svg+xml" />
    {preloadHero && <>
      <link rel="preload" as="image" href="/img/hero-720.webp" media="(max-width: 760px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/img/hero-1100.webp" media="(min-width: 761px)" fetchPriority="high" />
    </>}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
  </Head>;
}
