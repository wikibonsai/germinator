import type { TreeNode } from './entry';
import { spoken } from './entry';
import { band, PALETTES, textWidth } from './draw';

export const ROW: number = 25;
export const FONT: number = 13;
export const ROOT_FONT: number = 17;
const GAP: number = 34;
const PAD: number = 16;

export interface PlacedNode {
  id: string;
  parent: string | null;
  label: string;
  name: string;
  depth: number;
  /** its knot (or its leaf's base) */
  x: number;
  y: number;
  /** where its name ends, and its children's branches start */
  end: number;
  /** its branch's color, -1 for the root's */
  band: number;
  thick: number;
  leaf: boolean;
  folded: boolean;
  /** how many concepts a folded knot holds */
  holds: number;
}

export interface TreeLayout { nodes: PlacedNode[]; width: number; height: number }

const size = (node: TreeNode): number => node.children.reduce((n: number, kid: TreeNode): number => n + size(kid), 1);

// one long name would shrink the whole tree to fit it
const LONGEST: number = 30;
const short = (label: string): string => label.length > LONGEST ? `${label.slice(0, LONGEST - 1).trimEnd()}…` : label;

/** the branches off the root, shut */
export function limbs(root: TreeNode): Set<string> {
  return new Set(root.children.filter((kid: TreeNode): boolean => kid.children.length > 0).map((kid: TreeNode): string => kid.id));
}

/** the tips on show: one row each */
export function tips(node: TreeNode, folded: Set<string>): number {
  if (node.children.length === 0 || folded.has(node.id)) return 1;
  return node.children.reduce((n: number, kid: TreeNode): number => n + tips(kid, folded), 0);
}

/** the tree growing rightward, a row to each tip, a branch centred on its children */
export function layoutTree(root: TreeNode, folded: Set<string>, rowHeight: number = ROW): TreeLayout {
  const nodes: PlacedNode[] = [];
  let row: number = 0;
  const walk = (node: TreeNode, parent: string | null, x: number, color: number): PlacedNode => {
    const label: string = short(spoken(node.name));
    const leaf: boolean = node.children.length === 0;
    const shut: boolean = !leaf && folded.has(node.id);
    const font: number = node.depth === 0 ? ROOT_FONT : FONT;
    const total: number = size(node);
    const placed: PlacedNode = {
      id: node.id, parent, label, name: node.name, depth: node.depth, x, y: 0,
      end: x + (leaf ? 22 : 10) + textWidth(label, font) + 8,
      band: color, thick: leaf ? 1.5 : Math.min(9, 1.8 + Math.sqrt(total) * 1.1),
      leaf, folded: shut, holds: total - 1,
    };
    nodes.push(placed);
    if (leaf || shut) {
      placed.y = row++ * rowHeight;
      return placed;
    }
    const kids: PlacedNode[] = node.children.map((kid: TreeNode, i: number): PlacedNode => walk(
      kid, node.id, placed.end + GAP,
      node.depth === 0 ? band(i, node.children.length, PALETTES.dark.bands.length) : color,
    ));
    placed.y = (kids[0].y + kids[kids.length - 1].y) / 2;
    return placed;
  };
  walk(root, null, PAD, -1);
  for (const n of nodes) n.y += rowHeight / 2 + PAD / 2;
  return {
    nodes,
    width: Math.max(...nodes.map((n: PlacedNode): number => n.end + (n.folded ? 36 : 0))) + PAD,
    height: row * rowHeight + PAD,
  };
}

/** the names along the way from the root to `id`, itself included */
export function lineage(nodes: PlacedNode[], id: string | null): Set<string> {
  const by: Map<string, PlacedNode> = new Map(nodes.map((n: PlacedNode): [string, PlacedNode] => [n.id, n]));
  const path: Set<string> = new Set();
  for (let at: PlacedNode | undefined = id === null ? undefined : by.get(id); at; at = at.parent === null ? undefined : by.get(at.parent)) path.add(at.id);
  return path;
}
