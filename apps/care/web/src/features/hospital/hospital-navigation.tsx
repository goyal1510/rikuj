import type { hospitalPages } from "../../config/pages/hospital";
/** Section identity derives from the central menu; it has no second renderer or copied route list. */
export type StaySection =
  (typeof hospitalPages)["hospital.detail"]["recordNavigation"]["sections"][number]["page"];
