// courtesy: https://github.com/tldraw/make-real-starter

import type { Model, Provider } from './providers';
import type { LLMRequest } from './request';
import type { MkdnOpts } from '../util/prompt';
import { modelOf, providerOf } from './providers';
import { buildRequest, readAnswer, readError } from './request';
import { formatPrompt, IGNORE_LAZY, PEPTALK, SYSTEM_PROMPT, TAKE_TIME } from '../util/prompt';

export interface GerminateOpts {
  provider: string;
  model: string;
  apiKey: string;
  mkdn: MkdnOpts;
}

/** an error whose message is meant for the user */
export class UserError extends Error {}

export async function germinate(concept: string, opts: GerminateOpts): Promise<string> {
  const provider: Provider | undefined = providerOf(opts.provider);
  if (!provider) throw new UserError('Pick a provider in the options.');
  const model: Model | undefined = modelOf(provider, opts.model);
  if (!model) throw new UserError(`Pick one of ${provider.name}'s models in the options.`);
  if (!opts.apiKey) throw new UserError(`Add an API key for ${provider.name} in the options.`);
  const system: string = SYSTEM_PROMPT + formatPrompt(opts.mkdn) + IGNORE_LAZY + TAKE_TIME + PEPTALK;
  const request: LLMRequest = buildRequest(provider, model, opts.apiKey, system, concept);
  let response: Response;
  try {
    response = await fetch(request.url, { method: 'POST', headers: request.headers, body: JSON.stringify(request.body) });
  } catch (e) {
    throw new UserError(`Could not reach ${provider.name}: ${(e as Error).message}`);
  }
  let payload: any;
  try {
    payload = await response.json();
  } catch (e) {
    throw new UserError(`${provider.name} sent something unreadable (status ${response.status}): ${(e as Error).message}`);
  }
  if (!response.ok) throw new UserError(`${provider.name}: ${readError(payload, response.status)}`);
  try {
    return readAnswer(provider, payload);
  } catch (e) {
    throw new UserError((e as Error).message);
  }
}
