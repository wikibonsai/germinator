<script lang='ts'>
  import KeyBox from './KeyBox.svelte';

  // what the germinator is, shown until a concept is grown

  interface Part { name: string; gives: string; detail: string }

  const PARTS: Part[] = [
    { name: 'Dictionary', gives: 'What it means', detail: 'A short definition, and the other names the concept goes by.' },
    { name: 'Thesaurus', gives: 'What it sits beside', detail: 'Broader ideas above it, narrower ones below, opposites to the left and like ideas to the right.' },
    { name: 'Encyclopedia', gives: 'Where it belongs', detail: 'The path down to it from the root of knowledge, and the tree of concepts that grows out of it.' },
  ];
</script>

<section class="explainer">
  <h2>A dictionary, a thesaurus, and an encyclopedia, in one entry.</h2>
  <p class="lead">
    Pick a ready-made entry above, or type a concept and an AI grows its entry: not only a definition, but its place among every idea around it.
    Copy the result as markdown and transplant it into your own garden.
  </p>
  <KeyBox />
  <ul class="parts">
    {#each PARTS as part (part.name)}
      <li>
        <span class="name">{part.name}</span>
        <strong>{part.gives}</strong>
        <span class="detail">{part.detail}</span>
      </li>
    {/each}
  </ul>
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
</style>
