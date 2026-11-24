import type { Writable } from 'svelte/store';
import type { Provider } from '$lib/llm/providers';
import { get, writable } from 'svelte/store';
import { DEFAULT_CASE, readCase } from '$lib/entry/case';
import { DEFAULT_PROVIDER, modelOf, providerOf, PROVIDERS } from '$lib/llm/providers';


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

/** keeps the provider, the models and the keys in this browser */
export function saveLLM(): void {
  const choice: LLMChoice = get(llm);
  localStorage.setItem('provider', choice.provider);
  for (const p of PROVIDERS) {
    localStorage.setItem('model-' + p.id, choice.models[p.id]);
    localStorage.setItem('api-key-' + p.id, choice.apiKeys[p.id].trim());
  }
}

// colors

export const isDark: Writable<boolean> = writable(false);
export const theme: Writable<string> = writable('light');

// markdown format

export const isMarkdown: Writable<boolean> = writable(true);
/** the markdown options' picks, by the options box's keys */
export type MkdnPicks = Record<string, string>;

export const mkdnFrmt: Writable<MkdnPicks> = writable({
  // tree
  indentKind: '',
  textKind: '',
  caseKind: DEFAULT_CASE,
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
    caseKind: readCase(localStorage.getItem('case')),
    attrKind: localStorage.getItem('attr') || 'caml',
  }));
}

// user input

export const userConcept: Writable<string> = writable('');

// result

export const resultMkdn: Writable<Record<string, string>> = writable({
  concept: '',
  grownBy: '',
  all: '',
  ancestors: '',
  descendants: '',
  atom: '',
});

export function resetMkdnResult(): void {
  resultMkdn.update(() => ({
    concept: '',
    grownBy: '',
    all: '',
    ancestors: '',
    descendants: '',
    atom: '',
  }));
}
