export default function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-2">
      <span className="font-mono text-sm text-accent">
        {index} <span className="text-muted">{"//"}</span> {title.toLowerCase()}
      </span>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {subtitle ?? title}
      </h2>
    </div>
  );
}
