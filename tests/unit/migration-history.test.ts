import { expect, it } from 'vitest';
import { assertMigrationPrefix } from '../../packages/integrations/database/src/migration-history';
const planned = [{hash:'first',folderMillis:1000},{hash:'second',folderMillis:2000}];
it('accepts a complete immutable prefix and an empty new target',()=>{
  expect(()=>assertMigrationPrefix([],planned)).not.toThrow();
  expect(()=>assertMigrationPrefix([{hash:'first',created_at:'1000'}],planned)).not.toThrow();
});
it('rejects modified SQL, reordered history and a database ahead of the checkout',()=>{
  expect(()=>assertMigrationPrefix([{hash:'changed',created_at:'1000'}],planned)).toThrow();
  expect(()=>assertMigrationPrefix([{hash:'second',created_at:'2000'}],planned)).toThrow();
  expect(()=>assertMigrationPrefix([{hash:'first',created_at:'1000'}],[])).toThrow();
});
it('rejects altered migration ordering even when the SQL hash still matches',()=>{
  expect(()=>assertMigrationPrefix([{hash:'first',created_at:'1001'}],planned)).toThrow();
});
