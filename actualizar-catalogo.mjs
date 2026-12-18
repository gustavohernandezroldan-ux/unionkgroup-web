import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const productsDir = path.join(root, 'src/content/products');
const tmpDir = path.join(root, '.tmp-img');

// 1. Respaldo temporal de una imagen existente para los productos nuevos
if (fs.existsSync(productsDir)) {
  const firstDir = fs.readdirSync(productsDir).find(d => fs.statSync(path.join(productsDir, d)).isDirectory());
  if (firstDir) {
    fs.mkdirSync(tmpDir, { recursive: true });
    const srcFolder = path.join(productsDir, firstDir);
    for (const f of fs.readdirSync(srcFolder)) {
      if (/\.(jpg|jpeg|png|webp|avif)$/i.test(f)) {
        fs.copyFileSync(path.join(srcFolder, f), path.join(tmpDir, f));
      }
    }
    // Limpiamos todo el directorio de productos
    for (const d of fs.readdirSync(productsDir)) {
      fs.rmSync(path.join(productsDir, d), { recursive: true, force: true });
    }
  }
}
fs.mkdirSync(productsDir, { recursive: true });

const whatsapp = '584242602655';
const wa = (msg) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;

const items = [
  // Catálogo viejo: Master 1" a 4"
  { slug: 'brocha-master-1', name: 'Brocha Master 1" (750-010)', cat: 'Brochas Master', price: 5, feat: true, spec: 'Código 750-010 · Paquete x 24 und', desc: 'Ideal para recortes precisos, detalles en molduras, esquinas estrechas, bordes complejos y carpintería fina.', body: 'La **Brocha Master 1"** de UNIÓN-K ofrece calidad profesional para resultados impecables en madera, metal y mampostería.\n\n- Mango ergonómico\n- Cerdas mixtas de alta densidad\n- Férula resistente\n- Resistencia superior\n\n**Código:** 750-010 · **Paquete:** 24 unidades' },
  { slug: 'brocha-master-2', name: 'Brocha Master 2" (750-020)', cat: 'Brochas Master', price: 7, feat: true, spec: 'Código 750-020 · Paquete x 60 und', desc: 'Perfecta para recortes, acabados detallados, marcos de puertas y ventanas, rejas y superficies de precisión.', body: 'La **Brocha Master 2"** de UNIÓN-K brinda calidad profesional en todo tipo de superficie.\n\n- Mango ergonómico\n- Cerdas de alta densidad\n- Férula resistente\n\n**Código:** 750-020 · **Paquete:** 60 unidades' },
  { slug: 'brocha-master-3', name: 'Brocha Master 3" (750-030)', cat: 'Brochas Master', price: 9, feat: true, spec: 'Código 750-030 · Paquete x 36 und', desc: 'Excelente para áreas medianas, puertas, marcos grandes, paneles y paredes de interiores.', body: 'La **Brocha Master 3"** de UNIÓN-K está diseñada para mayor rendimiento y cobertura uniforme.\n\n- Mango ergonómico\n- Cerdas mixtas de alta densidad\n- Férula resistente\n\n**Código:** 750-030 · **Paquete:** 36 unidades' },
  { slug: 'brocha-master-4', name: 'Brocha Master 4" (750-040)', cat: 'Brochas Master', price: 11, feat: true, spec: 'Código 750-040 · Paquete x 24 und', desc: 'Diseñada para máxima rapidez en superficies planas extensas, paredes completas y techos.', body: 'La **Brocha Master 4"** de UNIÓN-K cubre grandes áreas con rapidez y acabado uniforme.\n\n- Mango ergonómico\n- Cerdas de alta densidad\n- Férula resistente\n\n**Código:** 750-040 · **Paquete:** 24 unidades' },

  // Mini rodillos y repuestos
  { slug: 'repuesto-mini-rodillo-2', name: 'Repuesto para Mini Rodillo 2"', cat: 'Mini Rodillos', price: 2, feat: false, spec: 'Medida: 2 pulgadas', desc: 'Repuesto de funda para mini rodillo de 2". Compatible con mango mini rodillo UNIÓN-K.', body: 'Repuesto para mini rodillo UNIÓN-K de **2 pulgadas**. Ideal para retoques y áreas pequeñas con acabado uniforme.' },
  { slug: 'repuesto-mini-rodillo-3', name: 'Repuesto para Mini Rodillo 3"', cat: 'Mini Rodillos', price: 2.5, feat: false, spec: 'Medida: 3 pulgadas', desc: 'Repuesto de funda para mini rodillo de 3". Práctico y resistente.', body: 'Repuesto para mini rodillo UNIÓN-K de **3 pulgadas**. Rendimiento confiable en trabajos diarios de pintura.' },
  { slug: 'repuesto-mini-rodillo-4', name: 'Repuesto para Mini Rodillo 4"', cat: 'Mini Rodillos', price: 3, feat: false, spec: 'Medida: 4 pulgadas', desc: 'Repuesto de funda para mini rodillo de 4". Mayor cobertura en espacios medianos.', body: 'Repuesto para mini rodillo UNIÓN-K de **4 pulgadas**. Cobertura rápida y pareja en superficies semi-lisas.' },
  { slug: 'mini-rodillo-con-repuesto-2', name: 'Mini Rodillo con Repuesto 2"', cat: 'Mini Rodillos', price: 4, feat: false, spec: 'Incluye mango + repuesto 2"', desc: 'Mini rodillo completo de 2" con repuesto incluido.', body: 'Mini rodillo UNIÓN-K de **2 pulgadas** con repuesto incluido. Cómodo para detalles, bordes y zonas reducidas.' },
  { slug: 'mini-rodillo-con-repuesto-3', name: 'Mini Rodillo con Repuesto 3"', cat: 'Mini Rodillos', price: 5, feat: false, spec: 'Incluye mango + repuesto 3"', desc: 'Mini rodillo completo de 3" con repuesto incluido.', body: 'Mini rodillo UNIÓN-K de **3 pulgadas** con repuesto incluido. Versátil para trabajos de pintura general.' },
  { slug: 'mini-rodillo-con-repuesto-4', name: 'Mini Rodillo con Repuesto 4"', cat: 'Mini Rodillos', price: 6, feat: false, spec: 'Incluye mango + repuesto 4"', desc: 'Mini rodillo completo de 4" con repuesto incluido.', body: 'Mini rodillo UNIÓN-K de **4 pulgadas** con repuesto incluido. Ideal para paredes y paneles medianos.' },

  // Kits
  { slug: 'kit-estandar', name: 'Kit Estándar de Pintura', cat: 'Kits Profesionales', price: 9, feat: true, spec: 'Bandeja + mango semiprofesional + funda 6 mm', desc: 'Kit Estándar: bandeja de polipropileno, mango semiprofesional y funda de pelo corto de 6 mm.', body: '**Kit Estándar UNIÓN-K** para trabajos prácticos y confiables.\n\n## Incluye\n- Bandeja de polipropileno\n- Mango semiprofesional\n- Funda de pelo corto de 6 mm' },
  { slug: 'kit-premium', name: 'Kit Premium de Pintura', cat: 'Kits Profesionales', price: 13, feat: true, spec: '3 piezas · Bandeja + mango semiprofesional + funda 6 mm', desc: 'Kit Premium de 3 piezas: bandeja de polipropileno, mango semiprofesional y funda de pelo corto de 6 mm.', body: '**Kit Premium UNIÓN-K** de 3 piezas para un mejor rendimiento.\n\n## Incluye\n- Bandeja de polipropileno\n- Mango semiprofesional\n- Funda de pelo corto de 6 mm' },
  { slug: 'kit-deluxe', name: 'Kit Deluxe de Pintura', cat: 'Kits Profesionales', price: 17, feat: true, spec: '3 piezas · Bandeja + mango profesional + funda 6 mm', desc: 'Kit Deluxe de 3 piezas: bandeja de polipropileno, mango profesional y funda de pelo corto de 6 mm.', body: '**Kit Deluxe UNIÓN-K** de 3 piezas con mango profesional para acabados exigentes.\n\n## Incluye\n- Bandeja de polipropileno\n- Mango profesional\n- Funda de pelo corto de 6 mm' },

  // Fundas 4"
  { slug: 'funda-4-texturizar', name: 'Funda 4" para Texturizar', cat: 'Fundas 4"', price: 4, feat: false, spec: '4 pulgadas · Texturizado', desc: 'Funda de 4" para texturizar superficies.', body: 'Funda UNIÓN-K de **4 pulgadas para texturizar**. Diseñada para aplicar recubrimientos y texturas de forma uniforme.' },
  { slug: 'funda-4-pelo-medio', name: 'Funda 4" Pelo Medio (Semi-rugosa)', cat: 'Fundas 4"', price: 4, feat: false, spec: '4 pulgadas · Pelo medio', desc: 'Funda de 4" de pelo medio para superficies semi-rugosas.', body: 'Funda UNIÓN-K de **4 pulgadas, pelo medio**, ideal para superficies semi-rugosas.' },
  { slug: 'funda-4-epoxy', name: 'Funda 4" Epoxy', cat: 'Fundas 4"', price: 5, feat: false, spec: '4 pulgadas · Epoxy', desc: 'Funda de 4" especial para aplicaciones de Epoxy.', body: 'Funda UNIÓN-K de **4 pulgadas tipo Epoxy**, resistente para aplicar recubrimientos epóxicos.' },
  { slug: 'funda-4-pelo-corto', name: 'Funda 4" Pelo Corto (Lisa y Semi-lisa)', cat: 'Fundas 4"', price: 4, feat: false, spec: '4 pulgadas · Pelo corto', desc: 'Funda de 4" de pelo corto para superficies lisas y semi-lisas.', body: 'Funda UNIÓN-K de **4 pulgadas, pelo corto**, para acabados finos en superficies lisas y semi-lisas.' },
  { slug: 'funda-4-pelo-largo', name: 'Funda 4" Pelo Largo (Rugosa)', cat: 'Fundas 4"', price: 4.5, feat: false, spec: '4 pulgadas · Pelo largo', desc: 'Funda de 4" de pelo largo para superficies rugosas.', body: 'Funda UNIÓN-K de **4 pulgadas, pelo largo**, diseñada para cubrir superficies rugosas.' },

  // Fundas 9"
  { slug: 'funda-9-texturizar', name: 'Funda 9" para Texturizar / Semi-rugosa', cat: 'Fundas 9"', price: 7, feat: false, spec: '9 pulgadas · Texturizado', desc: 'Funda de 9" para texturizar y superficies semi-rugosas.', body: 'Funda UNIÓN-K de **9 pulgadas para texturizar** y trabajar superficies semi-rugosas.' },
  { slug: 'funda-9-rugosa', name: 'Funda 9" Rugosa', cat: 'Fundas 9"', price: 7, feat: false, spec: '9 pulgadas · Rugosa', desc: 'Funda de 9" para superficies rugosas.', body: 'Funda UNIÓN-K de **9 pulgadas para superficies rugosas**, de gran cobertura.' },
  { slug: 'funda-9-pelo-medio', name: 'Funda 9" Pelo Medio', cat: 'Fundas 9"', price: 7, feat: false, spec: '9 pulgadas · Pelo medio', desc: 'Funda de 9" de pelo medio.', body: 'Funda UNIÓN-K de **9 pulgadas, pelo medio**, para paredes y techos.' },
  { slug: 'funda-9-pelo-corto', name: 'Funda 9" Pelo Corto (Superficie Lisa)', cat: 'Fundas 9"', price: 7, feat: false, spec: '9 pulgadas · Pelo corto', desc: 'Funda de 9" de pelo corto para superficies lisas.', body: 'Funda UNIÓN-K de **9 pulgadas, pelo corto**, para acabados lisos y parejos.' },
  { slug: 'funda-9-epoxy', name: 'Funda 9" Epoxy', cat: 'Fundas 9"', price: 8.5, feat: false, spec: '9 pulgadas · Epoxy', desc: 'Funda de 9" tipo Epoxy.', body: 'Funda UNIÓN-K de **9 pulgadas tipo Epoxy**, para recubrimientos epóxicos de alto desempeño.' },

  // Brochas Deluxe
  { slug: 'brocha-deluxe-1', name: 'Brocha Deluxe 1"', cat: 'Brochas Deluxe', price: 6, feat: false, spec: 'Medida: 1 pulgada', desc: 'Brocha Deluxe de 1" para acabados de precisión.', body: '**Brocha Deluxe 1"** de UNIÓN-K: acabado superior y precisión en detalles finos.' },
  { slug: 'brocha-deluxe-1-5', name: 'Brocha Deluxe 1.5"', cat: 'Brochas Deluxe', price: 7.5, feat: false, spec: 'Medida: 1.5 pulgadas', desc: 'Brocha Deluxe de 1.5" para recortes y molduras.', body: '**Brocha Deluxe 1.5"** de UNIÓN-K: rendimiento profesional en bordes y molduras.' },
  { slug: 'brocha-deluxe-2', name: 'Brocha Deluxe 2"', cat: 'Brochas Deluxe', price: 9, feat: false, spec: 'Medida: 2 pulgadas', desc: 'Brocha Deluxe de 2" para marcos y áreas medianas.', body: '**Brocha Deluxe 2"** de UNIÓN-K: calidad superior para marcos, puertas y recortes.' },
  { slug: 'brocha-deluxe-3', name: 'Brocha Deluxe 3"', cat: 'Brochas Deluxe', price: 11.5, feat: false, spec: 'Medida: 3 pulgadas', desc: 'Brocha Deluxe de 3" para paredes y paneles.', body: '**Brocha Deluxe 3"** de UNIÓN-K: excelente cobertura y durabilidad profesional.' },
  { slug: 'brocha-deluxe-4', name: 'Brocha Deluxe 4"', cat: 'Brochas Deluxe', price: 14, feat: false, spec: 'Medida: 4 pulgadas', desc: 'Brocha Deluxe de 4" para grandes superficies.', body: '**Brocha Deluxe 4"** de UNIÓN-K: acabado uniforme en paredes y techos.' },
  { slug: 'brocha-deluxe-5', name: 'Brocha Deluxe 5"', cat: 'Brochas Deluxe', price: 16.5, feat: false, spec: 'Medida: 5 pulgadas', desc: 'Brocha Deluxe de 5" de máxima cobertura.', body: '**Brocha Deluxe 5"** de UNIÓN-K: máxima cobertura para proyectos de gran formato.' },

  // Brochas Standard
  { slug: 'brocha-standard-1', name: 'Brocha Standard 1"', cat: 'Línea Standard', price: 3, feat: false, spec: 'Medida: 1 pulgada', desc: 'Práctica y accesible para trabajos diarios de pintura.', body: '**Brocha Standard 1"** de UNIÓN-K: cerdas de buena absorción para el día a día.' },
  { slug: 'brocha-standard-2', name: 'Brocha Standard 2"', cat: 'Línea Standard', price: 4, feat: false, spec: 'Medida: 2 pulgadas', desc: 'Brocha Standard 2" de buen rendimiento.', body: '**Brocha Standard 2"** de UNIÓN-K: herramienta confiable para todo terreno.' },
  { slug: 'brocha-standard-3', name: 'Brocha Standard 3"', cat: 'Línea Standard', price: 5.5, feat: false, spec: 'Medida: 3 pulgadas', desc: 'Brocha Standard 3" para áreas medianas.', body: '**Brocha Standard 3"** de UNIÓN-K: practicidad y buen rendimiento.' },
  { slug: 'brocha-standard-4', name: 'Brocha Standard 4"', cat: 'Línea Standard', price: 7, feat: false, spec: 'Medida: 4 pulgadas', desc: 'Brocha Standard 4" para paredes y techos.', body: '**Brocha Standard 4"** de UNIÓN-K: cobertura rápida en trabajos diarios.' },
  { slug: 'brocha-standard-5', name: 'Brocha Standard 5"', cat: 'Línea Standard', price: 8.5, feat: false, spec: 'Medida: 5 pulgadas', desc: 'Brocha Standard 5" de gran cobertura.', body: '**Brocha Standard 5"** de UNIÓN-K: máxima practicidad para superficies amplias.' },

  // Brochas Clásicas
  { slug: 'brocha-clasica-1', name: 'Brocha Clásica 1"', cat: 'Brochas Clásicas', price: 2.5, feat: false, spec: 'Medida: 1 pulgada', desc: 'Brocha Clásica 1" de UNIÓN-K.', body: '**Brocha Clásica 1"** de UNIÓN-K: diseño tradicional y confiable.' },
  { slug: 'brocha-clasica-2', name: 'Brocha Clásica 2"', cat: 'Brochas Clásicas', price: 3.5, feat: false, spec: 'Medida: 2 pulgadas', desc: 'Brocha Clásica 2" de UNIÓN-K.', body: '**Brocha Clásica 2"** de UNIÓN-K: rendimiento constante en cada aplicación.' },
  { slug: 'brocha-clasica-3', name: 'Brocha Clásica 3"', cat: 'Brochas Clásicas', price: 5, feat: false, spec: 'Medida: 3 pulgadas', desc: 'Brocha Clásica 3" de UNIÓN-K.', body: '**Brocha Clásica 3"** de UNIÓN-K: equilibrio entre cobertura y control.' },
  { slug: 'brocha-clasica-4', name: 'Brocha Clásica 4"', cat: 'Brochas Clásicas', price: 6.5, feat: false, spec: 'Medida: 4 pulgadas', desc: 'Brocha Clásica 4" de UNIÓN-K.', body: '**Brocha Clásica 4"** de UNIÓN-K: cobertura práctica para trabajos generales.' }
];

