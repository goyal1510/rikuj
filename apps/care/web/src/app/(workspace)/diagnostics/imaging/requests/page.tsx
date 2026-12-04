import { pageRegistry } from "../../../../../config/navigation";
import { ImagingRequestList } from "../../../../../features/imaging/request-list";
export const metadata = {
  title: pageRegistry.browserTitle("imaging.requests"),
};
export default function Page() {
  return <ImagingRequestList />;
}
