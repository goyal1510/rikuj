import { pageRegistry } from "../../../../config/navigation";
import { RegistrationReviewPage } from "../../../../features/patients/registration-review-page";
export const metadata = {
  title: pageRegistry.browserTitle("patient.uncertainty"),
};
export default function Page() {
  return <RegistrationReviewPage />;
}
