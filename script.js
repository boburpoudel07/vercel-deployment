// ── Age Counter ──────────────────────────────────────────────
const BIRTH_DATE = new Date('2004-04-01');

function updateAge() {
  const now = new Date();
  const ageInMilliseconds = now - BIRTH_DATE;
  const ageInYears = ageInMilliseconds / (1000 * 60 * 60 * 24 * 365.25);

  const counter = document.getElementById('age-counter');
  counter.textContent = ageInYears.toFixed(9);
}

updateAge();
setInterval(updateAge, 100);

// ── Cursor Line Grid ──────────────────────────────────────────
const grid = document.getElementById('line-grid');
const COLS = 12;
const ROWS = 12;
const lines = [];

for (let i = 0; i < COLS * ROWS; i++) {
  const line = document.createElement('div');
  line.classList.add('line');
  grid.appendChild(line);
  lines.push(line);
}

let mouseX = 0;
let mouseY = 0;
let rafPending = false;

function updateLines() {
  rafPending = false;
  lines.forEach(function (line) {
    const rect = line.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = mouseX - cx;
    const dy = mouseY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
    const angle = Math.acos(dx / dist) * (180 / Math.PI) * (mouseY > cy ? 1 : -1);
    line.style.transform = `rotate(${angle}deg)`;
  });
}

document.addEventListener('mousemove', function (event) {
  mouseX = event.clientX;
  mouseY = event.clientY;
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(updateLines);
  }
});
