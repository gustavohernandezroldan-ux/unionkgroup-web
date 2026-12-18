/**
 * Configuración general del sitio web de Unión K Group.
 */

import heroImage from "./assets/images/home/hero-apiary.jpg";
import beekeeperImage from "./assets/images/home/beekeeper-frame.jpg";
import meadowImage from "./assets/images/farm/hive-meadow.jpg";
import inspectingImage from "./assets/images/farm/inspecting-frame.jpg";
import productosImage from "./assets/images/home/beekeeper-frame.jpg";
import tendingImage from "./assets/images/farm/beekeeper-hives.jpg";
import galleryImage from "./assets/images/gallery/01.jpg";

export const SITE = {
  name: "UNIÓN-K",
  shortName: "UNIÓN-K",
  tagline: "¡Si es UNIÓN-K, es bueno!",
  description: "Fábrica de brochas y artículos para pintar. Calidad profesional para resultados impecables.",
  locale: "es-VE",
  currency: "USD",
} as const;

export const CONTACT = {
  email: "ventas@unionkgroup.com",
  phone: "+58 424-260-2655",
  address: {
    street: "Zona Industrial, Galpón 5 y 6",
    city: "Cúa, Edo. Miranda",
    region: "VT",
    postalCode: "05001",
    country: "Venezuela",
  },
  hours: [
    { days: "Vie – Sáb", time: "9:00 am – 5:00 pm" },
    { days: "Domingo", time: "10:00 am – 3:00 pm" },
    { days: "Lun – Jue", time: "Con cita previa" },
  ],
  mapLink:
    "https://www.openstreetmap.org/?mlat=10.1622&mlon=-66.8853#map=13/10.1622/-66.8853",
  /** Dejamos el mapa oculto por ahora hasta tener la ubicación exacta. */
  mapEmbed: "",
} as const;

export const CONTACT_FORM = {
  action: "",
  method: "POST",
} as const;

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/our-farm/" },
  { label: "Productos", href: "/products/" },
  { label: "Reseñas", href: "/reviews/" },
  { label: "Novedades", href: "/blog/" },
  { label: "Galería", href: "/gallery/" },
  { label: "Contacto", href: "/contact/" },
] as const;

/** Si quieres ocultar alguna red, deja href vacío: "" */
export const SOCIAL_LINKS = [
  { label: "Instagram", icon: "instagram", href: "" },
  { label: "Facebook", icon: "facebook", href: "" },
  { label: "YouTube", icon: "youtube", href: "" },
] as const;

export const PAGES = {
  "/": {
    title: undefined,
    description: SITE.description,
    image: heroImage,
  },
  "/our-farm/": {
    title: "Nosotros",
    description:
      "Conoce Unión K Group, fábrica de brochas y artículos para pintar en Venezuela.",
    image: meadowImage,
  },
  "/products/": {
    title: "Catálogo de Productos",
    description:
      "Explora nuestras brochas, rodillos y artículos para pintar. Consulta y realiza tu pedido por WhatsApp.",
    image: inspectingImage,
  },
  "/reviews/": {
    title: "Reseñas de Clientes",
    description:
      "Opiniones de clientes sobre los productos de Unión K Group.",
    image: beekeeperImage,
  },
  "/blog/": {
    title: "Novedades",
    description:
      "Consejos de pintura, cuidado de brochas y novedades de Unión K Group.",
    image: productosImage,
  },
  "/gallery/": {
    title: "Galería",
    description:
      "Fotos de nuestros productos, fábrica y acabados de pintura.",
    image: galleryImage,
  },
  "/contact/": {
    title: "Contacto",
    description:
      "¿Consultas sobre productos o pedidos al mayor? Contáctanos por WhatsApp o correo.",
    image: tendingImage,
  },
  "/404/": {
    title: "Página no encontrada",
    description: "Esta página no existe.",
    image: heroImage,
  },
} as const;