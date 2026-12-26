"use strict";

const settings = {
  width: 360,
  height: 640,
  ground: 588,
  birdX: 94,
  birdStart: 340,
  birdRadius: 11,
  gravity: 1500,
  flap: -360,
  obstaclesPerDifficultyStep: 10,
  gapReduction: 15,
  spacing: 225,
  firstObstacle: 375,
  obstacleWidth: 60,
  firstGapCenter: 340,
  minGapCenter: 180,
  maxGapCenter: 407,
  step: 1 / 120,
};

// Set the public game URL when the game is published.
const publicGameUrl = "https://skorokhodovma.github.io/FlappyBird/";
const maxBuild = document.documentElement.dataset.host === "max";
const communityUrls = {
  "suggest-idea": "https://forms.yandex.ru/u/6b26255a97a3770a3f1ea51c",
  "report-bug": "https://forms.yandex.ru/u/6b26275f974ab2fb41de97f5",
  "open-max-channel": "https://max.ru/join/YHy85Y-nIhaMbjEKeGM4InZQXGe9UjU6pgj3_PdMUJ8",
};

const difficulties = {
  easy: { speed: 120, speedIncrease: 7, gap: 175, minimumGap: 130, maxGapChange: 65, markdaReward: 1 },
  medium: { speed: 145, speedIncrease: 10, gap: 145, minimumGap: 100, maxGapChange: 85, markdaReward: 1 },
  hard: { speed: 175, speedIncrease: 13, gap: 125, minimumGap: 80, maxGapChange: 105, markdaReward: 2 },
};

const birdColors = {
  teal: { tail: "#2b535d", outline: "#22414d", body: "#74ddd0", belly: "#d1f6ce", wing: "#3b8d93", feather: "#5db7b3" },
  gold: { tail: "#7b4c30", outline: "#59352a", body: "#ffc16a", belly: "#fff0b9", wing: "#bf783f", feather: "#e79c4d" },
  berry: { tail: "#78384f", outline: "#522c48", body: "#f783a8", belly: "#ffe0e7", wing: "#a83c66", feather: "#d36186" },
  lavender: { tail: "#514379", outline: "#392951", body: "#b4a7fb", belly: "#eee4ff", wing: "#69599d", feather: "#9380d8" },
  blue: { tail: "#335985", outline: "#273b65", body: "#70b5fa", belly: "#e0f2ff", wing: "#3f75b4", feather: "#589add" },
  coral: { tail: "#93493f", outline: "#623536", body: "#f88d73", belly: "#ffe0c4", wing: "#b7544e", feather: "#de705e" },
  lime: { tail: "#526437", outline: "#3b4930", body: "#b9df70", belly: "#edf5c7", wing: "#758f43", feather: "#97b957" },
  cream: { tail: "#806c5d", outline: "#544749", body: "#f4e5ce", belly: "#fff8e8", wing: "#a88b73", feather: "#cfb199" },
  neon: { tail: "#6743a7", outline: "#352060", body: "#d75bff", belly: "#ffe5ff", wing: "#853ed1", feather: "#b959ec" },
  sunset: { tail: "#963729", outline: "#542539", body: "#ff6542", belly: "#ffd77b", wing: "#bb324f", feather: "#ec5256" },
  ice: { tail: "#376585", outline: "#243d60", body: "#bdeffa", belly: "#f4fbff", wing: "#5ea6cb", feather: "#83c8e8" },
  dragon: { tail: "#6d254c", outline: "#321c43", body: "#b34b7a", belly: "#ffd591", wing: "#6c3c96", feather: "#eb89a8" },
  legendary: { tail: "#a86b16", outline: "#6d4114", body: "#ffdb4a", belly: "#fff9c8", wing: "#e6a027", feather: "#fff09b" },
  jade: { tail: "#205945", outline: "#173d35", body: "#49cd82", belly: "#c8f6a5", wing: "#268b63", feather: "#3dac72" },
};

const skinGoals = {
  owl: { difficulty: "medium", score: 20 },
  goldScarf: { difficulty: "hard", score: 30 },
};
const birdSkins = ["classic", "aviator", "scarf", ...Object.keys(skinGoals)];

const rockPalettes = [
  { edge: "#482949", face: "#8c516e", shade: "#653956", rim: "#d08088" },
  { edge: "#184851", face: "#3d9392", shade: "#265f66", rim: "#8de1cf" },
  { edge: "#664328", face: "#bc813a", shade: "#8d552c", rim: "#ffd17c" },
  { edge: "#642d45", face: "#c24f59", shade: "#923648", rim: "#ff9e95" },
];

const landscapes = {
  canyon: {
    sky: ["#211e4d", "#69456c", "#bc6d7e", "#f29783"],
    moon: "#ffc6a3", glow: "#ffbb9e38", far: "#895b79", lit: "#ab7387", near: "#553958",
    ground: "#281f3d", rim: "#ed9b94", marks: "#5b3b55",
  },
  night: {
    sky: ["#091329", "#23205b", "#514584", "#8a628d"],
    moon: "#fbdfa9", glow: "#b6b6ff38", far: "#354276", lit: "#ffc86b", near: "#1a2445",
    ground: "#101a32", rim: "#c4abf4", marks: "#414976",
  },
  space: {
    sky: ["#080b26", "#21175b", "#542b83", "#8a568d"],
    moon: "#b2eaff", glow: "#68bdff38", far: "#433e81", lit: "#a093e8", near: "#191943",
    ground: "#171633", rim: "#a5c4ff", marks: "#43447d",
  },
  snow: {
    sky: ["#28375f", "#527fac", "#9fccdd", "#f2e8e9"],
    moon: "#fff0d8", glow: "#fff0d83b", far: "#6b8ba4", lit: "#ebf6fa", near: "#486c86",
    ground: "#344e68", rim: "#e8f8ff", marks: "#86aabf",
  },
};

const rhythmRules = {
  window: 0.13,
  gravity: 1000,
  course: { speed: 155, speedIncrease: 0, gap: 195, minimumGap: 195 },
};
const practiceCourse = { speed: 112, speedIncrease: 0, gap: 216, minimumGap: 216 };
const practiceExercises = {
  level: { offsets: [0], gaps: [216], objective: "practiceLevelGoal" },
  steps: { offsets: [0, -56, 44, -36, 54, 12], gaps: [180], objective: "practiceStepsGoal" },
  narrow: { offsets: [0, 0, 0], gaps: [216, 126, 216], objective: "practiceNarrowGoal" },
};
const practiceRewindFrames = Math.round(1 / settings.step) + 1;
const colorGoals = { ice: 10, jade: 10 };

const rhythmInterval = 60 / 116;
const visualChart = {
  duration: 56 * rhythmInterval,
  beats: Array.from({ length: 55 }, (_, index) => (index + 1) * rhythmInterval),
};
// Beat charts were measured from the bundled recordings with analyzeRhythm.
const bundledTracks = new Map(maxBuild ? [] : [
  ["eksponat", bundledTrack("eksponat.m4a", 4.40311865, 0.547, 52)],
  ["gaz", bundledTrack("gaz.mp3", 4.08797884, 0.4975, 57)],
  ["phoenix", bundledTrack("phoenix.mp3", 4.25067157, 0.521, 55)],
  ["doradura", bundledTrack("doradura.mp3", 4.48622492, 0.501, 57)],
]);

function bundledTrack(file, start, interval, count) {
  return {
    url: `audio/${file}`, start, duration: 29,
    beats: Array.from({ length: count }, (_, index) => (index + 1) * interval),
  };
}

const crashGravity = 1700;
const crashMinimumTime = 0.45;
const shakeDuration = 0.27;
const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

