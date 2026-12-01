import { defineConfig } from 'drizzle-kit';

// Generation is offline. Only the guarded migration command may apply changes.
export default defineConfig({
  dialect: 'postgresql',
  schema: './packages/integrations/database/src/schema/all.ts',
  out: './drizzle',
  schemaFilter: ['analytics','applications','automation','blood','catalogue','clinical','commercial','communication','community','coordination','diagnostics','finance','funding','hospital','iam','identity','integration','organisation','patient','pharmacy','platform','records','reference','scheduling','supply','support','workflow','workforce'],
});
