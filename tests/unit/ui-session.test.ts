import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  setWorkspaceProfile,
  setWorkspaceSelection,
} from "../../apps/care/web/src/features/auth/ui-session";
function memoryStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  };
}
beforeEach(() => {
  vi.stubGlobal("sessionStorage", memoryStorage());
  vi.stubGlobal("window", { dispatchEvent: vi.fn() });
});
afterEach(() => vi.unstubAllGlobals());
it("starts each profile in its assigned primary clinic", () => {
  setWorkspaceProfile("doctor");
  expect(sessionStorage.getItem("rikuj.ui.scope")).toBe("savera/jaipur-clinic");
  setWorkspaceProfile("administrator");
  expect(sessionStorage.getItem("rikuj.ui.scope")).toBe(
    "savera/jaipur-hospital",
  );
});
it("temporary switches do not change the next login", () => {
  setWorkspaceProfile("doctor");
  setWorkspaceSelection("sunrise", "sunrise-clinic");
  expect(sessionStorage.getItem("rikuj.ui.scope")).toBe(
    "sunrise/sunrise-clinic",
  );
  setWorkspaceProfile(null);
  setWorkspaceProfile("doctor");
  expect(sessionStorage.getItem("rikuj.ui.scope")).toBe("savera/jaipur-clinic");
});
it("sign-out clears active profile and context", () => {
  setWorkspaceProfile("doctor");
  setWorkspaceProfile(null);
  expect(sessionStorage.getItem("rikuj.ui.scope")).toBeNull();
  expect(sessionStorage.getItem("rikuj.ui.profile")).toBeNull();
});
it("rejects invalid profile and organisation/site pairs", () => {
  expect(() => setWorkspaceProfile("unknown")).toThrow();
  setWorkspaceProfile("doctor");
  expect(() => setWorkspaceSelection("sunrise", "jaipur-hospital")).toThrow();
  expect(sessionStorage.getItem("rikuj.ui.scope")).toBe("savera/jaipur-clinic");
});
