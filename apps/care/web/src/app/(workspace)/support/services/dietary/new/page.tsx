import { DietaryForm } from "../../../../../../features/support/dietary-pages";
import { pageRegistry } from "../../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("support.dietaryNew")};
export default function Page(){return <DietaryForm/>;}
