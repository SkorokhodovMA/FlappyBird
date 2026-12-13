"use strict";

const shopCatalog = {
  neon: { type: "color", price: 15 },
  sunset: { type: "color", price: 15 },
  ice: { type: "color", goal: "iceGoal" },
  jade: { type: "color", goal: "jadeGoal" },
  crown: { type: "accessory", price: 30 },
  headphones: { type: "accessory", price: 30 },
  night: { type: "theme", price: 50 },
  snow: { type: "theme", price: 50 },
};

const walletKey = "mark-flap-wallet";
const dailyQuests = {
  classic: { target: 10, reward: 4, label: "questClassic" },
  daily: { target: 5, reward: 4, label: "questDaily" },
  rhythm: { target: 2, reward: 5, label: "questRhythm" },
};

function loadWallet(fallback = { balance: 0, owned: [], rewards: {}, progress: {} }) {
  try {
    const saved = JSON.parse(localStorage.getItem(walletKey));
    if (!saved) return fallback;
    return {
      balance: Number.isSafeInteger(saved.balance) && saved.balance >= 0 ? saved.balance : 0,
      owned: Object.keys(shopCatalog).filter(id => Array.isArray(saved.owned) && saved.owned.includes(id)),
      rewards: Object.fromEntries(Object.entries(saved.rewards ?? {}).filter(([key, amount]) =>
        /^\d{4}-\d{2}-\d{2}:(daily|rhythm|quest-classic|quest-daily|quest-rhythm)$/.test(key) &&
        Number.isInteger(amount) && amount >= 0 && amount <= 5)),
      progress: Object.fromEntries(Object.entries(saved.progress ?? {}).filter(([key, value]) =>
        /^(ice|jade|owl|goldScarf|\d{4}-\d{2}-\d{2}:(classic|daily|rhythm))$/.test(key) &&
        Number.isInteger(value) && value >= 0 && value <= 30)),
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

function advanceDailyQuest(wallet, mode, date, value) {
  const { target, reward } = dailyQuests[mode];
  const progressed = recordProgress(wallet, `${date}:${mode}`, value, target);
  const amount = value >= target ? creditMarkda(wallet, reward, `${date}:quest-${mode}`) : 0;
  return { progressed, amount };
}
function creditMarkda(wallet, target, rewardKey) {
  const amount = rewardKey ? Math.max(0, target - (wallet.rewards[rewardKey] ?? 0)) : target;
  if (amount && rewardKey) wallet.rewards[rewardKey] = target;
  wallet.balance += amount;
  return amount;
}

function buyShopItem(wallet, id) {
  const item = shopCatalog[id];
  if (!item?.price || wallet.owned.includes(id) || wallet.balance < item.price) return false;
  wallet.balance -= item.price;
  wallet.owned.push(id);
  return true;
}
