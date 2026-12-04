import { HomeArrangementNew } from "../../../../../../../features/home-services/arrangement-pages";
import { pageRegistry } from "../../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("home.requestArrangementNew"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ request: string }>;
}) {
  const { request } = await params;
  return <HomeArrangementNew key={request} requestId={request} />;
}
