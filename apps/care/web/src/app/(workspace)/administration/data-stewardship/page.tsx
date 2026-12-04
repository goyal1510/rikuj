import {StewardshipList} from "../../../../features/configuration/stewardship-pages";
import {pageRegistry} from "../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("admin.stewardship")};
export default function Page(){return <StewardshipList/>;}
