"use client";
import { Button } from "@rikuj/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@rikuj/ui/card";
/** Framework error boundary exposes recovery without rendering internal errors. */
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Unable to load this page</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={reset}>Try again</Button>
        </CardContent>
      </Card>
    </main>
  );
}
