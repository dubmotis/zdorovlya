import { levelToTitle } from "../background/progression.js";
import { ZONES } from "../data/exercises.js";

const LEVEL_STEP = 100;

function xpProgress(xp) {
  const floor = Math.floor(xp / LEVEL_STEP) * LEVEL_STEP;
  return {
    current: xp - floor,
    total: LEVEL_STEP,
    percent: Math.min(100, Math.round(((xp - floor) / LEVEL_STEP) * 100))
  };
}

async function loadState() {
  const { profile, stats, settings } = await chrome.storage.local.get(["profile", "stats", "settings"]);
  return {
    profile: profile || { xp: 0, level: 1, streakDays: 0 },
    stats: stats || { today: { completed: 0, points: 0 }, week: { completed: 0, points: 0 }, achievements: [] },
    settings: settings || { enabled: true, debugMode: false }
  };
}

function ensureDebugZonesRendered() {
  const zoneSelect = document.getElementById("debugZone");
  if (!zoneSelect || zoneSelect.children.length > 0) {
    return;
  }

  for (const [zoneId, zone] of Object.entries(ZONES)) {
    const option = document.createElement("option");
    option.value = zoneId;
    option.textContent = zone.label;
    zoneSelect.appendChild(option);
  }
}

function setDebugStatus(message) {
  const debugStatusEl = document.getElementById("debugStatus");
  if (!debugStatusEl) {
    return;
  }
  debugStatusEl.textContent = message;
}

function render(state) {
  const levelEl = document.getElementById("level");
  const levelTitleEl = document.getElementById("levelTitle");
  const streakEl = document.getElementById("streak");
  const xpLabelEl = document.getElementById("xpLabel");
  const xpFillEl = document.getElementById("xpFill");
  const todayCompletedEl = document.getElementById("todayCompleted");
  const todayPointsEl = document.getElementById("todayPoints");
  const weekCompletedEl = document.getElementById("weekCompleted");
  const weekPointsEl = document.getElementById("weekPoints");
  const achievementsListEl = document.getElementById("achievementsList");
  const toggleBtn = document.getElementById("toggleReminders");
  const debugPanelEl = document.getElementById("debugPanel");

  const { profile, stats, settings } = state;
  const xp = xpProgress(profile.xp || 0);

  const level = profile.level || 1;
  levelEl.textContent = String(level);
  levelTitleEl.textContent = levelToTitle(level);
  streakEl.textContent = `${profile.streakDays || 0} дн`;
  xpLabelEl.textContent = `${xp.current} / ${xp.total}`;
  xpFillEl.style.width = `${xp.percent}%`;

  todayCompletedEl.textContent = String(stats.today?.completed || 0);
  todayPointsEl.textContent = String(stats.today?.points || 0);
  weekCompletedEl.textContent = String(stats.week?.completed || 0);
  weekPointsEl.textContent = String(stats.week?.points || 0);

  achievementsListEl.innerHTML = "";
  const items = (stats.achievements || []).slice(-4).reverse();
  if (items.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "Ще немає досягнень";
    achievementsListEl.appendChild(li);
  } else {
    for (const a of items) {
      const li = document.createElement("li");
      li.textContent = `🏅 ${a.label}`;
      achievementsListEl.appendChild(li);
    }
  }

  toggleBtn.textContent = settings.enabled ? "Пауза нагадувань" : "Увімкнути нагадування";
  toggleBtn.classList.toggle("paused", !settings.enabled);

  ensureDebugZonesRendered();
  debugPanelEl.classList.toggle("hidden", settings.debugMode !== true);
}

async function toggleReminders() {
  const { settings } = await chrome.storage.local.get("settings");
  const safeSettings = settings || { enabled: true, debugMode: false };
  const next = { ...safeSettings, enabled: !safeSettings.enabled };
  await chrome.storage.local.set({ settings: next });
  await chrome.runtime.sendMessage({ type: "settings_updated" });
  render(await loadState());
}

async function previewNotification() {
  const zoneSelect = document.getElementById("debugZone");
  const zoneId = zoneSelect?.value || "neck";
  const result = await chrome.runtime.sendMessage({ type: "debug_preview_notification", zoneId });
  if (result?.ok) {
    setDebugStatus(result.message || "Тестове сповіщення створено.");
    return;
  }
  setDebugStatus(result?.error || "Не вдалося показати сповіщення.");
}

async function applyDemoStatsLevel8() {
  const result = await chrome.runtime.sendMessage({ type: "debug_apply_demo_level8" });
  if (result?.ok) {
    render(await loadState());
    setDebugStatus("Демо-статистику до 8 рівня встановлено.");
    return;
  }
  setDebugStatus(result?.error || "Не вдалося застосувати демо-статистику.");
}

document.getElementById("openOptions").addEventListener("click", async (e) => {
  e.preventDefault();
  await chrome.runtime.openOptionsPage();
});

document.getElementById("toggleReminders").addEventListener("click", toggleReminders);
document.getElementById("previewNotification").addEventListener("click", previewNotification);
document.getElementById("applyDemoStats").addEventListener("click", applyDemoStatsLevel8);

loadState().then(render);
