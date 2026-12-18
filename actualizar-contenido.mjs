import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const productsDir = path.join(root, 'src/content/products');
const blogDir = path.join(root, 'src/content/blog');
const configPath = path.join(root, 'src/config.ts');
const whatsapp = '584242602655';

const wa = (msg) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;

// 1. Actualizar config.ts (teléfono, correo, marca e idioma)
if (fs.existsSync(configPath)) {
  let cfg = fs.readFileSync(configPath, 'utf8');
  cfg = cfg
    .replace(/\+58 412-000-0000/g, '+58 424-260-2655')
    .replace(/584120000000/g, '584242602655')
    .replace(/hello@example\.com/g, 'ventas@unionkgroup.com')
    .replace(/Beehives Honeybee Apiary/g, 'UNIÓN-K')
    .replace(/shortName:\s*"[^"]*"/, 'shortName: "UNIÓN-K"')
    .replace(/tagline:\s*"[^"]*"/, 'tagline: "¡Si es UNIÓN-K, es bueno!"')
    .replace(/locale:\s*"[^"]*"/, 'locale: "es-VE"');
  fs.writeFileSync(configPath, cfg, 'utf8');
}

// 2. Reemplazar los 9 productos por el catálogo de brochas UNIÓN-K
const productos = [
  {
    folder: 'acacia-honey',
    name: 'Brocha Master 1" (750-010)',
    shortDescription: 'Ideal para recortes precisos, detalles en molduras, esquinas estrechas, bordes complejos y trabajos minuciosos de carpintería fina.',
    price: 5,
    weight: 'Código 750-010 · Paquete x 24 und',
    category: 'Brochas Master',
    featured: true,
    order: 1,
    imageAlt: 'Brocha Master de 1 pulgada UNIÓN-K',
    body: `La **Brocha Master de 1"** de UNIÓN-K está fabricada con calidad profesional para lograr resultados impecables en madera, metal y mampostería.\n\n## Características\n\n- Mango ergonómico de agarre firme\n- Cerdas mixtas de alta densidad\n- Férula resistente para acabados uniformes\n- Resistencia superior al uso intensivo\n\n## Usos recomendados\n\nPerfecta para recortes precisos, detalles en molduras, esquinas estrechas, bordes complejos y trabajos minuciosos de carpintería fina.\n\n**Código:** 750-010  \n**Unidad por paquete:** 24`
  },
  {
    folder: 'dark-forest-honey',
    name: 'Brocha Master 2" (750-020)',
    shortDescription: 'Perfecta para recortes, acabados detallados, marcos de puertas y ventanas, rejas y superficies que requieren precisión controlada.',
    price: 7,
    weight: 'Código 750-020 · Paquete x 60 und',
    category: 'Brochas Master',
    featured: true,
    order: 2,
    imageAlt: 'Brocha Master de 2 pulgadas UNIÓN-K',
    body: `La **Brocha Master de 2"** de UNIÓN-K ofrece calidad profesional para resultados impecables en todo tipo de superficies.\n\n## Características\n\n- Mango ergonómico\n- Cerdas mixtas de alta densidad\n- Férula resistente\n- Resistencia superior\n\n## Usos recomendados\n\nPerfecta para recortes, acabados detallados, marcos de puertas y ventanas, rejas y superficies que requieren precisión controlada.\n\n**Código:** 750-020  \n**Unidad por paquete:** 60`
  },
  {
    folder: 'creamed-honey',
    name: 'Brocha Master 3" (750-030)',
    shortDescription: 'Excelente para áreas medianas, puertas, marcos grandes, paneles y paredes de interiores donde se busca mayor rendimiento.',
    price: 9,
    weight: 'Código 750-030 · Paquete x 36 und',
    category: 'Brochas Master',
    featured: true,
    order: 3,
    imageAlt: 'Brocha Master de 3 pulgadas UNIÓN-K',
    body: `La **Brocha Master de 3"** de UNIÓN-K está diseñada para brindar mayor rendimiento y cobertura uniforme.\n\n## Características\n\n- Mango ergonómico\n- Cerdas mixtas de alta densidad\n- Férula resistente\n- Resistencia superior\n\n## Usos recomendados\n\nExcelente para áreas medianas, puertas, marcos grandes, paneles y paredes de interiores donde se busca mayor rendimiento.\n\n**Código:** 750-030  \n**Unidad por paquete:** 36`
  },
  {
    folder: 'wildflower-raw-honey',
    name: 'Brocha Master 4" (750-040)',
    shortDescription: 'Diseñada para máxima rapidez en superficies planas extensas, paredes completas y techos; permite cubrir grandes áreas con una aplicación uniforme.',
    price: 11,
    weight: 'Código 750-040 · Paquete x 24 und',
    category: 'Brochas Master',
    featured: true,
    order: 4,
    imageAlt: 'Brocha Master de 4 pulgadas UNIÓN-K',
    body: `La **Brocha Master de 4"** de UNIÓN-K permite cubrir grandes áreas con rapidez y acabado profesional uniforme.\n\n## Características\n\n- Mango ergonómico\n- Cerdas mixtas de alta densidad\n- Férula resistente\n- Resistencia superior\n\n## Usos recomendados\n\nDiseñada para máxima rapidez en superficies planas extensas, paredes completas y techos; permite cubrir grandes áreas con una aplicación uniforme.\n\n**Código:** 750-040  \n**Unidad por paquete:** 24`
  },
  {
    folder: 'beeswax-candle',
    name: 'Brocha Standard 1"',
    shortDescription: 'Práctica y accesible para los trabajos diarios de pintura. Cerdas de buena absorción y rendimiento confiable.',
    price: 3,
    weight: 'Línea Standard · Uso diario',
    category: 'Línea Standard',
    featured: false,
    order: 5,
    imageAlt: 'Brocha Standard de 1 pulgada UNIÓN-K',
    body: `La **Línea Standard de UNIÓN-K** está pensada como la herramienta confiable y accesible para los trabajos diarios de pintura.\n\n## Características\n\n- Cerdas de buena absorción\n- Mango práctico y ligero\n- Férula reforzada\n- Ideal para todo terreno\n\n## Usos recomendados\n\nTrabajos generales de pintura, retoques domésticos y acabados rápidos.`
  },
  {
    folder: 'raw-honeycomb',
    name: 'Brocha Standard 2"',
    shortDescription: 'Práctica y de buen rendimiento para todo terreno. Ideal para paredes, marcos y labores cotidianas.',
    price: 4,
    weight: 'Línea Standard · Uso diario',
    category: 'Línea Standard',
    featured: false,
    order: 6,
    imageAlt: 'Brocha Standard de 2 pulgadas UNIÓN-K',
    body: `La **Brocha Standard de 2"** combina practicidad y buen rendimiento para todo terreno.\n\n## Características\n\n- Cerdas de buena absorción\n- Diseño confiable y accesible\n- Fácil limpieza\n\n## Usos recomendados\n\nTrabajos diarios de pintura en interiores, marcos y superficies de uso frecuente.`
  },
  {
    folder: 'dried-fruit-honey-gift-set',
    name: 'Brocha Standard 3"',
    shortDescription: 'Herramienta confiable para cubrir áreas medianas con economía y buen rendimiento diario.',
    price: 5.5,
    weight: 'Línea Standard · Uso diario',
    category: 'Línea Standard',
    featured: false,
    order: 7,
    imageAlt: 'Brocha Standard de 3 pulgadas UNIÓN-K',
    body: `La **Brocha Standard de 3"** es la opción práctica para avanzar rápido en trabajos cotidianos de pintura.\n\n## Características\n\n- Buena absorción de pintura\n- Mango cómodo\n- Rendimiento confiable\n\n## Usos recomendados\n\nParedes interiores, paneles y superficies amplias en proyectos diarios.`
  },
  {
    folder: 'honey-with-mixed-nuts',
    name: 'Brocha Standard 4"',
    shortDescription: 'Máxima cobertura en la línea Standard para trabajos rápidos en paredes y techos.',
    price: 7,
    weight: 'Línea Standard · Uso diario',
    category: 'Línea Standard',
    featured: false,
    order: 8,
    imageAlt: 'Brocha Standard de 4 pulgadas UNIÓN-K',
    body: `La **Brocha Standard de 4"** ofrece cobertura amplia y practicidad para los trabajos diarios de pintura.\n\n## Características\n\n- Cerdas de buena absorción\n- Herramienta confiable para todo terreno\n- Práctica y accesible\n\n## Usos recomendados\n\nParedes completas, techos y superficies extensas donde se requiere rapidez.`
  },
  {
    folder: 'lavender-infused-honey',
    name: 'Kit Profesional Brochas Master (4 Piezas)',
    shortDescription: 'Set completo de Brochas Master de 1", 2", 3" y 4". Calidad profesional UNIÓN-K para todo tipo de proyecto.',
    price: 28,
    weight: 'Set x 4 piezas (750-010 / 020 / 030 / 040)',
    category: 'Kits Profesionales',
    featured: true,
    order: 9,
    imageAlt: 'Kit de 4 Brochas Master UNIÓN-K',
    body: `El **Kit Profesional de Brochas Master UNIÓN-K** reúne las cuatro medidas esenciales (1", 2", 3" y 4") para cubrir desde detalles finos hasta paredes completas.\n\n## Incluye\n\n- 1 Brocha Master 1" (750-010)\n- 1 Brocha Master 2" (750-020)\n- 1 Brocha Master 3" (750-030)\n- 1 Brocha Master 4" (750-040)\n\n## Beneficios\n\n- Calidad profesional para madera, metal y mampostería\n- Mango ergonómico y cerdas de alta densidad\n- Ahorro al comprar el set completo`
  }
];

