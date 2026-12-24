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
import { nobreak } from "@/lib/nobreak";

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
        <div key={name} className="card-accent relative overflow-hidden border border-line bg-card rounded-[10px] pt-4.5 pb-3.25 px-3.75">
          <div className="font-mono text-[13px] font-bold text-ink">{name}</div>
          <div className="text-[13px] text-muted mt-0.5">{desc}</div>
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
        titleClass="max-w-[calc(13*var(--ch-clash-bold))]"
        ledeClass="max-w-[calc(54*var(--ch-sans))]"
      />

      {/* 01 Beavers : chiffres publiés, liés aux fiches clients */}
      <section className="c-cobalt">
        <div className="wrap py-[clamp(52px,9vw,92px)]">
          <p className="font-mono text-[11px] tracking-[.12em] text-(--c-ink) mb-2 rv">{t("realBeaversLabel")}</p>
          <SectionHeader number="01" title="Beavers" className="mb-3.5" numberClass="text-(--c-ink)" />
          <p className="text-muted max-w-[calc(60*var(--ch-sans))] mb-7.5 rv">{t("realBeaversIntro")}</p>

          <div className="metrics rv">
            <MetricCard num="×14" label={t("mKeuneLbl")} tag={t("mKeuneTag")} href={`${cases}/keune`} />
            <MetricCard num={t("mRichardNum")} label={t("mRichardLbl")} tag={t("mRichardTag")} href={`${cases}/cafes-richard`} />
            <MetricCard num="5 sites" label={t("mEntisLbl")} tag={t("mEntisTag")} href={`${cases}/groupe-entis`} />
            <MetricCard num="100/100" label={t("mLighthouseLbl")} tag={t("mLighthouseTag")} href={beavers(locale, "/sites-internet", "/websites")} />
          </div>
          <p className="font-mono text-[11px] text-faint mt-5.5 rv">{t("realBeaversNote")}</p>
          <div className="mt-7 rv">
            <Button href={cases}>{t("beaversCta")}</Button>
          </div>
        </div>
      </section>

      {/* Jeux-concours : seule bande pleine de la page, au cobalt de Beavers */}
      <section className="bg-cobalt text-cloud">
        <div className="wrap py-[clamp(52px,9vw,92px)] rv">
          <p className="font-mono text-[11px] tracking-[.12em] text-cloud mb-2">{t("realJcLabel")}</p>
          <h2 className="font-display font-semibold text-[clamp(28px,5vw,48px)] tracking-[-0.02em] mb-4.5 max-w-[22ch]">{t("realJcH2")}</h2>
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

      {/* 02 Skalp */}
      <section className="c-coral border-t border-line">
        <div className="wrap py-[clamp(52px,9vw,92px)] rv">
          <p className="font-mono text-[11px] tracking-[.12em] text-(--c-ink) mb-2">{t("realSkalpLabel")}</p>
          <SectionHeader number="02" title={t("realSkalpH2")} className="mb-4.5" numberClass="text-(--c-ink)" titleClass="max-w-[22ch]" />
          <p className="text-muted max-w-[62ch] mb-6.5">{nobreak(t("realSkalpP"))}</p>
          <Stack items={skalpStack} />
          <div className="flex flex-wrap gap-3 mt-7">
            <Button href="https://www.skalp.shop/">{t("skalpCta")}</Button>
          </div>
        </div>
      </section>

      {/* 03 Olen */}
      <section className="c-teal border-t border-line">
        <div className="wrap py-[clamp(52px,9vw,92px)] rv">
          <p className="font-mono text-[11px] tracking-[.12em] text-(--c-ink) mb-2">{t("olenLabel")}</p>
          <SectionHeader number="03" title={t("olenH")} className="mb-4.5" numberClass="text-(--c-ink)" titleClass="max-w-[22ch]" />
          <p className="text-muted max-w-[62ch] mb-6.5">{nobreak(t("olenP"))}</p>
          <Stack items={olenStack} />
          <div className="flex flex-wrap gap-3 mt-7">
            <Button href="https://useolen.com/">{t("olenCta")}</Button>
            <Button href="https://useolen.com/demo/#rapport" variant="secondary">{t("olenCtaDemo")}</Button>
          </div>
        </div>
      </section>

      {/* 04 Rally */}
      <section className="c-saffron border-t border-line">
        <div className="wrap py-[clamp(52px,9vw,92px)] rv">
          <p className="font-mono text-[11px] tracking-[.12em] text-(--c-ink) mb-2">{t("rallyLabel")}</p>
          <SectionHeader number="04" title={t("rallyH")} className="mb-4.5" numberClass="text-(--c-ink)" titleClass="max-w-[22ch]" />
          <p className="text-muted max-w-[62ch] mb-6.5">{nobreak(t("rallyP"))}</p>
          <Stack items={rallyStack} />
          <div className="flex flex-wrap gap-3 mt-7">
            <Button href="/projets/rally">{t("rallyCta")}</Button>
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="border-t border-line">
        <div className="wrap py-[clamp(52px,9vw,92px)] flex flex-wrap gap-3 rv">
          <Button href="#contact">{tHome("ctaContact")}</Button>
          <Button href="/parcours" variant="secondary">{tHome("ctaJourney")}</Button>
        </div>
      </section>
    </>
  );
}