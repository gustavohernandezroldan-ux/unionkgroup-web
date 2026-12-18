import fs from 'fs';
import path from 'path';

const skip = new Set(['node_modules', '.astro', 'dist', '.git']);
function walk(d) {
  let out = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!skip.has(e.name)) out = out.concat(walk(p)); }
    else out.push(p);
  }
  return out;
}

let cleaned = 0;
for (const fp of walk('src')) {
  if (!fp.endsWith('.astro')) continue;
  let t = fs.readFileSync(fp, 'utf8');
  const o = t;

  // Limpiar scripts/estilos inyectados anteriormente con filtros o dropdown
  t = t.replace(/<script\b[^>]*>[\s\S]*?(?:segmentOf|segFromText|segOf|nav-products-wrap|nav-products-dropdown|unionk-dropdown-script|filter-btn)[\s\S]*?<\/script>\s*/gi, '');
  t = t.replace(/<style\b[^>]*>[\s\S]*?(?:catalog-filters|filter-btn|nav-products-wrap|uk-nav-wrap)[\s\S]*?<\/style>\s*/gi, '');
  t = t.replace(/<script\b[^>]*src=["']\/uk-global\.js[^>]*>\s*<\/script>\s*/gi, '');
  t = t.replace(/\s*data-category=\{category\}/g, '');

  if (t !== o) {
    fs.writeFileSync(fp, t, 'utf8');
    cleaned++;
    console.log('Limpiado:', fp);
  }
}

// Insertar script global en los layouts
const layouts = ['src/layouts/BaseLayout.astro', 'src/layouts/Layout.astro'].filter(f => fs.existsSync(f));
for (const lf of layouts) {
  let lt = fs.readFileSync(lf, 'utf8');
  const tag = '<script is:inline src="/uk-global.js?v=3"></script>';
  if (!lt.includes('/uk-global.js')) {
    if (/<\/body>/i.test(lt)) lt = lt.replace(/<\/body>/i, tag + '\n</body>');
    else lt += '\n' + tag;
    fs.writeFileSync(lf, lt, 'utf8');
    console.log('Script global agregado a:', lf);
  }
}
console.log('Archivos .astro limpiados:', cleaned);
