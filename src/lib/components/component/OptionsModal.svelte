<script lang='ts'>
  import type { Provider } from '$lib/llm/providers';
  import { providerOf, PROVIDERS } from '$lib/llm/providers';
  import { portal } from '$lib/util/func';
  import { llm, mkdnFrmt } from '$lib/util/store';

  export let isOpen: boolean = false;

  // Markdown formatting options
  interface FormatOption {
    value: string;
    label?: string;
  }

  interface FormatConfig {
    name: string;
    key: string;
    options: FormatOption[];
    defaultValue: string;
  }

  const markdownFormats: FormatConfig[] = [
    {
      name: "Indent",
      key: "indentKind",
      defaultValue: "2 spaces",
      options: [
        { value: "2 spaces" },
        { value: "4 spaces" },
        { value: "1 tab" },
      ]
    },
    {
      name: "Wiki",
      key: "textKind",
      defaultValue: "[[wikitext]]",
      options: [
        { value: "plain-text" },
        { value: "[[wikitext]]" },
      ]
    },
    {
      name: "Case",
      key: "caseKind",
      defaultValue: "lower",
      options: [
        { value: "upper", label: "Upper Case" },
        { value: "lower", label: "lower case" },
      ]
    },
    {
      name: "Whitespace",
      key: "whiteSpaceKind",
      defaultValue: "kabob-space",
      options: [
        { value: "white space" },
        { value: "kabob-space" },
        { value: "snake_space" },
      ]
    },
    {
      name: "Attributes",
      key: "attrKind",
      defaultValue: "caml",
      options: [
        { value: "caml", label: "CAML" },
        { value: "yaml", label: "YAML" },
      ]
    }
  ];

  let activeTab = 'markdown';

  let picked: Provider;
  $: picked = providerOf($llm.provider) ?? PROVIDERS[0];

  // modal

  function closeModal(): void {
    isOpen = false;
  }

  function toggleModal(): void {
    isOpen = !isOpen;
  }

  function saveOpts(): void {
    // llm
    localStorage.setItem('provider', $llm.provider);
    for (const p of PROVIDERS) {
      localStorage.setItem('model-' + p.id, $llm.models[p.id]);
      localStorage.setItem('api-key-' + p.id, $llm.apiKeys[p.id]);
    }

    // mkdn
    markdownFormats.forEach(format => {
      localStorage.setItem(format.key.replace('Kind', ''), $mkdnFrmt[format.key]);
    });
    // console.debug('updated mkdn formatting: ', $mkdnFrmt, $mkdnFrmt.indentKind, $mkdnFrmt.textKind, $mkdnFrmt.caseKind, $mkdnFrmt.whiteSpaceKind);
    toggleModal();
  };

  function handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && isOpen) {
      toggleModal();
    }
  }

  // tabs

  function setActiveTab(tab: string) {
    activeTab = tab;
  }
</script>


<svelte:window on:keydown={handleKeydown} />