const game = document.querySelector(".game");
const music = document.querySelector("#flight-music");
const classicMusic = document.querySelector("#classic-music");
const classicTrack = document.querySelector("#classic-track");
const rhythmPicker = document.querySelector("#rhythm-picker");
const rhythmSong = document.querySelector("#rhythm-song");
const rhythmFile = document.querySelector("#rhythm-file");
const rhythmFileField = document.querySelector("#rhythm-file-field");
const rhythmFileStatus = document.querySelector("#rhythm-file-status");
const startRhythm = document.querySelector("#start-rhythm");
const closeRhythm = document.querySelector("#close-rhythm");
const importedTracks = new Map();
let trackDatabase;
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const menu = document.querySelector("#menu");
const endPanel = document.querySelector("#end-panel");
const settingsPanel = document.querySelector("#settings");
const skinsPanel = document.querySelector("#skins");
const shopPanel = document.querySelector("#shop");
const shopItems = document.querySelector("#shop-items");
const openShop = document.querySelector("#open-shop");
const closeShop = document.querySelector("#close-shop");
const balance = document.querySelector("#markda-balance");
const rewardNotices = document.querySelector("#reward-notices");
const markdaReward = document.querySelector("#markda-reward");
const skinOptions = Array.from(skinsPanel.querySelectorAll('input[name="skin"]'));
const colorOptions = skinsPanel.querySelectorAll('input[name="bird-color"]');
const play = document.querySelector("#play");
const playDaily = document.querySelector("#play-daily");
const playPractice = document.querySelector("#play-practice");
const practicePicker = document.querySelector("#practice-picker");
const practiceExercise = document.querySelector("#practice-exercise");
const practiceObjective = document.querySelector("#practice-objective");
const practiceSpeed = document.querySelector("#practice-speed");
const togglePracticeSpeed = document.querySelector("#toggle-practice-speed");
const startPractice = document.querySelector("#start-practice");
const closePractice = document.querySelector("#close-practice");
const practiceHint = document.querySelector("#practice-hint");
const repeatPractice = document.querySelector("#repeat-practice");
const leavePractice = document.querySelector("#leave-practice");
const openQuests = document.querySelector("#open-quests");
const closeQuests = document.querySelector("#close-quests");
const questsPanel = document.querySelector("#quests");
const questList = document.querySelector("#quest-list");
const collectionProgress = document.querySelectorAll("[data-progress]");
const playRhythm = document.querySelector("#play-rhythm");
const retry = document.querySelector("#retry");
const shareRecord = document.querySelector("#share-record");
const shareStatus = document.querySelector("#share-status");
const communityStatus = document.querySelector("#community-status");
const toMenu = document.querySelector("#to-menu");
const openSettings = document.querySelector("#open-settings");
const closeSettings = document.querySelector("#close-settings");
const openSkins = document.querySelector("#open-skins");
const closeSkins = document.querySelector("#close-skins");
const hud = document.querySelector(".hud");
const dailyHud = document.querySelector("#daily-hud");
const practiceHud = document.querySelector("#practice-hud");
const rhythmHud = document.querySelector("#rhythm-hud");
const beatLight = document.querySelector("#beat-light");
const rhythmCount = document.querySelector("#rhythm-count");
const endTitle = document.querySelector("#end-title");
const skinReward = document.querySelector("#skin-reward");
const scoreOutput = document.querySelector("#score");
const result = document.querySelector("#result");
const sound = document.querySelector("#sound");
const soundState = document.querySelector("#sound-state");
const volume = document.querySelector("#volume");
const volumeOutput = document.querySelector("#volume-value");
const difficultySelect = document.querySelector("#difficulty");
const languageSelect = document.querySelector("#language");
const bestOutput = document.querySelector("#best");
const resetBest = document.querySelector("#reset-best");

let state = "ready";
let rhythmMode = false;
let practiceMode = false;
const practiceHistory = [];
let dailyDate = "";
let runDate = "";
let dailySeed = 0;
const dailyBests = new Map();
let rhythmTrack = null;
let rhythmDuration = visualChart.duration;
let rhythmBeats = visualChart.beats;
let usingRhythmAudio = false;
let pendingImport = "";
let importVersion = 0;
let importError = "";
let rhythmFlaps = 0;
const claimedBeats = new Set();
let birdY = settings.birdStart;
let velocity = 0;
let time = 0;
let score = 0;
let runMarkda = 0;
let earnedSkin = "";
let obstacles = [];
let lastGapCenter = settings.firstGapCenter;
let restartAt = 0;
let crashAt = 0;
let impact = null;
let best = loadBest();
let wallet = loadWallet();
let walletMemoryOnly = false;
const preferences = loadPreferences();
let course = difficulties[preferences.difficulty];
let audio;
let soundGain;
let nextObstacle = 0;
let obstacleCues = [];
let distance = 0;
let previousFrame;
let remainingTime = 0;

function loadBest(key = "mark-flap-best") {
  try {
    const saved = Number(localStorage.getItem(key));
    return Number.isSafeInteger(saved) && saved > 0 ? saved : 0;
  } catch {
    return 0;
  }
}

function loadPreferences() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem("mark-flap-preferences"));
  } catch {
    saved = null;
  }
  const unlockedSkins = Array.isArray(saved?.unlockedSkins)
    ? Object.keys(skinGoals).filter(skin => saved.unlockedSkins.includes(skin)) : [];
  const canUseSkin = birdSkins.includes(saved?.skin) &&
    (!Object.hasOwn(skinGoals, saved.skin) || unlockedSkins.includes(saved.skin));
  return {
    volume: Number.isInteger(saved?.volume) && saved.volume >= 0 && saved.volume <= 100 ? saved.volume : 100,
    muted: saved?.muted === true,
    classicMusic: saved?.classicMusic !== false,
    practiceExercise: Object.hasOwn(practiceExercises, saved?.practiceExercise) ? saved.practiceExercise : "level",
    practiceSpeed: saved?.practiceSpeed === 0.75 ? 0.75 : 1,
    classicTrack: typeof saved?.classicTrack === "string" ? saved.classicTrack : "loop",
    difficulty: Object.hasOwn(difficulties, saved?.difficulty) ? saved.difficulty : "medium",
    color: Object.hasOwn(birdColors, saved?.color) &&
      (!Object.hasOwn(shopCatalog, saved.color) || wallet.owned.includes(saved.color)) ? saved.color : "teal",
    accessory: wallet.owned.includes(saved?.accessory) && shopCatalog[saved.accessory]?.type === "accessory"
      ? saved.accessory : "",
    theme: wallet.owned.includes(saved?.theme) && shopCatalog[saved.theme]?.type === "theme" ? saved.theme : "",
    trail: wallet.owned.includes(saved?.trail) && shopCatalog[saved.trail]?.type === "trail" ? saved.trail : "",
    skin: canUseSkin ? saved.skin : "classic",
    unlockedSkins,
    language: Object.hasOwn(languages, saved?.language) ? saved.language : "ru",
  };
}

function saveLocal(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // The current page retains the value when storage is unavailable.
  }
}

function savePreferences() {
  saveLocal("mark-flap-preferences", JSON.stringify(preferences));
}

function currentVolume() {
  return preferences.muted ? 0 : preferences.volume;
}

function syncVolume() {
  const level = currentVolume();
  const strings = languages[preferences.language];
  sound.setAttribute("aria-pressed", level > 0);
  soundState.textContent = level > 0 ? strings.soundOn : strings.soundOff;
  volume.value = level;
  volumeOutput.value = `${level}%`;
  music.volume = level / 100 * (rhythmMode ? 0.82 : 0.45);
  if (soundGain) soundGain.gain.value = level / 100;
}

function applyLanguage() {
  const strings = languages[preferences.language];
  const fullTitle = `${strings.title} ${strings.credit}`;
  document.documentElement.lang = preferences.language;
  document.title = fullTitle;
  game.setAttribute("aria-label", fullTitle);
  for (const node of document.querySelectorAll("[data-text]")) {
    node.textContent = strings[node.dataset.text];
  }
  for (const node of document.querySelectorAll("[data-label]")) {
    const label = strings[node.dataset.label];
    node.setAttribute("aria-label", label);
    if (node.hasAttribute("title")) node.title = label;
  }
  syncVolume();
  syncRhythmPicker();
  syncPracticeOptions();
  syncWallet();
  if (state === "shop") renderShop();
  if (state === "quests") renderQuests();
}

function syncRecord() {
  bestOutput.value = best;
  resetBest.disabled = best === 0;
}

function showMenu(focusTarget) {
  gameAnalytics.finish("menu");
  hud.hidden = true;
  state = "ready";
  rhythmMode = false;
  practiceMode = false;
  practicePicker.hidden = true;
  practiceHint.hidden = true;
  practiceHistory.length = 0;
  dailyDate = "";
  rewardNotices.replaceChildren();
  music.pause();
  rhythmPicker.hidden = true;
  birdY = settings.birdStart;
  distance = 0;
  impact = null;
  obstacles = [];
  endPanel.hidden = true;
  settingsPanel.hidden = true;
  skinsPanel.hidden = true;
  shopPanel.hidden = true;
  questsPanel.hidden = true;
  menu.hidden = false;
  communityStatus.hidden = true;
  focusTarget.focus();
}

function syncRhythmPicker() {
  const key = rhythmSong.value;
  const strings = languages[preferences.language];
  const track = getTrack(key);
  rhythmFileField.hidden = key === "visual" || bundledTracks.has(key);
  startRhythm.disabled = key !== "visual" && (!track || pendingImport === key);
  rhythmFile.disabled = pendingImport === key;
  rhythmFileStatus.value = pendingImport === key ? strings.audioAnalyzing
    : importError === key ? strings.audioError
    : track && !track.saved ? `${track.name} · ${strings.audioUnsaved}`
    : track?.name ?? strings.audioLocal;
}

function getTrack(key) {
  return importedTracks.get(key) ?? bundledTracks.get(key);
}

