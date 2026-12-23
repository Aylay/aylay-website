import { nobreak } from "@/lib/nobreak";

export default function SectionHeader({
  number,
  title,
  className = "mb-10",
  numberClass = "text-coral-ink",
  titleClass = "",
}: {
  number?: string;
  title: string;
  className?: string;
  numberClass?: string;
  titleClass?: string;
}) {
  return (
    <div className={`flex items-baseline gap-3.5 rv ${className}`}>
      {number && <span className={`font-mono text-[12px] font-bold ${numberClass}`} aria-hidden="true">{number}</span>}
      <h2 className={`font-display font-semibold text-[clamp(28px,5vw,48px)] tracking-[-0.02em] ${titleClass}`}>{nobreak(title)}</h2>
    </div>
  );
}