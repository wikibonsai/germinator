<script lang='ts'>
  import type { OutlineNode } from '@wikibonsai/markgraphs/markdown';
  import type { TreeArrays, TreeMount } from '@wikibonsai/markgraphs/tree';
  import { createEventDispatcher, onDestroy, tick } from 'svelte';
  import { fromNested, mountTree } from '@wikibonsai/markgraphs/tree';
  import { readTree } from '@wikibonsai/markgraphs/markdown';
  import { theme } from '$lib/util/store';

  export let markdown: string = '';

  const dispatch = createEventDispatcher<{ grow: string }>();

  let room: HTMLElement;
  let mount: TreeMount | null = null;
  // the names as written, for a grow
  let names: string[] = [];
  // the view was moved by hand: the fit button wakes
  let moved: boolean = false;

  $: tree = readTree(markdown);
  $: if (room !== undefined) { show(tree); }
  $: if (mount !== null) { paper($theme); }

  const paperOf = (t: string): 'dark' | 'light' => t === 'dark' ? 'dark' : 'light';
  // the page's paper: hollow knots and the names' halo wear it
  const bgOf = (): string => getComputedStyle(document.documentElement).getPropertyValue('--wb-brand-bg').trim();

  function show(next: OutlineNode | null): void {
    if (next === null) { mount?.dispose(); mount = null; return; }
    const data: TreeArrays = fromNested(next);
    names = data.names;
    moved = false;
    if (mount !== null) { mount.setData(data); return; }
    mount = mountTree(room, data, {
      paper: paperOf($theme),
      bg: bgOf(),
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      rows: { least: 25, most: 40 },
      zoom: { least: 0.15, most: 4 },
      foldUnder: 0.5,
      refit: true,
      keys: 'host',
      // the root is the entry already on the page
      onPick: (i: number): void => { if (i > 0) { dispatch('grow', names[i]); } },
      onMoved: (): void => { moved = true; },
    });
  }

  // (after the tick: the theme's attribute lands on the document after the store)
  function paper(t: string): void {
    tick().then((): void => { mount?.setPaper(paperOf(t), bgOf()); }).catch((err: Error): void => console.error(err));
  }

  function fit(): void { moved = false; mount?.fit(); }

  onDestroy((): void => { mount?.dispose(); mount = null; });
</script>

<!-- svelte-ignore a11y-no-noninteractive-tabindex -->
<div class="room" bind:this={room} role="group" tabindex="0"
     aria-label="the tree: drag or scroll to move, pinch or ctrl scroll to zoom, f to fit">
  {#if tree === null}
    <p class="none">No tree came back for this concept.</p>
  {:else}
    <div class="zoom">
      <button title="Zoom out" aria-label="Zoom out" on:click={() => mount?.zoom(0.8)}>−</button>
      <button title="Zoom in" aria-label="Zoom in" on:click={() => mount?.zoom(1.25)}>+</button>
      <button title="Fit to screen" aria-label="Fit to screen" disabled={!moved} on:click={fit}>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" /></svg>
      </button>
    </div>
  {/if}
</div>

<style>
  .room {
    --mg-ink: var(--text-color);
    --mg-hover: var(--hover-color);
    --mg-paper: var(--wb-brand-bg);
    flex: 1;
    min-height: 0;
    min-width: 0;
    position: relative;
    display: flex;
    overflow: hidden;
    border-radius: 0.5rem;
    user-select: none;
  }

  .room:focus { outline: none; }
  .room:focus-visible { outline: 2px solid var(--border-accent); }

  .zoom {
    position: absolute;
    right: 0;
    bottom: 0;
    display: flex;
    gap: 0.25rem;
    cursor: default;
    z-index: 4;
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

  .none {
    margin: auto;
    color: var(--accent-text-color);
  }
</style>
