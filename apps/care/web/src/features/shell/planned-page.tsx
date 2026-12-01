import Link from "next/link";
import { Layers3, ArrowLeft } from "lucide-react";
import { Button } from "@rikuj/ui/button";
import { pageByKey } from "../../config/navigation";
export function PlannedPage({ pageKey }: { pageKey: string }) {
  const page = pageByKey(pageKey);
  return (
    <div>
      <div className="planned-page-heading">
        <h1>{page.title}</h1>
      </div>
      <section className="flex min-h-[65vh] items-center justify-center p-6">
        <div className="max-w-md text-center">
          <Layers3 className="mx-auto mb-5 size-10 text-primary" />
          <h2 className="text-2xl font-semibold">Coming soon</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {page.title} is part of the operating plan. Its protected workflow
            is not connected yet.
          </p>
          <Button asChild variant="outline" className="mt-6">
            <Link href={pageByKey("start.day").path}>
              <ArrowLeft />
              Back to My day
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
