const nav = document.getElementById('nav');
const burger = document.getElementById('burger');

// sticky nav style on scroll
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

// mobile menu
const setMenu = (open) => {
  nav.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
};
burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
document.querySelectorAll('#navLinks a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
// rotating / widening past the breakpoint must not leave the page scroll-locked
matchMedia('(min-width: 901px)').addEventListener('change', (e) => e.matches && setMenu(false));

document.getElementById('year').textContent = new Date().getFullYear();

// Restore relative to the section after the product grid has finished changing the page height.
(() => {
  const key = 'gearloft-scroll-position';
  const sections = [...document.querySelectorAll('main > section[id], #footer')];
  let restoring = false;

  addEventListener('pagehide', () => {
    if (restoring) return;
    const section = sections.findLast((element) => element.getBoundingClientRect().top <= 0) || sections[0];
    const position = {
      url: location.href,
      section: section.id,
      offset: -section.getBoundingClientRect().top,
      category: document.querySelector('#filters .is-active').dataset.cat,
      shelfScroll: document.getElementById('productGrid').scrollLeft,
    };
    try { sessionStorage.setItem(key, JSON.stringify(position)); } catch { /* storage is optional */ }
  });

  if (performance.getEntriesByType('navigation')[0]?.type !== 'reload') return;
  let position;
  try { position = JSON.parse(sessionStorage.getItem(key)); } catch { return; }
  if (position?.url !== location.href || !Number.isFinite(position.offset)) return;
  const section = sections.find((element) => element.id === position.section);
  if (!section) return;

  restoring = true;
  const previousRestoration = history.scrollRestoration;
  history.scrollRestoration = 'manual';
  const filter = [...document.querySelectorAll('#filters [data-cat]')].find((button) => button.dataset.cat === position.category);
  filter?.click();

  const input = new AbortController();
  const stopRestoring = () => {
    restoring = false;
    history.scrollRestoration = previousRestoration;
    input.abort();
  };
  for (const event of ['wheel', 'touchmove', 'pointerdown', 'keydown']) {
    addEventListener(event, stopRestoring, { passive: true, signal: input.signal });
  }

  const pageReady = document.readyState === 'complete' ? Promise.resolve() : new Promise((resolve) => {
    addEventListener('load', resolve, { once: true });
  });
  const restore = async () => {
    await Promise.all([shopReady, pageReady]);
    await document.fonts.ready;
    await new Promise(requestAnimationFrame);
    if (!restoring) return;
    document.getElementById('productGrid').scrollLeft = position.shelfScroll || 0;
    const top = window.scrollY + section.getBoundingClientRect().top + position.offset;
    window.scrollTo({ top, behavior: 'instant' });
    stopRestoring();
  };
  restore();
})();
