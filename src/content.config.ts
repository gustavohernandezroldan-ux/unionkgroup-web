import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Products — one folder per product inside `src/content/products/`:
 *
 *   src/content/products/my-pintura/
 *     index.mdx      ← frontmatter + product description
 *     main.jpg       ← main product image
 *     gallery-1.jpg  ← up to 3 extra images
 *
 * The folder name becomes the URL: /products/my-pintura/
 */
const products = defineCollection({
  loader: glob({
    pattern: '*/index.{md,mdx}',
    base: './src/content/products',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      shortDescription: z.string(),
      image: image(),
      imageAlt: z.string().optional(),
      gallery: z.array(image()).max(3).default([]),
      price: z.number().nonnegative(),
      /** Free text so you can write "500 g", "12 oz" or "Set of 4". */
      weight: z.string(),
      purchaseLink: z.url(),
      // Optional extras
      category: z.string().optional(),
      inStock: z.boolean().default(true),
      featured: z.boolean().default(false),
      /** Lower numbers show first on the shop page. */
      order: z.number().default(100),
    }),
});

/** Blog — one folder per post, cover image colocated. */
const blog = defineCollection({
  loader: glob({
    pattern: '*/index.{md,mdx}',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      cover: image(),
      coverAlt: z.string(),
      author: z.string().default('The Unión K Group Team'),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

/** Customer reviews — a single JSON file, easy to edit by hand. */
const reviews = defineCollection({
  loader: file('src/content/reviews.json'),
  schema: z.object({
    name: z.string(),
    location: z.string().optional(),
    rating: z.number().int().min(1).max(5),
    date: z.coerce.date(),
    review: z.string(),
    /** Optional: links the review to a product folder name. */
    product: reference('products').optional(),
  }),
});

export const collections = { products, blog, reviews };
