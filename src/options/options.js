import { ZONES } from "../data/exercises.js";

const zonesForm = document.getElementById("zonesForm");
const intervalsForm = document.getElementById("intervalsForm");
const enabledEl = document.getElementById("enabled");
const debugModeEl = document.getElementById("debugMode");
const statusEl = document.getElementById("status");

function renderForms(settings) {
  zonesForm.innerHTML = "";
  intervalsForm.innerHTML = "";

  for (const [zoneId, zone] of Object.entries(ZONES)) {
    const zoneLabel = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = zoneId;
    checkbox.checked = (settings.selectedZones || []).includes(zoneId);

    const span = document.createElement("span");
    span.textContent = zone.label;

    zoneLabel.append(checkbox, span);
    zonesForm.appendChild(zoneLabel);

    const iLabel = document.createElement("label");
    const iName = document.createElement("span");
    iName.textContent = zone.label;

    const iInput = document.createElement("input");
    iInput.type = "number";
    iInput.min = "10";
    iInput.max = "360";
    iInput.step = "5";
    iInput.value = String(settings.intervalsMin?.[zoneId] ?? zone.intervalMin);
    iInput.dataset.zoneId = zoneId;

    iLabel.append(iName, iInput);
    intervalsForm.appendChild(iLabel);
  }

  enabledEl.checked = settings.enabled !== false;
  debugModeEl.checked = settings.debugMode === true;
}

async function loadSettings() {
  const { settings } = await chrome.storage.local.get("settings");
  renderForms(settings);
}

function collectSettings(baseSettings) {
  const selectedZones = [];
  const intervalsMin = { ...(baseSettings.intervalsMin || {}) };

  zonesForm.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    if (checkbox.checked) {
      selectedZones.push(checkbox.value);
    }
  });

  intervalsForm.querySelectorAll('input[type="number"]').forEach((input) => {
    const zoneId = input.dataset.zoneId;
    const value = Number(input.value);
    intervalsMin[zoneId] = Number.isFinite(value) ? Math.min(360, Math.max(10, value)) : ZONES[zoneId].intervalMin;
  });

  return {
    ...baseSettings,
    selectedZones,
    intervalsMin,
    enabled: enabledEl.checked,
    debugMode: debugModeEl.checked
  };
}

async function save() {
  const { settings } = await chrome.storage.local.get("settings");
  const nextSettings = collectSettings(settings);

  if (nextSettings.selectedZones.length === 0) {
    statusEl.textContent = "Оберіть хоча б одну зону.";
    return;
  }

  await chrome.storage.local.set({ settings: nextSettings });
  await chrome.runtime.sendMessage({ type: "settings_updated" });

  statusEl.textContent = "Збережено.";
  setTimeout(() => {
    statusEl.textContent = "";
  }, 1800);
}

document.getElementById("saveBtn").addEventListener("click", save);
loadSettings();
