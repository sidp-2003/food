/* ==========================================================
   LARDER — shared behaviour: header/footer, cart, animations
   ========================================================== */
const BRAND = 'Larder';
const FREE_SHIP = 50, SHIP_FEE = 4.99, SUB_DISCOUNT = .1;
const CART_KEY = 'larder_cart', WISH_KEY = 'larder_wish';
const PROMO_CODE = 'FRESH10';

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let cart = store.get(CART_KEY, []);
let wish = store.get(WISH_KEY, []);
let onCart = null;
const saveCart = () => { store.set(CART_KEY, cart); updateCount(); onCart && onCart(); };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const findP = id => PRODUCTS.find(p => p.id === +id);
const cap = s => s.replace(/^./, m => m.toUpperCase());
const round2 = n => Math.round(n * 100) / 100;
const optPrice = (p, label) => (p.opts.find(o => o[0] === label) || p.opts[0])[1];
const unit = l => { const p = findP(l.id); return round2(optPrice(p, l.opt) * (l.sub ? 1 - SUB_DISCOUNT : 1)); };

/* ---------- Layout ---------- */
const NAV = [['index.html', 'Home', 'home'], ['shop.html', 'Shop', 'shop'], ['about.html', 'Our Story', 'about'], ['contact.html', 'Contact', 'contact']];
function renderLayout() {
  const page = document.body.dataset.page;
  const msg = ['Free delivery on orders over $50', 'Baked, packed & dispatched same day', 'Locally sourced, plastic-free packaging', 'Subscribe & save 10% on every order', 'Use code FRESH10 for 10% off'];
  const track = [...msg, ...msg].map(m => `<span>${m}</span>`).join('');
  $('#site-header').innerHTML = `
  <div class="announce"><div class="announce-track">${track}</div></div>
  <header class="header" id="header"><div class="container nav">
    <a href="index.html" class="logo"><i></i>${BRAND}</a>
    <nav class="nav-links" id="navLinks">${NAV.map(([h, t, k]) => `<a href="${h}" class="${page === k ? 'active' : ''}">${t}</a>`).join('')}</nav>
    <div class="nav-actions">
      <a href="shop.html" class="icon-btn" aria-label="Search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></a>
      <a href="cart.html" class="icon-btn" aria-label="Basket"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9h14l-1.5 10H6.5L5 9z"/><path d="M9 9l3-5 3 5"/></svg><span class="cart-count" id="cartCount">0</span></a>
      <button class="icon-btn burger" id="burger" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div></div></header>`;
  $('#site-footer').innerHTML = `
  <footer class="footer"><div class="container">
    <div class="footer-grid">
      <div><a href="index.html" class="logo"><i></i>${BRAND}</a><p>Honest, delicious food from small producers — delivered fresh to your door.</p>
        <div class="socials"><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="Pinterest">PN</a><a href="#" aria-label="TikTok">TT</a><a href="#" aria-label="Facebook">FB</a></div></div>
      <div><h4>Shop</h4><ul>${CATEGORIES.slice(0, 4).map(r => `<li><a href="shop.html?cat=${r.slug}">${r.name}</a></li>`).join('')}</ul></div>
      <div><h4>Help</h4><ul><li><a href="contact.html">Contact us</a></li><li><a href="#">Delivery info</a></li><li><a href="#">Freshness guarantee</a></li><li><a href="#">Privacy policy</a></li></ul></div>
      <div><h4>Visit the shop</h4><ul><li>hello@larder.com</li><li>+1 (555) 042-9100</li><li>9 Market Street, Brooklyn</li><li>Open daily, 8am – 6pm</li></ul></div>
    </div>
    <div class="copy"><span>© ${new Date().getFullYear()} ${BRAND}. All rights reserved.</span><span>Good food, good people</span></div>
  </div></footer><div class="toast" id="toast"></div>`;
  $('#burger').onclick = () => $('#navLinks').classList.toggle('open');
}

