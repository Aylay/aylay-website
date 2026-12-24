import { use } from "react";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, breadcrumb } from "@/lib/seo";
import { Link } from "@/i18n/navigation";

const DEMO_URL = "https://rally.lucas-attali.me/";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata(locale, {
    title: t("rallyTitle"),
    description: t("rallyDescription"),
    path: "/projets/rally",
    ogAlt: t("rallyTitle"),
    ogImage: "/og-image-rally-2.png"
  });
}

export default function RallyProject({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("rally");
  const tNav = useTranslations("nav");

  const features = [
    [t("f1Label"), t("f1Desc")],
    [t("f2Label"), t("f2Desc")],
    [t("f3Label"), t("f3Desc")],
    [t("f4Label"), t("f4Desc")],
    [t("f5Label"), t("f5Desc")],
  ] as const;

  // Libellés tech en dur (noms de produits), descriptions traduites
  const stack = [
    ["Lambda", t("awsLambda")],
    ["API Gateway WebSocket", t("awsWs")],
    ["DynamoDB", t("awsDdb")],
    ["EventBridge", t("awsEb")],
    ["IAM + CloudWatch", t("awsOps")],
    ["SAM · eu-west-3", t("awsIac")],
    ["Vercel + Next.js", t("awsFront")],
  ] as const;

  return (
    <>
      <JsonLd data={breadcrumb(locale, [["Lucas Attali", ""], [tNav("work"), "/realisations"], ["Rally", "/projets/rally"]])} />
      <PageHero
        eyebrow={t("eyebrow")}
        title="Rally"
        lede={t("lede")}
        titleClass="max-w-[calc(8*var(--ch-clash-bold))]"
        ledeClass="max-w-[calc(60*var(--ch-sans))]"
      />

      {/* CTA démo (haut) */}
      <section className="py-[clamp(36px,6vw,56px)] wrap">
        <div className="flex flex-wrap gap-3 rv">
          <Button href={DEMO_URL}>{t("ctaDemo")}</Button>
          <Button href="/realisations" variant="secondary">{t("ctaBack")}</Button>
        </div>
      </section>

      {/* 01 Le produit */}
      <section className="pb-[clamp(52px,9vw,92px)] wrap">
        <SectionHeader number="01" title={t("prodTitle")} className="mb-3.5" numberClass="text-saffron-ink" />
        <p className="text-muted max-w-[62ch] mb-7.5 rv">{t("prodIntro")}</p>
        <div className="grid-5 rv">
          {features.map(([label, desc]) => (
            <div key={label} className="border border-line rounded-[10px] py-3.5 px-4 bg-card">
              <div className="font-mono text-[12px] font-bold text-saffron-ink">{label}</div>
              <div className="text-[13px] text-muted mt-1">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture : bande sarcelle profond */}
      <section className="bg-teal-deep text-cloud">
        <div className="wrap py-[clamp(48px,8vw,88px)] rv">
          <p className="font-mono text-[11px] tracking-[.12em] text-saffron mb-2">{t("archLabel")}</p>
          <h2 className="font-display font-semibold text-[clamp(28px,5vw,48px)] tracking-[-0.02em] mb-4.5 max-w-[18ch]">
            {t("archTitle")}
          </h2>
          <p className="text-cloud/92 max-w-[64ch] mb-7.5">{t("archIntro")}</p>
          <div className="grid-7">
            {stack.map(([label, desc]) => (
              <div key={label} className="border border-cloud/30 rounded-[10px] py-3.25 px-3.75">
                <div className="font-mono text-[13px] font-bold text-white">{label}</div>
                <div className="text-[13px] text-cloud/82 mt-0.5">{desc}</div>
              </div>
            ))}
          </div>
          <p className="font-mono text-[11px] text-cloud/70 mt-5.5 max-w-[70ch]">{t("engineNote")}</p>
          <div className="mt-7 rv">
            <Link
              href="/projets/rally/write-up"
              locale="en"
              className="inline-flex items-center gap-2 font-sans font-semibold text-[15px] text-saffron hover:gap-3 transition-[gap]"
            >
              {t("writeupCta")} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 02 Statut */}
      <section className="py-[clamp(52px,9vw,92px)] wrap">
        <SectionHeader number="02" title={t("statusTitle")} className="mb-3.5" numberClass="text-saffron-ink" />
        <p className="text-muted max-w-[62ch] rv">{t("statusBody")}</p>
      </section>

      {/* CTA final */}
      <section className="pb-[clamp(56px,10vw,104px)] wrap">
        <div className="flex flex-wrap gap-3 rv">
          <Button href={DEMO_URL}>{t("ctaDemo")}</Button>
          <Button href="/realisations" variant="secondary">{t("ctaBack")}</Button>
        </div>
      </section>
    </>
  );
}