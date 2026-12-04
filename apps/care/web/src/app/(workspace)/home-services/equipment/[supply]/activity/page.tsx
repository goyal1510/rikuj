import {HomeEquipmentDetail} from "../../../../../../features/home-services/equipment-pages";
import {pageRegistry} from "../../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("home.equipmentActivity")};
export default async function Page({params}:{params:Promise<{supply:string}>}){const {supply}=await params;return <HomeEquipmentDetail key={supply} publicId={supply} section="activity" />;}
