import {permanentRedirect} from "next/navigation";
import {pageRegistry} from "../../../../../../config/navigation";
export default async function Page({params}:{params:Promise<{trip:string}>}){const {trip}=await params;permanentRedirect(pageRegistry.build("records.transportTrip",{trip}));}
