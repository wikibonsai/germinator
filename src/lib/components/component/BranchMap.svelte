<script lang='ts'>
  import { readAncestors, spoken } from '$lib/entry/entry';
  import { PALETTES } from '$lib/entry/draw';
  import { theme } from '$lib/util/store';

  export let markdown: string = '';

  $: path = readAncestors(markdown);
  $: palette = PALETTES[$theme === 'dark' ? 'dark' : 'light'];
</script>

<!-- root first, the concept itself last -->
<ol class="path" style="--wood: {palette.bark}; --tip: {palette.root}">
  {#each path as name, i}
    <li class:tip={i === path.length - 1}><span>{spoken(name)}</span></li>
  {/each}
</ol>

<style>
  .path {
    display: flex;
    flex-wrap: wrap;
    row-gap: 0.25rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.85rem;
  }

  li {
    display: flex;
    align-items: center;
    color: var(--accent-text-color);
  }

  /* the branch between two knots */
  li:not(:first-child)::before {
    content: '';
    width: 1.1rem;
    height: 2px;
    margin: 0 0.35rem;
    border-radius: 1px;
    background: var(--wood);
  }

  .tip { color: var(--tip); font-weight: 600; }
</style>
