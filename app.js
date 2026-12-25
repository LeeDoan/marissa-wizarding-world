const STORAGE_UNLOCKED = 'hogwarts_pass_unlocked_v1';

const stageEnvelope = document.getElementById('stage-envelope');
const stageKeepsake = document.getElementById('stage-keepsake');
const envelopeTrigger = document.getElementById('envelopeTrigger');
const envelope = document.getElementById('envelope');
const ticketCard = document.getElementById('ticketCard');
const replayBtn = document.getElementById('replayBtn');

const owlSmsBtn = document.getElementById('owlSmsBtn');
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

const LEE_PHONE = '+14077708771';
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

// --- OWL POST LINK ---
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
owlSmsBtn.href = `sms:${LEE_PHONE}${isIOS ? '&body=' : '?body='}${encodeURIComponent(OWL_MESSAGE)}`;

// --- FLYING GOLDEN SNITCH ---
let snitchCatches = 0;
let snitchTimer = null;
goldenSnitch.addEventListener('click', (e) => {
  e.stopPropagation();
  snitchCatches += 1;
  playLumosChime(1046.5, 1567.98);
  const r = goldenSnitch.getBoundingClientRect();
  spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 48);
  if (navigator.vibrate) navigator.vibrate([20, 20, 35]);

  goldenSnitch.classList.add('caught');
  setTimeout(() => goldenSnitch.classList.remove('caught'), 280);

  snitchToast.textContent =
    snitchCatches === 1
      ? 'Caught the Snitch! +150 Points'
      : `Caught ${snitchCatches}x! +${snitchCatches * 150} Points`;
  snitchToast.classList.add('show');
  clearTimeout(snitchTimer);
  snitchTimer = setTimeout(() => snitchToast.classList.remove('show'), 2200);
});

// --- MODAL BACKDROP CLOSE ---
[modalSorting, modalTrivia].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-close')) {
      modal.classList.remove('open');
    }
  });
});

// --- GAME 1: THE SORTING HAT (3-TAP HOUSE QUIZ) ---
const SORTING_QUESTIONS = [
  {
    q: 'First stop in Hogsmeade—what are you ordering?',
    opts: [
      { label: 'Frozen Butterbeer', house: 'Gryffindor' },
      { label: 'Hot Butterbeer in the shade', house: 'Slytherin' },
      { label: 'Butterbeer Soft-Serve', house: 'Hufflepuff' },
      { label: 'Pumpkin Juice & Chocolate Frog', house: 'Ravenclaw' }
    ]
  },
  {
    q: 'Which ride are you sprinting to first?',
    opts: [
      { label: 'Hagrid’s Motorbike Adventure', house: 'Gryffindor' },
      { label: 'Escape from Gringotts', house: 'Slytherin' },
      { label: 'The Hogwarts Express', house: 'Hufflepuff' },
      { label: 'Forbidden Journey inside the Castle', house: 'Ravenclaw' }
    ]
  },
  {
    q: 'Pick your magical companion for the day:',
    opts: [
      { label: 'Fawkes the Phoenix', house: 'Gryffindor' },
      { label: 'A proud Slytherin Serpent', house: 'Slytherin' },
      { label: 'A mischievous Niffler', house: 'Hufflepuff' },
      { label: 'Hedwig the Snowy Owl', house: 'Ravenclaw' }
    ]
  }
];

const HOUSE_BLURBS = {
  Slytherin: 'Ambition, loyalty, and style—straight to the front of the Gringotts line and Knockturn Alley!',
  Gryffindor: 'Pure coaster courage—you are leading the crew straight onto Hagrid’s Motorbike!',
  Hufflepuff: 'Warmth, loyalty, and snack mastery—you know where every Butterbeer cart is hiding.',
  Ravenclaw: 'Clever and curious—you will spot every hidden spell window in Diagon Alley.'
};

let sortStep = 0;
let sortScores = {};

