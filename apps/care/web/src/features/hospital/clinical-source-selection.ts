import type { HospitalCaseView } from "@rikuj/care-contracts/hospital-view";
import { selectRecordVersion } from "@rikuj/values/version-history";
import type { StayClinicalSourceKind } from "./clinical-source-links";
export function selectStayClinicalSource(
  record: HospitalCaseView,
  kind: StayClinicalSourceKind,
  id: string,
  version: string | undefined,
) {
  if (kind === "observation") {
    const selected = selectRecordVersion(
      record.observations ?? [],
      id,
      version,
    );
    return selected ? { kind, ...selected } : undefined;
  }
  if (kind === "assessment") {
    const selected = selectRecordVersion(record.assessments ?? [], id, version);
    return selected ? { kind, ...selected } : undefined;
  }
  return undefined;
}
