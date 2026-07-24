// ----- Tabs -----
const tabButtons = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

function switchTab(tab) {
  tabButtons.forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  panels.forEach((p) => p.classList.toggle("active", p.id === tab));
}

function categoryName(id) {
  const c = CATEGORIES.find((c) => c.id === id);
  return c ? c.name : id;
}
function categoryObj(id) {
  return CATEGORIES.find((c) => c.id === id);
}

// ----- Player bar & character -----
const playerAvatarBtn = document.getElementById("player-avatar-btn");
const playerLevelTitle = document.getElementById("player-level-title");
const playerStreakEl = document.getElementById("player-streak");
const playerXpFill = document.getElementById("player-xp-fill");
const characterModal = document.getElementById("character-modal");
const characterGrid = document.getElementById("character-grid");

function renderPlayerBar() {
  const prog = getLevelProgress();
  const character = getCharacter();
  playerAvatarBtn.innerHTML = character ? character.icon : `<span class="avatar-placeholder">?</span>`;
  playerLevelTitle.textContent = `Lv. ${prog.level} ${prog.title}`;
  playerStreakEl.textContent = player.streak;
  playerXpFill.style.width = prog.pct + "%";
}

function buildCharacterGrid() {
  characterGrid.innerHTML = "";
  CHARACTERS.forEach((c) => {
    const card = document.createElement("button");
    card.className = "character-card" + (player.character === c.id ? " selected" : "");
    card.innerHTML = `
      <div class="character-icon">${c.icon}</div>
      <div class="character-name">${c.name}</div>
      <div class="character-role">${c.role}</div>
      <div class="character-tagline">${c.tagline}</div>
    `;
    card.addEventListener("click", () => {
      setCharacter(c.id);
      characterModal.classList.add("hidden");
      renderPlayerBar();
    });
    characterGrid.appendChild(card);
  });
}

playerAvatarBtn.addEventListener("click", () => {
  buildCharacterGrid();
  characterModal.classList.remove("hidden");
});

function maybeShowCharacterModal() {
  if (!player.character) {
    buildCharacterGrid();
    characterModal.classList.remove("hidden");
  }
}

