// apps/digitalhooligan-web/app/radixos/incidents/page.tsx

import { notFound } from "next/navigation";

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import { requireInternalAuthorityV02 } from "@/lib/server/requireInternalAuthorityV02";
import IncidentsHarnessClient from "./IncidentsHarnessClient";

export default async function RadixOsIncidentsHarnessPage() {
  if (!FEATURE_FLAGS.authWorkspaceV02) {
    notFound();
  }

  await requireInternalAuthorityV02({
    allowedRoles: ["ceo", "operator", "founder"],
  });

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
