// a dictionary entry's data, read from the LLM's markdown

import type { Entry } from '@wikibonsai/markgraphs/markdown';
import { bare, entryOf, readEntry as readCaml } from '@wikibonsai/markgraphs/markdown';
import { default as matter } from 'gray-matter';

/** the concept's attributes (the atom), in yaml or caml */
export function readEntry(markdown: string): Entry {
  return /^\s*---\s*$/m.test(markdown) ? entryOf(matter(markdown.trim()).data) : readCaml(markdown);
}

/** 'a > b > c', root first */
export function readAncestors(markdown: string): string[] {
  return markdown.split('>').map(bare).filter((name: string): boolean => name !== '');
}
