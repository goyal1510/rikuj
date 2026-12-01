import { z } from 'zod';

/** Public references remain opaque to clients; syntax never confers access. */
export const publicReferenceSchema = z.string().min(1).max(160).brand<'PublicReference'>();
export type PublicReference = z.infer<typeof publicReferenceSchema>;
