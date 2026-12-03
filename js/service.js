

// bannar section start

(() => {
  const banner = document.getElementById('services');
  const bg = document.getElementById('srvBannerParallax');
  if (!banner || !bg) return;

  banner.addEventListener('mousemove', (e) => {
    const rect = banner.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    bg.style.transform = `scale(1.04) translate(${relX * -14}px, ${relY * -10}px)`;
  });

  banner.addEventListener('mouseleave', () => {
    bg.style.transform = 'scale(1.03) translate(0px, 0px)';
  });
})();

// bannar section End



// core services section start
(() => {
  const sec = document.getElementById('core-services');
  if (!sec) return;

  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        io.disconnect();
      }
    },
    { threshold: 0.12 }
  );

  io.observe(sec);

  const cards = sec.querySelectorAll('.srv-std-card');
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      cards.forEach((c) => c.classList.remove('is-active'));
      card.classList.add('is-active');
    });
  });
})();


// static section start

(() => {
  const sec = document.getElementById('services-backdrop');
  if (!sec) return;

  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        io.disconnect();
      }
    },
    { threshold: 0.14 }
  );

  io.observe(sec);
})();