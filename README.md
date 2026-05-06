# Health Extension (MVP)

Manifest V3 Chrome extension for smart micro-break reminders and light gamification.

## Features

- Onboarding/settings for body zones and reminder intervals.
- Dynamic reminders by zone cadence via chrome.alarms.
- Idle handling via chrome.idle: if inactive, timer is reset by rescheduling.
- Focus-aware postponement (typing/fullscreen) using content script signals.
- System notifications with actions:
  - Done (+10 points)
  - Snooze 10 minutes
  - Click notification body to snooze until tomorrow (Chrome notifications support only 2 action buttons).
- Popup dashboard with level, streak, XP bar, today/week stats, achievements.
- Privacy-first: all data in chrome.storage.local only.

## Load in Chrome

1. Open chrome://extensions
2. Enable Developer mode
3. Click Load unpacked
4. Select extension folder

## Notes

- This MVP uses curated local exercise content with source links.
- No external APIs or telemetry are used.
