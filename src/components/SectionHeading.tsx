type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-3">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-medium text-text tracking-tight">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-xl text-text-muted leading-relaxed">{description}</p>
      ) : null}
    </div>
  );
}
