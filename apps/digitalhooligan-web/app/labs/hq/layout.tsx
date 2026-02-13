import * as React from "react";
import { AppShell } from "@/components/shell/AppShell";

export default function LabsHqLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
