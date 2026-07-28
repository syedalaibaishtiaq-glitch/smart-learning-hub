const originalQuestions = [
  {
    question: "Which HTML tag links an external CSS file?",
    options: ["<style>", "<link>", "<css>", "<script>"],
    answer: 1
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: 2
  },
  {
    question: "Which CSS layout model arranges items in a single row or column?",
    options: ["Grid", "Flexbox", "Float", "Table"],
    answer: 1
  },
  {
    question: "Which array method adds an item to the end?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0
  },
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Method", "Document Order Model", "Digital Object Mapping"],
    answer: 0
  },
  {
    question: "Which method selects a single element by CSS selector?",
    options: ["getElementsByClass()", "querySelector()", "selectElement()", "findElement()"],
    answer: 1
  },
  {
    question: "Which storage keeps data after the browser closes?",
    options: ["sessionStorage", "cookies only", "localStorage", "cache API"],
    answer: 2
  },
  {
    question: "Which attribute makes a form field mandatory?",
    options: ["mandatory", "required", "validate", "needed"],
    answer: 1
  },
  {
    question: "Which CSS unit is relative to viewport width?",
    options: ["em", "rem", "vw", "px"],
    answer: 2
  },
  {
    question: "Which event fires when a form is submitted?",
    options: ["change", "submit", "click", "input"],
    answer: 1
  },
  {
    question: "Which keyword declares a block-scoped variable?",
    options: ["var", "let", "def", "static"],
    answer: 1
  },
  {
    question: "Which property adds space inside an element's border?",
    options: ["margin", "padding", "spacing", "gap"],
    answer: 1
  }
];



   function shuffleArray(array) {
     const shuffled = [...array];

     for (let i = shuffled.length - 1; i > 0; i--) {
       const j = Math.floor(Math.random() * (i + 1));
       [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
     }

     return shuffled;
   }

   let questions = [];



let currentIndex = 0;

const startView = document.getElementById("startView");
const quizView = document.getElementById("quizView");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const questionCount = document.getElementById("questionCount");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
   questions = shuffleArray(originalQuestions);
  if (saved && saved.currentIndex > 0) {
       currentIndex = saved.currentIndex;
       score = saved.score;
     }
  startView.style.display = "none";
  quizView.style.display = "block";
  loadQuestion();
});


function saveProgress() {
  const progress = { currentIndex, score };
  localStorage.setItem("quizProgress", JSON.stringify(progress));
}

function loadQuestion() {
  const current = questions[currentIndex];

  questionCount.textContent = `Question ${currentIndex + 1} / ${questions.length}`;
  questionText.textContent = current.question;

  optionsList.innerHTML = "";

  current.options.forEach((optionText, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = optionText;
    btn.dataset.index = index;
    optionsList.appendChild(btn);
  });

  startTimer();
   saveProgress();
}

let score = 0;

optionsList.addEventListener("click", (e) => {
  const clickedBtn = e.target.closest(".option-btn");
  if (!clickedBtn) return; // ignore clicks that aren't on a button

  const alreadyAnswered = optionsList.classList.contains("answered");
  if (alreadyAnswered) return; // ignore extra clicks after one is locked in

  const current = questions[currentIndex];
  const chosenIndex = Number(clickedBtn.dataset.index);
  const correctIndex = current.answer;

  optionsList.classList.add("answered");
  stopTimer();

  const allButtons = optionsList.querySelectorAll(".option-btn");
  allButtons.forEach((btn) => {
    const btnIndex = Number(btn.dataset.index);
    if (btnIndex === correctIndex) {
      btn.classList.add("correct");
    }
    if (btnIndex === chosenIndex && chosenIndex !== correctIndex) {
      btn.classList.add("wrong");
    }
  });

  if (chosenIndex === correctIndex) {
    score++;
  }

  nextBtn.style.display = "inline-block";
});

const resumeNote = document.createElement("p");
resumeNote.id = "resumeNote";
resumeNote.style.color = "var(--primary)";
resumeNote.style.fontWeight = "600";

const saved = JSON.parse(localStorage.getItem("quizProgress"));
if (saved && saved.currentIndex > 0) {
  resumeNote.textContent = `You have saved progress at question ${saved.currentIndex + 1}. Starting will resume from there.`;
  startView.insertBefore(resumeNote, startBtn);
}

startBtn.addEventListener("click", () => {
  if (saved && saved.currentIndex > 0) {
    currentIndex = saved.currentIndex;
    score = saved.score;
  }
  startView.style.display = "none";
  quizView.style.display = "block";
  loadQuestion();
});

const resultView = document.getElementById("resultView");
const scoreText = document.getElementById("scoreText");
const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex < questions.length) {
    optionsList.classList.remove("answered");
    nextBtn.style.display = "none";
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizView.style.display = "none";
  resultView.style.display = "block";
  scoreText.textContent = `You scored ${score} out of ${questions.length}.`;

   localStorage.removeItem("quizProgress");
  saveToLeaderboard(score);
  renderLeaderboard();
}

const timerDisplay = document.getElementById("timerDisplay");
let timeLeft = 20;
let timerId = null;

function startTimer() {
  timeLeft = 20;
  timerDisplay.textContent = `⏱ ${timeLeft}s`;

  timerId = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `⏱ ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerId);
      handleTimeout();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
}

function handleTimeout() {
  const current = questions[currentIndex];
  const correctIndex = current.answer;

  optionsList.classList.add("answered");

  const allButtons = optionsList.querySelectorAll(".option-btn");
  allButtons.forEach((btn) => {
    if (Number(btn.dataset.index) === correctIndex) {
      btn.classList.add("correct");
    }
  });

  nextBtn.style.display = "inline-block";
}


function saveToLeaderboard(finalScore) {
  const board = JSON.parse(localStorage.getItem("leaderboard")) || [];
  board.push({ score: finalScore, date: new Date().toLocaleDateString() });
  board.sort((a, b) => b.score - a.score);
  const top5 = board.slice(0, 5);
  localStorage.setItem("leaderboard", JSON.stringify(top5));
}

function renderLeaderboard() {
  const board = JSON.parse(localStorage.getItem("leaderboard")) || [];
  const body = document.getElementById("leaderboardBody");

  body.innerHTML = board
    .map((entry, i) => `<tr><td>#${i + 1}</td><td>${entry.score}/12</td><td>${entry.date}</td></tr>`)
    .join("");
}
