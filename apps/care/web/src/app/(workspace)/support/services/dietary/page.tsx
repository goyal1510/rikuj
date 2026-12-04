import { DietaryList } from "../../../../../features/support/dietary-pages";
import { pageRegistry } from "../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("support.dietary")};
export default function Page(){return <DietaryList/>;}
