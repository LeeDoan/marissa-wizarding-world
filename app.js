const stageEnvelope = document.getElementById('stage-envelope');
const stageKeepsake = document.getElementById('stage-keepsake');
const deliveryOwl = document.getElementById('deliveryOwl');
const sealHint = document.getElementById('sealHint');
const envelopeTrigger = document.getElementById('envelopeTrigger');
const envelope = document.getElementById('envelope');
const envLetterSheet = document.getElementById('envLetterSheet');
const bigParchment = document.getElementById('bigParchment');
const ticketCard = document.getElementById('ticketCard');
const familyCrestBtn = document.getElementById('familyCrestBtn');
const replayBtn = document.getElementById('replayBtn');

const owlSmsBtn = document.getElementById('owlSmsBtn');
const snitchOrbit = document.getElementById('snitchOrbit');
const goldenSnitch = document.getElementById('goldenSnitch');
const snitchToast = document.getElementById('snitchToast');
const openSortingBtn = document.getElementById('openSortingBtn');
const openTriviaBtn = document.getElementById('openTriviaBtn');
const modalSorting = document.getElementById('modalSorting');
const modalTrivia = document.getElementById('modalTrivia');
const sortingBody = document.getElementById('sortingBody');
const sortingSub = document.getElementById('sortingSub');
const triviaBody = document.getElementById('triviaBody');
const triviaSub = document.getElementById('triviaSub');
const triviaLive = document.getElementById('triviaLive');

const LEE_PHONE = '+14077708771';
const OWL_MESSAGE =
  'Owl Post from Marissa & Peter! We are ready to pick our Wizarding World of Harry Potter family day!';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- WEB AUDIO API MAGICAL CHIME ---
let audioCtx = null;
function playLumosChime(freqA = 784, freqB = 1174.66) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    [freqA, freqB].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const start = audioCtx.currentTime + idx * 0.09;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.08, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + 0.58);
    });
  } catch (_) {}
}

// --- CANVAS SPARK PARTICLES (IDLE-PAUSED) ---
const canvas = document.getElementById('sparkCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animFrameId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const GOLD_PALETTE = ['#fcf6ba', '#bf953f', '#ffffff'];
const FIREWORK_PALETTES = [
  ['#fcf6ba', '#ffd166', '#ffffff', '#f59e0b'],
  ['#34d399', '#a7f3d0', '#fcf6ba', '#ffffff'],
  ['#f87171', '#fca5a5', '#fde68a', '#ffffff'],
  ['#60a5fa', '#bfdbfe', '#fcf6ba', '#ffffff'],
  ['#fbbf24', '#fef08a', '#f472b6', '#ffffff']
];

function spawnSparks(x, y, count = 34, palette = GOLD_PALETTE, speedScale = 1) {
  if (prefersReducedMotion) return;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (1.5 + Math.random() * 4.5) * speedScale;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.8 * speedScale,
      life: 1,
      decay: speedScale > 1.1 ? 0.972 : 0.95,
      gravity: speedScale > 1.1 ? 0.065 : 0.04,
      size: (2 + Math.random() * 3.5) * (speedScale > 1.1 ? 1.1 : 1),
      color: palette[i % palette.length]
    });
  }
  if (!animFrameId) {
    animFrameId = requestAnimationFrame(animateParticles);
  }
}

function launchSnitchFireworks(originX, originY) {
  if (prefersReducedMotion) return;
  // Immediate starburst where the Snitch explodes
  spawnSparks(originX, originY, 85, FIREWORK_PALETTES[0], 1.55);

  const w = window.innerWidth;
  const h = window.innerHeight;
  const bursts = [
    { delay: 200, x: w * 0.24, y: h * 0.28, pal: FIREWORK_PALETTES[1], n: 64 },
    { delay: 420, x: w * 0.76, y: h * 0.24, pal: FIREWORK_PALETTES[2], n: 64 },
    { delay: 680, x: w * 0.5, y: h * 0.2, pal: FIREWORK_PALETTES[4], n: 78 },
    { delay: 960, x: w * 0.3, y: h * 0.42, pal: FIREWORK_PALETTES[3], n: 60 },
    { delay: 1220, x: w * 0.72, y: h * 0.38, pal: FIREWORK_PALETTES[0], n: 68 },
    { delay: 1520, x: w * 0.5, y: h * 0.3, pal: FIREWORK_PALETTES[1], n: 90 }
  ];
  bursts.forEach((b) => {
    setTimeout(() => {
      spawnSparks(b.x, b.y, b.n, b.pal, 1.45);
      playLumosChime(880 + Math.random() * 440, 1318.5 + Math.random() * 520);
    }, b.delay);
  });
}

