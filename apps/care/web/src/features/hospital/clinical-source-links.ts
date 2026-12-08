import { pageRegistry } from "../../config/navigation";
export type StayClinicalSourceKind = "observation" | "assessment";
export function stayClinicalSourceHref(
  kind: StayClinicalSourceKind,
  stay: string,
  id: string,
  version: number,
) {
  return kind === "observation"
    ? pageRegistry.build("hospital.observationVersion", {
        stay,
        observation: id,
        version: String(version),
      })
    : pageRegistry.build("hospital.assessmentVersion", {
        stay,
        assessment: id,
        version: String(version),
      });
}