// ----- Notes accordion -----
const notesList = document.getElementById("notes-list");
NOTES.forEach((topic, i) => {
  const cat = categoryObj(topic.cat);
  const item = document.createElement("div");
  item.className = "accordion-item";

  const header = document.createElement("button");
  header.className = "accordion-header";
  header.innerHTML = `<span>${cat.icon} ${topic.title}</span><span class="weight">${cat.weight}% of exam</span>`;
  header.addEventListener("click", () => {
    const wasOpen = item.classList.contains("open");
    item.classList.toggle("open");
    if (!wasOpen) {
      markNoteRead(topic.cat);
      renderPlayerBar();
    }
  });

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
const fcStillLearningBtn = document.getElementById("fc-still-learning");
const fcGotItBtn = document.getElementById("fc-got-it");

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
const reviewOpt = document.createElement("option");
reviewOpt.value = "review";
reviewOpt.textContent = "⭐ Needs Review";
fcCategorySelect.appendChild(reviewOpt);

function setFcOrder(filterId) {
  fcOrder = FLASHCARDS.map((_, i) => i).filter((i) => {
    if (filterId === "all") return true;
    if (filterId === "review") return !!player.flashcardsLearning[FLASHCARDS[i].id];
    return FLASHCARDS[i].cat === filterId;
  });
  fcIndex = 0;
  fcTotal.textContent = fcOrder.length;
  renderFlashcard();
}

function renderFlashcard() {
  if (fcOrder.length === 0) {
    fcQuestion.textContent = "Nothing here yet — mark a few cards as 'Still learning' first, or pick another category.";
    fcAnswer.textContent = "";
    fcPosition.textContent = 0;
    return;
  }
  const card = FLASHCARDS[fcOrder[fcIndex]];
  flashcardEl.classList.remove("flipped");
  fcQuestion.textContent = card.q;
  fcAnswer.textContent = card.a;
  fcPosition.textContent = fcIndex + 1;
  fcStillLearningBtn.classList.toggle("active", !!player.flashcardsLearning[card.id]);
  fcGotItBtn.classList.toggle("active", !player.flashcardsLearning[card.id]);
}

flashcardEl.addEventListener("click", () => {
  if (fcOrder.length === 0) return;
  flashcardEl.classList.toggle("flipped");
  const card = FLASHCARDS[fcOrder[fcIndex]];
  const result = markFlashcardSeen(card.id);
  if (result) renderPlayerBar();
});

document.getElementById("fc-next").addEventListener("click", () => {
  if (fcOrder.length === 0) return;
  fcIndex = (fcIndex + 1) % fcOrder.length;
  renderFlashcard();
});

document.getElementById("fc-prev").addEventListener("click", () => {
  if (fcOrder.length === 0) return;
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

fcStillLearningBtn.addEventListener("click", () => {
  if (fcOrder.length === 0) return;
  const card = FLASHCARDS[fcOrder[fcIndex]];
  setFlashcardLearning(card.id, true);
  renderFlashcard();
});
fcGotItBtn.addEventListener("click", () => {
  if (fcOrder.length === 0) return;
  const card = FLASHCARDS[fcOrder[fcIndex]];
  setFlashcardLearning(card.id, false);
  renderFlashcard();
});

fcCategorySelect.addEventListener("change", () => setFcOrder(fcCategorySelect.value));

setFcOrder("all");

// ----- Adventure Map -----
const stageMapEl = document.getElementById("stage-map");
const reviewCardEl = document.getElementById("review-card");
const finalExamCardEl = document.getElementById("final-exam-card");
const mapView = document.getElementById("map-view");

function renderStageMap() {
  stageMapEl.innerHTML = "";
  STAGE_ORDER.forEach((catId) => {
    const cat = categoryObj(catId);
    const unlocked = isStageUnlocked(catId);
    const cleared = isStageCleared(catId);
    const best = stageBestPct(catId);
    const node = document.createElement("button");
    node.className = "stage-node" + (unlocked ? "" : " locked") + (cleared ? " cleared" : "");
    node.innerHTML = `
      <div class="stage-icon">${unlocked ? cat.icon : "🔒"}</div>
      <div class="stage-name">${cat.name}</div>
      <div class="stage-meta">${cat.weight}% of exam</div>
      <div class="stage-status">${
        cleared ? `✅ Cleared &middot; best ${best}%` : unlocked ? (best ? `Best ${best}% &middot; try again` : "Not started") : "Locked"
      }</div>
    `;
    if (unlocked) node.addEventListener("click", () => startQuiz(catId));
    stageMapEl.appendChild(node);
  });

  const mCount = mistakeCount();
  if (mCount > 0) {
    reviewCardEl.classList.remove("hidden");
    reviewCardEl.innerHTML = `
      <div class="review-icon">⭐</div>
      <div>
        <div class="review-title">Review Mistakes (${mCount})</div>
        <div class="review-desc">A focused round of just the questions you've missed so far. Clears from this bank as you get them right.</div>
      </div>
    `;
    reviewCardEl.onclick = () => startQuiz("review");
  } else {
    reviewCardEl.classList.add("hidden");
  }

  const allCleared = allStagesCleared();
  finalExamCardEl.className = "final-exam-card" + (allCleared ? "" : " locked");
  finalExamCardEl.innerHTML = `
    <div class="stage-icon">${allCleared ? "🏆" : "🔒"}</div>
    <div>
      <div class="stage-name">Final Exam Simulation</div>
      <div class="stage-meta">20 random questions across all 7 domains</div>
      <div class="stage-status">${allCleared ? "Unlocked — go simulate the real thing!" : "Clear all 7 stages above to unlock"}</div>
    </div>
  `;
  if (allCleared) finalExamCardEl.onclick = () => startQuiz("all");
  else finalExamCardEl.onclick = null;
}

// ----- Quiz: gameplay -----
const MIXED_QUIZ_LENGTH = 20;
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizPoints = 0;
let quizStreak = 0;
let quizAnswered = false;
let categoryStats = {};
let currentQuizMode = null; // catId | "all" | "review"
let currentOptionOrder = []; // display index -> original option index, reshuffled per question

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
  } else if (mode === "review") {
    const missed = getMistakeQuestions();
    const order = shuffledIndices(missed.length);
    pool = order.map((i) => missed[i]);
  } else {
    const catQuestions = QUIZ.filter((q) => q.cat === mode);
    const order = shuffledIndices(catQuestions.length);
    pool = order.map((i) => catQuestions[i]);
  }

  currentQuizMode = mode;
  quizQuestions = pool;
  quizIndex = 0;
  quizScore = 0;
  quizPoints = 0;
  quizStreak = 0;
  categoryStats = {};

  quizTotal.textContent = quizQuestions.length;
  mapView.classList.add("hidden");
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
  quizCategoryBadge.textContent = currentQuizMode === "review" ? `⭐ Review · ${categoryName(item.cat)}` : categoryName(item.cat);
  quizQuestion.textContent = item.q;
  quizFeedback.classList.add("hidden");
  quizNextBtn.classList.add("hidden");
  quizOptions.innerHTML = "";

  if (item.type === "match") {
    renderMatchQuestion(item);
    return;
  }

  // Shuffle displayed option order each time so the correct answer isn't
  // predictably in the same position (the source data skews toward index 0).
  currentOptionOrder = shuffledIndices(item.options.length);
  currentOptionOrder.forEach((origIdx, displayIdx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = item.options[origIdx];
    btn.addEventListener("click", () => selectAnswer(displayIdx, btn));
    quizOptions.appendChild(btn);
  });
}

function renderMatchQuestion(item) {
  const shuffledDefs = shuffledIndices(item.definitions.length).map((i) => item.definitions[i]);

  const list = document.createElement("div");
  list.className = "match-list";
  item.pairs.forEach((p, i) => {
    const row = document.createElement("div");
    row.className = "match-row";
    row.innerHTML = `
      <div class="match-term">${p.term}</div>
      <select class="match-select" data-pair-index="${i}">
        <option value="">Select a definition...</option>
        ${shuffledDefs.map((d) => `<option value="${d.id}">${d.text}</option>`).join("")}
      </select>
    `;
    list.appendChild(row);
  });
  quizOptions.appendChild(list);

  const checkBtn = document.createElement("button");
  checkBtn.className = "btn btn-primary";
  checkBtn.textContent = "Check Answers";
  checkBtn.addEventListener("click", () => {
    if (quizAnswered) return;
    const selects = quizOptions.querySelectorAll(".match-select");
    let anyEmpty = false;
    selects.forEach((sel) => { if (!sel.value) anyEmpty = true; });
    if (anyEmpty) {
      alert("Pick a definition for every term before checking.");
      return;
    }

    quizAnswered = true;
    let correctCount = 0;
    selects.forEach((sel, i) => {
      const isRight = sel.value === item.pairs[i].definitionId;
      if (isRight) correctCount++;
      sel.classList.add(isRight ? "correct" : "incorrect");
      sel.disabled = true;
    });
    checkBtn.disabled = true;

    const allCorrect = correctCount === item.pairs.length;
    finishQuestion(item, allCorrect, `${item.explanation} (${correctCount}/${item.pairs.length} matched correctly.)`);
  });
  quizOptions.appendChild(checkBtn);
}

function selectAnswer(selectedIndex) {
  if (quizAnswered) return;
  quizAnswered = true;
  const item = quizQuestions[quizIndex];
  const optionButtons = quizOptions.querySelectorAll(".quiz-option");
  const correctDisplayIndex = currentOptionOrder.indexOf(item.answer);
  const correct = selectedIndex === correctDisplayIndex;

  optionButtons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correctDisplayIndex) btn.classList.add("correct");
    else if (i === selectedIndex) btn.classList.add("incorrect");
  });

  finishQuestion(item, correct, item.explanation);
}

