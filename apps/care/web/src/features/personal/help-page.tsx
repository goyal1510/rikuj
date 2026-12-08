"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { Input } from "@rikuj/ui/input";
import { Button } from "@rikuj/ui/button";
import { UiIcon } from "@rikuj/ui/icon";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@rikuj/ui/collapsible";
import { EmptyState } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { pageRegistry } from "../../config/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@rikuj/ui/tabs";
import { HelpRequestEditor } from "./help-request-editor";
import { HelpRequests } from "./help-requests";
import { helpGuides } from "../../config/help-content";
export function HelpPage() {
  const w = useWorkspace();
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("guides");
  const query = search.trim().toLocaleLowerCase();
  const guides = helpGuides.filter(
    (guide) =>
      pageRegistry.isVisible(guide.pageKey, w.displayContext) &&
      (!query ||
        `${guide.title} ${guide.summary} ${guide.steps.join(" ")}`
          .toLocaleLowerCase()
          .includes(query)),
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("personal.help").title}
        actions={<HelpRequestEditor onSaved={() => setTab("requests")} />}
      />
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="guides">Guides</TabsTrigger>
          <TabsTrigger value="requests">My Requests</TabsTrigger>
        </TabsList>
        <TabsContent value="guides" className="mt-5">
          <Input
            aria-label="Search Help"
            placeholder="Search Help..."
            className="max-w-md bg-card"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div className="grid gap-3">
            {guides.length ? (
              guides.map((guide) => (
                <Collapsible
                  key={guide.id}
                  className="group rounded-lg border bg-card"
                >
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className="h-auto w-full justify-between gap-4 whitespace-normal p-4 text-left"
                    >
                      <span className="font-semibold">{guide.title}</span>
                      <UiIcon
                        icon={ChevronDown}
                        className="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-180"
                      />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="grid gap-4 px-4 pb-4">
                    <p className="text-sm text-muted-foreground">
                      {guide.summary}
                    </p>
                    <ol className="grid list-decimal gap-2 pl-5 text-sm">
                      {guide.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <Button variant="outline" className="w-fit" asChild>
                      <WorkspaceLink href={pageRegistry.build(guide.pageKey)}>
                        Open {pageRegistry.get(guide.pageKey).title}
                      </WorkspaceLink>
                    </Button>
                  </CollapsibleContent>
                </Collapsible>
              ))
            ) : (
              <EmptyState title="No Matching Help Topics" />
            )}
          </div>
        </TabsContent>
        <TabsContent value="requests" className="mt-5">
          <HelpRequests />
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
