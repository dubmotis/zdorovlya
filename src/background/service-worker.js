import { ALL_ZONE_IDS } from "../data/exercises.js";
import { ACTION_DONE, ACTION_SNOOZE_10, ACTION_SNOOZE_TOMORROW, showDebugPreviewNotification, showExerciseNotification } from "./notifications.js";
import { completeExercise, skipExercise } from "./progression.js";
import { DAILY_RESET_ALARM, parseZoneAlarmName, rescheduleAll, scheduleZone } from "./scheduler.js";
import { STORAGE_KEYS, appendLog, bootstrapStorage, dayKeyFromTs, getState, normalizeStatPeriods, updateState, weekKeyFromTs } from "./storage.js";

const IDLE_THRESHOLD_SEC = 15 * 60;
const POSTPONE_TYPING_MIN = 5;
const POSTPONE_FULLSCREEN_MIN = 10;

async function init() {
  await bootstrapStorage();
  const { [STORAGE_KEYS.SETTINGS]: settings } = await getState();
  await rescheduleAll(settings);
}

chrome.runtime.onInstalled.addListener(async () => {
  await init();
  await chrome.runtime.openOptionsPage();
});

chrome.runtime.onStartup.addListener(async () => {
  await init();
});

chrome.idle.onStateChanged.addListener(async (newState) => {
  if (newState !== "idle" && newState !== "locked") {
    return;
  }

  const state = await getState();
  const settings = state[STORAGE_KEYS.SETTINGS];
  await rescheduleAll(settings);
  await appendLog({ ts: Date.now(), action: "global-idle-reset" });
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg?.type === "settings_updated") {
    chrome.storage.local.get(STORAGE_KEYS.SETTINGS).then(async (obj) => {
      await rescheduleAll(obj[STORAGE_KEYS.SETTINGS]);
      sendResponse({ ok: true });
    });
    return true;
  }

  if (msg?.type === "state_snapshot") {
    getState().then((state) => sendResponse({ ok: true, state }));
    return true;
  }

  if (msg?.type === "debug_preview_notification") {
    getState().then(async (state) => {
      const settings = state[STORAGE_KEYS.SETTINGS] || {};
      if (!settings.debugMode) {
        sendResponse({ ok: false, error: "Debug mode is disabled." });
        return;
      }

      const requestedZoneId = msg.zoneId;
      const zoneId = ALL_ZONE_IDS.includes(requestedZoneId) ? requestedZoneId : ALL_ZONE_IDS[0];
      const result = await showDebugPreviewNotification(zoneId);
      const delivered = await deliverToastToPage(result, "debug");
      if (!delivered) {
        sendResponse({ ok: false, error: "No active tab with the toast script was found." });
        return;
      }
      await appendLog({ ts: Date.now(), zoneId, action: "debug-shown" });
      sendResponse({ ok: true, message: "Toast показано на сторінці." });
    }).catch((error) => {
      sendResponse({ ok: false, error: String(error?.message || error) });
    });
    return true;
  }

  if (msg?.type === "debug_apply_demo_level8") {
    getState().then(async (state) => {
      const settings = state[STORAGE_KEYS.SETTINGS] || {};
      if (!settings.debugMode) {
        sendResponse({ ok: false, error: "Debug mode is disabled." });
        return;
      }

      await applyDebugDemoLevel8(state);
      sendResponse({ ok: true });
    }).catch((error) => {
      sendResponse({ ok: false, error: String(error?.message || error) });
    });
    return true;
  }

  if (msg?.type === "toast_action") {
    handleToastAction(msg).then((response) => sendResponse(response)).catch((error) => {
      sendResponse({ ok: false, error: String(error?.message || error) });
    });
    return true;
  }

  if (msg?.type !== "focus_signal") {
    return;
  }

  chrome.storage.local.get(STORAGE_KEYS.FOCUS).then((obj) => {
    const current = obj[STORAGE_KEYS.FOCUS] || {};
    const next = { ...current };

    if (msg.eventType === "typing") {
      next.typingUntilTs = Math.max(next.typingUntilTs || 0, msg.untilTs || 0);
    }

    if (msg.eventType === "fullscreen") {
      next.fullscreenUntilTs = Math.max(next.fullscreenUntilTs || 0, msg.untilTs || 0);
    }

    next.lastTabId = sender?.tab?.id ?? current.lastTabId ?? null;
    chrome.storage.local.set({ [STORAGE_KEYS.FOCUS]: next }).then(() => {
      sendResponse({ ok: true });
    });
  });

  return true;
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === DAILY_RESET_ALARM) {
    await resetDailyIfNeeded();
    return;
  }

  const zoneId = parseZoneAlarmName(alarm.name);
  if (!zoneId || !ALL_ZONE_IDS.includes(zoneId)) {
    return;
  }

  await processZoneAlarm(zoneId);
});

async function processZoneAlarm(zoneId) {
  const state = await getState();
  const settings = state[STORAGE_KEYS.SETTINGS];
  if (!settings?.enabled) {
    return;
  }

  if (settings.snoozeUntilTs && settings.snoozeUntilTs > Date.now()) {
    await scheduleZone(zoneId, Math.ceil((settings.snoozeUntilTs - Date.now()) / 60000));
    return;
  }

  const idleState = await chrome.idle.queryState(IDLE_THRESHOLD_SEC);
  if (idleState !== "active") {
    await scheduleZone(zoneId, settings.intervalsMin[zoneId] || 60);
    await appendLog({ ts: Date.now(), zoneId, action: "idle-reset" });
    return;
  }

  const focus = state[STORAGE_KEYS.FOCUS] || {};
  const now = Date.now();
  if ((focus.fullscreenUntilTs || 0) > now) {
    await scheduleZone(zoneId, POSTPONE_FULLSCREEN_MIN);
    await appendLog({ ts: now, zoneId, action: "postpone-fullscreen" });
    return;
  }
  if ((focus.typingUntilTs || 0) > now) {
    await scheduleZone(zoneId, POSTPONE_TYPING_MIN);
    await appendLog({ ts: now, zoneId, action: "postpone-typing" });
    return;
  }

  const payload = await showExerciseNotification(zoneId);
  await deliverToastToPage(payload, "reminder");
  await appendLog({ ts: Date.now(), zoneId, action: "shown" });
}

