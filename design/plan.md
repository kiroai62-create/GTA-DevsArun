# Quayside Rush: 3D production pass

Process follows the OpenGame `game` skill (skills-v2/game): Full Track, `sandbox-explore` architecture,
no paid media (all art is procedural), one consolidated headless verification, cover captured from the live game.

## Style prefix (pinned)

Night harbor city, stylized low-poly 3D with a tilted top-down chase camera. Six-color palette only
(ink #0f1220, slate #2a3048, mist #e8ecf6, amber #ffb547, teal #3ad1c3, coral #ff4d6a) plus exact mixes.
Moonlight key from the west-north-west, shadows fall down-right on screen. Warm sodium street light pools,
amber/teal lit windows, coral and teal police strobes. Fog fades the far city into ink.

## Invariants

1. Simulation, jobs, heat, economy, UI and the seven platform wrappers stay unchanged; only the presentation layer changes.
2. The renderer keeps the existing interface (`resize`, `draw`, `drawMinimap`, `w`, `h`), so `/core` stays SDK-free.
3. Screen-up is north during play, so keyboard, touch stick and on-foot controls keep their meaning.
4. If WebGL is unavailable or fails, the game falls back to the 2D renderer without errors.
5. Frame time adapts: render resolution and shadow quality step down when the frame rate drops.

## Scene breakdown

| Layer | Technique |
|---|---|
| Ground (roads, sidewalks, lots, parks, markings, wear) | Existing 2D ground painter baked into 512-unit texture tiles, streamed around the camera |
| Buildings | Merged geometry per facade style (office glass, row/shop, house, warehouse, container) with window atlases and emissive lit windows; setback tiers, parapets, rooftop plant, tanks, billboards, awnings, gabled house roofs, helipads |
| Landmarks | Juno's Garage sign and roller door, gantry crane with moving trolley, fountains, piers with quay walls |
| Water | Custom shader: swell, glints, quay foam, wobbling lamp reflections, fog |
| Vehicles | Procedural low-poly cars per type (coupe, sedan, hatch, van, police): paint, glass, wheels, head/tail lights, brake lights, police light bar, ground headlight beams |
| People | Low-poly pedestrians with walk cycle and knock-down pose |
| Street lights | Instanced poles and heads with additive light pools |
| Gameplay overlays | 3D route ribbon with moving dots, ground job rings, billboarded cargo-tag pins; 2D overlay for particles, floating text, off-screen arrow, vignette, flash and heat tint |
| Camera | Perspective, 56 degree pitch during play; slow orbiting low-angle skyline shots behind the menu |

## Verification

- `window.__omGame.runSelfTests()` in test builds: renderer mode, scene built, tiles streaming, no NaN camera, player mesh in sync, gameplay state transitions.
- Existing suites: flows (1280x720, 800x450), platforms (7 SDK mocks), smoke (desktop, phone portrait, phone landscape, Russian), autodrive soak.
- Gallery screenshots of every screen; one focused visual polish pass.
