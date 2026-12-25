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

// --- INIT & SERVICE WORKER ---
runOwlDelivery();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  });
}
