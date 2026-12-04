import { expect, it } from "vitest";
import { sourceWorkOutcomeLabel } from "../../packages/contracts/care/src/source-work-view";
import { imagingStudySchema } from "../../packages/contracts/care/src/imaging-view";
import { labWorkInputSchema } from "../../packages/contracts/care/src/laboratory-view";
it.each([
  [
    "imaging",
    imagingStudySchema,
    {
      requestId: "request",
      examination: "Source examination",
      sourcePerformer: "Source Team",
      sourceTimingText: "Earlier",
      sourceOutcome: "Supplied partial account",
      sourceContext: "Source record",
    },
  ],
  [
    "laboratory",
    labWorkInputSchema,
    {
      requestId: "request",
      itemId: "item",
      specimenIds: ["specimen"],
      sourcePerformer: "Source Team",
      sourceTimingText: "Earlier",
      suitabilityBasis: "Source suitability account",
      resultText: "Supplied partial account",
    },
  ],
] as const)(
  "requires an explicit %s source-work outcome without inferring completed",
  (_, schema, fields) => {
    const result = schema.safeParse({ ...fields, completion: "" });
    expect(result.success).toBe(false);
    if (!result.success)
      expect(result.error.issues).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            path: ["completion"],
            message: "Select The Source Work Outcome",
          }),
        ]),
      );
    expect(schema.safeParse(fields).success).toBe(false);
    expect(schema.safeParse({ ...fields, completion: "partial" }).success).toBe(
      true,
    );
  },
);

it("does not label missing or unknown source outcomes as completed or not performed", () => {
  expect(sourceWorkOutcomeLabel(undefined)).toBe("Outcome Not Recorded");
  expect(sourceWorkOutcomeLabel("unknown-source-value")).toBe(
    "Outcome Not Recorded",
  );
});
