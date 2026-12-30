# Quayside Rush on GameDistribution

**Before upload:** set `window.QR_GD_GAME_ID` in `index.html` to the Game ID from the GameDistribution dashboard.

| Requirement | Where it happens |
| --- | --- |
| `GD_OPTIONS` defined before the SDK | Inline `<script>` in `<head>`; the SDK (`main.min.js`) loads at page start, not on a click |
| `SDK_GAME_PAUSE` / `SDK_GAME_START` | Pause / resume all game logic, timers and audio |
| `showAd()` | When the player presses Play, and at each break between jobs (`showAd('interstitial')`) |
| Rewarded | `preloadAd('rewarded')` after `SDK_READY`; the button only shows when an ad is preloaded; reward granted when `showAd('rewarded')` resolves |

Test locally with `gdsdk.openConsole()` in the browser console.

Upload: zip the **contents** of this folder (`index.html` at the zip root) and upload it in the dashboard. Store art is in `marketing/` on the `main` branch.