<div use:portal class="modal" class:modal-open={isOpen}>
  <div class="modal-overlay"></div>
  <div class="modal-content">
    <button class="modal-close" on:click={closeModal}>
      <svg class="btn-close" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">
        <path d="M16.292 2.292l-1.584-1.584-6.708 6.708-6.708-6.708-1.584 1.584 6.708 6.708-6.708 6.708 1.584 1.584 6.708-6.708 6.708 6.708 1.584-1.584-6.708-6.708z"></path>
      </svg>
    </button>
    <p class="modal-title">Options</p>
    <div class="modal-body">
      <div class="tabs">
        <button 
          class="tab-button"
          class:active={activeTab === 'markdown'}
          on:click={() => setActiveTab('markdown')}>
          Markdown Formatting
        </button>
        <button 
          class="tab-button"
          class:active={activeTab === 'llm'}
          on:click={() => setActiveTab('llm')}>
          LLM Models
        </button>
      </div>
      {#if activeTab === 'markdown'}
        <form class="dropdown-container">
          {#each markdownFormats as format}
            <div class="dropdown-label">
              <span>{format.name}</span>
              <select id="{format.key}Select" bind:value={$mkdnFrmt[format.key]}>
                {#each format.options as option}
                  <option value={option.value}>{option.label || option.value}</option>
                {/each}
              </select>
            </div>
          {/each}
        </form>
      {:else if activeTab === 'llm'}
        <form class="dropdown-container">
          <div class="dropdown-label">
            <span>Provider</span>
            <select id="providerSelect" bind:value={$llm.provider}>
              {#each PROVIDERS as provider}
                <option value={provider.id}>{provider.name}</option>
              {/each}
            </select>
          </div>
          <div class="dropdown-label">
            <span>Model</span>
            <select id="modelSelect" bind:value={$llm.models[picked.id]}>
              {#each picked.models as model}
                <option value={model.id}>{model.label}</option>
              {/each}
            </select>
          </div>
          <div class="dropdown-label">
            <span>API key</span>
            {#key picked.id}
              <input id="apiKey"
                     type="password"
                     autocomplete="off"
                     placeholder="Your {picked.name} API key"
                     bind:value={$llm.apiKeys[picked.id]} />
            {/key}
          </div>
          <p class="note">
            <a href={picked.keyUrl} target="_blank" rel="noreferrer">Get a key from {picked.name}.</a>
            It is kept in this browser and sent through this site's server to {picked.name} with each concept.
            Putting API keys in boxes is generally a bad idea: make one for this, and revoke it after.
          </p>
        </form>
      {/if}
    </div>
    <div class="modal-footer">
      <button class="modal-button" on:click={saveOpts}>
        Save
      </button>
    </div>
  </div>
</div>

<style>
  input {
    flex-grow: 1;
    padding: 0.5rem;
    background-color: var(--box-background);
    color: var(--text-color);
    border: 1px solid var(--border-color);
    border-radius: 0.25rem;
  }

  select {
    flex-grow: 1;
    padding: 0.5rem;
    background-color: var(--box-background);
    color: var(--text-color);
    border: 1px solid var(--border-color);
    border-radius: 0.25rem;
  }

  .note {
    max-width: 26rem;
    color: var(--accent-text-color);
    font-size: 0.8rem;
  }

  /* modal */

  .modal {
    position: fixed;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 500;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.25s ease;
  }

  .modal-content {
    display: flex;
    flex-direction: column;
    background-color: var(--background-color);
    padding: 1.5rem;
    border-radius: 0.5rem;
    position: relative;
    max-width: 90%;
    max-height: 90%;
    overflow-y: auto;
  }

  .modal-close {
    position: absolute;
    top: 1rem;
    left: 1rem;
    z-index: 500;
    background-color: transparent;
    border: none;
    cursor: pointer;
  }

  .modal-title {
    text-align: center;
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 1rem;
  }

  .modal-body {
    display: flex;
    flex-direction: column;
    margin-bottom: 1rem;
  }

  .modal-open {
    opacity: 1;
    pointer-events: auto;
  }

  .modal-overlay {
    position: absolute;
    width: 100%;
    height: 100%;
    background-color: #1f2937;
    opacity: 0.5;
  }

  .modal-footer {
    display: flex;
    justify-content: flex-end;
    text-align: center;
  }

  .modal-button {
    background-color: var(--btn-color);
    color: white;
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 0.25rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }

  .modal-button:hover {
    background-color: var(--hover-color);
  }

  /* dropdown */

  .dropdown-container {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .dropdown-label {
    display: flex;
    align-items: center;
    margin-bottom: 0.5rem;
  }

  .dropdown-label span {
    margin-right: 1rem;
    min-width: 80px;
  }

  .dropdown-label-info {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.5rem;
  }

  /* tabs */

  .tabs {
    display: flex;
    border-bottom: 1px solid var(--border-color);
    margin-bottom: 1rem;
  }

  .tab-button {
    background: none;
    color: var(--text-color);
    border-color: var(--accent-color-dark);
    border: 1px solid var(--accent-color-dark);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
    margin: 0 0.25rem;
    border-radius: 0.25rem;
    cursor: pointer;
    opacity: 0.7;
    transition: opacity 0.3s ease;
  }

  .tab-button:hover {
    opacity: 1;
    border: 1px solid var(--hover-color);
    border-radius: 0.5rem;
  }

  .tab-button.active {
    opacity: 1;
    border: 1px solid var(--accent-color-light);
    border-radius: 0.5rem;
    /* border-bottom: 2px solid var(--accent-color); */
  }

  .tab-button.active:hover {
    border: 1px solid var(--hover-color);
    border-radius: 0.5rem;
  }
</style>