function finishQuestion(item, correct, explanationText) {
  if (!categoryStats[item.cat]) categoryStats[item.cat] = { correct: 0, total: 0 };
  categoryStats[item.cat].total++;

  let bonusMsg = "";
  let leveledUp = false;
  const xpResult = recordQuizAnswer(item.id, correct);
  if (xpResult.leveledUp) leveledUp = true;

  if (correct) {
    quizScore++;
    quizStreak++;
    quizPoints += 10;
    categoryStats[item.cat].correct++;
    if (quizStreak > 0 && quizStreak % 3 === 0) {
      quizPoints += 5;
      bonusMsg = ` 🔥 Streak bonus +5 (${quizStreak} in a row)!`;
      const bonusResult = addStreakBonusXp(5);
      if (bonusResult.leveledUp) leveledUp = true;
    }
  } else {
    quizStreak = 0;
  }

  renderPlayerBar();
  quizScoreEl.textContent = quizScore;
  quizPointsEl.textContent = quizPoints;

  quizFeedback.innerHTML = `${explanationText}${bonusMsg}` + (leveledUp ? `<div class="level-up-flair">🎉 Level up! Now Lv. ${getLevelProgress().level} ${getLevelProgress().title}</div>` : "");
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

document.getElementById("quiz-back").addEventListener("click", () => {
  quizActive.classList.add("hidden");
  mapView.classList.remove("hidden");
  renderStageMap();
});

// ----- Gamification: mascot feedback -----
function getMascotMessage(pct) {
  if (pct >= 90) return "is seriously impressed — your neural pathways are exam-ready.";
  if (pct >= 70) return "says you're cleared for launch — just a bit more polish.";
  if (pct >= 45) return "sees solid progress — a few more reps and you'll have it.";
  return "suggests looping back to Notes and Flashcards before your next attempt.";
}

function showResults() {
  quizActive.classList.add("hidden");
  quizResults.classList.remove("hidden");

  const pct = Math.round((quizScore / quizQuestions.length) * 100);
  const character = getCharacter();

  if (currentQuizMode && currentQuizMode !== "all" && currentQuizMode !== "review") {
    recordStageResult(currentQuizMode, pct);
  }

  document.getElementById("quiz-final-score").textContent =
    `${quizScore} / ${quizQuestions.length} correct (${pct}%) — ${quizPoints} XP this run`;

  document.getElementById("mascot-card").innerHTML = character
    ? `<div class="mascot-icon">${character.icon}</div><div class="mascot-text"><strong>${character.name}:</strong> ${character.name} ${getMascotMessage(pct)}</div>`
    : "";

  const breakdown = document.getElementById("category-breakdown");
  breakdown.innerHTML = "";
  Object.keys(categoryStats)
    .sort((a, b) => categoryName(a).localeCompare(categoryName(b)))
    .forEach((catId) => {
      const stat = categoryStats[catId];
      const catPct = Math.round((stat.correct / stat.total) * 100);
      const cat = categoryObj(catId);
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

  renderPlayerBar();
}

document.getElementById("quiz-restart").addEventListener("click", () => {
  startQuiz(currentQuizMode);
});

document.getElementById("quiz-change-category").addEventListener("click", () => {
  quizResults.classList.add("hidden");
  mapView.classList.remove("hidden");
  renderStageMap();
});

// ----- Roadmap -----
function renderRoadmap() {
  const list = document.getElementById("roadmap-list");
  list.innerHTML = "";
  ROADMAP.forEach((phase) => {
    const row = document.createElement("div");
    row.className = "roadmap-phase";
    row.innerHTML = `
      <div class="roadmap-phase-header">
        <span class="roadmap-phase-num">Phase ${phase.phase}</span>
        <h3>${phase.title}</h3>
      </div>
      <p class="roadmap-summary">${phase.summary}</p>
      <ul class="roadmap-items">${phase.items.map((it) => `<li>${it}</li>`).join("")}</ul>
      <button class="btn btn-outline roadmap-jump" data-jump="${phase.tab}">Go to ${phase.tab} &rarr;</button>
    `;
    list.appendChild(row);
  });
  list.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.jump.toLowerCase();
      if (target === "adventure" || target === "notes" || target === "flashcards" || target === "roadmap") {
        switchTab(target);
      }
    });
  });
}

// ----- Init -----
renderPlayerBar();
renderStageMap();
renderRoadmap();
maybeShowCharacterModal();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}
