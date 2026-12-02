import { readFileSync } from 'node:fs';

export const label = readFileSync(new URL('./label.txt', import.meta.url), 'utf8').trim();
