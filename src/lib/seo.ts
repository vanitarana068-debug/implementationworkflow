import { BRAND, OG_IMAGE, SITE_URL } from "./site";

type Ld = Record<string, unknown>;

export const ORG_ID = SITE_URL + "/#organization";

type SeoOptions = {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  jsonLd?: Ld[];
};

// Returns TanStack Router head data: canonical, Open Graph, Twitter and JSON-LD.
export function seoHead({ path, title, description, type = "website", jsonLd = [] }: SeoOptions) {
  const url = SITE_URL + path;
  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: type },
      { property: "og:site_name", content: BRAND },
      { property: "og:locale", content: "en_GB" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Auredux AI business automation" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    scripts: jsonLd.map((obj) => ({
      type: "application/ld+json",
      children: JSON.stringify(obj),
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]): Ld {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: SITE_URL + it.path,
    })),
  };
}

export function faqLd(faqs: readonly (readonly [string, string])[]): Ld {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function serviceLd({ name, description, path }: { name: string; description: string; path: string }): Ld {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: SITE_URL + path,
    provider: { "@id": ORG_ID },
  };
}

export function articleLd({ headline, description, path }: { headline: string; description: string; path: string }): Ld {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: { "@type": "WebPage", "@id": SITE_URL + path },
    image: OG_IMAGE,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}
