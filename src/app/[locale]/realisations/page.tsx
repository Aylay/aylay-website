import { use } from "react";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import MetricCard from "@/components/MetricCard";
import { buildMetadata } from "@/lib/seo";
import { beavers } from "@/lib/beavers";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata(locale, {
    title: t("workTitle"),
    description: t("workDescription"),
    path: "/realisations",
    ogAlt: t("workTitle"),
  });
}

function Stack({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="build">
      {items.map(([name, desc]) => (
        <div key={name} className="border border-white/38 rounded-[10px] py-3.25 px-3.75">
          <div className="font-mono text-[13px] font-bold text-white">{name}</div>
          <div className="text-[13px] text-white/82 mt-0.5">{desc}</div>
        </div>
      ))}
    </div>
  );
}

export default function Realisations({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("work");
  const tHome = useTranslations("home");

  const cases = beavers(locale, "/cas", "/case-studies");

  const skalpStack = [
    ["SvelteKit", t("buildStorefront")],
    ["Upstash", t("buildData")],
    ["Stripe", t("buildPayment")],
    ["Brevo", t("buildEmails")],
    ["SendCloud", t("buildShipping")],
    ["Vercel", t("buildHosting")],
  ] as const;

  const olenStack = [
    ["SvelteKit", t("olenBuildApp")],
    ["PostgreSQL", t("olenBuildData")],
    ["Node.js", t("olenBuildChecks")],
    ["Stripe", t("olenBuildBilling")],
    ["Brevo", t("olenBuildEmails")],
    ["Scalingo", t("olenBuildHosting")],
  ] as const;

  const rallyStack = [
    ["Next.js", t("rallyBuildFront")],
    ["TypeScript", t("rallyBuildEngine")],
    ["API Gateway", t("rallyBuildWs")],
    ["AWS Lambda", t("rallyBuildLogic")],
    ["DynamoDB", t("rallyBuildState")],
    ["Vercel", t("rallyBuildHosting")],
  ] as const;

  return (
    <>
      <PageHero
        eyebrow={t("realEyebrow")}
        title={t("realH1")}
        lede={t("realLede")}
        titleClass="max-w-[13ch]"
        ledeClass="max-w-[54ch]"
      />

      {/* 01 Beavers : bande à la couleur de l'agence, toujours sombre (data-theme), chiffres liés aux fiches clients */}
      <section data-theme="dark" className="bg-beavers text-cloud" style={{ "--card": "#1D0F2B" } as React.CSSProperties}>
        <div className="py-[clamp(52px,9vw,92px)] wrap">
          <SectionHeader number="01" title="Beavers" className="mb-3.5" />
          <p className="text-muted max-w-[60ch] mb-7.5 rv">{t("realBeaversIntro")}</p>

          <div className="metrics rv">
            <MetricCard num="×14" label={t("mKeuneLbl")} tag={t("mKeuneTag")} href={`${cases}/keune`} />
            <MetricCard num={t("mRichardNum")} label={t("mRichardLbl")} tag={t("mRichardTag")} href={`${cases}/cafes-richard`} />
            <MetricCard num="5 sites" label={t("mEntisLbl")} tag={t("mEntisTag")} href={`${cases}/groupe-entis`} />
            <MetricCard num="100/100" label={t("mLighthouseLbl")} tag={t("mLighthouseTag")} href={beavers(locale, "/sites-internet", "/websites")} />
          </div>
          <p className="font-mono text-[11px] text-faint mt-5.5 rv">{t("realBeaversNote")}</p>
          <div className="mt-6 rv">
            <Button href={cases}>{t("beaversCta")}</Button>
          </div>
        </div>
      </section>

      {/* Jeux-concours : bande au violet de Beavers */}
      <section className="bg-beavers-violet text-cloud">
        <div className="wrap py-[clamp(48px,8vw,88px)] rv">
          <p className="font-mono text-[11px] tracking-[.12em] text-saffron mb-2">{t("realJcLabel")}</p>
          <h2 className="font-display font-semibold text-[clamp(26px,4.6vw,46px)] tracking-[-0.02em] leading-[1.1] mb-4.5 max-w-[22ch]">{t("realJcH2")}</h2>
          <p className="text-cloud/92 max-w-[62ch] mb-7.5">{t("realJcP")}</p>
          <div className="jc-stats">
            <div>
              <div className="font-display font-bold text-[clamp(40px,7vw,72px)] text-saffron leading-none tracking-[-0.02em]">14</div>
              <div className="font-mono text-[12px] text-cloud/82 mt-2 max-w-[30ch]">{t("jcStat1Lbl")}</div>
            </div>
            <div>
              <div className="font-display font-bold text-[clamp(40px,7vw,72px)] text-saffron leading-none tracking-[-0.02em]">{t("jcStat2Num")}</div>
              <div className="font-mono text-[12px] text-cloud/82 mt-2 max-w-[30ch]">{t("jcStat2Lbl")}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-7">
            <Button href={beavers(locale, "/jeux-concours", "/brand-contests")}>{t("jcCtaOffer")}</Button>
            <Button href={`${cases}/luxottica`} variant="secondary-cobalt">{t("jcCtaCase")}</Button>
          </div>
        </div>
      </section>

      {/* Skalp : bande à la couleur de la marque */}
      <section className="bg-skalp text-cloud">
        <div className="wrap py-[clamp(48px,8vw,88px)] rv">
          <p className="font-mono text-[11px] tracking-[.12em] text-saffron mb-2">{t("realSkalpLabel")}</p>
          <SectionHeader number="02" title={t("realSkalpH2")} className="mb-4.5" numberClass="text-saffron" titleClass="leading-[1.1] max-w-[22ch]" />
          <p className="text-white/92 max-w-[62ch] mb-6.5">{t("realSkalpP")}</p>
          <Stack items={skalpStack} />
          <div className="mt-7">
            <Button href="https://www.skalp.shop/">{t("skalpCta")}</Button>
          </div>
        </div>
      </section>

      {/* Olen : bande à la couleur du produit */}
      <section className="bg-olen text-cloud">
        <div className="wrap py-[clamp(48px,8vw,88px)] rv">
          <p className="font-mono text-[11px] tracking-[.12em] text-saffron mb-2">{t("olenLabel")}</p>
          <SectionHeader number="03" title={t("olenH")} className="mb-4.5" numberClass="text-saffron" titleClass="leading-[1.1] max-w-[22ch]" />
          <p className="text-cloud/92 max-w-[62ch] mb-6.5">{t("olenP")}</p>
          <Stack items={olenStack} />
          <div className="flex flex-wrap gap-3 mt-7">
            <Button href="https://useolen.com/">{t("olenCta")}</Button>
            <Button href="https://useolen.com/demo/#rapport" variant="secondary-cobalt">{t("olenCtaDemo")}</Button>
          </div>
        </div>
      </section>

      {/* Rally : bande cobalt, renvoie vers la fiche projet */}
      <section className="bg-cobalt text-cloud">
        <div className="wrap py-[clamp(48px,8vw,88px)] rv">
          <p className="font-mono text-[11px] tracking-[.12em] text-saffron mb-2">{t("rallyLabel")}</p>
          <SectionHeader number="04" title={t("rallyH")} className="mb-4.5" numberClass="text-saffron" titleClass="leading-[1.1] max-w-[22ch]" />
          <p className="text-cloud/92 max-w-[62ch] mb-6.5">{t("rallyP")}</p>
          <Stack items={rallyStack} />
          <div className="mt-7">
            <Button href="/projets/rally">{t("rallyCta")}</Button>
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="py-[clamp(52px,9vw,92px)] wrap">
        <div className="flex flex-wrap gap-3 rv">
          <Button href="#contact">{tHome("ctaContact")}</Button>
          <Button href="/parcours" variant="secondary">{tHome("ctaJourney")}</Button>
        </div>
      </section>
    </>
  );
}