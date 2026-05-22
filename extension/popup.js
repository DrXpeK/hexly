// popup.js — orchestrates the Hexly popup UI.
import { allFormats, parseHex, rgbToHex } from './color-utils.js';
import {
  getHistory,
  addToHistory,
  clearHistory,
  getSettings,
  setSettings,
} from './storage.js';

// Update this to your published repository before release.
const REPO_URL = 'https://github.com/your-username/hexly';

const els = {
  pickBtn: document.getElementById('pick-btn'),
  unsupported: document.getElementById('unsupported'),
  current: document.getElementById('current'),
  swatch: document.getElementById('swatch'),
  valHex: document.getElementById('val-hex'),
  valRgb: document.getElementById('val-rgb'),
  valHsl: document.getElementById('val-hsl'),
  valHsv: document.getElementById('val-hsv'),
  historyGrid: document.getElementById('history-grid'),
  historyEmpty: document.getElementById('history-empty'),
  clearBtn: document.getElementById('clear-btn'),
  defaultFormat: document.getElementById('default-format'),
  autoCopy: document.getElementById('auto-copy'),
  version: document.getElementById('version'),
  repoLink: document.getElementById('repo-link'),
  toast: document.getElementById('toast'),
};

let settings = { defaultFormat: 'hex', autoCopy: true };
let currentHex = null;
let toastTimer = null;

function t(key, fallback) {
  const msg = chrome.i18n.getMessage(key);
  return msg || fallback || key;
}

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const msg = chrome.i18n.getMessage(key);
    if (msg) el.textContent = msg;
  });
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 1600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

function valueFor(hex, format) {
  const formats = allFormats(hex);
  return formats ? formats[format] : hex;
}

function renderCurrent(hex) {
  const formats = allFormats(hex);
  if (!formats) return;
  els.swatch.style.background = formats.hex;
  els.valHex.textContent = formats.hex;
  els.valRgb.textContent = formats.rgb;
  els.valHsl.textContent = formats.hsl;
  els.valHsv.textContent = formats.hsv;
  els.current.classList.remove('hidden');
}

function renderHistory(list) {
  els.historyGrid.innerHTML = '';
  if (!list || list.length === 0) {
    els.historyEmpty.classList.remove('hidden');
    return;
  }
  els.historyEmpty.classList.add('hidden');
  for (const hex of list) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.style.background = hex;
    chip.title = hex;
    chip.setAttribute('aria-label', hex);
    chip.addEventListener('click', () => onHistoryClick(hex));
    els.historyGrid.appendChild(chip);
  }
}

async function onHistoryClick(hex) {
  currentHex = hex;
  renderCurrent(hex);
  const value = valueFor(hex, settings.defaultFormat);
  const ok = await copyText(value);
  if (ok) showToast(`${t('copied', 'Copied')} ${value}`);
}

async function handlePicked(rawHex) {
  const rgb = parseHex(rawHex);
  if (!rgb) return;
  const hex = rgbToHex(rgb);
  currentHex = hex;
  renderCurrent(hex);
  const updated = await addToHistory(hex);
  renderHistory(updated);
  if (settings.autoCopy) {
    const value = valueFor(hex, settings.defaultFormat);
    const ok = await copyText(value);
    showToast(ok ? `${t('copied', 'Copied')} ${value}` : t('copyFailed', 'Copy failed'));
  }
}

async function startPick() {
  if (!('EyeDropper' in window)) return;
  try {
    // eslint-disable-next-line no-undef
    const result = await new EyeDropper().open();
    await handlePicked(result.sRGBHex);
  } catch (err) {
    // Pressing Escape rejects with AbortError — ignore that quietly.
    if (err && err.name !== 'AbortError') {
      showToast(t('pickError', 'Could not pick a color'));
    }
  }
}

function wireEvents() {
  els.pickBtn.addEventListener('click', startPick);

  document.querySelectorAll('.fmt').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!currentHex) return;
      const format = btn.getAttribute('data-format');
      const value = valueFor(currentHex, format);
      const ok = await copyText(value);
      if (ok) showToast(`${t('copied', 'Copied')} ${value}`);
    });
  });

  els.clearBtn.addEventListener('click', async () => {
    const empty = await clearHistory();
    renderHistory(empty);
  });

  els.defaultFormat.addEventListener('change', async () => {
    settings = await setSettings({ defaultFormat: els.defaultFormat.value });
  });

  els.autoCopy.addEventListener('change', async () => {
    settings = await setSettings({ autoCopy: els.autoCopy.checked });
  });
}

async function init() {
  applyI18n();

  const manifest = chrome.runtime.getManifest();
  els.version.textContent = `v${manifest.version}`;
  els.repoLink.href = REPO_URL;

  if (!('EyeDropper' in window)) {
    els.pickBtn.disabled = true;
    els.unsupported.classList.remove('hidden');
  }

  settings = await getSettings();
  els.defaultFormat.value = settings.defaultFormat;
  els.autoCopy.checked = settings.autoCopy;

  const history = await getHistory();
  renderHistory(history);
  if (history.length > 0) {
    currentHex = history[0];
    renderCurrent(history[0]);
  }

  wireEvents();
}

init();
