/** Pure local version-history values; persistence, authority and retry semantics belong to the caller. */
export function appendVersion<T extends { version: number }>(
  history: readonly T[],
  expected: number,
  next: Omit<T, "version">,
): T[] {
  const current = history.at(-1)?.version ?? 0;
  if (!Number.isSafeInteger(expected) || expected < 0 || current !== expected)
    throw new Error("Record Changed; Reload The Current Version");
  if (expected === Number.MAX_SAFE_INTEGER)
    throw new RangeError("Version Exceeds Supported Range");
  return [...history, { ...next, version: expected + 1 } as T];
}
export function recordLatestVersionFact<
  T extends { version: number },
  Key extends Exclude<keyof T, "version">,
>(
  history: readonly T[],
  expected: number,
  field: Key,
  fact: Exclude<T[Key], undefined>,
): T[] {
  const current = history.at(-1);
  if (!current || current.version !== expected)
    throw new Error("Record Changed; Review The Exact Latest Version");
  if (current[field] !== undefined)
    throw new Error("This Version Fact Is Already Recorded");
  if (fact === undefined) throw new Error("Record The Version Fact");
  return history.map((row) =>
    row.version === expected ? { ...row, [field]: fact } : row,
  );
}

/** Accept only a canonical positive safe version; malformed input must never fall back to latest. */
export function recordVersionFromParameter(value: string): number | undefined {
  if (!/^[1-9][0-9]*$/.test(value)) return undefined;
  const version = Number(value);
  return Number.isSafeInteger(version) && String(version) === value
    ? version
    : undefined;
}
