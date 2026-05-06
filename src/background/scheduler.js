export const ALARM_PREFIX = "zone:";
export const DAILY_RESET_ALARM = "daily-reset";

export function zoneAlarmName(zoneId) {
  return `${ALARM_PREFIX}${zoneId}`;
}

export function parseZoneAlarmName(name) {
  if (!name || !name.startsWith(ALARM_PREFIX)) {
    return null;
  }
  return name.slice(ALARM_PREFIX.length);
}

export async function scheduleZone(zoneId, delayMin) {
  const when = Date.now() + Math.max(1, delayMin) * 60 * 1000;
  await chrome.alarms.create(zoneAlarmName(zoneId), { when });
  return when;
}

export async function scheduleSelectedZones(settings, now = Date.now()) {
  const jobs = [];
  for (const zoneId of settings.selectedZones || []) {
    const delayMin = settings.intervalsMin?.[zoneId] || 60;
    const when = now + delayMin * 60 * 1000;
    jobs.push(chrome.alarms.create(zoneAlarmName(zoneId), { when }));
  }
  await Promise.all(jobs);
}

export async function rescheduleAll(settings) {
  const alarms = await chrome.alarms.getAll();
  await Promise.all(alarms.map((alarm) => chrome.alarms.clear(alarm.name)));
  await scheduleSelectedZones(settings);
  await chrome.alarms.create(DAILY_RESET_ALARM, {
    periodInMinutes: 60
  });
}