function syncWallet() {
  balance.value = wallet.balance;
  const strings = languages[preferences.language];
  const holidayCount = wallet.owned.includes("santa") ? 30 : Math.min(30, wallet.progress.santa ?? 0);
  document.querySelector("#holiday-offer").textContent = strings[wallet.owned.includes("santa") ? "holidayUnlocked" : "holidayOffer"];
  document.querySelector("#holiday-progress").value = holidayCount;
  document.querySelector("#holiday-progress").setAttribute("aria-label", strings.santaGoal);
  document.querySelector("#holiday-count").textContent = holidayCount + " / 30";
  document.querySelector(".holiday-banner").classList.toggle("holiday-complete", wallet.owned.includes("santa"));
  const days = activeDays(wallet);
  const rank = rankDays.filter(day => days >= day).length - 1;
  const collected = wallet.owned.length + preferences.unlockedSkins.length;
  const total = Object.keys(shopCatalog).length + Object.keys(skinGoals).length;
  const progress = `${strings.rankNames[rank]} · ${strings.activeDays}: ${days} · ${days * 10} XP`;
  document.querySelector("#player-progress").textContent = progress;
  document.querySelector("#shop-progress").textContent = `${strings.collection}: ${collected}/${total} (${Math.round(100 * collected / total)}%) · ${progress}`;
  document.querySelector("#collection-total").textContent = `${strings.collection}: ${collected}/${total} (${Math.round(100 * collected / total)}%)`;
  for (const option of colorOptions) {
    option.hidden = Object.hasOwn(shopCatalog, option.value) && !wallet.owned.includes(option.value);
    option.checked = option.value === preferences.color;
  }
  for (const output of collectionProgress) {
    const id = output.dataset.progress;
    const target = skinGoals[id]?.score ?? colorGoals[id];
    const unlocked = preferences.unlockedSkins.includes(id) || wallet.owned.includes(id);
    output.value = `${unlocked ? target : wallet.progress[id] ?? 0} / ${target}`;
  }
}

function changeWallet(change) {
  if (!walletMemoryOnly) wallet = loadWallet(wallet);
  const changed = change(wallet);
  if (changed && !walletMemoryOnly) {
    try {
      localStorage.setItem(walletKey, JSON.stringify(wallet));
    } catch {
      walletMemoryOnly = true;
    }
  }
  syncWallet();
  return changed;
}

function useShopItem(id) {
  const item = shopCatalog[id];
  if (!wallet.owned.includes(id) && !changeWallet(current => buyShopItem(current, id))) {
    renderShop();
    return;
  }
  preferences[item.type] = item.type !== "color" && preferences[item.type] === id ? "" : id;
  savePreferences();
  syncWallet();
  renderShop();
  const button = shopItems.querySelector(`button[data-shop-item="${id}"]`);
  (button && !button.disabled ? button : closeShop).focus();
}

function renderShop() {
  const strings = languages[preferences.language];
  const preview = document.querySelector("#shop-preview");
  const previewContext = preview.getContext("2d");
  previewContext.clearRect(0, 0, preview.width, preview.height);
  paintBird(previewContext, 180, 90, 2.4, -0.12, 0.15);
  preview.setAttribute("aria-label", strings.birdPreview);
  shopItems.replaceChildren();
  for (const [type, label] of [["color", "colorGroup"], ["accessory", "accessoryGroup"], ["theme", "themeGroup"], ["trail", "trailGroup"]]) {
    const section = document.createElement("section");
    section.className = "shop-group";
    const heading = document.createElement("h3");
    heading.textContent = strings[label];
    section.append(heading);
    for (const [id, item] of Object.entries(shopCatalog)) {
      if (item.type !== type) continue;
      const row = document.createElement("div");
      row.className = "shop-item";
      const text = document.createElement("p");
      text.textContent = strings[id];
      const owned = wallet.owned.includes(id);
      if (item.goal && !owned) {
        const goal = document.createElement("small");
        goal.textContent = `${strings[item.goal]} · ${wallet.progress[id] ?? 0} / ${item.target ?? colorGoals[id]}`;
        text.append(goal);
      }
      if (!owned && item.day) {
        const unlock = document.createElement("small");
        unlock.textContent = item.achievement ? strings[item.achievement] : `${strings.unlockDay} ${item.day}`;
        text.append(unlock);
        if (["rainbow", "diamond", "space", "dragon", "legendary"].includes(id)) {
          const hint = document.createElement("small");
          hint.textContent = strings[id + "Hint"];
          text.append(hint);
        }
      }
      const equipped = preferences[type] === id;
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.shopItem = id;
      button.textContent = owned
        ? equipped ? strings[type === "color" ? "equipped" : "unequip"] : strings.equip
        : !item.price ? strings.skinLocked : `${strings.buy} · ${item.price}`;
      button.setAttribute("aria-label", `${strings[id]} — ${button.textContent}`);
      button.disabled = owned ? equipped && type === "color" : !canBuyShopItem(wallet, id);
      button.addEventListener("click", () => useShopItem(id));
      row.append(text, button);
      section.append(row);
    }
    shopItems.append(section);
  }
}

function todayUtc() {
  return new Date().toISOString().slice(0, 10);
}

function appendProgressCard(titleText, value, target, statusText) {
  const card = document.createElement("section");
  card.className = "quest-card";
  const title = document.createElement("p");
  title.textContent = titleText;
  const progress = document.createElement("progress");
  progress.max = target;
  progress.value = Math.min(value, target);
  progress.setAttribute("aria-label", titleText);
  const status = document.createElement("small");
  status.textContent = statusText;
  card.append(title, progress, status);
  questList.append(card);
}

function renderQuests() {
  const strings = languages[preferences.language];
  const day = todayUtc();
  questList.replaceChildren();
  const hint = document.createElement("small");
  hint.textContent = strings.activeDayHint;
  questList.append(hint);
  const days = activeDays(wallet);
  const next = rankDays.find(target => target > days);
  appendProgressCard(strings.rankNames[rankDays.filter(target => days >= target).length - 1],
    days, next ?? 30, `${strings.activeDays}: ${days} · ${days * 10} XP · ${strings.progressGoal} 30`);
  for (const mode of Object.keys(dailyQuests)) {
    const quest = dailyQuest(mode, day);
    const value = questValue(wallet, mode, day);
    const earned = wallet.rewards[`${day}:${mode}`] ?? 0;
    const complete = Boolean(wallet.rewards[`${day}:quest-${mode}`]);
    appendProgressCard(strings[quest.label], value, quest.target,
      `${complete ? strings.questComplete : Math.min(value, quest.target) + " / " + quest.target} · +1 ${strings.markda} · ${strings.dailyEarnings} ${earned}/5`);
  }
  const weekly = weeklyQuest(wallet, day);
  appendProgressCard(`${strings.weeklyQuest} · ${strings[weekly.label]}`, weekly.value, weekly.target,
    `${Math.min(weekly.value, weekly.target)} / ${weekly.target} · +${weekly.reward} ${strings.markda}`);
  const heading = document.createElement("h3");
  heading.textContent = strings.achievements;
  questList.append(heading);
  const achievements = [...playerAchievements(wallet), { label: "achievementLegend", value: wallet.owned.length + preferences.unlockedSkins.length, target: Object.keys(shopCatalog).length + Object.keys(skinGoals).length }];
  for (const achievement of achievements) {
    appendProgressCard(strings[achievement.label], achievement.value, achievement.target,
      achievement.value >= achievement.target ? strings.questComplete : `${achievement.value} / ${achievement.target}`);
  }
}

function showRewardNotice(message, kind) {
  const notice = document.createElement("div");
  notice.className = "reward-notice";
  notice.dataset.kind = kind;
  notice.textContent = message;
  rewardNotices.append(notice);
  setTimeout(() => notice.remove(), kind === "achievement" ? 3200 : 1800);
}

function rewardPass() {
  if (rhythmMode || practiceMode) return;
  let amount = 0;
  let unlocked = false;
  let questAmount = 0;
  let santaUnlocked = false;
  const reward = dailyDate ? "jade" : "ice";
  const day = runDate;
  const mode = dailyDate ? "daily" : "classic";
  changeWallet(current => {
    const cumulative = (current.days[day]?.[mode] ?? 0) + 1;
    const markda = dailyDate ? (cumulative <= 5 ? 1 : 0)
      : cumulative % 5 === 0 ? course.markdaReward : 0;
    const hadSanta = current.owned.includes("santa");
    const result = updateProgression(current, mode, day, score, markda, !dailyDate && score > best);
    santaUnlocked = !hadSanta && current.owned.includes("santa");
    amount = result.amount;
    questAmount = result.questAmount + result.weeklyAmount;
    runMarkda += amount + questAmount;
    let progress = recordProgress(current, reward, score, colorGoals[reward]);
    if (!dailyDate) {
      for (const [skin, goal] of Object.entries(skinGoals)) {
        if (course === difficulties[goal.difficulty]) {
          progress = recordProgress(current, skin, score, goal.score) || progress;
        }
      }
    }
    unlocked = score >= colorGoals[reward] && !current.owned.includes(reward);
    if (unlocked) current.owned.push(reward);
    return true;
  });
  const strings = languages[preferences.language];
  if (santaUnlocked) {
    earnedSkin = "santa";
    showRewardNotice(`${strings.skinUnlocked} — ${strings.santa}`, "achievement");
  }
  if (amount) showRewardNotice(`+${amount} ${strings.markda}`, "markda");
  if (questAmount) showRewardNotice(`${strings.questComplete} · +${questAmount} ${strings.markda}`, "achievement");
  if (unlocked) showRewardNotice(`${strings.colorUnlocked} — ${strings[reward]}`, "achievement");
}

