import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const userPhotosDir = path.join(root, 'fotos-unionk');
const productsDir = path.join(root, 'src/content/products');
const imagesDir = path.join(root, 'src/assets/images');
const blogDir = path.join(root, 'src/content/blog');
const pagesDir = path.join(root, 'src/pages');
const componentsDir = path.join(root, 'src/components');
const configPath = path.join(root, 'src/config.ts');

const allPhotos = fs.existsSync(userPhotosDir)
  ? fs.readdirSync(userPhotosDir)
      .filter(f => !f.startsWith('.') && !f.startsWith('~'))
      .map(f => path.join(userPhotosDir, f))
  : [];

const productPool = allPhotos.filter(p => /brocha|mango|estante|modelo|img_2110/i.test(path.basename(p)));
const farmPool = allPhotos.filter(p => /camion|fachada|galpon|recepcion/i.test(path.basename(p)));
const galleryPool = allPhotos;

const pick = (pool, idx, fallbackPool = allPhotos) => {
  const arr = pool.length ? pool : fallbackPool;
  if (!arr.length) return null;
  return arr[idx % arr.length];
};

const escapeXml = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function makeBrandSvg(title, subtitle = '', width = 1200, height = 800) {
  return Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="${width}" height="${height}" fill="#FFFFFF"/>
    <rect x="0" y="0" width="${width}" height="${Math.round(height * 0.035)}" fill="#FDE047"/>
    <rect x="0" y="${height - Math.round(height * 0.035)}" width="${width}" height="${Math.round(height * 0.035)}" fill="#0049A6"/>
    <circle cx="${Math.round(width * 0.5)}" cy="${Math.round(height * 0.38)}" r="${Math.round(Math.min(width, height) * 0.18)}" fill="#FDE047" opacity="0.45"/>
    <text x="50%" y="${Math.round(height * 0.38)}" text-anchor="middle" dominant-baseline="middle" font-family="Arial Black, Impact, sans-serif" font-weight="900" font-size="${Math.round(width * 0.085)}" fill="#0049A6">UNIÓN-K</text>
    <text x="50%" y="${Math.round(height * 0.58)}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="700" font-size="${Math.round(width * 0.042)}" fill="#1D1D1B">${escapeXml(title)}</text>
    ${subtitle ? `<text x="50%" y="${Math.round(height * 0.65)}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-style="italic" font-size="${Math.round(width * 0.028)}" fill="#0049A6">${escapeXml(subtitle)}</text>` : ''}
    <text x="50%" y="${Math.round(height * 0.78)}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="600" font-size="${Math.round(width * 0.024)}" fill="#1D1D1B">¡Si es UNIÓN-K, es bueno!</text>
  </svg>`);
}

async function writeImage(dest, sourcePhoto, brandTitle, subtitle, width = 900, height = 900) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const ext = path.extname(dest).toLowerCase();
  try {
    let input;
    if (sourcePhoto) {
      input = sourcePhoto;
    } else {
      input = makeBrandSvg(brandTitle, subtitle, width, height);
    }
    let pipeline = sharp(input).resize(width, height, { fit: 'cover' });
    if (ext === '.png') pipeline = pipeline.png();
    else if (ext === '.webp') pipeline = pipeline.webp({ quality: 86 });
    else pipeline = pipeline.jpeg({ quality: 86 });
    await pipeline.toFile(dest);
  } catch (e) {
    console.warn('Aviso con imagen', dest, '-', e.message);
    try {
      const buf = await sharp(makeBrandSvg(brandTitle, subtitle, width, height))
        .resize(width, height, { fit: 'cover' })
        .jpeg({ quality: 86 })
        .toBuffer();
      if (ext === '.png') await sharp(buf).png().toFile(dest);
      else if (ext === '.webp') await sharp(buf).webp().toFile(dest);
      else fs.writeFileSync(dest, buf);
    } catch (e2) {
      console.warn('No se pudo generar respaldo para', dest);
    }
  }
}

// 1. Productos
if (fs.existsSync(productsDir)) {
  const folders = fs.readdirSync(productsDir).filter(f => fs.statSync(path.join(productsDir, f)).isDirectory());
  folders.forEach(async (folder, idx) => {
    const dir = path.join(productsDir, folder);
    const mdPath = path.join(dir, 'index.md');
    let name = folder.replace(/-/g, ' ');
    let category = 'Productos UNIÓN-K';

    if (fs.existsSync(mdPath)) {
      const md = fs.readFileSync(mdPath, 'utf8');
      const mName = md.match(/^name:\s*['"]?([^'"\n]+)['"]?/m);
      const mCat = md.match(/^category:\s*['"]?([^'"\n]+)['"]?/m);
      if (mName) name = mName[1];
      if (mCat) category = mCat[1];
    }

    const mainPhoto = pick(productPool, idx);
    const g1 = pick(productPool, idx + 1);
    const g2 = pick(productPool, idx + 2);
    const g3 = pick(productPool, idx + 3);

    await writeImage(path.join(dir, 'main.jpg'), mainPhoto, name, category, 900, 900);
    await writeImage(path.join(dir, 'gallery-1.jpg'), g1, name, category, 900, 900);
    await writeImage(path.join(dir, 'gallery-2.jpg'), g2, name, category, 900, 900);
    await writeImage(path.join(dir, 'gallery-3.jpg'), g3, name, category, 900, 900);
  });
}

// 2. Imágenes generales de la plantilla (hero, farm, gallery, home)
if (fs.existsSync(imagesDir)) {
  const walk = (dir) => {
    let out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out = out.concat(walk(full));
      else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) out.push(full);
    }
    return out;
  };

  const allTemplateImgs = walk(imagesDir);
  let gIdx = 0;
  let fIdx = 0;

  for (const imgPath of allTemplateImgs) {
    const rel = path.relative(imagesDir, imgPath).toLowerCase();
    let photo = null;
    let title = 'UNIÓN-K';
    let subtitle = 'Brochas y artículos para pintar';

    if (rel.includes('farm') || rel.includes('about')) {
      photo = pick(farmPool, fIdx++, allPhotos);
      title = 'Fábrica UNIÓN-K';
      subtitle = 'Calidad profesional para resultados impecables';
    } else if (rel.includes('gallery')) {
      photo = pick(galleryPool, gIdx++, allPhotos);
      title = 'Galería UNIÓN-K';
      subtitle = 'Brochas, rodillos y acabados profesionales';
    } else if (rel.includes('blog')) {
      photo = pick(productPool, gIdx++, allPhotos);
      title = 'Consejos de pintura';
      subtitle = 'Blog UNIÓN-K';
    } else if (rel.includes('home') || rel.includes('hero')) {
      photo = pick(productPool, gIdx++, allPhotos) || pick(allPhotos, 0);
      title = 'Brochas y Rodillos UNIÓN-K';
      subtitle = '¡Si es UNIÓN-K, es bueno!';
    } else {
      photo = pick(allPhotos, gIdx++, allPhotos);
    }

    const isWide = /hero|gallery|farm|home|blog/.test(rel);
    await writeImage(imgPath, photo, title, subtitle, isWide ? 1600 : 900, isWide ? 1000 : 900);
  }
}

// 3. Imágenes de blog
if (fs.existsSync(blogDir)) {
  const blogs = fs.readdirSync(blogDir).filter(f => fs.statSync(path.join(blogDir, f)).isDirectory());
  let bIdx = 0;
  for (const folder of blogs) {
    const dir = path.join(blogDir, folder);
    const files = fs.readdirSync(dir).filter(f => /\.(jpe?g|png|webp)$/i.test(f));
    for (const f of files) {
      const photo = pick(productPool, bIdx++, allPhotos);
      await writeImage(path.join(dir, f), photo, 'Blog UNIÓN-K', 'Consejos de pintura', 1200, 800);
    }
  }
}

// 4. Limpiar textos de miel/abejas en config.ts
if (fs.existsSync(configPath)) {
  let cfg = fs.readFileSync(configPath, 'utf8');
  cfg = cfg
    .replace(/Our Farm/g, 'Nosotros')
    .replace(/Shop Raw Honey/g, 'Catálogo de Productos')
    .replace(/Customer Reviews/g, 'Reseñas de Clientes')
    .replace(/Page not found/g, 'Página no encontrada')
    .replace(/This page buzzed off\./g, 'Esta página no existe.')
    .replace(/Meet the family and the bees behind[^"']*/gi, 'Conoce Unión K Group, fábrica de brochas y artículos para pintar en Venezuela.')
    .replace(/Shop raw wildflower honey[^"']*/gi, 'Explora nuestras brochas, rodillos y artículos para pintar. Consulta y realiza tu pedido por WhatsApp.')
    .replace(/Read what our customers say about our raw honey[^"']*/gi, 'Opiniones de clientes sobre los productos de UNIÓN-K.')
    .replace(/Stories from the apiary[^"']*/gi, 'Consejos de pintura, cuidado de brochas y novedades de UNIÓN-K.')
    .replace(/A look around our apiary[^"']*/gi, 'Fotos de nuestros productos, fábrica y acabados de pintura.')
    .replace(/Questions about our honey[^"']*/gi, '¿Consultas sobre productos o pedidos al mayor? Contáctanos por WhatsApp o correo.');
  fs.writeFileSync(configPath, cfg, 'utf8');
}

// 5. Limpiar textos visibles en .astro (sin tocar estilos ni scripts)
function cleanVisibleText(html) {
  const parts = html.split(/(<[^>]+>)/g);
  return parts.map((part, i) => {
    if (i % 2 === 1) return part;
    return part
      .replace(/Beehives Honeybee Apiary/gi, 'UNIÓN-K')
      .replace(/raw honey/gi, 'artículos para pintar')
      .replace(/honeycomb/gi, 'brochas profesionales')
      .replace(/honey/gi, 'pintura')
      .replace(/beekeeping|beekeeper|bees|apiary|hives?/gi, 'pintura')
      .replace(/\bmiel\b/gi, 'pintura')
      .replace(/abejas?|colmenas?|panal/gi, 'brochas');
  }).join('');
}

function processAstroDir(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) processAstroDir(full);
    else if (entry.name.endsWith('.astro')) {
      let content = fs.readFileSync(full, 'utf8');
      const fmEnd = content.indexOf('---', 3);
      if (fmEnd !== -1) {
        const frontmatter = content.slice(0, fmEnd + 3);
        let body = content.slice(fmEnd + 3);
        const protectedBlocks = [];
        body = body.replace(/<(style|script)[\s\S]*?<\/\1>/gi, (m) => {
          protectedBlocks.push(m);
          return `___PROTECTED_${protectedBlocks.length - 1}___`;
        });
        body = cleanVisibleText(body);
        body = body.replace(/___PROTECTED_(\d+)___/g, (_, idx) => protectedBlocks[Number(idx)]);
        fs.writeFileSync(full, frontmatter + body, 'utf8');
      }
    }
  }
}
processAstroDir(pagesDir);
processAstroDir(componentsDir);

console.log(`✅ Listo. Fotos detectadas: ${allPhotos.length} (productos: ${productPool.length}, fábrica: ${farmPool.length}). Imágenes y textos de miel/abejas reemplazados.`);
