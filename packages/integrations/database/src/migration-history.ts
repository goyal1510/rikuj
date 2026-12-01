type Applied = { hash: string; created_at: string };
type Planned = { hash: string; folderMillis: number };
/** Require an exact immutable prefix; a latest timestamp alone cannot prove history. */
export function assertMigrationPrefix(rows: Applied[], migrations: Planned[]): void {
  if (rows.length > migrations.length) throw new Error('Database history is ahead of this checkout');
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]; const migration = migrations[i];
    if (!row || !migration || !Number.isSafeInteger(migration.folderMillis) || row.hash !== migration.hash || BigInt(row.created_at) !== BigInt(migration.folderMillis)) throw new Error('Applied migration changed or reordered');
  }
}