for (const p of productos) {
  const dir = path.join(productsDir, p.folder);
  if (!fs.existsSync(dir)) continue;
  const md = `---
name: '${p.name.replace(/'/g, "''")}'
shortDescription: "${p.shortDescription.replace(/"/g, '\\"')}"
image: ./main.jpg
imageAlt: "${p.imageAlt.replace(/"/g, '\\"')}"
gallery:
  - ./gallery-1.jpg
  - ./gallery-2.jpg
  - ./gallery-3.jpg
price: ${p.price}
weight: "${p.weight}"
purchaseLink: "${wa(`Hola, quiero consultar sobre ${p.name} de UNIÓN-K`)}"
category: "${p.category}"
inStock: true
featured: ${p.featured}
order: ${p.order}
---

${p.body}
`;
  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf8');
}

// 3. Reseñas en español
const reviewsPath = path.join(root, 'src/content/reviews.json');
if (fs.existsSync(reviewsPath)) {
  const raw = JSON.parse(fs.readFileSync(reviewsPath, 'utf8'));
  const list = Array.isArray(raw) ? raw : (raw.reviews || []);
  const nuevos = [
    { autor: 'Carlos Mendoza', titulo: 'Excelente calidad profesional', texto: 'Las brochas Master de UNIÓN-K no sueltan cerdas y dejan un acabado parejo. El pedido por WhatsApp fue rápido.' },
    { autor: 'María Rodríguez', titulo: 'Muy buen rendimiento', texto: 'Compré la Master de 3" y la de 1" para detalles. Muy resistentes y fáciles de lavar.' },
    { autor: 'José Gutiérrez', titulo: 'Pedido al mayor sin problemas', texto: 'Soy ferretero y los paquetes llegaron completos. La línea Standard se vende muy bien.' },
    { autor: 'Ana Pérez', titulo: 'Justo lo que buscaba', texto: 'La brocha de 4" cubrió toda la pared rapidísimo y la férula quedó firme.' }
  ];
  list.forEach((item, i) => {
    const t = nuevos[i % nuevos.length];
    for (const k of Object.keys(item)) {
      const lk = k.toLowerCase();
      if (['author', 'name', 'customer', 'client'].includes(lk) && typeof item[k] === 'string') item[k] = t.autor;
      else if (['title', 'headline', 'subject'].includes(lk) && typeof item[k] === 'string') item[k] = t.titulo;
      else if (['quote', 'text', 'content', 'body', 'review', 'comment', 'message'].includes(lk) && typeof item[k] === 'string') item[k] = t.texto;
      else if (['location', 'city', 'role'].includes(lk) && typeof item[k] === 'string') item[k] = 'Venezuela';
    }
  });
  fs.writeFileSync(reviewsPath, JSON.stringify(raw, null, 2), 'utf8');
}

