import {pageRegistry} from "../../../../config/navigation";
import {SupplyReturnList} from "../../../../features/pharmacy/return-list";
export const metadata={title:pageRegistry.browserTitle("pharmacy.returns")};
export default function Page(){return <SupplyReturnList/>;}