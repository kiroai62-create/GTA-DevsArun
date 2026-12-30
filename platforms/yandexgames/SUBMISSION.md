# Quayside Rush on Yandex Games

SDK: `<script src="/sdk.js">` (served by Yandex for hosted games). Use the console's draft and test modes to check; the SDK is not available on other hosts, where the game runs without it.

| Requirement | Where it happens |
| --- | --- |
| `YaGames.init()` | First thing in `wrapper.js` (8 s guard) |
| `LoadingAPI.ready()` | When the menu is interactive and no loader is visible |
| `GameplayAPI.start()` / `stop()` | Job start/resume vs. pause menu, results, ads, tab switch, main menu |
| `game_api_pause` / `game_api_resume` | Pause / resume game and audio |
| `adv.showFullscreenAdv` | At breaks between jobs; the game continues on `onClose` / `onError` / `onOffline` |
| `adv.showRewardedVideo` | Only from explicit buttons; reward only after `onRewarded` |
| Language | `environment.i18n.lang`; full Russian localisation, English fallback |
| Saves | `player.setData` (cloud) mirrored to localStorage; the newer profile wins on load |

Publish this game only once in your Yandex console (no duplicate drafts).

Upload: zip the **contents** of this folder (`index.html` at the zip root) and upload it in the dashboard. Store art is in `marketing/` on the `main` branch.
