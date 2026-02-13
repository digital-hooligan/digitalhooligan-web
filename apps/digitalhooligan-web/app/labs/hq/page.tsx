import Link from "next/link";

export default function LabsHqHomePage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold">Launch HQ</h1>
        <p className="text-sm opacity-70">
          Shell Standard v1 scaffold (UI-only). This surface is intentionally
          decoupled from marketing.
        </p>
      </div>

      <div className="rounded-xl border p-4">
        <div className="text-sm font-semibold">Workspace</div>
        <p className="mt-1 text-sm opacity-70">
          Use the Workspace switcher in the top bar. Workspace selection is UI
          preview only (no data separation / no access control).
        </p>
        <div className="mt-3">
          <Link
            className="rounded-lg border px-3 py-2 text-sm inline-block"
            href="/labs/hq/workspace"
          >
            Open Workspace placeholder
          </Link>
        </div>
      </div>

      <div className="rounded-xl border p-4">
        <div className="text-sm font-semibold">Settings</div>
        <p className="mt-1 text-sm opacity-70">
          Use the Settings button in the top bar for the Settings drawer
          (UI-only). No changes are persisted to server.
        </p>
        <div className="mt-3">
          <Link
            className="rounded-lg border px-3 py-2 text-sm inline-block"
            href="/labs/hq/settings"
          >
            Open Settings placeholder page
          </Link>
        </div>
      </div>

      <div className="rounded-xl border p-4">
        <div className="text-sm font-semibold">Help</div>
        <p className="mt-1 text-sm opacity-70">
          Placeholder only. No support integrations are active in this build.
        </p>
        <div className="mt-3">
          <Link
            className="rounded-lg border px-3 py-2 text-sm inline-block"
            href="/labs/hq/help"
          >
            Open Help placeholder
          </Link>
        </div>
      </div>
    </div>
  );
}
