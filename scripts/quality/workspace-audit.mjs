import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import ts from 'typescript';
import { dependencyError, externalError } from './workspace-policy.mjs';

const ignored = new Set(['node_modules', '.git', '.next', '.next-build', '.turbo', 'dist']);
const code = /\.[cm]?[jt]sx?$/;
const dependencies = m => ({ ...m.dependencies, ...m.devDependencies, ...m.peerDependencies, ...m.optionalDependencies });

async function files(dir) {
  const result = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    if (ignored.has(item.name)) continue;
    const full = path.join(dir, item.name);
    if (item.isDirectory()) result.push(...await files(full));
    else result.push(full);
  }
  return result;
}

/** AST-based import extraction includes re-exports, side-effect and literal dynamic imports. */
export function importsOf(source, filename) {
  const ast = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true);
  const imports = [];
  let opaqueImports = false;
  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) imports.push(node.moduleSpecifier.text);
    if (ts.isCallExpression(node) && (node.expression.kind === ts.SyntaxKind.ImportKeyword || (ts.isIdentifier(node.expression) && node.expression.text === 'require'))) {
      const value = node.arguments[0];
      if (value && ts.isStringLiteralLike(value)) imports.push(value.text);
      else opaqueImports = true;
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  const client = ast.statements.some(s => ts.isExpressionStatement(s) && ts.isStringLiteral(s.expression) && s.expression.text === 'use client');
  return { imports, client, opaqueImports };
}

async function resolveFile(base) {
  for (const p of [base, ...['.ts', '.tsx', '.mjs', '.js', '/index.ts', '/index.tsx'].map(x => base + x)]) {
    try { if ((await stat(p)).isFile()) return p; } catch (e) { if (e.code !== 'ENOENT' && e.code !== 'ENOTDIR') throw e; }
  }
  return null;
}

