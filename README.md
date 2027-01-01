# Quayside Rush

A 3D getaway-driver game for the browser. You drive for Juno, a fixer in the harbor city of Port Halden: run parcels, ferry passengers and move hot cargo against the clock, shake off the police, and spend your pay on tuning in Juno's workshop.

![Cover](marketing/cover-1280x720.png)

## Screenshots

| | |
|---|---|
| ![Main menu](docs/screenshots/01-menu.jpg) | ![Gameplay](docs/screenshots/02-gameplay.jpg) |
| Main menu | Gameplay HUD, GPS route and minimap |
| ![Waterfront](docs/screenshots/03-waterfront.jpg) | ![Traffic junction](docs/screenshots/04-traffic-junction.jpg) |
| Harbor waterfront | Signalled junction with trucks and bikes |
| ![Police roadblock](docs/screenshots/05-police-roadblock.jpg) | ![Free roam](docs/screenshots/06-free-roam.jpg) |
| Police roadblock at four stars | Free roam with job markers |
| ![On foot](docs/screenshots/07-on-foot.jpg) | ![Workshop](docs/screenshots/08-workshop.jpg) |
| On foot | Workshop upgrades |
| ![Job complete](docs/screenshots/09-job-complete.jpg) | ![Settings](docs/screenshots/10-settings.jpg) |
| Job complete | Settings |
| ![Pause](docs/screenshots/11-pause.jpg) | ![Phone gameplay](docs/screenshots/13-phone-gameplay.jpg) |
| Pause menu | Phone with touch controls |

## What's in the game

- **A lit 3D night city** (WebGL via three.js): office towers with lit floors, old-town rows with shopfronts and awnings, gabled hillside houses, rooftop plant, billboards, helipads, a working gantry crane, animated harbor water with lamp reflections, and a chase camera that eases in from slow skyline shots behind the menu. Devices without WebGL2 get the full game on the 2D renderer automatically (`?renderer=2d` forces it).
- **One hand-built city** (generated from a fixed seed, so it is the same every time): downtown towers, old-town rows, hillside houses, a park, a civic plaza, a container yard with a gantry crane, docks, piers and the waterfront.
- **Living streets**: lane-following traffic that yields, honks and gets spooked; sedans, vans, box trucks and motorbikes; pedestrians on every sidewalk; parked cars and bikes you can take.
- **Traffic signals**: every main junction runs a 7.5 s green / 2 s amber cycle, and traffic queues at red lights. Running a red light in front of a patrol car counts as a crime.
- **Drive or walk**: get out anywhere, take any civilian car (taking an occupied one draws heat), and repair at Juno's garage.
- **Four job types**: Parcel Run, Passenger (a comfort meter turns smooth driving into tips), Hot Cargo (the drop only opens once you lose the police) and Express Route (three stops; each stop adds time).
- **Heat**: up to five stars. Ramming cruisers, knocking pedestrians over (they get back up) and carjacking raise it. Crimes seen by a cruiser add more heat than unseen ones. A patrol car cruises the city at zero stars; at higher heat, cruisers search your last known position, wrecking one calls in backup, and from four stars the police set roadblocks ahead of you. Break line of sight to cool off, or hide in Juno's garage for a moment to clear heat. Stop next to a cruiser for too long and you are busted.
- **Free roam**: after any job, drive the city freely and roll into one of three job markers to start the next job. Getting busted in free roam costs bail and sends you back to the garage.
- **Car damage and recovery**: cars dent and smoke as they take damage. A stuck car can be flipped back onto the road (R, or the on-screen prompt).
- **Radio**: two stations, Quay 97.1 (the adaptive score) and Lowtide 88.4 (lofi), or off. Press T in a car.
- **Minimap**: rotates with your car or stays north-up (Settings), and shows the route, job markers and police.
- **Style pay**: drifts and near misses pay out on the spot.
- **Progression**: six ranks, tighter timers and better-paying jobs as you rank up, and four upgrade tracks (engine, tires, roll cage, "cool head").
- **Controls**: keyboard, gamepad and touch (one-thumb stick plus brake, drift, car, horn and radio buttons). Text is in English and Russian.

