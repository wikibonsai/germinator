// a dictionary entry's data, read from the LLM's markdown: the concept's
// attributes (the atom), its ancestors, and its tree.

import { default as matter } from 'gray-matter';
import * as caml from 'caml-mkdn';
import * as wikirefs from 'wikirefs';

/** an attribute that names other concepts */
export interface Relation {
  /** the attribute, singular: 'synonym' */
  kind: string;
  concepts: string[];
}

export interface Entry {
  title: string;
  tldr: string;
  relations: Relation[];
}

export interface TreeNode {
  /** its place in the tree, '0.2.1': the root is '0' */
  id: string;
  /** the name as written, without its brackets */
  name: string;
  depth: number;
  children: TreeNode[];
}

// attributes that describe the concept rather than relate it
const PLAIN: string[] = ['title', 'tldr'];

const unquote = (text: string): string => text.trim().replace(/^(["'])(.*)\1$/s, '$2').trim();

/** a concept's name without its [[brackets]] */
export function bare(text: string): string {
  return unquote(text).replace(/^\[\[/, '').replace(/\]\]$/, '').trim();
}

/** a concept's name as prose: no brackets, dashes and underscores as spaces */
export function spoken(text: string): string {
  return bare(text).replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function singular(key: string): string {
  const kind: string = key.trim().toLowerCase();
  if (kind === 'aliases') return 'alias';
  return /^(hypernym|hyponym|synonym|antonym|meronym|holonym)s$/.test(kind) ? kind.slice(0, -1) : kind;
}

function strings(value: unknown): string[] {
  const list: unknown[] = Array.isArray(value) ? value.flat(Infinity) : [value];
  return list.filter((v: unknown): boolean => v !== null && v !== undefined)
             .map((v: unknown): string => bare(String(v)))
             .filter((v: string): boolean => v !== '');
}

function readAttrs(markdown: string): Map<string, string[]> {
  const attrs: Map<string, string[]> = new Map();
  const put = (key: string, values: string[]): void => {
    const kind: string = singular(key);
    const had: string[] = attrs.get(kind) ?? [];
    attrs.set(kind, [...had, ...values.filter((v: string): boolean => !had.includes(v))]);
  };
  // yaml
  if (/^\s*---\s*$/m.test(markdown)) {
    const data: Record<string, unknown> = matter(markdown.trim()).data;
    for (const [key, value] of Object.entries(data)) put(key, strings(value));
    return attrs;
  }
  // caml: the plain attributes, then the ones that hold wikirefs
  const data: Record<string, unknown> = caml.load(markdown).data ?? {};
  for (const [key, value] of Object.entries(data)) put(key, strings(value));
  for (const ref of wikirefs.scan(markdown)) {
    if (!('filenames' in ref) || !ref.type?.[0]) continue;
    put(ref.type[0], ref.filenames.map(([name]: [string, number]): string => bare(name)));
  }
  return attrs;
}

export function readEntry(markdown: string): Entry {
  const attrs: Map<string, string[]> = readAttrs(markdown);
  return {
    title: attrs.get('title')?.[0] ?? '',
    tldr: attrs.get('tldr')?.join(', ') ?? '',
    relations: [...attrs].filter(([kind, concepts]: [string, string[]]): boolean => !PLAIN.includes(kind) && concepts.length > 0)
                         .map(([kind, concepts]: [string, string[]]): Relation => ({ kind, concepts })),
  };
}

/** 'a > b > c', root first */
export function readAncestors(markdown: string): string[] {
  return markdown.split('>').map(bare).filter((name: string): boolean => name !== '');
}

/** an outline's tree; several top level items hang from one nameless root */
export function readTree(markdown: string): TreeNode | null {
  const root: TreeNode = { id: '0', name: '', depth: 0, children: [] };
  const path: { indent: number; node: TreeNode }[] = [{ indent: -1, node: root }];
  for (const line of markdown.split('\n')) {
    const item: RegExpMatchArray | null = line.match(/^(\s*)[-*+] +(.+)$/);
    if (!item) continue;
    const indent: number = item[1].replace(/\t/g, '    ').length;
    while (path[path.length - 1].indent >= indent) path.pop();
    const parent: TreeNode = path[path.length - 1].node;
    const node: TreeNode = { id: `${parent.id}.${parent.children.length}`, name: bare(item[2]), depth: 0, children: [] };
    parent.children.push(node);
    path.push({ indent, node });
  }
  if (root.children.length === 0) return null;
  return place(root.children.length === 1 ? root.children[0] : root, '0', 0);
}

function place(node: TreeNode, id: string, depth: number): TreeNode {
  return { ...node, id, depth, children: node.children.map((kid: TreeNode, i: number): TreeNode => place(kid, `${id}.${i}`, depth + 1)) };
}
