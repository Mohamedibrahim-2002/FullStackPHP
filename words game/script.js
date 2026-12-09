const wordsByLevel = {
  easy: [
    { word: "CAT", hint: "A small furry pet that says meow" },
    { word: "SUN", hint: "The bright star in the sky during the day" },
    { word: "DOG", hint: "A friendly pet that barks" },
    { word: "CUP", hint: "You drink tea or coffee from this" },
    { word: "BUS", hint: "A large vehicle that carries many passengers" },
  ],
  medium: [
    { word: "BOOK", hint: "You read stories and pages inside this" },
    { word: "FISH", hint: "An animal that lives and swims in water" },
    { word: "TREE", hint: "A tall plant with a wooden trunk and leaves" },
    { word: "RAIN", hint: "Water drops falling from clouds" },
    { word: "MILK", hint: "A white drink that comes from cows" },
  ],
  hard: [
    { word: "APPLE", hint: "A sweet red or green fruit" },
    { word: "CHAIR", hint: "A piece of furniture you sit on" },
    { word: "WATER", hint: "A clear liquid you drink every day" },
    { word: "TRAIN", hint: "A long vehicle that runs on railway tracks" },
    { word: "CLOUD", hint: "A white fluffy shape floating in the sky" },
  ],
};

const levelInfo = {
  easy: { label: "Easy Level - 3 Letter Word", next: "medium", nextName: "Medium" },
  medium: { label: "Medium Level - 4 Letter Word", next: "hard", nextName: "Hard" },
  hard: { label: "Hard Level - 5 Letter Word", next: null, nextName: null },
};

let currentLevel = null;
let currentIndex = 0;
let score = 0;
let levelScore = 0;
let timeLeft = 30;
let timerId = null;
let questionEnded = false;

const levelGroup = document.getElementById("levelGroup");
const easyBtn = document.getElementById("easyBtn");
const mediumBtn = document.getElementById("mediumBtn");
const hardBtn = document.getElementById("hardBtn");

const statusBar = document.getElementById("statusBar");
const questionCount = document.getElementById("questionCount");
const scoreDisplay = document.getElementById("scoreDisplay");
const timerDisplay = document.getElementById("timerDisplay");

const gameArea = document.getElementById("gameArea");
const resultArea = document.getElementById("resultArea");

const levelLabel = document.getElementById("levelLabel");
const scrambledWord = document.getElementById("scrambledWord");
const hintText = document.getElementById("hintText");
const guessForm = document.getElementById("guessForm");
const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");

const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const nextLevelBtn = document.getElementById("nextLevelBtn");
const playAgainBtn = document.getElementById("playAgainBtn");

function shuffleWord(word) {
  const letters = word.split("");
  let shuffled = word;

  while (shuffled === word) {
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = letters[i];
      letters[i] = letters[j];
      letters[j] = temp;
    }
    shuffled = letters.join("");
  }

  return shuffled;
}

function updateLevelButtons() {
  const buttons = { easy: easyBtn, medium: mediumBtn, hard: hardBtn };
  for (const level in buttons) {
    if (level === currentLevel) {
      buttons[level].className = "btn btn-primary btn-sm";
    } else {
      buttons[level].className = "btn btn-outline-primary btn-sm";
    }
  }
}

function startTimer() {
  clearInterval(timerId);
  timeLeft = 30;
  timerDisplay.textContent = timeLeft + "s";
  timerDisplay.classList.remove("timer-warning");

  timerId = setInterval(function () {
    timeLeft--;
    timerDisplay.textContent = timeLeft + "s";

    if (timeLeft <= 10) {
      timerDisplay.classList.add("timer-warning");
    }

    if (timeLeft <= 0) {
      clearInterval(timerId);
      const currentWord = wordsByLevel[currentLevel][currentIndex].word;
      endQuestion("Time's up! The word was " + currentWord + ".", "text-danger");
    }
  }, 1000);
}

