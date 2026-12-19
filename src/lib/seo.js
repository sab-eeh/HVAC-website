import { siteConfig } from "../data/siteConfig";

export const absoluteUrl = (path = "/") => new URL(path, `${siteConfig.siteUrl}/`).toString();

export const defaultShareImage = "/og-image.jpg";

export function pageHead({
  title,
  description,
  path = "/",
  type = "website",
  image = defaultShareImage,
}) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: imageUrl },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${siteConfig.siteUrl}/#business`,
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    logo: absoluteUrl(siteConfig.logo),
    image: absoluteUrl(siteConfig.logo),
    telephone: siteConfig.phoneHref.replace("tel:", ""),
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1331 Sedona Dr",
      addressLocality: "Pingree Grove",
      addressRegion: "IL",
      postalCode: "60140",
      addressCountry: "US",
    },
    areaServed: siteConfig.areasServed.map((name) => ({ "@type": "City", name })),
    sameAs: siteConfig.social.map((s) => s.href).filter((href) => href && href !== "#"),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "17:00",
      },
    ],
  };
}

export function serviceSchema(service, path) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: absoluteUrl(path),
    provider: { "@id": `${siteConfig.siteUrl}/#business` },
    areaServed: siteConfig.areasServed.map((name) => ({ "@type": "City", name })),
    serviceType: service.title,
  };
}

export function serviceFaqSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function townSchemas(town, path) {
  const url = absoluteUrl(path);
  const city = { "@type": "City", name: `${town.name}, ${town.state}` };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `HVAC, refrigeration and appliance repair in ${town.name}, ${town.state}`,
      serviceType: "HVAC repair",
      url,
      provider: { "@id": `${siteConfig.siteUrl}/#business` },
      areaServed: city,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: town.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        {
          "@type": "ListItem",
          position: 2,
          name: "Service Areas",
          item: absoluteUrl("/service-areas"),
        },
        { "@type": "ListItem", position: 3, name: `${town.name}, ${town.state}`, item: url },
      ],
    },
  ];
}

export function noindex(head) {
  return {
    ...head,
    meta: head.meta.map((m) =>
      m.name === "robots" ? { name: "robots", content: "noindex, follow" } : m,
    ),
  };
}

export function blogPostSchemas(post, path) {
  const url = absoluteUrl(path);
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt || undefined,
      image: post.image_url ? [post.image_url] : [absoluteUrl(defaultShareImage)],
      datePublished: post.published_at,
      dateModified: post.updated_at || post.published_at,
      author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.siteUrl },
      publisher: { "@id": `${siteConfig.siteUrl}/#business` },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
}
