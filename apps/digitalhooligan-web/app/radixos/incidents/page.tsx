// apps/digitalhooligan-web/app/radixos/incidents/page.tsx

import { notFound } from "next/navigation";

import { isAuthWorkspaceV02Enabled } from "@/lib/config/isAuthWorkspaceV02Enabled";
import IncidentsHarnessClient from "./IncidentsHarnessClient";

export default async function RadixOsIncidentsHarnessPage() {
  // When the flag is off, this page behaves like it does not exist (404).
  if (!isAuthWorkspaceV02Enabled()) {
    notFound();
  }

  return (
    <main className="p-6 space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">Incidents Harness</h1>
        <p className="text-sm opacity-80">
          Internal-only page for validating incident actions under the v0.2
          internal API path.
        </p>
      </header>

      <IncidentsHarnessClient />
    </main>
  );
}
