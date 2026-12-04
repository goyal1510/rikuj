import { DietaryDetail } from "../../../../../../../features/support/dietary-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("support.dietaryInstructions"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return (
    <DietaryDetail key={request} publicId={request} section="instructions" />
  );
}
