import Link from "next/link";
import { PageLayout, PageHeader } from "@rikuj/ui/page-layout";
import { Button } from "@rikuj/ui/button";
import { pageRegistry } from "../config/navigation";
export default function NotFound() {
  return (
    <main>
      <PageLayout>
        <PageHeader
          title="Page Not Found"
          actions={
            <Button asChild>
              <Link href={pageRegistry.build("start.day")}>My Day</Link>
            </Button>
          }
        />
      </PageLayout>
    </main>
  );
}
