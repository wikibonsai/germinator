<script lang='ts'>
  import type { Provider } from '$lib/llm/providers';
  import type { EventDispatcher } from 'svelte';
  import { createEventDispatcher, onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { spoken } from '@wikibonsai/markgraphs/markdown';
  import { READY } from '$lib/data/ready';
  import { modelOf, providerOf } from '$lib/llm/providers';
  import { ROUTE_ROOT, SEPARATOR_SHORT } from '$lib/util/const';
  import { llm, mkdnFrmt, resetMkdnResult, resultMkdn, userConcept } from '$lib/util/store';


  export let text: string = '';

  interface PromptEvents {
    failed: string;
    loading: boolean;
  }
  const dispatch: EventDispatcher<PromptEvents> = createEventDispatcher<PromptEvents>();

  const placeholders = [
    'tree (art)',
    'tree (botany)',
    'tree (chemistry)',
    'tree (computer science)',
    'tree (engineering)',
    'tree (game theory)',
    'tree (genealogy)',
    'tree (genetics)',
    'tree (linguistics)',
    'tree (mathematics)',
    'tree (mythology)',
    'tree (phylogenetics)',
  ];
  let placeholder: string;
  let busy: boolean = false;

  onMount(async () => {
    placeholder = placeholders[Math.floor(Math.random() * placeholders.length)];
    if (text.length > 0) {
      grow(text);
    }
  });

  // the entries grown so far, by concept in lower case: going back to one does not ask for it again
  const grown: Map<string, Record<string, string>> = new Map(READY.map((r): [string, Record<string, string>] => [r.concept.toLowerCase(), r.markdown]));

  export function grow(concept: string): void {
    const name: string = spoken(concept);
    $userConcept = name;
    const had: Record<string, string> | undefined = grown.get(name.toLowerCase());
    if (!had) { goai(); return; }
    dispatch('failed', '');
    $resultMkdn = had;
    visit(name);
  }

  /** the browser went to another entry, or back to the start */
  export function show(concept: string): void {
    if (concept !== '') { grow(concept); return; }
    $userConcept = '';
    resetMkdnResult();
  }

  // each entry its own address, so back and forward walk the concepts
  function visit(concept: string): void {
    if (new URL(location.href).searchParams.get('query') === concept) return;
    goto(resolve(`${ROUTE_ROOT}?query=${encodeURIComponent(concept)}`), { keepFocus: true, noScroll: true })
      .catch((e: Error): void => { dispatch('failed', e.message); });
  }

  async function goai() {
    if (busy || $userConcept.trim() === '') return;
    busy = true;
    const concept: string = $userConcept.trim();
    const provider: Provider | undefined = providerOf($llm.provider);
    const grownBy: string = provider ? modelOf(provider, $llm.models[provider.id])?.label ?? '' : '';
    dispatch('loading', true);
    dispatch('failed', '');
    resetMkdnResult();
    try {
      const response = await fetch('/llm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userMessage: concept,
          opts: {
            provider: $llm.provider,
            model: $llm.models[$llm.provider],
            apiKey: $llm.apiKeys[$llm.provider].trim(),
            mkdn: {
              indent: $mkdnFrmt.indentKind,
              text: $mkdnFrmt.textKind,
              case: $mkdnFrmt.caseKind,
              attrs: $mkdnFrmt.attrKind,
            },
          },
        }),
      });
      if (!response.ok) {
        const failed: { error?: string } = await response.json().catch((): { error?: string } => ({})); // a proxy's error page is not json
        throw new Error(failed.error ?? response.statusText);
      }
      const { result } = await response.json();
      const results: string[] = result.replace(/```/g, '')
        .split(SEPARATOR_SHORT);
      const next: Record<string, string> = { concept, grownBy, all: '', ancestors: '', atom: '', descendants: '' };
      next.all = result.replace(/```/g, '')
                              .replace(new RegExp(SEPARATOR_SHORT, 'g'), '\n\n')
                              .trim();
      next.ancestors = results[0] ? results[0].trim() : '';
      next.atom = results[1] ? results[1].trim() : '';
      next.descendants = results[2] ? results[2].trim() : '';
      $resultMkdn = next;
      grown.set(concept.toLowerCase(), next);
      visit(concept);
    } catch (e) {
      console.error('Problem getting result from LLM:', e);
      dispatch('failed', (e as Error).message);
    } finally {
      busy = false;
      dispatch('loading', false);
    }
  }

</script>

<form class="prompt-container" on:submit|preventDefault={goai}>
  <input
    id="input"
    type="text"
    aria-label="concept"
    autocomplete="off"
    {placeholder}
    class="input"
    bind:value={$userConcept}>
  <button id="growButton" class="btn" disabled={busy}>Grow</button>
</form>

<style>
  .prompt-container {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
    max-width: 40rem;
  }

  .input {
    flex: 1;
    min-width: 0;
    box-sizing: border-box;
    padding: 0.4rem 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: 0.6rem;
    background-color: var(--textbox-color);
    color: var(--text-color);
  }

  .input::placeholder { color: var(--accent-text-color); }

  .input:focus {
    outline: 2px solid var(--hover-color);
    outline-offset: -1px;
  }

  .btn {
    margin: 0;
    padding: 0.4rem 1rem;
    border-radius: 0.6rem;
    font-weight: 600;
  }

  .btn:disabled { opacity: 0.6; }
</style>
