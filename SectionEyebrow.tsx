interface SectionEyebrowProps {
  children: string;
  tone?: "dark" | "light";
  className?: string;
}

export function SectionEyebrow({
  children,
  tone = "dark",
  className = "",
}: SectionEyebrowProps) {
  const textColor = tone === "light" ? "text-gold" : "text-gold-dark";
  const lineColor = tone === "light" ? "bg-gold/70" : "bg-gold";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span className={`h-[1px] w-7 ${lineColor}`} aria-hidden="true" />
      <span
        className={`font-sans text-[0.72rem] font-semibold tracking-[0.2em] uppercase ${textColor}`}
      >
        {children}
      </span>
    </div>
  );
}