function playFireworksFanfare() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const start = audioCtx.currentTime + idx * 0.08;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.72);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + 0.75);
    });
  } catch (_) {}
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.life > 0.02);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity ?? 0.04;
    p.life *= p.decay ?? 0.95;
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (particles.length > 0) {
    animFrameId = requestAnimationFrame(animateParticles);
  } else {
    animFrameId = null;
  }
}

// --- SWIPEABLE + AUTO-SCROLLING WIZARDING PORTRAIT CAROUSEL ---
const portraitStage = document.getElementById('portraitStage');
const portraitCaption = document.getElementById('portraitCaption');
const slides = document.querySelectorAll('.portrait-slide');
const portraitDots = document.querySelectorAll('.portrait-dot');
let slideIdx = 0;
let slideAutoTimer = null;

function showSlide(nextIdx) {
  if (slides.length === 0) return;
  const target = (nextIdx + slides.length) % slides.length;
  slides[slideIdx].classList.remove('active');
  if (portraitDots[slideIdx]) {
    portraitDots[slideIdx].classList.remove('active');
    portraitDots[slideIdx].setAttribute('aria-selected', 'false');
  }
  slideIdx = target;
  slides[slideIdx].classList.add('active');
  if (portraitCaption && slides[slideIdx].dataset.caption) {
    portraitCaption.textContent = slides[slideIdx].dataset.caption;
  }
  if (portraitDots[slideIdx]) {
    portraitDots[slideIdx].classList.add('active');
    portraitDots[slideIdx].setAttribute('aria-selected', 'true');
  }
}

function resetSlideAutoTimer() {
  clearInterval(slideAutoTimer);
  if (slides.length > 1) {
    slideAutoTimer = setInterval(() => showSlide(slideIdx + 1), 5000);
  }
}

if (slides.length > 1) {
  resetSlideAutoTimer();

  portraitDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      resetSlideAutoTimer();
    });
  });

  if (portraitStage) {
    let swipeStartX = 0;
    let swipeStartY = 0;
    let swipeActive = false;
    let lastSwipeAt = 0;

    const triggerSwipe = (dx, dy) => {
      const now = Date.now();
      if (now - lastSwipeAt < 250) return;
      if (Math.abs(dx) >= 32 && Math.abs(dx) > Math.abs(dy)) {
        lastSwipeAt = now;
        showSlide(dx < 0 ? slideIdx + 1 : slideIdx - 1);
        resetSlideAutoTimer();
      }
    };

    portraitStage.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      swipeStartX = e.clientX;
      swipeStartY = e.clientY;
      swipeActive = true;
    });

    portraitStage.addEventListener('pointerup', (e) => {
      if (!swipeActive) return;
      swipeActive = false;
      triggerSwipe(e.clientX - swipeStartX, e.clientY - swipeStartY);
    });
    portraitStage.addEventListener('pointercancel', () => { swipeActive = false; });

    let touchStartX = 0;
    let touchStartY = 0;
    portraitStage.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    portraitStage.addEventListener('touchend', (e) => {
      if (e.changedTouches.length !== 1) return;
      swipeActive = false;
      triggerSwipe(
        e.changedTouches[0].clientX - touchStartX,
        e.changedTouches[0].clientY - touchStartY
      );
    }, { passive: true });

    portraitStage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showSlide(slideIdx + 1);
        resetSlideAutoTimer();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showSlide(slideIdx - 1);
        resetSlideAutoTimer();
      }
    });
  }
}

// --- OWL DELIVERY ENTRANCE SEQUENCE ---
let deliveryTimers = [];

function clearDeliveryTimers() {
  deliveryTimers.forEach((id) => clearTimeout(id));
  deliveryTimers = [];
}

