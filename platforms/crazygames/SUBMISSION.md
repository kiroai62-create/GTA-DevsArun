# Quayside Rush on CrazyGames (Full Launch)

SDK: CrazyGames HTML5 SDK v3 (`https://sdk.crazygames.com/crazygames-sdk-v3.js`), loaded in `<head>`.

| Requirement | Where it happens |
| --- | --- |
| `SDK.init()` before anything else | `wrapper.js`, with an 8 s guard so a blocked SDK never stalls the game |
| `loadingStart()` / `loadingStop()` | Around asset/world loading; `loadingStop` fires when the menu is interactive |
| `gameplayStart()` / `gameplayStop()` | Start/resume of a job vs. pause menu, results screen, ads, tab switch, main menu |
| Midgame ad | Between jobs (Next job / New job), skipped after the first two tutorial jobs |
| Rewarded ad | Only from explicit buttons: "Call a lawyer" (busted) and "Extra 30 seconds" (time up) |
| `muteAudio` setting | Applied at boot and on every settings change; overrides the in-game toggles |
| Progress | `SDK.data` (cloud-synced); localStorage when the SDK is unavailable |
| `happytime()` | Only on rank up / new best payout |
| Fullscreen button | None in game (CrazyGames provides it) |
| Adblock | Game works fully without the SDK; rewarded buttons simply fail with a message |

Build: ~315 KB, 13 files, no external requests other than the SDK.

Upload: zip the **contents** of this folder (`index.html` at the zip root) and upload it in the dashboard. Store art is in `marketing/` on the `main` branch.
