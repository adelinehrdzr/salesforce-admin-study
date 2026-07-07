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

function categoryName(id) {
  const c = CATEGORIES.find((c) => c.id === id);
  return c ? c.name : id;
}

// ----- Notes accordion -----
const notesList = document.getElementById("notes-list");
NOTES.forEach((topic, i) => {
  const cat = CATEGORIES.find((c) => c.id === topic.cat);
  const item = document.createElement("div");
  item.className = "accordion-item";

  const header = document.createElement("button");
  header.className = "accordion-header";
  header.innerHTML = `<span>${topic.title}</span><span class="weight">${cat.weight}% of exam</span>`;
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
const fcCategorySelect = document.getElementById("fc-category");
let fcOrder = [];
let fcIndex = 0;

const flashcardEl = document.getElementById("flashcard");
const fcQuestion = document.getElementById("fc-question");
const fcAnswer = document.getElementById("fc-answer");
const fcPosition = document.getElementById("fc-position");
const fcTotal = document.getElementById("fc-total");

const allOpt = document.createElement("option");
allOpt.value = "all";
allOpt.textContent = "All Categories";
fcCategorySelect.appendChild(allOpt);
CATEGORIES.forEach((c) => {
  const opt = document.createElement("option");
  opt.value = c.id;
  opt.textContent = c.name;
  fcCategorySelect.appendChild(opt);
});

function setFcOrder(filterId) {
  fcOrder = FLASHCARDS.map((_, i) => i).filter(
    (i) => filterId === "all" || FLASHCARDS[i].cat === filterId
  );
  fcIndex = 0;
  fcTotal.textContent = fcOrder.length;
  renderFlashcard();
}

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

fcCategorySelect.addEventListener("change", () => setFcOrder(fcCategorySelect.value));

setFcOrder("all");

// ----- Quiz: category selection -----
const categoryGrid = document.getElementById("category-grid");
const MIXED_QUIZ_LENGTH = 20;

function buildCategoryGrid() {
  categoryGrid.innerHTML = "";

  const mixedCard = document.createElement("button");
  mixedCard.className = "category-card category-card-mixed";
  mixedCard.innerHTML = `<h3>Mixed (Full Exam Sim)</h3><p>${MIXED_QUIZ_LENGTH} random questions across all domains</p>`;
  mixedCard.addEventListener("click", () => startQuiz("all"));
  categoryGrid.appendChild(mixedCard);

  CATEGORIES.forEach((c) => {
    const count = QUIZ.filter((q) => q.cat === c.id).length;
    const card = document.createElement("button");
    card.className = "category-card";
    card.innerHTML = `<h3>${c.name}</h3><p>${c.weight}% of exam &middot; ${count} questions</p>`;
    card.addEventListener("click", () => startQuiz(c.id));
    categoryGrid.appendChild(card);
  });
}

buildCategoryGrid();

// ----- Quiz: gameplay -----
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizPoints = 0;
let quizStreak = 0;
let quizAnswered = false;
let categoryStats = {};

const quizSetup = document.getElementById("quiz-setup");
const quizActive = document.getElementById("quiz-active");
const quizResults = document.getElementById("quiz-results");
const quizQuestion = document.getElementById("quiz-question");
const quizCategoryBadge = document.getElementById("quiz-category-badge");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const quizNextBtn = document.getElementById("quiz-next");
const quizPosition = document.getElementById("quiz-position");
const quizTotal = document.getElementById("quiz-total");
const quizScoreEl = document.getElementById("quiz-score");
const quizPointsEl = document.getElementById("quiz-points");

function shuffledIndices(n) {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startQuiz(mode) {
  let pool;
  if (mode === "all") {
    const order = shuffledIndices(QUIZ.length).slice(0, MIXED_QUIZ_LENGTH);
    pool = order.map((i) => QUIZ[i]);
  } else {
    const catQuestions = QUIZ.filter((q) => q.cat === mode);
    const order = shuffledIndices(catQuestions.length);
    pool = order.map((i) => catQuestions[i]);
  }

  quizQuestions = pool;
  quizIndex = 0;
  quizScore = 0;
  quizPoints = 0;
  quizStreak = 0;
  categoryStats = {};

  quizTotal.textContent = quizQuestions.length;
  quizSetup.classList.add("hidden");
  quizResults.classList.add("hidden");
  quizActive.classList.remove("hidden");
  renderQuizQuestion();
}

function renderQuizQuestion() {
  quizAnswered = false;
  const item = quizQuestions[quizIndex];
  quizPosition.textContent = quizIndex + 1;
  quizScoreEl.textContent = quizScore;
  quizPointsEl.textContent = quizPoints;
  quizCategoryBadge.textContent = categoryName(item.cat);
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

function selectAnswer(selectedIndex) {
  if (quizAnswered) return;
  quizAnswered = true;
  const item = quizQuestions[quizIndex];
  const optionButtons = quizOptions.querySelectorAll(".quiz-option");
  const correct = selectedIndex === item.answer;

  optionButtons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === item.answer) btn.classList.add("correct");
    else if (i === selectedIndex) btn.classList.add("incorrect");
  });

  if (!categoryStats[item.cat]) categoryStats[item.cat] = { correct: 0, total: 0 };
  categoryStats[item.cat].total++;

  let bonusMsg = "";
  if (correct) {
    quizScore++;
    quizStreak++;
    quizPoints += 10;
    categoryStats[item.cat].correct++;
    if (quizStreak > 0 && quizStreak % 3 === 0) {
      quizPoints += 5;
      bonusMsg = ` 🔥 Streak bonus +5 (${quizStreak} in a row)!`;
    }
  } else {
    quizStreak = 0;
  }

  quizScoreEl.textContent = quizScore;
  quizPointsEl.textContent = quizPoints;

  quizFeedback.textContent = item.explanation + bonusMsg;
  quizFeedback.classList.remove("hidden");
  quizNextBtn.classList.remove("hidden");
  quizNextBtn.textContent = quizIndex === quizQuestions.length - 1 ? "See Results" : "Next Question →";
}

quizNextBtn.addEventListener("click", () => {
  quizIndex++;
  if (quizIndex >= quizQuestions.length) {
    showResults();
  } else {
    renderQuizQuestion();
  }
});

// ----- Gamification: ranks & mascots -----
const RANKS = [
  { min: 90, name: "Legend" },
  { min: 75, name: "Expeditioner" },
  { min: 60, name: "Mountaineer" },
  { min: 45, name: "Ranger" },
  { min: 30, name: "Adventurer" },
  { min: 15, name: "Explorer" },
  { min: 0, name: "Scout" }
];

function getRank(pct) {
  return RANKS.find((r) => pct >= r.min).name;
}

const MASCOT_ICONS = {
  einstein: `<svg viewBox="0 0 100 100" width="72" height="72"><circle cx="50" cy="50" r="42" fill="#f4b400"/><path d="M30 45 Q40 30 50 45 Q60 30 70 45" stroke="#3e2723" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="38" cy="58" r="5" fill="#3e2723"/><circle cx="62" cy="58" r="5" fill="#3e2723"/><path d="M35 72 Q50 82 65 72" stroke="#3e2723" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  astro: `<svg viewBox="0 0 100 100" width="72" height="72"><path d="M50 8 L68 55 L50 92 L32 55 Z" fill="#ff6d00"/><circle cx="50" cy="45" r="14" fill="#fff"/><circle cx="50" cy="45" r="8" fill="#1565c0"/><path d="M32 55 L15 70 L28 62 Z" fill="#ffab40"/><path d="M68 55 L85 70 L72 62 Z" fill="#ffab40"/></svg>`,
  codey: `<svg viewBox="0 0 100 100" width="72" height="72"><circle cx="50" cy="55" r="34" fill="#6d4c41"/><circle cx="26" cy="28" r="12" fill="#6d4c41"/><circle cx="74" cy="28" r="12" fill="#6d4c41"/><circle cx="38" cy="52" r="6" fill="#fff"/><circle cx="62" cy="52" r="6" fill="#fff"/><circle cx="38" cy="52" r="2.5" fill="#212121"/><circle cx="62" cy="52" r="2.5" fill="#212121"/><path d="M40 68 Q50 76 60 68" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  cloudy: `<svg viewBox="0 0 100 100" width="72" height="72"><path d="M25 65 Q10 65 10 50 Q10 36 25 36 Q28 20 46 20 Q62 20 66 34 Q82 34 82 52 Q82 65 68 65 Z" fill="#00a1e0"/><circle cx="38" cy="48" r="4" fill="#fff"/><circle cx="58" cy="48" r="4" fill="#fff"/><path d="M40 58 Q50 52 60 58" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
};

function getMascot(pct) {
  if (pct >= 90) return { key: "einstein", name: "Einstein", message: "Einstein is impressed! Your neural pathways are exam-ready." };
  if (pct >= 70) return { key: "astro", name: "Astro", message: "Astro says you're cleared for launch — just a bit more polish." };
  if (pct >= 45) return { key: "codey", name: "Codey", message: "Codey sees solid progress — a few more reps and you'll have it." };
  return { key: "cloudy", name: "Cloudy", message: "Cloudy suggests floating back to the Notes tab before your next attempt." };
}

function showResults() {
  quizActive.classList.add("hidden");
  quizResults.classList.remove("hidden");

  const pct = Math.round((quizScore / quizQuestions.length) * 100);
  const rank = getRank(pct);
  const mascot = getMascot(pct);

  document.getElementById("quiz-final-score").textContent =
    `${quizScore} / ${quizQuestions.length} correct (${pct}%) — ${quizPoints} XP earned — Rank: ${rank}`;

  document.getElementById("mascot-card").innerHTML = `
    <div class="mascot-icon">${MASCOT_ICONS[mascot.key]}</div>
    <div class="mascot-text"><strong>${mascot.name}:</strong> ${mascot.message}</div>
  `;

  const breakdown = document.getElementById("category-breakdown");
  breakdown.innerHTML = "";
  Object.keys(categoryStats)
    .sort((a, b) => categoryName(a).localeCompare(categoryName(b)))
    .forEach((catId) => {
      const stat = categoryStats[catId];
      const catPct = Math.round((stat.correct / stat.total) * 100);
      const cat = CATEGORIES.find((c) => c.id === catId);
      let level = "bar-good";
      if (catPct < 60) level = "bar-bad";
      else if (catPct < 80) level = "bar-mid";

      const row = document.createElement("div");
      row.className = "breakdown-row";
      row.innerHTML = `
        <div class="breakdown-label">
          <span>${cat.name} <em>(${cat.weight}% of exam)</em></span>
          <span>${stat.correct}/${stat.total} &middot; ${catPct}%</span>
        </div>
        <div class="breakdown-track"><div class="breakdown-fill ${level}" style="width:${catPct}%"></div></div>
      `;
      breakdown.appendChild(row);
    });
}

document.getElementById("quiz-restart").addEventListener("click", () => {
  const currentCats = Object.keys(categoryStats);
  const wasSingleCategory = currentCats.length === 1 && quizQuestions.every((q) => q.cat === currentCats[0]);
  startQuiz(wasSingleCategory ? currentCats[0] : "all");
});

document.getElementById("quiz-change-category").addEventListener("click", () => {
  quizResults.classList.add("hidden");
  quizSetup.classList.remove("hidden");
});
