/** Validate the explicit disposable Supabase target; never accept a hosted fallback. */
export function validateLocalDatabaseUrl(value: string, database: 'postgres' | 'rikuj_replay_verification' = 'postgres'): string {
  let url: URL;
  try { url = new URL(value); } catch { throw new Error('Invalid local database connection configuration'); }
  const allowedHosts = new Set(['127.0.0.1', 'localhost', '[::1]']);
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || !allowedHosts.has(url.hostname)
    || url.port !== '54322' || !['postgres', 'rikuj_replay_verification'].includes(database) || url.pathname !== '/' + database || url.username !== 'postgres'
    || !url.password || url.search || url.hash) {
    throw new Error('Refusing a non-canonical local database target');
  }
  return url.toString();
}
