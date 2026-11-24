import { describe, expect, it } from 'vitest';
import type { Entry } from '@wikibonsai/markgraphs/markdown';
import { readTree, spoken } from '@wikibonsai/markgraphs/markdown';
import { readAncestors, readEntry } from '../../../src/lib/entry/entry';
import { READY, readyOf } from '../../../src/lib/data/ready';

describe('ready entries', () => {

  for (const { concept, markdown } of READY) {
    it(concept, () => {
      const entry: Entry = readEntry(markdown.atom);
      const path: string[] = readAncestors(markdown.ancestors);
      expect(entry.tldr).not.toBe('');
      expect(entry.relations.map((r): string => r.kind).sort()).toEqual(['alias', 'antonym', 'hypernym', 'hyponym', 'synonym']);
      expect(spoken(path[path.length - 1])).toBe(concept);
      expect(spoken(readTree(markdown.descendants)?.name ?? '')).toBe(concept);
      expect(readTree(markdown.descendants)?.children.length).toBeGreaterThan(3);
      expect(spoken(concept)).toBe(concept);   // it is looked up by this name
    });
  }
  it('knows its own', () => expect(readyOf(READY[1].markdown)).toBe(READY[1]));

  it('and no other', () => expect(readyOf({ ...READY[1].markdown })).toBeUndefined());

});
