import assert from 'node:assert/strict';
import test from 'node:test';
import supportedLabel from 'phase0-lifecycle-probe';
import { describeLabel, label, labelWords } from './label.mjs';

test('the fixture uses a supported label', () => {
  assert.match(label, supportedLabel);
});

test('describeLabel prefixes the fixture label', () => {
  assert.equal(describeLabel(), 'Fixture label: ' + label);
});

test('labelWords splits the fixture label on whitespace', () => {
  assert.deepEqual(labelWords(), ['phase-0', 'baseline']);
});
