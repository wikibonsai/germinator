<script lang='ts'>
  import type { TreeNode } from '$lib/entry/entry';
  import type { PlacedNode, TreeLayout } from '$lib/entry/tree-layout';
  import type { View } from '$lib/entry/view';
  import type { Palette, Point } from '$lib/entry/draw';
  import { createEventDispatcher } from 'svelte';
  import { readTree, spoken } from '$lib/entry/entry';
  import { FONT, layoutTree, limbs, lineage, ROOT_FONT, ROW, tips } from '$lib/entry/tree-layout';
  import { LEAF, PALETTES, ribbon } from '$lib/entry/draw';
  import { fitView, panView, zoomView } from '$lib/entry/view';
  import { theme } from '$lib/util/store';

  export let markdown: string = '';

  const dispatch = createEventDispatcher<{ grow: string }>();

  let folded: Set<string> = new Set();
  let hot: string | null = null;
  let roomW: number = 0;
  let roomH: number = 0;
  let room: HTMLElement;
  let view: View = { k: 1, x: 0, y: 0 };
  let moved: boolean = false;
  let fresh: boolean = false;
  const READABLE: number = 0.5;

  $: tree = readTree(markdown);
  $: if (tree) { folded = new Set(); hot = null; moved = false; fresh = true; }
  // a tree too small to read whole opens on its limbs
  $: if (tree && fresh && roomW > 0) {
    fresh = false;
    if (widthFit(tree, folded, roomW) < READABLE) folded = limbs(tree);
  }
  // rows spread to fill the room, up to a point
  $: rowHeight = tree && roomH > 0 ? Math.min(40, Math.max(ROW, (roomH / widthFit(tree, folded, roomW) - 24) / tips(tree, folded))) : ROW;
  $: layout = tree ? layoutTree(tree, folded, rowHeight) : null;
  $: palette = PALETTES[$theme === 'dark' ? 'dark' : 'light'];
  $: lit = layout ? lineage(layout.nodes, hot) : new Set();
  // the whole tree, until the view is moved by hand
  $: if (layout && roomW > 0 && roomH > 0 && !moved) view = fitView(layout, { width: roomW, height: roomH });

  function widthFit(root: TreeNode, shut: Set<string>, room: number): number {
    return Math.min(1.15, room / layoutTree(root, shut).width);
  }

  function fit(): void { moved = false; }

  function zoom(by: number, at: Point = { x: roomW / 2, y: roomH / 2 }): void {
    moved = true;
    view = zoomView(view, by, at);
  }

  function pan(dx: number, dy: number): void {
    if (!layout) return;
    moved = true;
    view = panView(view, dx, dy, layout, { width: roomW, height: roomH });
  }

  // scroll moves; a pinch or ctrl scroll zooms
  function onWheel(event: WheelEvent): void {
    const unit: number = event.deltaMode === 1 ? 16 : 1;
    if (event.ctrlKey || event.metaKey) zoom(Math.exp(-event.deltaY * unit * 0.01), local(event));
    else pan(-event.deltaX * unit, -event.deltaY * unit);
  }

  const local = (event: MouseEvent): Point => {
    const box: DOMRect = room.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };

  // a drag moves, two fingers zoom; a press that moved is not a click
  const DRAG: number = 4;
  const down: Map<number, Point> = new Map();
  let start: Point = { x: 0, y: 0 };
  let dragged: boolean = false;

  function onDown(event: PointerEvent): void {
    if (event.button !== 0) return;
    if (down.size === 0) { start = local(event); dragged = false; }
    down.set(event.pointerId, local(event));
  }

  function onMove(event: PointerEvent): void {
    const was: Point | undefined = down.get(event.pointerId);
    if (!was) return;
    const now: Point = local(event);
    if (!dragged && down.size < 2 && Math.hypot(now.x - start.x, now.y - start.y) < DRAG) return;
    if (!dragged) { dragged = true; room.setPointerCapture(event.pointerId); }
    const other: Point | undefined = [...down].find(([id]: [number, Point]): boolean => id !== event.pointerId)?.[1];
    if (other) {
      const before: number = Math.hypot(was.x - other.x, was.y - other.y) || 1;
      zoom(Math.hypot(now.x - other.x, now.y - other.y) / before, { x: (now.x + other.x) / 2, y: (now.y + other.y) / 2 });
      pan((now.x - was.x) / 2, (now.y - was.y) / 2);
    } else {
      pan(now.x - was.x, now.y - was.y);
    }
    down.set(event.pointerId, now);
  }

  function onUp(event: PointerEvent): void { down.delete(event.pointerId); }

  function onClick(event: MouseEvent): void {
    if (!dragged) return;
    event.stopPropagation();
    dragged = false;
  }

  function onKeyZoom(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === '+' || event.key === '=') zoom(1.25);
    else if (event.key === '-') zoom(0.8);
    else if (event.key === '0' || event.key === 'f') fit();
    else return;
    event.preventDefault();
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

<!-- svelte-ignore a11y-no-noninteractive-tabindex -->
<!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
<div class="room" bind:this={room} bind:clientWidth={roomW} bind:clientHeight={roomH}
     role="group" aria-label="the tree: drag or scroll to move, pinch or ctrl scroll to zoom, f to fit" tabindex="0"
     on:wheel|preventDefault={onWheel} on:pointerdown={onDown} on:pointermove={onMove} on:pointerup={onUp} on:pointercancel={onUp}
     on:click|capture={onClick} on:keydown={onKeyZoom}>
  {#if layout}
    <svg width="100%" height="100%" role="img" aria-label="the concept's tree">
      <g transform="translate({view.x} {view.y}) scale({view.k})">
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
            <text class="name" role="link" tabindex="0" on:click={() => grow(n)} on:keydown={(e) => growKey(e, n)} x={n.x + 22} y={n.y} font-size={n.depth === 0 ? ROOT_FONT : FONT}><title>{spoken(n.name)}</title>{n.label}</text>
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
      </g>
    </svg>
    <div class="zoom">
      <button title="Zoom out" aria-label="Zoom out" on:click={() => zoom(0.8)}>−</button>
      <button title="Zoom in" aria-label="Zoom in" on:click={() => zoom(1.25)}>+</button>
      <button title="Fit to screen" aria-label="Fit to screen" disabled={!moved} on:click={fit}>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" /></svg>
      </button>
    </div>
  {:else}
    <p class="none">No tree came back for this concept.</p>
  {/if}
</div>

<style>
  .room {
    flex: 1;
    min-height: 0;
    min-width: 0;
    position: relative;
    display: flex;
    overflow: hidden;
    border-radius: 0.5rem;
    cursor: grab;
    touch-action: none;
    user-select: none;
  }

  .room:active { cursor: grabbing; }
  .room:focus { outline: none; }
  .room:focus-visible { outline: 2px solid var(--border-accent); }

  .zoom {
    position: absolute;
    right: 0;
    bottom: 0;
    display: flex;
    gap: 0.25rem;
    cursor: default;
  }

  .zoom button {
    display: grid;
    place-items: center;
    width: 1.9rem;
    height: 1.9rem;
    border: 1px solid var(--border-color);
    border-radius: 0.5rem;
    background: var(--panel-solid);
    color: var(--accent-text-color);
    cursor: pointer;
  }

  .zoom button:hover:not(:disabled) { border-color: var(--border-accent); color: var(--hover-color); }
  .zoom button:disabled { opacity: 0.45; cursor: default; }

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