function runOwlDelivery() {
  clearDeliveryTimers();
  deliveryOwl.classList.remove('flying', 'dropped');
  envelopeTrigger.classList.remove('awaiting-drop', 'dropping');
  sealHint.classList.remove('visible');

  if (prefersReducedMotion) {
    sealHint.classList.add('visible');
    return;
  }

  // Beat 0: Show scenic Hogwarts sky alone briefly before owl arrives
  envelopeTrigger.classList.add('awaiting-drop');

  // Beat 1: Delivery owl flies across from upper-left carrying the letter
  deliveryTimers.push(setTimeout(() => {
    void deliveryOwl.offsetWidth;
    deliveryOwl.classList.add('flying');
  }, 420));

  // Beat 2: At center sky, owl releases the letter & golden dust sparkles
  deliveryTimers.push(setTimeout(() => {
    deliveryOwl.classList.add('dropped');
    envelopeTrigger.classList.remove('awaiting-drop');
    envelopeTrigger.classList.add('dropping');
    spawnSparks(window.innerWidth / 2, window.innerHeight * 0.34, 26);
  }, 1500));

  // Beat 3: Soft words fade in after the letter settles
  deliveryTimers.push(setTimeout(() => {
    envelopeTrigger.classList.remove('dropping');
    sealHint.classList.add('visible');
  }, 2480));
}

// --- STAGE TRANSITIONS ---
let openTimers = [];

function clearOpenTimers() {
  openTimers.forEach((id) => clearTimeout(id));
  openTimers = [];
}

function resetParchmentInlineStyles() {
  bigParchment.style.transition = '';
  bigParchment.style.transform = '';
  bigParchment.style.transformOrigin = '';
  bigParchment.style.clipPath = '';
  bigParchment.style.opacity = '';
  bigParchment.style.willChange = '';
}

async function openEnvelope() {
  if (envelope.classList.contains('opened')) return;
  clearOpenTimers();
  envelope.classList.add('opened');
  stageEnvelope.classList.add('opening');
  if (navigator.vibrate) navigator.vibrate([25, 20, 45]);
  playLumosChime(784, 1174.66);
  const rect = envelope.getBoundingClientRect();
  spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 48);

  if (!prefersReducedMotion && typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    try {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm === 'granted') enableGyro();
    } catch (_) {}
  } else if (!prefersReducedMotion) {
    enableGyro();
  }

  if (prefersReducedMotion) {
    openTimers.push(setTimeout(() => {
      document.body.classList.add('keepsake-open');
      stageEnvelope.classList.remove('active', 'opening');
      stageKeepsake.classList.add('active');
      stageKeepsake.focus({ preventScroll: true });
    }, 100));
    return;
  }

  // Beat 2: Letter slides upward out of the open envelope pocket
  openTimers.push(setTimeout(() => {
    envelope.classList.add('letter-rising');
    const peekRect = envelope.getBoundingClientRect();
    spawnSparks(peekRect.left + peekRect.width / 2, peekRect.top - 24, 24);
  }, 260));

  // Beat 3: Seamless FLIP unfold from the emerged letter into the full parchment
  openTimers.push(setTimeout(() => {
    const peekRect = envLetterSheet.getBoundingClientRect();

    // Keep the envelope fixed in place as it drops away beneath the unfolding letter
    document.body.classList.add('keepsake-open');
    stageEnvelope.classList.add('exiting');
    stageKeepsake.classList.add('active', 'keepsake-entering');
    window.scrollTo(0, 0);

    const letterRect = bigParchment.getBoundingClientRect();
    const scale = Math.max(0.55, Math.min(1, peekRect.width / letterRect.width));
    const dx = (peekRect.left + peekRect.width / 2) - (letterRect.left + letterRect.width / 2);
    const dy = peekRect.top - letterRect.top;
    const visibleUnscaledH = peekRect.height / scale;
    const clipBottomPct = Math.max(0, Math.min(76, (1 - visibleUnscaledH / letterRect.height) * 100));

    // Place full parchment precisely over the emerged letter sheet
    bigParchment.style.willChange = 'transform, clip-path, opacity';
    bigParchment.style.transformOrigin = 'top center';
    bigParchment.style.transition = 'none';
    bigParchment.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    bigParchment.style.clipPath = `inset(0 0 ${clipBottomPct.toFixed(1)}% 0 round 10px)`;
    bigParchment.style.opacity = '0.96';

    // Force layout flush before starting the smooth unfold
    void bigParchment.offsetHeight;

    envelope.classList.add('letter-handed-off');
    stageKeepsake.classList.add('keepsake-settled');
    bigParchment.style.transition =
      'transform 0.76s cubic-bezier(0.22, 1, 0.36, 1), clip-path 0.76s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease';
    bigParchment.style.transform = 'translate3d(0, 0, 0) scale(1)';
    bigParchment.style.clipPath = 'inset(0 0 0% 0 round 0px)';
    bigParchment.style.opacity = '1';

    openTimers.push(setTimeout(() => {
      stageEnvelope.classList.remove('active', 'opening', 'exiting');
      stageKeepsake.classList.remove('keepsake-entering', 'keepsake-settled');
      resetParchmentInlineStyles();
      stageKeepsake.focus({ preventScroll: true });
    }, 820));
  }, 920));
}

