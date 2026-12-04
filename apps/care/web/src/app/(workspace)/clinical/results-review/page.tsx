import { pageRegistry } from "../../../../config/navigation";
import { ResultsQueue } from "../../../../features/diagnostics/results-queue";
export const metadata = {
  title: pageRegistry.browserTitle("clinical.results"),
};
export default async function Page() {
  return <ResultsQueue />;
}
