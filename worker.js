import {
  onRequestGet,
  onRequestOptions,
  onRequestPost,
} from './functions/api/ai/server-assistant.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';

    if (pathname === '/api/health') {
      return new Response(
        JSON.stringify({
          ok: true,
          service: 'primordial-ai-worker',
          configured: Boolean(env?.GEMINI_API_KEY),
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    if (pathname === '/api/ai/server-assistant') {
      const context = { request, env, ctx };
      if (request.method === 'OPTIONS') {
        return onRequestOptions(context);
      }
      if (request.method === 'GET') {
        return onRequestGet(context);
      }
      if (request.method === 'POST') {
        return onRequestPost(context);
      }
      return new Response(
        JSON.stringify({ error: `Método ${request.method} no permitido en este endpoint.` }),
        {
          status: 405,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    }

    if (env?.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not found', { status: 404 });
  },
};
