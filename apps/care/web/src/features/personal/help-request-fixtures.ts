import type { HelpRequestView } from "@rikuj/care-contracts/help-request-view";
import { facilities, profiles } from "../../config/workspace";
/** Fictional own-request examples; there is no assigned support operator or delivered response. */
export function initialHelpRequests() {
  const rows: HelpRequestView[] = [];
  let next = 900001;
  for (const profile of profiles)
    for (const facilityId of profile.facilities) {
      const facility = facilities.find((row) => row.id === facilityId);
      if (!facility) continue;
      const at = "2026-12-02T04:00:00.000Z",
        bodyText =
          "Where can I find guidance on the pages available in this workspace?";
      rows.push({
        publicId: `${facility.organization === "savera" ? "SVR" : "RVB"}-HLP-${String(next++).padStart(8, "0")}`,
        organizationId: facility.organization,
        facilityId,
        actorId: profile.id,
        subject: `Finding Pages At ${facility.name}`,
        kind: "question",
        bodyText,
        pageKey: "personal.help",
        state: "open",
        revision: 1,
        createdAt: at,
        updatedAt: at,
        events: [
          { kind: "created", bodyText, recordedAt: at, recordedBy: profile.id },
        ],
      });
    }
  return { rows, next };
}
