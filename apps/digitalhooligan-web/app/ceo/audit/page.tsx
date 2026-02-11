import AuditTailClient from "./AuditTailClient";

export default function AuditPage() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-semibold">Audit Tail</h1>
      <p className="mt-2 text-sm opacity-80">
        Minimal viewer for shared platform primitives (v0.1). This endpoint is
        feature-flag gated.
      </p>

      <div className="mt-6">
        <AuditTailClient />
      </div>
    </main>
  );
}