function endQuestion(text, colorClass) {
  questionEnded = true;
  clearInterval(timerId);
  guessInput.disabled = true;
  submitBtn.disabled = true;
  message.textContent = text;
  message.className = "fw-semibold mt-3 mb-2 min-msg " + colorClass;
  nextBtn.classList.remove("d-none");
  nextBtn.focus();
}

function loadWord() {
  const list = wordsByLevel[currentLevel];
  const item = list[currentIndex];

  questionEnded = false;
  levelGroup.classList.add("mb-3");
  statusBar.classList.remove("d-none");
  gameArea.classList.remove("d-none");
  resultArea.classList.add("d-none");

  levelLabel.textContent = levelInfo[currentLevel].label;
  questionCount.textContent = currentIndex + 1 + " / " + list.length;
  scoreDisplay.textContent = score;

  scrambledWord.textContent = shuffleWord(item.word);
  hintText.textContent = item.hint;

  guessInput.value = "";
  guessInput.disabled = false;
  guessInput.placeholder = "Enter " + item.word.length + "-letter word";
  submitBtn.disabled = false;
  message.textContent = "";
  nextBtn.textContent = currentIndex === list.length - 1 ? "Finish Level" : "Next Word";
  nextBtn.classList.add("d-none");

  guessInput.focus();
  startTimer();
}

function showLevelComplete() {
  clearInterval(timerId);
  gameArea.classList.add("d-none");
  resultArea.classList.remove("d-none");

  const list = wordsByLevel[currentLevel];
  const info = levelInfo[currentLevel];

  if (info.next) {
    resultTitle.textContent = "Level Complete!";
    resultText.textContent =
      "You scored " + levelScore + " / " + list.length + " in this level. Total Score: " + score;
    nextLevelBtn.textContent = "Next Level: " + info.nextName;
    nextLevelBtn.classList.remove("d-none");
  } else {
    resultTitle.textContent = "Game Complete!";
    resultText.textContent =
      "You finished all levels! Hard Level: " +
      levelScore +
      " / " +
      list.length +
      " | Total Score: " +
      score;
    nextLevelBtn.classList.add("d-none");
  }
}

function selectLevel(level, resetAllScore) {
  currentLevel = level;
  currentIndex = 0;
  levelScore = 0;
  if (resetAllScore) {
    score = 0;
  }
  updateLevelButtons();
  loadWord();
}

guessForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (questionEnded) {
    return;
  }

  const guess = guessInput.value.trim().toUpperCase();
  const currentWord = wordsByLevel[currentLevel][currentIndex].word;

  if (guess === "") {
    message.textContent = "Please enter a word.";
    message.className = "fw-semibold mt-3 mb-2 min-msg text-warning";
    guessInput.focus();
    return;
  }

  if (guess === currentWord) {
    score++;
    levelScore++;
    scoreDisplay.textContent = score;
    endQuestion("Correct! The word is " + currentWord + ".", "text-success");
  } else {
    message.textContent = "Wrong guess! Try again.";
    message.className = "fw-semibold mt-3 mb-2 min-msg text-danger";
    guessInput.select();
  }
});

nextBtn.addEventListener("click", function () {
  currentIndex++;
  if (currentIndex < wordsByLevel[currentLevel].length) {
    loadWord();
  } else {
    showLevelComplete();
  }
});

restartBtn.addEventListener("click", function () {
  selectLevel(currentLevel, true);
});

nextLevelBtn.addEventListener("click", function () {
  const next = levelInfo[currentLevel].next;
  if (next) {
    selectLevel(next, false);
  }
});

playAgainBtn.addEventListener("click", function () {
  if (levelInfo[currentLevel].next === null) {
    selectLevel("easy", true);
  } else {
    score -= levelScore;
    selectLevel(currentLevel, false);
  }
});

easyBtn.addEventListener("click", function () {
  selectLevel("easy", false);
});

mediumBtn.addEventListener("click", function () {
  selectLevel("medium", false);
});

hardBtn.addEventListener("click", function () {
  selectLevel("hard", false);
});

updateLevelButtons();
