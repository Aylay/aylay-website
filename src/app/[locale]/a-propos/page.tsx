import { use } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { useTranslations, useLocale } from "next-intl";
import Button from "@/components/Button";
import Horizon from "@/components/Horizon";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, BASE, PERSON_ID } from "@/lib/seo";
import { beavers } from "@/lib/beavers";
import { nobreak } from "@/lib/nobreak";
import padel from "@/assets/lucas-padel-skalp.webp";
import portrait from "@/assets/lucas-portrait.jpg";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata(locale, {
    title: t("aboutTitle"),
    description: t("aboutDescription"),
    path: "/a-propos",
    ogAlt: t("aboutTitle"),
  });
}

const bioLink = (href: string) =>
  function BioLink(c: React.ReactNode) {
    return <a href={href} target="_blank" rel="noopener" className="text-cobalt-ink underline underline-offset-4">{c}</a>;
  };

export default function About({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("about");
  const lang = useLocale();
  const padelAlt =
    lang === "fr"
      ? "Lucas Attali sur un terrain de padel, bonnet Skalp"
      : "Lucas Attali on a padel court, Skalp beanie";
  const tHome = useTranslations("home");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${BASE}${locale === "en" ? "/en" : ""}/a-propos`,
          inLanguage: locale,
          mainEntity: { "@id": PERSON_ID },
        }}
      />
      {/* Hero : bande cobalt, grille texte / photo padel */}
      <section className="bg-cobalt text-cloud py-[clamp(48px,9vw,92px)]">
        <div className="wrap grid grid-cols-[1.05fr_0.95fr] max-[820px]:grid-cols-1 gap-[clamp(28px,5vw,60px)] items-center">
          <div className="rv">
            <span className="block font-mono text-[11px] tracking-[.02em] text-cloud/90 mb-4.5">{t("aboutEyebrow")}</span>
            <h1 className="font-display font-bold text-[clamp(42px,7.5vw,90px)] leading-[.92] tracking-tight mb-5.5">{t("aboutH1")}</h1>
            <p className="text-[clamp(16px,2.1vw,20px)] leading-[1.55] text-cloud/90 max-w-[calc(46*var(--ch-sans))]">{t("aboutLede")}</p>
          </div>
          <figure className="ab-hero-fig relative rounded-2xl overflow-hidden bg-teal-deep aspect-square w-full min-[480px]:max-[820px]:max-w-85 max-[820px]:mx-auto rv">
            <Image
              src={padel}
              alt={padelAlt}
              fill
              sizes="(min-width: 820px) 50vw, (min-width: 480px) 340px, 100vw"
              priority
              className="object-cover mix-blend-luminosity opacity-95"
            />
            <figcaption className="absolute left-3.5 bottom-3 z-2 font-mono text-[11px] text-cloud/85">{t("aboutPadelCaption")}</figcaption>
          </figure>
        </div>
      </section>

      {/* Bio : texte gauche, portrait droite */}
      <section className="py-[clamp(52px,9vw,96px)] wrap">
        <div className="grid grid-cols-[1.4fr_0.85fr] max-[820px]:grid-cols-1 gap-[clamp(28px,5vw,60px)] items-start rv">
          <div className="[&>p]:text-[17px] [&>p]:leading-[1.72] [&>p]:mb-4.5 [&>p]:max-w-[calc(60*var(--ch-sans))] [&>p:last-child]:mb-0">
            <p>{t.rich("aboutP1", { beavers: bioLink(beavers(locale)) })}</p>
            <p>
              {nobreak(t.rich("aboutPSkalp", {
                skalp: bioLink("https://www.skalp.shop/"),
                olen: bioLink("https://useolen.com/"),
              }))}
            </p>
            <p>{t("aboutP2")}</p>
            <p>{t("aboutP3")}</p>
          </div>
          <figure className="ab-portrait relative border border-line rounded-[14px] overflow-hidden bg-card min-[480px]:max-[820px]:max-w-85">
            <div className="ab-duotone relative aspect-4/5 bg-teal-deep">
              <Image
                src={portrait}
                alt="Lucas Attali"
                fill
                sizes="(min-width: 820px) 35vw, (min-width: 480px) 340px, 100vw"
                className="object-cover mix-blend-luminosity opacity-95"
              />
            </div>
            <figcaption className="font-mono text-[11px] text-faint px-3.5 py-2.5">Lucas Attali</figcaption>
          </figure>
        </div>
      </section>

      {/* En bref : bande sarcelle profond */}
      <section className="bg-teal-deep text-cloud">
        <div className="wrap py-[clamp(48px,8vw,88px)] rv">
          <p className="font-mono text-[11px] tracking-[.12em] text-saffron mb-5.5">{t("aboutInShort")}</p>
          <dl className="facts-dl">
            {([
              ["factBaseL", "factBaseV"],
              ["factLangsL", "factLangsV"],
              ["factCourtL", "factCourtV"],
              ["factCompanionL", "factCompanionV"],
              ["factHeadingL", "factHeadingV"],
            ] as const).map(([l, v]) => (
              <div key={l} className="border-t border-cloud/22 pt-2.5">
                <dt className="font-mono text-[11px] tracking-wider text-saffron mb-1.25">{t(l)}</dt>
                <dd className="text-[15px] text-cloud">{t(v)}</dd>
              </div>
            ))}
          </dl>
          <Horizon className="pt-4" />
        </div>
      </section>

      {/* CTAs */}
      <section className="py-[clamp(52px,9vw,96px)] wrap">
        <div className="flex flex-wrap gap-3 rv">
          <Button href="/parcours">{tHome("ctaJourney")}</Button>
          <Button href="#contact" variant="secondary">{tHome("ctaContact")}</Button>
        </div>
      </section>
    </>
  );
}