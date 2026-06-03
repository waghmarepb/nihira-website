type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`relative mb-12 ${className}`}>
      <div className="accent-bar" />
      <div className="pl-6">
        {eyebrow ? (
          <span className="font-display mb-2 block text-sm font-semibold tracking-[0.2em] text-safety-orange uppercase">
            {eyebrow}
          </span>
        ) : null}
        <h2 className="font-display text-3xl font-bold text-primary uppercase md:text-4xl">
          {title}
        </h2>
      </div>
    </div>
  );
}
