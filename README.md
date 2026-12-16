# Beehives Honeybee Apiary: Astro Theme

A free, fast and simple e-commerce theme for **apiaries and beekeepers who sell raw honey and hive products**. It's built with [Astro](https://astro.build), uses plain CSS and has no UI framework.

**[Live demo →](https://beehives-honeybee-apiary.netlify.app/)**

[![Beehives Honeybee Apiary theme preview](https://beehives-honeybee-apiary.netlify.app/og/index.jpg)](https://beehives-honeybee-apiary.netlify.app/)

- 🍯 **Shop with no cart and no backend.** Each product links to your own checkout (Stripe Payment Links, Shopify, Etsy, Gumroad, Square, WhatsApp…).
- ⚡ **Fast.** The site is static HTML. Responsive AVIF/WebP images and self-hosted fonts are generated at build time. The only JavaScript is Astro's ~14 KB ClientRouter and a few tiny inline scripts.
- ✨ **Smooth page transitions** with Astro's `<ClientRouter />` (View Transitions). Product and blog images animate between the list and detail pages.
- 📝 **Content in Markdown/MDX.** Products, blog posts and reviews are typed content collections.
- 🔍 **SEO ready.** Includes a sitemap, RSS, canonical URLs and JSON-LD (`LocalBusiness`, `Product`, `BlogPosting`).
- 🖼️ **Share cards for every page.** Branded 1200×630 link-preview images (title, description, price or date, and a photo) are generated at build time, with full Open Graph and Twitter/X tags, so links look great on Facebook, X, LinkedIn, WhatsApp, Slack and Discord.
- ♿ **Accessible.** Semantic HTML, skip link, keyboard-friendly menu and lightbox, and support for `prefers-reduced-motion`.

## Pages

| Page | Route |
| --- | --- |
| Home | `/` |
| Our Farm | `/our-farm/` |
| Products (shop) | `/products/` |
| Single product | `/products/[product]/` |
| Customer Reviews | `/reviews/` |
| Blog / single post | `/blog/`, `/blog/[post]/` |
| Gallery | `/gallery/` |
| Contact | `/contact/` |
| 404 | `/404` |

## Quick start

```bash
npm create astro@latest -- --template shihabiiuc/beehives-honeybee-apiary
cd my-apiary
npm run dev
```

| Command | Action |
| --- | --- |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the production site to `./dist/` |
| `npm run preview` | Preview the build locally |
| `npx astro check` | Type-check the project |

## Make it yours

### 1. Site settings: `src/config.ts`

Everything visitors read about your farm lives here: name, tagline, currency, address, opening hours, email, phone, map, social links, navigation and the contact-form endpoint.

Also set your domain in `astro.config.mjs` (`site: 'https://your-domain.com'`) and in `public/robots.txt`. The demo uses `https://beehives-honeybee-apiary.netlify.app`. The domain is used for canonical URLs, the sitemap, RSS and the absolute image URLs that social networks need for link previews.

`PAGES` in the same file holds the title, description and share-card photo for each fixed page (Home, Our Farm, Shop, Reviews, Blog, Gallery, Contact, 404).

### 2. Products: `src/content/products/`

Each product is a folder. The folder name becomes the URL.

```
src/content/products/wildflower-raw-honey/
├── index.mdx        ← product details + description
├── main.jpg         ← main image
├── gallery-1.jpg    ← up to 3 extra images
├── gallery-2.jpg
└── gallery-3.jpg
```

```mdx
---
name: "Wildflower Raw Honey"
shortDescription: "Our signature spring-to-summer harvest."
image: ./main.jpg
gallery:
  - ./gallery-1.jpg
  - ./gallery-2.jpg
  - ./gallery-3.jpg
price: 14
weight: "500 g (17.6 oz)"
purchaseLink: "https://buy.stripe.com/your-link"

# Optional
imageAlt: "A jar of golden honey with a wooden dipper"
category: "Raw Honey"
inStock: true      # false shows "Sold out" and hides the Buy button
featured: true     # shown on the home page (up to 4)
order: 1           # lower numbers appear first in the shop
---

Everything below the frontmatter is the **product description**.
You can use headings, lists, images and any MDX.
```

The shop page lists **every** product automatically. To add a product, copy a folder and edit it. To remove one, delete its folder.

### 3. Reviews: `src/content/reviews.json`

```json
{ "id": "r11", "name": "Jane D.", "location": "Austin, TX", "rating": 5,
  "date": "2026-11-01", "product": "raw-honeycomb", "review": "Wonderful!" }
```

`product` is optional. If you set it to a product folder name, the review also appears on that product's page and counts toward its star rating.

### 4. Blog: `src/content/blog/`

Each post is a folder with `index.mdx` and a cover image. Frontmatter: `title`, `description`, `pubDate`, `cover`, `coverAlt`, and optionally `author`, `tags`, `updatedDate` and `draft`.

### 5. Gallery: `src/assets/images/gallery/`

Drop images into this folder and they appear automatically, sorted by file name. Add captions and alt text in the `captions` object at the top of `src/pages/gallery.astro`.

### 6. Contact form

The site is static, so the form posts to any form service. Create a form at [Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), [Basin](https://usebasin.com) or similar, then paste the endpoint into `CONTACT_FORM.action` in `src/config.ts`. The form includes a hidden honeypot field (`_gotcha`) to catch spam bots.

The map on the contact page only loads after a visitor clicks **Show map**, so it never slows down the page. Set `mapEmbed` to `''` to hide it.

### 7. Social share cards

Every page gets a link-preview image at `/og/<page>.jpg` (for example [`/og/products/raw-honeycomb.jpg`](https://beehives-honeybee-apiary.netlify.app/og/products/raw-honeycomb.jpg)). They are built from your content, so there's nothing to maintain:

| Page | Card text | Card photo |
| --- | --- | --- |
| Fixed pages | `title` / `description` in `PAGES` (`src/config.ts`) | `image` in `PAGES` |
| Products | `name`, `shortDescription`, `category` and price | `image` |
| Blog posts | `title`, `description` and publish date | `cover` |

To change the card layout or colors, edit `src/lib/og.ts`. Cards are rendered with [Satori](https://github.com/vercel/satori) and [sharp](https://sharp.pixelplumbing.com/) using the same Fraunces and Figtree fonts as the site.

After deploying, you can check how a link looks with [opengraph.xyz](https://www.opengraph.xyz/), the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) or [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/). These tools also refresh a network's cached preview.

### 8. Colors and fonts

- **Colors:** edit the CSS variables at the top of `src/styles/global.css`.
- **Fonts:** change the `fonts` array in `astro.config.mjs`. Fonts are downloaded at build time and served from your own domain.

## Project structure

```
src/
├── assets/images/      home, farm & gallery images
├── components/         Header, Footer, ProductCard, ReviewCard, BlogCard, Icon…
├── content/
│   ├── products/       one folder per product (MDX + images)
│   ├── blog/           one folder per post (MDX + cover)
│   └── reviews.json
├── layouts/BaseLayout.astro   <head>, SEO, fonts, ClientRouter
├── lib/
│   ├── og.ts           social share card generator
│   └── utils.ts        price/date formatting, sorted collection helpers
├── pages/              all routes, rss.xml and og/ (share cards)
├── styles/global.css   design tokens & base styles
├── config.ts           ← your farm's details and page SEO text
└── content.config.ts   collection schemas
```

## Deploy

The site is plain static files in `dist/`, so it runs on any static host. The demo is on [Netlify](https://www.netlify.com/) with these settings:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node version | 22 or newer |

Remember to set `site` in `astro.config.mjs` to your own domain before you deploy.

## Image credits

The demo photos are free-to-use images from [Unsplash](https://unsplash.com/license), [Pexels](https://www.pexels.com/license/) and [Pixabay](https://pixabay.com/service/license-summary/). Attribution isn't required, but we're grateful to the photographers. Some Pixabay images are AI-generated. Please replace all demo photos and text with your own before going live.

<details>
<summary>Full list of photos</summary>

| File in `src/` | Photographer / username | Source |
| --- | --- | --- |
| `content/products/wildflower-raw-honey/main.jpg` | jvalenciazz | Pexels |
| `content/products/wildflower-raw-honey/gallery-1.jpg` | daria-yakovleva | Pixabay |
| `content/products/wildflower-raw-honey/gallery-2.jpg` | adonyi-foto | Pexels |
| `content/products/wildflower-raw-honey/gallery-3.jpg` | with-mahdy | Unsplash |
| `content/products/lavender-infused-honey/main.jpg` | lengliz-hedi | Pexels |
| `content/products/lavender-infused-honey/gallery-1.jpg` | yunofwar | Pixabay |
| `content/products/lavender-infused-honey/gallery-2.jpg` | arwin-neil-baichoo | Unsplash |
| `content/products/lavender-infused-honey/gallery-3.jpg` | maxknoxvill | Pixabay |
| `content/products/raw-honeycomb/main.jpg` | mihmanduganli | Pexels |
| `content/products/raw-honeycomb/gallery-1.jpg` | mihmanduganli | Pexels |
| `content/products/raw-honeycomb/gallery-2.jpg` | kemalcanfilm | Pexels |
| `content/products/raw-honeycomb/gallery-3.jpg` | jenskuvain | Pixabay |
| `content/products/honey-with-mixed-nuts/main.jpg` | mykhailo-kaparchuk | Pexels |
| `content/products/honey-with-mixed-nuts/gallery-1.jpg` | mykhailo-kaparchuk | Pexels |
| `content/products/honey-with-mixed-nuts/gallery-2.jpg` | mykhailo-kaparchuk | Pexels |
| `content/products/honey-with-mixed-nuts/gallery-3.jpg` | mykhailo-kaparchuk | Pexels |
| `content/products/creamed-honey/main.jpg` | nataliaolivera | Pexels |
| `content/products/creamed-honey/gallery-1.jpg` | nataliaolivera | Pexels |
| `content/products/creamed-honey/gallery-2.jpg` | ranishoket | Pixabay |
| `content/products/creamed-honey/gallery-3.jpg` | benyamin-bohlouli | Unsplash |
| `content/products/dried-fruit-honey-gift-set/main.jpg` | karyna-panchenko | Unsplash |
| `content/products/dried-fruit-honey-gift-set/gallery-1.jpg` | aleksandar-j-popovic | Pexels |
| `content/products/dried-fruit-honey-gift-set/gallery-2.jpg` | karyna-panchenko | Unsplash |
| `content/products/dried-fruit-honey-gift-set/gallery-3.jpg` | vasha-nekrasova | Unsplash |
| `content/products/beeswax-candle/main.jpg` | lolame | Pixabay |
| `content/products/beeswax-candle/gallery-1.jpg` | simon-kadula | Unsplash |
| `content/products/beeswax-candle/gallery-2.jpg` | yuuilina | Pexels |
| `content/products/beeswax-candle/gallery-3.jpg` | negi20071 | Pixabay |
| `content/products/acacia-honey/main.jpg` | dunn_kamchatsky | Pixabay |
| `content/products/acacia-honey/gallery-1.jpg` | pollydot | Pixabay |
| `content/products/acacia-honey/gallery-2.jpg` | jamstraightuk | Pixabay |
| `content/products/acacia-honey/gallery-3.jpg` | maniturm | Pixabay |
| `content/products/dark-forest-honey/main.jpg` | iremmeric | Pexels |
| `content/products/dark-forest-honey/gallery-1.jpg` | solyartphotos | Pexels |
| `content/products/dark-forest-honey/gallery-2.jpg` | vladi-nikolov | Pexels |
| `content/products/dark-forest-honey/gallery-3.jpg` | fancycrave1 | Pixabay |
| `content/blog/what-makes-raw-honey-different/cover.jpg` | pexels-user | Pexels |
| `content/blog/a-year-in-the-life-of-our-hives/cover.jpg` | janet | Unsplash |
| `content/blog/pairing-honey-with-cheese-and-nuts/cover.jpg` | mykhailo-kaparchuk | Pexels |
| `content/blog/planting-a-bee-friendly-garden/cover.jpg` | ankith-choudhary | Unsplash |
| `assets/images/home/hero-apiary.jpg` | quang-nguyen-vinh | Pexels |
| `assets/images/home/beekeeper-frame.jpg` | glazun0v | Pexels |
| `assets/images/farm/hive-meadow.jpg` | kaitlin-99 | Unsplash |
| `assets/images/farm/inspecting-frame.jpg` | alexandr-kornienko | Unsplash |
| `assets/images/farm/beekeeper-hives.jpg` | jean-woloszczyk | Unsplash |
| `assets/images/farm/tending-the-hives.jpg` | Pexels (Pixabay user) | Pixabay |
| `assets/images/gallery/01.jpg` | ahep317 | Pixabay |
| `assets/images/gallery/02.jpg` | bianca-ackermann | Unsplash |
| `assets/images/gallery/03.jpg` | brooke-balentine | Unsplash |
| `assets/images/gallery/04.jpg` | ethan-sarkar | Pexels |
| `assets/images/gallery/05.jpg` | neda-kekil | Pexels |
| `assets/images/gallery/06.jpg` | silverkblack | Pexels |
| `assets/images/gallery/07.jpg` | triemli | Pexels |
| `assets/images/gallery/08.jpg` | zacharytang | Pexels |
| `assets/images/gallery/09.jpg` | r-g | Unsplash |
| `assets/images/gallery/10.jpg` | tarasyasinski | Pixabay |

</details>

## License

[MIT](./LICENSE): free for personal and commercial use.
