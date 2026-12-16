"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useRouter } from "next/navigation";
import type { TariffVersionView } from "@rikuj/care-contracts/tariff-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage } from "@rikuj/ui/page-state";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@rikuj/ui/table";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { formatINRAmount } from "@rikuj/values/decimal";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { WorkspaceLink } from "../workspace/workspace-link";
import { directoryStore } from "../directories/local-repository";
import { inLocalScope } from "../local/action-context";
import { tariffStore } from "./tariff-repository";
import { TariffEditor } from "./tariff-editor";
export function RateDetail({
  publicId,
  section = "overview",
  version,
  edit = false,
}: {
  publicId: string;
  section?: "overview" | "items" | "history";
  version?: number;
  edit?: boolean;
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    router = useRouter(),
    state = tariffStore.useValue(),
    directory = directoryStore.useValue();
  const tariff = state.tariffs.find(
    (row) => row.publicId === publicId && inLocalScope(row, context),
  );
  const current =
    version === undefined
      ? tariff?.versions.at(-1)
      : tariff?.versions.find((v) => v.version === version);
  if (!tariff || !current)
    return (
      <UnavailablePage title="Tariff Version Not Available In This Workspace" />
    );
  const href = pageRegistry.build("admin.rateDetail", { tariff: publicId });
  const recorded = (v: TariffVersionView) =>
    `${formatInstant(v.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === v.recordedBy)?.name ?? "Account Reference Unavailable"}`;
  return (
    <PageLayout width="wide">
      <PageHeader
        title={current.name}
        reference={publicId}
        actions={
          !edit && version === undefined ? (
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("admin.rateEdit", {
                  tariff: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Latest Version
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {edit ? (
        <TariffEditor
          key={current.publicId}
          tariffId={publicId}
          version={current}
          onCancel={() => router.replace(href)}
          onSaved={() => router.replace(href)}
        />
      ) : (
        <>
          {version !== undefined && (
            <div>
              <Button asChild variant="outline">
                <WorkspaceLink href={href}>Current Tariff</WorkspaceLink>
              </Button>
            </div>
          )}
          {(section === "overview" || version !== undefined) && (
            <FormSection title="Tariff Information">
              <RecordFieldList
                fields={[
                  { key: "name", label: "Tariff Name", value: current.name },
                  { key: "version", label: "Version", value: current.version },
                  {
                    key: "state",
                    label: "Version State",
                    value: (
                      <StatusBadge
                        tone={current.state === "draft" ? "warning" : "neutral"}
                      >
                        {current.state === "draft"
                          ? "Draft"
                          : "Supplied Version"}
                      </StatusBadge>
                    ),
                  },
                  {
                    key: "from",
                    label: "Effective From",
                    value: formatCivilDate(current.effectiveFrom),
                  },
                  {
                    key: "until",
                    label: "End Date (Excluded)",
                    value: current.openEnded
                      ? "Open-Ended"
                      : current.effectiveUntil
                        ? formatCivilDate(current.effectiveUntil)
                        : "Not Recorded",
                  },
                  {
                    key: "currency",
                    label: "Currency",
                    value: current.currency,
                  },
                  {
                    key: "source",
                    label: "Source Reference",
                    value: current.sourceReference ?? "Not Recorded",
                  },
                  {
                    key: "recorded",
                    label: "Recorded",
                    value: recorded(current),
                  },
                ]}
              />
            </FormSection>
          )}
          {(section === "items" || version !== undefined) && (
            <FormSection title="Rate Items">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Current Catalogue Item</TableHead>
                      <TableHead>Unit Price</TableHead>
                      <TableHead>Price Unit</TableHead>
                      <TableHead>Source Code</TableHead>
                      <TableHead>Inclusions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {current.items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          {directory.entries.find(
                            (entry) =>
                              entry.publicId === item.targetId &&
                              entry.organizationId === context.organizationId &&
                              entry.facilityIds.includes(context.facilityId),
                          )?.name ?? "Catalogue Item Unavailable"}
                        </TableCell>
                        <TableCell>
                          {item.unitPrice === undefined
                            ? "Not Recorded"
                            : formatINRAmount(item.unitPrice)}
                        </TableCell>
                        <TableCell>
                          {item.priceUnit ?? "Not Recorded"}
                        </TableCell>
                        <TableCell>
                          {item.sourceItemCode ?? "Not Recorded"}
                        </TableCell>
                        <TableCell>
                          {item.inclusions ?? "Not Recorded"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </FormSection>
          )}
          {section === "history" && (
            <FormSection title="Tariff Versions">
              <RecordVersionList
                entries={[...tariff.versions].reverse().map((v) => ({
                  key: v.publicId,
                  link: (
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={pageRegistry.build("admin.rateVersion", {
                        tariff: publicId,
                        version: String(v.version),
                      })}
                    >
                      Version {v.version}
                    </WorkspaceLink>
                  ),
                  description: `${v.name} · ${v.items.length} Rate Items`,
                  recorded: recorded(v),
                  reason:
                    v.state === "draft" ? "Draft Revision" : "Supplied Source",
                }))}
              />
            </FormSection>
          )}
        </>
      )}
    </PageLayout>
  );
}
