import { expect, it } from 'vitest';
import { validateLocalDatabaseUrl } from '../../packages/integrations/database/src/local-target';
it('accepts only the canonical disposable local connection', () => {
  expect(validateLocalDatabaseUrl('postgresql://postgres:fictional@127.0.0.1:54322/postgres')).toContain('127.0.0.1:54322');
});
it('rejects remote hosts, ambiguous ports, query overrides and wrong databases without echoing secrets', () => {
  for (const value of [
    'postgresql://postgres:fictional@db.example.invalid:5432/postgres',
    'postgresql://postgres:fictional@127.0.0.1/postgres',
    'postgresql://postgres:fictional@127.0.0.1:54322/other',
    'postgresql://postgres:fictional@127.0.0.1:54322/postgres?host=example.invalid',
    'postgresql://postgres:fictional@127.0.0.1:54322/postgres#override',
    'not-a-connection',
  ]) {
    expect(() => validateLocalDatabaseUrl(value)).toThrow();
    try { validateLocalDatabaseUrl(value); } catch (e) { expect(String(e)).not.toContain('fictional'); }
  }
});
