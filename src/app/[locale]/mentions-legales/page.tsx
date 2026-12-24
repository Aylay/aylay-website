import { use } from "react";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const f = await getTranslations({ locale, namespace: "footer" });
  return {
    title: `${f("legal")} · Lucas Attali`,
    robots: { index: false, follow: true },
  };
}

export default function MentionsLegales({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const f = useTranslations("footer");

  return (
    <section className="py-[clamp(56px,10vw,104px)] pt-[clamp(80px,12vw,140px)] wrap [&_h2]:font-display [&_h2]:font-semibold [&_h2]:text-[20px] [&_h2]:mt-8.5 [&_h2]:mb-3.5 [&_p]:text-muted [&_p]:max-w-[calc(64*var(--ch-sans))] [&_p]:mb-2">
      <div className="flex items-baseline gap-3.5 mb-11">
        <span className="font-mono text-[clamp(22px,3.4vw,34px)] text-coral-ink font-bold">§</span>
        <h1 className="font-display font-semibold text-[clamp(30px,5.2vw,52px)] tracking-[-0.02em] leading-none">{f("legal")}</h1>
      </div>

      {locale === "fr" ? (
        <>
          <h2>Éditeur</h2>
          <p>
            Le présent site est édité par Lucas Attali, domicilié à Roquebrune-sur-Argens (83), France.<br />
            Contact : via le formulaire de contact du site.
          </p>
          <h2>Directeur de la publication</h2>
          <p>Lucas Attali.</p>
          <h2>Hébergeur</h2>
          <p className="max-w-none!">Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis. Site : vercel.com.</p>
          <h2>Propriété intellectuelle</h2>
          <p>
            L’ensemble des contenus de ce site (textes, code, identité visuelle) est la propriété de Lucas Attali, sauf mention contraire. Toute reproduction sans autorisation est interdite.
          </p>
        </>
      ) : (
        <>
          <h2>Publisher</h2>
          <p>
            This website is published by Lucas Attali, based in Roquebrune-sur-Argens (83), France.<br />
            Contact: via the site’s contact form.
          </p>
          <h2>Publication director</h2>
          <p>Lucas Attali.</p>
          <h2>Hosting</h2>
          <p className="max-w-none!">Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Website: vercel.com.</p>
          <h2>Intellectual property</h2>
          <p>
            All content on this site (text, code, visual identity) is the property of Lucas Attali unless stated otherwise. Reproduction without permission is prohibited.
          </p>
        </>
      )}
    </section>
  );
}