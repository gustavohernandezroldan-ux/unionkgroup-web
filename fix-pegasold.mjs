import fs from 'fs';
import path from 'path';

/* 1) ProductCard.astro: poner data-category y clase product-card en el elemento raíz */
const cardPath = 'src/components/ProductCard.astro';
if (fs.existsSync(cardPath)) {
  let c = fs.readFileSync(cardPath, 'utf8');
  c = c.replace(/View Detail/g, 'Ver detalle');
  // Quitar inyecciones previas mal hechas
  c = c.replace(/\s*data-category=\{category\}/g, '');

  // Encontrar primer tag HTML después del frontmatter
  const fmEnd = c.indexOf('---', 3);
  if (fmEnd !== -1) {
    const head = c.slice(0, fmEnd + 3);
    let body = c.slice(fmEnd + 3);
    body = body.replace(/<([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>/, (m, tag, attrs, selfClose) => {
      let newAttrs = attrs;
      if (!/class=/.test(newAttrs)) newAttrs += ' class="product-card"';
      else newAttrs = newAttrs.replace(/class="([^"]*)"/, 'class="$1 product-card"');
      if (!/data-category=/.test(newAttrs)) newAttrs += ' data-category={category}';
      return `<${tag}${newAttrs}${selfClose}>`;
    });
    c = head + body;
  }
  fs.writeFileSync(cardPath, c, 'utf8');
  console.log('✔ ProductCard.astro actualizado con data-category');
}

/* 2) Página de productos: filtros limpios y script que lee data-category */
const prodPage = ['src/pages/products/index.astro', 'src/pages/products.astro'].find(p => fs.existsSync(p));
if (prodPage) {
  let p = fs.readFileSync(prodPage, 'utf8');

  // Limpiar bloques previos
  p = p.replace(/<div id="catalog-filters"[\s\S]*?<\/div>\s*/g, '');
  p = p.replace(/<style is:inline>[\s\S]*?catalog-filters[\s\S]*?<\/style>\s*/g, '');
  p = p.replace(/<script is:inline>[\s\S]*?catalog-filters[\s\S]*?<\/script>\s*/g, '');
  p = p.replace(/<style is:inline>[\s\S]*?filter-btn[\s\S]*?<\/style>\s*/g, '');
  p = p.replace(/<script is:inline>[\s\S]*?segFromText[\s\S]*?<\/script>\s*/g, '');
  p = p.replace(/<script is:inline>[\s\S]*?segOf[\s\S]*?<\/script>\s*/g, '');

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
  function init(){
    const grid = document.querySelector('.product-grid');
    if(!grid) return;
    const cards = Array.from(grid.children);
    cards.forEach(card => {
      const catEl = card.matches('[data-category]') ? card : card.querySelector('[data-category]');
      const cat = catEl ? catEl.getAttribute('data-category') : card.textContent;
      card.dataset.segment = segOf(cat);
    });
    const btns = Array.from(document.querySelectorAll('.filter-btn'));
    function apply(seg){
      btns.forEach(b => b.classList.toggle('active', b.dataset.filter === seg));
      cards.forEach(c => { c.style.display = (seg === 'all' || c.dataset.segment === seg) ? '' : 'none'; });
    }
    btns.forEach(b => b.addEventListener('click', () => {
      const seg = b.dataset.filter || 'all';
      apply(seg);
      const u = new URL(location.href);
      if (seg === 'all') u.searchParams.delete('cat'); else u.searchParams.set('cat', seg);
      history.replaceState({}, '', u);
    }));
    const q = new URLSearchParams(location.search).get('cat');
    if (q) apply(q);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
</script>`;

  if (/<\/BaseLayout>/.test(p)) p = p.replace(/<\/BaseLayout>/, extra + '\n</BaseLayout>');
  else if (/<\/Layout>/.test(p)) p = p.replace(/<\/Layout>/, extra + '\n</Layout>');
  else p += extra;

  fs.writeFileSync(prodPage, p, 'utf8');
  console.log('✔ Página de productos actualizada:', prodPage);
}

/* 3) Header.astro: dropdown estático en Productos (CSS puro) */
const headerPath = 'src/components/Header.astro';
if (fs.existsSync(headerPath)) {
  let h = fs.readFileSync(headerPath, 'utf8');

  // Limpiar scripts/estilos inyectados antes
  h = h.replace(/<script is:inline>[\s\S]*?nav-products-wrap[\s\S]*?<\/script>\s*/g, '');
  h = h.replace(/<style is:inline>[\s\S]*?nav-products-wrap[\s\S]*?<\/style>\s*/g, '');

  // Si ya existe el dropdown estático, no duplicar
  if (!h.includes('nav-products-dropdown')) {
    // Buscar el enlace a Productos (puede estar como <a href="/products/">Productos</a> o con clases)
    h = h.replace(
      /(<a\b[^>]*href=["']\/products\/?["'][^>]*>[\s\S]*?Productos[\s\S]*?<\/a>)/i,
      `<div class="nav-products-wrap">
        $1
        <div class="nav-products-dropdown">
          <a href="/products/">Todos los productos</a>
          <a href="/products/?cat=brochas">Brochas</a>
          <a href="/products/?cat=fundas">Fundas</a>
          <a href="/products/?cat=rodillos">Rodillos y Repuestos</a>
          <a href="/products/?cat=kits">Kits para pintar</a>
          <a href="/products/?cat=albanileria">Albañilería</a>
          <a href="/products/?cat=pega-sold">Línea Pega Sold</a>
        </div>
      </div>`
    );
  }

  // Añadir estilos scoped (normales, no is:inline) al final si no existen
  if (!h.includes('.nav-products-wrap')) {
    // fallback por si el enlace estaba con otro texto/estructura: añadir CSS + JS mínimo
  }
  const css = `
<style>
  .nav-products-wrap { position: relative; display: inline-flex; align-items: center; }
  .nav-products-dropdown {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    min-width: 220px;
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(15,23,42,.14);
    padding: .45rem 0;
    z-index: 999;
  }
  .nav-products-wrap:hover .nav-products-dropdown,
  .nav-products-wrap:focus-within .nav-products-dropdown { display: block; }
  .nav-products-dropdown a {
    display: block;
    padding: .55rem 1rem;
    color: #0f172a;
    font-size: .92rem;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
  }
  .nav-products-dropdown a:hover { background: #eff6ff; color: #1d4ed8; }
</style>`;
  if (!h.includes('.nav-products-wrap {') && !h.includes('.nav-products-wrap{')) {
    h = h.replace(/<\/header>/, css + '\n</header>');
    if (!h.includes('.nav-products-wrap')) h += css;
  }
  fs.writeFileSync(headerPath, h, 'utf8');
  console.log('✔ Header.astro actualizado con menú desplegable');
}
