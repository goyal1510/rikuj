import { expect, it } from "vitest";
import { sourceEvidenceEntryLabel } from "../../packages/contracts/care/src/source-evidence-view";
it("distinguishes same-minute source accounts by recorded order without exposing their internal references", () => {
  const entries = [
    { publicId: "opaque-a", recordedAt: "2026-12-04T00:00:00.000Z" },
    { publicId: "opaque-b", recordedAt: "2026-12-04T00:00:00.000Z" },
  ];
  const before = structuredClone(entries);
  const labels = entries.map((e) =>
    sourceEvidenceEntryLabel(
      entries,
      e.publicId,
      () => "Receipt A",
      "Asia/Kolkata",
    ),
  );
  expect(labels[0]).toContain("Recorded Entry 1");
  expect(labels[1]).toContain("Recorded Entry 2");
  expect(labels[0]).not.toBe(labels[1]);
  expect(labels.join(" ")).not.toContain("opaque-");
  expect(
    sourceEvidenceEntryLabel(
      entries,
      "missing",
      () => "Receipt A",
      "Asia/Kolkata",
    ),
  ).toBeUndefined();
  expect(entries).toEqual(before);
});
