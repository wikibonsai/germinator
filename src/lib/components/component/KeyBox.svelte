<script lang='ts'>
  import type { Provider } from '$lib/llm/providers';
  import { providerOf, PROVIDERS } from '$lib/llm/providers';
  import { llm, saveLLM } from '$lib/util/store';

  let picked: Provider;
  $: picked = providerOf($llm.provider) ?? PROVIDERS[0];
  $: saved = $llm.apiKeys[picked.id] !== '';
</script>

<section class="key-box">
  <div class="platforms" role="radiogroup" aria-label="AI platform">
    {#each PROVIDERS as provider (provider.id)}
      <label class:on={provider.id === picked.id}>
        <input type="radio" name="platform" value={provider.id} bind:group={$llm.provider} on:change={saveLLM} />
        {provider.name}
      </label>
    {/each}
  </div>
  {#key picked.id}
    <input class="key" type="password" autocomplete="off" spellcheck="false"
           aria-label="{picked.name} API key"
           placeholder="Paste your {picked.name} API key"
           bind:value={$llm.apiKeys[picked.id]}
           on:input={saveLLM} />
  {/key}
  <p>
    {saved ? 'Saved in this browser.' : 'Growing a new concept needs a key.'}
    <a href={picked.keyUrl} target="_blank" rel="external noreferrer">Get one from {picked.name}.</a>
    It is sent through this site's server to {picked.name} with each concept, so use one you can revoke.
  </p>
</section>

<style>
  .key-box {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    margin: 0 0 1.25rem;
    padding: 0.9rem 1rem;
    border: 1px solid var(--border-accent);
    border-radius: 0.75rem;
    background: var(--box-background);
  }

  .platforms {
    display: flex;
    flex-wrap: wrap;
    gap: 0.2rem;
    padding: 0.2rem;
    border: 1px solid var(--border-color);
    border-radius: 0.7rem;
    background: var(--textbox-color);
  }

  label {
    position: relative;
    flex: 1 0 auto;
    padding: 0.25rem 0.7rem;
    border-radius: 0.5rem;
    color: var(--accent-text-color);
    font-size: 0.85rem;
    text-align: center;
    cursor: pointer;
  }

  label:hover { color: var(--hover-color); }

  label.on {
    background: var(--accent-color-dark);
    color: var(--text-color);
    font-weight: 600;
  }

  label:focus-within { outline: 2px solid var(--hover-color); }

  label input {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  .key {
    box-sizing: border-box;
    width: 100%;
    padding: 0.45rem 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: 0.6rem;
    background: var(--textbox-color);
    color: var(--text-color);
  }

  .key::placeholder { color: var(--accent-text-color); }
  .key:focus { outline: 2px solid var(--hover-color); outline-offset: -1px; }

  p {
    margin: 0;
    color: var(--accent-text-color);
    font-size: 0.8rem;
    line-height: 1.45;
  }
</style>
