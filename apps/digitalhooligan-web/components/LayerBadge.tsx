type LayerBadgeValue =
  | "Company"
  | "Studio"
  | "Studio — Explorations"
  | "Lens"
  | "Internal System"
  | "Internal Context Layer"
  | "Internal Execution Layer";

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export default function LayerBadge({
  value,
  className,
}: {
  value: LayerBadgeValue;
  className?: string;
}) {
  return (
    <p
      className={cx(
        "text-[11px] font-semibold uppercase tracking-[0.24em] text-dh-muted/80",
        className,
      )}
      aria-label={`Layer: ${value}`}
    >
      [ Layer: {value} ]
    </p>
  );
}
