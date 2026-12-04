import { HospitalIntakePage } from "../../../../../features/hospital/hospital-intake";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("hospital.new") };
export default function Page() {
  return <HospitalIntakePage />;
}
