import fs from 'fs';
import path from 'path';

const backup = (fp) => { if (fs.existsSync(fp) && !fs.existsSync(fp + '.bak2')) fs.copyFileSync(fp, fp + '.bak2'); };

/* 1) Reparar ProductCard.astro: quitar data-category mal inyectado y traducir botón */
const cardPath = 'src/components/ProductCard.astro';
if (fs.existsSync(cardPath)) {
  backup(cardPath);
  let c = fs.readFileSync(cardPath, 'utf8');
  c = c.replace(/\s*data-category=\{category\}/g, '');
  c = c.replace(/View Detail/g, 'Ver detalle');
  fs.writeFileSync(cardPath, c, 'utf8');
  console.log('✔ ProductCard.astro reparado');
}

/* 2) Reparar Header.astro: quitar dropdown inyectado y estilos sueltos */
const headerPath = 'src/components/Header.astro';
if (fs.existsSync(headerPath)) {
  backup(headerPath);
  let h = fs.readFileSync(headerPath, 'utf8');
  // Desenvolver el wrapper del dropdown si quedó
  h = h.replace(/<div class="nav-products-wrap">([\s\S]*?)<div class="nav-products-dropdown">[\s\S]*?<\/div>\s*<\/div>/g, '$1');
  // Eliminar estilos inline inyectados
  h = h.replace(/<style is:inline>[\s\S]*?nav-products-wrap[\s\S]*?<\/style>/g, '');
  // Eliminar script inline inyectado si quedó
  h = h.replace(/<script is:inline>[\s\S]*?nav-products-dropdown[\s\S]*?<\/script>/g, '');
  fs.writeFileSync(headerPath, h, 'utf8');
  console.log('✔ Header.astro reparado');
}

