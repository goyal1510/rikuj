import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { expect, it } from 'vitest';
// The checker is an executable repository tool, exercised against on-disk fixtures.
import { auditWorkspace } from '../../scripts/quality/workspace-audit.mjs';

async function fixture(contents: Record<string, string>) {
  const root = await mkdtemp(path.join(tmpdir(), 'rikuj-boundary-'));
  for (const [name, body] of Object.entries(contents)) {
    await mkdir(path.dirname(path.join(root, name)), { recursive: true });
    await writeFile(path.join(root, name), body);
  }
  return root;
}
const manifest = (name: string, dependencies = {}, exports = {}) => JSON.stringify({ name, dependencies, exports });

it('ignores generated production output while still auditing authored source', async () => {
  const root = await fixture({
    'apps/care/web/package.json': manifest('@rikuj/care-web'),
    'apps/care/web/.next-build/server/chunk.js': 'const name = "runtime"; import(name);',
    'apps/care/web/src/page.ts': 'const name = "authored"; import(name);',
  });
  try {
    const { errors } = await auditWorkspace(root);
    expect(errors.some((e: string) => e.includes('src/page.ts') && e.includes('non-literal dynamic'))).toBe(true);
    expect(errors.some((e: string) => e.includes('.next-build'))).toBe(false);
  } finally { await rm(root, { recursive: true }); }
});

it('rejects private subpaths and cross-package relative bypasses', async () => {
  const root = await fixture({
    'apps/care/web/package.json': manifest('@rikuj/care-web', { '@rikuj/shared': 'workspace:*' }),
    'apps/care/web/src/page.ts': "export { secret } from '@rikuj/shared/src/private'; import '../../../../packages/platform/shared/src/private';",
    'packages/platform/shared/package.json': manifest('@rikuj/shared', {}, { './public': './src/public.ts' }),
    'packages/platform/shared/src/public.ts': 'export const ready = true;',
    'packages/platform/shared/src/private.ts': 'export const secret = true;',
  });
  try {
    const { errors } = await auditWorkspace(root);
    expect(errors.some((e: string) => e.includes('private/unpublished'))).toBe(true);
    expect(errors.some((e: string) => e.includes('cross-package relative'))).toBe(true);
  } finally { await rm(root, { recursive: true }); }
});

it('follows re-exports into a server-only module from a commented client entry', async () => {
  const root = await fixture({
    'apps/care/web/package.json': manifest('@rikuj/care-web', { '@rikuj/adapter': 'workspace:*' }),
    'apps/care/web/src/page.ts': "/* comment */ 'use client'; import './helper';",
    'apps/care/web/src/helper.ts': "export * from '@rikuj/adapter/server';",
    'packages/integrations/database/package.json': manifest('@rikuj/adapter', { 'server-only': 'catalog:' }, { './server': './src/server.ts' }),
    'packages/integrations/database/src/server.ts': "import 'server-only'; export const secret = true;",
  });
  try { expect((await auditWorkspace(root)).errors.some((e: string) => e.includes('client transitively'))).toBe(true); }
  finally { await rm(root, { recursive: true }); }
});

it('rejects workspace cycles and direct SDK dependencies in contracts', async () => {
  const root = await fixture({
    'packages/contracts/a/package.json': manifest('@rikuj/a', { '@rikuj/b': 'workspace:*', '@supabase/supabase-js': 'catalog:' }),
    'packages/contracts/b/package.json': manifest('@rikuj/b', { '@rikuj/a': 'workspace:*' }),
  });
  try {
    const { errors } = await auditWorkspace(root);
    expect(errors.some((e: string) => e.includes('Workspace cycle'))).toBe(true);
    expect(errors.some((e: string) => e.includes('framework/provider'))).toBe(true);
  } finally { await rm(root, { recursive: true }); }
});

it('allows an app to consume an explicit framework-neutral contract export', async () => {
  const root = await fixture({
    'apps/care/web/package.json': manifest('@rikuj/care-web', { '@rikuj/contracts': 'workspace:*' }),
    'apps/care/web/src/page.ts': "import { ready } from '@rikuj/contracts/health'; export { ready };",
    'packages/contracts/care/package.json': manifest('@rikuj/contracts', {}, { './health': './src/health.ts' }),
    'packages/contracts/care/src/health.ts': 'export const ready = true;',
  });
  try { expect((await auditWorkspace(root)).errors).toEqual([]); }
  finally { await rm(root, { recursive: true }); }
});

it('rejects opaque dependency loading and broken public exports', async () => {
  const root = await fixture({
    'apps/care/web/package.json': manifest('@rikuj/care-web'),
    'apps/care/web/src/page.ts': "const target = 'anything'; import(target);",
    'packages/contracts/care/package.json': manifest('@rikuj/contracts', {}, { './health': './src/missing.ts' }),
  });
  try {
    const { errors } = await auditWorkspace(root);
    expect(errors.some((e: string) => e.includes('non-literal dynamic'))).toBe(true);
    expect(errors.some((e: string) => e.includes('invalid export target'))).toBe(true);
  } finally { await rm(root, { recursive: true }); }
});
