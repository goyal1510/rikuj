import {HomeRequestDetail} from "../../../../../../features/home-services/request-pages";
import {pageRegistry} from "../../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("home.requestActivity")};
export default async function Page({params}:{params:Promise<{request:string}>}){const {request}=await params;return <HomeRequestDetail key={request} publicId={request} section="activity" />;}