envelopeTrigger.addEventListener('click', openEnvelope);
envelopeTrigger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openEnvelope();
  }
});

replayBtn.addEventListener('click', () => {
  clearOpenTimers();
  resetParchmentInlineStyles();
  document.body.classList.remove('keepsake-open');
  envelope.classList.remove('opened', 'letter-rising', 'letter-handed-off');
  stageEnvelope.classList.remove('opening', 'exiting');
  stageKeepsake.classList.remove('active', 'keepsake-entering', 'keepsake-settled');
  stageEnvelope.classList.add('active');
  window.scrollTo(0, 0);
  runOwlDelivery();
});

// --- 3D TILT & TAP SPARKS ---
ticketCard.addEventListener('click', (e) => {
  spawnSparks(e.clientX, e.clientY, 18);
});

if (familyCrestBtn) {
  familyCrestBtn.addEventListener('click', () => {
    const r = familyCrestBtn.getBoundingClientRect();
    playLumosChime(880, 1318.51);
    spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 32);
  });
}

ticketCard.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    const r = ticketCard.getBoundingClientRect();
    spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 24);
  }
});

if (!prefersReducedMotion) {
  ticketCard.addEventListener('pointermove', (e) => {
    const r = ticketCard.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 14;
    document.documentElement.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    document.documentElement.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    document.documentElement.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    document.documentElement.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
  });

  ticketCard.addEventListener('pointerleave', () => {
    document.documentElement.style.setProperty('--rx', '0deg');
    document.documentElement.style.setProperty('--ry', '0deg');
  });
}

function enableGyro() {
  if (prefersReducedMotion) return;
  window.addEventListener('deviceorientation', (e) => {
    if (e.gamma == null || e.beta == null) return;
    const ry = Math.max(-12, Math.min(12, e.gamma * 0.4));
    const rx = Math.max(-12, Math.min(12, (e.beta - 45) * 0.3));
    document.documentElement.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    document.documentElement.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    document.documentElement.style.setProperty('--glare-x', `${50 + ry * 2.5}%`);
    document.documentElement.style.setProperty('--glare-y', `${50 - rx * 2.5}%`);
  });
}

// --- OWL POST LINK (iOS + iPadOS SAFE) ---
const isIOS =
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
owlSmsBtn.href = `sms:${LEE_PHONE}${isIOS ? '&body=' : '?body='}${encodeURIComponent(OWL_MESSAGE)}`;

// --- FLYING GOLDEN SNITCH ---
let snitchCatches = 0;
let snitchRetired = false;
let snitchTimer = null;
let snitchPauseTimer = null;

goldenSnitch.addEventListener('click', (e) => {
  e.stopPropagation();
  if (snitchRetired) return;
  snitchCatches += 1;
  const r = goldenSnitch.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;

  if (snitchCatches >= 10) {
    snitchRetired = true;
    clearTimeout(snitchPauseTimer);
    snitchOrbit.classList.add('paused');
    goldenSnitch.classList.add('exploding');
    goldenSnitch.disabled = true;
    goldenSnitch.setAttribute('aria-hidden', 'true');
    playFireworksFanfare();
    if (navigator.vibrate) navigator.vibrate([30, 30, 45, 30, 90]);
    launchSnitchFireworks(cx, cy);

    setTimeout(() => {
      snitchOrbit.classList.add('retired');
    }, 380);

    snitchToast.textContent = 'You caught the Snitch 10x! +1,500 Points!';
    snitchToast.classList.add('show');
    clearTimeout(snitchTimer);
    snitchTimer = setTimeout(() => snitchToast.classList.remove('show'), 4800);
    return;
  }

  playLumosChime(1046.5, 1567.98);
  spawnSparks(cx, cy, 48);
  if (navigator.vibrate) navigator.vibrate([20, 20, 35]);

  snitchOrbit.classList.add('paused');
  goldenSnitch.classList.add('caught');
  clearTimeout(snitchPauseTimer);
  snitchPauseTimer = setTimeout(() => {
    goldenSnitch.classList.remove('caught');
    snitchOrbit.classList.remove('paused');
  }, 500);

  if (snitchCatches === 1) {
    snitchToast.textContent = 'You caught the Snitch! +150 Points';
  } else {
    snitchToast.textContent = `You caught the Snitch! +150 Points (${snitchCatches}/10)`;
  }
  snitchToast.classList.add('show');
  clearTimeout(snitchTimer);
  snitchTimer = setTimeout(() => snitchToast.classList.remove('show'), 2600);
});

