"use client";
import { AppointmentList } from "../scheduling/appointment-list";
export function PatientAppointments({ publicId }: { publicId: string }) {
  return <AppointmentList patientId={publicId} />;
}
