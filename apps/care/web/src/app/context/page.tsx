import { ContextSelection } from "@/features/auth/context-selection";
import { entryPages } from "@/config/navigation";
export const metadata = { title: entryPages.context.title + " | Rikuj" };
export default function ContextPage() {
  return <ContextSelection />;
}
