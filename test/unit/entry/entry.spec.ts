import { describe, expect, it } from 'vitest';
import type { Entry, TreeNode } from '../../../src/lib/entry/entry';
import { bare, readAncestors, readEntry, readTree, spoken } from '../../../src/lib/entry/entry';

const relation = (entry: Entry, kind: string): string[] | undefined =>
  entry.relations.find((r): boolean => r.kind === kind)?.concepts;
const outline = (node: TreeNode): unknown => [node.name, ...node.children.map(outline)];

const CAML: string = `: title    :: Machine Learning
: alias    :: ML
: hypernym :: [[ai]]
: hyponym  ::
             - [[supervised-learning]]
             - [[unsupervised-learning]]
: antonym  :: ''
: tldr     :: "A branch of AI: data in, predictions out."
`;
const YAML: string = `---
title: Machine Learning
alias: ML
hypernym: "[[ai]]"
hyponym:
  - "[[supervised-learning]]"
  - "[[unsupervised-learning]]"
antonym: ''
tldr: "A branch of AI: data in, predictions out."
---`;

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
    expect(() => readEntry('---\na: [b\n---')).toThrow();
  });

});

describe('readAncestors', () => {

  it('root first, without brackets', () => expect(readAncestors('[[a]] > [[b-c]]')).toEqual(['a', 'b-c']));

  it('nothing in nothing', () => expect(readAncestors('')).toEqual([]));

});

describe('readTree', () => {

  for (const indent of ['  ', '    ', '\t']) {
    it(`reads ${JSON.stringify(indent)} indents`, () => {
      const tree: TreeNode | null = readTree(`- [[a]]\n${indent}- [[b]]\n${indent}${indent}- [[c]]\n${indent}- [[d]]`);
      expect(outline(tree as TreeNode)).toEqual(['a', ['b', ['c']], ['d']]);
      expect(tree?.children[1]).toMatchObject({ id: '0.1', depth: 1 });
    });
  }
  it('several roots hang from a nameless one', () => {
    expect(outline(readTree('- a\n- b') as TreeNode)).toEqual(['', ['a'], ['b']]);
  });

  it('no outline is no tree', () => expect(readTree('sorry')).toBeNull());

});

describe('names', () => {

  it('bare', () => expect(bare('"[[a-b]]"')).toBe('a-b'));

  it('spoken', () => expect(spoken('[[a-b_(c)]]')).toBe('a b (c)'));

});
