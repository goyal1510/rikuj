import { HospitalBedBoard } from "../../../../features/hospital/bed-board";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = { title: pageRegistry.browserTitle("hospital.wards") };
export default function Page() {
  return <HospitalBedBoard />;
}
