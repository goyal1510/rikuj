import { pageRegistry } from "../../../../../../config/navigation";
import { ImagingRequestNew } from "../../../../../../features/imaging/request-new";
export const metadata = { title: pageRegistry.browserTitle("imaging.new") };
export default function Page() {
  return <ImagingRequestNew />;
}
