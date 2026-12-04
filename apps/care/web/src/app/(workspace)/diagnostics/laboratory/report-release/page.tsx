import {pageRegistry} from "../../../../../config/navigation";
import {LabReportList} from "../../../../../features/laboratory/report-list";
export const metadata={title:pageRegistry.browserTitle("lab.releasework")};
export default function Page(){return <LabReportList/>;}