import { SignInForm } from "@/features/auth/sign-in-form";
import { entryPages } from "@/config/navigation";
export const metadata = { title: entryPages.login.title + " | Rikuj" };
export default function Login() {
  return <SignInForm />;
}
