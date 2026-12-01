import { expect, it } from 'vitest';
import { losslessTypes } from '../../packages/integrations/database/src/lossless-types';
it('preserves microseconds, civil dates, large integers and decimal strings exactly', () => {
  expect(losslessTypes.timestampWithZone.parse('2026-12-01 08:00:00.123456+00')).toBe('2026-12-01 08:00:00.123456+00');
  expect(losslessTypes.civilDate.parse('2026-12-01')).toBe('2026-12-01');
  expect(losslessTypes.exactBigint.parse('9007199254740993')).toBe('9007199254740993');
  expect(losslessTypes.exactNumeric.serialize('123456789012345678.123456')).toBe('123456789012345678.123456');
});
it('refuses implicit Date and number conversions for exact types', () => {
  expect(() => losslessTypes.timestampWithZone.serialize(new Date())).toThrow(TypeError);
  expect(() => losslessTypes.exactNumeric.serialize(0.1)).toThrow(TypeError);
  expect(losslessTypes.exactBigint.serialize(1000)).toBe('1000');
  expect(() => losslessTypes.exactBigint.serialize(9007199254740992)).toThrow(TypeError);
});
