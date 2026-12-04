import {DispensingWork} from "../../../../features/pharmacy/dispensing-work";
import {pageRegistry} from "../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("pharmacy.work")};
export default function Page(){return <DispensingWork/>;}
