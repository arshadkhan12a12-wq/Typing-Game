const PROMPTS = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing quickly and accurately is a useful skill for programmers and writers alike.",
  "Practice makes progress, not perfection. Keep typing and you will improve.",
  "Small consistent efforts compound into large results over time.",
  "A strong foundation in fundamentals beats flashy tricks in the long run.",
  "Debugging is like solving a mystery — follow the clues, test, and iterate.",
  "Simplicity is the ultimate sophistication; write clear, concise code.",
  "Learning new technologies is easier when you build small projects regularly."
];

const promptEl = document.getElementById('prompt');
const inputEl = document.getElementById('input');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const timeEl = document.getElementById('time');
const durationSel = document.getElementById('duration');
const wpmEl = document.getElementById('wpm');
const accuracyEl = document.getElementById('accuracy');
const cpmEl = document.getElementById('cpm');
const typedEl = document.getElementById('typed');

let totalTime = parseInt(durationSel.value, 10);
let remaining = totalTime;
let timerId = null;
let currentPrompt = "";
let started = false;

function pickPrompt() {
  currentPrompt = PROMPTS[Math.floor(Math.random() * PROMPTS.length)];
  renderPrompt();
}

function renderPrompt() {
  promptEl.innerHTML = '';
  for (let ch of currentPrompt) {
    const span = document.createElement('span');
    span.textContent = ch;
    span.className = 'char';
    promptEl.appendChild(span);
  }
}

function reset() {
  clearInterval(timerId);
  totalTime = parseInt(durationSel.value, 10);
  remaining = totalTime;
  timeEl.textContent = remaining;
  started = false;
  inputEl.value = "";
  inputEl.disabled = true;
  pickPrompt();
  updateStats();
}

function start() {
  if (started) return;
  started = true;
  inputEl.disabled = false;
  inputEl.focus();
  remaining = totalTime;
  timeEl.textContent = remaining;
  timerId = setInterval(() => {
    remaining--;
    timeEl.textContent = remaining;
    if (remaining <= 0) end();
  }, 1000);
}

function end() {
  clearInterval(timerId);
  started = false;
  inputEl.disabled = true;
  calculateFinalStats();
}

function updateStats() {
  const typed = inputEl.value;
  const typedLen = typed.length;
  typedEl.textContent = typedLen;

  let correct = 0;
  const chars = promptEl.querySelectorAll('span');
  for (let i = 0; i < chars.length; i++) {
    const span = chars[i];
    const typedChar = typed[i] || '';
    span.classList.remove('correct', 'wrong');
    if (typedChar === '') continue;
    if (typedChar === span.textContent) {
      span.classList.add('correct');
      correct++;
    } else {
      span.classList.add('wrong');
    }
  }

  const accuracy = typedLen === 0 ? 100 : Math.max(0, Math.round((correct / typedLen) * 100));
  accuracyEl.textContent = accuracy + '%';

  const elapsedSec = (totalTime - remaining) || 1;
  const minutes = elapsedSec / 60;
  const cpm = minutes > 0 ? Math.round((typedLen / minutes)) : 0;
  const wpm = minutes > 0 ? Math.round((correct / 5) / minutes) : 0;

  cpmEl.textContent = cpm;
  wpmEl.textContent = wpm;
}

function calculateFinalStats() {
  updateStats();
  const finalWpm = wpmEl.textContent;
  const finalAcc = accuracyEl.textContent;
  const finalCpm = cpmEl.textContent;

  setTimeout(() => {
    alert(`Time's up!\nWPM: ${finalWpm}\nAccuracy: ${finalAcc}\nCPM: ${finalCpm}`);
  }, 100);
}

// Event listeners
startBtn.addEventListener('click', () => {
  reset();
  start();
});

restartBtn.addEventListener('click', reset);

inputEl.addEventListener('input', () => {
  if (!started) start();
  updateStats();
});

durationSel.addEventListener('change', () => {
  if (!started) {
    totalTime = parseInt(durationSel.value, 10);
    remaining = totalTime;
    timeEl.textContent = remaining;
  }
});

// Initialize
reset();