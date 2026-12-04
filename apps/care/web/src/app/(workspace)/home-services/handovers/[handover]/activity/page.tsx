import {HomeHandoverDetail} from "../../../../../../features/home-services/handover-pages";
import {pageRegistry} from "../../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("home.handoverActivity")};
export default async function Page({params}:{params:Promise<{handover:string}>}){const {handover}=await params;return <HomeHandoverDetail key={handover} publicId={handover} section="activity" />;}