// --- ACCESSIBLE MODAL MANAGEMENT (FOCUS TRAP + ESCAPE) ---
let activeModal = null;
let lastFocusedEl = null;

function openModal(modal) {
  lastFocusedEl = document.activeElement;
  activeModal = modal;
  modal.classList.add('open');
  const firstFocus = modal.querySelector('.quiz-opt-btn, .modal-close');
  if (firstFocus) firstFocus.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('open');
  activeModal = null;
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
    lastFocusedEl = null;
  }
}

[modalSorting, modalTrivia].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-close')) {
      closeModal(modal);
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (!activeModal) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal(activeModal);
    return;
  }
  if (e.key === 'Tab') {
    const focusables = [...activeModal.querySelectorAll('button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])')];
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// --- UTILITY: SHUFFLE ---
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// --- GAME 1: THE SORTING HAT (3-TAP HOUSE QUIZ + TIE-BREAKER) ---
const SORTING_QUESTIONS = [
  {
    q: 'First magical treat of the day—what are you ordering?',
    opts: [
      { label: 'Frozen Butterbeer', house: 'Gryffindor' },
      { label: 'Classic Cold Butterbeer', house: 'Slytherin' },
      { label: 'Butterbeer Ice Cream (Diagon Alley)', house: 'Hufflepuff' },
      { label: 'Pumpkin Juice & Chocolate Frog', house: 'Ravenclaw' }
    ]
  },
  {
    q: 'Which ride are you sprinting to first?',
    opts: [
      { label: 'Hagrid’s Motorbike Adventure', house: 'Gryffindor' },
      { label: 'Escape from Gringotts', house: 'Slytherin' },
      { label: 'Battle at the Ministry (Epic Universe)', house: 'Hufflepuff' },
      { label: 'Forbidden Journey inside the Castle', house: 'Ravenclaw' }
    ]
  },
  {
    q: 'Pick your magical companion for the day:',
    opts: [
      { label: 'Fawkes the Phoenix', house: 'Gryffindor' },
      { label: 'A proud Slytherin Serpent', house: 'Slytherin' },
      { label: 'A mischievous Niffler', house: 'Hufflepuff' },
      { label: 'Buckbeak the Hippogriff', house: 'Ravenclaw' }
    ]
  }
];

const TIEBREAKER_TRAITS = {
  Gryffindor: 'Daring courage & coaster bravery',
  Slytherin: 'Bold ambition & sharp style',
  Hufflepuff: 'Fierce loyalty & snack mastery',
  Ravenclaw: 'Clever wit & curiosity'
};

const HOUSE_META = {
  Slytherin: {
    blurb: 'Ambition, cunning, and style—straight to the front of Gringotts and Knockturn Alley!',
    crest: 'M18 4 L30 9 V18 C30 25 24 30 18 32 C12 30 6 25 6 18 V9 Z'
  },
  Gryffindor: {
    blurb: 'Pure coaster courage—you are leading the crew straight onto Hagrid’s Motorbike!',
    crest: 'M18 4 L30 9 V18 C30 25 24 30 18 32 C12 30 6 25 6 18 V9 Z'
  },
  Hufflepuff: {
    blurb: 'Warmth, loyalty, and snack mastery—you know where every Butterbeer cart is hiding.',
    crest: 'M18 4 L30 9 V18 C30 25 24 30 18 32 C12 30 6 25 6 18 V9 Z'
  },
  Ravenclaw: {
    blurb: 'Clever and curious—you will spot every hidden wand spot in Diagon Alley.',
    crest: 'M18 4 L30 9 V18 C30 25 24 30 18 32 C12 30 6 25 6 18 V9 Z'
  }
};

let sortStep = 0;
let sortScores = {};
let sortLocked = false;

function renderHouseResult(winner) {
  sortingSub.textContent = 'The Hat has spoken!';
  const meta = HOUSE_META[winner];
  sortingBody.innerHTML = `
    <div class="house-result" data-house="${winner}">
      <svg class="house-crest" viewBox="0 0 36 36" width="38" height="38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="${meta.crest}" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2" />
        <text x="18" y="22" text-anchor="middle" fill="currentColor" font-family="Cinzel, serif" font-size="12" font-weight="700">${winner[0]}</text>
      </svg>
      <p class="house-name">${winner}!</p>
      <p class="house-desc">${meta.blurb}</p>
      <button id="sortAgainBtn" class="emerald-btn" type="button">Sort Someone Else</button>
    </div>
  `;
  const r = modalSorting.getBoundingClientRect();
  spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 42);
  const againBtn = document.getElementById('sortAgainBtn');
  againBtn.addEventListener('click', startSorting);
  againBtn.focus();
}

