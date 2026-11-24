// shapes and colors of the tree site's 2D map

export interface Point { x: number; y: number }

/** the leaf's silhouette: its base at (0, 0), its tip at (1, 0) */
export const LEAF: string = 'M0.24 0 C0.24 -0.188 0.392 -0.34 0.58 -0.34 C0.768 -0.34 0.92 -0.188 0.92 0 C0.92 0.188 0.768 0.34 0.58 0.34 C0.392 0.34 0.24 0.188 0.24 0 Z M0 -0.03 L0.26 -0.03 L0.26 0.03 L0 0.03 Z';

export interface Palette {
  root: string;
  bark: string;
  warm: string;
  /** a top level branch's own color, its neighbours' apart */
  bands: string[];
  /** its leaves' */
  leaves: string[];
}

export const PALETTES: Record<'light' | 'dark', Palette> = {
  dark: {
    root: '#7fd65a', bark: '#8a7c66', warm: '#ffc861',
    bands: ['#d8bd61', '#c8c888', '#bbd761', '#a8c888', '#66d761', '#8bc8a5', '#65d7b9', '#8bc8c7'],
    leaves: ['#79ad57', '#94a650', '#8cbc5d', '#a8d162', '#97d267', '#61b456', '#7ec761', '#7dc85e'],
  },
  light: {
    root: '#4f9a2e', bark: '#6b5540', warm: '#d9861c',
    bands: ['#a0821f', '#949437', '#7d991f', '#6c9f3a', '#2a9f1f', '#419f67', '#2a9f7e', '#419f9d'],
    leaves: ['#6e9c4f', '#869549', '#73984d', '#7c9849', '#70994d', '#569c4c', '#659b4d', '#649c4b'],
  },
};

/** `count` bands spread over the palette's range */
export function band(index: number, count: number, of: number): number {
  return (count >= of) ? index % of : Math.floor((index * of) / count);
}

/** about how wide a label is: there is no canvas to measure on when a layout runs */
export function textWidth(text: string, size: number): number {
  let w: number = 0;
  for (const c of text) w += /[ijlt.,'()\-|fI ]/.test(c) ? 0.33 : /[mwMW]/.test(c) ? 0.86 : /[A-Z]/.test(c) ? 0.68 : 0.61;
  return w * size;
}

const num = (n: number): string => n.toFixed(1).replace(/\.0$/, '');

/** a tapering branch, level at both ends */
export function ribbon(a: Point, wa: number, b: Point, wb: number): string {
  const steps: number = 14;
  const mid: number = (a.x + b.x) / 2;
  const left: string[] = [];
  const right: string[] = [];
  for (let s: number = 0; s <= steps; s++) {
    const t: number = s / steps, u: number = 1 - t;
    const x: number = u * u * u * a.x + 3 * u * t * mid + t * t * t * b.x;
    const y: number = (u * u * u + 3 * u * u * t) * a.y + (3 * u * t * t + t * t * t) * b.y;
    const dx: number = 3 * u * u * (mid - a.x) + 3 * t * t * (b.x - mid), dy: number = 6 * u * t * (b.y - a.y);
    const l: number = Math.hypot(dx, dy) || 1, h: number = (wa + (wb - wa) * t) / 2;
    left.push(`${num(x - (dy / l) * h)} ${num(y + (dx / l) * h)}`);
    right.unshift(`${num(x + (dy / l) * h)} ${num(y - (dx / l) * h)}`);
  }
  return `M${[...left, ...right].join(' L')} Z`;
}
