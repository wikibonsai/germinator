import type { Writable } from 'svelte/store';
import type { OptMkdn } from './types';
import type { Provider } from '$lib/llm/providers';
import { derived, writable } from 'svelte/store';
import { DEFAULT_PROVIDER, modelOf, providerOf, PROVIDERS } from '$lib/llm/providers';
import { extractTldr } from './attr';


// api

export interface LLMChoice {
  provider: string;
  /** by provider */
  models: Record<string, string>;
  apiKeys: Record<string, string>;
}

function llmDefaults(): LLMChoice {
  return {
    provider: DEFAULT_PROVIDER,
    models: Object.fromEntries(PROVIDERS.map((p: Provider): [string, string] => [p.id, p.defaultModel])),
    apiKeys: Object.fromEntries(PROVIDERS.map((p: Provider): [string, string] => [p.id, ''])),
  };
}

export const llm: Writable<LLMChoice> = writable(llmDefaults());

// colors

export const isDark: Writable<boolean> = writable(false);
export const theme: Writable<string> = writable('light');

// markdown format

export const isMarkdown: Writable<boolean> = writable(true);
export const mkdnFrmt: Writable<OptMkdn> = writable({
  // tree
  indentKind: '',
  textKind: '',
  caseKind: '',
  whiteSpaceKind: '',
  // attrs
  attrKind: '',
});

// options

export function initOpts(): void {
  // a saved provider or model that is no longer offered gives way to the default
  const choice: LLMChoice = llmDefaults();
  choice.provider = providerOf(localStorage.getItem('provider') ?? '')?.id ?? DEFAULT_PROVIDER;
  for (const p of PROVIDERS) {
    choice.models[p.id] = modelOf(p, localStorage.getItem('model-' + p.id) ?? '')?.id ?? p.defaultModel;
    choice.apiKeys[p.id] = localStorage.getItem('api-key-' + p.id) ?? '';
  }
  llm.set(choice);
  // mkdn format options
  mkdnFrmt.update(currentMkdnFrmt => ({
    ...currentMkdnFrmt,
    indentKind: localStorage.getItem('indent') || '2 spaces',
    textKind: localStorage.getItem('text') || '[[wikitext]]',
    caseKind: localStorage.getItem('case') || 'lower',
    whiteSpaceKind: localStorage.getItem('whitespace') || 'kabob-space',
    attrKind: localStorage.getItem('attrs') || 'caml'
  }));
}

// user input

export const userConcept: Writable<string> = writable('');

// result

export const resultMkdn: Writable<Record<string, string>> = writable({
  all: '',
  ancestors: '',
  descendants: '',
  atom: '',
});
export const resultMkdnTLDR = derived(
  resultMkdn,
  $resultMkdn => $resultMkdn.atom ? extractTldr($resultMkdn.atom) : ''
);

export function resetMkdnResult(): void {
  resultMkdn.update(() => ({
    all: '',
    ancestors: '',
    descendants: '',
    atom: '',
  }));
}
