<script lang='ts'>
  import type { TreeNode } from '$lib/entry/entry';
  import type { PlacedNode, TreeLayout } from '$lib/entry/tree-layout';
  import type { Palette } from '$lib/entry/draw';
  import { createEventDispatcher } from 'svelte';
  import { readTree } from '$lib/entry/entry';
  import { FONT, layoutTree, lineage, ROOT_FONT, ROW, tips } from '$lib/entry/tree-layout';
  import { LEAF, PALETTES, ribbon } from '$lib/entry/draw';
  import { theme } from '$lib/util/store';

  export let markdown: string = '';

  const dispatch = createEventDispatcher<{ grow: string }>();

  let folded: Set<string> = new Set();
  let hot: string | null = null;
  let roomW: number = 0;
  let roomH: number = 0;

  $: tree = readTree(markdown);
  $: if (tree) { folded = new Set(); hot = null; }
  // rows spread to fill the room, up to a point
  $: rowHeight = tree && roomH > 0 ? Math.min(40, Math.max(ROW, (roomH / scaleOf(tree, folded, roomW) - 24) / tips(tree, folded))) : ROW;
  $: layout = tree ? layoutTree(tree, folded, rowHeight) : null;
  $: palette = PALETTES[$theme === 'dark' ? 'dark' : 'light'];
  $: lit = layout ? lineage(layout.nodes, hot) : new Set();
  $: scale = tree ? scaleOf(tree, folded, roomW) : 1;

  // as large as the room's width allows, and never too small to read (a tall tree scrolls)
  function scaleOf(root: TreeNode, shut: Set<string>, room: number): number {
    return room > 0 ? Math.min(1.15, Math.max(0.78, room / layoutTree(root, shut).width)) : 1;
  }

  const byId = (l: TreeLayout, id: string): PlacedNode => l.nodes.find((n: PlacedNode): boolean => n.id === id) as PlacedNode;
  const wood = (p: Palette, n: PlacedNode): string => n.band < 0 ? p.root : p.bands[n.band];

  function branch(l: TreeLayout, n: PlacedNode): string {
    const from: PlacedNode = byId(l, n.parent as string);
    return ribbon({ x: from.end, y: from.y }, Math.max(n.thick, Math.min(from.thick * 0.85, n.thick * 1.6)), n, n.thick);
  }

  function fold(n: PlacedNode): void {
    if (n.leaf) return;
    const next: Set<string> = new Set(folded);
    if (!next.delete(n.id)) next.add(n.id);
    folded = next;
  }

  // the root is the entry already on the page
  function grow(n: PlacedNode): void {
    if (n.depth > 0) dispatch('grow', n.name);
  }

  function growKey(event: KeyboardEvent, n: PlacedNode): void {
    if (event.key === 'Enter') grow(n);
  }

  function onKey(event: KeyboardEvent, n: PlacedNode): void {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    event.stopPropagation();
    fold(n);
  }
</script>

<div class="room" bind:clientWidth={roomW} bind:clientHeight={roomH}>
  {#if layout}
    <svg width={layout.width * scale} height={layout.height * scale} viewBox="0 0 {layout.width} {layout.height}" role="img" aria-label="the concept's tree">
      {#each layout.nodes as n (n.id)}
        {#if n.parent !== null}
          {#if lit.has(n.id)}
            <path d={branch(layout, n)} fill="none" stroke={palette.warm} stroke-width="9" stroke-linejoin="round" opacity="0.22" />
          {/if}
          <path d={branch(layout, n)} fill={wood(palette, n)} />
        {/if}
      {/each}
      {#each layout.nodes as n (n.id)}
        <!-- svelte-ignore a11y-no-static-element-interactions -->
        <g class="node" class:knot={!n.leaf} on:pointerenter={() => hot = n.id} on:pointerleave={() => hot = null}>
          <rect x={n.x - 8} y={n.y - 12} width={n.end - n.x + 8} height="24" fill="transparent" />
          {#if n.leaf}
            <path d={LEAF} fill={n.band < 0 ? palette.root : palette.leaves[n.band]} transform="translate({n.x} {n.y}) scale(19)" />
            <text class="name" role="link" tabindex="0" on:click={() => grow(n)} on:keydown={(e) => growKey(e, n)} x={n.x + 22} y={n.y} font-size={n.depth === 0 ? ROOT_FONT : FONT}>{n.label}</text>
          {:else}
            <!-- svelte-ignore a11y-no-static-element-interactions -->
            <g class="fold" role="button" tabindex="0" aria-expanded={!n.folded} aria-label="{n.folded ? 'unfold' : 'fold'} {n.label}"
               on:click={() => fold(n)} on:keydown={(e) => onKey(e, n)}>
              <rect x={n.x - 10} y={n.y - 12} width="20" height="24" fill="transparent" />
              <line x1={n.x} y1={n.y} x2={n.end} y2={n.y} stroke={wood(palette, n)} stroke-width={n.folded ? 1.6 : Math.max(1.6, n.thick * 0.6)} />
              <circle cx={n.x} cy={n.y} r={n.depth === 0 ? 7 : 4.5} stroke={wood(palette, n)} stroke-width="2"
                      fill={n.folded ? wood(palette, n) : 'var(--wb-brand-bg)'} />
              {#if n.folded}
                <text class="holds" x={n.end + 4} y={n.y} font-size="10" style="fill: {wood(palette, n)}">+{n.holds}</text>
              {/if}
            </g>
            <text class="name" role="link" tabindex="0" on:click={() => grow(n)} on:keydown={(e) => growKey(e, n)} x={n.x + 10} y={n.y - 11} font-size={n.depth === 0 ? ROOT_FONT : FONT} font-weight={n.depth === 0 ? 600 : 500}>{n.label}</text>
          {/if}
        </g>
      {/each}
    </svg>
  {:else}
    <p class="none">No tree came back for this concept.</p>
  {/if}
</div>

<style>
  .room {
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    display: flex;
  }

  svg {
    flex: none;
    margin: auto;
  }

  text {
    fill: var(--text-color);
    dominant-baseline: central;
  }

  .name { cursor: pointer; }
  .name:hover, .name:focus-visible { text-decoration: underline; outline: none; }
  .fold { cursor: pointer; }
  .fold:focus-visible { outline: 2px solid var(--hover-color); border-radius: 4px; }
  .node:hover > text { fill: var(--hover-color); }

  .none {
    margin: auto;
    color: var(--accent-text-color);
  }
</style>
