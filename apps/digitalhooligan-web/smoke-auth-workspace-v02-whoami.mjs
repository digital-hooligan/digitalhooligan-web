// apps/digitalhooligan-web/smoke-auth-workspace-v02-whoami.mjs
// Smoke harness: logs in (session cookie) then hits /api/internal/whoami
//
// Usage (from repo root, with dev server running):
//   node apps/digitalhooligan-web/smoke-auth-workspace-v02-whoami.mjs
//
// Env (names only; do not commit):
// - DH_BASE_URL (optional; default http://localhost:3000)
// - DH_CEO_LOGIN_PASSWORD (required)

const baseUrl = process.env.DH_BASE_URL || "http://localhost:3000";
const password = process.env.DH_CEO_LOGIN_PASSWORD;

if (!password) {
  console.error("Missing env var: DH_CEO_LOGIN_PASSWORD");
  process.exit(1);
}

async function main() {
  const loginRes = await fetch(`${baseUrl}/api/ceo/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ password }),
  });

  if (!loginRes.ok) {
    const text = await loginRes.text().catch(() => "");
    console.error(`Login failed: ${loginRes.status}`);
    if (text) console.error(text);
    process.exit(1);
  }

  const setCookie = loginRes.headers.get("set-cookie");
  if (!setCookie) {
    console.error("Login did not return Set-Cookie header");
    process.exit(1);
  }

  // Grab only the cookie pair "name=value"
  const cookie = setCookie.split(";")[0];

  const whoamiRes = await fetch(`${baseUrl}/api/internal/whoami`, {
    headers: { cookie },
  });

  const json = await whoamiRes.json().catch(() => null);

  if (!whoamiRes.ok) {
    console.error(`whoami failed: ${whoamiRes.status}`);
    console.error(json ?? "(no json body)");
    process.exit(1);
  }

  const data = json?.data ?? null;

  const required = ["userId", "workspaceId", "membershipId", "role"];
  const missing = required.filter((k) => !data?.[k]);

  if (missing.length) {
    console.error("whoami missing fields:", missing);
    console.error(json);
    process.exit(1);
  }

  console.log("✅ AUTH_WORKSPACE_V02 whoami OK");
  console.log({
    userId: data.userId,
    workspaceId: data.workspaceId,
    membershipId: data.membershipId,
    role: data.role,
  });
}

main().catch((err) => {
  console.error("Smoke failed");
  console.error(err?.message || err);
  process.exit(1);
});
