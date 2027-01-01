import type { APIRoute } from 'astro';
import placesMap from '../../data/places-base-map.json';

export const prerender = true;

export const GET: APIRoute = () => new Response(JSON.stringify(placesMap), {
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  },
});
