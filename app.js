const STORAGE_UNLOCKED = 'hogwarts_pass_unlocked_v1';
const STORAGE_SCRATCHED = 'hogwarts_pass_scratched_v1';

const stageEnvelope = document.getElementById('stage-envelope');
const stageLetter = document.getElementById('stage-letter');
const stageCompanion = document.getElementById('stage-companion');
const envelopeTrigger = document.getElementById('envelopeTrigger');
const envelope = document.getElementById('envelope');
const revealGiftBtn = document.getElementById('revealGiftBtn');
const backToLetterBtn = document.getElementById('backToLetterBtn');
const ticketCard = document.getElementById('ticketCard');
const replayBtn = document.getElementById('replayBtn');

const owlSmsBtn = document.getElementById('owlSmsBtn');
const owlEmailBtn = document.getElementById('owlEmailBtn');
const copyOwlBtn = document.getElementById('copyOwlBtn');

const LEE_PHONE = '+14077708771';
const LEE_EMAIL = 'lee.n.doan@gmail.com';
const OWL_MESSAGE =
  'Owl Post from Marissa & Peter! We are ready to pick our Wizarding World of Harry Potter family day!';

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

// --- CANVAS SPARK PARTICLES ---
const canvas = document.getElementById('sparkCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const SPELL_COLORS = {
  lumos: ['#fcf6ba', '#bf953f', '#ffffff'],
  serpensortia: ['#2a6b41', '#4ade80', '#fcf6ba'],
  expecto: ['#e2e8f0', '#93c5fd', '#ffffff'],
  incendio: ['#fb923c', '#facc15', '#ef4444']
};

function spawnSparks(x, y, spell = 'lumos', count = 34) {
  const palette = SPELL_COLORS[spell] || SPELL_COLORS.lumos;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 4.5;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.8,
      life: 1,
      size: 2 + Math.random() * 3.5,
      color: palette[i % palette.length]
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.life > 0.02);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04;
    p.life *= 0.95;
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateParticles);
}
animateParticles();

// --- MOVING WIZARDING PORTRAIT SLIDESHOW ---
const slides = document.querySelectorAll('.portrait-slide');
let slideIdx = 0;
if (slides.length > 1) {
  setInterval(() => {
    slides[slideIdx].classList.remove('active');
    slideIdx = (slideIdx + 1) % slides.length;
    slides[slideIdx].classList.add('active');
  }, 5500);
}

// --- STAGE TRANSITIONS ---
async function openEnvelope() {
  if (envelope.classList.contains('opened')) return;
  envelope.classList.add('opened');
  if (navigator.vibrate) navigator.vibrate([25, 20, 45]);
  playLumosChime(784, 1174.66);
  const rect = envelope.getBoundingClientRect();
  spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 'lumos', 48);

  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    try {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm === 'granted') enableGyro();
    } catch (_) {}
  } else {
    enableGyro();
  }

  localStorage.setItem(STORAGE_UNLOCKED, '1');
  setTimeout(() => {
    stageEnvelope.classList.remove('active');
    stageLetter.classList.add('active');
  }, 950);
}

envelopeTrigger.addEventListener('click', openEnvelope);
envelopeTrigger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openEnvelope();
});

revealGiftBtn.addEventListener('click', () => {
  playLumosChime(880, 1318.51);
  const r = revealGiftBtn.getBoundingClientRect();
  spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 'lumos', 38);
  stageLetter.classList.remove('active');
  stageCompanion.classList.add('active');
  initScratchFoil();
});

backToLetterBtn.addEventListener('click', () => {
  stageCompanion.classList.remove('active');
  stageLetter.classList.add('active');
});

replayBtn.addEventListener('click', () => {
  envelope.classList.remove('opened');
  stageLetter.classList.remove('active');
  stageCompanion.classList.remove('active');
  stageEnvelope.classList.add('active');
});

// --- 3D TILT & TAP SPARKS ---
ticketCard.addEventListener('click', (e) => {
  if (e.target.closest('#scratchBox') && !scratchBox.classList.contains('scratched')) return;
  spawnSparks(e.clientX, e.clientY, 'lumos', 18);
});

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