function renderSorting() {
  if (sortStep < SORTING_QUESTIONS.length) {
    const item = SORTING_QUESTIONS[sortStep];
    sortingSub.textContent = `Question ${sortStep + 1} of ${SORTING_QUESTIONS.length}`;
    sortingBody.innerHTML = `<p class="quiz-question">${item.q}</p><div class="quiz-options"></div>`;
    const list = sortingBody.querySelector('.quiz-options');
    item.opts.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        sortScores[opt.house] = (sortScores[opt.house] || 0) + 1;
        sortStep += 1;
        playLumosChime(784, 1046.5);
        renderSorting();
      });
      list.appendChild(btn);
    });
  } else {
    const winner = Object.entries(sortScores).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Slytherin';
    sortingSub.textContent = 'The Hat has spoken!';
    sortingBody.innerHTML = `
      <div class="house-result">
        <p class="house-name">${winner}!</p>
        <p class="house-desc">${HOUSE_BLURBS[winner]}</p>
        <button id="sortAgainBtn" class="emerald-btn" type="button">Sort Someone Else</button>
      </div>
    `;
    const r = modalSorting.getBoundingClientRect();
    spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 42);
    document.getElementById('sortAgainBtn').addEventListener('click', startSorting);
  }
}

function startSorting() {
  sortStep = 0;
  sortScores = {};
  renderSorting();
}

openSortingBtn.addEventListener('click', () => {
  startSorting();
  modalSorting.classList.add('open');
});

// --- GAME 2: HOGWARTS EXPRESS TRIVIA (5-QUESTION SPRINT) ---
const TRIVIA_QUESTIONS = [
  {
    q: 'Which London train platform takes witches and wizards to Hogwarts?',
    opts: ['Platform 9¾', 'Platform 7½', 'Platform 10'],
    answer: 0
  },
  {
    q: 'What dragon breathes real fire atop Gringotts Bank in Diagon Alley?',
    opts: ['Hungarian Horntail', 'Ukrainian Ironbelly', 'Welsh Green'],
    answer: 1
  },
  {
    q: 'Which drink is served cold, frozen, or hot in Hogsmeade?',
    opts: ['Polyjuice Punch', 'Butterbeer', 'Felix Fizz'],
    answer: 1
  },
  {
    q: 'What is the name of Harry Potter’s loyal snowy owl?',
    opts: ['Errol', 'Pigwidgeon', 'Hedwig'],
    answer: 2
  },
  {
    q: 'Which Hogwarts House is known for ambition, loyalty, and emerald green?',
    opts: ['Slytherin', 'Ravenclaw', 'Hufflepuff'],
    answer: 0
  }
];

let triviaStep = 0;
let triviaScore = 0;

function renderTrivia() {
  if (triviaStep < TRIVIA_QUESTIONS.length) {
    const item = TRIVIA_QUESTIONS[triviaStep];
    triviaSub.textContent = `Question ${triviaStep + 1} of ${TRIVIA_QUESTIONS.length} • Score: ${triviaScore}`;
    triviaBody.innerHTML = `<p class="quiz-question">${item.q}</p><div class="quiz-options"></div>`;
    const list = triviaBody.querySelector('.quiz-options');
    item.opts.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        const allBtns = list.querySelectorAll('.quiz-opt-btn');
        allBtns.forEach((b) => (b.disabled = true));
        if (idx === item.answer) {
          btn.classList.add('correct');
          triviaScore += 1;
          playLumosChime(880, 1318.51);
          const r = btn.getBoundingClientRect();
          spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 24);
        } else {
          btn.classList.add('wrong');
          allBtns[item.answer].classList.add('correct');
        }
        setTimeout(() => {
          triviaStep += 1;
          renderTrivia();
        }, 700);
      });
      list.appendChild(btn);
    });
  } else {
    triviaSub.textContent = 'All aboard the Hogwarts Express!';
    const msg =
      triviaScore === 5
        ? 'Perfect 5 out of 5—Professor McGonagall is impressed!'
        : `You scored ${triviaScore} out of 5—ready for Diagon Alley!`;
    triviaBody.innerHTML = `
      <div class="house-result">
        <p class="house-name">${triviaScore} / 5</p>
        <p class="house-desc">${msg}</p>
        <button id="triviaAgainBtn" class="emerald-btn" type="button">Play Again</button>
      </div>
    `;
    const r = modalTrivia.getBoundingClientRect();
    spawnSparks(r.left + r.width / 2, r.top + r.height / 2, 42);
    document.getElementById('triviaAgainBtn').addEventListener('click', startTrivia);
  }
}

function startTrivia() {
  triviaStep = 0;
  triviaScore = 0;
  renderTrivia();
}

openTriviaBtn.addEventListener('click', () => {
  startTrivia();
  modalTrivia.classList.add('open');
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
