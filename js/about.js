const canvas = document.getElementById('studio-canvas');
const ctx = canvas.getContext('2d');

let w, h;
let targetMouse = { x: window.innerWidth * 0.65, y: window.innerHeight * 0.45 };
let currentMouse = { x: targetMouse.x, y: targetMouse.y };
let introProgress = 0;

function resizeCanvas() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Page-Load Reveal
window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.body.classList.add('is-loaded');
  });
});

// Full-Screen Mouse Tracking
window.addEventListener('mousemove', (e) => {
  targetMouse.x = e.clientX;
  targetMouse.y = e.clientY;
});

function render(time) {
  const autoX = w * 0.65 + Math.cos(time * 0.0007) * 85;
  const autoY = h * 0.42 + Math.sin(time * 0.0009) * 55;

  if (introProgress < 1) introProgress = Math.min(introProgress + 0.015, 1);

  currentMouse.x += ((targetMouse.x || autoX) - currentMouse.x) * 0.06;
  currentMouse.y += ((targetMouse.y || autoY) - currentMouse.y) * 0.06;

  ctx.clearRect(0, 0, w, h);

  // Ambient Champagne Glow
  const gradient = ctx.createRadialGradient(
    currentMouse.x, currentMouse.y, 10,
    currentMouse.x, currentMouse.y, 410 * introProgress
  );
  gradient.addColorStop(0, 'rgba(226, 217, 200, 0.13)');
  gradient.addColorStop(0.55, 'rgba(130, 140, 175, 0.04)');
  gradient.addColorStop(1, 'rgba(7, 7, 8, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  // Architectural Crosshairs + Tether Lines
  const gap = 92;
  const activeNodes = [];

  for (let x = gap; x < w; x += gap) {
    for (let y = gap; y < h; y += gap) {
      const dist = Math.hypot(currentMouse.x - x, currentMouse.y - y);
      const proximity = Math.max(0, 1 - dist / 235);

      if (proximity > 0.25) activeNodes.push({ x, y });

      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = proximity > 0
        ? `rgba(226, 217, 200, ${(0.08 + proximity * 0.38) * introProgress})`
        : `rgba(255, 255, 255, ${0.06 * introProgress})`;
      ctx.lineWidth = 1;
      if (proximity > 0) ctx.rotate(proximity * 0.45);

      const size = (3 + proximity * 3) * introProgress;
      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.lineTo(size, 0);
      ctx.moveTo(0, -size);
      ctx.lineTo(0, size);
      ctx.stroke();
      ctx.restore();
    }
  }

  for (let i = 0; i < activeNodes.length; i++) {
    for (let j = i + 1; j < activeNodes.length; j++) {
      const d = Math.hypot(activeNodes[i].x - activeNodes[j].x, activeNodes[i].y - activeNodes[j].y);
      if (d < gap * 1.45) {
        ctx.strokeStyle = 'rgba(226, 217, 200, 0.09)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(activeNodes[i].x, activeNodes[i].y);
        ctx.lineTo(activeNodes[j].x, activeNodes[j].y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(render);
}
requestAnimationFrame(render);

// Magnetic CTA Pull (Neeche ke sections ke buttons ke liye)
document.querySelectorAll('.magnetic-btn').forEach((cta) => {
  cta.addEventListener('mousemove', (e) => {
    const rect = cta.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.22;
    cta.style.transform = `translate(${relX}px, ${relY}px)`;
  });
  cta.addEventListener('mouseleave', () => {
    cta.style.transform = 'translate(0px, 0px)';
  });
});
// bannar section End





// about section start 
const aboutEl = document.getElementById('about-section');
if (aboutEl) {
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-inview');
      io.disconnect();
    }
  }, { threshold: 0.15 });
  io.observe(aboutEl);
}


/* ==========================================
   OUR PROCESS — FINAL INFINITE CAROUSEL
   8 STEPS | ONE BY ONE | CONTINUOUS SLIDING
   NO HOVER PAUSE | NO REVERSE JUMP
   ========================================== */

(() => {

  const section = document.getElementById('our-process');
  const track = document.getElementById('opTrack');
  const slider = document.getElementById('opSlider');

  if (!section || !track || !slider) return;

  if (section.dataset.initialized === 'true') return;
  section.dataset.initialized = 'true';

  /* 8 PROCESS STEPS */

  const steps = [
    {
      num: '01',
      title: 'Discovery & Briefing',
      desc: 'Clarifying business goals, audience intent, and brand direction before a single pixel is drawn.',
      img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85',
      alt: 'Discovery and Briefing'
    },
    {
      num: '02',
      title: 'Research & Strategy',
      desc: 'Mapping market context, user journeys, and positioning for clear strategic momentum.',
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85',
      alt: 'Research and Strategy'
    },
    {
      num: '03',
      title: 'Site Architecture',
      desc: 'Organizing page hierarchy, navigation flow, and editorial sections for effortless clarity.',
      img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=85',
      alt: 'Site Architecture'
    },
    {
      num: '04',
      title: 'Wireframes & UX',
      desc: 'Designing clean layout blueprints and interactive structure focused on usability.',
      img: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=85',
      alt: 'Wireframes and UX'
    },
    {
      num: '05',
      title: 'Visual Direction',
      desc: 'Crafting editorial typography, obsidian depth, and warm champagne accents.',
      img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=85',
      alt: 'Visual Direction'
    },
    {
      num: '06',
      title: 'Motion & Build',
      desc: 'Engineering responsive front-end architecture with smooth transitions and motion.',
      img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
      alt: 'Motion and Build'
    },
    {
      num: '07',
      title: 'QA & Speed',
      desc: 'Testing across screens, optimizing load performance, and refining every detail.',
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
      alt: 'QA and Speed'
    },
    {
      num: '08',
      title: 'Launch & Care',
      desc: 'Publishing live with clean handover and ongoing support as your brand grows.',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
      alt: 'Launch and Care'
    }
  ];

  const TOTAL = steps.length;
  const AUTO_DELAY = 3400;

  const prevBtn = document.getElementById('opPrev');
  const nextBtn = document.getElementById('opNext');
  const currentEl = document.getElementById('opCurrent');
  const progressEl = document.getElementById('opProgressBar');

  let visible = 3;
  let index = 3;
  let isAnimating = false;
  let autoTimer = null;
  let resizeTimer = null;
  let touchStartX = 0;

  /* RESPONSIVE CARD COUNT */

  function getVisible() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 960) return 2;
    return 3;
  }

  /* CREATE CARD */

  function createCard(step, clone = false) {

    const card = document.createElement('article');

    card.className = 'op-card';

    if (clone) {
      card.setAttribute('aria-hidden', 'true');
    }

    card.innerHTML = `
      <div class="op-image">
        <img
          src="${step.img}"
          alt="${clone ? '' : step.alt}"
          loading="eager"
          decoding="async"
        >
      </div>

      <div class="op-info">
        <span class="op-step">STEP ${step.num}</span>
        <h3>${step.title}</h3>
        <p>${step.desc}</p>
      </div>
    `;

    return card;
  }

  /* BUILD INFINITE SLIDER */

  function buildSlider() {

    visible = getVisible();

    track.style.transition = 'none';
    track.innerHTML = '';

    // Clone last cards at beginning
    steps.slice(-visible).forEach(step => {
      track.appendChild(createCard(step, true));
    });

    // Original cards
    steps.forEach(step => {
      track.appendChild(createCard(step));
    });

    // Clone first cards at end
    steps.slice(0, visible).forEach(step => {
      track.appendChild(createCard(step, true));
    });

    index = visible;

    updateSlider();

    track.offsetHeight;

    track.style.transition =
      'transform 850ms cubic-bezier(.22, 1, .36, 1)';

    updateInformation();
  }

  /* UPDATE POSITION */

  function updateSlider() {

    const firstCard = track.children[0];

    if (!firstCard) return;

    const gap = parseFloat(
      getComputedStyle(track).gap
    ) || 0;

    const width = firstCard.getBoundingClientRect().width;

    const distance = index * (width + gap);

    track.style.transform =
      `translate3d(-${distance}px, 0, 0)`;
  }

  /* COUNTER AND PROGRESS */

  function updateInformation() {

    const realIndex =
      ((index - visible) % TOTAL + TOTAL) % TOTAL;

    if (currentEl) {
      currentEl.textContent =
        String(realIndex + 1).padStart(2, '0');
    }

    if (progressEl) {
      progressEl.style.width =
        `${((realIndex + 1) / TOTAL) * 100}%`;
    }
  }

  /* SEAMLESS LOOP RESET */

  function resetWithoutAnimation() {

    track.style.transition = 'none';

    updateSlider();

    track.offsetHeight;

    track.style.transition =
      'transform 850ms cubic-bezier(.22, 1, .36, 1)';
  }

  function handleTransitionEnd(event) {

    if (event.target !== track) return;
    if (event.propertyName !== 'transform') return;

    const start = visible;
    const end = visible + TOTAL;

    // Seamless return to first original card
    if (index >= end) {

      index = start;
      resetWithoutAnimation();

    }

    // Seamless return to last original card
    else if (index < start) {

      index = end - 1;
      resetWithoutAnimation();

    }

    isAnimating = false;

    updateInformation();
  }

  /* MOVE ONE CARD */

  function move(direction) {

    if (isAnimating) return;

    isAnimating = true;

    index += direction;

    updateSlider();
    updateInformation();
  }

  function nextSlide() {
    move(1);
  }

  function previousSlide() {
    move(-1);
  }

  /* BUTTON CONTROLS */

  if (nextBtn) {

    nextBtn.addEventListener('click', () => {

      nextSlide();
      restartAutoPlay();

    });

  }

  if (prevBtn) {

    prevBtn.addEventListener('click', () => {

      previousSlide();
      restartAutoPlay();

    });

  }

  track.addEventListener(
    'transitionend',
    handleTransitionEnd
  );

  /* CONTINUOUS AUTOPLAY
     No mouse hover pause
  */

  function startAutoPlay() {

    stopAutoPlay();

    autoTimer = setInterval(() => {

      if (!isAnimating) {
        nextSlide();
      }

    }, AUTO_DELAY);

  }

  function stopAutoPlay() {

    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }

  }

  function restartAutoPlay() {
    startAutoPlay();
  }

  /* TOUCH / SWIPE */

  slider.addEventListener('touchstart', event => {

    touchStartX = event.changedTouches[0].clientX;

  }, { passive: true });

  slider.addEventListener('touchend', event => {

    const touchEndX = event.changedTouches[0].clientX;

    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) > 45) {

      if (difference > 0) {
        nextSlide();
      } else {
        previousSlide();
      }

      restartAutoPlay();

    }

  }, { passive: true });

  /* RESPONSIVE RESIZE */

  window.addEventListener('resize', () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

      const newVisible = getVisible();

      if (newVisible !== visible) {
        buildSlider();
      } else {
        updateSlider();
      }

    }, 180);

  });

  /* TAB VISIBILITY */

  document.addEventListener('visibilitychange', () => {

    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }

  });

  /* INITIALIZE */

  buildSlider();
  startAutoPlay();

})();
