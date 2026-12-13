import { afterEach, describe, expect, it, vi } from 'vitest';
import type { MkdnOpts } from '../../../src/lib/util/prompt';
import type { Provider } from '../../../src/lib/llm/providers';
import type { LLMRequest } from '../../../src/lib/llm/request';
import { germinate, UserError } from '../../../src/lib/llm/ai';
import { DEFAULT_PROVIDER, modelOf, providerOf, PROVIDERS } from '../../../src/lib/llm/providers';
import { buildRequest, readAnswer, readError } from '../../../src/lib/llm/request';

const get = (id: string): Provider => providerOf(id) as Provider;
const MKDN: MkdnOpts = { text: '[[wikitext]]', case: 'kebab-case', indent: '2 spaces', attrs: 'caml' };
const opts = { provider: 'openai', model: 'gpt-6.2-sol', apiKey: 'k', mkdn: MKDN };

describe('providers', () => {

  it('the default exists', () => expect(get(DEFAULT_PROVIDER)).toBeDefined());
  for (const p of PROVIDERS) {
    it(`${p.name}: its default is one of its models, each listed once`, () => {
      expect(modelOf(p, p.defaultModel)).toBeDefined();
      expect(new Set(p.models.map((m): string => m.id)).size).toBe(p.models.length);
    });

    it(`${p.name}: no temperature, its own cap field`, () => {
      const r: LLMRequest = buildRequest(p, p.models[0], 'k', 's', 'u');
      expect(r.body).not.toHaveProperty('temperature');
      expect(r.body[p.cap.field]).toBe(p.cap.tokens);
      expect(Object.keys(r.body).filter((k: string): boolean => k.startsWith('max_'))).toEqual([p.cap.field]);
    });
  }

});

describe('buildRequest', () => {

  it('anthropic', () => {
    const r: LLMRequest = buildRequest(get('anthropic'), { id: 'm', label: '' }, 'k', 's', 'u');
    expect(r.headers['x-api-key']).toBe('k');
    expect(r.body).toMatchObject({ system: 's', messages: [{ role: 'user', content: 'u' }], output_config: { effort: 'low' } });
  });

  it('openai', () => {
    const r: LLMRequest = buildRequest(get('openai'), { id: 'm', label: '' }, 'k', 's', 'u');
    expect(r.headers.Authorization).toBe('Bearer k');
    expect(r.body.reasoning_effort).toBe('low');
  });

  it('a model that takes no effort is sent none', () => {
    expect(buildRequest(get('mistral'), { id: 'm', label: '', effort: false }, 'k', 's', 'u').body).not.toHaveProperty('reasoning_effort');
  });

});

describe('readAnswer', () => {

  const oa = (content: unknown, finish_reason: string = 'stop'): unknown => ({ choices: [{ message: { content }, finish_reason }] });
  it('anthropic, past a thinking block', () => {
    expect(readAnswer(get('anthropic'), { content: [{ type: 'thinking', thinking: 'h' }, { type: 'text', text: 'a' }, { type: 'text', text: 'b' }] })).toBe('ab');
  });

  it('openai', () => expect(readAnswer(get('openai'), oa('a'))).toBe('a'));

  it('mistral\'s chunks', () => expect(readAnswer(get('mistral'), oa([{ type: 'thinking' }, { type: 'text', text: 'a' }]))).toBe('a'));
  const bad: [string, string, unknown, RegExp][] = [
    ['cut off', 'openai', oa('a', 'length'), /cut off/],
    ['cut off (anthropic)', 'anthropic', { stop_reason: 'max_tokens', content: [] }, /cut off/],
    ['refused', 'anthropic', { stop_reason: 'refusal', content: [] }, /declined/],
    ['empty', 'openai', oa(''), /empty/],
    ['shapeless', 'openai', {}, /empty/],
    ['null', 'openai', null, /empty/],
  ];
  for (const [name, id, payload, why] of bad) it(`throws: ${name}`, () => expect(() => readAnswer(get(id), payload)).toThrow(why));

});

describe('readError', () => {

  const cases: [string, unknown, string][] = [
    ['nested', { error: { message: 'm' } }, 'm'], ['flat', { error: 'm' }, 'm'], ['message', { message: 'm' }, 'm'],
    ['gemini\'s list', [{ error: { message: 'm' } }], 'm'], ['none', {}, 'status 500'], ['null', null, 'status 500'],
  ];
  for (const [name, payload, text] of cases) it(name, () => expect(readError(payload, 500)).toBe(text));

});

describe('germinate', () => {

  afterEach((): void => { vi.unstubAllGlobals(); });
  const answer = (body: string, status: number): void => {
    vi.stubGlobal('fetch', vi.fn(async (): Promise<Response> => new Response(body, { status })));
  };
  it('answers', async () => {
    answer(JSON.stringify({ choices: [{ message: { content: 'hi' } }] }), 200);
    expect(await germinate('x', opts)).toBe('hi');
  });

  it('unknown provider', () => expect(germinate('x', { ...opts, provider: 'nope' })).rejects.toThrow(UserError));

  it('unknown model', () => expect(germinate('x', { ...opts, model: 'gpt-4o' })).rejects.toThrow(/models/));

  it('no key', () => expect(germinate('x', { ...opts, apiKey: '' })).rejects.toThrow(/API key/));

  it('the provider\'s error', async () => {
    answer(JSON.stringify({ error: { message: 'bad key' } }), 401);
    await expect(germinate('x', opts)).rejects.toThrow('OpenAI: bad key');
  });

  it('not json', async () => {
    answer('<html>', 502);
    await expect(germinate('x', opts)).rejects.toThrow(/502/);
  });

  it('unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn(async (): Promise<Response> => { throw new Error('offline'); }));
    await expect(germinate('x', opts)).rejects.toThrow(/offline/);
  });

});
