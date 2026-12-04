import { pageRegistry } from "../../../../../config/navigation";
import { PatientDocuments } from "../../../../../features/patients/patient-documents";
export const metadata={title:pageRegistry.browserTitle("patient.documents")};
export default async function Page({params}:{params:Promise<{patient:string}>}){const {patient}=await params;return <PatientDocuments publicId={patient}/>;}
