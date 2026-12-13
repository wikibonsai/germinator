import { describe, expect, it } from 'vitest';
import type { Entry } from '@wikibonsai/markgraphs/markdown';
import { readAncestors, readEntry } from '../../../src/lib/entry/entry';

const relation = (entry: Entry, kind: string): string[] | undefined =>
  entry.relations.find((r): boolean => r.kind === kind)?.concepts;

const CAML: string = ': title    :: Machine Learning\n'
                   + ': alias    :: ML\n'
                   + ': hypernym :: [[ai]]\n'
                   + ': hyponym  ::\n'
                   + '             - [[supervised-learning]]\n'
                   + '             - [[unsupervised-learning]]\n'
                   + ": antonym  :: ''\n"
                   + ': tldr     :: "A branch of AI: data in, predictions out."\n';
const YAML: string = '---\n'
                   + 'title: Machine Learning\n'
                   + 'alias: ML\n'
                   + 'hypernym: "[[ai]]"\n'
                   + 'hyponym:\n'
                   + '  - "[[supervised-learning]]"\n'
                   + '  - "[[unsupervised-learning]]"\n'
                   + "antonym: ''\n"
                   + 'tldr: "A branch of AI: data in, predictions out."\n'
                   + '---';

describe('readEntry', () => {

  for (const [format, markdown] of [['caml', CAML], ['yaml', YAML]]) {
    it(`reads ${format}`, () => {
      const entry: Entry = readEntry(markdown);
      expect(entry.title).toBe('Machine Learning');
      expect(entry.tldr).toBe('A branch of AI: data in, predictions out.');
      expect(relation(entry, 'hypernym')).toEqual(['ai']);
      expect(relation(entry, 'hyponym')).toEqual(['supervised-learning', 'unsupervised-learning']);
      expect(relation(entry, 'alias')).toEqual(['ML']);
      expect(relation(entry, 'antonym')).toBeUndefined();
    });
  }
  it('reads relations without brackets', () => {
    expect(relation(readEntry(': synonym :: ai\n'), 'synonym')).toEqual(['ai']);
  });

  it('takes a plural attribute as its singular', () => {
    expect(relation(readEntry(': synonyms :: [[ai]]\n'), 'synonym')).toEqual(['ai']);
  });

  it('an empty or unreadable atom is an entry with nothing in it', () => {
    for (const text of ['', 'sorry, no']) expect(readEntry(text)).toEqual({ title: '', tldr: '', relations: [] });
  });

  it('broken yaml throws', () => {
    expect(() => readEntry('---\n'
                         + 'a: [b\n'
                         + '---')).toThrow();
  });

});

describe('readAncestors', () => {

  it('root first, without brackets', () => expect(readAncestors('[[a]] > [[b-c]]')).toEqual(['a', 'b-c']));

  it('nothing in nothing', () => expect(readAncestors('')).toEqual([]));

});
