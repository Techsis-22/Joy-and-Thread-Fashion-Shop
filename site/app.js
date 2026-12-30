const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = id => PRODUCTS.find(p => p.id === id);
const money = n => '$' + n.toLocaleString('en-US');
const params = new URLSearchParams(location.search);
const big = p => ['Bags', 'Shoes'].includes(p.type) && p.id !== 'plum-backpack' ? 'wide' : 'tall';
const pic = (p, n = 1, small) => `assets/img/${p.id}${n > 1 ? '-' + n : ''}${small ? '-s' : ''}.webp`;
const img = (p, n = 1, sizes = '50vw', eager) => `<img src="${pic(p, n)}" srcset="${pic(p, n, 1)} 480w, ${pic(p, n)} ${big(p) === 'wide' ? 1200 : 1000}w" sizes="${sizes}" alt="${p.name}${n > 1 ? ', another view' : ''}" width="${big(p) === 'wide' ? 1200 : 1000}" height="${big(p) === 'wide' ? 960 : 1250}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const link = p => `product.html?id=${p.id}`;
const lum = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4).reduce((t, c, i) => t + c * [.2126, .7152, .0722][i], 0);
// Dark ink or white text, whichever reads better on this cloth.
const cloth = hex => { const l = lum(hex), white = 1.05 / (l + .05) > (l + .05) / .0655; return `style="--cloth:${hex}" data-text="${white ? 'light' : 'dark'}"`; };
const outfitOf = id => OUTFITS.find(o => o.includes(id));
const sizeKind = p => p.sizes === SHOES ? 'shoes' : p.sizes === ONE ? 'one' : 'clothes';

/* Bag: kept in this browser only */
let memory = [];
const bag = {
  get() { try { return (JSON.parse(localStorage.getItem('joy-and-thread-bag')) || []).filter(i => byId(i.id) && i.qty > 0); } catch { return memory; } },
  set(items) { memory = items; try { localStorage.setItem('joy-and-thread-bag', JSON.stringify(items)); } catch { } count(); },
  add(id, size) { const b = this.get(), row = b.find(i => i.id === id && i.size === size); row ? row.qty = Math.min(row.qty + 1, 9) : b.push({ id, size, qty: 1 }); this.set(b); },
  total() { return this.get().reduce((t, i) => t + byId(i.id).price * i.qty, 0); },
  pieces() { return this.get().reduce((t, i) => t + i.qty, 0); }
};
const shipping = (method, sum) => method === 'standard' && sum >= FREE_OVER ? 0 : DELIVERY[method].cost;
function count() { const n = bag.pieces(); $('#bag-count').textContent = n; $('#bag-link').setAttribute('aria-label', `Bag, ${n} ${n === 1 ? 'piece' : 'pieces'}`); }
let timer;
function say(text) {
  const t = $('#toast'); t.innerHTML = '<p></p><a href="bag.html">View bag</a>'; $('p', t).textContent = text; t.classList.add('on');
  clearTimeout(timer); timer = setTimeout(() => t.classList.remove('on'), 6000);
}

/* Size pickers used by whole outfits */
const outfitSizes = items => ['clothes', 'shoes'].filter(k => items.some(p => sizeKind(p) === k)).map(k =>
  `<label>${k === 'clothes' ? 'Clothes size' : 'Shoe size'}<select data-size="${k}">${(k === 'clothes' ? CLOTHES : SHOES).map(s => `<option${s === 'M' || s === '39' ? ' selected' : ''}>${s}</option>`).join('')}</select></label>`).join('');
function addOutfit(items, root) {
  const missed = [];
  let added = 0;
  items.forEach(p => {
    const k = sizeKind(p), size = k === 'one' ? 'One size' : $(`[data-size=${k}]`, root).value;
    p.out.includes(size) ? missed.push(`${p.name} is sold out in ${size}`) : (bag.add(p.id, size), added++);
  });
  say(`${added} ${added === 1 ? 'piece' : 'pieces'} added to your bag.` + (missed.length ? ` ${missed.join('. ')}.` : ''));
}

/* Home: the quilt */
function quilt() {
  const root = $('#quilt'); if (!root) return;
  let set = 0, order = [...OUTFITS[0]], pick = { clothes: 'M', shoes: '39' };
  const draw = () => {
    const [lead, ...rest] = order.map(byId), sum = order.reduce((t, id) => t + byId(id).price, 0);
    root.innerHTML = `
      <a class="q-lead photo ${big(lead)}" href="${link(lead)}" data-text="${cloth(lead.cloth).match(/data-text="(\w+)"/)[1]}" style="--cloth:${lead.cloth};view-transition-name:p-${lead.id}">${img(lead, 1, '(max-width:760px) 100vw, 40vw', true)}
        <span class="tag" ${cloth(lead.cloth)}><b>${lead.name}</b><span>${money(lead.price)}</span></span></a>
      ${rest.map((p, i) => `<button class="q-m${i + 1} photo ${big(p)}" data-lead="${p.id}" style="view-transition-name:p-${p.id}" aria-label="Start from the ${p.name}, ${money(p.price)}">${img(p, 1, '(max-width:760px) 50vw, 30vw', true)}
        <span class="tag" ${cloth(p.cloth)}><b>${p.name}</b><span>${money(p.price)}</span></span></button>`).join('')}
      <div class="q-total patch" ${cloth(lead.cloth)}>
        <p class="sum"><span>All four pieces</span> <strong>${money(sum)}</strong></p>
        <div class="sizes">${outfitSizes(order.map(byId))}</div>
        <button class="btn" id="add-outfit">Add the outfit</button>
      </div>`;
    Object.entries(pick).forEach(([k, v]) => { const s = $(`.q-total [data-size=${k}]`, root); if (s) s.value = v; });
    const h = $('.q-head'); h.style.setProperty('--cloth', byId(rest[0].id).cloth); h.dataset.text = cloth(rest[0].cloth).match(/data-text="(\w+)"/)[1];
  };
  const change = (fn, focus) => {
    const go = () => { fn(); draw(); if (focus) $(focus, root)?.focus({ preventScroll: true }); };
    document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches ? document.startViewTransition(go) : go();
  };
  root.addEventListener('change', e => { if (e.target.dataset.size) pick[e.target.dataset.size] = e.target.value; });
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-lead]');
    if (b) change(() => { const i = order.indexOf(b.dataset.lead); [order[0], order[i]] = [order[i], order[0]]; }, '.q-lead');
    if (e.target.id === 'add-outfit') addOutfit(order.map(byId), root);
  });
  $('#next-outfit').onclick = () => change(() => { set = (set + 1) % OUTFITS.length; order = [...OUTFITS[set]]; });
  draw();
}

const card = p => `<li class="card ${big(p)}"><a href="${link(p)}"><span class="photo">${img(p, 1, '(max-width:760px) 50vw, 25vw')}</span>
  <span class="patch label" ${cloth(p.cloth)}><b>${p.name}</b><span>${money(p.price)}</span></span></a></li>`;

function home() {
  if (!$('#types')) return;
  const cover = { 'Dresses': 'ditsy-dress', 'Knits and tops': 'red-rollneck', 'Skirts': 'coral-skirt', 'Jackets': 'cream-jacket', 'Bags': 'buckle-bag', 'Shoes': 'leopard-heel' };
  $('#types').innerHTML = TYPES.map(t => { const p = byId(cover[t]), n = PRODUCTS.filter(x => x.type === t).length; return `<li style="--n:${n}"><a href="shop.html?type=${encodeURIComponent(t)}"><span class="photo">${img(p, 1, '(max-width:760px) 50vw, 20vw')}</span><span class="patch" ${cloth(p.cloth)}><b>${t}</b><span>${n} pieces</span></span></a></li>`; }).join('');
  $('#strips').innerHTML = Object.entries(COLOURS).map(([c, hex]) => `<li><a class="patch" href="shop.html?colour=${c}" ${cloth(hex)}><b>${c}</b><span>${PRODUCTS.filter(p => p.colour === c).length}</span></a></li>`).join('');
  $('#picks').innerHTML = ['pink-coat', 'suede-loafer', 'cobalt-knit', 'denim-skirt', 'plum-backpack', 'brushstroke-dress', 'gold-loafer', 'cable-knit'].map(id => card(byId(id))).join('');
}

/* Shop: filters live in the address, so a filtered page can be shared */
function shop() {
  const grid = $('#grid'); if (!grid) return;
  const f = { type: TYPES.includes(params.get('type')) ? params.get('type') : '', colour: COLOURS[params.get('colour')] ? params.get('colour') : '', sort: params.get('sort') || '' };
  $('#f-type').innerHTML = ['', ...TYPES].map(t => `<button data-type="${t}">${t || 'Everything'}</button>`).join('');
  $('#f-colour').innerHTML = '<option value="">Any colour</option>' + Object.keys(COLOURS).map(c => `<option>${c}</option>`).join('');
  const draw = () => {
    let list = PRODUCTS.filter(p => (!f.type || p.type === f.type) && (!f.colour || p.colour === f.colour));
    if (f.sort === 'low') list.sort((a, b) => a.price - b.price);
    if (f.sort === 'high') list.sort((a, b) => b.price - a.price);
    $('#shop-title').textContent = f.type || 'Everything';
    $('#shop-count').textContent = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}${f.colour ? ' in ' + (f.colour === 'Multi' ? 'more than one colour' : f.colour.toLowerCase()) : ''}`;
    $$('[data-type]').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === f.type));
    $('#f-colour').value = f.colour; $('#f-sort').value = f.sort;
    grid.innerHTML = list.map(card).join('');
    $('#empty').hidden = list.length > 0;
    const q = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
    try { history.replaceState(null, '', location.pathname + (q.size ? '?' + q : '')); } catch { }
    markNav();
  };
  $('#f-type').onclick = e => { if ('type' in e.target.dataset) { f.type = e.target.dataset.type; draw(); } };
  $('#f-colour').onchange = e => { f.colour = e.target.value; draw(); };
  $('#f-sort').onchange = e => { f.sort = e.target.value; draw(); };
  $('#clear').onclick = () => { f.type = f.colour = f.sort = ''; draw(); };
  draw();
}

