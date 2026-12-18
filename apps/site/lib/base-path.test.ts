// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { expect, test } from 'vitest';
import { toBasePath } from './base-path';

test('the base path is empty for the root and has one leading slash otherwise', () => {
  expect(toBasePath(undefined)).toBe('');
  expect(toBasePath('')).toBe('');
  expect(toBasePath('/')).toBe('');
  expect(toBasePath('/demo-repo')).toBe('/demo-repo');
  expect(toBasePath('demo-repo/')).toBe('/demo-repo');
});
