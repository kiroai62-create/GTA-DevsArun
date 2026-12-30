# Quayside Rush on Playgama (Bridge SDK)

One build for every portal Playgama distributes to. `playgama-bridge-config.json` must stay next to `index.html`.

| Required step (Playgama docs) | Where it happens |
| --- | --- |
| Bridge is the first, synchronous script | First tag in `<head>` (CDN `v2/stable`) |
| `bridge.initialize()` before the game loads | `wrapper.js`; `game.js` defines the API only and draws nothing until `init` |
| Loading progress | `bridge.setGameLoadingProgress(%)` from the game's loader |
| `game_ready` | Sent when the menu is interactive |
| Language | `bridge.platform.language` (English and Russian shipped, English fallback) |
| Storage | Only `bridge.storage`; read once at start, written on job end / purchase / settings change, plus a 30 s checkpoint |
| Pause & audio | `PAUSE_STATE_CHANGED`, `AUDIO_STATE_CHANGED`, `isAudioEnabled` at start |
| Interstitial | `showInterstitial('job_break')` at job breaks; Bridge enforces intervals (no game-side timer) |
| Rewarded | Button hidden unless `isRewardedSupported`; reward only on the `rewarded` state |
| Lifecycle messages | `level_started`, `level_completed`, `level_failed`, `level_paused`, `level_resumed`, `player_got_achievement` |

Note: the current Bridge docs list `in_game_loading_started/stopped` and `level_*` messages; there are no `gameplay_started/stopped` messages, so the `level_*` set is used for gameplay boundaries.

Upload: zip the **contents** of this folder (`index.html` at the zip root) and upload it in the dashboard. Store art is in `marketing/` on the `main` branch.
