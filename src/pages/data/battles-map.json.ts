import type { APIRoute } from 'astro';
import battlesMap from '../../data/battles-base-map.json';

export const prerender = true;

export const GET: APIRoute = () => new Response(JSON.stringify(battlesMap), {
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  },
});
