import { AccountVisibilityDetail } from "../../../../../../features/setup/access-page";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("administration.accountClinics"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ account: string }>;
}) {
  const { account } = await params;
  return (
    <AccountVisibilityDetail
      key={account}
      accountId={account}
      section="clinics"
    />
  );
}
