// Motion layer. Everything here is optional: no libraries or reduced motion = static page.
(() => {
  if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const root = document.documentElement;
  root.classList.add('motion');

  /* ---------- smooth scroll ---------- */
  if (window.Lenis) {
    const lenis = new Lenis({ anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- hero intro ---------- */
  gsap.timeline({ defaults: { ease: 'power4.out', duration: 1 } })
    .from('.mask > span', { yPercent: 115, stagger: 0.12 })
    .from('.hero__copy > :not(h1)', { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.7 }, '-=0.7')
    .from('.hero__panel', { scale: 0.9, autoAlpha: 0 }, 0.1)
    .from('.hero__pad', { y: 60, rotation: -12, autoAlpha: 0 }, 0.35)
    .from('.chip, .hero__tag', { scale: 0, ease: 'back.out(2)', stagger: 0.12, duration: 0.6 }, 0.7);

  gsap.to('.chip', { y: -10, duration: 2.2, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.6 });
  gsap.to('.hero__pad', { yPercent: -28, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* ---------- stat count-up ---------- */
  document.querySelectorAll('.stats dt').forEach((el) => {
    const [, num, suffix] = el.textContent.match(/^([\d,]+)(.*)$/) || [];
    if (!num) return;
    const o = { v: 0 }, end = Number(num.replace(/,/g, ''));
    gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-US') + suffix; } });
  });

  /* ---------- reveal on scroll ---------- */
  const reveal = (targets, trigger, vars = {}) =>
    gsap.from(targets, { y: 48, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, clearProps: 'all', scrollTrigger: { trigger, start: 'top 82%', once: true }, ...vars });

  document.querySelectorAll('.section__head').forEach((h) => reveal(h.children, h));
  reveal('.filter', '.filters', { y: 18, stagger: 0.05 });
  reveal('.values li', '.values');
  reveal('.form', '.form');

  /* ---------- product grid: play card entrance only once visible ---------- */
  const grid = document.getElementById('productGrid');
  new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) { grid.classList.add('in'); io.disconnect(); }
  }, { rootMargin: '0px 0px -10% 0px' }).observe(grid);
  new ResizeObserver(() => ScrollTrigger.refresh()).observe(grid); // products arrive async and move everything below

  /* ---------- scroll progress ---------- */
  gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return; // pointer-only effects below

  /* ---------- cursor follower ---------- */
  const cursor = document.querySelector('.cursor');
  const x = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
  const y = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    cursor.classList.add('is-on');
    cursor.classList.toggle('is-hover', !!e.target.closest('a, button, input, textarea'));
    x(e.clientX); y(e.clientY);
  });
  root.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));

  /* ---------- magnetic buttons ---------- */
  document.querySelectorAll('.hero .btn, .cart-btn, .form .btn').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.translate = ''; });
  });

  /* ---------- card tilt (delegated: cards are re-rendered by filters) ---------- */
  grid.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
    card.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`);
  });
  grid.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.card');
    if (card && !card.contains(e.relatedTarget)) { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); }
  });
})();
