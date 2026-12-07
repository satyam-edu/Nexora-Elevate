const nav = document.getElementById('nav');
const burger = document.getElementById('burger');

// sticky nav style on scroll
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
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
