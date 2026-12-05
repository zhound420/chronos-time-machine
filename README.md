# CHRONOS: The Time Machine

An interactive 3D historical time machine — explore 5,000 years of human civilization on a
living globe. Built with Three.js/WebGL, no build step, no external services: fully offline.

## Run it

```bash
cd <this folder>
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static file server works (`npx serve`, `php -S`, etc.). A server is required because the
app uses ES modules; opening `index.html` directly from disk will be blocked by the browser.

## The experience

- **Explore** — drag the globe, scroll to zoom, drag the timeline from 3000 BCE to the present.
  Empires grow and shrink as glowing dot-clouds; cities rise, peak, and vanish; trade routes and
  migrations pulse along the ground. Click any territory to inspect a civilization; click cities
  for their story.
- **Events** — 46 major battles, foundings, inventions, migrations, discoveries, and collapses
  as pulsing markers. Select one and the camera flies to its location while time snaps to its year.
- **Compare** — split-screen with two independently set dates on synchronized globes
  (e.g. the Mediterranean in 200 BCE vs 200 CE).
- **Butterfly Effect** — five clearly-labeled hypothetical turning points (Rome never falls,
  the Library of Alexandria survives, the Mongols stay unified, the Han survives, Carthage wins).
  Activating one overlays the hypothetical territory in electric blue. Nothing here is presented
  as fact.

Keyboard: `←`/`→` nudge the year (Shift = ×10), `Space` plays/pauses, `Esc` closes panels.

## Data model & confidence

All history lives in structured datasets under `js/data/`:

| File | Contents |
|---|---|
| `civilizations1.js` / `civilizations2.js` | 47 civilizations, 88 eras, 182 territorial polygons |
| `events.js` | 46 events (battle / founding / invention / migration / discovery / collapse) |
| `cities.js` | 58 cities with foundation dates and population estimates |
| `routes.js` | 7 trade routes + 4 migration patterns with active year ranges |
| `scenarios.js` | 5 butterfly-effect scenarios with plausible consequences |
| `land.js` | simplified Natural Earth 110m coastlines (public domain) |

Confidence tiers are surfaced in the UI (About panel):

- **Verified** — dates and events anchored in standard chronology.
- **Approximate** — territorial extents are coarse scholarly approximations. Pre-modern frontiers
  were never fixed lines; the dot-cloud rendering is deliberately honest about that.
- **Hypothetical** — Butterfly Effect content only, always labeled.

Territories are rendered as point clouds sampled from era polygons on the GPU: each dot carries
birth/death years, and a `uYear` uniform fades them in and out, which is what makes dragging the
timeline animate expansion and contraction smoothly.

## Tests

```bash
node tools/smoke.mjs          # data integrity + sampling performance checks
node tools/browser-test.mjs   # headless-Chrome run: boots the app, exercises all
                              # modes + interactions, asserts zero page errors
```

(`browser-test.mjs` requires `npm install` once for puppeteer.)

## Structure

```
index.html            app shell
css/style.css         design system (graphite / gold / electric blue)
js/main.js            state, modes, raycasting, render loop
js/core/scene.js      renderer, custom orbit controls, cinematic fly-to
js/core/earth.js      ocean, dot-matrix land, graticule, atmosphere, stars
js/core/territory.js  civilization + city + hypothetical dot shaders
js/core/routes.js     trade/migration arc shaders
js/core/events.js     event markers
js/ui/timeline.js     cinematic timeline (bands, ticks, playhead, playback)
js/ui/panels.js       drawers: index, civ/city/event detail, scenarios
js/vendor/            Three.js r160 (vendored, offline)
```

## Performance notes

- ~22k territory dots + ~8k land dots + stars: all static buffers, year-driven on the GPU.
- Point sprites with additive blending, no post-processing, pixel ratio capped at 2.
- Raycasting throttled to ~14 Hz and hemisphere-filtered.
- Compare mode renders the scene twice per frame with scissor viewports (two `uYear` passes).