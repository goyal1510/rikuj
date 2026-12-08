import {pageRegistry} from "../../../../../../../../../config/navigation";
import {StayClinicalSourcePage} from "../../../../../../../../../features/hospital/clinical-source-page";
export const metadata={title:pageRegistry.browserTitle("hospital.observationVersion")};
export default async function Page({params}:{params:Promise<{stay:string;observation:string;version:string}>}){const input=await params;return <StayClinicalSourcePage stay={input.stay} kind="observation" recordId={input.observation} version={input.version}/>;}