/* ---------- Helpers ---------- */
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400);
}
function updateCount(bump) {
  const n = cart.reduce((s, i) => s + i.qty, 0), el = $('#cartCount');
  if (!el) return; el.textContent = n;
  if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}
function addToCart(id, qty = 1, opt, sub = false) {
  const p = findP(id); if (!p) return;
  opt = opt || p.opts[0][0];
  const line = cart.find(i => i.id === p.id && i.opt === opt && !!i.sub === !!sub);
  line ? line.qty += qty : cart.push({ id: p.id, qty, opt, sub: !!sub });
  saveCart(); updateCount(true); toast(`${p.name} added to your basket`);
}
function toggleWish(id, btn) {
  id = +id; const on = wish.includes(id);
  wish = on ? wish.filter(w => w !== id) : [...wish, id];
  store.set(WISH_KEY, wish); btn.classList.toggle('on', !on);
  toast(on ? 'Removed from favourites' : 'Saved to favourites');
}
function productCard(p, delay = 0) {
  return `<article class="p-card reveal d${delay}" style="--tint:${tintOf(p.color)}">
    ${p.tag ? `<span class="p-tag ${p.tag === 'Sale' ? 'sale' : ''}">${p.tag}</span>` : ''}
    <button class="p-wish ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Favourite"><svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z"/></svg></button>
    <div class="p-media-wrap"><a href="product.html?id=${p.id}" class="p-media">${productSVG(p.shape, p.color)}</a>
      <button class="btn btn-primary btn-sm p-quick" data-add="${p.id}">Quick add</button></div>
    <div class="p-info"><div class="p-cat">${CATEGORIES.find(c => c.slug === p.cat).name} · ${p.opts[0][0]}</div>
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="stars">${stars(p.rating)}<small>${p.rating} (${p.reviews.toLocaleString()})</small></div>
      <div class="pills">${p.diet.map(d => `<span class="pill">${d}</span>`).join('')}</div>
      <div class="price">${p.opts.length > 1 ? '<small style="font-weight:400;font-size:.8rem;color:var(--ink-soft)">From </small>' : ''}${money(p.price)}${p.old ? `<del>${money(p.old)}</del><span class="off">Save ${pct(p)}%</span>` : ''}</div></div></article>`;
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'), w = e.target.closest('[data-wish]');
  if (a) addToCart(a.dataset.add);
  if (w) toggleWish(w.dataset.wish, w);
});