function accessTrackStore(mode, operation) {
  trackDatabase ??= new Promise((resolve, reject) => {
    const open = indexedDB.open("mark-flap-audio", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("tracks", { keyPath: "key" });
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });
  return trackDatabase.then(database => new Promise((resolve, reject) => {
    const transaction = database.transaction("tracks", mode);
    const request = operation(transaction.objectStore("tracks"));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error);
  }));
}

function setImportedTrack(record, saved) {
  const { key, file, name, start, duration, beats } = record;
  const url = URL.createObjectURL(file);
  const previous = importedTracks.get(key);
  if (previous) URL.revokeObjectURL(previous.url);
  const track = { url, name, start, duration, beats, saved };
  importedTracks.set(key, track);
  syncClassicTrack();
  return track;
}

async function restoreTracks() {
  try {
    const records = await accessTrackStore("readonly", store => store.getAll());
    for (const record of records) {
      if (record.key !== "znak" && !importedTracks.has(record.key)) setImportedTrack(record, true);
    }
    syncRhythmPicker();
  } catch {
    // Tracks can still be used for the current visit when browser storage is unavailable.
  }
}

function syncClassicTrack() {
  for (const option of classicTrack.options) {
    option.disabled = option.value !== "loop" && !getTrack(option.value);
  }
  classicTrack.value = getTrack(preferences.classicTrack) ? preferences.classicTrack : "loop";
  classicTrack.disabled = !preferences.classicMusic;
}

async function importRhythmFile(file) {
  const key = rhythmSong.value;
  if (!file || key === "visual") return;
  const version = ++importVersion;
  pendingImport = key;
  importError = "";
  syncRhythmPicker();
  let decoder;
  try {
    if (file.size > 32 * 1024 * 1024 || !window.AudioContext) throw new Error("Audio unavailable");
    decoder = new AudioContext();
    const buffer = await decoder.decodeAudioData(await file.arrayBuffer());
    const chart = analyzeRhythm(buffer);
    if (version !== importVersion) return;
    const record = { ...chart, key, file, name: file.name };
    const track = setImportedTrack(record, false);
    try {
      await accessTrackStore("readwrite", store => store.put(record));
      track.saved = true;
    } catch {
      // Keep the in-memory track and show the storage error under the file picker.
    }
  } catch {
    if (version === importVersion) importError = key;
  } finally {
    if (decoder) decoder.close().catch(() => {});
    if (version === importVersion) {
      pendingImport = "";
      syncRhythmPicker();
    }
  }
}

function startMusic(resume = false) {
  if (maxBuild && !rhythmMode) return;
  const track = rhythmMode ? rhythmTrack : null;
  if (rhythmMode ? !track : !preferences.classicMusic) return;
  const song = rhythmMode ? track : getTrack(preferences.classicTrack);
  const source = song?.url ?? "audio/classic-loop.wav";
  if (!resume) {
    if (music.getAttribute("src") !== source) music.src = source;
    music.currentTime = track?.start ?? 0;
  }
  music.loop = !rhythmMode;
  syncVolume();
  const run = obstacles;
  music.play().catch(() => {
    if (state === "playing" && obstacles === run && !document.hidden) usingRhythmAudio = false;
  });
}

