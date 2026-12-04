import {pageRegistry} from "../../../../../config/navigation";
import {LabCollectionList} from "../../../../../features/laboratory/collection-list";
export const metadata={title:pageRegistry.browserTitle("lab.processing")};
export default function Page(){return <LabCollectionList mode="processing"/>;}