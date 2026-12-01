import { expect, it } from 'vitest';
import { healthResponseSchema } from '../../packages/contracts/care/src/health';
it('keeps liveness responses minimal and rejects secret-bearing additions', () => {
  expect(healthResponseSchema.parse({ service: 'rikuj-care', status: 'ok' })).toEqual({ service: 'rikuj-care', status: 'ok' });
  expect(healthResponseSchema.safeParse({ service: 'rikuj-care', status: 'ok', databasePassword: 'not-a-real-secret' }).success).toBe(false);
});
