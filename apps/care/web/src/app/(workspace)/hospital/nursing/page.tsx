import { HospitalNursingPage } from "../../../../features/hospital/nursing-page";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("hospital.nursing"),
};
export default function Page() {
  return <HospitalNursingPage />;
}
