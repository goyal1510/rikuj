import { expect, it } from 'vitest';
import { validateHostedDatabaseUrl } from '../../packages/integrations/database/src/hosted-target';
const ref = 'abcdefghijklmnopqrst';
const valid = `postgresql://postgres:fictional@db.${ref}.supabase.co:5432/postgres`;
it('requires the separately selected exact hosted endpoint', () => {
  expect(validateHostedDatabaseUrl(valid, ref)).toBe(valid);
});
it('rejects alternate targets and overrides without echoing credentials', () => {
  for (const value of [valid.replace(ref, 'tsrqponmlkjihgfedcba'), valid.replace(':5432', ':6543'),
    valid.replace('/postgres', '/other'), valid+'?sslmode=disable', valid+'#override',
    valid.replace('postgres:fictional', 'other:fictional'), 'not-a-url']) {
    expect(() => validateHostedDatabaseUrl(value, ref)).toThrow();
    try { validateHostedDatabaseUrl(value, ref); } catch (error) { expect(String(error)).not.toContain('fictional'); }
  }
  expect(() => validateHostedDatabaseUrl(valid, '../other')).toThrow();
});
