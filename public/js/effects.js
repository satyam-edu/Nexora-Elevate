// Motion layer. Optional: without the libraries, or with reduced motion, the page is simply static.
(() => {
  if (!window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('motion');

  if (window.Lenis) {
    const lenis = new Lenis({ anchors: true });
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // one orchestrated entrance: the column opens, the product lands, the words follow
  gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.1, clearProps: 'all' } })
    .from('#heroFloat', { y: 120, rotation: 24, autoAlpha: 0, duration: 1.4 }, 0.1)
    .from('.hero__left > *', { y: 32, autoAlpha: 0, stagger: 0.09 }, 0.25)
    .from('.hero__right > *', { y: 24, autoAlpha: 0, stagger: 0.12 }, 0.55);

  // slow idle float once the entrance has landed
  gsap.to('#heroFloat', { y: -18, rotation: 2.5, duration: 3.2, delay: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
})();
