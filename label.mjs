import { readFileSync } from 'node:fs';

export const label = readFileSync(new URL('./label.txt', import.meta.url), 'utf8').trim();

export function describeLabel() {
  return 'Fixture label: ' + label;
}

export function labelWords() {
  return label.split(/\s+/);
}
