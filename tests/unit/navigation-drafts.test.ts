import { expect, it, vi } from "vitest";
import { createNavigationDrafts } from "../../apps/care/web/src/features/workspace/navigation-drafts";
it("does not prompt or discard when no mounted form has changes", () => {
  const registry = createNavigationDrafts(),
    confirm = vi.fn();
  expect(registry.canLeave(confirm)).toBe(true);
  expect(confirm).not.toHaveBeenCalled();
});
it("keeps registered owner drafts intact when leaving is cancelled", () => {
  const registry = createNavigationDrafts(),
    discard = vi.fn();
  registry.register("patient-edit", true, discard);
  expect(registry.canLeave(() => false)).toBe(false);
  expect(discard).not.toHaveBeenCalled();
  expect(registry.hasChanges()).toBe(true);
});
it("runs each mounted owner's discard cleanup only after explicit confirmation", () => {
  const registry = createNavigationDrafts(),
    patient = vi.fn(),
    other = vi.fn();
  registry.register("patient", true, patient);
  registry.register("other", true, other);
  expect(registry.canLeave(() => true)).toBe(true);
  expect(patient).toHaveBeenCalledOnce();
  expect(other).toHaveBeenCalledOnce();
  expect(registry.hasChanges()).toBe(false);
  registry.canLeave(() => true);
  expect(patient).toHaveBeenCalledOnce();
});
it("does not discard a saved/unmounted form and uses the latest registered owner callback", () => {
  const registry = createNavigationDrafts(),
    old = vi.fn(),
    current = vi.fn(),
    inactive = vi.fn();
  registry.register("patient", true, old);
  registry.register("patient", true, current);
  registry.register("inactive", true, inactive);
  registry.register("inactive", false);
  registry.canLeave(() => true);
  expect(old).not.toHaveBeenCalled();
  expect(current).toHaveBeenCalledOnce();
  expect(inactive).not.toHaveBeenCalled();
});
