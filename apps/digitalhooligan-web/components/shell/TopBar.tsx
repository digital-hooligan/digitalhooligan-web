"use client";

import Link from "next/link";
import { GlobalSearch } from "./GlobalSearch";
import { WorkspaceSwitcher } from "./WorkspaceSwitcher";
import { NotificationsPlaceholder } from "./NotificationsPlaceholder";
import { SettingsDrawer } from "./SettingsDrawer";
import { UserMenuStub } from "./UserMenuStub";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/labs/hq" className="text-sm font-semibold">
            Invariant
          </Link>
          <WorkspaceSwitcher />
        </div>

        <div className="flex flex-1 justify-center px-2">
          <GlobalSearch />
        </div>

        <div className="flex items-center gap-2">
          <NotificationsPlaceholder />
          <SettingsDrawer />
          <UserMenuStub />
        </div>
      </div>
    </header>
  );
}