function product() {
  const root = $('#product'); if (!root) return;
  const p = byId(params.get('id'));
  if (!p) { root.innerHTML = '<div class="missing"><h1>We could not find that piece</h1><p>The link may be old or mistyped.</p><a class="btn" href="shop.html">See everything</a></div>'; $('#with').hidden = true; return; }
  document.title = `${p.name} | Joy & Thread`;
  root.innerHTML = `
    <div class="views ${big(p)} n${p.pics}">${Array.from({ length: p.pics }, (_, i) => `<div class="photo">${img(p, i + 1, '(max-width:900px) 100vw, 45vw', !i)}</div>`).join('')}</div>
    <form class="patch buy" ${cloth(p.cloth)}>
      <nav aria-label="Breadcrumb"><a href="shop.html?type=${encodeURIComponent(p.type)}">${p.type}</a></nav>
      <h1>${p.name}</h1><p class="price">${money(p.price)}</p><p class="about">${p.text}</p>
      <fieldset><legend>${sizeKind(p) === 'shoes' ? 'Shoe size (EU)' : 'Size'}</legend><div class="chips">${p.sizes.map(s => `<label><input type="radio" name="size" value="${s}" ${p.out.includes(s) ? 'disabled' : ''} ${p.sizes === ONE ? 'checked' : ''}><span>${s}</span></label>`).join('')}</div>
      ${p.out.length ? `<p class="small">Sold out in ${p.out.join(', ')}.</p>` : ''}<p class="error" role="alert"></p></fieldset>
      <button class="btn">Add to bag</button>
      <p class="small">${p.price >= FREE_OVER ? 'Standard delivery is free on this piece.' : `Standard delivery ${money(DELIVERY.standard.cost)}, free from ${money(FREE_OVER)}.`} <a href="info.html#returns">Returns within 30 days</a>.</p>
    </form>`;
  $('form', root).onsubmit = e => {
    e.preventDefault(); const size = new FormData(e.target).get('size');
    $('.error', root).textContent = size ? '' : 'Choose a size first.';
    if (!size) return $('input:not(:disabled)', root).focus();
    bag.add(p.id, size); say(`${p.name}${size === 'One size' ? '' : ', size ' + size}, added to your bag.`);
  };
  const all = outfitOf(p.id).map(byId), others = all.filter(x => x !== p);
  $('#with-list').innerHTML = others.map(card).join('');
  const t = $('#with-total'); t.outerHTML = `<div id="with-total" class="patch" ${cloth(p.cloth)}><p class="sum"><span>All four pieces</span> <strong>${money(all.reduce((s, x) => s + x.price, 0))}</strong></p><div class="sizes">${outfitSizes(all)}</div><button class="btn">Add the outfit</button></div>`;
  $('#with-total .btn').onclick = () => addOutfit(all, $('#with-total'));
}

