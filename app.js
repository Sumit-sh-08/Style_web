// reveal on scroll
document.addEventListener('DOMContentLoaded', () => {
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { threshold: .12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
});

// progress bar
addEventListener('scroll', () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
  const bar = document.getElementById('progressBar');
  if (bar) bar.style.width = p + '%';
}, { passive: true });

// fabric thread visibility on scroll
const fabricThread = document.getElementById('fabricThread');
if (fabricThread) {
  addEventListener('scroll', () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? h.scrollTop / max : 0;
    if (p > 0.05 && p < 0.95) {
      fabricThread.classList.add('visible');
    } else {
      fabricThread.classList.remove('visible');
    }
  }, { passive: true });
}

// hero parallax ripple
const heroFrame = document.querySelector('.hero-frame');
if (heroFrame) {
  heroFrame.addEventListener('mousemove', (e) => {
    const rect = heroFrame.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    heroFrame.style.setProperty('--mx', mx + '%');
    heroFrame.style.setProperty('--my', my + '%');
  });
  heroFrame.addEventListener('mouseleave', () => {
    heroFrame.style.setProperty('--mx', '50%');
    heroFrame.style.setProperty('--my', '50%');
  });
}

// mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.onclick = () => {
    const open = navLinks.style.display === 'flex';
    if (open) {
      navLinks.style.display = '';
      navLinks.removeAttribute('style');
    } else {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '64px';
      navLinks.style.right = '16px';
      navLinks.style.background = '#fff';
      navLinks.style.padding = '16px 20px';
      navLinks.style.borderRadius = '14px';
      navLinks.style.border = '1px solid #eadfd3';
      navLinks.style.boxShadow = '0 12px 40px rgba(0,0,0,.12)';
      navLinks.style.zIndex = '60';
    }
  };
  navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    if (window.innerWidth <= 900) navLinks.removeAttribute('style');
  }));
  addEventListener('resize', () => {
    if (window.innerWidth > 900) navLinks.removeAttribute('style');
  });
}

// collection filter — showcase only, no pricing
document.querySelectorAll('#filters button').forEach((b) => b.onclick = () => {
  document.querySelectorAll('#filters button').forEach((x) => x.classList.remove('active'));
  b.classList.add('active');
  const f = b.dataset.f;
  document.querySelectorAll('#lookGrid .look').forEach((card) => {
    card.style.display = (f === 'all' || card.dataset.f === f) ? '' : 'none';
  });
});

// enquiry form -> WhatsApp (no pricing, just design name)
const form = document.getElementById('enquiryForm');
if (form) {
  form.onsubmit = (e) => {
    e.preventDefault();
    const n = document.getElementById('fName').value.trim();
    if (!n) { alert('Please enter your name'); return; }
    const l = document.getElementById('fLook').value;
    const m = document.getElementById('fMsg').value.trim();
    const msg = `Hi StyleWeb Clothing! I'm ${n}. I loved your design: ${l}.${m ? ` Note: ${m}` : ''} (seen on your portfolio)`;
    window.open(`https://wa.me/919988381335?text=${encodeURIComponent(msg)}`, '_blank');
  };
}

// ============================================
// STYLE FINDER (Pendulum Dial)
// ============================================
const styleDial = document.getElementById('styleDial');
const dialNeedle = document.getElementById('dialNeedle');
const finderResult = document.getElementById('finderResult');
const resultImage = document.getElementById('resultImage');
const resultKicker = document.getElementById('resultKicker');
const resultTitle = document.getElementById('resultTitle');
const resultLink = document.getElementById('resultLink');

