const shopReady = (() => {
  const $ = (id) => document.getElementById(id);
  const grid = $('productGrid'), quick = $('quickView'), drawer = $('cartDrawer');
  const catalog = $('catalogDialog'), catalogGrid = $('catalogGrid');
  const money = (n) => `₹${n.toLocaleString('en-IN')}`;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  let products = [];
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('gearloft-cart')) || {}; } catch { /* corrupt or blocked storage: start empty */ }

  const find = (id) => products.find((p) => p.id === Number(id));

  // small file for tiles and thumbnails, large for feature tiles and the product view
  const photo = (p, alt = '', large = false) => `<img src="img/${esc(p.image)}${large ? '' : '-sm'}.webp" alt="${esc(alt)}" loading="lazy" decoding="async">`;

  /* ---------- grid ---------- */
  const sampleRatings = new Map([
    ['controller', '4.9'],
    ['console', '4.7'],
    ['headphones', '4.8'],
    ['headset', '4.4'],
    ['keyboard', '4.6'],
    ['mouse', '4.3'],
    ['monitor', '4.8'],
    ['speaker', '4.1'],
    ['cabinet', '4.5'],
    ['iphone-18-pro', '4.6'],
  ]);
  const sampleDiscounts = new Map([['controller', 10], ['keyboard', 15]]);

  const item = (p, i, featured = false) => {
    const rating = sampleRatings.get(p.image);
    const discount = featured ? sampleDiscounts.get(p.image) : undefined;
    return `
    <article class="item${featured ? ' item--trending' : ''}" style="--i:${i}">
      <div class="item__stage">
        <button class="item__open" data-view="${p.id}" aria-label="View ${esc(p.name)}">${photo(p, '', featured)}</button>
        ${p.badge ? `<span class="item__tag">${esc(p.badge)}</span>` : ''}
        ${rating ? `<span class="item__rating" role="img" aria-label="Sample rating: ${rating} out of 5">★ ${rating}</span>` : ''}
        ${discount ? `<span class="item__discount">${discount}% off</span>` : ''}
      </div>
      <div class="item__info">
        <h4>${esc(p.name)}</h4>
        <ul class="item__specs">${p.specs.split(' · ').map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="item__buy">
          <span class="price">${money(p.price)}</span>
          <button class="btn btn--accent add" type="button" data-add="${p.id}" data-label="+ Add" aria-label="Add ${esc(p.name)} to cart">+ Add</button>
        </div>
      </div>
    </article>`;
  };

  const shelfPrev = $('shelfPrev'), shelfNext = $('shelfNext'), viewAll = $('shelfViewAll');
  const syncSlider = () => {
    shelfPrev.disabled = grid.scrollLeft <= 1;
    shelfNext.disabled = grid.scrollLeft >= grid.scrollWidth - grid.clientWidth - 1;
  };

  const render = (cat = 'all') => {
    const list = cat === 'all' ? products : products.filter((p) => p.category === cat);
    grid.innerHTML = list.length ? list.map((p, i) => item(p, i)).join('') : '<p class="grid__status">Nothing here yet.</p>';
    grid.scrollLeft = 0;
    syncSlider();
  };

  const slide = (direction) => {
    const card = grid.querySelector('.item');
    if (!card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(grid).columnGap);
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    grid.scrollBy({ left: step * direction, behavior });
  };
  shelfPrev.addEventListener('click', () => slide(-1));
  shelfNext.addEventListener('click', () => slide(1));
  grid.addEventListener('scroll', syncSlider, { passive: true });
  new ResizeObserver(syncSlider).observe(grid);

  viewAll.addEventListener('click', () => catalog.showModal());

  /* ---------- hero picks ---------- */
  const heroImg = $('heroImg');
  const initialHero = {
    key: document.querySelector('.pick[aria-pressed="true"]').dataset.hero,
    src: heroImg.getAttribute('src'),
    alt: heroImg.alt,
  };
  let heroTimer;
  const showHero = (key) => {
    const p = products.find((x) => x.image === key);
    if (!p) return;
    document.querySelectorAll('.pick').forEach((b) => b.setAttribute('aria-pressed', b.dataset.hero === key));
    $('heroName').textContent = p.name;
    $('heroPrice').textContent = money(p.price);
    $('heroView').dataset.view = p.id;
    heroImg.classList.add('is-out');
    clearTimeout(heroTimer);
    heroTimer = setTimeout(() => {
      const image = key === initialHero.key ? initialHero : { src: `img/${key}.webp`, alt: p.name };
      heroImg.src = image.src;
      heroImg.alt = image.alt;
      heroImg.decode().catch(() => { }).then(() => heroImg.classList.remove('is-out'));
    }, 260);
  };

  async function load() {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error(res.status);
      products = await res.json();
      catalogGrid.innerHTML = products.length ? products.map((p, i) => item(p, i)).join('') : '<p class="grid__status">No products available.</p>';
      const trending = products.filter((p) => p.badge === 'Bestseller' || p.badge === 'Popular');
      $('trendingGrid').innerHTML = trending.map((p, i) => item(p, i, true)).join('');
      $('trending').hidden = !trending.length;
      const picked = document.querySelector('.pick[aria-pressed="true"]').dataset.hero;
      $('heroPrice').textContent = money(products.find((p) => p.image === picked)?.price ?? 0);
      render(document.querySelector('.filter.is-active').dataset.cat);
      renderCart();
    } catch {
      const error = '<p class="grid__status">Couldn\'t load products. <button class="link" data-retry>Try again</button></p>';
      grid.innerHTML = catalogGrid.innerHTML = error;
      syncSlider();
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

  /* ---------- product view ---------- */
  const labels = { gaming: 'Gaming', audio: 'Audio', peripherals: 'Desk setup', smart: 'Smart tech' };
  const extraHighlights = new Map([
    ['controller', 'Haptic triggers'],
    ['console', 'Portable play'],
    ['headphones', 'Studio-tuned sound'],
    ['headset', 'Detachable mic'],
    ['keyboard', 'Gasket mount'],
    ['mouse', 'Wireless'],
    ['monitor', 'HDR support'],
    ['speaker', 'Smart-home hub'],
    ['cabinet', 'Chassis only'],
    ['iphone-18-pro', 'Demo listing'],
  ]);
  // ponytail: placeholder copy kept in the page; move to the products table if it needs editing without a deploy
  const info = {
    controller: { box: 'Controller, USB-C cable, quick start guide', rows: [['Connectivity', 'Bluetooth 5.2, USB-C'], ['Sticks', 'Hall-effect, drift resistant'], ['Battery', 'Up to 40 hours'], ['Works with', 'PC, Android, iOS']] },
    console: { box: 'Console, 45W charger, carry case', rows: [['Display', '7" OLED touchscreen'], ['Storage', '512GB, microSD slot'], ['Memory', '16GB RAM'], ['Connectivity', 'Wi-Fi, Bluetooth, USB-C']] },
    headphones: { box: 'Headphones, travel case, USB-C and 3.5mm cables', rows: [['Noise control', 'Adaptive ANC, transparency mode'], ['Drivers', '40mm dynamic'], ['Battery', 'Up to 45 hours'], ['Connectivity', 'Bluetooth, 3.5mm wired']] },
    headset: { box: 'Headset, USB wireless dongle, boom mic, charging cable', rows: [['Connectivity', '2.4GHz wireless dongle'], ['Sound', '7.1 virtual surround'], ['Microphone', 'Detachable boom'], ['Works with', 'PC, PlayStation']] },
    keyboard: { box: 'Keyboard, USB-C cable, keycap and switch puller, spare switches', rows: [['Layout', '75%'], ['Switches', 'Hot-swappable mechanical'], ['Build', 'Gasket mount'], ['Lighting', 'Per-key RGB']] },
    mouse: { box: 'Mouse, USB receiver, USB-C cable', rows: [['Sensor', '26,000 DPI optical'], ['Weight', '58g'], ['Connectivity', '2.4GHz, Bluetooth'], ['Charging', 'USB-C']] },
    monitor: { box: 'Monitor, stand, power cable, DisplayPort cable', rows: [['Panel', '27" curved QHD, 2560 × 1440'], ['Refresh rate', '165Hz'], ['Colour', 'HDR support'], ['Ports', 'DisplayPort, HDMI']] },
    speaker: { box: 'Speaker, power adapter, setup guide', rows: [['Connectivity', 'Wi-Fi 6, Bluetooth'], ['Voice', 'Built-in voice assistant'], ['Sound', '360° audio'], ['Smart home', 'Works as a hub']] },
    cabinet: { box: 'PC cabinet', rows: [['Finish', 'White'], ['Panels', 'Panoramic glass'], ['Display', 'Built into the chassis']] },
    'iphone-18-pro': { rows: [['Finish shown', 'Burgundy'], ['Listing', 'Demo concept']] },
  };
  const quickPrev = $('quickPrev'), quickNext = $('quickNext');
  let viewQty = 1;

  const openQuick = (p) => {
    viewQty = 1;
    const index = products.indexOf(p);
    const count = products.length;
    quickPrev.hidden = quickNext.hidden = count < 2;
    quickPrev.dataset.view = products[(index + count - 1) % count].id;
    quickNext.dataset.view = products[(index + 1) % count].id;
    $('quickPhoto').innerHTML = photo(p, p.name, true);
    $('quickTitle').textContent = p.name;

    const highlights = [...p.specs.split(' · ').map((spec) => spec.trim()), extraHighlights.get(p.image)].filter(Boolean);
    $('quickHighlights').innerHTML = highlights.map((spec) => `<li>${esc(spec)}</li>`).join('');
    const related = [...products.filter((x) => x.category === p.category), ...products.filter((x) => x.category !== p.category)]
      .filter((x) => x.id !== p.id).slice(0, 3);
    const { box, rows: specRows = [] } = info[p.image] || {};
    const rows = [['Category', labels[p.category]], ...specRows, ...(box ? [['In the box', box]] : []), ['Delivery', 'Within 48 hours'], ['Warranty', '2 years'], ['Returns', 'Free for 30 days']];
    $('quickDetails').innerHTML = `
      <p class="view__price price">${money(p.price)}</p>
      <p class="view__desc">${esc(p.description)}</p>
      <div class="view__buy">
        <div class="qty">
          <button data-step="-1" aria-label="Decrease quantity">−</button>
          <span id="viewQty" aria-live="polite">1</span>
          <button data-step="1" aria-label="Increase quantity">+</button>
        </div>
        <button class="btn btn--accent" data-add="${p.id}" data-from-view>Add to cart</button>
      </div>
      <dl class="specs">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <div class="view__more">
        <h3>You might also like</h3>
        <ul>${related.map((r) => `<li><button data-view="${r.id}">${photo(r)}${esc(r.name)}</button></li>`).join('')}</ul>
      </div>`;
    if (!quick.open) quick.showModal();
    $('quickBody').scrollTop = 0;
    $('quickInfo').scrollTop = 0;
  };

  /* ---------- cart ---------- */
  const save = (next) => {
    cart = next;
    try { localStorage.setItem('gearloft-cart', JSON.stringify(cart)); } catch { /* private mode */ }
    renderCart();
  };

  function renderCart() {
    const lines = products.filter((p) => cart[p.id]);
    const count = Cart.count(cart);
    const cartItems = $('cartItems');
    const focused = document.activeElement;
    const focusedLine = cartItems.contains(focused) ? focused.closest('.line') : null;
    const focusedIndex = Array.from(cartItems.children).indexOf(focusedLine);
    $('cartCount').textContent = count;
    $('cartCount').hidden = !count;
    $('cartBtn').setAttribute('aria-label', `Open cart, ${count} item${count === 1 ? '' : 's'}`);
    const itemCount = lines.reduce((total, p) => total + cart[p.id], 0);
    $('cartDrawerCount').textContent = `${itemCount} item${itemCount === 1 ? '' : 's'}`;
    cartItems.hidden = !lines.length;
    $('cartEmpty').hidden = !!lines.length;
    $('cartSummary').hidden = !lines.length;
    cartItems.innerHTML = lines.map((p) => `
      <li class="line" data-product="${p.id}">
        <div class="line__photo">${photo(p)}</div>
        <div class="line__details">
          <div class="line__heading">
            <h3>${esc(p.name)}</h3>
            <button class="link" type="button" data-remove="${p.id}" aria-label="Remove ${esc(p.name)}">Remove</button>
          </div>
          <p class="line__unit">${money(p.price)}</p>
          <div class="line__actions">
            <div class="qty">
              <button type="button" data-qty="${p.id}" data-d="-1" aria-label="Decrease quantity of ${esc(p.name)}">−</button>
              <span>${cart[p.id]}</span>
              <button type="button" data-qty="${p.id}" data-d="1" aria-label="Increase quantity of ${esc(p.name)}">+</button>
            </div>
            <strong class="price">${money(p.price * cart[p.id])}</strong>
          </div>
        </div>
      </li>`).join('');
    $('cartTotal').textContent = money(Cart.total(cart, products));
    $('cartEnquire').disabled = !lines.length;

    if (focusedLine) {
      const line = cartItems.querySelector(`[data-product="${focusedLine.dataset.product}"]`);
      const control = line?.querySelector(focused.dataset.d ? `[data-d="${focused.dataset.d}"]` : '[data-remove]');
      const adjacent = cartItems.children[Math.min(focusedIndex, lines.length - 1)];
      (control || adjacent?.querySelector('[data-remove]') || $('cartBrowse')).focus();
    }
  }

  // demo store has no checkout: hand the cart over to the contact form
  $('cartEnquire').addEventListener('click', () => {
    const items = products.filter((p) => cart[p.id]).map((p) => `${cart[p.id]} × ${p.name}`).join(', ');
    document.querySelector('#contactForm textarea').value = `Hi, I'd like to order: ${items}. Total ${money(Cart.total(cart, products))}.`;
    drawer.close();
    $('contact').scrollIntoView();
  });

  const bumpCount = () => {
    const count = $('cartCount');
    count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump');
  };

  // orange dot from the "+" into the bag; different easing per axis makes the path curve
  function flyToCart(from) {
    const a = from.getBoundingClientRect(), b = $('cartBtn').getBoundingClientRect();
    const dot = document.body.appendChild(document.createElement('span'));
    dot.className = 'fly';
    dot.style.left = `${a.x + a.width / 2 - 8}px`;
    dot.style.top = `${a.y + a.height / 2 - 8}px`;
    const move = (axis, distance, easing) => dot.animate({ transform: [`translate${axis}(0)`, `translate${axis}(${distance}px)`] }, { duration: 600, easing, fill: 'forwards', composite: 'add' });
    move('X', b.x + b.width / 2 - a.x - a.width / 2, 'cubic-bezier(.6, 0, .8, .5)');
    move('Y', b.y + b.height / 2 - a.y - a.height / 2, 'cubic-bezier(.2, .6, .4, 1)').onfinish = () => { dot.remove(); bumpCount(); };
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-view],[data-qty],[data-remove],[data-retry],[data-close],[data-step],[data-hero]');
    if (!t) return;
    const d = t.dataset;
    if (d.add) {
      const n = 'fromView' in d ? viewQty : 1;
      save(Cart.setQty(cart, d.add, (cart[d.add] || 0) + n));
      const label = t.dataset.label || (t.dataset.label = t.textContent);
      t.textContent = t.classList.contains('add') ? '✓' : 'Added to cart';
      clearTimeout(t.timer);
      t.timer = setTimeout(() => { t.textContent = label; }, 1200);
      if (t.classList.contains('add') && !catalog.open && !matchMedia('(prefers-reduced-motion: reduce)').matches) flyToCart(t);
      else bumpCount();
    } else if (d.view) { const p = find(d.view); if (p) openQuick(p); }
    else if (d.hero) showHero(d.hero);
    else if (d.step) { viewQty = Math.min(Cart.MAX, Math.max(1, viewQty + Number(d.step))); $('viewQty').textContent = viewQty; }
    else if (d.qty) save(Cart.setQty(cart, d.qty, (cart[d.qty] || 0) + Number(d.d)));
    else if (d.remove) save(Cart.setQty(cart, d.remove, 0));
    else if ('retry' in d) load();
    else if ('close' in d) t.closest('dialog').close();
  });

  $('cartBtn').addEventListener('click', () => drawer.showModal());
  // click on the backdrop closes
  [quick, drawer, catalog].forEach((dlg) => dlg.addEventListener('click', (e) => e.target === dlg && dlg.close()));

  renderCart();
  return load();
})();
