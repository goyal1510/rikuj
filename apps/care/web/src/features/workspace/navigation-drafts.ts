/** Ephemeral mounted-form registrations only. Stored record/draft policy remains with each owner. */
export function createNavigationDrafts() {
  const drafts = new Map<string, (() => void) | undefined>();
  return {
    register(id: string, dirty: boolean, onDiscard?: () => void) {
      if (dirty) drafts.set(id, onDiscard);
      else drafts.delete(id);
    },
    hasChanges: () => drafts.size > 0,
    canLeave(confirmDiscard: () => boolean) {
      if (!drafts.size) return true;
      if (!confirmDiscard()) return false;
      for (const discard of [...drafts.values()]) discard?.();
      drafts.clear();
      return true;
    },
  };
}
