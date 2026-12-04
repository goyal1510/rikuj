import {pageRegistry} from "../../../../../config/navigation";
import {ImagingReportList} from "../../../../../features/imaging/report-list";
export const metadata={title:pageRegistry.browserTitle("imaging.reports")};
export default function Page(){return <ImagingReportList/>;}