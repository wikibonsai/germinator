// the LLM providers and the models the picker offers

export interface Model {
  id: string;
  label: string;
  /** false for a model that takes no reasoning effort */
  effort?: boolean;
}

export interface Provider {
  id: string;
  name: string;
  url: string;
  /** where to get a key */
  keyUrl: string;
  /** the request and response shape */
  api: 'anthropic' | 'openai';
  /** the output cap's field, and a cap that leaves room for reasoning before the answer */
  cap: { field: 'max_tokens' | 'max_completion_tokens'; tokens: number };
  /** the model picked until the user picks another */
  defaultModel: string;
  /** newest first */
  models: Model[];
}

export const PROVIDERS: Provider[] = [
  {
    id: 'anthropic', name: 'Anthropic', api: 'anthropic',
    url: 'https://api.anthropic.com/v1/messages',
    keyUrl: 'https://platform.claude.com/settings/keys',
    cap: { field: 'max_tokens', tokens: 16000 },
    defaultModel: 'claude-sonnet-5-5',
    models: [
      { id: 'claude-fable-5-2', label: 'Claude Fable 5.2' },
      { id: 'claude-opus-5-5', label: 'Claude Opus 5.5' },
      { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5' },
      { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5' },
      { id: 'claude-opus-5', label: 'Claude Opus 5' },
      { id: 'claude-sonnet-5', label: 'Claude Sonnet 5' },
    ],
  },
  {
    id: 'openai', name: 'OpenAI', api: 'openai',
    url: 'https://api.openai.com/v1/chat/completions',
    keyUrl: 'https://platform.openai.com/api-keys',
    cap: { field: 'max_completion_tokens', tokens: 25000 },
    defaultModel: 'gpt-6.2-sol',
    models: [
      { id: 'gpt-6.2-astra', label: 'GPT-6.2 Astra' },
      { id: 'gpt-6.2-sol', label: 'GPT-6.2 Sol' },
      { id: 'gpt-6.1-terra', label: 'GPT-6.1 Terra' },
      { id: 'gpt-6.1-sol', label: 'GPT-6.1 Sol' },
      { id: 'gpt-6-luna', label: 'GPT-6 Luna' },
      { id: 'gpt-5.6-sol', label: 'GPT-5.6 Sol' },
    ],
  },
  {
    id: 'google', name: 'Google', api: 'openai',
    url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    keyUrl: 'https://aistudio.google.com/apikey',
    cap: { field: 'max_completion_tokens', tokens: 24000 },
    defaultModel: 'gemini-4-hydrogen',
    models: [
      { id: 'gemini-4-neon', label: 'Gemini 4 Neon' },
      { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen' },
      { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon' },
      { id: 'gemini-4-argon', label: 'Gemini 4 Argon' },
      { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash' },
      { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite' },
    ],
  },
  {
    id: 'xai', name: 'xAI', api: 'openai',
    url: 'https://api.x.ai/v1/chat/completions',
    keyUrl: 'https://console.x.ai/team/default/api-keys',
    cap: { field: 'max_completion_tokens', tokens: 16000 },
    defaultModel: 'grok-4.7',
    models: [
      { id: 'grok-4.7', label: 'Grok 4.7' },
      { id: 'grok-4.6', label: 'Grok 4.6' },
      { id: 'grok-4.5', label: 'Grok 4.5' },
      { id: 'grok-4.3', label: 'Grok 4.3', effort: false },
    ],
  },
  {
    id: 'deepseek', name: 'DeepSeek', api: 'openai',
    url: 'https://api.deepseek.com/chat/completions',
    keyUrl: 'https://platform.deepseek.com/api_keys',
    cap: { field: 'max_tokens', tokens: 16000 },
    defaultModel: 'deepseek-flash',
    models: [
      { id: 'deepseek-flash', label: 'DeepSeek V4.1 Flash' },
      { id: 'deepseek-v4-pro', label: 'DeepSeek V4 Pro' },
    ],
  },
  {
    id: 'mistral', name: 'Mistral', api: 'openai',
    url: 'https://api.mistral.ai/v1/chat/completions',
    keyUrl: 'https://console.mistral.ai/api-keys',
    cap: { field: 'max_tokens', tokens: 16000 },
    defaultModel: 'mistral-large-4',
    models: [
      { id: 'mistral-large-4', label: 'Mistral Large 4' },
      { id: 'mistral-medium-3-5', label: 'Mistral Medium 3.5', effort: false },
      { id: 'mistral-small-2603', label: 'Mistral Small 4', effort: false },
      { id: 'mistral-large-2512', label: 'Mistral Large 3', effort: false },
      { id: 'ministral-14b-2512', label: 'Ministral 3 14B', effort: false },
    ],
  },
  {
    id: 'moonshot', name: 'Moonshot (Kimi)', api: 'openai',
    url: 'https://api.moonshot.ai/v1/chat/completions',
    keyUrl: 'https://platform.kimi.ai/console/api-keys',
    cap: { field: 'max_completion_tokens', tokens: 32000 },
    defaultModel: 'kimi-k3.1-pro',
    models: [
      { id: 'kimi-k3.1-pro', label: 'Kimi K3.1 Pro' },
      { id: 'kimi-k3.1-pro-highspeed', label: 'Kimi K3.1 Pro Highspeed' },
      { id: 'kimi-k3', label: 'Kimi K3' },
    ],
  },
  {
    id: 'zai', name: 'Z.ai (GLM)', api: 'openai',
    url: 'https://api.z.ai/api/paas/v4/chat/completions',
    keyUrl: 'https://z.ai/manage-apikey/apikey-list',
    cap: { field: 'max_tokens', tokens: 32000 },
    defaultModel: 'glm-5.3',
    models: [
      { id: 'glm-5.3', label: 'GLM 5.3' },
      { id: 'glm-5.2', label: 'GLM 5.2', effort: false },
      { id: 'glm-5.1', label: 'GLM 5.1', effort: false },
    ],
  },
  {
    id: 'openrouter', name: 'OpenRouter', api: 'openai',
    url: 'https://openrouter.ai/api/v1/chat/completions',
    keyUrl: 'https://openrouter.ai/keys',
    cap: { field: 'max_tokens', tokens: 24000 },
    defaultModel: 'anthropic/claude-sonnet-5.5',
    models: [
      { id: 'openai/gpt-6.2-sol', label: 'GPT-6.2 Sol' },
      { id: 'qwen/qwen4-max', label: 'Qwen4 Max' },
      { id: 'anthropic/claude-sonnet-5.5', label: 'Claude Sonnet 5.5' },
      { id: 'google/gemini-4-hydrogen', label: 'Gemini 4 Hydrogen' },
      { id: 'x-ai/grok-4.7', label: 'Grok 4.7' },
      { id: 'deepseek/deepseek-v4.1-flash-1017', label: 'DeepSeek V4.1 Flash' },
      { id: 'mistralai/mistral-large-4-0', label: 'Mistral Large 4' },
      { id: 'moonshotai/kimi-k3.1-pro', label: 'Kimi K3.1 Pro' },
      { id: 'z-ai/glm-5.3', label: 'GLM 5.3' },
    ],
  },
];

export const DEFAULT_PROVIDER: string = 'anthropic';

export function providerOf(id: string): Provider | undefined {
  return PROVIDERS.find((p: Provider): boolean => p.id === id);
}

export function modelOf(provider: Provider, id: string): Model | undefined {
  return provider.models.find((m: Model): boolean => m.id === id);
}
