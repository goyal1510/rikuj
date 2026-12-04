import {permanentRedirect} from "next/navigation";
import {pageRegistry} from "../../../../../../config/navigation";
export default async function Page({params}:{params:Promise<{handover:string}>}){const {handover}=await params;permanentRedirect(pageRegistry.build("home.handover",{handover}));}
