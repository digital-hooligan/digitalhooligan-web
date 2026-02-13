export type ShellNavNode = {
  id: string;
  label: string;
  href: string;
};

export const HQ_PRIMARY_NAV_STUB: ShellNavNode[] = [
  { id: "hq-home", label: "HQ Home", href: "/labs/hq" },
  { id: "hq-workspace", label: "Workspace", href: "/labs/hq/workspace" },
];
