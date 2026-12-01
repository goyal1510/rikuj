import { getTableColumns } from 'drizzle-orm';
import { foreignKey, type AnyPgColumn, type AnyPgTable } from 'drizzle-orm/pg-core';

// Installed schema-generation registry, not a user-controlled record dereferencer.
const tables = new Map<string, AnyPgTable>();
export function registerTable(name: string, table: AnyPgTable): void {
  const previous = tables.get(name);
  if (previous && previous !== table) throw new Error('Duplicate installed schema table');
  tables.set(name, table);
}
type Definition = { name: string; columns: string[]; target: string; targetColumns: string[] };
/** Resolve concrete maintained FKs after all generation entrypoint tables load. */
export function foreignKeys(local: Record<string, AnyPgColumn>, definitions: Definition[]) {
  return definitions.map(def => {
    const target = tables.get(def.target);
    if (!target) throw new Error('Load the complete generation entrypoint before FK introspection');
    const targetColumns = getTableColumns(target) as Record<string, AnyPgColumn>;
    const lookup = (source: Record<string, AnyPgColumn>, keys: string[]) => {
      const result = keys.map(key => { const value = source[key]; if (!value) throw new Error('Missing installed FK column'); return value; });
      if (!result.length) throw new Error('Empty FK definition');
      return result as [AnyPgColumn, ...AnyPgColumn[]];
    };
    return foreignKey({ name: def.name, columns: lookup(local, def.columns), foreignColumns: lookup(targetColumns, def.targetColumns) }).onDelete('no action').onUpdate('no action');
  });
}
