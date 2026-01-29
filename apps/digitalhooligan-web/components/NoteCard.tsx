import Link from "next/link";

export type OperatorNoteType = "Decision" | "Signal" | "Postmortem";

export type NoteCardProps = {
  title: string;
  date: string; // ISO string (YYYY-MM-DD)
  type: OperatorNoteType;
  href?: string;
};

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;

  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  });
}

function typeBadgeClasses(type: OperatorNoteType) {
  // Keep this understated; no marketing color explosions.
  switch (type) {
    case "Decision":
      return "border-dh-border bg-white/5 text-dh-text";
    case "Signal":
      return "border-dh-border bg-white/5 text-dh-text";
    case "Postmortem":
      return "border-dh-border bg-white/5 text-dh-text";
    default:
      return "border-dh-border bg-white/5 text-dh-text";
  }
}

export default function NoteCard({ title, date, type, href }: NoteCardProps) {
  const card =
    "group rounded-2xl border border-dh-border bg-dh-panel p-5 transition-colors hover:bg-white/5 focus-within:ring-2 focus-within:ring-dh-steel-blue/60 focus-within:ring-offset-2 focus-within:ring-offset-dh-carbon";

  const inner = (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={[
              "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em]",
              typeBadgeClasses(type),
            ].join(" ")}
          >
            {type}
          </span>

          <time className="text-xs text-dh-muted/80" dateTime={date}>
            {formatDate(date)}
          </time>
        </div>

        <h3 className="text-pretty text-base font-semibold leading-snug text-dh-text">
          {title}
        </h3>
      </div>

      <span className="shrink-0 text-xs text-dh-muted/70 group-hover:text-dh-steel-blue">
        {href ? "Open →" : "Index only"}
      </span>
    </div>
  );

  if (!href) {
    return <div className={card}>{inner}</div>;
  }

  return (
    <Link href={href} className={card} aria-label={`Open note: ${title}`}>
      {inner}
    </Link>
  );
}
