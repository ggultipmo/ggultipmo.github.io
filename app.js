/* ============================================================
   네잎클로버전구 쇼핑허브 — 화면 동작 (바닐라 JS, 의존성 0)
   데이터: data/products.js (window.SHOP_CATEGORIES / SHOP_PRODUCTS)
   ============================================================ */
(function () {
  'use strict';

  var PRODUCTS = window.SHOP_PRODUCTS || [];
  var CATEGORIES = window.SHOP_CATEGORIES || [];
  var PLATFORMS = window.SHOP_PLATFORMS || {};

  /* 카드 사진 아래쪽 혜택 배지 — 한 카드에 최대 2개 */
  var PERKS = {
    sale:   { label: '할인중!', cls: 'sale' },
    free:   { label: '무료배송', cls: 'free' },
    rocket: { label: '로켓배송', cls: 'rocket' },
    point:  { label: '적립가능', cls: 'point' }
  };
  function perkEntries(p) {
    var out = [];
    (p.perks || []).forEach(function (k) {
      if (PERKS[k] && out.length < 2) out.push(PERKS[k]);
    });
    return out;
  }

  var state = { cat: 'best', q: '' };

  /* BEST 탭 노출 순서: 살림(주방→청소→생활)을 차량·뷰티보다 위로 */
  var BEST_ORDER = ['kitchen', 'cleaning', 'living', 'beauty', 'pet', 'car', 'ebook'];

  var elCatRow = document.getElementById('catRow');
  var elInput = document.getElementById('searchInput');
  var elClear = document.getElementById('clearBtn');
  var elForm = document.getElementById('searchForm');
  var elTitle = document.getElementById('sectionTitle');
  var elCount = document.getElementById('sectionCount');
  var elNote = document.getElementById('priceNote');
  var elGrid = document.getElementById('grid');
  var elEmpty = document.getElementById('emptyState');
  var elEmptyTitle = document.getElementById('emptyTitle');
  var elQuick = document.getElementById('quickChips');

  /* ---------- 유틸 ---------- */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/\s+/g, '');
  }
  function catOf(key) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].key === key) return CATEGORIES[i];
    }
    return null;
  }
  function categoryLabel(key) {
    var c = catOf(key);
    return c ? c.label : '';
  }
  function searchText(p) {
    return norm([
      p.title,
      categoryLabel(p.category),
      (p.tags || []).join(' '),
      PLATFORMS[p.platform] || '',
      p.badge || '',
      perkEntries(p).map(function (x) { return x.label; }).join(' '),
      p.note || ''
    ].join(' '));
  }
  function isFeatured(p) { return p.featured === true; }
  function inCategory(p, key) {
    if (key === 'best') return isFeatured(p);
    return p.category === key;
  }
  function bestRank(p) {
    var i = BEST_ORDER.indexOf(p.category);
    return i === -1 ? BEST_ORDER.length : i;
  }
  /* BEST 탭: bestOrder(작을수록 먼저) → kitchen → cleaning → living → beauty → pet → car, 같은 카테고리 안은 배열 순서 유지 */
  function sortBest(list) {
    return list.slice().sort(function (a, b) {
      var ao = typeof a.bestOrder === 'number' ? a.bestOrder : Infinity;
      var bo = typeof b.bestOrder === 'number' ? b.bestOrder : Infinity;
      if (ao !== bo) return ao < bo ? -1 : 1;
      var dr = bestRank(a) - bestRank(b);
      if (dr !== 0) return dr;
      return PRODUCTS.indexOf(a) - PRODUCTS.indexOf(b);
    });
  }

  /* ---------- 카테고리 아이콘 줄 ---------- */
  function buildCats() {
    elCatRow.innerHTML = '';
    CATEGORIES.forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', c.key === state.cat ? 'true' : 'false');
      btn.setAttribute('data-key', c.key);
      btn.setAttribute('aria-label', c.label + ' 카테고리');
      btn.style.setProperty('--tint', c.tint || '#f3f5f7');

      var icon = document.createElement('span');
      icon.className = 'cat-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = c.emoji;

      var label = document.createElement('span');
      label.className = 'cat-label';
      label.textContent = c.label;

      btn.appendChild(icon);
      btn.appendChild(label);
      btn.addEventListener('click', function () {
        selectCategory(c.key);
        centerCat(btn);
      });
      elCatRow.appendChild(btn);
    });
  }

  /* 누른 아이콘이 가로 스크롤 줄 가운데로 오게 (세로 스크롤은 건드리지 않음) */
  function centerCat(btn) {
    if (!elCatRow || !elCatRow.scrollTo) return;
    var rowRect = elCatRow.getBoundingClientRect();
    var btnRect = btn.getBoundingClientRect();
    var target = elCatRow.scrollLeft + (btnRect.left - rowRect.left) - (elCatRow.clientWidth - btnRect.width) / 2;
    if (target < 0) target = 0;
    var max = elCatRow.scrollWidth - elCatRow.clientWidth;
    if (target > max) target = max;
    elCatRow.scrollTo({ left: target, behavior: 'smooth' });
  }

  function syncCats() {
    var buttons = elCatRow.querySelectorAll('.cat');
    for (var i = 0; i < buttons.length; i++) {
      var key = buttons[i].getAttribute('data-key');
      var active = !state.q && key === state.cat;
      buttons[i].setAttribute('aria-selected', active ? 'true' : 'false');
    }
  }

  function selectCategory(key) {
    state.cat = key;
    state.q = '';
    elInput.value = '';
    elClear.hidden = true;
    render();
  }

  /* ---------- 카드 만들기 ---------- */
  function buildCard(p) {
    var a = document.createElement('a');
    a.className = 'card card--' + p.platform;
    a.href = p.url;
    a.target = '_blank';
    a.rel = (p.platform === 'coupang' || p.platform === 'naver' ? 'sponsored ' : '') + 'noopener noreferrer';
    a.setAttribute('data-id', p.id);
    var perks = perkEntries(p);
    var perkLabels = perks.map(function (x) { return x.label; }).join(', ');
    a.setAttribute('aria-label', p.title + ', ' + p.priceLabel + ' (' + (PLATFORMS[p.platform] || '') + '에서 보기' + (perkLabels ? ' · ' + perkLabels : '') + ')');

    var thumb = document.createElement('div');
    thumb.className = 'thumb' + (p.fit === 'contain' ? ' thumb--contain' : '');

    var img = document.createElement('img');
    img.src = p.image;
    img.alt = p.title;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.width = 420;
    img.height = 420;
    thumb.appendChild(img);

    var badgeText = p.badge || PLATFORMS[p.platform] || '';
    if (badgeText) {
      var badge = document.createElement('span');
      badge.className = 'badge badge--' + p.platform;
      badge.textContent = badgeText;
      thumb.appendChild(badge);
    }
    if (perks.length) {
      var perkRow = document.createElement('span');
      perkRow.className = 'perks';
      perks.forEach(function (x) {
        var perk = document.createElement('span');
        perk.className = 'perk perk--' + x.cls;
        perk.textContent = x.label;
        perkRow.appendChild(perk);
      });
      thumb.appendChild(perkRow);
    }
    a.appendChild(thumb);

    var body = document.createElement('div');
    body.className = 'card-body';

    var h3 = document.createElement('h3');
    h3.className = 'card-title';
    h3.textContent = p.title;
    body.appendChild(h3);

    var priceRow = document.createElement('div');
    priceRow.className = 'price-row';
    if (p.discount) {
      var disc = document.createElement('span');
      disc.className = 'discount';
      disc.textContent = p.discount + '↓';
      priceRow.appendChild(disc);
    }
    var price = document.createElement('span');
    price.className = 'price';
    price.textContent = p.priceLabel;
    priceRow.appendChild(price);
    if (p.wasPrice) {
      var was = document.createElement('span');
      was.className = 'was';
      was.textContent = p.wasPrice;
      priceRow.appendChild(was);
    }
    body.appendChild(priceRow);

    if (p.note) {
      var note = document.createElement('p');
      note.className = 'card-note';
      note.textContent = p.note;
      body.appendChild(note);
    }
    if (p.platform === 'pdf') {
      var cta = document.createElement('div');
      cta.className = 'card-cta';
      cta.textContent = '구매 · 다운로드 →';
      body.appendChild(cta);
    }

    a.appendChild(body);
    return a;
  }

  /* ---------- 렌더 ---------- */
  function render() {
    syncCats();
    elGrid.innerHTML = '';
    elEmpty.hidden = true;

    var q = state.q;
    var list, title;

    if (q) {
      var needle = norm(q);
      list = PRODUCTS.filter(function (p) {
        return searchText(p).indexOf(needle) !== -1;
      });
      title = '‘' + q + '’ 검색 결과';
    } else {
      var cat = catOf(state.cat) || { key: 'best', title: 'BEST 인기 꿀템' };
      list = PRODUCTS.filter(function (p) { return inCategory(p, cat.key); });
      if (cat.key === 'best') list = sortBest(list);
      title = cat.title || cat.label;
    }

    elTitle.textContent = title;
    elCount.textContent = list.length ? list.length + '개' : '';

    if (list.length) {
      elNote.hidden = false;
      var frag = document.createDocumentFragment();
      list.forEach(function (p) { frag.appendChild(buildCard(p)); });
      elGrid.appendChild(frag);
      return;
    }

    elNote.hidden = true;

    if (q) {
      elEmptyTitle.textContent = '‘' + q + '’에 맞는 상품이 없어요';
    } else {
      elEmptyTitle.textContent = '아직 준비 중이에요';
    }
    elEmpty.hidden = false;
  }

  /* ---------- 검색 ---------- */
  function onSearchInput() {
    state.q = elInput.value.trim();
    elClear.hidden = elInput.value.length === 0;
    render();
  }

  elInput.addEventListener('input', onSearchInput);
  elInput.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      elInput.value = '';
      onSearchInput();
    }
  });
  elForm.addEventListener('submit', function (e) {
    e.preventDefault();
    elInput.blur();
  });
  elClear.addEventListener('click', function () {
    elInput.value = '';
    onSearchInput();
    elInput.focus();
  });

  /* 빠른 검색어 칩 */
  if (elQuick) {
    elQuick.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.chip') : null;
      if (!btn) return;
      elInput.value = btn.getAttribute('data-q') || '';
      onSearchInput();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 시작 ---------- */
  buildCats();
  render();
})();
