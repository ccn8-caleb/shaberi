// What every page shares: the header (points, streak, language, theme), the footer,
// and the service worker.

import { t, getLang, setLang, toggleTheme, getTheme, onPrefsChange } from '../c8/web-core/prefs.js';
import { registerServiceWorker } from '../c8/web-core/pwa.js';
import { escapeHtml } from '../c8/web-core/util.js';
import { versionLabel } from '../core/version.js';
import { C8_APPS, mountSharedAppPicker } from '../core/concatn8-apps.js';
import { load, currentStreak } from '../game/store.js';
import { VOICES } from '../data/audio.js';
import { bump } from './fx.js';

const $ = (id) => document.getElementById(id);

export function renderHud({ animate = false } = {}) {
  const p = load();
  const points = $('hud-points');
  points.querySelector('b').textContent = p.points.toLocaleString();
  $('hud-streak').querySelector('b').textContent = currentStreak(p);
  if (animate) bump(points);
  return p;
}

function renderTopButtons() {
  $('btn-lang').textContent = getLang() === 'ja' ? 'EN' : '日本';
  $('btn-theme').textContent = getTheme() === 'dark' ? '☀' : '☾';
}

function renderFooter() {
  const family = C8_APPS.filter((a) => a.id !== 'shaberi')
    .map((a) => `<a href="${a.url}">${escapeHtml(t(a.ja, a.en))}</a>`)
    .join(' · ');
  const credits = Object.values(VOICES).map((v) => escapeHtml(v.credit)).join(' · ');
  $('foot').innerHTML = `${escapeHtml(versionLabel())} · ${family}<br>${escapeHtml(t('お手本の声', 'Voices'))}: ${credits}`;
}

// onPrefs: called after language/theme changes, to re-render dynamic text.
export function initShell({ onPrefs } = {}) {
  // The concatn8 app picker, in front of the language button.
  const appsSlot = document.createElement('span');
  appsSlot.className = 'hub-apps';
  $('btn-lang').before(appsSlot);
  const appPicker = mountSharedAppPicker(appsSlot, { current: 'shaberi', lang: getLang });
  $('btn-lang').addEventListener('click', () => setLang(getLang() === 'ja' ? 'en' : 'ja'));
  $('btn-theme').addEventListener('click', toggleTheme);
  onPrefsChange(() => {
    appPicker.update();
    renderTopButtons();
    renderFooter();
    onPrefs?.();
  });
  renderTopButtons();
  renderFooter();
  renderHud();
  registerServiceWorker();
}
