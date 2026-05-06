import { dayKeyFromTs, normalizeStatPeriods, weekKeyFromTs } from "./storage.js";

const XP_PER_DONE = 10;
const LEVEL_TITLES = [
  "Диванна картопля",
  "Ой, щось хруснуло",
  "Адепт комп'ютерного крісла",
  "Почесний клієнт остеохондрозу",
  "Професійний сутулик",
  "Майстер відкладання на 10 хв",
  "Залізяка, що заіржавіла",
  "Навіщо я це встановив?",
  "Починаю підозрювати, що в мене є тіло",
  "Перехідний етап: Може, варто розім'ятися?",
  "Юний розминальник",
  "Вже не зовсім скам'янілий",
  "Навчився крутити головою на 90 градусів",
  "Шия функціонує на 15%",
  "Почав помічати світ за межами монітора",
  "Коліна більше не скриплять, як двері в жахастиках",
  "Адепт мікро-перерв",
  "Вперше зробив вправу без ниття",
  "Відчуваю приплив дофаміну (чи це просто кава?)",
  "Я - не робот",
  "Ентузіаст розминки",
  "Вже не 'Креветка', а 'Креветка-спортсмен'",
  "Спина робить спробу випрямитися",
  "Світогляд розширюється (буквально, через шию)",
  "Половина шляху до суперлюдини",
  "О, я можу торкнутися пальців ніг!",
  "Корпоративний атлет",
  "Твій хребет тихо дякує тобі",
  "Вже не так важко відірватися від коду/таблиць",
  "Майстер балансу між роботою та розминкою",
  "Адепт розтяжки",
  "Голова повертається на всі 180 градусів",
  "Впевнений користувач власного тіла",
  "Твій стілець сумує за твоєю сутулістю",
  "Очі бачать краще, ніж в 4K",
  "Вже не хрущу",
  "Адепт ергономіки",
  "Кожен хребець C1-C7 під контролем",
  "Роблю розминку навіть під час мітингів",
  "Людина, що вижила в офісі",
  "Залізний хребет",
  "Володар власної постави",
  "Рівень: Гнучкість",
  "Гроза остеохондрозу",
  "Виглядаю так, ніби не працюю 12 годин за ПК",
  "Коліна - як у немовляти",
  "Енерджайзер-фрілансер",
  "Навіть йоги просять у мене поради",
  "Легенда здорового сидіння",
  "Бог ергономіки (Остаточна форма)"
];
const ACHIEVEMENTS = [
  { id: "first_done", threshold: 1, label: "Перший крок" },
  { id: "ten_done", threshold: 10, label: "10 вправ виконано" },
  { id: "streak_3", threshold: 3, label: "Серія 3 дні" }
];

export function xpToLevel(xp) {
  return Math.floor(xp / 100) + 1;
}

export function levelToTitle(level) {
  const safeLevel = Number.isFinite(level) ? Math.max(1, Math.floor(level)) : 1;
  if (safeLevel <= LEVEL_TITLES.length) {
    return LEVEL_TITLES[safeLevel - 1];
  }
  return `${LEVEL_TITLES[LEVEL_TITLES.length - 1]} +${safeLevel - LEVEL_TITLES.length}`;
}

export function completeExercise(profile, stats, now = Date.now()) {
  const dKey = dayKeyFromTs(now);
  const wKey = weekKeyFromTs(now);
  const normalizedStats = normalizeStatPeriods(stats);

  profile.xp += XP_PER_DONE;
  profile.level = xpToLevel(profile.xp);

  if (profile.lastCompletedDay !== dKey) {
    const yesterday = dayKeyFromTs(now - 24 * 60 * 60 * 1000);
    if (profile.lastCompletedDay === yesterday) {
      profile.streakDays += 1;
    } else {
      profile.streakDays = 1;
    }
    profile.lastCompletedDay = dKey;
  }

  if (normalizedStats.today.dayKey !== dKey) {
    normalizedStats.today = { dayKey: dKey, completed: 0, skipped: 0, points: 0 };
  }
  if (normalizedStats.week.weekKey !== wKey) {
    normalizedStats.week = { weekKey: wKey, completed: 0, points: 0 };
  }

  normalizedStats.today.completed += 1;
  normalizedStats.today.points += XP_PER_DONE;
  normalizedStats.week.completed += 1;
  normalizedStats.week.points += XP_PER_DONE;

  unlockAchievements(profile, normalizedStats, now);
  return { profile, stats: normalizedStats, pointsAwarded: XP_PER_DONE };
}

export function skipExercise(stats) {
  const normalizedStats = normalizeStatPeriods(stats);
  normalizedStats.today.skipped += 1;
  return normalizedStats;
}

function unlockAchievements(profile, stats, now) {
  const unlocked = new Set((stats.achievements || []).map((a) => a.id));
  const totalCompleted = stats.week.completed;

  for (const rule of ACHIEVEMENTS) {
    if (unlocked.has(rule.id)) {
      continue;
    }

    const passed =
      (rule.id === "streak_3" && profile.streakDays >= rule.threshold) ||
      (rule.id !== "streak_3" && totalCompleted >= rule.threshold);

    if (passed) {
      stats.achievements.push({ id: rule.id, label: rule.label, unlockedAt: now });
      unlocked.add(rule.id);
    }
  }
}
