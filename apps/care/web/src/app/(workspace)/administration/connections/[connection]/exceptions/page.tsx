import { ConnectionDetail } from "../../../../../../features/configuration/connection-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata = {
  title: pageRegistry.browserTitle("admin.connectionExceptions"),
};
export default async function Page({
  params,
}: {
  params: Promise<{ connection: string }>;
}) {
  const values = await params;
  return (
    <ConnectionDetail
      key={values.connection}
      publicId={values.connection}
      section="exceptions"
    />
  );
}
