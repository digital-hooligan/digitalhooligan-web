import fs from "node:fs";
import path from "node:path";

export type OperatorNoteType = "Decision" | "Observation" | "Postmortem";

export type OperatorNoteIndexItem = {
  slug: string;
  title: string;
  date: string; // ISO YYYY-MM-DD
  type: OperatorNoteType;
};

/**
 * Minimal frontmatter parse (no new deps).
 * Expects:
 * ---
 * title: "..."
 * date: "YYYY-MM-DD"
 * type: "Decision" | "Observation" | "Postmortem"
 * ---
 */
function parseFrontmatter(source: string): Partial<OperatorNoteIndexItem> {
  const match = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
  if (!match) return {};

  const block = match[1];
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

  const type = out.type as OperatorNoteType | undefined;
  const title = out.title;
  const date = out.date;

  return { type, title, date };
}

function isValidType(v: unknown): v is OperatorNoteType {
  return v === "Decision" || v === "Observation" || v === "Postmortem";
}

function isValidISODate(v: unknown): v is string {
  if (typeof v !== "string") return false;
  return /^\d{4}-\d{2}-\d{2}$/.test(v);
}

function safeSlugFromFilename(filename: string) {
  return filename.replace(/\.mdx?$/i, "");
}

export function getOperatorNotesIndex(): OperatorNoteIndexItem[] {
  const notesDir = path.join(process.cwd(), "app", "operator-notes", "_notes");

  if (!fs.existsSync(notesDir)) return [];

  const files = fs
    .readdirSync(notesDir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const items: OperatorNoteIndexItem[] = [];

  for (const file of files) {
    const full = path.join(notesDir, file);
    const source = fs.readFileSync(full, "utf8");

    const fm = parseFrontmatter(source);
    const slug = safeSlugFromFilename(file);

    const title = typeof fm.title === "string" ? fm.title : slug;
    const date = isValidISODate(fm.date) ? fm.date : "1970-01-01";
    const type = isValidType(fm.type) ? fm.type : "Observation";

    items.push({ slug, title, date, type });
  }

  // Reverse chronological
  items.sort((a, b) => {
    if (a.date === b.date) return a.title.localeCompare(b.title);
    return a.date < b.date ? 1 : -1;
  });

  return items;
}
