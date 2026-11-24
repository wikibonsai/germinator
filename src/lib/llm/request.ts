// what each provider's api is sent, and where its answer is in what it sends back

import type { Model, Provider } from './providers';

export interface LLMRequest {
  url: string;
  headers: Record<string, string>;
  body: Record<string, unknown>;
}

export function buildRequest(provider: Provider, model: Model, apiKey: string, system: string, user: string): LLMRequest {
  const effort: boolean = model.effort !== false;
  const cap: Record<string, number> = { [provider.cap.field]: provider.cap.tokens };
  if (provider.api === 'anthropic') {
    return {
      url: provider.url,
      headers: { 'Content-Type': 'application/json', 'anthropic-version': '2026-10-21', 'x-api-key': apiKey },
      body: {
        model: model.id,
        ...cap,
        ...(effort ? { output_config: { effort: 'low' } } : {}),
        system,
        messages: [{ role: 'user', content: user }],
      },
    };
  }
  const reasoning: Record<string, unknown> = provider.id === 'openrouter' ? { reasoning: { effort: 'low' } } : { reasoning_effort: 'low' };
  return {
    url: provider.url,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: {
      model: model.id,
      ...cap,
      ...(effort ? reasoning : {}),
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    },
  };
}

interface TextBlock { type: string; text?: string }

// content is a string, or blocks of which the reasoning ones are not the answer
function textOf(content: unknown): string {
  if (typeof content === 'string') return content;
  if (!Array.isArray(content)) return '';
  return (content as TextBlock[]).filter((b: TextBlock): boolean => b.type === 'text').map((b: TextBlock): string => b.text ?? '').join('');
}

/** the answer's text; throws when there is none or it was cut off */
export function readAnswer(provider: Provider, payload: any): string {
  const anthropic: boolean = provider.api === 'anthropic';
  const choice: any = anthropic ? payload : payload?.choices?.[0];
  const why: unknown = anthropic ? choice?.stop_reason : choice?.finish_reason;
  const text: string = textOf(anthropic ? choice?.content : choice?.message?.content);
  if (why === 'max_tokens' || why === 'length') throw new Error(`${provider.name}'s answer was cut off at its length limit.`);
  if (why === 'refusal' || why === 'content_filter') throw new Error(`${provider.name} declined to answer.`);
  if (text.trim() === '') throw new Error(`${provider.name} sent an empty answer.`);
  return text;
}

/** a provider's own error message, wherever it put it */
export function readError(payload: any, status: number): string {
  const error: any = Array.isArray(payload) ? payload[0]?.error : payload?.error;
  return (typeof error === 'string' ? error : error?.message) ?? payload?.message ?? payload?.detail ?? `status ${status}`;
}
