// ----- Tabs -----
const tabButtons = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    panels.forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// ----- Notes accordion -----
const notesList = document.getElementById("notes-list");
NOTES.forEach((topic, i) => {
  const item = document.createElement("div");
  item.className = "accordion-item";

  const header = document.createElement("button");
  header.className = "accordion-header";
  header.textContent = topic.title;
  header.addEventListener("click", () => item.classList.toggle("open"));

  const body = document.createElement("div");
  body.className = "accordion-body";
  const ul = document.createElement("ul");
  topic.points.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    ul.appendChild(li);
  });
  body.appendChild(ul);

  item.appendChild(header);
  item.appendChild(body);
  notesList.appendChild(item);

  if (i === 0) item.classList.add("open");
});

// ----- Flashcards -----
let fcOrder = FLASHCARDS.map((_, i) => i);
let fcIndex = 0;

const flashcardEl = document.getElementById("flashcard");
const fcQuestion = document.getElementById("fc-question");
const fcAnswer = document.getElementById("fc-answer");
const fcPosition = document.getElementById("fc-position");
const fcTotal = document.getElementById("fc-total");

fcTotal.textContent = FLASHCARDS.length;

function renderFlashcard() {
  const card = FLASHCARDS[fcOrder[fcIndex]];
  flashcardEl.classList.remove("flipped");
  fcQuestion.textContent = card.q;
  fcAnswer.textContent = card.a;
  fcPosition.textContent = fcIndex + 1;
}

flashcardEl.addEventListener("click", () => {
  flashcardEl.classList.toggle("flipped");
});

document.getElementById("fc-next").addEventListener("click", () => {
  fcIndex = (fcIndex + 1) % fcOrder.length;
  renderFlashcard();
});

document.getElementById("fc-prev").addEventListener("click", () => {
  fcIndex = (fcIndex - 1 + fcOrder.length) % fcOrder.length;
  renderFlashcard();
});

document.getElementById("fc-shuffle").addEventListener("click", () => {
  for (let i = fcOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fcOrder[i], fcOrder[j]] = [fcOrder[j], fcOrder[i]];
  }
  fcIndex = 0;
  renderFlashcard();
});

renderFlashcard();

// ----- Quiz -----
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

const quizIntro = document.getElementById("quiz-intro");
const quizActive = document.getElementById("quiz-active");
const quizResults = document.getElementById("quiz-results");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const quizNextBtn = document.getElementById("quiz-next");
const quizPosition = document.getElementById("quiz-position");
const quizTotal = document.getElementById("quiz-total");
const quizScoreEl = document.getElementById("quiz-score");

quizTotal.textContent = QUIZ.length;

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizIntro.classList.add("hidden");
  quizResults.classList.add("hidden");
  quizActive.classList.remove("hidden");
  renderQuizQuestion();
}

function renderQuizQuestion() {
  quizAnswered = false;
  const item = QUIZ[quizIndex];
  quizPosition.textContent = quizIndex + 1;
  quizScoreEl.textContent = quizScore;
  quizQuestion.textContent = item.q;
  quizFeedback.classList.add("hidden");
  quizNextBtn.classList.add("hidden");
  quizOptions.innerHTML = "";

  item.options.forEach((optionText, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = optionText;
    btn.addEventListener("click", () => selectAnswer(i, btn));
    quizOptions.appendChild(btn);
  });
}

function selectAnswer(selectedIndex, btnEl) {
  if (quizAnswered) return;
  quizAnswered = true;
  const item = QUIZ[quizIndex];
  const optionButtons = quizOptions.querySelectorAll(".quiz-option");

  optionButtons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === item.answer) btn.classList.add("correct");
    else if (i === selectedIndex) btn.classList.add("incorrect");
  });

  if (selectedIndex === item.answer) quizScore++;
  quizScoreEl.textContent = quizScore;

  quizFeedback.textContent = item.explanation;
  quizFeedback.classList.remove("hidden");
  quizNextBtn.classList.remove("hidden");
  quizNextBtn.textContent = quizIndex === QUIZ.length - 1 ? "See Results" : "Next Question →";
}

quizNextBtn.addEventListener("click", () => {
  quizIndex++;
  if (quizIndex >= QUIZ.length) {
    showResults();
  } else {
    renderQuizQuestion();
  }
});

function showResults() {
  quizActive.classList.add("hidden");
  quizResults.classList.remove("hidden");
  document.getElementById("quiz-final-score").textContent =
    `You scored ${quizScore} / ${QUIZ.length}`;
}

document.getElementById("quiz-start").addEventListener("click", startQuiz);
document.getElementById("quiz-restart").addEventListener("click", startQuiz);
