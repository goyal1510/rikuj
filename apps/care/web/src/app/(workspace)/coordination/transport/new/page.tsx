import { TransportForm } from "../../../../../features/coordination/transport-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("records.transportNew")};
export default function Page(){return <TransportForm/>;}
