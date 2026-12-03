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



// how it work section start
(() => {
  const section = document.getElementById('how-it-works');
  const stripViewport = document.getElementById('edStripViewport');
  const stripTrack = document.getElementById('edStripTrack');

  if (!section || !stripViewport || !stripTrack) return;

  const steps = [
    {
      num: '01',
      title: 'Discovery <span class="ed-em">&amp;</span> Briefing',
      desc: 'Clarifying business goals, audience intent, and brand direction before a single pixel is drawn.',
      img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85',
      alt: 'Discovery and Briefing',
      caption: 'FOUNDATION · ALIGNMENT'
    },
    {
      num: '02',
      title: 'Research <span class="ed-em">&amp;</span> Strategy',
      desc: 'Mapping market context, user journeys, and positioning for clear strategic momentum.',
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85',
      alt: 'Research and Strategy',
      caption: 'STRATEGY · POSITIONING'
    },
    {
      num: '03',
      title: 'Site <span class="ed-em">Architecture</span>',
      desc: 'Organizing page hierarchy, navigation flow, and editorial sections for effortless clarity.',
      img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=85',
      alt: 'Site Architecture',
      caption: 'STRUCTURE · FLOW'
    },
    {
      num: '04',
      title: 'Wireframes <span class="ed-em">&amp;</span> UX',
      desc: 'Designing clean layout blueprints and interactive structure focused on usability.',
      img: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=85',
      alt: 'Wireframes and UX',
      caption: 'BLUEPRINT · INTERACTION'
    },
    {
      num: '05',
      title: 'Visual <span class="ed-em">Direction</span>',
      desc: 'Crafting editorial typography, obsidian depth, and warm champagne accents.',
      img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=85',
      alt: 'Visual Direction',
      caption: 'AESTHETIC · CRAFT'
    },
    {
      num: '06',
      title: 'Motion <span class="ed-em">&amp;</span> Build',
      desc: 'Engineering responsive front-end architecture with smooth transitions and motion.',
      img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
      alt: 'Motion and Build',
      caption: 'ENGINEERING · MOTION'
    },
    {
      num: '07',
      title: 'QA <span class="ed-em">&amp;</span> Speed',
      desc: 'Testing across screens, optimizing load performance, and refining every detail.',
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
      alt: 'QA and Speed',
      caption: 'PRECISION · PERFORMANCE'
    },
    {
      num: '08',
      title: 'Launch <span class="ed-em">&amp;</span> Care',
      desc: 'Publishing live with clean handover and ongoing support as your brand grows.',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
      alt: 'Launch and Care',
      caption: 'RELEASE · SUPPORT'
    }
  ];

  // Sabhi images pehle se load taaki auto-slide aur scroll par bina flash ke smooth switch ho
  steps.forEach((s) => {
    const pre = new Image();
    pre.src = s.img;
  });

  const counterEl = document.getElementById('edStepCounter');
  const blockEl = document.getElementById('edActiveBlock');
  const giantNumEl = document.getElementById('edGiantNum');
  const headingEl = document.getElementById('edHeading');
  const descEl = document.getElementById('edDesc');
  const frameEl = document.getElementById('edVisualFrame');
  const imgEl = document.getElementById('edStepImg');
  const captionEl = document.getElementById('edCaption');

  const navBtns = Array.from(section.querySelectorAll('.ed-step-btn'));
  const baseStripItems = Array.from(stripTrack.querySelectorAll('.ed-strip-item'));

  baseStripItems.forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    stripTrack.appendChild(clone);
  });

  const allStripItems = Array.from(stripTrack.querySelectorAll('.ed-strip-item'));
  let activeStep = 0;
  let isStagePaused = false;
  let lastAutoSwitch = performance.now();
  const autoSlideIntervalMs = 3400;

  const renderStepContent = (safeIdx) => {
    const item = steps[safeIdx];
    if (counterEl) counterEl.textContent = `STEP ${item.num} / 08`;
    if (giantNumEl) giantNumEl.textContent = item.num;
    if (headingEl) headingEl.innerHTML = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (captionEl) captionEl.textContent = item.caption;

    if (imgEl && imgEl.src !== item.img) {
      imgEl.src = item.img;
      imgEl.alt = item.alt;
    }

    navBtns.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === safeIdx);
    });

    allStripItems.forEach((el) => {
      const s = Number(el.dataset.step);
      el.classList.toggle('is-active', s === safeIdx);
    });
  };

  const setActiveStep = (idx, resetTimer = false) => {
    const safeIdx = ((idx % steps.length) + steps.length) % steps.length;
    if (resetTimer) {
      lastAutoSwitch = performance.now();
    }
    if (safeIdx === activeStep) return;
    activeStep = safeIdx;

    if (blockEl) blockEl.classList.add('is-changing');
    if (frameEl) frameEl.classList.add('is-changing');

    setTimeout(() => {
      renderStepContent(safeIdx);
      if (blockEl) blockEl.classList.remove('is-changing');
      if (frameEl) frameEl.classList.remove('is-changing');
    }, 170);
  };

  renderStepContent(0);

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveStep(Number(btn.dataset.step), true);
    });
  });

  allStripItems.forEach((item) => {
    item.addEventListener('click', () => {
      setActiveStep(Number(item.dataset.step), true);
    });
  });

  // Hover par stage pause taaki user aaram se step dekh sake
  if (frameEl) {
    frameEl.addEventListener('mouseenter', () => {
      isStagePaused = true;
    });
    frameEl.addEventListener('mouseleave', () => {
      isStagePaused = false;
      lastAutoSwitch = performance.now();
    });
  }

  // Seamless side-motion strip without back-jump
  let isStripPaused = false;
  let lastFrameTime = performance.now();
  const speedPxPerSec = 38;

  const getSingleSetWidth = () => {
    const styles = window.getComputedStyle(stripTrack);
    const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
    let w = 0;
    for (let i = 0; i < baseStripItems.length; i++) {
      w += baseStripItems[i].getBoundingClientRect().width + gap;
    }
    return w;
  };

  stripViewport.addEventListener('mouseenter', () => {
    isStripPaused = true;
  });

  stripViewport.addEventListener('mouseleave', () => {
    isStripPaused = false;
    lastFrameTime = performance.now();
  });

  const tick = (now) => {
    const dt = (now - lastFrameTime) / 1000;
    lastFrameTime = now;

    // Auto-slide step & image smoothly
    if (!isStagePaused && now - lastAutoSwitch >= autoSlideIntervalMs) {
      lastAutoSwitch = now;
      setActiveStep(activeStep + 1, false);
    }

    // Continuous side motion on strip without back-jump
    if (!isStripPaused) {
      const singleW = getSingleSetWidth();
      if (singleW > 0) {
        stripViewport.scrollLeft += speedPxPerSec * Math.min(dt, 0.08);
        if (stripViewport.scrollLeft >= singleW) {
          stripViewport.scrollLeft -= singleW;
        }
      }
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
})();

