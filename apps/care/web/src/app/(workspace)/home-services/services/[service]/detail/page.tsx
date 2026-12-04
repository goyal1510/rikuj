import {permanentRedirect} from "next/navigation";
import {pageRegistry} from "../../../../../../config/navigation";
export default async function Page({params}:{params:Promise<{service:string}>}){const {service}=await params;permanentRedirect(pageRegistry.build("home.service",{service}));}
