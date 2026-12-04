import { HospitalWardPage } from "../../../../../../features/hospital/bed-board";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("hospital.ward") };
export default function Page() {
  return <HospitalWardPage />;
}
