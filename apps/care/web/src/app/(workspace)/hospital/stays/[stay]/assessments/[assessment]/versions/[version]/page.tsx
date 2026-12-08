import {pageRegistry} from "../../../../../../../../../config/navigation";
import {StayClinicalSourcePage} from "../../../../../../../../../features/hospital/clinical-source-page";
export const metadata={title:pageRegistry.browserTitle("hospital.assessmentVersion")};
export default async function Page({params}:{params:Promise<{stay:string;assessment:string;version:string}>}){const input=await params;return <StayClinicalSourcePage stay={input.stay} kind="assessment" recordId={input.assessment} version={input.version}/>;}
