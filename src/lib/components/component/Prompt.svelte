<script lang='ts'>
  import type { EventDispatcher } from 'svelte';
  import { createEventDispatcher, onMount } from 'svelte';
  import { SEPARATOR, SEPARATOR_SHORT } from '$lib/util/const';
  import { llm, mkdnFrmt, resetMkdnResult, resultMkdn, userConcept } from '$lib/util/store';


  export let text: string = '';

  const dispatch: EventDispatcher<any> = createEventDispatcher();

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
      $userConcept = text;
      goai();
    }
  });

  export function grow(concept: string): void {
    $userConcept = concept;
    goai();
  }

  async function goai() {
    if (busy || $userConcept.trim() === '') return;
    busy = true;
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
          userMessage: $userConcept,
          opts: {
            provider: $llm.provider,
            model: $llm.models[$llm.provider],
            apiKey: $llm.apiKeys[$llm.provider],
            mkdn: {
              indent: $mkdnFrmt.indentKind,
              text: $mkdnFrmt.textKind,
              case: $mkdnFrmt.caseKind,
              whitespace: $mkdnFrmt.whiteSpaceKind,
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
      // console.debug('result string: ', result);
      // console.debug('result array: ', results);
      $resultMkdn.all = result.replace(/```/g, '')
                              .replace(new RegExp(SEPARATOR_SHORT, 'g'), '\n\n')
                              .trim();
      $resultMkdn.ancestors = results[0] ? results[0].trim() : '';
      $resultMkdn.atom = results[1] ? results[1].trim() : '';
      $resultMkdn.descendants = results[2] ? results[2].trim() : '';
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
