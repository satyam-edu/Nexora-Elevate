(() => {
  const $ = (id) => document.getElementById(id);
  const grid = $('productGrid'), quick = $('quickView'), drawer = $('cartDrawer');
  const money = (n) => `$${n.toFixed(2).replace(/\.00$/, '')}`;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  let products = [];
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('gearloft-cart')) || {}; } catch { /* corrupt or blocked storage: start empty */ }

  const find = (id) => products.find((p) => p.id === Number(id));

  /* ---------- grid ---------- */
  const card = (p, i) => `
    <article class="card" style="--i:${i}">
      <button class="card__media" data-view="${p.id}" aria-label="Quick view: ${esc(p.name)}">
        ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
        ${art(p.image)}
        <span class="card__peek">Quick view</span>
      </button>
      <div class="card__body">
        <h3>${esc(p.name)}</h3>
        <p class="spec">${esc(p.specs)}</p>
        <div class="card__foot">
          <span class="price">${money(p.price)}</span>
          <button class="add" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">Add +</button>
        </div>
      </div>
    </article>`;

  const render = (cat = 'all') => {
    const list = cat === 'all' ? products : products.filter((p) => p.category === cat);
    grid.innerHTML = list.length ? list.map(card).join('') : '<p class="grid__status">Nothing here yet.</p>';
  };

  async function load() {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error(res.status);
      products = await res.json();
      render(document.querySelector('.filter.is-active').dataset.cat);
      renderCart();
    } catch {
      grid.innerHTML = '<p class="grid__status">Couldn\'t load products. <button class="link" data-retry>Try again</button></p>';
    }
  }

  $('filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    document.querySelectorAll('.filter').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', b === btn);
    });
    if (products.length) render(btn.dataset.cat);
  });

  /* ---------- quick view ---------- */
  const openQuick = (p) => {
    $('quickBody').innerHTML = `
      <div class="quick__media">${art(p.image)}</div>
      <div class="quick__info">
        <p class="eyebrow">${esc(p.category)}</p>
        <h2 id="quickTitle">${esc(p.name)}</h2>
        <p class="lead">${esc(p.description)}</p>
        <p class="spec">${esc(p.specs)}</p>
        <p class="price price--big">${money(p.price)}</p>
        <button class="btn btn--accent" data-add="${p.id}">Add to cart</button>
      </div>`;
    quick.showModal();
  };

  /* ---------- cart ---------- */
  const save = (next) => {
    cart = next;
    try { localStorage.setItem('gearloft-cart', JSON.stringify(cart)); } catch { /* private mode */ }
    renderCart();
  };

  function renderCart() {
    const lines = products.filter((p) => cart[p.id]);
    $('cartCount').textContent = Cart.count(cart);
    $('cartItems').innerHTML = lines.length ? lines.map((p) => `
      <li class="line">
        <div class="line__art">${art(p.image)}</div>
        <div>
          <h3>${esc(p.name)}</h3>
          <p class="price">${money(p.price * cart[p.id])}</p>
          <div class="qty">
            <button data-qty="${p.id}" data-d="-1" aria-label="Decrease quantity of ${esc(p.name)}">−</button>
            <span>${cart[p.id]}</span>
            <button data-qty="${p.id}" data-d="1" aria-label="Increase quantity of ${esc(p.name)}">+</button>
          </div>
        </div>
        <button class="link" data-remove="${p.id}">Remove</button>
      </li>`).join('') : '<li class="empty">Your cart is empty.</li>';
    $('cartTotal').textContent = money(Cart.total(cart, products));
    $('cartEnquire').disabled = !lines.length;
  }

  // demo store has no checkout: hand the cart over to the contact form
  $('cartEnquire').addEventListener('click', () => {
    const items = products.filter((p) => cart[p.id]).map((p) => `${cart[p.id]} × ${p.name}`).join(', ');
    document.querySelector('#contactForm textarea').value = `Hi, I'd like to order: ${items}. Total ${money(Cart.total(cart, products))}.`;
    drawer.close();
    $('contact').scrollIntoView();
  });

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-view],[data-qty],[data-remove],[data-retry],[data-close]');
    if (!t) return;
    const d = t.dataset;
    if (d.add) {
      save(Cart.add(cart, d.add));
      const label = t.dataset.label || (t.dataset.label = t.textContent);
      t.textContent = 'Added ✓';
      clearTimeout(t.timer);
      t.timer = setTimeout(() => { t.textContent = label; }, 1200);
      const count = $('cartCount');
      count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump');
    } else if (d.view) openQuick(find(d.view));
    else if (d.qty) save(Cart.setQty(cart, d.qty, (cart[d.qty] || 0) + Number(d.d)));
    else if (d.remove) save(Cart.setQty(cart, d.remove, 0));
    else if ('retry' in d) load();
    else if ('close' in d) t.closest('dialog').close();
  });

  $('cartBtn').addEventListener('click', () => drawer.showModal());
  // click on the backdrop closes
  [quick, drawer].forEach((dlg) => dlg.addEventListener('click', (e) => e.target === dlg && dlg.close()));

  renderCart();
  load();
})();
