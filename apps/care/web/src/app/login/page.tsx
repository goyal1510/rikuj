import { LoginPage } from "../../features/access/login-page";
import { pageRegistry } from "../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("access.login") };
export default function Page() {
  return <LoginPage />;
}
