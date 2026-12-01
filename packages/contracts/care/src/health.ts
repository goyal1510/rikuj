import { z } from 'zod';

/** Liveness only: this result must never imply database or Auth readiness. */
export const healthResponseSchema = z.object({
  service: z.literal('rikuj-care'),
  status: z.literal('ok'),
}).strict();
export type HealthResponse = z.infer<typeof healthResponseSchema>;
export const systemApi = { health: '/api/health' } as const;
