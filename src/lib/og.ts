/**
 * Social share cards (Open Graph / Twitter images).
 *
 * Every page gets a 1200×630 card at /og/<page>.jpg, generated at build time:
 * the page title and description on the left, the page's photo on the right.
 * Fixed pages take their text and photo from `PAGES` in src/config.ts;
 * products and blog posts take theirs from their frontmatter.
 */
import type { ImageMetadata } from 'astro';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { SITE, PAGES } from '../config';
import { getPosts, getProducts, formatDate, formatPrice } from './utils';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export interface OgCard {
  title: string;
  description: string;
  image: ImageMetadata;
  /** Small label above the title, e.g. a product category. */
  eyebrow?: string;
  /** Highlighted pill at the bottom, e.g. a price or a date. */
  badge?: string;
}

/** Card slug for a URL path: '/' → 'index', '/products/raw-pinturacomb/' → 'products/raw-pinturacomb'. */
export function ogSlug(pathname: string) {
  return pathname.replace(/\.html$/, '').replace(/^\/+|\/+$/g, '') || 'index';
}

/** Every share card on the site, keyed by slug. */
export async function getOgCards(): Promise<Map<string, OgCard>> {
  const cards = new Map<string, OgCard>();

  for (const [path, page] of Object.entries(PAGES)) {
    cards.set(ogSlug(path), {
      title: page.title ?? SITE.name,
      description: page.title ? page.description : SITE.tagline,
      image: page.image,
      eyebrow: page.title ? undefined : 'FÁBRICA DE BROCHAS',
    });
  }

  for (const { id, data } of await getProducts()) {
    cards.set(`products/${id}`, {
      title: data.name,
      description: data.shortDescription,
      image: data.image,
      eyebrow: data.category ?? 'The pintura shop',
      badge: data.inStock ? formatPrice(data.price) : 'Sold out',
    });
  }

  for (const { id, data } of await getPosts()) {
    cards.set(`blog/${id}`, {
      title: data.title,
      description: data.description,
      image: data.cover,
      eyebrow: 'Consejos y novedades',
      badge: formatDate(data.pubDate),
    });
  }

  return cards;
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

const COLORS = {
  cream: '#fffaf0',
  pintura: '#e9a321',
  pinturaDark: '#b8740f',
  brown: '#2b1a0e',
  muted: '#75604b',
  border: '#ead9b8',
};

const require = createRequire(import.meta.url);
const fontDir = (pkg: string) => join(dirname(require.resolve(`${pkg}/LICENSE`)), 'files');

let fontsPromise: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
  fontsPromise ??= (async () => {
    const font = async (pkg: string, file: string) => readFile(join(fontDir(pkg), file));
    return [
      { name: 'Fraunces', weight: 600, style: 'normal', data: await font('@fontsource/fraunces', 'fraunces-latin-600-normal.woff') },
      { name: 'Fraunces', weight: 700, style: 'normal', data: await font('@fontsource/fraunces', 'fraunces-latin-700-normal.woff') },
      { name: 'Figtree', weight: 400, style: 'normal', data: await font('@fontsource/figtree', 'figtree-latin-400-normal.woff') },
      { name: 'Figtree', weight: 600, style: 'normal', data: await font('@fontsource/figtree', 'figtree-latin-600-normal.woff') },
    ] as const;
  })();
  return fontsPromise;
}

/** The logo mark from src/components/Logo.astro, as a standalone SVG. */
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="64" height="64">
  <path d="M24 2 43 13v22L24 46 5 35V13z" fill="${COLORS.pintura}"/>
  <ellipse cx="24" cy="26" rx="7" ry="9" fill="${COLORS.brown}"/>
  <path d="M17.4 23h13.2M17.2 28h13.6" stroke="${COLORS.pintura}" stroke-width="2.4"/>
  <ellipse cx="17.5" cy="17" rx="5" ry="3.4" transform="rotate(-30 17.5 17)" fill="${COLORS.cream}" opacity=".92"/>
  <ellipse cx="30.5" cy="17" rx="5" ry="3.4" transform="rotate(30 30.5 17)" fill="${COLORS.cream}" opacity=".92"/>
  <circle cx="24" cy="16" r="3.6" fill="${COLORS.brown}"/>