function tone(start, end, duration, shape = "sine", loudness = 0.075) {
  if (!currentVolume() || audio?.state !== "running") return;
  const now = audio.currentTime;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = shape;
  oscillator.frequency.setValueAtTime(start, now);
  oscillator.frequency.exponentialRampToValueAtTime(end, now + duration);
  gain.gain.setValueAtTime(loudness, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  oscillator.connect(gain).connect(soundGain);
  oscillator.start(now);
  oscillator.stop(now + duration);
}

function resumeAudio() {
  if (!audio) {
    audio = new AudioContext();
    soundGain = audio.createGain();
    soundGain.connect(audio.destination);
    syncVolume();
  }
  return audio.state === "running" ? null : audio.resume();
}

async function playJump() {
  if (!currentVolume() || !window.AudioContext) return;
  const run = obstacles;
  try {
    const pending = resumeAudio();
    if (pending) await pending;
  } catch {
    return;
  }
  if (state === "playing" && obstacles === run) tone(280, 520, 0.1, "triangle");
}

function act() {
  if (state === "settings" || state === "skins" || state === "shop" || state === "quests" ||
      state === "rhythmPicker" || state === "practicePicker" || state === "crashing") return;
  if (state === "ended" && time < restartAt) return;
  if (state === "ended" && practiceMode && practiceHistory.length) {
    repeatCheckpoint();
    return;
  }
  if (state !== "playing") start();
  if (rhythmMode) rhythmFlap();
  else velocity = settings.flap;
  playJump();
}

function rhythmFlap() {
  const now = time;
  velocity = -250;
  if (usingRhythmAudio && (music.readyState < 2 || music.seeking)) return;
  rhythmFlaps++;
  let beat = -1;
  let error = rhythmRules.window;
  for (const [index, cue] of rhythmBeats.entries()) {
    const delta = Math.abs(cue - now);
    if (delta <= error) {
      beat = index;
      error = delta;
    }
  }
  if (beat < 0 || claimedBeats.has(beat)) return;
  claimedBeats.add(beat);
  rhythmCount.value = `${claimedBeats.size} / ${rhythmBeats.length}`;
  const next = rhythmBeats[beat + 1] ?? rhythmDuration;
  const period = next - rhythmBeats[beat];
  const correction = (birdY - settings.birdStart) * 1.1;
  velocity = -Math.min(460, Math.max(130, rhythmRules.gravity * (period + settings.step) / 2 + correction));
}

function spawnObstacles() {
  if (rhythmMode) {
    while (nextObstacle < obstacleCues.length && time >= obstacleCues[nextObstacle]) {
      addObstacle(settings.width, ++nextObstacle);
    }
    return;
  }
  const last = obstacles.at(-1);
  if (last.x + settings.spacing <= settings.width) {
    addObstacle(last.x + settings.spacing, last.number + 1);
  }
}

function start(useRhythm = rhythmMode, useDaily = Boolean(dailyDate), usePractice = practiceMode) {
  music.pause();
  state = "playing";
  rhythmMode = useRhythm;
  runDate = todayUtc();
  dailyDate = useDaily && !rhythmMode ? runDate : "";
  practiceMode = usePractice && !rhythmMode && !dailyDate;
  gameAnalytics.start(rhythmMode ? "rhythm" : dailyDate ? "daily" : practiceMode ? "practice" : "classic");
  practiceHistory.length = 0;
  practiceHint.hidden = true;
  if (dailyDate) dailySeed = Number(dailyDate.replaceAll("-", ""));
  rhythmDuration = (rhythmMode && rhythmTrack ? rhythmTrack : visualChart).duration;
  rhythmBeats = (rhythmMode && rhythmTrack ? rhythmTrack : visualChart).beats;
  usingRhythmAudio = Boolean(rhythmMode && rhythmTrack);
  nextObstacle = 0;
  rhythmFlaps = 0;
  claimedBeats.clear();
  course = rhythmMode ? rhythmRules.course : practiceMode ? practiceCourse
    : dailyDate ? difficulties.medium : difficulties[preferences.difficulty];
  const approachTime = (settings.width + settings.obstacleWidth - settings.birdX + settings.birdRadius) / course.speed;
  obstacleCues = rhythmBeats.filter((cue, index) => index % 4 === 0 &&
    (!rhythmMode || cue + approachTime <= rhythmDuration));
  birdY = settings.birdStart;
  velocity = rhythmMode ? -250 : 0;
  time = 0;
  distance = 0;
  impact = null;
  score = 0;
  runMarkda = 0;
  rewardNotices.replaceChildren();
  earnedSkin = "";
  scoreOutput.value = score;
  lastGapCenter = settings.firstGapCenter;
  obstacles = rhythmMode || dailyDate || practiceMode ? [] : [{
    number: 1, x: settings.firstObstacle, center: lastGapCenter, gap: course.gap, passed: false,
  }];
  if (dailyDate || practiceMode) addObstacle(settings.firstObstacle, 1);
  menu.hidden = true;
  rhythmPicker.hidden = true;
  practicePicker.hidden = true;
  endPanel.hidden = true;
  hud.hidden = false;
  rhythmHud.hidden = !rhythmMode;
  dailyHud.hidden = !dailyDate;
  practiceHud.hidden = !practiceMode;
  if (rhythmMode) rhythmCount.value = `0 / ${rhythmBeats.length}`;
  startMusic();
}

function finish(completed = false, contact = null) {
  gameAnalytics.finish(completed ? "completed" : "collision");
  music.pause();
  impact = contact && { ...contact, at: time };
  if (dailyDate && score > loadDailyBest(dailyDate)) {
    dailyBests.set(dailyDate, score);
    saveLocal(`mark-flap-daily-${dailyDate}`, score);
  } else if (!dailyDate && !rhythmMode && !practiceMode && score > best) {
    best = score;
    saveLocal("mark-flap-best", best);
    syncRecord();
  }
  hud.hidden = true;
  if (completed) {
    showResults(true);
    return;
  }
  state = "crashing";
  if (practiceMode && contact) showPracticeHint(contact);
  crashAt = time;
  velocity = Math.max(velocity, 100);
  tone(165, 46, 0.32, "sawtooth", 0.23);
}

function showResults(completed) {
  state = "ended";
  restartAt = completed ? time + 0.25 : time;
  const strings = languages[preferences.language];
  retry.textContent = practiceMode && practiceHistory.length ? strings.retryCheckpoint : strings.retry;
  endTitle.textContent = completed ? strings.courseCleared : strings.flightOver;
  const accuracy = Math.round(100 * claimedBeats.size / Math.max(rhythmBeats.length, rhythmFlaps));
  const medalScore = rhythmMode ? (completed ? accuracy : 0) : practiceMode ? 0 : score;
  const [bronze, silver, gold, platinum] = rhythmMode ? [55, 70, 85, 95] : [10, 20, 30, 40];
  const medal = medalScore >= platinum ? strings.platinum
    : medalScore >= gold ? strings.gold
    : medalScore >= silver ? strings.silver
    : medalScore >= bronze ? strings.bronze
    : "";
  if (rhythmMode && completed && medal) {
    const day = runDate;
    const target = medalScore >= platinum ? 5 : medalScore >= gold ? 4 : medalScore >= silver ? 2 : 1;
    let questAmount = 0;
    changeWallet(current => {
      const medalRank = medalScore >= platinum ? 4 : medalScore >= gold ? 3 : medalScore >= silver ? 2 : 1;
      const due = Math.max(0, target - (current.rewards[`${day}:rhythm`] ?? 0));
      const reward = updateProgression(current, "rhythm", day, medalRank, due);
      questAmount = reward.questAmount + reward.weeklyAmount;
      runMarkda += reward.amount + questAmount;
      return true;
    });
    if (questAmount) showRewardNotice(`${strings.questComplete} · +${questAmount} ${strings.markda}`, "achievement");
  }
  const details = rhythmMode
    ? [`${strings.rhythmHits} ${claimedBeats.size} / ${rhythmBeats.length}`, `${accuracy}%`]
    : dailyDate
      ? [dailyDate, `${strings.score} ${score}`, `${strings.dailyBest} ${loadDailyBest(dailyDate)}`]
      : practiceMode ? [strings.practice, `${strings.score} ${score}`]
        : [`${strings.score} ${score}`, `${strings.best} ${best}`];
  result.textContent = [...details, medal].filter(Boolean).join(" · ");
  shareRecord.hidden = practiceMode || rhythmMode;
  shareStatus.hidden = true;
  skinReward.hidden = !earnedSkin;
  skinReward.textContent = earnedSkin ? `${strings.skinUnlocked} — ${strings[earnedSkin]}` : "";
  markdaReward.hidden = !runMarkda;
  markdaReward.textContent = runMarkda ? `+${runMarkda} ${strings.markda}` : "";
  endPanel.hidden = false;
}

function loadDailyBest(date) {
  return Math.max(dailyBests.get(date) ?? 0, loadBest(`mark-flap-daily-${date}`));
}

// Mulberry32 uses integer operations so the date produces the same route across browsers.
function nextDailyRandom() {
  dailySeed = (dailySeed + 0x6d2b79f5) >>> 0;
  let value = Math.imul(dailySeed ^ dailySeed >>> 15, dailySeed | 1);
  value ^= value + Math.imul(value ^ value >>> 7, value | 61);
  return ((value ^ value >>> 14) >>> 0) / 4294967296;
}

function addObstacle(x, number) {
  if (practiceMode) {
    const exercise = practiceExercises[preferences.practiceExercise];
    const index = number - 1;
    const center = settings.birdStart + exercise.offsets[index % exercise.offsets.length];
    const gap = exercise.gaps[index % exercise.gaps.length];
    obstacles.push({ number, x, center, gap, passed: false });
    return;
  }
  if (rhythmMode) {
    const center = settings.birdStart + [0, 14, -12, 7][(number - 1) % 4];
    obstacles.push({ number, x, center, gap: course.gap, passed: false });
    return;
  }
  const low = Math.max(settings.minGapCenter, lastGapCenter - course.maxGapChange);
  const high = Math.min(settings.maxGapCenter, lastGapCenter + course.maxGapChange);
  const random = dailyDate ? nextDailyRandom() : Math.random();
  lastGapCenter = low + random * (high - low);
  const difficultyStep = Math.floor((number - 1) / settings.obstaclesPerDifficultyStep);
  const gap = Math.max(course.minimumGap, course.gap - difficultyStep * settings.gapReduction);
  obstacles.push({ number, x, center: lastGapCenter, gap, passed: false });
}

function rockContact(x, edge, top) {
  const nearestX = Math.max(x, Math.min(settings.birdX, x + settings.obstacleWidth));
  const nearestY = top ? Math.min(birdY, edge) : Math.max(birdY, edge);
  if ((settings.birdX - nearestX) ** 2 + (birdY - nearestY) ** 2 <= settings.birdRadius ** 2) {
    return { x: nearestX, y: nearestY, side: top ? "top" : "bottom" };
  }
  return null;
}

function unlockEarnedSkin() {
  if (rhythmMode || dailyDate || practiceMode) return;
  for (const [skin, goal] of Object.entries(skinGoals)) {
    if (course !== difficulties[goal.difficulty] || score < goal.score ||
        preferences.unlockedSkins.includes(skin)) continue;
    preferences.unlockedSkins.push(skin);
    earnedSkin = skin;
    savePreferences();
    syncSkinOptions();
    syncWallet();
    const strings = languages[preferences.language];
    showRewardNotice(`${strings.skinUnlocked} — ${strings[skin]}`, "achievement");
  }
}

function updateObstacles(travel) {
  for (const obstacle of obstacles) {
    obstacle.x -= travel;
    const contact = rockContact(obstacle.x, obstacle.center - obstacle.gap / 2, true) ??
      rockContact(obstacle.x, obstacle.center + obstacle.gap / 2, false);
    if (contact) {
      finish(false, contact);
      return;
    }
  }
  for (const obstacle of obstacles) {
    if (!obstacle.passed && obstacle.x + settings.obstacleWidth < settings.birdX - settings.birdRadius) {
      obstacle.passed = true;
      scoreOutput.value = ++score;
      rewardPass();
      unlockEarnedSkin();
    }
  }
  if (obstacles.length && obstacles[0].x + settings.obstacleWidth < 0) obstacles.shift();
}

function update() {
  if (practiceMode && state === "playing") rememberPracticeFrame();
  time += settings.step;
  if (state === "crashing") {
    velocity += crashGravity * settings.step;
    const groundY = settings.ground - settings.birdRadius;
    birdY = Math.min(groundY, birdY + velocity * settings.step);
    if (birdY === groundY && time - crashAt >= crashMinimumTime) showResults(false);
    return;
  }
  if (state !== "playing") return;
  velocity += (rhythmMode ? rhythmRules.gravity : settings.gravity) * settings.step;
  birdY += velocity * settings.step;
  const difficulty = Math.floor(score / settings.obstaclesPerDifficultyStep);
  const travel = (course.speed + difficulty * course.speedIncrease) * settings.step;
  distance += travel;
  if (birdY < settings.birdRadius) {
    birdY = settings.birdRadius;
    velocity = Math.max(0, velocity);
  }
  if (birdY + settings.birdRadius >= settings.ground) {
    birdY = settings.ground - settings.birdRadius;
    velocity = 0;
    const firstObstacle = obstacles[0];
    const beforeFirstObstacle = score === 0 && (!firstObstacle ||
      (firstObstacle.number === 1 && firstObstacle.x - travel > settings.birdX + settings.birdRadius));
    if (!beforeFirstObstacle) {
      finish(false, { x: settings.birdX, y: settings.ground, side: "ground" });
      return;
    }
  }
  updateObstacles(travel);
  if (state === "playing") spawnObstacles();
}

function ellipse(x, y, rx, ry, angle, color, ctx = canvas.getContext("2d")) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
  ctx.fill();
}

function polygon(color, points, ctx = canvas.getContext("2d")) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.closePath();
  ctx.fill();
}

