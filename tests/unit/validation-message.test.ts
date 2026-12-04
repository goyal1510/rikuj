import { expect, it } from "vitest";
import { sourceEvidenceSchema } from "../../packages/contracts/care/src/source-evidence-view";
import { validationMessage } from "../../packages/contracts/care/src/validation-message";
it("shows the first useful field error instead of raw validation internals", () => {
  const parsed = sourceEvidenceSchema.safeParse({
    sourceName: "Supplied Note",
    sourceTimingText: "Source Morning",
    evidence: "",
  });
  expect(parsed.success).toBe(false);
  if (!parsed.success)
    expect(validationMessage(parsed.error, "Unable To Save")).toBe(
      "Record The Supporting Evidence",
    );
  expect(
    validationMessage(new Error("Reload The Current Record"), "Unable To Save"),
  ).toBe("Reload The Current Record");
  expect(validationMessage(null, "Unable To Save")).toBe("Unable To Save");
});
