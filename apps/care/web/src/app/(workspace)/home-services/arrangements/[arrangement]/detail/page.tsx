import {permanentRedirect} from "next/navigation";
import {pageRegistry} from "../../../../../../config/navigation";
export default async function Page({params}:{params:Promise<{arrangement:string}>}){const {arrangement}=await params;permanentRedirect(pageRegistry.build("home.arrangement",{arrangement}));}
