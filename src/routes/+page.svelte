<script lang='ts'>
  import type { PageData } from './$types'
  import type { Case } from '@wikibonsai/twine-utils';
  import type { Entry } from '@wikibonsai/markgraphs/markdown';
  import { afterNavigate } from '$app/navigation';
  import { browser } from '$app/environment';
  import { readCase, recase } from '$lib/entry/case';
  import { spoken } from '@wikibonsai/markgraphs/markdown';
  import { readEntry } from '$lib/entry/entry';
  import { initOpts, isMarkdown, mkdnFrmt, resultMkdn } from '$lib/util/store';
  import BranchMap from '$lib/components/component/BranchMap.svelte'
  import Explainer from '$lib/components/component/Explainer.svelte';
  import Loader from "$lib/components/element/Loader.svelte";
  import Logo from '$lib/components/element/Logo.svelte';
  import Prompt from "$lib/components/component/Prompt.svelte";
  import ReadyTabs from '$lib/components/component/ReadyTabs.svelte';
  import Theme from '$lib/components/element/Theme.svelte';
  import ToolBar from "$lib/components/component/ToolBar.svelte";
  import TreeMap from '$lib/components/component/TreeMap.svelte';
  import WordAtomMap from '$lib/components/component/WordAtomMap.svelte';

  export let data: PageData;

  // before the prompt mounts: a ?query= grows at once, with the saved options
  if (browser) initOpts();

  let prompt: Prompt;
  let loadingGerm: boolean = false;
  let problem: string = '';

  // the concept the entry on the page is for: the prompt may already hold another
  $: grown = spoken($resultMkdn.concept);
  // the markdown wears the case option; the pictures keep the plain names
  let caseOption: Case;
  $: caseOption = readCase($mkdnFrmt.caseKind);
  $: read = readAtom($resultMkdn.atom);

  afterNavigate(({ type, to }): void => {
    if (type === 'popstate') prompt.show(to?.url.searchParams.get('query') ?? '');
  });

  // an atom that does not parse is still shown as its markdown
  function readAtom(markdown: string): { entry: Entry | null; why: string } {
    try {
      return { entry: readEntry(markdown), why: '' };
    } catch (e) {
      return { entry: null, why: (e as Error).message };
    }
  }
</script>

<header>
  <Logo size="small" />
  <h1>Germinator</h1>
  <Prompt bind:this={prompt} bind:text={data.query}
          on:loading={(e) => loadingGerm = e.detail}
          on:failed={(e) => problem = e.detail} />
  <div class="tools">
    <ToolBar />
    <Theme />
  </div>
</header>

<ReadyTabs on:grow={(e) => { if (!loadingGerm) prompt.grow(e.detail); }} />

<main>
  {#if problem !== ''}
    <p class="problem" role="alert">{problem}</p>
  {/if}
  {#if loadingGerm}
    <div class="wait"><Loader /></div>
  {:else if $resultMkdn.all === ''}
    <Explainer />
  {:else if $isMarkdown}
    <div id="result" class="markdown">
      <pre class="panel">{recase($resultMkdn.ancestors, caseOption)}</pre>
      <pre class="panel">{recase($resultMkdn.atom, caseOption)}</pre>
      <pre class="panel">{recase($resultMkdn.descendants, caseOption)}</pre>
    </div>
  {:else}
    <div id="result" class="entry">
      <section class="panel word">
        <BranchMap markdown={$resultMkdn.ancestors} on:grow={(e) => prompt.grow(e.detail)} />
        <h2>{read.entry?.title || grown}</h2>
        {#if read.entry?.tldr}<p class="tldr">{read.entry.tldr}</p>{/if}
        <div class="atom">
          {#if read.entry}
            <WordAtomMap entry={read.entry} title={grown} on:grow={(e) => prompt.grow(e.detail)} />
          {:else}
            <p class="problem">This atom could not be read ({read.why}):</p>
            <pre>{$resultMkdn.atom}</pre>
          {/if}
        </div>
      </section>
      <section class="panel tree">
        <TreeMap markdown={$resultMkdn.descendants} on:grow={(e) => prompt.grow(e.detail)} />
        {#if $resultMkdn.grownBy}<p class="made">grown by {$resultMkdn.grownBy}</p>{/if}
      </section>
    </div>
  {/if}
</main>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 2;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.75rem;
    padding: 0.5rem 1rem;
    border-bottom: 1px solid var(--border-color);
    background: color-mix(in srgb, var(--wb-brand-bg) 82%, transparent);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }

  h1 {
    margin: 0 0.5rem 0 0;
    color: var(--text-color);
    font-size: 1.15rem;
    font-weight: 600;
  }

  .tools {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-left: auto;
  }

  main {
    box-sizing: border-box;
    padding: 0.75rem 1rem;
  }

  .entry {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0.75rem;
  }

  .panel {
    box-sizing: border-box;
    min-width: 0;
    margin: 0;
    padding: 0.9rem 1rem;
    border: 1px solid var(--border-color);
    border-radius: 0.9rem;
    background: var(--box-background);
    color: var(--text-color);
  }

  .word, .tree {
    display: flex;
    flex-direction: column;
  }

  h2 {
    margin: 0.9rem 0 0.4rem;
    font-size: 1.6rem;
    font-weight: 600;
    line-height: 1.2;
  }

  .tldr {
    max-width: 65ch;
    margin: 0.35rem 0 0;
    line-height: 1.5;
  }

  .atom {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: center;
    min-height: 0;
    margin-top: 0.75rem;
  }

  .tree { position: relative; }

  /* level with the tree's zoom buttons, at the other end */
  .made {
    position: absolute;
    left: 1rem;
    bottom: 0.9rem;
    display: flex;
    align-items: center;
    height: 1.9rem;
    margin: 0;
    color: var(--accent-text-color);
    font-size: 0.7rem;
    pointer-events: none;
  }

  .markdown {
    display: grid;
    gap: 0.75rem;
    max-width: 60rem;
    margin: 0 auto;
  }

  pre {
    font-size: 0.85rem;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .problem {
    margin: 0 0 0.75rem;
    padding: 0.5rem 0.9rem;
    border: 1px solid #c0563a;
    border-radius: 0.6rem;
    color: var(--text-color);
    overflow-wrap: anywhere;
  }

  .wait {
    position: relative;
    display: grid;
    place-items: center;
    min-height: 60vh;
  }

  /* a wide window holds the whole entry at once: the word beside its tree */
  @media (min-width: 1000px) {
    .entry {
      grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
      height: calc(100vh - 7.4rem);
      min-height: 34rem;
    }

    .word { overflow: auto; }
    .tree { min-height: 0; }
  }

  @media (max-width: 999px) {
    .tree { height: 70vh; }
  }

  @media (max-width: 767px) {
    h1 { display: none; }
    header :global(.prompt-container) { order: 3; flex-basis: 100%; max-width: none; }
  }
</style>
