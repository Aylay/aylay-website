import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { clash, general, spaceMono } from "../fonts";
import Reveal from "@/components/Reveal";
import { Providers } from "@/components/providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { BASE, PERSON_ID } from "@/lib/seo";
import "../globals.css";

import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://lucas-attali.me"),
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#1F3DE6",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale); // permet le rendu statique (sinon tout passe en dynamique)
  const t = await getTranslations("nav");

  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Lucas Attali",
    alternateName: "Aylay",
    jobTitle: locale === "fr" ? "Développeur fullstack, cofondateur et directeur de production de Beavers" : "Fullstack developer, co-founder and head of production at Beavers",
    url: BASE,
    image: `${BASE}/lucas-attali.jpg`,
    address: { "@type": "PostalAddress", addressLocality: "Roquebrune-sur-Argens", addressRegion: "PACA", addressCountry: "FR" },
    worksFor: [
      { "@type": "Organization", name: "Beavers", url: "https://beavers-agency.fr" },
      { "@type": "Organization", name: "Skalp", url: "https://www.skalp.shop" },
      { "@type": "Organization", name: "Olen", url: "https://useolen.com" },
    ],
    knowsAbout: ["Next.js", "React", "SvelteKit", "TypeScript", "SEO", "E-commerce", locale === "fr" ? "Netlinking" : "Link building", "Server-side tracking"],
    sameAs: [
      "https://github.com/aylay",
      "https://www.linkedin.com/in/lucasattali/",
      "https://www.instagram.com/aylllay/",
    ],
  };
  const website = {
    "@type": "WebSite",
    "@id": `${BASE}/#website`,
    url: BASE,
    name: "Lucas Attali",
    alternateName: "Aylay",
    inLanguage: ["fr", "en"],
    publisher: { "@id": PERSON_ID },
  };

  return (
    <html
      lang={locale}
      className={`${clash.variable} ${general.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body>
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, website] }} />
        <NextIntlClientProvider>
          <Providers>
            <a href="#main" className="skip">{t("skip")}</a>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <Reveal />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}