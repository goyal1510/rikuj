import {pageRegistry} from "../../../../../config/navigation";
import {SupplyNew} from "../../../../../features/pharmacy/supply-new";
export const metadata={title:pageRegistry.browserTitle("pharmacy.new")};
export default function Page(){return <SupplyNew/>;}