const looks = {
  'wedding-bold': {
    title: 'Rani Pink Lehenga',
    image: 'images/look1.jpg',
    alt: 'Rani pink embellished lehenga',
    angle: -18,
    message: "Hi StyleWeb Clothing! I'm interested in the Rani Pink Lehenga."
  },
  'wedding-soft': {
    title: 'Ivory Sharara & Sindoor Dupatta',
    image: 'images/look2.jpg',
    alt: 'Ivory sharara with red embroidered dupatta',
    angle: -36,
    message: "Hi StyleWeb Clothing! I'm interested in the Ivory Sharara & Sindoor Dupatta."
  },
  'wedding-modern': {
    title: 'Ivory Sharara & Sindoor Dupatta',
    image: 'images/look2.jpg',
    alt: 'Ivory sharara with red embroidered dupatta',
    angle: -30,
    message: "Hi StyleWeb Clothing! I'm interested in the Ivory Sharara & Sindoor Dupatta."
  },
  'celebration-bold': {
    title: 'Sunshine Co-ord Gown',
    image: 'images/look6.jpg',
    alt: 'Sunshine yellow strapless gown with ruffle stole',
    angle: 18,
    message: "Hi StyleWeb Clothing! I'm interested in the Sunshine Co-ord Gown."
  },
  'celebration-soft': {
    title: 'Teal Noor Anarkali',
    image: 'images/look4.jpg',
    alt: 'Teal printed front-slit anarkali with palazzo',
    angle: 34,
    message: "Hi StyleWeb Clothing! I'm interested in the Teal Noor Anarkali."
  },
  'celebration-modern': {
    title: 'Sunshine Co-ord Gown',
    image: 'images/look6.jpg',
    alt: 'Sunshine yellow strapless gown with ruffle stole',
    angle: 24,
    message: "Hi StyleWeb Clothing! I'm interested in the Sunshine Co-ord Gown."
  },
  'day-bold': {
    title: 'Sunshine Co-ord Gown',
    image: 'images/look6.jpg',
    alt: 'Sunshine yellow strapless gown with ruffle stole',
    angle: 18,
    message: "Hi StyleWeb Clothing! I'm interested in the Sunshine Co-ord Gown."
  },
  'day-soft': {
    title: 'Gulbahar Kurta Set',
    image: 'images/look5.jpg',
    alt: 'Pink floral kurta set with magenta dupatta',
    angle: 38,
    message: "Hi StyleWeb Clothing! I'm interested in the Gulbahar Kurta Set."
  },
  'day-modern': {
    title: 'Mint Day Dress',
    image: 'images/look3.jpg',
    alt: 'Mint off-shoulder western short dress',
    angle: 0,
    message: "Hi StyleWeb Clothing! I'm interested in the Mint Day Dress."
  }
};

const selections = { occasion: 'wedding', energy: 'bold' };
const lookKeys = Object.keys(looks);
let dialLookIndex = lookKeys.indexOf(`${selections.occasion}-${selections.energy}`);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let recommendationTimer;
let isAnimating = false;
let isSpinning = false;
let spinTimeout;

const getWhatsAppUrl = (message) => `https://wa.me/919988381335?text=${encodeURIComponent(message)}`;

function renderRecommendation(key) {
  const look = looks[key];
  if (!look) return;

  finderResult.classList.add('is-changing');
  dialNeedle.style.setProperty('--needle', `${look.angle}deg`);

  window.setTimeout(() => {
    resultImage.src = look.image;
    resultImage.alt = look.alt;
    const occasionLabel = selections.occasion === 'day' ? 'Day out' : selections.occasion.charAt(0).toUpperCase() + selections.occasion.slice(1);
    const energyLabel = selections.energy.charAt(0).toUpperCase() + selections.energy.slice(1);
    resultKicker.textContent = `${occasionLabel} · ${energyLabel}`;
    resultTitle.textContent = look.title;
    resultLink.href = getWhatsAppUrl(look.message);
    finderResult.classList.remove('is-changing');
    styleDial.classList.remove('is-busy');
    styleDial.classList.add('is-idle');
    isAnimating = false;
  }, 300);
}

function chooseLook() {
  if (isAnimating) return;
  isAnimating = true;

  const key = `${selections.occasion}-${selections.energy}`;
  styleDial.classList.remove('is-idle');
  styleDial.classList.add('is-busy');
  clearTimeout(recommendationTimer);
  recommendationTimer = setTimeout(() => renderRecommendation(key), 300);
}