function drawCity(view) {
  for (let index = 0; index < 9; index++) {
    const x = index * 52 - (distance * 0.23 % 52) - 15;
    const y = 437 + [39, 0, 75, 21, 59][index % 5];
    ctx.fillStyle = index % 2 ? view.far : view.near;
    ctx.fillRect(x, y, 46, settings.ground - y);
    ctx.fillStyle = view.lit;
    for (let windowY = y + 14; windowY < settings.ground - 10; windowY += 15) {
      ctx.fillRect(x + 8, windowY, 5, 5);
      ctx.fillRect(x + 26, windowY - 3, 5, 5);
    }
  }
}

function drawSnowMountains() {
  const { width, ground } = settings;
  for (let layer = 0; layer < 2; layer++) {
    const spacing = layer ? 184 : 156;
    const drift = distance * (layer ? .12 : .055) % spacing;
    for (let i = -1; i < 4; i++) {
      const x = i * spacing - drift;
      const peak = (layer ? 330 : 245) + [20, -35, 7, -13][(i + 4) % 4];
      const summit = x + spacing * .52;
      polygon(layer ? '#789fb8' : '#a6c5d8', [[x - 55, ground], [summit, peak], [x + spacing + 65, ground]]);
      polygon(layer ? '#547f9e' : '#87aec8', [[summit, peak], [summit + 22, peak + 105], [x + spacing + 65, ground], [summit + 10, ground]]);
      polygon('#f4fbff', [[summit - 43, peak + 89], [summit, peak], [summit + 48, peak + 91], [summit + 23, peak + 72], [summit + 12, peak + 87], [summit - 3, peak + 52], [summit - 20, peak + 80]]);
    }
  }
  ellipse(65, ground + 33, 155, 68, -.06, '#d2e7f2');
  ellipse(width - 25, ground + 37, 190, 65, .08, '#eff9ff');
}

function drawLandscape(view) {
  const { width, height, ground } = settings;
  const sky = ctx.createLinearGradient(0, 0, 0, ground);
  for (const [index, stop] of [0, 0.43, 0.77, 1].entries()) {
    sky.addColorStop(stop, view.sky[index]);
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  for (let index = 0; index < 39; index++) {
    const x = (index * 83 + 27) % width;
    const y = (index * index * 17 + index * 3 + 23) % 285;
    const radius = index % 7 === 0 ? 1.5 : 0.7;
    ellipse(x, y, radius, radius, 0, "#ffe4c5a8");
  }
  ellipse(267, 369, 50, 50, 0, view.glow);
  ellipse(267, 369, 40, 40, 0, view.moon);
  if (preferences.theme === "night") {
    drawCity(view);
    return;
  }
  if (view === landscapes.snow) {
    drawSnowMountains();
    return;
  }
  for (let index = 0; index < 5; index++) {
    const x = index * 108 - (distance * 0.14 % 108) - 43;
    const peak = 429 + [12, -11, 3][index % 3];
    polygon(view.far, [[x - 20, ground], [x + 43, peak], [x + 71, peak + 27],
      [x + 91, peak + 13], [x + 170, ground]]);
    polygon(view.lit, [[x - 20, ground], [x + 43, peak], [x + 24, peak + 47],
      [x + 51, peak + 78], [x + 44, ground]]);
  }
  for (let index = 0; index < 5; index++) {
    const x = index * 101 - (distance * 0.28 % 101) - 30;
    polygon(view.near, [[x - 50, ground], [x + 37, 502], [x + 52, 496],
      [x + 102, 529], [x + 151, ground]]);
  }
}

function drawRock(x, edge, top, palette) {
  const width = settings.obstacleWidth;
  ctx.save();
  ctx.translate(x, edge);
  if (top) ctx.scale(1, -1);
  const rock = ctx.createLinearGradient(0, 0, width, 0);
  rock.addColorStop(0, palette.edge);
  rock.addColorStop(0.24, palette.face);
  rock.addColorStop(0.64, palette.shade);
  rock.addColorStop(1, "#342240");
  polygon(rock, [[0, 17], [8, 5], [21, 0], [42, 0], [53, 7], [width, 17],
    [width, 640], [0, 640]]);
  polygon(palette.rim, [[0, 17], [8, 5], [21, 0], [42, 0], [53, 7],
    [39, 5], [22, 5], [12, 10]]);
  polygon(palette.rim + "3b", [[9, 12], [22, 6], [18, 46], [26, 78],
    [12, 133], [7, 70]]);
  polygon("#2c1c414f", [[47, 8], [57, 20], [56, 127], [41, 96],
    [45, 56], [38, 33]]);
  polygon("#e8f7ff", [[0,17],[8,5],[21,0],[42,0],[53,7],[width,17],[49,12],[39,7],[23,7],[11,12]]);
  for (let i = 0; i < 3; i++) ellipse(15 + i * 15, 23 + (i % 2) * 4, 2, 2.5, 0, ["#ff6d79", "#ffe29a", "#8de6bd"][i]);
  ctx.restore();
}

const birdEllipse = ellipse;
const birdPolygon = polygon;

function drawSkin(look, ctx = canvas.getContext("2d")) {
  const ellipse = (...args) => birdEllipse(...args, ctx);
  const polygon = (...args) => birdPolygon(...args, ctx);
  switch (preferences.skin) {
    case "aviator":
      polygon("#513852", [[-13, -4], [-8, -11], [2, -13], [12, -10], [14, -5], [6, -7], [-5, -6]]);
      polygon("#e5a75f", [[-11, -6], [-1, -7], [-1, -4], [-11, -3]]);
      ellipse(8, -4, 6, 4.5, 0, "#dca260");
      ellipse(8.5, -4.3, 4, 2.8, 0, "#31475f");
      ellipse(9.5, -5.1, 1.7, 0.6, -0.45, "#c5eef0");
      break;
    case "scarf":
    case "goldScarf": {
      const gold = preferences.skin === "goldScarf";
      polygon(gold ? "#b47729" : "#9f3b61", [[-3, 5], [-11, 6], [-22, 12], [-17, 13], [-20, 17], [-8, 12], [0, 9]]);
      polygon(gold ? "#ffd673" : "#f26f82", [[-2, 3], [7, 4], [9, 7], [5, 10], [-1, 8]]);
      ellipse(-3, 7, 3.4, 2.7, 0, gold ? "#eab146" : "#de5575");
      break;
    }
    case "owl":
      polygon(look.body, [[-9, -6], [-11, -15], [-2, -9], [6, -10], [13, -15], [12, -5]]);
      ellipse(6, -4, 8.2, 6.2, -0.1, look.belly);
      ellipse(2.4, -4.4, 1.8, 2.4, 0, look.outline);
      ellipse(9.5, -4.4, 2.1, 2.6, 0, look.outline);
      polygon("#ffb158", [[5, -2], [9, -2], [7, 2]]);
      break;
  }
}

function drawAccessory(ctx = canvas.getContext("2d")) {
  const ellipse = (...args) => birdEllipse(...args, ctx);
  const polygon = (...args) => birdPolygon(...args, ctx);
  if (preferences.accessory === "santa") {
    polygon("#ca294c", [[-12,-10],[-8,-24],[0,-30],[11,-27],[17,-17],[8,-20],[4,-23],[5,-10]]);
    polygon("#f05769", [[-9,-12],[-5,-23],[0,-27],[5,-26],[1,-19],[2,-12]]);
    ellipse(-2, -10, 12, 4, 0, "#fff4e8");
    ellipse(17, -17, 4.5, 4.5, 0, "#fff4e8");
  } else if (preferences.accessory === "crown") {
    polygon("#9b5b2f", [[-11, -20], [-5, -16], [0, -23], [5, -16], [11, -20], [8, -9], [-8, -9]]);
    polygon("#ffd361", [[-9, -18], [-4, -14], [0, -20], [5, -14], [9, -18], [7, -11], [-7, -11]]);
    ellipse(0, -14, 1.55, 1.5, 0, "#ea647e");
  } else if (preferences.accessory === "diamond") {
    polygon("#16668a", [[-11,-16],[-6,-24],[6,-24],[11,-16],[0,-9]]);
    polygon("#99efff", [[-9,-16],[-5,-22],[5,-22],[9,-16],[0,-11]]);
    polygon("#eaffff", [[-5,-22],[0,-16],[5,-22]]);
  } else if (preferences.accessory === "headphones") {
    ctx.strokeStyle = "#2b2146";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -3, 11, Math.PI, Math.PI * 2);
    ctx.stroke();
    ellipse(-9, -3, 3.4, 5.4, 0.2, "#271e41");
    ellipse(-9, -3, 2.2, 4.4, 0.2, "#ef7ce3");
    ellipse(9, -3, 2.5, 4.2, -0.2, "#a55ed9");
  }
}

