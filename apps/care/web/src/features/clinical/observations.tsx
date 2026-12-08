"use client";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { FormSection } from "@rikuj/ui/form-layout";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@rikuj/ui/collapsible";
import { EmptyState } from "@rikuj/ui/page-state";
import { Button } from "@rikuj/ui/button";
import { useWorkspace } from "../workspace/workspace-provider";
import { ObservationVersionDetails } from "./observation-version-details";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
import { ObservationEditor } from "./observation-editor";
export function ConsultationObservations({
  contact,
}: {
  contact: ConsultationView;
}) {
  const w = useWorkspace();
  const canRecord = contact.clinicianId === w.profile.id;
  return (
    <FormSection id="observations" title="Observations">
      {canRecord && (
        <div>
          <ObservationEditor contact={contact} />
        </div>
      )}
      {!contact.observations?.length && (
        <EmptyState title="No Observation Recorded" />
      )}
      {contact.observations?.map((row) => {
        const latest = row.versions.at(-1)!;
        return (
          <section
            key={row.publicId}
            className="grid min-w-0 gap-4 rounded-md border p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="break-words font-medium">
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("clinical.observationVersion", {
                    consultation: contact.publicId,
                    observation: row.publicId,
                    version: String(latest.version),
                  })}
                >
                  {latest.label}
                </WorkspaceLink>
              </h3>
              {canRecord && (
                <ObservationEditor contact={contact} original={row} />
              )}
            </div>
            <ObservationVersionDetails value={latest} />
            {row.versions.length > 1 && (
              <Collapsible>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" size="sm">
                    Previous Versions
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="grid gap-4 pt-4">
                  {row.versions
                    .slice(0, -1)
                    .reverse()
                    .map((version) => (
                      <section
                        key={version.version}
                        className="grid gap-3 border-t pt-3"
                      >
                        <h4 className="font-medium">
                          <WorkspaceLink
                            className="text-primary hover:underline"
                            href={pageRegistry.build(
                              "clinical.observationVersion",
                              {
                                consultation: contact.publicId,
                                observation: row.publicId,
                                version: String(version.version),
                              },
                            )}
                          >
                            Version {version.version} · {version.label}
                          </WorkspaceLink>
                        </h4>
                        <ObservationVersionDetails value={version} />
                      </section>
                    ))}
                </CollapsibleContent>
              </Collapsible>
            )}
          </section>
        );
      })}
    </FormSection>
  );
}
