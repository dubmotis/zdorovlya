import { EXERCISES, ZONES } from "../data/exercises.js";

export const ACTION_DONE = "done";
export const ACTION_SNOOZE_10 = "snooze10";
export const ACTION_SNOOZE_TOMORROW = "tomorrow";

export function pickExercise(zoneId) {
  const list = EXERCISES[zoneId] || EXERCISES.neck;
  const index = Math.floor(Math.random() * list.length);
  return list[index];
}

function buildToastPayload(zoneId) {
  const zone = ZONES[zoneId];
  const ex = pickExercise(zoneId);
  const toastId = `health-toast:${zoneId}:${Date.now()}`;

  return {
    toastId,
    zoneId,
    zoneLabel: zone.label,
    title: ex.title,
    motivation: ex.motivation,
    steps: ex.steps,
    dopamine: ex.dopamine,
    sourceTitle: ex.sourceTitle,
    sourceUrl: ex.sourceUrl,
    exercise: ex,
    actions: [
      { action: ACTION_DONE, title: "Готово!</br> (+10 балів)" },
      { action: ACTION_SNOOZE_10, title: "Відкласти </br> (на 10 хв)" },
      { action: ACTION_SNOOZE_TOMORROW, title: "До завтра" }
    ]
  };
}

export async function showExerciseNotification(zoneId) {
  return buildToastPayload(zoneId);
}

export async function showDebugPreviewNotification(zoneId) {
  return buildToastPayload(zoneId);
}
