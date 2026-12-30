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
  phone: "+58 424-183-1614",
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
  { label: "Tips y Consejos", href: "/gallery/" },
  { label: "Contacto", href: "/contact/" },
] as const;

export const SOCIAL_LINKS = [
  { label: "Instagram", icon: "instagram", href: "" },
  { label: "Facebook", icon: "facebook", href: "" },
  { label: "YouTube", icon: "youtube", href: "" },
] as const;

export const WHATSAPP = {
  number: "584241831614",
  genericMessage:
    "Hola, buen día! Estoy interesado en los productos de UniónK Group (UNIÓN-K). Me gustaría recibir más información y asesoría para realizar un pedido.",
} as const;

export const PAGES = {
  "/": {
    title: undefined,
    description: SITE.description,
    image: heroImage,
  },
  "/our-farm/": {
    title: "Nosotros",
    description: "Conoce Unión K Group, fábrica de brochas y artículos para pintar en Venezuela.",
    image: meadowImage,
  },
  "/products/": {
    title: "Catálogo de Productos",
    description: "Explora nuestras brochas, rodillos y artículos para pintar. Consulta por WhatsApp.",
    image: inspectingImage,
  },
  "/gallery/": {
    title: "Tips y Consejos",
    description: "Fotos de nuestros productos, fábrica y acabados.",
    image: galleryImage,
  },
  "/contact/": {
    title: "Contacto",
    description: "Consultas sobre productos y pedidos. Contáctanos por WhatsApp o correo.",
    image: tendingImage,
  },
  "/404/": {
    title: "Página no encontrada",
    description: "Esta página no existe.",
    image: heroImage,
  },
} as const;