function bagPage() {
  const root = $('#bag'); if (!root) return;
  const draw = () => {
    const items = bag.get(), sum = bag.total();
    if (!items.length) { root.innerHTML = '<div class="missing"><h1>Your bag is empty</h1><p>Pick one piece and the shop will show you what goes with it.</p><a class="btn" href="shop.html">See everything</a></div>'; return; }
    root.innerHTML = `<div><h1>Your bag</h1><ul class="lines">${items.map((i, n) => { const p = byId(i.id); return `<li><a class="photo" href="${link(p)}" style="--cloth:${p.cloth}">${img(p, 1, '140px')}</a>
      <div><h2><a href="${link(p)}">${p.name}</a></h2><p>${sizeKind(p) === 'one' ? 'One size' : 'Size ' + i.size}</p>
      <div class="qty"><button data-n="${n}" data-d="-1" aria-label="One fewer ${p.name}" ${i.qty < 2 ? 'disabled' : ''}><svg viewBox="0 0 16 16"><path d="M3 8h10"/></svg></button><span aria-label="Quantity">${i.qty}</span><button data-n="${n}" data-d="1" aria-label="One more ${p.name}" ${i.qty > 8 ? 'disabled' : ''}><svg viewBox="0 0 16 16"><path d="M3 8h10M8 3v10"/></svg></button><button class="text" data-remove="${n}" aria-label="Remove ${p.name}">Remove</button></div></div>
      <strong>${money(p.price * i.qty)}</strong></li>`; }).join('')}</ul></div>
      <aside class="patch summary" ${cloth('#a592db')}><h2>Total</h2><dl><div><dt>Pieces</dt><dd>${money(sum)}</dd></div><div><dt>Standard delivery</dt><dd>${shipping('standard', sum) ? money(shipping('standard', sum)) : 'Free'}</dd></div><div class="big"><dt>To pay</dt><dd>${money(sum + shipping('standard', sum))}</dd></div></dl>
      <p class="small">${sum < FREE_OVER ? `Spend ${money(FREE_OVER - sum)} more for free standard delivery.` : 'You have free standard delivery.'}</p><a class="btn" href="checkout.html">Check out</a></aside>`;
  };
  root.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const items = bag.get();
    if (b.dataset.remove) items.splice(+b.dataset.remove, 1); else items[+b.dataset.n].qty += +b.dataset.d;
    bag.set(items); draw();
    (b.dataset.remove ? $('h1', root) : $(`[data-n="${b.dataset.n}"][data-d="${b.dataset.d}"]:not(:disabled)`, root) || $(`[data-n="${b.dataset.n}"]:not(:disabled)`, root))?.focus();
    if (b.dataset.remove) { $('h1', root).tabIndex = -1; $('h1', root).focus(); }
  };
  draw();
}

