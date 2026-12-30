import { expect, test } from 'vitest';
import { copyrightYears } from '../../src/copyright';

test('shows one year during the first year', () => {
  expect(copyrightYears(2026, 2026)).toBe('2026');
});

test('shows a range in later years', () => {
  expect(copyrightYears(2026, 2028)).toBe('2026–2028');
});

test('never shows a range that runs backwards', () => {
  expect(copyrightYears(2026, 2025)).toBe('2026');
});
