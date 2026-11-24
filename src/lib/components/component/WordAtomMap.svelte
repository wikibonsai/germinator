<script lang='ts'>
  import type { AtomLayout, AtomNode, Cluster } from '$lib/entry/atom-layout';
  import type { Entry } from '$lib/entry/entry';
  import { createEventDispatcher } from 'svelte';
  import { CORE_FONT, FONT, layoutAtom } from '$lib/entry/atom-layout';
  import { PALETTES } from '$lib/entry/draw';
  import { theme } from '$lib/util/store';

  export let entry: Entry;
  export let title: string = '';

  const dispatch = createEventDispatcher<{ grow: string }>();

  function onKey(event: KeyboardEvent, name: string): void {
    if (event.key === 'Enter') dispatch('grow', name);
  }

  // a kind of relation's color, in both themes
  const COLORS: Record<string, [string, string]> = {
    hypernym: ['#8a5f1e', '#d8bd61'],
    hyponym: ['#2a9f1f', '#66d761'],
    synonym: ['#2a8f7e', '#65d7b9'],
    alias: ['#3a7fa8', '#8bc8e8'],
    antonym: ['#c0563a', '#f0916f'],
  };
  const OTHER: [string, string] = ['#6c7f3a', '#bbd761'];

  let atom: AtomLayout;
  $: atom = layoutAtom(entry, title);
  $: dark = $theme === 'dark';
  $: palette = PALETTES[dark ? 'dark' : 'light'];
  $: color = (kind: string): string => (COLORS[kind] ?? OTHER)[dark ? 1 : 0];

  // a bond from the core: level into a side's hub, upright into a row's
  function toHub(c: Cluster): string {
    if (c.side === 'above' || c.side === 'below') return `M0 0 L${c.hub.x} ${c.hub.y}`;
    const x: number = Math.sign(c.hub.x) * atom.core.width / 2;
    return `M${x} 0 C${(x + c.hub.x) / 2} 0 ${(x + c.hub.x) / 2} ${c.hub.y} ${c.hub.x} ${c.hub.y}`;
  }

  function toNode(c: Cluster, n: AtomNode): string {
    const { x, y } = c.hub;
    if (c.side === 'above' || c.side === 'below') return `M${x} ${y} C${x} ${(y + n.y) / 2} ${n.x} ${(y + n.y) / 2} ${n.x} ${n.y}`;
    return `M${x} ${y} C${(x + n.x) / 2} ${y} ${(x + n.x) / 2} ${n.y} ${n.x} ${n.y}`;
  }

  const labelX = (n: AtomNode): number => n.anchor === 'middle' ? n.x : n.x + (n.anchor === 'end' ? -10 : 10);
  const labelY = (c: Cluster, n: AtomNode): number => c.side === 'above' ? n.y - 13 : c.side === 'below' ? n.y + 13 : n.y;
</script>

<svg viewBox="{atom.box.x} {atom.box.y} {atom.box.width} {atom.box.height}"
     style="max-width: {atom.box.width * 1.1}px; aspect-ratio: {atom.box.width} / {atom.box.height}"
     role="img" aria-label="{atom.core.label} and its related concepts">
  {#each atom.clusters as c (c.kind)}
    <path class="bond" d={toHub(c)} stroke={palette.bark} stroke-width="3" />
  {/each}
  {#each atom.clusters as c (c.kind)}
    <g class="cluster">
      {#each c.nodes as n}
        <path class="bond" d={toNode(c, n)} stroke={color(c.kind)} stroke-width="1.6" opacity="0.75" />
      {/each}
      <circle cx={c.hub.x} cy={c.hub.y} r="4.5" fill="var(--wb-brand-bg)" stroke={color(c.kind)} stroke-width="2" />
      <text class="heading" x={c.heading.x} y={c.heading.y} text-anchor={c.heading.anchor} style="fill: {color(c.kind)}">{c.kind}</text>
      {#each c.nodes as n}
        <g class="node" role="link" tabindex="0" aria-label="grow {n.label}"
           on:click={() => dispatch('grow', n.name)} on:keydown={(e) => onKey(e, n.name)}>
          <circle cx={n.x} cy={n.y} r="4" fill={color(c.kind)} />
          <text x={labelX(n)} y={labelY(c, n)} text-anchor={n.anchor} font-size={FONT}>{n.label}</text>
        </g>
      {/each}
    </g>
  {/each}
  <rect x={-atom.core.width / 2} y={-atom.core.height / 2} width={atom.core.width} height={atom.core.height} rx={atom.core.height / 2}
        fill="var(--wb-brand-bg)" stroke={palette.root} stroke-width="2.5" />
  <text text-anchor="middle" font-size={CORE_FONT} font-weight="600">{atom.core.label}</text>
</svg>

<style>
  svg {
    display: block;
    width: 100%;
    max-height: 100%;
    margin: auto;
  }

  text {
    fill: var(--text-color);
    dominant-baseline: central;
    /* a bond passing under a name leaves it readable */
    stroke: var(--panel-solid);
    stroke-width: 4px;
    paint-order: stroke;
    stroke-linejoin: round;
  }

  .heading {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
  }

  .node { cursor: pointer; }
  .node:hover text, .node:focus-visible text { fill: var(--hover-color); text-decoration: underline; }
  .node:focus { outline: none; }

  .bond { fill: none; stroke-linecap: round; }
</style>
