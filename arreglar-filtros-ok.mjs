import fs from 'fs';

const prodPage = ['src/pages/products/index.astro', 'src/pages/products.astro'].find(p => fs.existsSync(p));
if (!prodPage) { console.error('No se encontró la página de productos'); process.exit(1); }

let p = fs.readFileSync(prodPage, 'utf8');

/* 1) Limpiar restos anteriores de filtros/estilos/scripts inyectados */
p = p.replace(/<div id="catalog-filters"[\s\S]*?<\/div>\s*/g, '');
p = p.replace(/<style is:inline>[\s\S]*?catalog-filters[\s\S]*?<\/style>\s*/g, '');
p = p.replace(/<style is:inline>[\s\S]*?filter-btn[\s\S]*?<\/style>\s*/g, '');
p = p.replace(/<script is:inline>[\s\S]*?segOf[\s\S]*?<\/script>\s*/g, '');
p = p.replace(/<script is:inline>[\s\S]*?segFromText[\s\S]*?<\/script>\s*/g, '');

/* 2) Desenvolver wrappers anteriores si quedaron */
p = p.replace(/<div class="product-(?:filter-item|item)"[^>]*>\s*(<ProductCard[\s\S]*?\/>)\s*<\/div>/g, '$1');

/* 3) Envolver cada <ProductCard> con su data-category usando la variable real del map */
p = p.replace(/<ProductCard\s+product=\{([^}]+)\}\s*\/>/g, (m, expr) => {
  const v = expr.trim();
  return `<div class="product-item" data-category={${v}.data?.category || ${v}.category || ''}><ProductCard product={${v}} /></div>`;
});

/* 4) Insertar botones de filtro antes del grid/contenedor de productos */
const filtersHTML = `<div id="catalog-filters" class="catalog-filters">
  <button type="button" class="filter-btn active" data-filter="all">Todos los productos</button>
  <button type="button" class="filter-btn" data-filter="brochas">Brochas</button>
  <button type="button" class="filter-btn" data-filter="fundas">Fundas</button>
  <button type="button" class="filter-btn" data-filter="rodillos">Rodillos y Repuestos</button>
  <button type="button" class="filter-btn" data-filter="kits">Kits para pintar</button>
  <button type="button" class="filter-btn" data-filter="albanileria">Albañilería</button>
  <button type="button" class="filter-btn" data-filter="pega-sold">Línea Pega Sold</button>
</div>`;

if (/<div[^>]*class="[^"]*(?:product-grid|products-grid|grid)[^"]*"/.test(p)) {
  p = p.replace(/(<div[^>]*class="[^"]*(?:product-grid|products-grid|grid)[^"]*"[^>]*>)/, filtersHTML + '\n$1');
} else {
  p = p.replace(/(<section\b[^>]*>)/, '$1\n' + filtersHTML);
}

/* 5) Estilos + script de filtrado robusto */
const extra = `
<style is:inline>
  .catalog-filters { display:flex; flex-wrap:wrap; gap:.6rem; margin:0 0 1.75rem; }
  .filter-btn { border:1px solid #cbd5e1; background:#fff; color:#0f172a; padding:.55rem .95rem; border-radius:999px; font-size:.9rem; font-weight:600; cursor:pointer; }
  .filter-btn:hover { border-color:#1d4ed8; color:#1d4ed8; }
  .filter-btn.active { background:#1d4ed8; border-color:#1d4ed8; color:#fff; }
  .product-item { display: contents; }
</style>
<script is:inline>
(function(){
  function norm(str){
    return (str || '').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
  }
  function segOf(cat){
    const c = norm(cat);
    if (c.includes('pega')) return 'pega-sold';
    if (c.includes('brocha')) return 'brochas';
    if (c.includes('funda')) return 'fundas';
    if (c.includes('kit')) return 'kits';
    if (c.includes('rodillo') || c.includes('repuesto')) return 'rodillos';
    if (c.includes('albanil') || c.includes('ferreter') || c.includes('complemento')) return 'albanileria';
    return 'otros';
  }
  function init(){
    const items = Array.from(document.querySelectorAll('.product-item'));
    if (!items.length) return;
    items.forEach(el => {
      const cat = el.getAttribute('data-category') || el.textContent || '';
      el.dataset.segment = segOf(cat);
    });
    const btns = Array.from(document.querySelectorAll('.filter-btn'));
    function apply(seg){
      seg = seg || 'all';
      btns.forEach(b => b.classList.toggle('active', b.dataset.filter === seg));
      items.forEach(el => {
        el.style.display = (seg === 'all' || el.dataset.segment === seg) ? '' : 'none';
      });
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
  document.addEventListener('astro:page-load', init);
})();
</script>`;

if (/<\/BaseLayout>/.test(p)) {
  p = p.replace(/<\/BaseLayout>/, extra + '\n</BaseLayout>');
} else if (/<\/Layout>/.test(p)) {
  p = p.replace(/<\/Layout>/, extra + '\n</Layout>');
} else {
  p += extra;
}

fs.writeFileSync(prodPage, p, 'utf8');
console.log('✔ Página de productos corregida:', prodPage);
