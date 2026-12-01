/** Shared source must follow its owner, including external SDK boundaries. */
export function dependencyError(from, to) {
  if (from.startsWith('packages/') && to.startsWith('apps/')) return 'package imports app';
  if (from.startsWith('apps/') && to.startsWith('apps/') && from !== to) return 'app imports another app';
  if (from.startsWith('packages/domains/') && /^packages\/(web|integrations)\//.test(to)) return 'domain imports concrete adapter/UI';
  if (from.startsWith('packages/contracts/') && /^packages\/(integrations|domains|web)\//.test(to)) return 'public contract imports adapter/domain/UI';
  if (from === 'packages/platform/values' && !to.startsWith('packages/tooling/')) return 'pure values depend on another runtime package';
  if (from.startsWith('packages/web/') && /^packages\/(domains|integrations)\//.test(to)) return 'shared UI imports domain/adapter';
  return null;
}

export function externalError(owner, specifier) {
  const sdk = /^(?:next(?:\/|$)|react(?:-dom)?(?:\/|$)|drizzle-orm(?:\/|$)|postgres$|@supabase\/|@aws-sdk\/|server-only$)/;
  if (/^packages\/(?:contracts|domains|platform)\//.test(owner) && sdk.test(specifier)) return 'framework/provider dependency in public or domain package';
  return null;
}
