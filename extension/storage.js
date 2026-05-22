// storage.js
// Thin wrappers over chrome.storage.local for color history + user settings.
// All data stays on the user's device. No network, no sync.

const HISTORY_KEY = 'history';
const SETTINGS_KEY = 'settings';
const HISTORY_LIMIT = 24;

export const DEFAULT_SETTINGS = {
  defaultFormat: 'hex',
  autoCopy: true,
};

function area() {
  return chrome.storage.local;
}

export async function getHistory() {
  const data = await area().get(HISTORY_KEY);
  const list = data[HISTORY_KEY];
  return Array.isArray(list) ? list : [];
}

// Adds a "#RRGGBB" hex to the front, deduped, capped at HISTORY_LIMIT.
export async function addToHistory(hex) {
  const upper = String(hex).toUpperCase();
  const current = await getHistory();
  const next = [upper, ...current.filter((c) => c.toUpperCase() !== upper)].slice(0, HISTORY_LIMIT);
  await area().set({ [HISTORY_KEY]: next });
  return next;
}

export async function clearHistory() {
  await area().set({ [HISTORY_KEY]: [] });
  return [];
}

export async function getSettings() {
  const data = await area().get(SETTINGS_KEY);
  return { ...DEFAULT_SETTINGS, ...(data[SETTINGS_KEY] || {}) };
}

export async function setSettings(patch) {
  const current = await getSettings();
  const next = { ...current, ...patch };
  await area().set({ [SETTINGS_KEY]: next });
  return next;
}