function enableGyro() {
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

// --- GOLD-FOIL SCRATCH-OFF ---
const scratchBox = document.getElementById('scratchBox');
const scratchCanvas = document.getElementById('scratchCanvas');
const scratchFallbackBtn = document.getElementById('scratchFallbackBtn');
const sCtx = scratchCanvas.getContext('2d');
let isScratching = false;
let scratchCount = 0;

function initScratchFoil() {
  if (localStorage.getItem(STORAGE_SCRATCHED) === '1') {
    scratchBox.classList.add('scratched');
    return;
  }
  const w = scratchBox.offsetWidth || 280;
  const h = scratchBox.offsetHeight || 96;
  scratchCanvas.width = w;
  scratchCanvas.height = h;
  const grad = sCtx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#bf953f');
  grad.addColorStop(0.5, '#fcf6ba');
  grad.addColorStop(1, '#aa771c');
  sCtx.globalCompositeOperation = 'source-over';
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, w, h);
  sCtx.fillStyle = '#24190c';
  sCtx.font = 'bold 12px Cinzel, serif';
  sCtx.textAlign = 'center';
  sCtx.fillText('SCRATCH GOLD FOIL TO REVEAL', w / 2, h / 2 - 6);
}

function revealScratch() {
  scratchBox.classList.add('scratched');
  localStorage.setItem(STORAGE_SCRATCHED, '1');
  playLumosChime(880, 1318.51);
  const r = scratchBox.getBoundingClientRect();
  spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 'lumos', 38);
}

function scratchAt(clientX, clientY) {
  const r = scratchCanvas.getBoundingClientRect();
  const x = (clientX - r.left) * (scratchCanvas.width / r.width);
  const y = (clientY - r.top) * (scratchCanvas.height / r.height);
  sCtx.globalCompositeOperation = 'destination-out';
  sCtx.beginPath();
  sCtx.arc(x, y, 22, 0, Math.PI * 2);
  sCtx.fill();
  scratchCount += 1;
  if (scratchCount > 24) revealScratch();
}

scratchCanvas.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  isScratching = true;
  scratchAt(e.clientX, e.clientY);
});
scratchCanvas.addEventListener('pointermove', (e) => {
  if (!isScratching) return;
  e.stopPropagation();
  scratchAt(e.clientX, e.clientY);
});
window.addEventListener('pointerup', () => { isScratching = false; });

scratchFallbackBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  revealScratch();
});

// --- OWL POST LINKS ---
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
owlSmsBtn.href = `sms:${LEE_PHONE}${isIOS ? '&body=' : '?body='}${encodeURIComponent(OWL_MESSAGE)}`;
owlEmailBtn.href = `mailto:${LEE_EMAIL}?subject=${encodeURIComponent('Owl Post: Wizarding World Family Day!')}&body=${encodeURIComponent(OWL_MESSAGE)}`;

copyOwlBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(OWL_MESSAGE);
    copyOwlBtn.textContent = 'Copied to Clipboard';
    setTimeout(() => { copyOwlBtn.textContent = 'Copy Owl Post Message'; }, 2400);
  } catch (_) {
    copyOwlBtn.textContent = OWL_MESSAGE;
  }
});

// --- BLENDED INSERT MODALS & FILTERS ---
document.querySelectorAll('.insert-link').forEach((link) => {
  link.addEventListener('click', () => {
    document.getElementById(link.dataset.modal).classList.add('open');
  });
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop || e.target.classList.contains('modal-close')) {
      backdrop.classList.remove('open');
    }
  });
});

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    const f = chip.dataset.filter;
    document.querySelectorAll('.guide-item').forEach((item) => {
      item.classList.toggle('hidden', f !== 'all' && item.dataset.cat !== f);
    });
  });
});

// --- SPELLBOOK BUTTONS ---
const spellStatus = document.getElementById('spellStatus');
document.querySelectorAll('.spell-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const r = btn.getBoundingClientRect();
    spawnSparks(r.left + r.width / 2, r.top + r.height / 2, btn.dataset.spell, 42);
    if (navigator.vibrate) navigator.vibrate(25);
    playLumosChime(880, 1318.51);
    spellStatus.textContent = `Cast ${btn.dataset.name}!`;
  });
});

// --- INIT & SERVICE WORKER ---
if (localStorage.getItem(STORAGE_UNLOCKED) === '1') {
  stageEnvelope.classList.remove('active');
  stageCompanion.classList.add('active');
  enableGyro();
}

window.addEventListener('load', initScratchFoil);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
