import type { RequestHandler } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { json } from '@sveltejs/kit';
import { germinate, UserError } from '$lib/llm/ai';

// the user's own key, else this server's for that provider (API_KEY_OPENAI and so on)
export const POST: RequestHandler = async ({ request }) => {
  try {
    const { userMessage, opts } = await request.json();
    if (typeof userMessage !== 'string' || userMessage.trim() === '' || !opts) {
      return json({ error: 'Type a concept to grow.' }, { status: 400 });
    }
    const apiKey: string = opts.apiKey || env[`API_KEY_${String(opts.provider).toUpperCase()}`] || '';
    const result: string = await germinate(userMessage, { ...opts, apiKey });
    return json({ result });
  } catch (error) {
    console.error('Error in \'/llm\' endpoint:', (error as Error).message);
    if (error instanceof UserError) return json({ error: error.message }, { status: 502 });
    return json({ error: 'Something went wrong on our side. Please try again.' }, { status: 500 });
  }
};
