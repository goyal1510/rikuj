"use client";
import { useRouter } from "next/navigation";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { pageRegistry } from "../../config/navigation";
import { useScopedPatient } from "../patients/patient-page";
import { useLocalActionContext } from "../local/use-action-context";
import { schedulingRepository } from "./local-repository";
import { WalkInFields } from "./walk-in-fields";
export function PatientWalkIn({ patientId }: { patientId: string }) {
  const patient = useScopedPatient(patientId),
    context = useLocalActionContext(),
    router = useRouter();
  if (!patient)
    return <UnavailablePage title="Patient Not Found In This Workspace" />;
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get("patient.walkIn").title} />
      <WalkInFields
        key={patientId}
        patientId={patientId}
        onCancel={() =>
          router.push(
            pageRegistry.build("patient.appointments", { patient: patientId }),
          )
        }
        onSave={(input, key) => {
          const saved = schedulingRepository.arriveForPatient(
            patientId,
            input,
            context,
            key,
          );
          router.replace(
            pageRegistry.build("schedule.arrivalDetail", {
              attendance: saved.publicId,
            }),
          );
        }}
      />
    </PageLayout>
  );
}
