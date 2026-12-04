import {permanentRedirect} from "next/navigation";
import {pageRegistry} from "../../../../../../config/navigation";
export default async function Page({params}:{params:Promise<{stay:string}>}){const {stay}=await params;permanentRedirect(pageRegistry.build("hospital.detail",{stay}));}
