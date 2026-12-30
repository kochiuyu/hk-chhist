import type { APIRoute, InferGetStaticPropsType } from 'astro';
import sharp from 'sharp';
import { allComics } from '../../../lib/data';

// All three languages share the original artwork. The first tile spans two rows.
export function getStaticPaths() {
  return allComics.flatMap(comic => comic.panels.map((panel, index) => ({
    params: { comic: comic.id, panel: panel.id },
    props: { image: panel.image, width: index === 0 ? 384 : 192 },
  })));
}

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = async ({ props }) => {
  const thumbnail = await sharp(`public/${props.image}`)
    .resize({ width: props.width, withoutEnlargement: true })
    .webp({ quality: 74 })
    .toBuffer();
  return new Response(new Uint8Array(thumbnail), { headers: { 'Content-Type': 'image/webp' } });
};
