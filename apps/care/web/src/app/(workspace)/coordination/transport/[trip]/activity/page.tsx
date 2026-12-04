import {TransportDetail} from "../../../../../../features/coordination/transport-pages";
import {pageRegistry} from "../../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("records.transportActivity")};
export default async function Page({params}:{params:Promise<{trip:string}>}) {const {trip}=await params;return <TransportDetail key={trip} publicId={trip} section="activity" />;}
