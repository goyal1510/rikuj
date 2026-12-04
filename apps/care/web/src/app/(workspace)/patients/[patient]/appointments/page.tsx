import { pageRegistry } from "../../../../../config/navigation";
import { PatientAppointments } from "../../../../../features/patients/patient-appointments";
export const metadata={title:pageRegistry.browserTitle("patient.appointments")};
export default async function Page({params}:{params:Promise<{patient:string}>}){const {patient}=await params;return <PatientAppointments publicId={patient}/>;}