function drawBird() {
  const skinPreview = state === "skins";
  const preview = state === "settings" || skinPreview;
  const idle = state === "ready" || preview;
  const x = preview ? settings.width / 2 : settings.birdX;
  const y = idle ? (preview ? 520 : 458) + Math.sin(time * 5) * 6 : birdY;
  const look = birdColors[preferences.color];
  const falling = state === "crashing" || (state === "ended" && impact);
  const angle = falling ? Math.min(1.18, 0.22 + (time - crashAt) * 4.5)
    : idle ? -0.12 : Math.max(-0.35, Math.min(0.85, velocity / 600));
  const wingAngle = falling ? 0.5 : Math.sin(time * (idle ? 9 : 24)) * 0.48;
  paintBird(ctx, x, y, skinPreview ? 2.65 : 1, angle, wingAngle);
}

function paintBird(ctx, x, y, scale, angle, wingAngle) {
  const look = birdColors[preferences.color];
  const ellipse = (...args) => birdEllipse(...args, ctx);
  const polygon = (...args) => birdPolygon(...args, ctx);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (preferences.trail) {
    const colors = preferences.trail === "rainbow" ? ["#ff7598", "#ffcb68", "#8ff0a2", "#79caff", "#b9a0ff"] : ["#ffdc69", "#ff8655", "#f54265"];
    for (let i = 0; i < 11; i++) {
      ctx.globalAlpha = (11 - i) / 14;
      ellipse(-20 - i * 5, Math.sin(time * 6 - i * .6) * 5, 4 - i * .18, 2.5, 0, colors[i % colors.length]);
    }
    ctx.globalAlpha = 1;
  }
  ctx.rotate(angle);
  polygon(look.tail, [[-8, 1], [-23, -7], [-20, 1], [-25, 6], [-8, 6]]);
  ellipse(0, 0, 15, 11, -0.1, look.outline);
  ellipse(0, -1, 13.5, 9.5, -0.1, look.body);
  ellipse(4, 4, 8.5, 5, -0.28, look.belly);
  if (preferences.skin !== "owl") polygon("#ffb158", [[12, -4], [21, -1], [12, 2]]);
  ellipse(8, -4, 2.2, 2.5, 0, "#272040");
  ellipse(6, 1, 2.5, 1.4, 0, "#f59088");
  ellipse(-7, 2, 9, 4, wingAngle, look.wing);
  ellipse(-7, 1, 7.5, 2.6, wingAngle, look.feather);
  drawSkin(look, ctx);
  if (preferences.color === "dragon") {
    polygon("#e1b16e", [[-11,-7],[-12,-19],[-4,-9]]);
    polygon("#e1b16e", [[2,-9],[8,-18],[10,-7]]);
  }
  if (preferences.color === "legendary") {
    ellipse(-4, -4, 3, 1.5, -.25, "#fffbdc");
    ellipse(2, -7, 1.2, 1.2, 0, "#ffffff");
  }
  drawAccessory(ctx);
  ctx.restore();
}

