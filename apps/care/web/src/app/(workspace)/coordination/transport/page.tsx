import { TransportList } from "../../../../features/coordination/transport-pages";
import { pageRegistry } from "../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("records.transport")};
export default function Page(){return <TransportList/>;}
