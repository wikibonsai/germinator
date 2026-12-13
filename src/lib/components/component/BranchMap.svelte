<script lang='ts'>
  import { createEventDispatcher } from 'svelte';
  import { spoken } from '@wikibonsai/markgraphs/markdown';
  import { webLook } from '@wikibonsai/markgraphs/look';
  import { readAncestors } from '$lib/entry/entry';
  import { theme } from '$lib/util/store';

  const dispatch = createEventDispatcher<{ grow: string }>();

  export let markdown: string = '';

  $: path = readAncestors(markdown);
  $: look = webLook($theme === 'dark' ? 'dark' : 'light');
</script>

<!-- root first, the concept itself last -->
<ol class="path" style="--tip: {look.core}">
  {#each path as name, i (name)}
    <li class:tip={i === path.length - 1}>
      {#if i === path.length - 1}<span>{spoken(name)}</span>
      {:else}<button on:click={() => dispatch('grow', name)}>{spoken(name)}</button>{/if}
    </li>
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

  li:not(:first-child)::before {
    content: '>' / '';
    margin: 0 0.45rem;
    font-weight: 400;
    color: var(--accent-text-color);
    opacity: 0.6;
  }

  button { padding: 0; border: none; background: none; color: inherit; cursor: pointer; }
  button:hover { color: var(--hover-color); text-decoration: underline; }

  .tip { color: var(--tip); font-weight: 600; }
</style>
