<script lang='ts'>
  import type { Entry } from '@wikibonsai/markgraphs/markdown';
  import type { Web, WebMount } from '@wikibonsai/markgraphs/web';
  import { createEventDispatcher, onDestroy } from 'svelte';
  import { mountWeb } from '@wikibonsai/markgraphs/web';
  import { theme } from '$lib/util/store';

  export let entry: Entry;
  export let title: string = '';

  const dispatch = createEventDispatcher<{ grow: string }>();

  let room: HTMLElement;
  let mount: WebMount | null = null;

  $: if (room !== undefined) { show({ title, relations: entry.relations }); }
  $: mount?.setPaper(paperOf($theme));

  const paperOf = (t: string): 'dark' | 'light' => t === 'dark' ? 'dark' : 'light';

  function show(web: Web): void {
    if (mount !== null) { mount.setData(web); return; }
    mount = mountWeb(room, web, { paper: paperOf($theme), onPick: (name: string): void => { dispatch('grow', name); } });
  }

  onDestroy((): void => { mount?.dispose(); mount = null; });
</script>

<div class="web" bind:this={room}></div>

<style>
  .web {
    --mg-ink: var(--text-color);
    --mg-hover: var(--hover-color);
    --mg-paper: var(--wb-brand-bg);
    /* a bond passing under a name leaves it readable */
    --mg-halo: var(--panel-solid);
    display: contents;
  }
</style>
