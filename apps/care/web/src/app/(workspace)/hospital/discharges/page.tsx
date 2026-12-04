import { HospitalQueue } from "../../../../features/hospital/hospital-queue";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("hospital.discharges"),
};
export default function Page() {
  return <HospitalQueue pageKey="hospital.discharges" />;
}
