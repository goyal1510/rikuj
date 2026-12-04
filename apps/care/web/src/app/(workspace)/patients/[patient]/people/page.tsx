import { pageRegistry } from "../../../../../config/navigation";
import { PatientPeople } from "../../../../../features/patients/patient-people";
export const metadata={title:pageRegistry.browserTitle("patient.people")};
export default async function Page({params}:{params:Promise<{patient:string}>}){const {patient}=await params;return <PatientPeople publicId={patient}/>;}
