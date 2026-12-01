/** Operator-only direct endpoint, tied to the separately selected project. */
export function validateHostedDatabaseUrl(value: string, projectRef: string): string {
  let url: URL;
  try { url = new URL(value); } catch { throw new Error('Invalid hosted database configuration'); }
  if (!/^[a-z]{20}$/.test(projectRef) || !['postgres:', 'postgresql:'].includes(url.protocol)
    || url.hostname !== `db.${projectRef}.supabase.co` || url.port !== '5432'
    || url.pathname !== '/postgres' || url.username !== 'postgres' || !url.password || url.search || url.hash) {
    throw new Error('Refusing a different or ambiguous hosted target');
  }
  return url.toString();
}