</svg>`;
const LOGO_URI = `data:image/svg+xml;base64,${Buffer.from(LOGO_SVG).toString('base64')}`;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

const PHOTO_WIDTH = 500;
const TEXT_WIDTH = OG_WIDTH - PHOTO_WIDTH;

function titleSize(title: string) {
  if (title.length <= 18) return 76;
  if (title.length <= 32) return 64;
  if (title.length <= 48) return 54;
  return 46;
}

/** Renders a card to a JPEG buffer. */
export async function renderOgCard(card: OgCard, siteHost: string): Promise<Buffer> {
  // Astro attaches the original file path to every imported image.
  const { fsPath } = card.image as ImageMetadata & { fsPath?: string };
  if (!fsPath) throw new Error(`Share card "${card.title}": image has no source file path.`);
  const photo = await sharp(fsPath)
    .resize(PHOTO_WIDTH - 10, OG_HEIGHT, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 82 })
    .toBuffer();
  const photoUri = `data:image/jpeg;base64,${photo.toString('base64')}`;

  const brand = h('div', { display: 'flex', alignItems: 'center', gap: 18 }, [
    h('img', { width: 64, height: 64 }, undefined, { src: LOGO_URI, width: 64, height: 64 }),
    h('div', { display: 'flex', flexDirection: 'column' }, [
      h('div', { fontFamily: 'Fraunces', fontWeight: 700, fontSize: 32, lineHeight: 1, color: COLORS.brown }, SITE.shortName),
      h(
        'div',
        { fontFamily: 'Figtree', fontWeight: 600, fontSize: 14, letterSpacing: 4, marginTop: 6, color: COLORS.muted },
        'FÁBRICA DE BROCHAS',
      ),
    ]),
  ]);

  const body = h('div', { display: 'flex', flexDirection: 'column' }, [
    ...(card.eyebrow
      ? [
          h(
            'div',
            { fontFamily: 'Figtree', fontWeight: 600, fontSize: 20, letterSpacing: 3, color: COLORS.pinturaDark, marginBottom: 16 },
            card.eyebrow.toUpperCase(),
          ),
        ]
      : []),
    h(
      'div',
      {
        fontFamily: 'Fraunces',
        fontWeight: 600,
        fontSize: titleSize(card.title),
        lineHeight: 1.06,
        letterSpacing: -1,
        color: COLORS.brown,
        lineClamp: 3,
      },
      card.title,
    ),
    h(
      'div',
      { fontFamily: 'Figtree', fontWeight: 400, fontSize: 26, lineHeight: 1.4, color: COLORS.muted, marginTop: 22, lineClamp: 3 },
      card.description,
    ),
  ]);

  const footer = h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
    h('div', { fontFamily: 'Figtree', fontWeight: 600, fontSize: 20, color: COLORS.muted }, siteHost),
    ...(card.badge
      ? [
          h(
            'div',
            {
              fontFamily: 'Figtree',
              fontWeight: 600,
              fontSize: 22,
              color: COLORS.brown,
              background: COLORS.pintura,
              borderRadius: 999,
              padding: '10px 24px',
            },
            card.badge,
          ),
        ]
      : []),
  ]);

  const tree = h('div', { width: OG_WIDTH, height: OG_HEIGHT, display: 'flex', background: COLORS.cream }, [
    h(
      'div',
      {
        width: TEXT_WIDTH,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '56px 64px 52px 72px',
        borderTop: `14px solid ${COLORS.pintura}`,
      },
      [brand, body, footer],
    ),
    h('div', { width: 10, height: OG_HEIGHT, background: COLORS.pintura }),
    h('img', { width: PHOTO_WIDTH - 10, height: OG_HEIGHT, objectFit: 'cover' }, undefined, {
      src: photoUri,
      width: PHOTO_WIDTH - 10,
      height: OG_HEIGHT,
    }),
  ]);

  const svg = await satori(tree as never, { width: OG_WIDTH, height: OG_HEIGHT, fonts: [...(await loadFonts())] });
  return sharp(Buffer.from(svg)).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
}
