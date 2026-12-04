import { notFound } from "next/navigation";
import { pageRegistry } from "../../../config/navigation";
import { ShellReference } from "../../../features/foundation/shell-reference";

export const metadata = {
  title: pageRegistry.browserTitle("foundation.shell"),
};
export default function ShellFoundationPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <ShellReference />;
}
