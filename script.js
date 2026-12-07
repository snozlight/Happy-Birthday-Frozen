// ===== WISHES DATA =====
const wishes = [
  { nick: "Rose (@rosetints)", wish: "happy birthday princess", img: "pfps/rose-pfp.png" },
  { nick: "eMelyna", wish: "Happy birthday to her highness, who keeps her head high or is high. May all your wishes come to reality or at least to your dreams. Remember to visit doc and eat food then make money and take your gf finally out on a nice date noob", img: "pfps/emelynusala.png" },
  { nick: "Joy", wish: "Many happy returns of the day! Hope your code remains bug-free and your pillow cold :3 ", img: "pfps/snoz_old.png" },
  { nick: "gosia (a.k.a. The Great Fake Butter)", wish: "happy birthday frozen, hopefully ur worries and problems will be solved soon and just take care and don’t give up cuz life is worth living and that’s all 🥹", img: "pfps/gosia.png" },
  { nick: "'triggy' Triggered", wish: "404", img: "pfps/triggy.png" },
  { nick: "Levi (baby boy grandpa)", wish: "Cakes n candles ❤️", img: "pfps/levi.png" },
  { nick: "Parmizana pirahnna (Joy, but cooler)", wish: "yeah me again, cause why not? Look at everyone, saying all these nice things, tryna be cute and elagent -.- \n I'll tell ya something worthwhile - wanna know how elfs get your home address? \n When you click on birthday website links that cute online kitties send ;)", img: "pfps/snoz-chill.png"},
  { nick: "olivecat", wish: "Happy birthday to you short parrot!!! Hope you have the best day and an amazing year ahead. and yes imma keep talking about ai to you dw. gotta keep annoying the parrot", img: "pfps/olivecat.webp"},
];

// ===== LAYER NAVIGATION =====
const gate = document.getElementById('gate');
const noPage = document.getElementById('noPage');
const main = document.getElementById('main');
const music = document.getElementById('bgMusic');

function show(layer) {
  [gate, noPage, main].forEach(l => l.classList.remove('active'));
  layer.classList.add('active');
}

document.getElementById('yesBtn').addEventListener('click', () => {
  show(main);
  music.play().catch(() => {});
  // Confetti and carousel now wait until the candles are blown out & cake is cut!
});

document.getElementById('noBtn').addEventListener('click', () => show(noPage));
document.getElementById('backBtn').addEventListener('click', () => {
  show(gate);
  goTo(0, 'auto');
});

// ===== INTERACTIVE CAKE & CANDLES =====
const candles = Array.from(document.querySelectorAll('.candle'));
const cakeContainer = document.getElementById('cakeContainer');
const cakeBody = document.getElementById('cakeBody');
const cakePrompt = document.getElementById('cakePrompt');
const cutCakeBtn = document.getElementById('cutCakeBtn');
const wishesWrapper = document.getElementById('wishesWrapper');

let candlesOutCount = 0;
let allCandlesOut = false;
let cakeCut = false;

function blowOutCandle(candleEl) {
  if (!candleEl || candleEl.classList.contains('out')) return;
  candleEl.classList.add('out');
  candlesOutCount++;

  const remaining = candles.length - candlesOutCount;
  if (remaining > 0) {
    cakePrompt.textContent = `Yippe! ${remaining} candle${remaining > 1 ? 's' : ''} left... 🌬️`;
  } else {
    allCandlesOut = true;
    cakePrompt.textContent = "Yay!! All candles blown out! Now cut the cake before triggy noms it!";
    cutCakeBtn.classList.remove('hidden');
  }
}

function cutTheCake() {
  if (!allCandlesOut || cakeCut) return;
  cakeCut = true;
  cakeBody.classList.add('cut');
  cutCakeBtn.classList.add('hidden');
  cakePrompt.textContent = "Yummy! (no, don't eat the screen XD)";

  // Trigger confetti & reveal wishes carousel
  startConfetti();
  wishesWrapper.classList.remove('hidden-wishes');
  wishesWrapper.classList.add('revealed');

  // Ensure carousel scroll position is properly aligned once visible
  setTimeout(() => {
    goTo(current, 'auto');
    startCarouselAutoAdvance();
  }, 50);
}

// Click individual candle to blow that specific one out
candles.forEach(candle => {
  candle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!allCandlesOut) {
      blowOutCandle(candle);
    } else if (!cakeCut) {
      cutTheCake();
    }
  });
});

// Clicking anywhere else on the cake blows out the next lit candle, or cuts the cake if all are out
cakeContainer.addEventListener('click', () => {
  if (!allCandlesOut) {
    const nextLit = candles.find(c => !c.classList.contains('out'));
    blowOutCandle(nextLit);
  } else if (!cakeCut) {
    cutTheCake();
  }
});

