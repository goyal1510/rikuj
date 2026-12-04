"use client";
import { patientStore, patientRepository } from "../patients/local-repository";
import { clinicalStore } from "./local-repository";
import { useLocalActionContext as useContext } from "../local/use-action-context";
export function useContact(publicId: string) {
  const context = useContext();
  const state = clinicalStore.useValue();
  patientStore.useValue();
  return state.consultations.find(
    (row) =>
      row.publicId === publicId &&
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId &&
      Boolean(patientRepository.get(context, row.patientId)),
  );
}
