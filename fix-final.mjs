import fs from 'fs';

/* 1) Restaurar backups .bak2 de los archivos dañados */
const toRestore = [
  'src/components/Header.astro',
  'src/pages/products/index.astro',
  'src/pages/products.astro',
  'src/components/ProductCard.astro'
];
for (const f of toRestore) {
  if (fs.existsSync(f + '.bak2')) {
    fs.copyFileSync(f + '.bak2', f);
    console.log('Restaurado:', f);
  }
}

/* 2) Página de productos: limpiar filtros viejos e insertar los nuevos de forma segura */
const prodPage = ['src/pages/products/index.astro', 'src/pages/products.astro'].find(p => fs.existsSync(p));
if (prodPage) {
  let p = fs.readFileSync(prodPage, 'utf8');

  // Borrar filtros/estilos/scripts previos de forma segura (sin tocar divs normales)
  p = p.replace(/<div id="catalog-filters"[\s\S]*?<\/div>\s*/g, '');
  p = p.replace(/<style is:inline>[\s\S]*?catalog-filters[\s\S]*?<\/style>\s*/g, '');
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
  } else if (/<section\b/.test(p)) {
    p = p.replace(/<section\b[^>]*>/, '$&\n' + filtersHTML);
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
  function segFromText(txt){
    const c=(txt||'').toLowerCase();
    if(c.includes('pega')) return 'pega-sold';
    if(c.includes('brocha')) return 'brochas';
    if(c.includes('funda')) return 'fundas';
    if(c.includes('kit')) return 'kits';
    if(c.includes('rodillo')||c.includes('repuesto')) return 'rodillos';
    if(c.includes('alba')||c.includes('ferreter')||c.includes('complemento')) return 'albanileria';
    return 'otros';
  }
  const cards = Array.from(document.querySelectorAll('.product-card, article')).filter(el => el.querySelector('img'));
  cards.forEach(card => {
    const cat = card.getAttribute('data-category') || '';
    card.dataset.segment = cat ? (function(c){
      c=c.toLowerCase();
      if(c.includes('pega')) return 'pega-sold';
      if(c.includes('brocha')) return 'brochas';
      if(c.includes('funda')) return 'fundas';
      if(c.includes('kit')) return 'kits';
      if(c.includes('rodillo')||c.includes('repuesto')) return 'rodillos';
      if(c.includes('alba')||c.includes('ferreter')||c.includes('complemento')) return 'albanileria';
      return 'otros';
    })(cat) : segFromText(card.textContent);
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
})();
</script>`;

  if (/<\/BaseLayout>/.test(p)) p = p.replace(/<\/BaseLayout>/, extra + '\n</BaseLayout>');
  else if (/<\/Layout>/.test(p)) p = p.replace(/<\/Layout>/, extra + '\n</Layout>');
  else p += extra;

  fs.writeFileSync(prodPage, p, 'utf8');
  console.log('Página de productos actualizada:', prodPage);
}

/* 3) Header: dropdown dinámico seguro (solo script al final) */
const headerPath = 'src/components/Header.astro';
if (fs.existsSync(headerPath)) {
  let h = fs.readFileSync(headerPath, 'utf8');
  h = h.replace(/<script is:inline>[\s\S]*?nav-products-wrap[\s\S]*?<\/script>\s*/g, '');
  h = h.replace(/<style is:inline>[\s\S]*?nav-products-wrap[\s\S]*?<\/style>\s*/g, '');
  const script = `
<script is:inline>
(function(){
  function init(){
    const links = Array.from(document.querySelectorAll('header a, nav a'));
    const prod = links.find(a => /\\/products\\/?$/.test(a.getAttribute('href')||'') || (a.textContent||'').trim().toLowerCase()==='productos');
    if(!prod || prod.parentElement.classList.contains('nav-products-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'nav-products-wrap';
    wrap.style.position = 'relative';
    wrap.style.display = 'inline-flex';
    wrap.style.alignItems = 'center';
    prod.parentNode.insertBefore(wrap, prod);
    wrap.appendChild(prod);
    const menu = document.createElement('div');
    menu.className = 'nav-products-dropdown';
    menu.style.display = 'none';
    menu.style.position = 'absolute';
    menu.style.top = '100%';
    menu.style.left = '0';
    menu.style.minWidth = '220px';
    menu.style.background = '#fff';
    menu.style.border = '1px solid #e2e8f0';
    menu.style.borderRadius = '10px';
    menu.style.boxShadow = '0 10px 30px rgba(15,23,42,.14)';
    menu.style.padding = '.45rem 0';
    menu.style.zIndex = '999';
    const items = [
      ['Todos los productos','/products/'],
      ['Brochas','/products/?cat=brochas'],
      ['Fundas','/products/?cat=fundas'],
      ['Rodillos y Repuestos','/products/?cat=rodillos'],
      ['Kits para pintar','/products/?cat=kits'],
      ['Albañilería','/products/?cat=albanileria'],
      ['Línea Pega Sold','/products/?cat=pega-sold']
    ];
    items.forEach(([label,href])=>{
      const a=document.createElement('a');
      a.href=href; a.textContent=label;
      a.style.display='block'; a.style.padding='.55rem 1rem'; a.style.color='#0f172a'; a.style.fontSize='.92rem'; a.style.fontWeight='500'; a.style.textDecoration='none'; a.style.whiteSpace='nowrap';
      a.addEventListener('mouseover',()=>{a.style.background='#eff6ff';a.style.color='#1d4ed8';});
      a.addEventListener('mouseout',()=>{a.style.background='';a.style.color='#0f172a';});
      menu.appendChild(a);
    });
    wrap.appendChild(menu);
    wrap.addEventListener('mouseenter',()=>menu.style.display='block');
    wrap.addEventListener('mouseleave',()=>menu.style.display='none');
    wrap.addEventListener('focusin',()=>menu.style.display='block');
    wrap.addEventListener('focusout',()=>menu.style.display='none');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
</script>`;
  h = h.replace(/<\/header>/, script + '\n</header>');
  if (!h.includes('nav-products-wrap')) h += script;
  fs.writeFileSync(headerPath, h, 'utf8');
  console.log('Header actualizado');
}

/* 4) Traducir botón "View Detail" en ProductCard si quedó */
const cardPath = 'src/components/ProductCard.astro';
if (fs.existsSync(cardPath)) {
  let c = fs.readFileSync(cardPath, 'utf8');
  c = c.replace(/View Detail/g, 'Ver detalle');
  fs.writeFileSync(cardPath, c, 'utf8');
  console.log('ProductCard traducido');
}