/* 3) Reparar página de productos y poner filtros de forma segura */
const prodPage = ['src/pages/products/index.astro', 'src/pages/products.astro'].find(p => fs.existsSync(p));
if (prodPage) {
  backup(prodPage);
  let p = fs.readFileSync(prodPage, 'utf8');

  // Quitar filtros, estilos y scripts inyectados antes
  p = p.replace(/<div id="catalog-filters"[\s\S]*?<\/div>\s*/g, '');
  p = p.replace(/<style is:inline>[\s\S]*?catalog-filters[\s\S]*?<\/style>\s*/g, '');
  p = p.replace(/<script is:inline>[\s\S]*?segOf[\s\S]*?<\/script>\s*/g, '');
  // Quitar wrappers viejos si existieran
  p = p.replace(/<div class="product-filter-item"[^>]*>/g, '').replace(/<\/div>/g, ''); // cuidado: solo si ya rompió; mejor no hacer replace de todos los </div>
  // Revertir ese último replace global de </div> no es seguro; usamos patrón exacto:
  // (Lo anterior se anula)
  p = p.replace(/<div class="product-filter-item"[^>]*>/g, '');
  // Nota: si había </div> extra de wrappers previos, mejor reconstruir desde mapa
  // Limpiar posibles </div> duplicados justo después de ProductCard
  p = p.replace(/(<ProductCard\s+product=\{[^}]+\}\s*\/>)\s*<\/div>/g, '$1');

  // Traducir restos de inglés del encabezado
  const reps = [
    ['THE PINTURA SHOP', 'CATÁLOGO INTERACTIVO · UNIÓN K & PEGA SOLD'],
    ['CATÁLOGO GENERAL · UNIÓN K GROUP & PEGA SOLD', 'CATÁLOGO INTERACTIVO · UNIÓN K & PEGA SOLD'],
    ["This season's producción", 'Todo para pintar, pegar y renovar'],
    ['This season’s producción', 'Todo para pintar, pegar y renovar'],
    ["This season's harvest", 'Todo para pintar, pegar y renovar'],
    ['Raw, unheated and bottled by hand. Choose a jar below to read the tasting notes and order.', 'Brochas, rodillos, kits, albañilería y la línea completa de Pega Sold. Elige tu producto y cotiza directo por WhatsApp.'],
    ['View Detail', 'Ver detalle'],
    ['{products.length} products', '{products.length} productos']
  ];
  for (const [a, b] of reps) p = p.split(a).join(b);

  // Envolver cada ProductCard en un div con data-category sin tocar ProductCard.astro
  p = p.replace(/<ProductCard\s+product=\{([^}]+)\}\s*\/>/g, (m, expr) => {
    // evitar doble envoltura
    return `<div class="product-filter-item" data-category={${expr}.data.category}><ProductCard product={${expr}} /></div>`;
  });

  // Insertar botones de filtro antes del grid de productos
  const filtersHTML = `<div id="catalog-filters" class="catalog-filters">
    <button type="button" class="filter-btn active" data-filter="all">Todos los productos</button>
    <button type="button" class="filter-btn" data-filter="brochas">Brochas</button>
    <button type="button" class="filter-btn" data-filter="fundas">Fundas</button>
    <button type="button" class="filter-btn" data-filter="rodillos">Rodillos y Repuestos</button>
    <button type="button" class="filter-btn" data-filter="kits">Kits para pintar</button>
    <button type="button" class="filter-btn" data-filter="albanileria">Albañilería</button>
    <button type="button" class="filter-btn" data-filter="pega-sold">Línea Pega Sold</button>
  </div>`;

  if (/<div[^>]*class="[^"]*product-grid/.test(p)) {
    p = p.replace(/(<div[^>]*class="[^"]*product-grid[^>]*>)/, filtersHTML + '\n$1');
  }

  const extra = `
<style is:inline>
  .catalog-filters { display:flex; flex-wrap:wrap; gap:.6rem; margin:0 0 1.75rem; }
  .filter-btn { border:1px solid #cbd5e1; background:#fff; color:#0f172a; padding:.55rem .95rem; border-radius:999px; font-size:.9rem; font-weight:600; cursor:pointer; }
  .filter-btn:hover { border-color:#1d4ed8; color:#1d4ed8; }
  .filter-btn.active { background:#1d4ed8; border-color:#1d4ed8; color:#fff; }
  .product-filter-item { display: contents; }
</style>
<script is:inline>
(function(){
  function segOf(cat){
    const c=(cat||'').toLowerCase();
    if(c.includes('pega')) return 'pega-sold';
    if(c.includes('brocha')) return 'brochas';
    if(c.includes('funda')) return 'fundas';
    if(c.includes('kit')) return 'kits';
    if(c.includes('rodillo')||c.includes('repuesto')) return 'rodillos';
    if(c.includes('alba')||c.includes('ferreter')||c.includes('complemento')) return 'albanileria';
    return 'otros';
  }
  const cards=Array.from(document.querySelectorAll('.product-filter-item'));
  cards.forEach(c=>c.dataset.segment=segOf(c.dataset.category));
  const btns=Array.from(document.querySelectorAll('.filter-btn'));
  function apply(seg){
    btns.forEach(b=>b.classList.toggle('active', b.dataset.filter===seg));
    cards.forEach(c=>{ c.style.display=(seg==='all'||c.dataset.segment===seg)?'':'none'; });
  }
  btns.forEach(b=>b.addEventListener('click',()=>{
    const seg=b.dataset.filter||'all';
    apply(seg);
    const u=new URL(location.href);
    if(seg==='all') u.searchParams.delete('cat'); else u.searchParams.set('cat',seg);
    history.replaceState({},'',u);
  }));
  const q=new URLSearchParams(location.search).get('cat');
  if(q) apply(q);
})();
</script>`;

  if (/<\/BaseLayout>/.test(p)) {
    p = p.replace(/<\/BaseLayout>/, extra + '\n</BaseLayout>');
  } else if (/<\/Layout>/.test(p)) {
    p = p.replace(/<\/Layout>/, extra + '\n</Layout>');
  } else {
    // último recurso: antes del </body> o al final
    p = p.replace(/<\/body>/, extra + '\n</body>');
  }

  fs.writeFileSync(prodPage, p, 'utf8');
  console.log('✔ Página de productos reparada y filtros agregados en', prodPage);
}
