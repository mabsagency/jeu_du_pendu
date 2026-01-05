
const words = ["python", "javascript", "ordinateur", "pendu", "programmation", "algorithme", "interface", "navigateur", "serveur", "base de donnees"];
let secret = "";
let guessed = [];
let errors = 0;
const maxErrors = 6;

const wordEl = document.getElementById("word");
const usedEl = document.getElementById("used");
const triesEl = document.getElementById("tries");
const messageEl = document.getElementById("message");
const canvas = document.getElementById("hangman");
const ctx = canvas.getContext("2d");

// Initialize game
function initGame() {
  secret = words[Math.floor(Math.random() * words.length)];
  guessed = [];
  errors = 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  updateWord();
  usedEl.innerHTML = '<i class="fas fa-keyboard"></i> Lettres utilisées :';
  triesEl.textContent = maxErrors;
  messageEl.textContent = "";
  messageEl.className = "message";
  document.getElementById("letter").focus();
}

function drawHangman() {
  ctx.strokeStyle = "#374151";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Base
  if (errors >= 1) {
    ctx.beginPath();
    ctx.moveTo(20, 280);
    ctx.lineTo(230, 280);
    ctx.stroke();
  }

  // Pole
  if (errors >= 2) {
    ctx.beginPath();
    ctx.moveTo(60, 280);
    ctx.lineTo(60, 20);
    ctx.stroke();
  }

  // Top bar
  if (errors >= 3) {
    ctx.beginPath();
    ctx.moveTo(60, 20);
    ctx.lineTo(160, 20);
    ctx.stroke();
  }

  // Rope
  if (errors >= 4) {
    ctx.beginPath();
    ctx.moveTo(160, 20);
    ctx.lineTo(160, 60);
    ctx.stroke();
  }

  // Head
  if (errors >= 5) {
    ctx.beginPath();
    ctx.arc(160, 80, 20, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Body
  if (errors >= 6) {
    ctx.beginPath();
    ctx.moveTo(160, 100);
    ctx.lineTo(160, 160);
    ctx.stroke();
  }

  // Arms
  if (errors >= 7) {
    ctx.beginPath();
    ctx.moveTo(160, 120);
    ctx.lineTo(140, 140);
    ctx.stroke();
    ctx.moveTo(160, 120);
    ctx.lineTo(180, 140);
    ctx.stroke();
  }

  // Legs
  if (errors >= 8) {
    ctx.beginPath();
    ctx.moveTo(160, 160);
    ctx.lineTo(140, 190);
    ctx.stroke();
    ctx.moveTo(160, 160);
    ctx.lineTo(180, 190);
    ctx.stroke();
  }
}

function updateWord() {
  const display = secret.split("").map(letter =>
    guessed.includes(letter) ? letter.toUpperCase() : "_"
  ).join(" ");
  wordEl.textContent = display;
}

function guess() {
  const input = document.getElementById("letter");
  const letter = input.value.toLowerCase().trim();
  input.value = "";

  if (!letter || guessed.includes(letter) || !/^[a-z]$/.test(letter)) {
    if (!letter || !/^[a-z]$/.test(letter)) {
      showMessage("Veuillez saisir une lettre valide", "warning");
    }
    return;
  }

  guessed.push(letter);

  if (!secret.includes(letter)) {
    errors++;
    triesEl.textContent = maxErrors - errors;
    drawHangman();
  }

  updateUsedLetters();
  updateWord();
  checkGameStatus();

  if (errors < maxErrors && !secret.split("").every(l => guessed.includes(l))) {
    input.focus();
  }
}

function updateUsedLetters() {
  const usedLetters = guessed.map(l => l.toUpperCase()).join(", ");
  usedEl.innerHTML = `<i class="fas fa-keyboard"></i> Lettres utilisées : ${usedLetters}`;
}

function checkGameStatus() {
  if (errors === maxErrors) {
    showMessage(`❌ Perdu ! Le mot était : ${secret.toUpperCase()}`, "error");
    disableInput();
  } else if (secret.split("").every(letter => guessed.includes(letter))) {
    showMessage("🎉 Félicitations ! Vous avez gagné !", "success");
    disableInput();
  }
}

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
}

function disableInput() {
  document.getElementById("letter").disabled = true;
  document.querySelector(".guess-btn").disabled = true;
}

function resetGame() {
  initGame();
  document.getElementById("letter").disabled = false;
  document.querySelector(".guess-btn").disabled = false;
}

// Handle Enter key
document.getElementById("letter").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    guess();
  }
});

// Start the game
initGame();
