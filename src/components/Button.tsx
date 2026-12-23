import { Link } from "@/i18n/navigation";

type Variant = "primary" | "secondary-cobalt" | "secondary";

const styles: Record<Variant, string> = {
  primary: "border-transparent bg-saffron text-cobalt-deep transition-transform",
  "secondary-cobalt":
    "border-cloud/45 bg-transparent text-cloud transition-[transform,border-color] hover:border-cloud",
  secondary: "border-(--line-2) bg-transparent text-(--text) transition-transform",
};

export default function Button({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
}) {
  // Beavers, Skalp et Olen sont mes sites : on leur laisse voir d'où vient la visite.
  const rel = /^https:\/\/(beavers-agency\.fr|www\.skalp\.shop|useolen\.com)/.test(href) ? "noopener" : "noopener noreferrer";
  const cls = `font-sans text-[15px] font-semibold px-6 py-3.25 rounded-lg border-2 duration-140 hover:-translate-y-0.5 inline-block ${styles[variant]}`;
  if (href.startsWith("#")) return <a href={href} className={cls}>{children}</a>;
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel={rel} className={cls}>{children}</a>
  );
}