import {pageRegistry} from "../../../../../../config/navigation";
import {PlanEditor} from "../../../../../../features/clinical/plan-editor";
export const metadata={title:pageRegistry.browserTitle("clinical.patientPlanNew")};
export default async function Page({params}:{params:Promise<{patient:string}>}){const {patient}=await params;return <PlanEditor patientId={patient}/>;}
