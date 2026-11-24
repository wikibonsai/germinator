<script lang='ts'>
  import { createEventDispatcher } from 'svelte';
  import { READY, readyOf } from '$lib/data/ready';
  import { resultMkdn } from '$lib/util/store';

  const dispatch = createEventDispatcher<{ grow: string }>();

  // 'token (language model)' is 'token' here: every tab is an AI concept
  const short = (concept: string): string => concept.replace(/ \(.*\)$/, '');

  $: on = readyOf($resultMkdn)?.concept;
</script>

<nav class="hide-scrollbar" aria-label="ready-made entries">
  {#each READY as { concept } (concept)}
    <button aria-current={concept === on ? 'page' : undefined} on:click={() => dispatch('grow', concept)} title={concept}>{short(concept)}</button>
  {/each}
</nav>

<style>
  nav {
    display: flex;
    gap: 0.35rem;
    padding: 0.5rem 1rem 0;
    overflow-x: auto;
  }

  button {
    flex: none;
    padding: 0.2rem 0.8rem;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: var(--textbox-color);
    color: var(--accent-text-color);
    font-size: 0.85rem;
    cursor: pointer;
  }

  button:hover { border-color: var(--border-accent); color: var(--hover-color); }

  button[aria-current] {
    border-color: var(--border-accent);
    background: var(--accent-color-dark);
    color: var(--text-color);
    font-weight: 600;
  }
</style>
