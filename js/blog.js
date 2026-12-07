(function () {
  const banner = document.getElementById('blog-hero');
  const parallax = document.getElementById('blgBannerParallax');
  if (!banner) return;

  function triggerBannerAnim() {
    banner.classList.remove('is-loaded');
    void banner.offsetWidth; // Force reflow so animation always plays
    banner.classList.add('is-loaded');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', triggerBannerAnim, { once: true });
  } else {
    triggerBannerAnim();
  }

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) triggerBannerAnim();
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced && parallax) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            const rect = banner.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < window.innerHeight) {
              const offset = Math.max(-24, Math.min(24, -rect.top * 0.14));
              parallax.style.transform = `scale(1.04) translateY(${offset}px)`;
            }
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }
})();


// blog bananr sectuion End 





// blog artical section start



(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.blog-articles-section .anim-item');
  const points = document.querySelectorAll('.blog-articles-section .anim-point');

  // Stagger delay for points inside each article
  document.querySelectorAll('.blog-points-grid').forEach((grid) => {
    grid.querySelectorAll('.anim-point').forEach((card, idx) => {
      card.style.transitionDelay = `${Math.min(idx * 65, 420)}ms`;
    });
  });

  if (prefersReduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    points.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
  points.forEach((el) => observer.observe(el));
})();