/** Audit real workspace edges; does not replace runtime access control or bundling. */
export async function auditWorkspace(root) {
  const errors = [];
  const leaves = [];
  for (const base of ['apps', 'packages']) {
    let groups;
    try { groups = await readdir(path.join(root, base)); } catch (e) { if (e.code === 'ENOENT') continue; throw e; }
    for (const group of groups) {
      for (const leaf of await readdir(path.join(root, base, group))) {
        const relative = `${base}/${group}/${leaf}`;
        if (!(await stat(path.join(root, relative))).isDirectory()) continue;
        try {
          const manifest = JSON.parse(await readFile(path.join(root, relative, 'package.json'), 'utf8'));
          leaves.push({ relative, manifest });
        } catch (e) { if (e.code === 'ENOENT') errors.push(`Workspace leaf lacks manifest: ${relative}`); else throw e; }
      }
    }
  }
  const owners = new Map(leaves.map(x => [x.manifest.name, x]));
  if (owners.size !== leaves.length) errors.push('Duplicate package name');
  const graph = new Map(), modules = new Map(), hashes = new Map();
  for (const owner of leaves) {
    const { relative, manifest } = owner;
    graph.set(relative, []);
    for (const [key, target] of Object.entries(manifest.exports ?? {})) {
      if (typeof target !== 'string' || !target.startsWith('./') || key.includes('*')) {
        errors.push(`${relative}: exports must be explicit local subpaths`);
        continue;
      }
      const location = path.resolve(root, relative, target);
      if (!location.startsWith(path.join(root, relative) + path.sep) || !(await resolveFile(location))) errors.push(`${relative}: invalid export target ${key}`);
    }
    for (const [name, version] of Object.entries(dependencies(manifest))) {
      const target = owners.get(name);
      if (target) {
        if (version !== 'workspace:*') errors.push(`${relative}: internal dependency must use workspace:*`);
        const issue = dependencyError(relative, target.relative);
        if (issue) errors.push(`${relative}: ${issue}`);
        graph.get(relative).push(target.relative);
      }
      const issue = externalError(relative, name);
      if (issue) errors.push(`${relative}: ${issue}`);
    }
    for (const file of (await files(path.join(root, relative))).filter(f => code.test(f))) {
      const source = await readFile(file, 'utf8');
      const parsed = importsOf(source, file);
      const entry = { ...parsed, owner, targets: [], server: parsed.imports.includes('server-only') };
      if (parsed.opaqueImports) errors.push(`${path.relative(root, file)}: non-literal dynamic dependency needs an explicit reviewed adapter`);
      modules.set(file, entry);
      // Only substantive components/runtime source: boilerplate configuration may repeat.
      if (/[/\\]src[/\\]/.test(file) && !file.endsWith('.d.ts') && source.trim().length >= 200) {
        const hash = createHash('sha256').update(source.trim()).digest('hex');
        if (hashes.has(hash)) errors.push(`Duplicated source: ${path.relative(root, hashes.get(hash))} and ${path.relative(root, file)}`);
        else hashes.set(hash, file);
      }
      for (const specifier of parsed.imports) {
        if (relative.startsWith('apps/') && /^@rikuj\/database\/(?:local-|hosted-|migrations$|generation$|schema-inspection$)/.test(specifier)) errors.push(`${relative}: local owner tooling cannot be an app dependency`);
        let resolved = null;
        if (specifier.startsWith('.')) {
          const base = path.resolve(path.dirname(file), specifier);
          if (!base.startsWith(path.join(root, relative) + path.sep)) errors.push(`${path.relative(root, file)}: cross-package relative import`);
          resolved = await resolveFile(base);
        } else if (specifier.startsWith('@/')) {
          if (!relative.startsWith('apps/')) errors.push(`${relative}: app alias used in shared package`);
          resolved = await resolveFile(path.join(root, relative, 'src', specifier.slice(2)));
        } else {
          const name = specifier.startsWith('@') ? specifier.split('/').slice(0, 2).join('/') : specifier.split('/')[0];
          const target = owners.get(name);
          if (target) {
            if (!Object.hasOwn(dependencies(manifest), name)) errors.push(`${relative}: undeclared workspace import ${name}`);
            const key = specifier === name ? '.' : '.' + specifier.slice(name.length);
            const exported = target.manifest.exports?.[key];
            if (typeof exported !== 'string') errors.push(`${relative}: private/unpublished subpath ${specifier}`);
            else resolved = await resolveFile(path.join(root, target.relative, exported));
          } else if (!specifier.startsWith('node:') && !Object.hasOwn(dependencies(manifest), name)) {
            errors.push(`${relative}: undeclared dependency ${name}`);
          }
          const issue = externalError(relative, specifier);
          if (issue) errors.push(`${relative}: ${issue}`);
        }
        if (resolved && code.test(resolved)) entry.targets.push(resolved);
      }
    }
  }
  const visited = new Set();
  function cycle(node, stack = []) {
    if (stack.includes(node)) { errors.push(`Workspace cycle: ${[...stack, node].join(' -> ')}`); return; }
    if (visited.has(node)) return;
    for (const child of graph.get(node) ?? []) cycle(child, [...stack, node]);
    visited.add(node);
  }
  for (const node of graph.keys()) cycle(node);
  function reachesServer(file, seen = new Set()) {
    if (seen.has(file)) return false;
    seen.add(file);
    const item = modules.get(file);
    if (!item) return false;
    if (item.server || item.owner.relative.startsWith('packages/integrations/') || item.imports.some(x => /^(node:|postgres$|drizzle-orm|@supabase\/|@aws-sdk\/)/.test(x))) return true;
    return item.targets.some(x => reachesServer(x, seen));
  }
  for (const [file, entry] of modules) {
    if (entry.client && reachesServer(file)) errors.push(`${path.relative(root, file)}: client transitively imports privileged boundary`);
  }
  return { errors: [...new Set(errors)], workspaces: leaves.length, modules: modules.size };
}
