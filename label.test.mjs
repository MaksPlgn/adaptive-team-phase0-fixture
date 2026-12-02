import assert from 'node:assert/strict';
import test from 'node:test';
import supportedLabel from 'phase0-lifecycle-probe';
import { label } from './label.mjs';

test('the fixture uses a supported label', () => {
  assert.match(label, supportedLabel);
});