function drawImpact() {
  if (!impact) return;
  const { x, y, at } = impact;
  const flash = Math.max(0, 1 - (time - at) / 0.48);
  ctx.save();
  ctx.strokeStyle = "#ff694a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, 11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#fff1bc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.stroke();
  ellipse(x, y, 3, 3, 0, "#fff1bc");
  if (flash > 0) {
    ctx.globalAlpha = flash;
    ctx.strokeStyle = "#ffb07d";
    ctx.beginPath();
    ctx.arc(x, y, 14 + (1 - flash) * 21, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function draw() {
  const { width, height, ground } = settings;
  const shake = state === "crashing" && !reducedMotion?.matches
    ? 5 * Math.max(0, 1 - (time - crashAt) / shakeDuration) : 0;
  if (shake > 0) {
    const elapsed = time - crashAt;
    ctx.save();
    ctx.translate(width / 2 + Math.cos(elapsed * 92) * shake, height / 2 + Math.sin(elapsed * 109) * shake);
    ctx.scale(1 + 2 * shake / width, 1 + 2 * shake / height);
    ctx.translate(-width / 2, -height / 2);
  }
  const landscape = landscapes[preferences.theme || "snow"];
  drawLandscape(landscape);
  for (const { x, center, gap } of obstacles) {
    if (x > width) continue;
    const difficulty = Math.ceil((course.gap - gap) / settings.gapReduction);
    const palette = rockPalettes[Math.min(difficulty, rockPalettes.length - 1)];
    drawRock(x, center - gap / 2, true, palette);
    drawRock(x, center + gap / 2, false, palette);
  }
  ctx.fillStyle = landscape.ground;
  ctx.fillRect(0, ground, width, height - ground);
  ctx.fillStyle = landscape.rim;
  ctx.fillRect(0, ground, width, 3);
  for (let x = -distance % 32; x < width; x += 32) {
    ctx.fillStyle = landscape.marks;
    ctx.fillRect(x, ground + 9, 15, 2);
  }
  const snowTime = reducedMotion?.matches ? 0 : time;
  for (let i = 0; i < 85; i++) {
    const x = ((i * 97 + snowTime * (5 + i % 4) + Math.sin(snowTime * .7 + i) * 14) % width + width) % width;
    const y = (i * 53 + snowTime * (18 + i % 7 * 5)) % ground;
    const r = i % 3 === 0 ? 2.3 : 1.1;
    ellipse(x, y, r, r, 0, "#edf8ff9c");
  }
  drawBird();
  drawImpact();
  if (shake > 0) ctx.restore();
}

function drawRhythmCue(now) {
  const distanceToBeat = Math.min(...rhythmBeats.map(cue => Math.abs(cue - now)));
  const glow = Math.max(0, 1 - distanceToBeat / 0.24);
  beatLight.classList.toggle("on-beat", distanceToBeat <= rhythmRules.window);
  beatLight.style.setProperty("--beat-scale", 1 + glow * 0.45);
}

function frame(now) {
  if (state === "playing" && usingRhythmAudio) {
    if (music.readyState >= 2 && !music.seeking) {
      const position = music.ended ? rhythmDuration : music.currentTime - rhythmTrack.start;
      remainingTime = Math.max(0, Math.min(rhythmDuration, position) - time);
    } else {
      remainingTime = 0;
    }
  } else if (previousFrame !== undefined) {
    const speed = practiceMode && state === "playing" ? preferences.practiceSpeed : 1;
    remainingTime += Math.min((now - previousFrame) / 1000, 0.1) * speed;
  }
  previousFrame = now;
  while (remainingTime >= settings.step) {
    update();
    remainingTime -= settings.step;
  }
  if (rhythmMode && state === "playing") {
    drawRhythmCue(time);
    if (time + settings.step >= rhythmDuration) finish(true);
  }
  draw();
  requestAnimationFrame(frame);
}

function resize() {
  const scale = canvas.getBoundingClientRect().width * Math.min(devicePixelRatio, 3) / settings.width;
  if (!scale) return;
  canvas.width = Math.round(settings.width * scale);
  canvas.height = Math.round(settings.height * scale);
  ctx.setTransform(canvas.width / settings.width, 0, 0, canvas.height / settings.height, 0, 0);
  draw();
}

game.addEventListener("pointerdown", (event) => {
  if (maxBuild && event.target.closest(".panel")) return;
  if (event.button === 0 && event.isPrimary && !event.target.closest("button, select, label, input")) act();
});
play.addEventListener("click", act);
for (const [id, url] of Object.entries(communityUrls)) {
  document.getElementById(id).addEventListener("click", () => {
    if (url) {
      if (maxBuild && window.WebApp?.initData && window.WebApp.openLink) {
        try {
          window.WebApp.openLink(url);
          return;
        } catch { /* Use browser navigation if the bridge is unavailable. */ }
      }
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    communityStatus.textContent = languages[preferences.language].communityUnavailable;
    communityStatus.hidden = false;
  });
}
playDaily.addEventListener("click", () => {
  start(false, true, false);
  act();
});
function syncPracticeOptions() {
  const strings = languages[preferences.language];
  practiceExercise.value = preferences.practiceExercise;
  practiceObjective.textContent = strings[practiceExercises[preferences.practiceExercise].objective];
  practiceSpeed.value = String(preferences.practiceSpeed);
  togglePracticeSpeed.textContent = `${preferences.practiceSpeed * 100}%`;
  togglePracticeSpeed.setAttribute("aria-label", `${strings.practiceSpeed}: ${togglePracticeSpeed.textContent}`);
}

function changePracticeSpeed(speed) {
  preferences.practiceSpeed = speed;
  syncPracticeOptions();
  savePreferences();
}

function showPracticeHint(contact) {
  const strings = languages[preferences.language];
  practiceHint.textContent = contact.side === "top" ? strings.practiceDown
    : contact.side === "bottom" ? strings.practiceUp : strings.practiceEarlier;
  const x = Math.min(74, Math.max(26, contact.x / settings.width * 100));
  const y = Math.max(8, (contact.y - 16) / settings.height * 100);
  practiceHint.style.left = `${x}%`;
  practiceHint.style.top = `${y}%`;
  practiceHint.hidden = false;
}

function rememberPracticeFrame() {
  practiceHistory.push({
    time, distance, birdY, velocity, score, obstacles: obstacles.map(obstacle => ({ ...obstacle })),
  });
  if (practiceHistory.length > practiceRewindFrames) practiceHistory.shift();
}

function repeatCheckpoint() {
  gameAnalytics.start("practice");
  const checkpoint = practiceHistory[0];
  ({ time, distance, birdY, velocity, score, obstacles } = checkpoint);
  practiceHistory.length = 0;
  state = "playing";
  previousFrame = undefined;
  remainingTime = 0;
  impact = null;
  practiceHint.hidden = true;
  endPanel.hidden = true;
  hud.hidden = false;
  scoreOutput.value = score;
  startMusic();
}

function beginPractice() {
  start(false, false, true);
  act();
}
playPractice.addEventListener("click", () => {
  state = "practicePicker";
  menu.hidden = true;
  practicePicker.hidden = false;
  syncPracticeOptions();
  practiceExercise.focus();
});
practiceExercise.addEventListener("change", () => {
  preferences.practiceExercise = practiceExercise.value;
  syncPracticeOptions();
  savePreferences();
});
practiceSpeed.addEventListener("change", () => changePracticeSpeed(Number(practiceSpeed.value)));
togglePracticeSpeed.addEventListener("click", () => changePracticeSpeed(preferences.practiceSpeed === 1 ? 0.75 : 1));
startPractice.addEventListener("click", beginPractice);
closePractice.addEventListener("click", () => showMenu(playPractice));
repeatPractice.addEventListener("click", beginPractice);
leavePractice.addEventListener("click", () => showMenu(playPractice));
openQuests.addEventListener("click", () => {
  state = "quests";
  changeWallet(() => false);
  renderQuests();
  menu.hidden = true;
  questsPanel.hidden = false;
  closeQuests.focus();
});
closeQuests.addEventListener("click", () => showMenu(openQuests));
playRhythm.addEventListener("click", () => {
  state = "rhythmPicker";
  menu.hidden = true;
  rhythmPicker.hidden = false;
  syncRhythmPicker();
  rhythmSong.focus();
});
rhythmSong.addEventListener("change", () => {
  rhythmFile.value = "";
  syncRhythmPicker();
});
rhythmFile.addEventListener("change", () => importRhythmFile(rhythmFile.files[0]));
startRhythm.addEventListener("click", () => {
  rhythmTrack = getTrack(rhythmSong.value) ?? null;
  start(true);
  playJump();
});
closeRhythm.addEventListener("click", () => showMenu(playRhythm));
retry.addEventListener("click", act);
shareRecord.addEventListener("click", async () => {
  const strings = languages[preferences.language];
  const title = `${strings.title} ${strings.credit}`;
  const record = dailyDate ? loadDailyBest(dailyDate) : best;
  const mode = dailyDate ? `${strings.dailyCourse} (${dailyDate})` : title;
  const text = `${mode} — ${strings.shareMessage.replace("{record}", record)}`;
  const url = publicGameUrl || (!maxBuild && /^https?:$/.test(location.protocol) && !["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) ? location.href : "");
  const message = [text, url].filter(Boolean).join("\n");
  if (maxBuild && window.WebApp?.initData && window.WebApp.shareMaxContent) {
    try {
      await window.WebApp.shareMaxContent({ text, link: url });
      return;
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
  }
  if (navigator.share) {
    try {
      await navigator.share({ title, text, ...(url ? { url } : {}) });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(message);
    shareStatus.textContent = url ? strings.shareCopied : strings.shareCopiedLocal;
    shareStatus.hidden = false;
  } catch {
    if (maxBuild) {
      shareStatus.textContent = message;
      shareStatus.hidden = false;
    } else {
      window.prompt(strings.shareCopyPrompt, message);
    }
  }
});
toMenu.addEventListener("click", () => showMenu(play));
openSettings.addEventListener("click", () => {
  state = "settings";
  menu.hidden = true;
  settingsPanel.hidden = false;
  volume.focus();
});
closeSettings.addEventListener("click", () => showMenu(openSettings));
openSkins.addEventListener("click", () => {
  state = "skins";
  menu.hidden = true;
  skinsPanel.hidden = false;
  skinOptions.find(option => option.checked).focus();
});
closeSkins.addEventListener("click", () => showMenu(openSkins));
openShop.addEventListener("click", () => {
  state = "shop";
  changeWallet(() => false);
  renderShop();
  menu.hidden = true;
  shopPanel.hidden = false;
  closeShop.focus();
});
closeShop.addEventListener("click", () => showMenu(openShop));
function syncSkinOptions() {
  for (const option of skinOptions) {
    option.disabled = Object.hasOwn(skinGoals, option.value) && !preferences.unlockedSkins.includes(option.value);
    option.checked = option.value === preferences.skin;
  }
}
syncSkinOptions();
for (const option of skinOptions) {
  option.addEventListener("change", () => {
    if (!option.checked || option.disabled) return;
    preferences.skin = option.value;
    savePreferences();
  });
}
resetBest.addEventListener("click", () => {
  best = 0;
  saveLocal("mark-flap-best", best);
  syncRecord();
  closeSettings.focus();
});
volume.addEventListener("input", () => {
  preferences.volume = Number(volume.value);
  preferences.muted = false;
  syncVolume();
  savePreferences();
});
classicMusic.addEventListener("change", () => {
  preferences.classicMusic = classicMusic.checked;
  syncClassicTrack();
  savePreferences();
});
classicTrack.addEventListener("change", () => {
  preferences.classicTrack = classicTrack.value;
  savePreferences();
});
difficultySelect.addEventListener("change", () => {
  preferences.difficulty = difficultySelect.value;
  savePreferences();
});
languageSelect.addEventListener("change", () => {
  preferences.language = languageSelect.value;
  applyLanguage();
  savePreferences();
});
for (const option of colorOptions) {
  option.style.setProperty("--swatch", birdColors[option.value].body);
  option.addEventListener("change", () => {
    if (!option.checked) return;
    preferences.color = option.value;
    savePreferences();
  });
}
sound.addEventListener("click", () => {
  preferences.muted = currentVolume() > 0;
  if (!preferences.muted && !preferences.volume) preferences.volume = 100;
  syncVolume();
  savePreferences();
});
syncWallet();
window.addEventListener("keydown", (event) => {
  if (state === "practicePicker") {
    if (event.code === "Escape") showMenu(playPractice);
    return;
  }
  if (state === "quests") {
    if (event.code === "Escape") showMenu(openQuests);
    return;
  }
  if (state === "shop") {
    if (event.code === "Escape") showMenu(openShop);
    return;
  }
  if (state === "rhythmPicker") {
    if (event.code === "Escape") showMenu(playRhythm);
    return;
  }
  if (state === "settings" || state === "skins") {
    if (event.code === "Escape") showMenu(state === "skins" ? openSkins : openSettings);
    return;
  }
  if (event.code !== "Space" && event.code !== "ArrowUp") return;
  if (event.code === "Space" && event.target instanceof HTMLButtonElement &&
      event.target !== play && event.target !== retry) return;
  event.preventDefault();
  if (!event.repeat) act();
});
document.addEventListener("visibilitychange", () => {
  if (state === "playing") {
    if (document.hidden) music.pause();
    else if (!rhythmMode || usingRhythmAudio) startMusic(true);
  }
  previousFrame = undefined;
  remainingTime = 0;
});
difficultySelect.value = preferences.difficulty;
if (maxBuild) {
  for (const option of Array.from(rhythmSong.options)) {
    if (!["visual", "custom"].includes(option.value)) option.remove();
  }
  rhythmSong.value = "visual";
  classicMusic.closest("label").hidden = true;
  classicTrack.closest(".settings-field").hidden = true;
  function connectMaxBackButton() {
    const back = window.WebApp?.initData && window.WebApp.BackButton;
    if (!back?.onClick) return;
    back.onClick(() => {
      if (menu.hidden) showMenu(play);
    });
    const syncBack = () => menu.hidden ? back.show() : back.hide();
    new MutationObserver(syncBack).observe(menu, { attributes: true, attributeFilter: ["hidden"] });
    syncBack();
  }
  if (window.WebApp) connectMaxBackButton();
  else if (location.protocol === "https:") {
    const bridge = document.createElement("script");
    bridge.src = "https://st.max.ru/js/max-web-app.js";
    bridge.onload = connectMaxBackButton;
    document.head.append(bridge);
  }
}
classicMusic.checked = preferences.classicMusic;
for (const option of rhythmSong.options) {
  if (option.value !== "visual") classicTrack.append(option.cloneNode(true));
}
syncClassicTrack();
languageSelect.value = preferences.language;
applyLanguage();
syncRecord();
restoreTracks();
new ResizeObserver(resize).observe(game);
requestAnimationFrame(frame);
