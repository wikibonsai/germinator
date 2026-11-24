import { describe, expect, it } from 'vitest';
import type { AtomLayout, Cluster } from '../../../src/lib/entry/atom-layout';
import type { Entry } from '../../../src/lib/entry/entry';
import { layoutAtom } from '../../../src/lib/entry/atom-layout';

const words = (stem: string, n: number): string[] => Array.from({ length: n }, (_: unknown, i: number): string => `${stem}-${i}`);
const ENTRY: Entry = {
  title: 'x', tldr: '',
  relations: [
    { kind: 'hyponym', concepts: words('narrow', 9) },
    { kind: 'alias', concepts: words('name', 2) },
    { kind: 'synonym', concepts: words('same', 5) },
    { kind: 'antonym', concepts: words('opposite', 3) },
    { kind: 'hypernym', concepts: words('broad', 2) },
    { kind: 'cousin', concepts: words('cousin', 2) },
  ],
};

describe('layoutAtom', () => {

  const atom: AtomLayout = layoutAtom(ENTRY, 'the concept');
  const of = (kind: string): Cluster => atom.clusters.find((c: Cluster): boolean => c.kind === kind) as Cluster;

  it('broader above, narrower below, alike left, unlike right', () => {
    const half: number = atom.core.height / 2;
    for (const n of of('hypernym').nodes) expect(n.y).toBeLessThan(-half);
    for (const n of of('hyponym').nodes) expect(n.y).toBeGreaterThan(half);
    for (const kind of ['synonym', 'alias']) for (const n of of(kind).nodes) expect(n.x).toBeLessThan(-atom.core.width / 2);
    for (const n of of('antonym').nodes) expect(n.x).toBeGreaterThan(atom.core.width / 2);
  });

  it('an attribute it does not know goes right', () => expect(of('cousin').side).toBe('right'));

  it('rows above and below clear the sides', () => {
    const ys: number[] = ['synonym', 'alias', 'antonym', 'cousin'].flatMap((k: string): number[] => of(k).nodes.map((n): number => n.y));
    for (const n of of('hypernym').nodes) expect(n.y).toBeLessThan(Math.min(...ys));
    for (const n of of('hyponym').nodes) expect(n.y).toBeGreaterThan(Math.max(...ys));
  });

  it('a cluster keeps together: no two overlap', () => {
    const ys = (k: string): number[] => of(k).nodes.map((n): number => n.y);
    expect(Math.min(...ys('alias'))).toBeGreaterThan(Math.max(...ys('synonym')));
  });

  it('every node is in the box', () => {
    const { x, y, width, height } = atom.box;
    for (const c of atom.clusters) for (const n of c.nodes) {
      expect(n.x).toBeGreaterThan(x); expect(n.x).toBeLessThan(x + width);
      expect(n.y).toBeGreaterThan(y); expect(n.y).toBeLessThan(y + height);
    }
  });

  it('no relations is just the core', () => {
    const bare: AtomLayout = layoutAtom({ title: '', tldr: '', relations: [] }, 'x');
    expect(bare.clusters).toEqual([]);
    expect(Number.isFinite(bare.box.width + bare.box.height)).toBe(true);
  });

});
