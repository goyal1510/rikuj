import {pageRegistry} from "../../../../../config/navigation";
import {SupplyReturnNew} from "../../../../../features/pharmacy/return-new";
export const metadata={title:pageRegistry.browserTitle("pharmacy.returnNew")};
export default function Page(){return <SupplyReturnNew/>;}