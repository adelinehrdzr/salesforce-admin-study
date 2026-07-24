// Persistent player state: XP/level, chosen companion, streak, stage progress,
// mistake bank (for adaptive review), and flashcard/notes tracking.
// Pure localStorage, no backend — everything lives on this device/browser.
const STATE_KEY = "sfadmin_state_v1";

function defaultPlayerState() {
  return {
    xp: 0,
    character: null,
    streak: 0,
    lastActiveDate: null,
    stageBest: {}, // { catId: bestPct }
    stageCleared: {}, // { catId: true }
    mistakes: {}, // { questionId: true } — cleared when answered correctly again
    notesRead: {}, // { catId: true }
    flashcardsSeen: {}, // { fcId: true }
    flashcardsLearning: {} // { fcId: true } — "still learning" flag
  };
}

function loadPlayerState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return defaultPlayerState();
    return Object.assign(defaultPlayerState(), JSON.parse(raw));
  } catch (e) {
    return defaultPlayerState();
  }
}

function savePlayerState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(player));
}

let player = loadPlayerState();

// ----- Leveling -----
function xpForLevel(level) {
  let total = 0;
  for (let i = 1; i < level; i++) total += 80 + (i - 1) * 30;
  return total;
}

function levelFromXp(xp) {
  let level = 1;
  while (xpForLevel(level + 1) <= xp) level++;
  return level;
}

function levelTitle(level) {
  let title = LEVEL_TITLES[0].title;
  LEVEL_TITLES.forEach((t) => {
    if (level >= t.minLevel) title = t.title;
  });
  return title;
}

function getLevelProgress() {
  const level = levelFromXp(player.xp);
  const cur = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const span = next - cur;
  const into = player.xp - cur;
  return {
    level,
    title: levelTitle(level),
    xp: player.xp,
    into,
    span,
    pct: span ? Math.round((into / span) * 100) : 100
  };
}

// ----- XP awarding -----
function addXp(amount) {
  const before = levelFromXp(player.xp);
  player.xp += amount;
  const after = levelFromXp(player.xp);
  savePlayerState();
  return { leveledUp: after > before, level: after };
}

// ----- Streak -----
function todayStr() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function touchStreak() {
  const today = todayStr();
  if (player.lastActiveDate === today) return;
  if (player.lastActiveDate) {
    const prev = new Date(player.lastActiveDate);
    const diffDays = Math.round((new Date(today) - prev) / 86400000);
    player.streak = diffDays === 1 ? player.streak + 1 : 1;
  } else {
    player.streak = 1;
  }
  player.lastActiveDate = today;
  savePlayerState();
}

// ----- Character -----
function setCharacter(id) {
  player.character = id;
  savePlayerState();
}

function getCharacter() {
  return CHARACTERS.find((c) => c.id === player.character) || null;
}

// ----- Notes -----
function markNoteRead(catId) {
  if (player.notesRead[catId]) return null;
  player.notesRead[catId] = true;
  savePlayerState();
  return addXp(5);
}

// ----- Flashcards -----
function markFlashcardSeen(fcId) {
  if (player.flashcardsSeen[fcId]) return null;
  player.flashcardsSeen[fcId] = true;
  savePlayerState();
  return addXp(2);
}

function setFlashcardLearning(fcId, stillLearning) {
  if (stillLearning) player.flashcardsLearning[fcId] = true;
  else delete player.flashcardsLearning[fcId];
  savePlayerState();
}

// ----- Quiz / mistakes -----
function recordQuizAnswer(questionId, correct) {
  touchStreak();
  if (correct) {
    delete player.mistakes[questionId];
  } else {
    player.mistakes[questionId] = true;
  }
  savePlayerState();
  return addXp(correct ? 10 : 2);
}

function addStreakBonusXp(amount) {
  return addXp(amount);
}

function getMistakeQuestions() {
  return QUIZ.filter((q) => player.mistakes[q.id]);
}

function mistakeCount() {
  return Object.keys(player.mistakes).length;
}

// ----- Stage progress (Adventure Map) -----
function recordStageResult(catId, pct) {
  const prevBest = player.stageBest[catId] || 0;
  if (pct > prevBest) player.stageBest[catId] = pct;
  if (pct >= 70) player.stageCleared[catId] = true;
  savePlayerState();
}

function isStageUnlocked(catId) {
  const idx = STAGE_ORDER.indexOf(catId);
  if (idx <= 0) return true;
  const prevCat = STAGE_ORDER[idx - 1];
  return !!player.stageCleared[prevCat];
}

function stageBestPct(catId) {
  return player.stageBest[catId] || 0;
}

function isStageCleared(catId) {
  return !!player.stageCleared[catId];
}

function allStagesCleared() {
  return STAGE_ORDER.every((c) => player.stageCleared[c]);
}

// ----- Reset -----
function resetPlayerState() {
  player = defaultPlayerState();
  savePlayerState();
}
