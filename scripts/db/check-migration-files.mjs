import { checkMigrationFiles } from './migration-files.mjs';
const { migrations } = await checkMigrationFiles();
console.log(`Migration files passed: ${migrations.length} active Drizzle entries; legacy provenance frozen; no competing application queue.`);