The game has no weapons. It keeps the genre's open-city chase loop without the violence, so the same build is acceptable on family-oriented portals.

## Repository layout

```
core/                 platform-agnostic game (no portal SDK references)
  src/                engine, simulation, UI, audio (all synthesized), i18n
  src/render3d.js, src/r3d/   WebGL renderer (city, vehicles, people, water, route)
  src/render.js       2D renderer: fallback, ground baking, minimap and overlay
  assets/             fonts (OFL), icon
  index.html          standalone page
platforms/<name>/     index.html + wrapper.js (+ config) per portal; dist/ is built, gitignored
scripts/build-all.js  builds core, then every platform bundle into platforms/<name>/dist
scripts/make-icons.js, make-marketing.js   icon PNGs and store art from real game frames
tests/                headless Playwright tests (smoke, full flows, autopilot, platform wrappers)
marketing/            covers, thumbnails, screenshots, 512 px icon
```

Each `release/<name>` branch holds only that platform's built output, ready to zip and upload.

## Core lifecycle API

Wrappers talk to the game only through `window.QuaysideRush`:

```js
QuaysideRush.onLoadStart(cb); QuaysideRush.onLoadProgress(cb); QuaysideRush.onLoadComplete(cb);
QuaysideRush.onGameplayStart(cb); QuaysideRush.onGameplayPause(cb); QuaysideRush.onGameplayResume(cb);
QuaysideRush.onLevelStart(cb); QuaysideRush.onLevelComplete(cb); QuaysideRush.onGameOver(cb); QuaysideRush.onHappyMoment(cb);
QuaysideRush.setAdProvider({ preroll(done), interstitial(done), rewarded(onSuccess, onFail), isRewardedAvailable() });
QuaysideRush.requestRewardedAd(onSuccess, onFail);
QuaysideRush.pause(reason); QuaysideRush.resume(reason); QuaysideRush.setMuted(bool);
QuaysideRush.init(container, { language, storage: { load(), save(str) }, muted });
```

The core pauses itself and suspends audio around every ad call, and it has timeouts so an SDK that never answers cannot lock up the game.

## Build and test

```bash
npm install
npx playwright install chromium         # tests only
node scripts/build-all.js               # core + all 7 platforms -> platforms/*/dist
node scripts/build-all.js --test        # test build (exposes internals to tests only)
node tests/flows.js                     # every job type, bust, time-up, rewarded, workshop, saves, tab hide
node tests/platforms.js                 # SDK call sequence per wrapper (mocked) + boot with live SDKs
node tests/autodrive.js                 # autopilot drives jobs through traffic to check timer fairness
node tests/features.js                  # signals, police patrol/search/roadblocks/backup, safehouse, radio, free roam, recovery
node tests/showcase.js                  # 3D screenshots of a junction, a roadblock and free roam
node tests/smoke.js build/core 800 450  # screenshots at a given size (add 1 for touch)
node tests/probe3d.js                   # 3D boot, self-tests (window.__omGame.runSelfTests) and chase screenshots
node scripts/serve.js platforms/crazygames/dist 8080
```

## Credits

- Fonts: [Sofia Sans Extra Condensed](https://fonts.google.com/specimen/Sofia+Sans+Extra+Condensed) (display) and [Sofia Sans](https://fonts.google.com/specimen/Sofia+Sans) (text), SIL Open Font License 1.1 (license files ship with the fonts).
- 3D rendering: [three.js](https://threejs.org), MIT License (`assets/LICENSE-three.txt`).
- Built following the game production workflow of the OpenGame `game` skill (plan in `design/plan.md`).
- All art, icons, music and sound effects are original to this project and generated in code.
