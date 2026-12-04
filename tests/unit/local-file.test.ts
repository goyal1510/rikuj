import { expect, it } from "vitest";
import { validateLocalFile } from "../../apps/care/web/src/features/documents/local-file-store";
it("rejects empty, oversized and unsupported local attachments before recording metadata", () => {
  expect(() =>
    validateLocalFile({ name: "x.pdf", type: "application/pdf", size: 0 }),
  ).toThrow(/Empty/);
  expect(() =>
    validateLocalFile({
      name: "x.pdf",
      type: "application/pdf",
      size: 6 * 1024 * 1024,
    }),
  ).toThrow(/5 MB/);
  expect(() =>
    validateLocalFile({
      name: "x.exe",
      type: "application/octet-stream",
      size: 100,
    }),
  ).toThrow(/PDF/);
  expect(() =>
    validateLocalFile({ name: "evidence.txt", type: "text/plain", size: 150 }),
  ).not.toThrow();
});
