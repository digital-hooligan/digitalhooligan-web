import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";

export const runtime = "nodejs";

type OperatorNoteType = "Decision" | "Observation" | "Postmortem";

function isValidType(v: unknown): v is OperatorNoteType {
  return v === "Decision" || v === "Observation" || v === "Postmortem";
}

function isValidISODate(v: unknown): v is string {
  if (typeof v !== "string") return false;
  return /^\d{4}-\d{2}-\d{2}$/.test(v);
}

/**
 * Minimal frontmatter parse (no new deps).
 * Expects:
 * ---
 * title: "..."
 * date: "YYYY-MM-DD"
 * type: "Decision" | "Observation" | "Postmortem"
 * ---
 */
function parseFrontmatter(source: string): {
  title?: string;
  date?: string;
  type?: OperatorNoteType;
  body: string;
} {
  const match = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
  if (!match) return { body: source };

  const block = match[1];
  const body = source.slice(match[0].length);

  const lines = block.split("\n");
  const out: Record<string, string> = {};

  for (const line of lines) {
    const m = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)\s*$/);
    if (!m) continue;
    const key = m[1].trim();
    let value = m[2].trim();
    value = value.replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1");
    out[key] = value;
  }

  const type = isValidType(out.type) ? out.type : undefined;
  const title = typeof out.title === "string" ? out.title : undefined;
  const date = isValidISODate(out.date) ? out.date : undefined;

  return { type, title, date, body };
}

function notesDirAbs() {
  // In the deployed app, cwd is apps/digitalhooligan-web
  return path.join(process.cwd(), "app", "operator-notes", "_notes");
}

function stripExt(filename: string) {
  return filename.replace(/\.mdx?$/i, "");
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const dir = notesDirAbs();
  if (!fs.existsSync(dir)) return [];

  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  return files.map((f) => ({ slug: stripExt(f) }));
}

export default async function OperatorNoteReaderPage({
  params,
}: {
  // Next may provide params as a Promise depending on version/runtime.
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const resolved = await Promise.resolve(params);
  const slug = resolved?.slug;

  // Basic slug safety (no traversal)
  if (!slug || slug.includes("..") || slug.includes("/") || slug.includes("\\")) {
    notFound();
  }

  const dir = notesDirAbs();
  const mdxPath = path.join(dir, `${slug}.mdx`);
  const mdPath = path.join(dir, `${slug}.md`);

  const fullPath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
      ? mdPath
      : null;

  if (!fullPath) notFound();

  const source = fs.readFileSync(fullPath, "utf8");
  const fm = parseFrontmatter(source);

  const title = fm.title ?? slug;
  const date = fm.date ?? "";
  const type = fm.type ?? "Observation";

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <Link
            href="/operator-notes"
            className="text-xs font-medium uppercase tracking-[0.16em] text-dh-muted/80 transition-colors hover:text-dh-steel-blue"
          >
            ← Back to Operator Notes
          </Link>

          <div className="rounded-2xl border border-dh-border bg-dh-panel p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-dh-border bg-white/0 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-dh-muted/80">
                {type}
              </span>
              {date ? (
                <span className="text-xs uppercase tracking-[0.16em] text-dh-muted/70">
                  {date}
                </span>
              ) : null}
              <span className="ml-auto text-xs uppercase tracking-[0.16em] text-dh-muted/70">
                Read-only · Immutable
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-dh-text">
              {title}
            </h1>
          </div>
        </div>

        <article className="rounded-2xl border border-dh-border bg-dh-panel p-5">
          <pre className="whitespace-pre-wrap break-words text-sm leading-relaxed text-dh-text">
            {fm.body.trim()}
          </pre>
        </article>
      </div>
    </main>
  );
}
