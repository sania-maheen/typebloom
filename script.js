const textDisplay = document.getElementById("text-display");
const input = document.getElementById("input");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const timeDisplay = document.getElementById("time");
const progressBar = document.getElementById("progress");
const levelSelect = document.getElementById("level");
const historyList = document.getElementById("history");

let timer;
let timeLeft = 60;
let startTime;
let currentText = "";

const wordBank = {
  easy: [
    "cat","dog","sun","book","tree","pen","hat","cup","milk","ball",
    "fish","star","rain","wind","moon","leaf","road","ship","rock","bird"
  ],

  medium: [
    "garden","system","future","planet","design","school","market",
    "energy","nature","silver","window","travel","object","motion",
    "button","people","screen","laptop","coffee","bridge"
  ],

  hard: [
    "JavaScript","Developer","Algorithm","Performance","Application",
    "Repository","Architecture","Synchronization","Configuration",
    "Optimization","Asynchronous","Implementation","Functionality",
    "Responsibility","Authentication","Virtualization","Encapsulation",
    "Inheritance","Abstraction","Microservices"
  ]
};

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function addHardFormatting(word) {
  const punctuation = [".", "!", "?", ";", ":"];
  const randomPunc = punctuation[Math.floor(Math.random() * punctuation.length)];
  const randomNum = Math.floor(Math.random() * 100);
  return word + randomNum + randomPunc;
}

function generateText(level) {
  const words = [...wordBank[level]];
  shuffleArray(words);

  let count = level === "hard" ? 15 : 20;
  let selected = words.slice(0, count);

  if (level === "hard") {
    selected = selected.map(w => addHardFormatting(w));
  }

  return selected.join(", ");
}

function startTest() {
  const level = levelSelect.value;

  if (level === "easy") timeLeft = 60;
  if (level === "medium") timeLeft = 45;
  if (level === "hard") timeLeft = 30;

  timeDisplay.textContent = timeLeft;

  currentText = generateText(level);
  renderText();

  input.value = "";
  input.disabled = false;
  input.focus();

  startTime = new Date();
  clearInterval(timer);

  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      input.disabled = true;
      calculateResults();
    }
  }, 1000);
}

function renderText() {
  textDisplay.innerHTML = "";
  currentText.split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    textDisplay.appendChild(span);
  });
}

input.addEventListener("input", () => {
  const typed = input.value;
  const spans = textDisplay.querySelectorAll("span");

  spans.forEach((span, index) => {
    const char = typed[index];

    if (char == null) {
      span.classList.remove("correct", "incorrect");
    } else if (char === span.innerText) {
      span.classList.add("correct");
      span.classList.remove("incorrect");
    } else {
      span.classList.add("incorrect");
      span.classList.remove("correct");
    }
  });

  const progress = (typed.length / currentText.length) * 100;
  progressBar.style.width = progress + "%";
});

function calculateResults() {
  const typed = input.value.trim();
  const timeTaken = (new Date() - startTime) / 1000;

  const wordsTyped = typed.split(/\s+/).length;
  const wpm = Math.round((wordsTyped / timeTaken) * 60);

  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === currentText[i]) correctChars++;
  }

  const accuracy = Math.round((correctChars / currentText.length) * 100);

  wpmDisplay.textContent = wpm || 0;
  accuracyDisplay.textContent = accuracy || 0;

  const li = document.createElement("li");
  li.textContent = `WPM: ${wpm} | Accuracy: ${accuracy}%`;
  historyList.appendChild(li);
}

function restart() {
  startTest();
}

levelSelect.addEventListener("change", restart);

startTest();