// 4. Blog en español
const blogs = [
  {
    folder: 'a-year-in-the-life-of-our-hives',
    title: 'Cómo elegir y cuidar tus brochas UNIÓN-K',
    desc: 'Consejos prácticos para seleccionar la brocha adecuada y prolongar su vida útil.',
    body: `Elegir la brocha correcta marca la diferencia entre un trabajo lento y un acabado profesional.\n\n## 1. Elige el tamaño según la superficie\n- **1" y 2" Master:** recortes, marcos, molduras y detalles finos.\n- **3" Master:** puertas, paneles y áreas medianas.\n- **4" Master:** paredes completas y techos.\n\n## 2. Cuidado después de pintar\nLava las cerdas con agua o solvente según el tipo de pintura, seca en posición vertical con las cerdas hacia abajo y guarda la brocha para mantener la forma.`
  },
  {
    folder: 'pairing-honey-with-cheese-and-nuts',
    title: 'Diferencia entre la Línea Master y la Línea Standard',
    desc: 'Conoce cuándo usar cada línea de brochas UNIÓN-K según tu proyecto.',
    body: `En UNIÓN-K tenemos dos líneas pensadas para necesidades distintas.\n\n## Línea Master\nCalidad profesional para resultados impecables. Mango ergonómico, cerdas mixtas de alta densidad, férula resistente y máxima durabilidad en madera, metal y mampostería.\n\n## Línea Standard\nPracticidad y buen rendimiento para todo terreno. Cerdas de buena absorción, ideales para trabajos diarios de pintura con excelente relación costo-beneficio.`
  },
  {
    folder: 'planting-a-bee-friendly-garden',
    title: 'Cómo preparar la superficie antes de pintar',
    desc: 'Guía rápida para lograr un acabado uniforme y duradero con brochas UNIÓN-K.',
    body: `Una buena preparación ahorra pintura y garantiza un resultado uniforme.\n\n1. Limpia polvo, grasa y humedad de la superficie.\n2. Lija irregularidades y aplica masilla si es necesario.\n3. Usa cinta de enmascarar en bordes y marcos.\n4. Aplica la pintura con movimientos constantes usando la brocha adecuada al área.`
  },
  {
    folder: 'what-makes-raw-honey-different',
    title: '¡Si es UNIÓN-K, es bueno!',
    desc: 'Conoce nuestra fábrica de brochas y artículos para pintar en Venezuela.',
    body: `En **UNIÓN-K Group** fabricamos brochas y artículos para pintar con estándares profesionales para carpinteros, pintores, ferreterías y proyectos de construcción.\n\nContáctanos por WhatsApp al +58 424-260-2655 para cotizaciones al detal y al mayor.`
  }
];

for (const b of blogs) {
  const file = path.join(blogDir, b.folder, 'index.md');
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf8');
  const parts = content.split('---');
  if (parts.length >= 3) {
    let fm = parts[1];
    fm = fm.replace(/^title:.*$/m, `title: "${b.title.replace(/"/g, '\\"')}"`);
    fm = fm.replace(/^(description|excerpt|summary):.*$/m, `$1: "${b.desc.replace(/"/g, '\\"')}"`);
    content = `---${fm}---\n\n${b.body}\n`;
    fs.writeFileSync(file, content, 'utf8');
  }
}

console.log('✅ Listo: 9 productos, config.ts, reseñas y blog actualizados para UNIÓN-K.');
