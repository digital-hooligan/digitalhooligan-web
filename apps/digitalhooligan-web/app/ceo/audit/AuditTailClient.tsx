"use client";

import { useEffect, useMemo, useState } from "react";
import {
  createLogger,
  assertAuthority,
  type AuthorityContext,
} from "@digitalhooligan/shared-platform-primitives";

type AuditEvent = Record<string, unknown>;

type ApiRespOk = {
  ok: true;
  events: AuditEvent[];
  limit: number;
  flag: { key: string; value: boolean; reason: string };
};

type ApiRespErr = { ok: false; error: string };
type ApiResp = ApiRespOk | ApiRespErr;

function clientLogger() {
  return createLogger({
    identity: {
      appId: "digitalhooligan-web",
      environment: "client",
      version: "0.0.0",
      buildTimestamp: new Date(0).toISOString(),
    },
    sink: (line: string) => {
      if (typeof console !== "undefined") console.log(line);
    },
  });
}

export default function AuditTailClient() {
  const logger = useMemo(() => clientLogger(), []);

  // Guardrails: minimal AuthorityContext on any shared-primitives consumer (no auth/identity implied).
  const authority: AuthorityContext = useMemo(
    () =>
      assertAuthority({
        environment: "unknown",
        actorType: "human",
        dataClass: "internal",
        // correlationId intentionally optional for client-only contexts
      }),
    [],
  );

  const [limit, setLimit] = useState<number>(50);
  const [state, setState] = useState<{
    status: "idle" | "loading" | "ready" | "error";
    resp?: ApiResp;
  }>({
    status: "idle",
  });

  const load = async () => {
    setState({ status: "loading" });
    try {
      const res = await fetch(`/api/audit/events?limit=${limit}`, {
        method: "GET",
      });
      const json = (await res.json()) as ApiResp;

      if (!json.ok) {
        logger.warn({
          class: "system",
          event: "audit.viewer_load_failed",
          correlationId: authority.correlationId ?? "client",
          origin: { module: "ceo/audit/AuditTailClient", function: "load" },
          meta: { status: res.status, error: json.error },
          message: "Audit viewer request failed",
        });
        setState({ status: "error", resp: json });
        return;
      }

      logger.info({
        class: "audit",
        event: "audit.viewer_loaded",
        correlationId: authority.correlationId ?? "client",
        origin: { module: "ceo/audit/AuditTailClient", function: "load" },
        meta: { count: json.events.length, limit: json.limit, flag: json.flag },
        message: "Loaded audit tail",
      });

      setState({ status: "ready", resp: json });
    } catch (e: unknown) {
      logger.error({
        class: "system",
        event: "audit.viewer_exception",
        correlationId: authority.correlationId ?? "client",
        origin: { module: "ceo/audit/AuditTailClient", function: "load" },
        meta: { error: e instanceof Error ? e.message : String(e) },
        message: "Audit viewer exception",
      });
      setState({ status: "error", resp: { ok: false, error: "exception" } });
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resp = state.resp;

  return (
    <section className="rounded-2xl border p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm opacity-80">Limit</label>
        <input
          className="w-24 rounded-md border px-2 py-1 text-sm"
          type="number"
          min={1}
          max={200}
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value || "50"))}
        />
        <button
          className="rounded-xl border px-3 py-1.5 text-sm shadow-sm"
          onClick={load}
          disabled={state.status === "loading"}
        >
          {state.status === "loading" ? "Loading…" : "Reload"}
        </button>

        <div className="ml-auto text-xs opacity-70">
          {resp && resp.ok
            ? `flag=${resp.flag.key}:${String(resp.flag.value)} (${resp.flag.reason})`
            : null}
        </div>
      </div>

      <div className="mt-4">
        {state.status === "loading" && (
          <div className="text-sm opacity-80">Loading audit tail…</div>
        )}
        {state.status === "error" && (
          <div className="text-sm text-red-600">Audit viewer unavailable.</div>
        )}
        {state.status === "ready" && resp && resp.ok && (
          <pre className="max-h-[520px] overflow-auto rounded-xl bg-black/5 p-3 text-xs leading-relaxed">
            {JSON.stringify(resp.events, null, 2)}
          </pre>
        )}
      </div>
    </section>
  );
}
