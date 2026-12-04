"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageLayout, PageHeader } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { useLocalActionContext as useScope } from "../local/use-action-context";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { pageRegistry } from "../../config/navigation";
import { AppointmentFields } from "./appointment-fields";
import { schedulingRepository } from "./local-repository";
export function AppointmentNew() {
  const router = useRouter();
  const scope = useScope();
  const [commandId] = useState(() => crypto.randomUUID());
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("schedule.new").title}
        breadcrumbs={<PageBreadcrumbs pageKey="schedule.new" />}
      />
      <FormSection title="Appointment Details">
        <AppointmentFields
          onCancel={() => router.push(pageRegistry.build("schedule.calendar"))}
          submitLabel="Confirm Appointment"
          onSave={(input) => {
            const saved = schedulingRepository.confirm(input, scope, commandId);
            router.replace(
              pageRegistry.build("schedule.detail", {
                appointment: saved.publicId,
              }),
            );
          }}
        />
      </FormSection>
    </PageLayout>
  );
}