function getImg(name) {
  const fallback = path.join(tmpDir, 'main.jpg');
  const target = path.join(tmpDir, name);
  return fs.existsSync(target) ? target : fallback;
}

items.forEach((p, idx) => {
  const dir = path.join(productsDir, p.slug);
  fs.mkdirSync(dir, { recursive: true });

  const mainSrc = getImg('main.jpg');
  if (fs.existsSync(mainSrc)) fs.copyFileSync(mainSrc, path.join(dir, 'main.jpg'));
  ['gallery-1.jpg', 'gallery-2.jpg', 'gallery-3.jpg'].forEach((g, i) => {
    const srcG = fs.existsSync(path.join(tmpDir, g)) ? path.join(tmpDir, g) : mainSrc;
    if (fs.existsSync(srcG)) fs.copyFileSync(srcG, path.join(dir, g));
  });

  const md = `---
name: '${p.name.replace(/'/g, "''")}'
shortDescription: "${p.desc.replace(/"/g, '\\"')}"
image: ./main.jpg
imageAlt: "${p.name.replace(/"/g, '\\"')} UNIÓN-K"
gallery:
  - ./gallery-1.jpg
  - ./gallery-2.jpg
  - ./gallery-3.jpg
price: ${p.price}
weight: "${p.spec.replace(/"/g, '\\"')}"
purchaseLink: "${wa(`Hola, quiero consultar sobre ${p.name} de UNIÓN-K`)}"
category: "${p.cat}"
inStock: true
featured: ${p.feat}
order: ${idx + 1}
---

${p.body}
`;
  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf8');
});

fs.rmSync(tmpDir, { recursive: true, force: true });
console.log(`✅ Catálogo UNIÓN-K actualizado: ${items.length} productos creados.`);