function renderTieBreaker(tiedHouses) {
  sortingSub.textContent = 'A Hatstall! Pick one final trait:';
  sortingBody.innerHTML = `<p class="quiz-question">The Sorting Hat is torn—which spirit fits you best?</p><div class="quiz-options"></div>`;
  const list = sortingBody.querySelector('.quiz-options');
  tiedHouses.forEach((house) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-opt-btn';
    btn.textContent = TIEBREAKER_TRAITS[house];
    btn.addEventListener('click', () => {
      playLumosChime(880, 1318.51);
      renderHouseResult(house);
    });
    list.appendChild(btn);
  });
  list.querySelector('.quiz-opt-btn')?.focus();
}

function renderSorting() {
  if (sortStep < SORTING_QUESTIONS.length) {
    const item = SORTING_QUESTIONS[sortStep];
    sortingSub.textContent = `Question ${sortStep + 1} of ${SORTING_QUESTIONS.length}`;
    sortingBody.innerHTML = `<p class="quiz-question">${item.q}</p><div class="quiz-options"></div>`;
    const list = sortingBody.querySelector('.quiz-options');
    shuffle(item.opts).forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        if (sortLocked) return;
        sortLocked = true;
        sortScores[opt.house] = (sortScores[opt.house] || 0) + 1;
        sortStep += 1;
        playLumosChime(784, 1046.5);
        setTimeout(() => {
          sortLocked = false;
          renderSorting();
        }, 180);
      });
      list.appendChild(btn);
    });
    list.querySelector('.quiz-opt-btn')?.focus();
  } else {
    const maxScore = Math.max(...Object.values(sortScores));
    const tied = Object.keys(sortScores).filter((h) => sortScores[h] === maxScore);
    if (tied.length > 1) {
      renderTieBreaker(tied);
    } else {
      renderHouseResult(tied[0] || 'Slytherin');
    }
  }
}

function startSorting() {
  sortStep = 0;
  sortScores = {};
  sortLocked = false;
  renderSorting();
}

openSortingBtn.addEventListener('click', () => {
  startSorting();
  openModal(modalSorting);
});

// --- GAME 2: HOGWARTS EXPRESS TRIVIA (5-QUESTION SPRINT + PARK FACTS) ---
const TRIVIA_QUESTIONS = [
  {
    q: 'Which London train platform takes witches and wizards to Hogwarts?',
    opts: ['Platform 9¾', 'Platform 7½', 'Platform 10'],
    answer: 0,
    fact: 'At Universal Orlando, a Park-to-Park ticket lets you ride the Hogwarts Express between Diagon Alley and Hogsmeade!'
  },
  {
    q: 'What dragon breathes real fire atop Gringotts Bank in Diagon Alley?',
    opts: ['Hungarian Horntail', 'Ukrainian Ironbelly', 'Welsh Green'],
    answer: 1,
    fact: 'Every 10–15 minutes in Diagon Alley, that 60-foot dragon actually breathes real fire.'
  },
  {
    q: 'Which drink is served cold, frozen, or hot in Hogsmeade?',
    opts: ['Polyjuice Punch', 'Butterbeer', 'Felix Fizz'],
    answer: 1,
    fact: 'Pro tip: You can also grab Butterbeer soft-serve ice cream at Florean Fortescue’s in Diagon Alley!'
  },
  {
    q: 'What is the name of Harry Potter’s loyal snowy owl?',
    opts: ['Errol', 'Pigwidgeon', 'Hedwig'],
    answer: 2,
    fact: 'Look up inside Owlery in Hogsmeade—real animated owls perch in the rafters above you.'
  },
  {
    q: 'Which Hogwarts House is known for ambition, cunning, and emerald green?',
    opts: ['Slytherin', 'Ravenclaw', 'Hufflepuff'],
    answer: 0,
    fact: 'Proud Slytherins should explore Knockturn Alley—it is cool, air-conditioned, and full of dark-arts magic!'
  }
];

