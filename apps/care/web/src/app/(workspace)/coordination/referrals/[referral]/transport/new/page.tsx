import { TransportFromReferral } from "../../../../../../../features/coordination/transport-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("records.transportFromReferral")};
export default async function Page({params}:{params:Promise<{referral:string}>}){const {referral}=await params;return <TransportFromReferral key={referral} referralId={referral}/>;}
