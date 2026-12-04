import {pageRegistry} from "../../../../config/navigation";
import {PatientDetail} from "../../../../features/patients/patient-detail";
export const metadata={title:pageRegistry.browserTitle("patient.detail")};
export default async function Page({params}:{params:Promise<{patient:string}>}){const {patient}=await params;return <PatientDetail key={patient} publicId={patient}/>;}
