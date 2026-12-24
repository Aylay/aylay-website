import { useTranslations } from "next-intl";
import Button from "@/components/Button";
import Horizon from "@/components/Horizon";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="bg-cobalt text-cloud min-h-[70vh] flex items-center overflow-hidden">
      <div className="wrap py-[clamp(56px,11vw,120px)]">
        <p className="font-mono text-[12px] tracking-[.12em] text-cloud mb-5">{t("code")}</p>
        <h1 className="font-display font-bold text-[clamp(40px,9vw,104px)] leading-[.92] tracking-tight max-w-[calc(16*var(--ch-clash-bold))] mb-6">
          {t("title")}
        </h1>
        <p className="text-[clamp(16px,2.2vw,20px)] text-cloud/90 max-w-[calc(46*var(--ch-sans))] mb-9">{t("lede")}</p>
        <div className="flex flex-wrap gap-3">
          <Button href="/">{t("home")}</Button>
          <Button href="/realisations" variant="secondary-cobalt">{t("work")}</Button>
        </div>
        <Horizon className="mt-[clamp(40px,7vw,72px)] pt-4" />
      </div>
    </section>
  );
}