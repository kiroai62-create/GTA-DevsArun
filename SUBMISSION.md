# Quayside Rush on GamePix

SDK: GamePix JavaScript SDK v3 with `window.GamePixConfig = { lifecycle: 'manual' }` set before it loads.

| Requirement | Where it happens |
| --- | --- |
| SDK loaded before the game | `<head>`, before `game.js` |
| Pause / resume handlers (pause also mutes) | `GamePix.events.on('pause' / 'resume')`, idempotent |
| `lifecycle.loading(%)` → `lifecycle.loaded()` | Real loader progress; `loaded()` when the menu is interactive |
| `lifecycle.gameStart()` | When the first job actually starts |
| `ads.interstitial()` | At breaks between jobs |
| `ads.reward()` | Only from explicit buttons; reward only when `success` is true |
| Saves | localStorage under a fixed key, read with `getItem` (GamePix syncs it) |
| `happyMoment` / `sadMoment` | Rank up / busted or failed job |

Upload: zip the **contents** of this folder (`index.html` at the zip root) and upload it in the dashboard. Store art is in `marketing/` on the `main` branch.
