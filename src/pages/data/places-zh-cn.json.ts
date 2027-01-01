import type { APIRoute } from 'astro';
import { placesClientPayload } from '../../lib/places-payload';

export const prerender = true;

export const GET: APIRoute = () => {
  const payload = placesClientPayload('zh-CN', import.meta.env.BASE_URL);
  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