cutCakeBtn.addEventListener('click', cutTheCake);

// ===== CAROUSEL =====
const track = document.getElementById('carouselTrack');
const dotsWrap = document.getElementById('dots');
let current = 0;

wishes.forEach((w, i) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <img src="${w.img || 'pfps/first-layer_bckg.webp'}" alt="${w.nick}" onerror="this.onerror=null; this.src='pfps/first-layer_bckg.webp';">
    <p class="wish">${w.wish}</p>
    <p class="nick">— ${w.nick}</p>
  `;
  track.appendChild(card);

  const dot = document.createElement('span');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goTo(i));
  dotsWrap.appendChild(dot);
});

function goTo(i, behavior = 'smooth') {
  current = (i + wishes.length) % wishes.length;
  track.scrollTo({
    left: current * track.clientWidth,
    behavior,
  });
  document.querySelectorAll('.dot').forEach((d, idx) =>
    d.classList.toggle('active', idx === current));
}

window.addEventListener('resize', () => {
  if (main.classList.contains('active') && cakeCut) {
    goTo(current, 'auto');
  }
});

document.getElementById('prevBtn').addEventListener('click', () => goTo(current - 1));
document.getElementById('nextBtn').addEventListener('click', () => goTo(current + 1));

// ===== CAROUSEL AUTO-ADVANCE =====
let autoAdvanceId = null;

function startCarouselAutoAdvance() {
  if (autoAdvanceId) return; // don't double-start
  autoAdvanceId = setInterval(() => goTo(current + 1), 6000);
}

// optional: pause on hover
const carouselEl = document.querySelector('.carousel');
carouselEl?.addEventListener('mouseenter', () => {
  clearInterval(autoAdvanceId);
  autoAdvanceId = null;
});
carouselEl?.addEventListener('mouseleave', () => {
  if (cakeCut) startCarouselAutoAdvance();
});

// ===== HOOT SHELL =====
const hootInput = document.getElementById('hootInput');
const hootOutput = document.getElementById('hootOutput');

const hootResponses = [
  "meow",
  "cmd not found: hoot says no",
  "procrastination detected, aborting task",
  "error 418: i'm a little parrot, short and stout",
  "warning: snack reserves critically low on neptune",
  "error 1984: stowp the cmds- Hoot does what it wants!",
  "segmentation fault (core dumped into cake)",
  "hoot hoot. no further thoughts available today.",
  "task failed successfully. go eat something :3",
];

function appendHootLine(text, type = 'reply') {
  const line = document.createElement('div');
  line.className = `hoot-line ${type}`;
  line.textContent = text;
  hootOutput.appendChild(line);
  hootOutput.scrollTop = hootOutput.scrollHeight;
}

function pickRandomLines(pool, count) {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

hootInput?.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;

  const raw = hootInput.value;
  const trimmed = raw.trim();
  hootInput.value = '';

  if (!trimmed) {
    appendHootLine("hoot@neptune:~$ ", 'echo');
    appendHootLine("cmd not found: hoot says no", 'reply');
    return;
  }

  appendHootLine(`hoot@neptune:~$ ${raw}`, 'echo');

  if (trimmed.toLowerCase() === 'clear') {
    hootOutput.innerHTML = '';
    return;
  }

  const lineCount = Math.floor(Math.random() * 2) + 1; // prints 1 or 2 lines per Enter
  const chosen = pickRandomLines(hootResponses, lineCount);
  chosen.forEach(msg => appendHootLine(msg, 'reply'));
});

// ===== CONFETTI =====
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let particles = [];
let confettiStarted = false;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function spawnConfetti() {
  for (let i = 0; i < 6; i++) {
    const fromLeft = Math.random() < 0.5;
    particles.push({
      x: fromLeft ? 0 : canvas.width,
      y: Math.random() * canvas.height * 0.3,
      vx: fromLeft ? Math.random() * 3 + 1 : -(Math.random() * 3 + 1),
      vy: Math.random() * 2 + 1,
      size: Math.random() * 8 + 4,
      color: ['#ffd166','#ef476f','#06d6a0','#118ab2','#fff'].at(Math.floor(Math.random()*5)),
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
    });
  }
}

function startConfetti() {
  if (confettiStarted) return;
  confettiStarted = true;
  setInterval(spawnConfetti, 100);
  loop();
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.vy += 0.02;
    ctx.save();
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
    ctx.restore();
    if (p.y > canvas.height + 20) particles.splice(i, 1);
  });
  requestAnimationFrame(loop);
}