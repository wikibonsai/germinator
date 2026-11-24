<script lang='ts'>
  import { createEventDispatcher } from 'svelte';

  // what the germinator is, shown until a concept is grown

  const dispatch = createEventDispatcher<{ grow: string; sample: void }>();

  interface Part { name: string; gives: string; detail: string }

  const PARTS: Part[] = [
    { name: 'Dictionary', gives: 'What it means', detail: 'A short definition, and the other names the concept goes by.' },
    { name: 'Thesaurus', gives: 'What it sits beside', detail: 'Broader ideas above it, narrower ones below, like ideas to the left and opposites to the right.' },
    { name: 'Encyclopedia', gives: 'Where it belongs', detail: 'The path down to it from the root of knowledge, and the tree of concepts that grows out of it.' },
  ];

  const SEEDS: string[] = ['photosynthesis', 'justice', 'tree (computer science)', 'jazz', 'entropy'];
</script>

<section class="explainer">
  <h2>A dictionary, a thesaurus, and an encyclopedia, in one entry.</h2>
  <p class="lead">
    Type a concept and an AI grows its entry: not only a definition, but its place among every idea around it.
    Copy the result as markdown and transplant it into your own garden.
  </p>
  <ul class="parts">
    {#each PARTS as part}
      <li>
        <span class="name">{part.name}</span>
        <strong>{part.gives}</strong>
        <span class="detail">{part.detail}</span>
      </li>
    {/each}
  </ul>
  <p class="seeds">
    <span>Try</span>
    {#each SEEDS as seed}
      <button on:click={() => dispatch('grow', seed)}>{seed}</button>
    {/each}
  </p>
  <p class="sample">
    Growing needs an API key from any of the providers in the options.
    <button on:click={() => dispatch('sample')}>See a sample entry</button> without one.
  </p>
</section>

<style>
  .explainer {
    max-width: 60rem;
    margin: auto;
    padding: 1rem 0 2rem;
    color: var(--text-color);
  }

  h2 {
    margin: 0 0 0.5rem;
    font-size: clamp(1.3rem, 2.6vw, 1.9rem);
    font-weight: 600;
    line-height: 1.25;
    text-wrap: balance;
  }

  .lead {
    max-width: 44rem;
    margin: 0 0 1.5rem;
    color: var(--accent-text-color);
    line-height: 1.55;
  }

  .parts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 0.75rem;
    margin: 0 0 1.5rem;
    padding: 0;
    list-style: none;
  }

  .parts li {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.9rem 1rem;
    border: 1px solid var(--border-color);
    border-radius: 0.75rem;
    background: var(--box-background);
  }

  .name {
    color: var(--link-color);
    font-size: 0.8rem;
    font-weight: 600;
  }

  .detail {
    color: var(--accent-text-color);
    font-size: 0.9rem;
    line-height: 1.45;
  }

  .seeds {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    margin: 0;
    color: var(--accent-text-color);
    font-size: 0.9rem;
  }

  .seeds button {
    padding: 0.25rem 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: var(--textbox-color);
    color: var(--link-color);
    cursor: pointer;
  }

  .sample { margin: 1rem 0 0; color: var(--accent-text-color); font-size: 0.9rem; }
  .sample button { padding: 0; border: none; background: none; color: var(--link-color); cursor: pointer; text-decoration: underline; }

  .seeds button:hover { border-color: var(--border-accent); color: var(--hover-color); }
</style>
