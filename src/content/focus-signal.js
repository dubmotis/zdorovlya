const TYPE_WINDOW_MS = 2000;
const TYPE_MIN_KEYS = 5;
const HOLD_MS = 5 * 60 * 1000;

let activeToastEl = null;

let keyTimestamps = [];
let lastTypingSignal = 0;
let lastFullscreenSignal = 0;

function now() {
  return Date.now();
}

function reportFocus(eventType, untilTs) {
  chrome.runtime.sendMessage({
    type: "focus_signal",
    eventType,
    untilTs
  });
}

function sendToastAction(action, zoneId) {
  chrome.runtime.sendMessage({
    type: "toast_action",
    action,
    zoneId
  });
}

function removeActiveToast() {
  if (activeToastEl) {
    activeToastEl.remove();
    activeToastEl = null;
  }
}


function showToast(payload, reason) {
  removeActiveToast();

  let dopamineShown = false;

  const toast = document.createElement("section");
  toast.className = "health-toast";
  toast.innerHTML = `
    <div class="health-toast__shell">
      <div class="health-toast__header">
        <div>
          <div class="health-toast__eyebrow">${payload.zoneLabel}</div>
          <h2 class="health-toast__title">${payload.title}</h2>
        </div>
        <button class="health-toast__close" type="button" aria-label="Закрити">×</button>
      </div>
      <p class="health-toast__motivation">${payload.motivation}</p>
      <div class="health-toast__steps">
        <h3>Вправи</h3>
        <ol>
          ${payload.steps.map((step) => `<li>${step}</li>`).join("")}
        </ol>
      </div>
      <div class="health-toast__footer">
        <a href="${payload.sourceUrl}" target="_blank" rel="noreferrer">${payload.sourceTitle}</a>
        <span class="health-toast__reason">${reason === "debug" ? "Preview" : "Reminder"}</span>
      </div>
      <div class="health-toast__actions">
        ${payload.actions
          .map(
            (action) => `<button type="button" data-action="${action.action}">${action.title}</button>`
          )
          .join("")}
      </div>
    </div>
  `;

  const closeBtn = toast.querySelector(".health-toast__close");
  closeBtn.addEventListener("click", removeActiveToast);

  // Add dopamine message container after actions
  const actionsDiv = toast.querySelector(".health-toast__actions");
  const dopamineDiv = document.createElement("div");
  dopamineDiv.className = "health-toast__fact";
  dopamineDiv.style.display = "none";
  actionsDiv.insertAdjacentElement("afterend", dopamineDiv);

  toast.querySelectorAll("button[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "done") {
        dopamineDiv.textContent = "🎉 " + payload.dopamine;
        dopamineDiv.style.display = "block";
        dopamineShown = true;
        sendToastAction(action, payload.zoneId);
        // Do not close toast, let user close manually
      } else {
        sendToastAction(action, payload.zoneId);
        removeActiveToast();
      }
    });
  });

  document.documentElement.appendChild(toast);
  activeToastEl = toast;

  // Only auto-close if dopamine not shown
  window.setTimeout(() => {
    if (activeToastEl === toast && !dopamineShown) {
      removeActiveToast();
    }
  }, 15000);
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg?.type === "show_toast" && msg.payload) {
    showToast(msg.payload, msg.reason);
  }
});

window.addEventListener("keydown", () => {
  const ts = now();
  keyTimestamps.push(ts);
  keyTimestamps = keyTimestamps.filter((x) => ts - x <= TYPE_WINDOW_MS);

  if (keyTimestamps.length >= TYPE_MIN_KEYS && ts - lastTypingSignal > 1000) {
    lastTypingSignal = ts;
    reportFocus("typing", ts + HOLD_MS);
  }
});

document.addEventListener("fullscreenchange", () => {
  const ts = now();
  if (document.fullscreenElement && ts - lastFullscreenSignal > 1000) {
    lastFullscreenSignal = ts;
    reportFocus("fullscreen", ts + HOLD_MS);
  }
});

const toastStyle = document.createElement("style");
toastStyle.textContent = `
  .health-toast {
    position: fixed;
    inset: 24px 24px auto auto;
    z-index: 2147483647;
    width: min(420px, calc(100vw - 32px));
    pointer-events: auto;
  }

  .health-toast__shell {
    border-radius: 20px;
    padding: 16px;
    background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(245,249,244,0.98));
    color: #1b2a1f;
    box-shadow: 0 18px 45px rgba(20, 38, 28, 0.22);
    border: 1px solid rgba(80, 110, 88, 0.2);
    backdrop-filter: blur(8px);
    font-family: Nunito, "Segoe UI", sans-serif;
  }

  .health-toast__header {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: 12px;
  }

  .health-toast__eyebrow {
    font-size: 12px;
    color: #5b6d61;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 4px;
  }

  .health-toast__title {
    margin: 0;
    font-size: 18px;
    line-height: 1.2;
  }

  .health-toast__close {
    border: 0;
    background: transparent;
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
    color: #5b6d61;
  }

  .health-toast__motivation,
  .health-toast__fact,
  .health-toast__footer {
    margin: 12px 0 0;
    font-size: 14px;
    line-height: 1.45;
  }

  .health-toast__steps {
    margin-top: 12px;
  }

  .health-toast__steps h3 {
    margin: 0 0 8px;
    font-size: 13px;
  }

  .health-toast__steps ol {
    margin: 0;
    padding-left: 20px;
    display: grid;
    gap: 6px;
  }

  .health-toast__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }

  .health-toast__footer a {
    text-decoration: none;
    font-weight: 700;
  }

  .health-toast__reason {
    font-size: 12px;
    color: #5b6d61;
  }

  .health-toast__actions {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 14px;
  }

  .health-toast__actions button {
    border: 0;
    border-radius: 12px;
    padding: 10px 8px;
    background: #1b2a1f;
    color: #fff;
    font-size: 13px;
    cursor: pointer;
  }
`;
document.documentElement.appendChild(toastStyle);
