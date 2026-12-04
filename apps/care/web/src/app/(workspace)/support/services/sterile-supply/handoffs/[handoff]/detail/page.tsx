import { PackHandoffDetail } from "../../../../../../../../features/support/pack-handoff-pages";
import { pageRegistry } from "../../../../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("support.packHandoff")};
export default async function Page({params}:{params:Promise<{handoff:string}>}){const {handoff}=await params;return <PackHandoffDetail key={handoff} publicId={handoff}/>;}
