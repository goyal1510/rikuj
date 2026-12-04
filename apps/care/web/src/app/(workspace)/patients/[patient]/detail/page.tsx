import {permanentRedirect} from "next/navigation";
import {pageRegistry} from "../../../../../config/navigation";
export default async function Page({params}:{params:Promise<{patient:string}>}){const {patient}=await params;permanentRedirect(pageRegistry.build("patient.detail",{patient}));}
