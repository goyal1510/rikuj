import { HospitalBedBoard } from "../../../../features/hospital/bed-board";
import { pageRegistry } from "../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("hospital.readiness"),
};
export default function Page() {
  return <HospitalBedBoard readinessOnly />;
}