let triviaStep = 0;
let triviaScore = 0;

function renderTrivia() {
  if (triviaStep < TRIVIA_QUESTIONS.length) {
    const item = TRIVIA_QUESTIONS[triviaStep];
    triviaSub.textContent = `Question ${triviaStep + 1} of ${TRIVIA_QUESTIONS.length} • Score: ${triviaScore}`;
    triviaLive.textContent = '';
    triviaBody.innerHTML = `<p class="quiz-question">${item.q}</p><div class="quiz-options"></div><div id="triviaFeedback"></div>`;
    const list = triviaBody.querySelector('.quiz-options');
    const feedbackEl = document.getElementById('triviaFeedback');

    item.opts.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        const allBtns = list.querySelectorAll('.quiz-opt-btn');
        allBtns.forEach((b) => (b.disabled = true));
        const isCorrect = idx === item.answer;
        if (isCorrect) {
          btn.classList.add('correct');
          triviaScore += 1;
          playLumosChime(880, 1318.51);
          const r = btn.getBoundingClientRect();
          spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 24);
          triviaLive.textContent = `Correct! ${item.fact}`;
        } else {
          btn.classList.add('wrong');
          allBtns[item.answer].classList.add('correct');
          playLumosChime(330, 261.63);
          triviaLive.textContent = `Not quite—the answer is ${item.opts[item.answer]}. ${item.fact}`;
        }

        const nextLabel = triviaStep + 1 < TRIVIA_QUESTIONS.length ? 'Next Question →' : 'See Final Score →';
        feedbackEl.innerHTML = `
          <p class="trivia-fact">${item.fact}</p>
          <button id="triviaNextBtn" class="emerald-btn" type="button">${nextLabel}</button>
        `;
        const nextBtn = document.getElementById('triviaNextBtn');
        nextBtn.addEventListener('click', () => {
          triviaStep += 1;
          renderTrivia();
        });
        nextBtn.focus();
      });
      list.appendChild(btn);
    });
    list.querySelector('.quiz-opt-btn')?.focus();
  } else {
    triviaSub.textContent = 'All aboard the Hogwarts Express!';
    let rank = 'First-Year Explorer';
    let msg = `You scored ${triviaScore} out of 5—plenty of magic awaits in Diagon Alley!`;
    if (triviaScore === 5) {
      rank = 'O.W.L. Outstanding!';
      msg = 'Perfect 5 out of 5—Professor McGonagall is impressed!';
    } else if (triviaScore >= 3) {
      rank = 'Exceeds Expectations!';
      msg = `You scored ${triviaScore} out of 5—ready for Diagon Alley and Hogsmeade!`;
    }
    triviaBody.innerHTML = `
      <div class="house-result">
        <p class="house-name">${triviaScore} / 5 • ${rank}</p>
        <p class="house-desc">${msg}</p>
        <button id="triviaAgainBtn" class="emerald-btn" type="button">Play Again</button>
      </div>
    `;
    const r = modalTrivia.getBoundingClientRect();
    spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 42);
    const againBtn = document.getElementById('triviaAgainBtn');
    againBtn.addEventListener('click', startTrivia);
    againBtn.focus();
  }
}

function startTrivia() {
  triviaStep = 0;
  triviaScore = 0;
  renderTrivia();
}

openTriviaBtn.addEventListener('click', () => {
  startTrivia();
  openModal(modalTrivia);
});

// --- INIT & SERVICE WORKER ---
runOwlDelivery();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  });
}
