const STORAGE_UNLOCKED = 'hogwarts_pass_unlocked_v1';

const stageEnvelope = document.getElementById('stage-envelope');
const stageKeepsake = document.getElementById('stage-keepsake');
const envelopeTrigger = document.getElementById('envelopeTrigger');
const envelope = document.getElementById('envelope');
const ticketCard = document.getElementById('ticketCard');
const replayBtn = document.getElementById('replayBtn');

const owlSmsBtn = document.getElementById('owlSmsBtn');
const owlEmailBtn = document.getElementById('owlEmailBtn');
const openGuideBtn = document.getElementById('openGuideBtn');
const modalGuide = document.getElementById('modalGuide');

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

const GOLD_PALETTE = ['#fcf6ba', '#bf953f', '#ffffff'];

function spawnSparks(x, y, count = 34) {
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
      color: GOLD_PALETTE[i % GOLD_PALETTE.length]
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
  spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 48);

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
    stageKeepsake.classList.add('active');
  }, 950);
}

envelopeTrigger.addEventListener('click', openEnvelope);
envelopeTrigger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openEnvelope();
});

replayBtn.addEventListener('click', () => {
  envelope.classList.remove('opened');
  stageKeepsake.classList.remove('active');
  stageEnvelope.classList.add('active');
});

// --- 3D TILT & TAP SPARKS ---
ticketCard.addEventListener('click', (e) => {
  spawnSparks(e.clientX, e.clientY, 18);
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

// --- OWL POST LINKS ---
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
owlSmsBtn.href = `sms:${LEE_PHONE}${isIOS ? '&body=' : '?body='}${encodeURIComponent(OWL_MESSAGE)}`;
owlEmailBtn.href = `mailto:${LEE_EMAIL}?subject=${encodeURIComponent('Owl Post: Wizarding World Family Day!')}&body=${encodeURIComponent(OWL_MESSAGE)}`;

// --- CREW PARK GUIDE MODAL & FILTERS ---
openGuideBtn.addEventListener('click', () => {
  modalGuide.classList.add('open');
});

modalGuide.addEventListener('click', (e) => {
  if (e.target === modalGuide || e.target.classList.contains('modal-close')) {
    modalGuide.classList.remove('open');
  }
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

// --- INIT & SERVICE WORKER ---
if (localStorage.getItem(STORAGE_UNLOCKED) === '1') {
  stageEnvelope.classList.remove('active');
  stageKeepsake.classList.add('active');
  enableGyro();
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