async function handleNotificationAction(zoneId, action) {
  const state = await getState();
  const settings = state[STORAGE_KEYS.SETTINGS];
  const profile = state[STORAGE_KEYS.PROFILE];
  const stats = normalizeStatPeriods(state[STORAGE_KEYS.STATS]);

  if (action === ACTION_DONE) {
    const result = completeExercise(profile, stats);
    await updateState({
      [STORAGE_KEYS.PROFILE]: result.profile,
      [STORAGE_KEYS.STATS]: result.stats
    });
    await scheduleZone(zoneId, settings.intervalsMin[zoneId] || 60);
    await appendLog({ ts: Date.now(), zoneId, action: "done", points: result.pointsAwarded });
  }

  if (action === ACTION_SNOOZE_10) {
    await scheduleZone(zoneId, 10);
    await appendLog({ ts: Date.now(), zoneId, action: "snooze10" });
  }

  if (action === ACTION_SNOOZE_TOMORROW) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(9, 0, 0, 0);
    const deltaMin = Math.max(1, Math.ceil((tomorrow.getTime() - Date.now()) / 60000));
    await scheduleZone(zoneId, deltaMin);
    await appendLog({ ts: Date.now(), zoneId, action: "tomorrow" });
  }
}

async function resetDailyIfNeeded() {
  const state = await getState();
  const stats = normalizeStatPeriods(state[STORAGE_KEYS.STATS]);
  await updateState({ [STORAGE_KEYS.STATS]: stats });
}

async function handleToastAction(msg) {
  const zoneId = ALL_ZONE_IDS.includes(msg?.zoneId) ? msg.zoneId : null;
  if (!zoneId) {
    return { ok: false, error: "Unknown zone" };
  }

  if (![ACTION_DONE, ACTION_SNOOZE_10, ACTION_SNOOZE_TOMORROW].includes(msg.action)) {
    return { ok: false, error: "Unknown action" };
  }

  const state = await getState();
  const settings = state[STORAGE_KEYS.SETTINGS];
  const profile = state[STORAGE_KEYS.PROFILE];
  const stats = normalizeStatPeriods(state[STORAGE_KEYS.STATS]);

  if (msg.action === ACTION_DONE) {
    const result = completeExercise(profile, stats);
    await updateState({
      [STORAGE_KEYS.PROFILE]: result.profile,
      [STORAGE_KEYS.STATS]: result.stats
    });
    await scheduleZone(zoneId, settings.intervalsMin[zoneId] || 60);
    await appendLog({ ts: Date.now(), zoneId, action: "done", points: result.pointsAwarded });
  }

  if (msg.action === ACTION_SNOOZE_10) {
    await scheduleZone(zoneId, 10);
    await appendLog({ ts: Date.now(), zoneId, action: "snooze10" });
  }

  if (msg.action === ACTION_SNOOZE_TOMORROW) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(9, 0, 0, 0);
    const deltaMin = Math.max(1, Math.ceil((tomorrow.getTime() - Date.now()) / 60000));
    await scheduleZone(zoneId, deltaMin);
    await appendLog({ ts: Date.now(), zoneId, action: "tomorrow" });
  }

  return { ok: true };
}

async function deliverToastToPage(payload, reason) {
  const tabId = await getToastTargetTabId();
  if (!Number.isInteger(tabId)) {
    return false;
  }

  try {
    await chrome.tabs.sendMessage(tabId, {
      type: "show_toast",
      payload,
      reason
    });
    return true;
  } catch {
    return false;
  }
}

async function getToastTargetTabId() {
  const state = await getState();
  const focus = state[STORAGE_KEYS.FOCUS] || {};
  if (Number.isInteger(focus.lastTabId)) {
    return focus.lastTabId;
  }

  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return activeTab?.id ?? null;
}

async function applyDebugDemoLevel8(state) {
  const now = Date.now();
  const dayKey = dayKeyFromTs(now);
  const weekKey = weekKeyFromTs(now);

  const profile = {
    ...(state[STORAGE_KEYS.PROFILE] || {}),
    xp: 420,
    level: 4,
    streakDays: 6,
    lastCompletedDay: dayKey
  };

  const stats = normalizeStatPeriods(state[STORAGE_KEYS.STATS] || { achievements: [] });
  stats.today = {
    dayKey,
    completed: 9,
    skipped: 1,
    points: 90
  };
  stats.week = {
    weekKey,
    completed: 42,
    points: 420
  };
  stats.achievements = [
    { id: "first_done", label: "Перший крок", unlockedAt: now - (5 * 24 * 60 * 60 * 1000) },
    { id: "ten_done", label: "10 вправ виконано", unlockedAt: now - (2 * 24 * 60 * 60 * 1000) },
    { id: "streak_3", label: "Серія 5 днів", unlockedAt: now - (24 * 60 * 60 * 1000) }
  ];

  await updateState({
    [STORAGE_KEYS.PROFILE]: profile,
    [STORAGE_KEYS.STATS]: stats
  });
  await appendLog({ ts: now, action: "debug-demo-level8" });
}
