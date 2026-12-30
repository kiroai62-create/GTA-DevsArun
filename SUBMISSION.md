# Quayside Rush on GameMonetize

**Before upload:** set `window.QR_GM_GAME_ID` in `index.html` to the Game ID from Account > My games, then run **Verify Game** in the dashboard.

| Requirement | Where it happens |
| --- | --- |
| `SDK_OPTIONS` before `sdk.js` | Inline `<script>` in `<head>` |
| `SDK_GAME_PAUSE` / `SDK_GAME_START` | Pause / resume game logic and audio |
| `sdk.showBanner()` | On Play and at each break between jobs; the game waits for `SDK_GAME_START` (or continues after 1.8 s if no ad starts) |
| Rewarded | Not offered: the GameMonetize HTML5 SDK documents no rewarded format, so the reward buttons are hidden |

Upload: zip the **contents** of this folder (`index.html` at the zip root) and upload it in the dashboard. Store art is in `marketing/` on the `main` branch.