function checkout() {
  const form = $('#checkout'); if (!form) return;
  if (!bag.pieces()) { form.outerHTML = '<div class="missing"><h1>Your bag is empty</h1><p>Add a piece before checking out.</p><a class="btn" href="shop.html">See everything</a></div>'; return; }
  const sum = bag.total(), items = bag.get();
  const method = () => new FormData(form).get('delivery');
  $('#methods').innerHTML = Object.entries(DELIVERY).map(([k, d], i) => `<label class="method"><input type="radio" name="delivery" value="${k}" ${i ? '' : 'checked'}><span>${d.name}</span><strong>${shipping(k, sum) ? money(shipping(k, sum)) : 'Free'}</strong></label>`).join('');
  const side = () => { $('#order').innerHTML = `<h2>Your order</h2><ul>${items.map(i => { const p = byId(i.id); return `<li><span>${i.qty} x ${p.name}${sizeKind(p) === 'one' ? '' : ', ' + i.size}</span><span>${money(p.price * i.qty)}</span></li>`; }).join('')}</ul><dl><div><dt>Delivery</dt><dd>${shipping(method(), sum) ? money(shipping(method(), sum)) : 'Free'}</dd></div><div class="big"><dt>To pay</dt><dd>${money(sum + shipping(method(), sum))}</dd></div></dl>`; };
  $('#methods').onchange = side; side();
  const message = i => i.validity.valueMissing ? i.dataset.need : i.validity.typeMismatch ? 'Enter an email address like name@example.com.' : '';
  const check = i => { const m = message(i), e = $('#' + i.id + '-e'); e.textContent = m; i.setAttribute('aria-invalid', !!m); return !m; };
  const fields = $$('input[data-need]', form);
  fields.forEach(i => { i.onblur = () => i.value && check(i); i.oninput = () => i.getAttribute('aria-invalid') === 'true' && check(i); });
  form.onsubmit = e => {
    e.preventDefault();
    const bad = fields.filter(i => !check(i)); if (bad.length) return bad[0].focus();
    const d = new FormData(form), total = sum + shipping(method(), sum), way = DELIVERY[method()].name;
    const done = document.createElement('section'); done.className = 'done patch'; done.style.setProperty('--cloth', '#e3dd5a'); done.dataset.text = 'dark';
    done.innerHTML = '<h1 tabindex="-1">Order confirmed</h1><p id="d1"></p><p id="d2"></p><p>This is a demo shop. Nothing was charged, sent or stored, and no parcel is coming.</p><a class="btn" href="shop.html">Keep looking</a>';
    $('#d1', done).textContent = `Thank you, ${d.get('name').trim()}. ${bag.pieces()} ${bag.pieces() === 1 ? 'piece' : 'pieces'}, ${money(total)} in total.`;
    $('#d2', done).textContent = `${way}, to ${d.get('address').trim()}, ${d.get('city').trim()}, ${d.get('country').trim()}.`;
    form.replaceWith(done); bag.set([]); scrollTo(0, 0); $('h1', done).focus();
  };
}

function markNav() {
  const now = $('#grid') ? new URLSearchParams(location.search).get('type') || 'all' : '';
  $$('.site-nav a').forEach(a => (new URL(a.href).searchParams.get('type') || 'all') === now ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}
addEventListener('storage', count);
addEventListener('pageshow', e => e.persisted && location.reload());
count(); markNav(); quilt(); home(); shop(); product(); bagPage(); checkout();
