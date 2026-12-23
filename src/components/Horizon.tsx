import { useTranslations } from "next-intl";

// Ligne d'horizon entre les deux rivages. Le point est masqué si prefers-reduced-motion (globals.css).
export default function Horizon({ className = "py-4" }: { className?: string }) {
  const t = useTranslations("home");
  return (
    <div className={`border-t border-cloud/28 flex justify-between items-center relative font-mono text-[11px] text-cloud/90 tracking-[.02em] ${className}`}>
      <span className="sail-dot" aria-hidden="true"></span>
      <span>Roquebrune-sur-Argens, France · 43.5, 6.63</span>
      <span>{t("pinSydney")} · -33.87, 151.21</span>
    </div>
  );
}
