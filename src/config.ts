/**
 * Site-wide settings. Edit this file to make the theme your own —
 * every page reads its farm name, contact details and links from here.
 */

import heroImage from "./assets/images/home/hero-apiary.jpg";
import beekeeperImage from "./assets/images/home/beekeeper-frame.jpg";
import meadowImage from "./assets/images/farm/hive-meadow.jpg";
import inspectingImage from "./assets/images/farm/inspecting-frame.jpg";
import hivesImage from "./assets/images/farm/beekeeper-hives.jpg";
import tendingImage from "./assets/images/farm/tending-the-hives.jpg";
import galleryImage from "./assets/images/gallery/01.jpg";

export const SITE = {
  name: "Beehives Honeybee Apiary",
  shortName: "Beehives",
  tagline: "Raw honey, straight from our hives",
  description:
    "Small-batch raw honey, honeycomb and beeswax goods from a family apiary. Unheated, unfiltered and harvested by hand.",
  /** Used for <html lang> and price formatting. */
  locale: "en-US",
  /** ISO 4217 currency code used to format product prices. */
  currency: "USD",
} as const;

export const CONTACT = {
  email: "hello@example.com",
  phone: "+1 (555) 012-3456",
  address: {
    street: "1428 Clover Hollow Road",
    city: "Meadowbrook",
    region: "VT",
    postalCode: "05001",
    country: "USA",
  },
  hours: [
    { days: "Fri – Sat", time: "9:00 am – 5:00 pm" },
    { days: "Sunday", time: "10:00 am – 3:00 pm" },
    { days: "Mon – Thu", time: "By appointment" },
  ],
  /** Opens in a new tab from the contact page. */
  mapLink:
    "https://www.openstreetmap.org/?mlat=43.6615&mlon=-72.3687#map=13/43.6615/-72.3687",
  /**
   * Embedded map — only loaded after the visitor clicks "Show map",
   * so it never slows down the page. Set to '' to hide the map.
   */
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=-72.42%2C43.63%2C-72.31%2C43.69&layer=mapnik&marker=43.6615%2C-72.3687",
} as const;

/**
 * The contact form posts to any form backend (Formspree, Web3Forms, Netlify Forms, Basin…).
 * Replace `action` with the endpoint your provider gives you.
 */
export const CONTACT_FORM = {
  action: "https://formspree.io/f/xaeozobk",
  method: "POST",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Farm", href: "/our-farm/" },
  { label: "Products", href: "/products/" },
  { label: "Reviews", href: "/reviews/" },
  { label: "Blog", href: "/blog/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact", href: "/contact/" },
] as const;

/** Leave `href` empty ('') to hide a network. */
export const SOCIAL_LINKS = [
  { label: "Instagram", icon: "instagram", href: "https://instagram.com/" },
  { label: "Facebook", icon: "facebook", href: "https://facebook.com/" },
  { label: "YouTube", icon: "youtube", href: "https://youtube.com/" },
] as const;

/**
 * Search & social-share details for the fixed pages. `title` and `description`
 * are used for the <title>, meta description and the link-preview card that
 * appears when someone shares the page; `image` is the photo on that card.
 * Products and blog posts take theirs from their own frontmatter.
 */
export const PAGES = {
  "/": {
    title: undefined, // the home page uses SITE.name and SITE.tagline
    description: SITE.description,
    image: heroImage,
  },
  "/our-farm/": {
    title: "Our Farm",
    description:
      "Meet the family and the bees behind Beehives Honeybee Apiary. Three generations of natural beekeeping.",
    image: meadowImage,
  },
  "/products/": {
    title: "Shop Raw Honey",
    description:
      "Shop raw wildflower honey, honeycomb, creamed honey, infused honey, gift sets and beeswax candles, straight from our family apiary.",
    image: inspectingImage,
  },
  "/reviews/": {
    title: "Customer Reviews",
    description:
      "Read what our customers say about our raw honey, honeycomb and beeswax goods.",
    image: beekeeperImage,
  },
  "/blog/": {
    title: "Blog",
    description:
      "Stories from the apiary: beekeeping seasons, honey guides, recipes and tips for helping pollinators.",
    image: hivesImage,
  },
  "/gallery/": {
    title: "Gallery",
    description:
      "A look around our apiary: the bees, the hives, the harvest and the farm stand.",
    image: galleryImage,
  },
  "/contact/": {
    title: "Contact",
    description:
      "Questions about our honey, wholesale orders or visiting the farm? Get in touch with Beehives Honeybee Apiary.",
    image: tendingImage,
  },
  "/404/": {
    title: "Page not found",
    description: "This page buzzed off.",
    image: heroImage,
  },
} as const;
