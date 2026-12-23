import type { Metadata } from "next";

export const BASE = "https://lucas-attali.me";
export const PERSON_ID = `${BASE}/#person`;

const url = (locale: string, path: string) => (locale === "en" ? `${BASE}/en${path}` : `${BASE}${path || "/"}`);

// Fil d'Ariane schema.org : [nom, chemin sans locale] du plus haut au plus profond.
export function breadcrumb(locale: string, items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(locale, path) })),
  };
}

export function buildMetadata(
  locale: string,
  opts: { title: string; description: string; path: string; ogAlt: string; ogImage?: string }
): Metadata {
  const fr = url("fr", opts.path);
  const en = url("en", opts.path);
  const canonical = locale === "en" ? en : fr;
  const og = opts.ogImage ?? `/og-image-${locale}.png`;

  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical, languages: { fr, en, "x-default": fr } },
    openGraph: {
      type: "profile",
      siteName: "Lucas Attali",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_FR",
      title: opts.title,
      description: opts.description,
      url: canonical,
      images: [{ url: og, width: 1200, height: 630, alt: opts.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [og],
    },
  };
}