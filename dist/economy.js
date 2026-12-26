"use strict";

const shopCatalog = {
  neon: { type: "color", price: 15, day: 1 },
  sunset: { type: "color", price: 20, day: 3 },
  ice: { type: "color", goal: "iceGoal" },
  jade: { type: "color", goal: "jadeGoal" },
  santa: { type: "accessory", goal: "santaGoal", target: 30 },
  crown: { type: "accessory", price: 35, day: 4 },
  headphones: { type: "accessory", price: 35, day: 7 },
  night: { type: "theme", price: 55, day: 8 },
  snow: { type: "theme", price: 55, day: 12 },
  rainbow: { type: "trail", price: 70, day: 15 },
  diamond: { type: "accessory", price: 65, day: 18 },
  space: { type: "theme", price: 65, day: 20 },
  dragon: { type: "color", price: 100, day: 22 },
  fire: { type: "trail", achievement: "fireTrail", day: 21 },
  legendary: { type: "color", price: 200, day: 30 },
};

const walletKey = "mark-flap-wallet";
const dailyLimit = 5;
const rankDays = [0, 2, 4, 8, 15, 22];
const dailyQuests = {
  classic: { targets: [10, 25, 15], labels: ["questClassic", "questTotal", "questClassic15"] },
  daily: { targets: [5, 8, 5], labels: ["questDaily", "questDaily8", "questDaily"] },
  rhythm: { targets: [2, 1, 2], labels: ["questRhythm", "questBronze", "questRhythm"] },
};
const weeklyQuests = [
  { key: "routes", target: 3, label: "weeklyRoutes" },
  { key: "points", target: 200, label: "weeklyPoints" },
  { key: "golds", target: 3, label: "weeklyGold" },
  { key: "records", target: 1, label: "weeklyRecord" },
];

function loadWallet(fallback = { balance: 0, owned: [], rewards: {}, progress: {}, days: {} }) {
  try {
    const saved = JSON.parse(localStorage.getItem(walletKey));
    if (!saved) return fallback;
    const validCount = value => Number.isSafeInteger(value) && value >= 0;
    return {
      balance: validCount(saved.balance) ? saved.balance : 0,
      owned: Object.keys(shopCatalog).filter(id => Array.isArray(saved.owned) && saved.owned.includes(id)),
      rewards: Object.fromEntries(Object.entries(saved.rewards ?? {}).filter(([key, amount]) =>
        /^(\d{4}-\d{2}-\d{2}:(classic|daily|rhythm|quest-classic|quest-daily|quest-rhythm|weekly)|starter)$/.test(key) &&
        validCount(amount) && amount <= 15)),
      progress: Object.fromEntries(Object.entries(saved.progress ?? {}).filter(([key, value]) =>
        /^(santa|ice|jade|owl|goldScarf|\d{4}-\d{2}-\d{2}:(classic|daily|rhythm))$/.test(key) && validCount(value))),
      days: Object.fromEntries(Object.entries(saved.days ?? {}).filter(([key, value]) =>
        /^\d{4}-\d{2}-\d{2}$/.test(key) && value && typeof value === "object").map(([key, value]) => [
          key, Object.fromEntries(["classic", "daily", "classicBest", "dailyBest", "rhythm", "goldCount", "record"].map(field =>
            [field, validCount(value[field]) ? value[field] : 0]))
        ])),
    };
  } catch {
    return fallback;
  }
}

function recordProgress(wallet, key, value, target) {
  const next = Math.min(value, target);
  if (next <= (wallet.progress[key] ?? 0)) return false;
  wallet.progress[key] = next;
  return true;
}

function creditMarkda(wallet, target, rewardKey) {
  const amount = Math.max(0, target - (wallet.rewards[rewardKey] ?? 0));
  if (amount) wallet.rewards[rewardKey] = target;
  wallet.balance += amount;
  return amount;
}

function dayNumber(date) {
  return Math.floor(Date.parse(date + "T00:00:00Z") / 86400000);
}

function activeDays(wallet) {
  return Object.values(wallet.days).filter(day => day.classic + day.daily >= 5 || day.rhythm >= 1).length;
}

function dailyQuest(mode, date) {
  const index = dayNumber(date) % 3;
  const quest = dailyQuests[mode];
  return { target: quest.targets[index], label: quest.labels[index], reward: 1, total: mode === "classic" && index === 1 };
}

