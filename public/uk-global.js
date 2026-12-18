(function () {
  var FILTERS = [
    { key: 'all', label: 'Todos los productos' },
    { key: 'brochas', label: 'Brochas' },
    { key: 'fundas', label: 'Fundas' },
    { key: 'rodillos', label: 'Rodillos y Repuestos' },
    { key: 'kits', label: 'Kits para pintar' },
    { key: 'albanileria', label: 'Albañilería' },
    { key: 'pega-sold', label: 'Línea Pega Sold' }
  ];

  function norm(s) { return (s || '').toLowerCase(); }

  function getSlug(a) {
    var p = (a.pathname || '').replace(/\/+$/, '');
    var m = p.match(/^\/products\/([^\/]+)$/i);
    return m ? norm(m[1]) : '';
  }

  function segOf(slug) {
    if (!slug) return 'otros';
    if (slug.indexOf('pegasold') === 0) return 'pega-sold';
    if (slug.indexOf('brocha') === 0) return 'brochas';
    if (slug.indexOf('funda') === 0) return 'fundas';
    if (slug.indexOf('kit') === 0) return 'kits';
    if (slug.indexOf('rodillo') !== -1 || slug.indexOf('repuesto') !== -1) return 'rodillos';
    if (slug.indexOf('destapa') === 0 || slug.indexOf('malla') === 0 || slug.indexOf('tobo') === 0 || slug.indexOf('palustra') === 0) return 'albanileria';
    return 'otros';
  }

  function initDropdown() {
    if (!document.getElementById('uk-nav-style')) {
      var st = document.createElement('style');
      st.id = 'uk-nav-style';
      st.textContent =
        'header, header nav, header ul, header li, [class*="header"], [class*="nav"] { overflow: visible !important; }' +
        '.uk-nav-wrap { position: relative; display: inline-flex; align-items: center; }' +
        '.uk-nav-menu { display: none; position: absolute; top: 100%; left: 0; min-width: 220px; background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; box-shadow: 0 12px 32px rgba(15,23,42,.16); padding: 6px 0; z-index: 99999; }' +
        '.uk-nav-wrap:hover .uk-nav-menu, .uk-nav-wrap.open .uk-nav-menu, .uk-nav-wrap:focus-within .uk-nav-menu { display: block; }' +
        '.uk-nav-menu a { display: block !important; padding: 8px 16px !important; color: #0f172a !important; font-size: 14px !important; font-weight: 500 !important; text-decoration: none !important; white-space: nowrap !important; }' +
        '.uk-nav-menu a:hover { background: #eff6ff !important; color: #1d4ed8 !important; }';
      document.head.appendChild(st);
    }

    var navLinks = Array.prototype.slice.call(document.querySelectorAll('header a, nav a, [class*="header"] a, [class*="nav"] a'));
    var prodLink = navLinks.find(function (a) {
      if (a.closest('.uk-nav-wrap')) return false;
      var h = (a.getAttribute('href') || '').replace(/\/+$/, '');
      var txt = (a.textContent || '').trim().toLowerCase();
      return h === '/products' || txt === 'productos';
    });
    if (!prodLink) return;

    var wrap = document.createElement('div');
    wrap.className = 'uk-nav-wrap';
    prodLink.parentNode.insertBefore(wrap, prodLink);
    wrap.appendChild(prodLink);

    var menu = document.createElement('div');
    menu.className = 'uk-nav-menu';
    FILTERS.forEach(function (f) {
      var a = document.createElement('a');
      a.href = f.key === 'all' ? '/products/' : '/products/?cat=' + f.key;
      a.textContent = f.label;
      a.addEventListener('click', function () {
        try { localStorage.setItem('uk_cat', f.key); } catch (e) {}
      });
      menu.appendChild(a);
    });
    wrap.appendChild(menu);

    // En táctil/móvil: primer toque abre menú, segundo entra
    prodLink.addEventListener('click', function (e) {
      var isTouch = window.matchMedia && window.matchMedia('(hover: none)').matches;
      if (isTouch && !wrap.classList.contains('open')) {
        e.preventDefault();
        wrap.classList.add('open');
      }
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) wrap.classList.remove('open');
    });
  }

  function initProductsFilter() {
    var cleanPath = location.pathname.replace(/\/+$/, '');
    if (cleanPath !== '/products') return;

    var allLinks = Array.prototype.slice.call(document.querySelectorAll('a[href*="/products/"]'));
    var prodLinks = allLinks.filter(function (a) {
      if (a.closest('header, nav, footer, #catalog-filters')) return false;
      return !!getSlug(a);
    });
    if (!prodLinks.length) return;

    var slugToLink = {};
    prodLinks.forEach(function (a) {
      var s = getSlug(a);
      if (s && !slugToLink[s]) slugToLink[s] = a;
    });

    var cards = [];
    Object.keys(slugToLink).forEach(function (slug) {
      var link = slugToLink[slug];
      var card = link;
      while (card.parentElement && card.parentElement !== document.body) {
        var parent = card.parentElement;
        var pLinks = Array.prototype.slice.call(parent.querySelectorAll('a[href*="/products/"]')).filter(function (x) {
          return !x.closest('header, nav, footer, #catalog-filters') && !!getSlug(x);
        });
        var set = {};
        pLinks.forEach(function (x) { set[getSlug(x)] = true; });
        if (Object.keys(set).length > 1) break;
        card = parent;
      }
      if (card && !card.dataset.ukSeg) {
        card.dataset.ukSeg = segOf(slug);
        cards.push(card);
      }
    });
    if (!cards.length) return;

    var bar = document.getElementById('catalog-filters');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'catalog-filters';
      bar.className = 'catalog-filters';
      FILTERS.forEach(function (f) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-btn' + (f.key === 'all' ? ' active' : '');
        b.dataset.filter = f.key;
        b.textContent = f.label;
        bar.appendChild(b);
      });
      var grid = cards[0].parentElement;
      if (grid && grid.parentElement) grid.parentElement.insertBefore(bar, grid);
      else (document.querySelector('main') || document.body).insertBefore(bar, (document.querySelector('main') || document.body).firstChild);
    }

    if (!document.getElementById('uk-filter-style')) {
      var st = document.createElement('style');
      st.id = 'uk-filter-style';
      st.textContent =
        '.catalog-filters{display:flex;flex-wrap:wrap;gap:.6rem;margin:0 0 1.75rem}' +
        '.filter-btn{border:1px solid #cbd5e1;background:#fff;color:#0f172a;padding:.55rem .95rem;border-radius:999px;font-size:.9rem;font-weight:600;cursor:pointer}' +
        '.filter-btn:hover{border-color:#1d4ed8;color:#1d4ed8}' +
        '.filter-btn.active{background:#1d4ed8;border-color:#1d4ed8;color:#fff}';
      document.head.appendChild(st);
    }

    var buttons = Array.prototype.slice.call(bar.querySelectorAll('.filter-btn'));

    function apply(seg) {
      if (!seg) seg = 'all';
      if (!FILTERS.some(function (f) { return f.key === seg; })) seg = 'all';
      buttons.forEach(function (b) { b.classList.toggle('active', b.dataset.filter === seg); });
      cards.forEach(function (c) {
        c.style.display = (seg === 'all' || c.dataset.ukSeg === seg) ? '' : 'none';
      });
      try { localStorage.setItem('uk_cat', seg); } catch (e) {}
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var seg = b.dataset.filter || 'all';
        apply(seg);
        var u = new URL(location.href);
        if (seg === 'all') u.searchParams.delete('cat');
        else u.searchParams.set('cat', seg);
        history.replaceState({}, '', u.toString());
      });
    });

    var param = new URLSearchParams(location.search).get('cat');
    var saved = null;
    try { saved = localStorage.getItem('uk_cat'); } catch (e) {}
    apply(param || saved || 'all');
  }

  function initAll() {
    initDropdown();
    initProductsFilter();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll);
  else initAll();
  document.addEventListener('astro:page-load', initAll);
})();
