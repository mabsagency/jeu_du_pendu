
const words = ["python", "javascript", "ordinateur", "pendu", "programmation"];
let secret = words[Math.floor(Math.random() * words.length)];
let guessed = [];
let errors = 0;
const maxErrors = 6;

const wordEl = document.getElementById("word");
const usedEl = document.getElementById("used");
const triesEl = document.getElementById("tries");
const messageEl = document.getElementById("message");
const canvas = document.getElementById("hangman");
const ctx = canvas.getContext("2d");

function drawHangman() {
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#fff";

  if (errors > 0) ctx.strokeRect(10, 210, 160, 4);
  if (errors > 1) { ctx.beginPath(); ctx.moveTo(40,210); ctx.lineTo(40,20); ctx.stroke(); }
  if (errors > 2) { ctx.beginPath(); ctx.moveTo(40,20); ctx.lineTo(120,20); ctx.stroke(); }
  if (errors > 3) { ctx.beginPath(); ctx.moveTo(120,20); ctx.lineTo(120,45); ctx.stroke(); }
  if (errors > 4) { ctx.beginPath(); ctx.arc(120,65,18,0,Math.PI*2); ctx.stroke(); }
  if (errors > 5) {
    ctx.beginPath();
    ctx.moveTo(120,83); ctx.lineTo(120,135);
    ctx.moveTo(120,95); ctx.lineTo(100,115);
    ctx.moveTo(120,95); ctx.lineTo(140,115);
    ctx.moveTo(120,135); ctx.lineTo(100,165);
    ctx.moveTo(120,135); ctx.lineTo(140,165);
    ctx.stroke();
  }
}

function updateWord() {
  wordEl.textContent = secret
    .split("")
    .map(l => guessed.includes(l) ? l : "_")
    .join(" ");
}

function guess() {
  const input = document.getElementById("letter");
  const letter = input.value.toLowerCase();
  input.value = "";

  if (!letter || guessed.includes(letter) || messageEl.textContent) return;

  guessed.push(letter);

  if (!secret.includes(letter)) {
    errors++;
    triesEl.textContent = maxErrors - errors;
    drawHangman();
  }

  usedEl.textContent = "Lettres utilisées : " + guessed.join(", ");
  updateWord();

  if (errors === maxErrors) {
    messageEl.textContent = "❌ Perdu ! Mot : " + secret;
  } else if (secret.split("").every(l => guessed.includes(l))) {
    messageEl.textContent = "🎉 Gagné !";
  }
}

function newGame() {
  secret = words[Math.floor(Math.random() * words.length)];
  guessed = [];
  errors = 0;
  messageEl.textContent = "";
  triesEl.textContent = maxErrors;
  usedEl.textContent = "Lettres utilisées :";
  ctx.clearRect(0, 0, 180, 220);
  updateWord();
}

updateWord();
