import { cookies } from "next/headers";
import {
  parseSidebarPreferences,
  SIDEBAR_OPEN_COOKIE,
  SIDEBAR_WIDTH_COOKIE,
} from "@rikuj/ui/sidebar-preferences";
import { WorkspaceShell } from "../../features/workspace/workspace-shell";

export default async function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jar = await cookies();
  return (
    <WorkspaceShell
      sidebarPreferences={parseSidebarPreferences({
        open: jar.get(SIDEBAR_OPEN_COOKIE)?.value,
        width: jar.get(SIDEBAR_WIDTH_COOKIE)?.value,
      })}
    >
      {children}
    </WorkspaceShell>
  );
}
