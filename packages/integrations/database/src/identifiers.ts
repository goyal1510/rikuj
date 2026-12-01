import 'server-only';
import { v7, validate, version } from 'uuid';

/** Trusted writers only. No caller clock, random bytes, RNG or sequence options. */
export function newRecordUuid(): string { return v7(); }

export function requireRecordUuid(value: string): string {
  if (!validate(value) || version(value) !== 7) throw new Error('Expected an internal UUIDv7');
  return value;
}
