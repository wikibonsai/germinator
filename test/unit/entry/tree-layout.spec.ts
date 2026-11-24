import { describe, expect, it } from 'vitest';
import type { TreeNode } from '../../../src/lib/entry/entry';
import type { PlacedNode, TreeLayout } from '../../../src/lib/entry/tree-layout';
import { readTree } from '../../../src/lib/entry/entry';
import { layoutTree, limbs, lineage, tips } from '../../../src/lib/entry/tree-layout';

describe('layoutTree', () => {

  const tree: TreeNode = readTree('- r\n  - a\n    - b\n    - c\n  - d') as TreeNode;
  const at = (l: TreeLayout, label: string): PlacedNode => l.nodes.find((n: PlacedNode): boolean => n.label === label) as PlacedNode;

  it('a branch is centred on its children, and they start past its name', () => {
    const l: TreeLayout = layoutTree(tree, new Set());
    expect(at(l, 'a').y).toBe((at(l, 'b').y + at(l, 'c').y) / 2);
    expect(at(l, 'b').x).toBeGreaterThan(at(l, 'a').end);
    expect(at(l, 'a').band).not.toBe(at(l, 'd').band);
    expect(at(l, 'b').band).toBe(at(l, 'a').band);
  });

  it('a fold hides what it holds', () => {
    const l: TreeLayout = layoutTree(tree, new Set(['0.0']));
    expect(l.nodes.map((n: PlacedNode): string => n.label)).toEqual(['r', 'a', 'd']);
    expect(at(l, 'a')).toMatchObject({ folded: true, holds: 2 });
    expect(l.height).toBeLessThan(layoutTree(tree, new Set()).height);
  });

  it('a lone concept', () => expect(layoutTree(readTree('- r') as TreeNode, new Set()).nodes).toHaveLength(1));

  it('rows as tall as asked', () => {
    expect(tips(tree, new Set())).toBe(3);
    expect(tips(tree, new Set(['0.0']))).toBe(2);
    expect(layoutTree(tree, new Set(), 40).height - layoutTree(tree, new Set(), 25).height).toBe(45);
  });

  it('a long name is cut short, its whole name kept', () => {
    const l: TreeLayout = layoutTree(readTree(`- ${'x'.repeat(50)}`) as TreeNode, new Set());
    expect(l.nodes[0].label).toBe('x'.repeat(29) + '…');
    expect(l.nodes[0].name).toHaveLength(50);
  });

  it('limbs', () => expect([...limbs(tree)]).toEqual(['0.0']));

  it('lineage', () => {
    const l: TreeLayout = layoutTree(tree, new Set());
    expect([...lineage(l.nodes, '0.0.1')]).toEqual(['0.0.1', '0.0', '0']);
    expect(lineage(l.nodes, null).size).toBe(0);
  });

});
