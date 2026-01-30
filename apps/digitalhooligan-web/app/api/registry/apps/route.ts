import { NextResponse } from "next/server";

type AppPaths = {
  marketing?: string;
  ceo?: string;
  labs?: string;
};

type AppRegistryEntry = {
  id: string;
  slug: string;
  name: string;
  tagline?: string;
  kind: string;
  lifecycle: string;
  owner?: string;
  tags?: string[];
  paths?: AppPaths;
  stage?: string;
  defaultHealthStatus?: "healthy" | "degraded" | "down" | "unknown" | string;
  defaultHealthNote?: string;
  [key: string]: unknown;
};

type RegistryResponse = {
  apps: AppRegistryEntry[];
};

const APP_REGISTRY: AppRegistryEntry[] = [
  {
    id: "pennywize",
    slug: "pennywize",
    name: "PennyWize",
    kind: "internal",
    lifecycle: "idea",
    owner: "Digital Hooligan",
    tags: ["stocks", "intel"],
    paths: { marketing: "/apps/pennywize" },
    defaultHealthStatus: "healthy",
  },
  {
    id: "dropsignal",
    slug: "dropsignal",
    name: "DropSignal",
    kind: "internal",
    lifecycle: "idea",
    owner: "Digital Hooligan",
    tags: ["observations", "updates"],
    paths: { marketing: "/apps/dropsignal" },
    defaultHealthStatus: "healthy",
  },
  {
    id: "hypewatch",
    slug: "hypewatch",
    name: "HypeWatch",
    kind: "internal",
    lifecycle: "idea",
    owner: "Digital Hooligan",
    tags: ["collectibles"],
    paths: { marketing: "/apps/hypewatch" },
    defaultHealthStatus: "healthy",
  },
  {
    id: "custos",
    slug: "ops-toys", // route preserved intentionally
    name: "Custos",
    tagline: "Packaged operator execution kits",
    kind: "internal-tool",
    lifecycle: "active",
    owner: "Digital Hooligan",
    tags: ["operations", "execution", "governance-adjacent"],
    paths: {
      marketing: "/ops-toys",
    },
    defaultHealthStatus: "healthy",
    ddefaultHealthNote: "Renamed to Custos; scope unchanged.",
  },
];

export async function GET() {
  const payload: RegistryResponse = { apps: APP_REGISTRY };
  return NextResponse.json(payload, { status: 200 });
}
