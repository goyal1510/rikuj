import { pageRegistry } from "../../../../config/navigation";
import { ChangeAuditPage } from "../../../../features/setup/change-audit-page";
export const metadata = { title: pageRegistry.browserTitle("admin.audit") };
export default function Page() {
  return <ChangeAuditPage />;
}
