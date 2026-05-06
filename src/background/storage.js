import { ALL_ZONE_IDS, ZONES } from "../data/exercises.js";

export const STORAGE_KEYS = {
  SETTINGS: "settings",
  PROFILE: "profile",
  STATS: "stats",
  LOG: "notificationLog",
  FOCUS: "focusState"
};

const DAY_MS = 24 * 60 * 60 * 1000;

function defaultIntervals() {
  const entries = ALL_ZONE_IDS.map((zoneId) => [zoneId, ZONES[zoneId].intervalMin]);
  return Object.fromEntries(entries);
}

export function buildDefaults() {
  const now = Date.now();
  return {
    [STORAGE_KEYS.SETTINGS]: {
      selectedZones: ["neck", "eyes"],
      intervalsMin: defaultIntervals(),
      enabled: true,
      debugMode: false,
      snoozeUntilTs: 0,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
    },
    [STORAGE_KEYS.PROFILE]: {
      xp: 0,
      level: 1,
      streakDays: 0,
      lastCompletedDay: ""
    },
    [STORAGE_KEYS.STATS]: {
      today: {
        dayKey: dayKeyFromTs(now),
        completed: 0,
        skipped: 0,
        points: 0
      },
      week: {
        weekKey: weekKeyFromTs(now),
        completed: 0,
        points: 0
      },
      achievements: []
    },
    [STORAGE_KEYS.LOG]: [],
    [STORAGE_KEYS.FOCUS]: {
      typingUntilTs: 0,
      fullscreenUntilTs: 0,
      lastTabId: null
    }
  };
}

export function dayKeyFromTs(ts) {
  const d = new Date(ts);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

export function weekKeyFromTs(ts) {
  const d = new Date(ts);
  const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((date - yearStart) / DAY_MS) + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

export async function bootstrapStorage() {
  const defaults = buildDefaults();
  const current = await chrome.storage.local.get(Object.keys(defaults));
  const patch = {};

  for (const key of Object.keys(defaults)) {
    if (current[key] === undefined) {
      patch[key] = defaults[key];
    }
  }

  if (Object.keys(patch).length > 0) {
    await chrome.storage.local.set(patch);
  }
}

export async function getState() {
  const values = await chrome.storage.local.get([
    STORAGE_KEYS.SETTINGS,
    STORAGE_KEYS.PROFILE,
    STORAGE_KEYS.STATS,
    STORAGE_KEYS.LOG,
    STORAGE_KEYS.FOCUS
  ]);
  return values;
}

export async function updateState(partial) {
  await chrome.storage.local.set(partial);
}

export async function appendLog(entry) {
  const { [STORAGE_KEYS.LOG]: log = [] } = await chrome.storage.local.get(STORAGE_KEYS.LOG);
  const merged = [entry, ...log].slice(0, 100);
  await chrome.storage.local.set({ [STORAGE_KEYS.LOG]: merged });
}

export function normalizeStatPeriods(stats) {
  const now = Date.now();
  const currentDay = dayKeyFromTs(now);
  const currentWeek = weekKeyFromTs(now);

  if (!stats.today || stats.today.dayKey !== currentDay) {
    stats.today = { dayKey: currentDay, completed: 0, skipped: 0, points: 0 };
  }
  if (!stats.week || stats.week.weekKey !== currentWeek) {
    stats.week = { weekKey: currentWeek, completed: 0, points: 0 };
  }
  return stats;
}
