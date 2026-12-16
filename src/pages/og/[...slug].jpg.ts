import type { APIRoute, GetStaticPaths } from 'astro';
import { getOgCards, renderOgCard } from '../../lib/og';

/** Builds a social share card for every page: /og/index.jpg, /og/products/<id>.jpg, /og/blog/<id>.jpg… */
export const getStaticPaths = (async () => {
  const cards = await getOgCards();
  return [...cards].map(([slug, card]) => ({ params: { slug }, props: { card } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props, site }) => {
  const host = site?.host ?? 'localhost';
  const image = await renderOgCard(props.card, host);
  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400' },
  });
};
