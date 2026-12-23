export default function MetricCard({
  num,
  label,
  tag,
  href,
}: {
  num: string;
  label: string;
  tag?: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="card-accent relative overflow-hidden block border border-line rounded-xl py-4.5 px-5 bg-card transition-colors duration-140 hover:border-(--c-ink) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--c-ink)"
    >
      <div className="font-display font-bold text-[clamp(30px,4vw,42px)] tracking-[-0.02em] text-(--c-ink) leading-none">{num}</div>
      <div className="text-[14px] text-ink mt-2 font-semibold">{label}</div>
      {tag && <div className="font-mono text-[11px] text-faint mt-0.75">{tag}</div>}
    </a>
  );
}