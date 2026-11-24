import { expect, it } from 'vitest';
import { readAncestors, readEntry, readTree } from '../entry/entry';
import { SAMPLE } from './sample';

it('the sample reads as an entry', () => {
  expect(readEntry(SAMPLE.atom).relations.map((r): string => r.kind).sort()).toEqual(['alias', 'antonym', 'hypernym', 'hyponym', 'synonym']);
  expect(readTree(SAMPLE.descendants)?.children.length).toBeGreaterThan(3);
  expect(readAncestors(SAMPLE.ancestors)).toHaveLength(5);
});