function questValue(wallet, mode, date) {
  const day = wallet.days[date] ?? {};
  const quest = dailyQuest(mode, date);
  return (quest.total ? day.classic : mode === "rhythm" ? day.rhythm : day[mode + "Best"]) ?? 0;
}

function weeklyQuest(wallet, date) {
  const number = dayNumber(date);
  const monday = number - ((number + 3) % 7);
  const weekStart = new Date(monday * 86400000).toISOString().slice(0, 10);
  const quest = weeklyQuests[Math.floor((monday + 3) / 7) % weeklyQuests.length];
  const days = Object.entries(wallet.days).filter(([day]) => dayNumber(day) >= monday && day <= date).map(([, value]) => value);
  const values = {
    routes: days.filter(day => day.dailyBest >= 5).length,
    points: days.reduce((sum, day) => sum + day.classic + day.daily, 0),
    golds: days.reduce((sum, day) => sum + day.goldCount, 0),
    records: days.some(day => day.record) ? 1 : 0,
  };
  // Repeated record-breaking can become impossible for experienced players.
  // The record week also accepts three successful daily courses.
  const value = quest.key === "records" && values.routes >= 3 ? 1 : values[quest.key];
  return { ...quest, value, reward: 15, rewardKey: weekStart + ":weekly" };
}

function playerAchievements(wallet) {
  const days = Object.values(wallet.days);
  const best = days.reduce((max, day) => Math.max(max, day.classicBest, day.dailyBest), 0);
  const medal = days.reduce((max, day) => Math.max(max, day.rhythm), 0);
  const count = activeDays(wallet);
  const themes = Object.keys(shopCatalog).filter(id => shopCatalog[id].type === "theme");
  return [
    { label: "achievementFirst", value: best, target: 5 },
    { label: "achievementSky", value: best, target: 50 },
    { label: "achievementRhythm", value: medal, target: 4 },
    { label: "achievementTravel", value: themes.filter(id => wallet.owned.includes(id)).length, target: themes.length },
    { label: "achievementPilot", value: count, target: 15 },
    { label: "fireTrail", value: count, target: 21 },
  ];
}

function updateProgression(wallet, mode, date, score, markda = 0, newRecord = false) {
  const day = wallet.days[date] ??= { classic: 0, daily: 0, classicBest: 0, dailyBest: 0, rhythm: 0, goldCount: 0, record: 0 };
  if (mode === "rhythm") {
    day.rhythm = Math.max(day.rhythm, score);
    if (score >= 3) day.goldCount++;
  } else {
    day[mode]++;
    recordProgress(wallet, "santa", (wallet.progress.santa ?? 0) + 1, 30);
    if (wallet.progress.santa >= 30 && !wallet.owned.includes("santa")) wallet.owned.push("santa");
    day[mode + "Best"] = Math.max(day[mode + "Best"], score);
    if (newRecord) day.record = 1;
  }

  const rewardKey = date + ":" + mode;
  const amount = creditMarkda(wallet, Math.min(dailyLimit, (wallet.rewards[rewardKey] ?? 0) + markda), rewardKey);
  const quest = dailyQuest(mode, date);
  const questAmount = questValue(wallet, mode, date) >= quest.target
    ? creditMarkda(wallet, quest.reward, date + ":quest-" + mode) : 0;
  const weekly = weeklyQuest(wallet, date);
  const weeklyAmount = weekly.value >= weekly.target ? creditMarkda(wallet, weekly.reward, weekly.rewardKey) : 0;
  const starter = activeDays(wallet) ? creditMarkda(wallet, 5, "starter") : 0;
  if (activeDays(wallet) >= shopCatalog.fire.day && !wallet.owned.includes("fire")) wallet.owned.push("fire");
  return { amount: amount + starter, questAmount, weeklyAmount };
}

function canBuyShopItem(wallet, id) {
  const item = shopCatalog[id];
  return Boolean(item?.price && !wallet.owned.includes(id) && wallet.balance >= item.price && activeDays(wallet) >= item.day);
}

function buyShopItem(wallet, id) {
  if (!canBuyShopItem(wallet, id)) return false;
  wallet.balance -= shopCatalog[id].price;
  wallet.owned.push(id);
  return true;
}