function selectDialLook() {
  if (isAnimating || isSpinning) return;

  isSpinning = true;
  isAnimating = true;
  styleDial.classList.remove('is-idle');
  styleDial.classList.add('is-spinning');

  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * lookKeys.length);
  } while (lookKeys.length > 1 && nextIndex === dialLookIndex);

  dialLookIndex = nextIndex;
  const key = lookKeys[dialLookIndex];
  const [occasion, energy] = key.split('-');
  selections.occasion = occasion;
  selections.energy = energy;

  document.querySelectorAll('.control-option').forEach((option) => {
    option.classList.toggle('active', option.dataset.value === selections[option.dataset.group]);
  });

  window.clearTimeout(spinTimeout);
  spinTimeout = setTimeout(() => {
    isSpinning = false;
    styleDial.classList.remove('is-spinning');
    chooseLook();
  }, 2800);
}

styleDial.addEventListener('click', (e) => {
  if (!isAnimating && !isSpinning) {
    selectDialLook();
  }
  handleUserInteraction();
});

styleDial.addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === ' ') && !isAnimating && !isSpinning) {
    event.preventDefault();
    selectDialLook();
    handleUserInteraction();
  }
});

document.querySelectorAll('.control-option').forEach((button) => {
  button.addEventListener('click', () => {
    if (isAnimating) return;

    const group = button.dataset.group;
    selections[group] = button.dataset.value;
    document.querySelectorAll(`.control-option[data-group="${group}"]`).forEach((option) => option.classList.remove('active'));
    button.classList.add('active');
    chooseLook();
    handleUserInteraction();
  });
});

resultLink.addEventListener('click', () => {
  styleDial.classList.remove('is-idle');
  window.setTimeout(() => styleDial.classList.add('is-idle'), 1800);
  handleUserInteraction();
});

// ============================================
// IDLE SHOWCASE (40s inactivity)
// ============================================
const IDLE_DELAY = 40 * 1000;
const HIGHLIGHT_DURATION = 4000;

let idleTimer;
let highlightTimer;
let isHighlighting = false;
let currentHighlightIndex = 0;

const lookGrid = document.getElementById('lookGrid');
const looksCollection = lookGrid ? Array.from(lookGrid.querySelectorAll('.look')) : [];

function clearHighlightClasses() {
  looksCollection.forEach((look) => {
    look.classList.remove('idle-highlight', 'idle-dimmed');
  });
}

function highlightLook(index) {
  if (!looksCollection.length || isHighlighting) return;
  
  isHighlighting = true;
  clearHighlightClasses();
  
  looksCollection.forEach((look, i) => {
    if (i === index) {
      look.classList.add('idle-highlight');
      look.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    } else {
      look.classList.add('idle-dimmed');
    }
  });
}

function showNextHighlight() {
  if (!looksCollection.length) return;
  
  currentHighlightIndex = (currentHighlightIndex + 1) % looksCollection.length;
  highlightLook(currentHighlightIndex);
}

function startIdleShowcase() {
  if (reducedMotion.matches || isHighlighting) return;
  
  currentHighlightIndex = 0;
  highlightLook(currentHighlightIndex);
  
  highlightTimer = setInterval(showNextHighlight, HIGHLIGHT_DURATION);
}

function stopIdleShowcase() {
  clearInterval(highlightTimer);
  clearHighlightClasses();
  isHighlighting = false;
}

function resetIdleTimer() {
  clearTimeout(idleTimer);
  if (isHighlighting) {
    stopIdleShowcase();
  }
  idleTimer = setTimeout(startIdleShowcase, IDLE_DELAY);
}

// User interaction resets idle timer
['pointermove', 'pointerdown', 'keydown', 'touchstart', 'scroll'].forEach((evt) => {
  addEventListener(evt, resetIdleTimer, { passive: true });
});

// Filter buttons interaction
document.querySelectorAll('#filters button').forEach((btn) => {
  btn.addEventListener('click', () => {
    resetIdleTimer();
  });
});

// Style finder interaction
if (styleDial) {
  styleDial.addEventListener('click', () => resetIdleTimer());
  styleDial.addEventListener('keydown', () => resetIdleTimer());
}

document.querySelectorAll('.control-option').forEach((btn) => {
  btn.addEventListener('click', () => resetIdleTimer());
});

// Initialize
resetIdleTimer();

// Show finder result on load
finderResult.classList.add('visible');
renderRecommendation(`${selections.occasion}-${selections.energy}`);