const STORAGE_UNLOCKED = 'hogwarts_pass_unlocked_v1';
const STORAGE_DATE = 'hogwarts_pass_date_v1';

const stageEnvelope = document.getElementById('stage-envelope');
const stageCompanion = document.getElementById('stage-companion');
const envelopeTrigger = document.getElementById('envelopeTrigger');
const envelope = document.getElementById('envelope');
const ticketCard = document.getElementById('ticketCard');
const replayBtn = document.getElementById('replayBtn');

const tripDateInput = document.getElementById('tripDateInput');
const saveDateBtn = document.getElementById('saveDateBtn');
const countdownBadge = document.getElementById('countdownBadge');
const owlSmsBtn = document.getElementById('owlSmsBtn');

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

// --- STAGE TRANSITION (ENVELOPE -> PASS) ---
async function openEnvelope(e) {
  if (envelope.classList.contains('opened')) return;
  envelope.classList.add('opened');

  if (navigator.vibrate) navigator.vibrate([25, 20, 45]);
  const rect = envelope.getBoundingClientRect();
  spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 'lumos', 48);

  // Request iOS gyroscope permission inside user gesture if available
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    try {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm === 'granted') enableGyro();
    } catch (_) {
      // Fallback to touch/pointer tilt gracefully
    }
  } else {
    enableGyro();
  }

  localStorage.setItem(STORAGE_UNLOCKED, '1');
  setTimeout(() => {
    stageEnvelope.classList.remove('active');
    stageCompanion.classList.add('active');
  }, 950);
}

envelopeTrigger.addEventListener('click', openEnvelope);
envelopeTrigger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openEnvelope(e);
});

replayBtn.addEventListener('click', () => {
  envelope.classList.remove('opened');
  stageCompanion.classList.remove('active');
  stageEnvelope.classList.add('active');
});

// --- 3D TILT & FLIP ON TICKET CARD ---
ticketCard.addEventListener('click', () => {
  ticketCard.classList.toggle('flipped');
});

ticketCard.addEventListener('pointermove', (e) => {
  if (ticketCard.classList.contains('flipped')) return;
  const r = ticketCard.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  const ry = (px - 0.5) * 16;
  const rx = (0.5 - py) * 16;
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
    if (e.gamma == null || e.beta == null || ticketCard.classList.contains('flipped')) return;
    const ry = Math.max(-12, Math.min(12, e.gamma * 0.4));
    const rx = Math.max(-12, Math.min(12, (e.beta - 45) * 0.3));
    document.documentElement.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    document.documentElement.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    document.documentElement.style.setProperty('--glare-x', `${50 + ry * 2.5}%`);
    document.documentElement.style.setProperty('--glare-y', `${50 - rx * 2.5}%`);
  });
}

// --- DATE PICKER, COUNTDOWN & OWL POST ---
function updateDateUI(dateStr) {
  if (!dateStr) {
    countdownBadge.textContent = 'Flexible • Summer 2027+';
    owlSmsBtn.href = 'sms:?&body=' + encodeURIComponent('Owl Post from Marissa & Peter! We are ready to pick our Wizarding World of Harry Potter date!');
    return;
  }
  const target = new Date(`${dateStr}T09:00:00`);
  const diffDays = Math.ceil((target - new Date()) / (1000 * 60 * 60 * 24));
  countdownBadge.textContent = diffDays > 0 ? `${diffDays} days away` : 'Trip Day!';
  const msg = `Owl Post from Marissa & Peter! We picked ${dateStr} for our Wizarding World of Harry Potter family day!`;
  owlSmsBtn.href = 'sms:?&body=' + encodeURIComponent(msg);
}

saveDateBtn.addEventListener('click', () => {
  const val = tripDateInput.value;
  if (!val) return;
  localStorage.setItem(STORAGE_DATE, val);
  updateDateUI(val);
  const r = saveDateBtn.getBoundingClientRect();
  spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 'serpensortia', 28);
});

// --- TABS & GUIDE FILTERS ---
document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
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
    spellStatus.textContent = `Cast ${btn.textContent.split('\n')[0]}!`;
  });
});

// --- INIT & SERVICE WORKER ---
const savedDate = localStorage.getItem(STORAGE_DATE);
if (savedDate) tripDateInput.value = savedDate;
updateDateUI(savedDate);

if (localStorage.getItem(STORAGE_UNLOCKED) === '1') {
  stageEnvelope.classList.remove('active');
  stageCompanion.classList.add('active');
  enableGyro();
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