/* ---------- Scroll reveal + counters ---------- */
function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in'); io.unobserve(en.target);
    if (en.target.dataset.count) countUp(en.target);
  }), { threshold: .15 });
  $$('.reveal:not(.in), [data-count]').forEach(el => io.observe(el));
}
function countUp(el) {
  const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
  (function tick(t) {
    const p = Math.min((t - t0) / 1800, 1), e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(end * e).toLocaleString() + suf;
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}
function paintArt() { $$('[data-art]').forEach(el => { const p = findP(el.dataset.art); el.innerHTML = productSVG(p.shape, el.dataset.color || p.color); }); }

/* ---------- Home ---------- */
function initHome() {
  $('#roomGrid').innerHTML = CATEGORIES.map((r, i) => { const n = PRODUCTS.filter(p => p.cat === r.slug).length; return `<a href="shop.html?cat=${r.slug}" class="room-card reveal d${(i % 4) + 1}"><div class="room-art">${productSVG(r.shape, r.color)}</div><h3>${r.name}</h3><span>${n} item${n === 1 ? '' : 's'}</span></a>`; }).join('');
  $('#bestGrid').innerHTML = PRODUCTS.filter(p => p.tag === 'Bestseller').slice(0, 4).map((p, i) => productCard(p, i + 1)).join('');
  paintArt();
  const track = $('#revTrack'), cards = $$('.rev-card', track), dots = $('#revDots');
  const per = () => innerWidth <= 600 ? 1 : innerWidth <= 960 ? 2 : 3;
  let idx = 0; const pages = () => Math.max(1, cards.length - per() + 1);
  const go = i => { idx = (i + pages()) % pages(); track.style.transform = `translateX(-${idx * (cards[0].offsetWidth + 24)}px)`; $$('button', dots).forEach((b, j) => b.classList.toggle('on', j === idx)); };
  const build = () => { dots.innerHTML = Array.from({ length: pages() }, (_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join(''); $$('button', dots).forEach((b, i) => b.onclick = () => go(i)); go(0); };
  build(); addEventListener('resize', build); setInterval(() => go(idx + 1), 5500);
  $('#newsForm').onsubmit = e => { e.preventDefault(); $('#newsMsg').textContent = 'Welcome! Your 10% code is on its way.'; e.target.reset(); };
}

/* ---------- Shop (grocery-style: aisles, inline steppers, live basket) ---------- */
function changeQty(id, opt, sub, d) {
  const l = cart.find(i => i.id === id && i.opt === opt && !!i.sub === !!sub);
  if (!l) { if (d > 0) cart.push({ id, qty: d, opt, sub: !!sub }); }
  else { l.qty += d; if (l.qty <= 0) cart.splice(cart.indexOf(l), 1); }
  saveCart(); updateCount(d > 0);
}
function initShop() {
  const params = new URLSearchParams(location.search);
  let cat = params.get('cat') || 'all', q = '', sort = 'featured', onSale = false, topRated = false;
  let min = +params.get('min') || 0, max = params.get('max') ? +params.get('max') : Infinity;
  const diets = new Set(params.get('diet') ? [params.get('diet')] : []);
  const defOpt = p => p.opts[0][0];
  const lineQty = p => (cart.find(i => i.id === p.id && i.opt === defOpt(p) && !i.sub) || { qty: 0 }).qty;

  // Category icon rail
  $('#catRail').innerHTML = [{ slug: 'all', name: 'All' }, ...CATEGORIES].map(c => `<button class="rail-item" data-c="${c.slug}"><span class="rail-ic">${c.slug === 'all' ? '<span class="rail-all">🧺</span>' : productSVG(c.shape, c.color)}</span><span>${c.name}</span></button>`).join('');
  $('#dietList').innerHTML = DIETS.map(d => `<label class="f-row"><input type="checkbox" data-d="${d}"><span>${d}</span><em>${PRODUCTS.filter(p => p.diet.includes(d)).length}</em></label>`).join('');

  // Delivery postcode strip
  const zipShow = $('#zipShow'), zipIn = $('#zipIn');
  zipShow.textContent = store.get('larder_zip', '11201');
  zipShow.onclick = () => { zipShow.hidden = true; zipIn.style.display = 'inline-block'; zipIn.value = zipShow.textContent; zipIn.focus(); zipIn.select(); };
  const saveZip = () => { const z = zipIn.value.trim().toUpperCase(); if (z.length >= 4) { zipShow.textContent = z; store.set('larder_zip', z); toast(`Delivery area set to ${z}`); } zipIn.style.display = ''; zipShow.hidden = false; };
  zipIn.onblur = saveZip; zipIn.onkeydown = e => { if (e.key === 'Enter') zipIn.blur(); };

  const act = p => { const n = lineQty(p); return n
    ? `<div class="g-step"><button data-gdec="${p.id}" aria-label="Remove one">−</button><span>${n}</span><button data-ginc="${p.id}" aria-label="Add one">+</button></div>`
    : `<button class="btn g-add" data-gadd="${p.id}">Add <span>+</span></button>`; };
  const gCard = p => `<article class="g-card" style="--tint:${tintOf(p.color)}">
      <a href="product.html?id=${p.id}" class="g-media">${p.tag ? `<span class="p-tag ${p.tag === 'Sale' ? 'sale' : ''}">${p.tag}</span>` : ''}${productSVG(p.shape, p.color)}</a>
      <div class="g-body">
        <div class="g-price"><b>${money(p.price)}</b>${p.old ? `<del>${money(p.old)}</del>` : ''}${p.opts.length > 1 ? '<small>from</small>' : ''}</div>
        <a href="product.html?id=${p.id}" class="g-name">${p.name}</a>
        <div class="g-meta">${defOpt(p)} · <span class="g-star">★</span> ${p.rating}</div>
        <div class="pills">${p.diet.slice(0, 2).map(d => `<span class="pill">${d}</span>`).join('')}</div>
        <div class="g-act" data-id="${p.id}">${act(p)}</div>
      </div></article>`;

  const paintActs = () => $$('.g-act').forEach(el => { el.innerHTML = act(findP(el.dataset.id)); });
  const paintMini = () => {
    const n = cart.reduce((s, i) => s + i.qty, 0), sub = round2(cart.reduce((s, i) => s + unit(i) * i.qty, 0));
    const pc = Math.min(100, sub / FREE_SHIP * 100);
    $('#miniCart').innerHTML = `<div class="mini-box"><h3>Your basket <small>${n} item${n === 1 ? '' : 's'}</small></h3>` + (n ? `
      <div class="m-ship">${sub >= FREE_SHIP ? 'You’ve unlocked <b>free delivery</b>' : `Add <b>${money(round2(FREE_SHIP - sub))}</b> for free delivery`}<div class="ship-bar"><i style="width:${pc}%"></i></div></div>
      <div class="m-lines">${cart.map((i, k) => { const p = findP(i.id); return `<div class="m-line"><div class="m-th" style="background:${tintOf(p.color)}">${productSVG(p.shape, p.color)}</div><div class="m-info"><b>${p.name}</b><small>${i.opt}${i.sub ? ' · subscribed' : ''}</small><div class="m-step"><button data-mdec="${k}" aria-label="Less">−</button><span>${i.qty}</span><button data-minc="${k}" aria-label="More">+</button></div></div><span class="m-price">${money(round2(unit(i) * i.qty))}</span></div>`; }).join('')}</div>
      <div class="m-total"><span>Subtotal</span><b>${money(sub)}</b></div><a href="cart.html" class="btn btn-primary" style="width:100%;justify-content:center">Go to basket</a>`
      : `<div class="m-empty"><span>🧺</span><p>Your basket is empty.<br>Add something tasty!</p></div>`) + '</div>';
    const fab = $('#fab'); fab.hidden = !n; fab.innerHTML = `<span>🧺 ${n} item${n === 1 ? '' : 's'}</span><b>${money(sub)}</b>`;
  };
  onCart = () => { paintActs(); paintMini(); };

  const sync = () => {
    $$('.rail-item').forEach(b => b.classList.toggle('on', b.dataset.c === cat));
    $$('#dietList input').forEach(i => i.checked = diets.has(i.dataset.d));
    $$('#priceList input').forEach(i => i.checked = (+i.dataset.min || 0) === min && (i.dataset.max === '' ? Infinity : +i.dataset.max) === max);
    $('#onSale').checked = onSale; $('#topRated').checked = topRated;
  };
  const draw = () => {
    sync();
    let list = PRODUCTS.filter(p => (cat === 'all' || p.cat === cat) && p.price >= min && p.price <= max && [...diets].every(d => p.diet.includes(d)) && (!onSale || p.old) && (!topRated || p.rating >= 4.5) && p.name.toLowerCase().includes(q));
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    $('#count').innerHTML = `<b>${list.length}</b> product${list.length !== 1 ? 's' : ''}${cat !== 'all' ? ' in ' + CATEGORIES.find(c => c.slug === cat).name : ''}`;
    let html;
    if (!list.length) html = '<div class="empty"><h3>Nothing found</h3><p>Try a different search, diet or price.</p></div>';
    else if (sort === 'featured' && cat === 'all') html = CATEGORIES.map(c => { const items = list.filter(p => p.cat === c.slug); return items.length ? `<section class="aisle"><div class="aisle-head"><h2>${c.name}</h2><button data-c="${c.slug}">See all →</button></div><div class="g-grid">${items.map(gCard).join('')}</div></section>` : ''; }).join('');
    else html = `<div class="g-grid">${list.map(gCard).join('')}</div>`;
    $('#shopGrid').innerHTML = html;
  };

  // Events
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (d.c !== undefined && (t.classList.contains('rail-item') || t.closest('.aisle-head'))) { cat = d.c; draw(); if (t.closest('.aisle-head')) scrollTo({ top: $('.shop-head').offsetHeight, behavior: 'smooth' }); }
    else if (d.gadd) { const p = findP(d.gadd); changeQty(p.id, defOpt(p), false, 1); toast(`${p.name} added`); }
    else if (d.ginc) { const p = findP(d.ginc); changeQty(p.id, defOpt(p), false, 1); }
    else if (d.gdec) { const p = findP(d.gdec); changeQty(p.id, defOpt(p), false, -1); }
    else if (d.minc !== undefined) { const l = cart[+d.minc]; changeQty(l.id, l.opt, l.sub, 1); }
    else if (d.mdec !== undefined) { const l = cart[+d.mdec]; changeQty(l.id, l.opt, l.sub, -1); }
  });
  $('#search').oninput = e => { q = e.target.value.toLowerCase().trim(); draw(); };
  $('#sort').onchange = e => { sort = e.target.value; draw(); };
  $('#dietList').onchange = e => { const i = e.target; i.checked ? diets.add(i.dataset.d) : diets.delete(i.dataset.d); draw(); };
  const setRange = (lo, hi) => { min = lo; max = hi; $('#minP').value = lo > 0 ? lo : ''; $('#maxP').value = isFinite(hi) ? hi : ''; draw(); };
  $('#priceList').onchange = e => setRange(+e.target.dataset.min || 0, e.target.dataset.max === '' ? Infinity : +e.target.dataset.max);
  const fromBoxes = () => { min = Math.max(0, +$('#minP').value || 0); max = $('#maxP').value === '' ? Infinity : Math.max(0, +$('#maxP').value); draw(); };
  $('#minP').oninput = fromBoxes; $('#maxP').oninput = fromBoxes;
  $('#onSale').onchange = e => { onSale = e.target.checked; draw(); };
  $('#topRated').onchange = e => { topRated = e.target.checked; draw(); };
  $('#resetAll').onclick = () => { diets.clear(); onSale = topRated = false; cat = 'all'; q = ''; $('#search').value = ''; setRange(0, Infinity); };
  $('#fToggle').onclick = () => $('#filters').classList.toggle('open');
  if (min > 0 || isFinite(max)) { $('#minP').value = min > 0 ? min : ''; $('#maxP').value = isFinite(max) ? max : ''; }
  draw(); paintMini();
}

/* ---------- Product ---------- */
function initProduct() {
  const p = findP(new URLSearchParams(location.search).get('id')) || PRODUCTS[0];
  document.title = `${p.name} — ${BRAND}`;
  let qty = 1, opt = p.opts[0][0], sub = false;
  const ratio = p.old ? p.old / p.price : 1;
  const cur = () => round2(optPrice(p, opt) * (sub ? 1 - SUB_DISCOUNT : 1));
  $('#pd').innerHTML = `
    <div class="pd-media reveal left" style="--tint:${tintOf(p.color)}">${productSVG(p.shape, p.color)}</div>
    <div class="pd-info reveal right">
      <span class="eyebrow">${CATEGORIES.find(c => c.slug === p.cat).name}</span><h1>${p.name}</h1>
      <div class="stars">${stars(p.rating)}<small>${p.rating} · ${p.reviews.toLocaleString()} reviews</small></div>
      <div class="pills" style="margin-top:12px">${p.diet.map(d => `<span class="pill">${d}</span>`).join('')}</div>
      <div class="price" id="priceNow"></div>
      <p>${p.desc}</p>
      <div class="opt-label">${p.cat === 'fresh' ? 'Box size' : 'Pack size'} — <span id="optName">${opt}</span></div>
      <div class="opts" id="opts">${p.opts.map(([l, pr], i) => `<button class="${i ? '' : 'on'}" data-o="${l}">${l} · ${money(pr)}</button>`).join('')}</div>
      <label class="sub-box" id="subBox"><input type="checkbox" id="subChk"><div><b>Subscribe &amp; save 10%</b><span>Delivered every 2 weeks. Skip, swap or cancel anytime.</span></div></label>
      <div class="buy-row">
        <div class="qty"><button id="minus" aria-label="Less">−</button><span id="q">1</span><button id="plus" aria-label="More">+</button></div>
        <button class="btn btn-primary" id="addBtn">Add to basket — <span id="lineTotal"></span></button>
      </div>
      <div class="deliver"><b>Check delivery to your area</b>
        <div class="deliver-row"><input class="input" id="zip" placeholder="Enter postcode / ZIP" maxlength="10"><button class="btn btn-ghost btn-sm" id="zipBtn">Check</button></div>
        <div class="deliver-msg" id="zipMsg"></div></div>
      <div class="perks"><div>Free delivery over $50</div><div>Freshness guarantee</div><div>Plastic-free packaging</div><div>Order by 3pm for next-day</div></div>
      <div class="tabs">
        <div class="tab-btns"><button class="on" data-t="0">Nutrition</button><button data-t="1">Ingredients</button><button data-t="2">Storage</button></div>
        <div class="tab-pane on"><table class="spec-table">${Object.entries(p.nutri).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table><p style="margin-top:12px;font-size:.82rem">Typical values per 100 g unless stated.</p></div>
        <div class="tab-pane"><p>${p.ingredients}</p></div>
        <div class="tab-pane"><p>${p.storage}</p></div>
      </div></div>`;
  const upd = () => {
    const c = cur();
    $('#priceNow').innerHTML = `${money(c)}${p.old && !sub ? `<del>${money(round2(optPrice(p, opt) * ratio))}</del><span class="off">Save ${pct(p)}%</span>` : ''}${sub ? '<span class="off">Subscriber price</span>' : ''}`;
    $('#q').textContent = qty; $('#lineTotal').textContent = money(round2(c * qty));
  };
  upd();
  $('#minus').onclick = () => { qty = Math.max(1, qty - 1); upd(); };
  $('#plus').onclick = () => { qty++; upd(); };
  $('#addBtn').onclick = () => addToCart(p.id, qty, opt, sub);
  $$('#opts button').forEach(b => b.onclick = () => { $$('#opts button').forEach(x => x.classList.remove('on')); b.classList.add('on'); opt = b.dataset.o; $('#optName').textContent = opt; upd(); });
  $('#subChk').onchange = e => { sub = e.target.checked; $('#subBox').classList.toggle('on', sub); upd(); };
  $('#zipBtn').onclick = () => { const z = $('#zip').value.trim(); $('#zipMsg').textContent = z.length >= 4 ? `Delivery to ${z.toUpperCase()}: next day if ordered before 3pm.` : 'Please enter a valid postcode.'; };
  $$('.tab-btns button').forEach(b => b.onclick = () => {
    $$('.tab-btns button').forEach(x => x.classList.toggle('on', x === b));
    $$('.tab-pane').forEach((t, i) => t.classList.toggle('on', i === +b.dataset.t));
  });
  $('#crumb').textContent = p.name;
  const rel = PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat).concat(PRODUCTS.filter(x => x.id !== p.id && x.cat !== p.cat)).slice(0, 4);
  $('#related').innerHTML = rel.map((x, i) => productCard(x, i + 1)).join('');
}

/* ---------- Cart ---------- */
let promo = 0;
function initCart() {
  const draw = () => {
    const wrap = $('#cartWrap');
    if (!cart.length) { wrap.innerHTML = `<div class="empty-cart"><span class="big">🧺</span><h2>Your basket is empty</h2><p style="color:var(--ink-soft);margin:12px 0 26px">Fill it with something delicious.</p><a href="shop.html" class="btn btn-primary">Start shopping</a></div>`; return; }
    const sub = round2(cart.reduce((s, i) => s + unit(i) * i.qty, 0));
    const disc = round2(sub * promo), after = sub - disc, ship = after >= FREE_SHIP ? 0 : SHIP_FEE, total = round2(after + ship);
    const pc = Math.min(100, (after / FREE_SHIP) * 100);
    wrap.innerHTML = `<div class="cart-grid"><div>${cart.map((i, n) => { const p = findP(i.id); return `
      <div class="cart-item"><div class="cart-thumb" style="background:radial-gradient(circle,${tintOf(p.color)},transparent 75%),var(--bg-2)">${productSVG(p.shape, p.color)}</div>
        <div><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><small>${i.opt} · ${money(unit(i))} each</small>${i.sub ? '<br><span class="sub-tag">Subscribe &amp; save</span>' : ''}</div>
        <div class="cart-right"><div class="qty"><button data-dec="${n}">−</button><span>${i.qty}</span><button data-inc="${n}">+</button></div><b>${money(round2(unit(i) * i.qty))}</b><button class="remove" data-rm="${n}">Remove</button></div></div>`; }).join('')}</div>
      <aside class="summary"><h3>Order summary</h3>
        <p class="ship-note">${ship === 0 ? 'You’ve unlocked free delivery.' : `Add <b>${money(round2(FREE_SHIP - after))}</b> more for free delivery`}</p>
        <div class="ship-bar"><i style="width:0" data-w="${pc}"></i></div>
        <div class="sum-row"><span>Subtotal</span><span>${money(sub)}</span></div>
        ${disc ? `<div class="sum-row"><span>Discount (${PROMO_CODE})</span><span>−${money(disc)}</span></div>` : ''}
        <div class="sum-row"><span>Delivery</span><span>${ship ? money(ship) : 'Free'}</span></div>
        <div class="promo-row"><input class="input" id="promoIn" placeholder="Promo code (try ${PROMO_CODE})"><button class="btn btn-ghost btn-sm" id="promoBtn">Apply</button></div>
        <div class="sum-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
        <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:18px" id="checkout">Checkout</button></aside></div>`;
    setTimeout(() => { const b = $('.ship-bar i'); if (b) b.style.width = b.dataset.w + '%'; }, 60);
    $('#promoBtn').onclick = () => { if ($('#promoIn').value.trim().toUpperCase() === PROMO_CODE) { promo = .1; toast('Code applied: 10% off'); draw(); } else toast('Invalid promo code'); };
    $('#checkout').onclick = () => toast('Connect your payment gateway here');
  };
  $('#cartWrap').onclick = e => {
    const t = e.target, g = a => t.dataset[a] !== undefined ? +t.dataset[a] : null;
    if (g('inc') !== null) { cart[g('inc')].qty++; saveCart(); draw(); }
    else if (g('dec') !== null) { const i = cart[g('dec')]; i.qty = Math.max(1, i.qty - 1); saveCart(); draw(); }
    else if (g('rm') !== null) { const n = g('rm'); t.closest('.cart-item').classList.add('removing'); setTimeout(() => { cart.splice(n, 1); saveCart(); draw(); }, 380); }
  };
  draw();
}

function initContact() { $('#contactForm').onsubmit = e => { e.preventDefault(); $('#formMsg').textContent = 'Thank you! Our team will reply within 24 hours.'; e.target.reset(); }; }

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderLayout(); updateCount();
  ({ home: initHome, shop: initShop, product: initProduct, cart: initCart, about: paintArt, contact: initContact })[document.body.dataset.page]?.();
  initReveal();
  setTimeout(() => $('.loader')?.classList.add('hide'), 350);
});
