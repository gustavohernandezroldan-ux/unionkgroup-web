import fs from 'fs';
import path from 'path';

/* 1) Poner data-category en ProductCard.astro */
const cardPath = 'src/components/ProductCard.astro';
if (fs.existsSync(cardPath)) {
  let c = fs.readFileSync(cardPath, 'utf8');
  if (!c.includes('data-category=')) {
    if (/<article\b/.test(c)) {
      c = c.replace(/<article\b/, '<article data-category={category}');
    } else {
      // insertar en el primer tag después del frontmatter
      c = c.replace(/(---[\s\S]*?---[\s\S]*?)(<[a-zA-Z][^>]*>)/, '$1$2'.replace('>', ' data-category={category}>'));
      // forma segura:
      const parts = c.split('---');
      if (parts.length >= 3) {
        const body = parts.slice(2).join('---');
        const newBody = body.replace(/<([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>/, '<$1 data-category={category}$2$3>');
        c = parts.slice(0,2).join('---') + '---' + newBody;
      }
    }
    fs.writeFileSync(cardPath, c, 'utf8');
    console.log('OK: ProductCard.astro actualizado con data-category');
  } else {
    console.log('OK: ProductCard.astro ya tenía data-category');
  }
}

/* 2) Filtros + script en la página del catálogo */
const prodPage = ['src/pages/products/index.astro', 'src/pages/products.astro'].find(p => fs.existsSync(p));
if (prodPage) {
  let p = fs.readFileSync(prodPage, 'utf8');

  // Quitar filtros viejos si existen
  p = p.replace(/<div id="catalog-filters"[\s\S]*?<\/div>\s*/g, '');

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
  } else if (/<section\b/.test(p)) {
    p = p.replace(/<section\b[^>]*>/, '$&\n' + filtersHTML);
  }

  const cssAndJs = `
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
  const cards=Array.from(document.querySelectorAll('[data-category]'));
  cards.forEach(c=>c.dataset.segment=segOf(c.dataset.category));
  const btns=Array.from(document.querySelectorAll('.filter-btn'));
  function apply(seg){
    btns.forEach(b=>b.classList.toggle('active', b.dataset.filter===seg));
    cards.forEach(c=>{ c.style.display = (seg==='all'||c.dataset.segment===seg) ? '' : 'none'; });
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

  if (!p.includes('catalog-filters {')) {
    p = p.replace(/<\/BaseLayout>|<\/Layout>/, cssAndJs + '\n$&');
    if (!p.includes('catalog-filters {')) p += cssAndJs;
  }
  fs.writeFileSync(prodPage, p, 'utf8');
  console.log('OK: filtros agregados en', prodPage);
}

/* 3) Desplegable en el menú Productos */
const headerPath = 'src/components/Header.astro';
if (fs.existsSync(headerPath)) {
  let h = fs.readFileSync(headerPath, 'utf8');
  if (!h.includes('nav-products-wrap')) {
    h = h.replace(/(<a[^>]*href="\/products\/?"[^>]*>[\s\S]*?<\/a>)/, `<div class="nav-products-wrap">$1<div class="nav-products-dropdown">
      <a href="/products/">Todos los productos</a>
      <a href="/products/?cat=brochas">Brochas</a>
      <a href="/products/?cat=fundas">Fundas</a>
      <a href="/products/?cat=rodillos">Rodillos y Repuestos</a>
      <a href="/products/?cat=kits">Kits para pintar</a>
      <a href="/products/?cat=albanileria">Albañilería</a>
      <a href="/products/?cat=pega-sold">Línea Pega Sold</a>
    </div></div>`);
    h += `
<style is:inline>
  .nav-products-wrap{position:relative;display:inline-flex;align-items:center}
  .nav-products-dropdown{display:none;position:absolute;top:100%;left:0;min-width:220px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;box-shadow:0 10px 30px rgba(15,23,42,.14);padding:.45rem 0;z-index:999}
  .nav-products-wrap:hover .nav-products-dropdown,.nav-products-wrap:focus-within .nav-products-dropdown{display:block}
  .nav-products-dropdown a{display:block;padding:.55rem 1rem;color:#0f172a;font-size:.92rem;font-weight:500;text-decoration:none;white-space:nowrap}
  .nav-products-dropdown a:hover{background:#eff6ff;color:#1d4ed8}
</style>`;
    fs.writeFileSync(headerPath, h, 'utf8');
    console.log('OK: menú desplegable agregado en Header.astro');
  } else {
    console.log('OK: Header.astro ya tenía el menú');
  }
}
