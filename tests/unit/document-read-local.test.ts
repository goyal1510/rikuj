import { beforeEach, afterEach, expect, it, vi } from "vitest";
vi.mock(
  "../../apps/care/web/src/features/documents/local-file-store",
  async (importOriginal) => ({
    ...(await importOriginal<
      typeof import("../../apps/care/web/src/features/documents/local-file-store")
    >()),
    getLocalFile: vi.fn(),
  }),
);
import {
  getLocalFile,
  hashLocalFile,
} from "../../apps/care/web/src/features/documents/local-file-store";
import {
  documentStore,
  readLocalDocument,
} from "../../apps/care/web/src/features/documents/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const patients = patientStore.read();
const blob = new Blob(["Fictional Source Evidence"], { type: "text/plain" });
beforeEach(async () => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  patientStore.write(structuredClone(patients));
  documentStore.write({
    version: 1,
    next: 2,
    documents: [
      {
        publicId: "SVR-DOC-00000001",
        organizationId: "savera",
        facilityId: "north",
        patientId: "SVR-PAT-00000001",
        name: "evidence.txt",
        type: "text/plain",
        size: blob.size,
        hash: await hashLocalFile(blob),
        purpose: "Supplied Record",
        at: "2026-12-02T04:00:00Z",
        actorId: "administrator",
        blobKey: "savera/north/source",
        commandId: "source",
      },
    ],
  });
  vi.mocked(getLocalFile).mockReset();
  vi.mocked(getLocalFile).mockResolvedValue(blob);
});
afterEach(() => vi.unstubAllGlobals());
it("returns the exact recorded bytes after scoped metadata lookup and integrity check", async () => {
  const result = await readLocalDocument("SVR-DOC-00000001", context);
  expect(await result.blob.text()).toBe("Fictional Source Evidence");
  expect(result.record.patientId).toBe("SVR-PAT-00000001");
});
it("denies cross-site and unassigned identities before retrieving bytes", async () => {
  await expect(
    readLocalDocument("SVR-DOC-00000001", {
      ...context,
      facilityId: "hospital",
    }),
  ).rejects.toThrow(/Not Available/);
  await expect(
    readLocalDocument("SVR-DOC-00000001", { ...context, actorId: "nurse" }),
  ).rejects.toThrow(/Not Available/);
  expect(getLocalFile).not.toHaveBeenCalled();
});
it("preserves source metadata when binary storage is missing or its contents differ", async () => {
  vi.mocked(getLocalFile).mockResolvedValue(undefined);
  await expect(readLocalDocument("SVR-DOC-00000001", context)).rejects.toThrow(
    /Metadata Has Been Preserved/,
  );
  vi.mocked(getLocalFile).mockResolvedValue(new Blob(["Wrong Source"]));
  await expect(readLocalDocument("SVR-DOC-00000001", context)).rejects.toThrow(
    /Do Not Match/,
  );
  expect(documentStore.read().documents).toHaveLength(1);
});
