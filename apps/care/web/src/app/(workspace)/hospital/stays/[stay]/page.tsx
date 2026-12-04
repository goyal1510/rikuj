import {HospitalDetail} from "../../../../../features/hospital/hospital-detail";
import {pageRegistry} from "../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("hospital.detail")};
export default async function Page({params}:{params:Promise<{stay:string}>}){const {stay}=await params;return <HospitalDetail key={stay} publicId={stay} />;}
