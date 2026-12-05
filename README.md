# CHRONOS: The Time Machine

An interactive 3D historical time machine — explore 5,000 years of human civilization on a
living globe. Built with Three.js/WebGL, no build step, no external services: fully offline.

**Live:** https://zhound420.github.io/chronos-time-machine/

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

---

## Appendix: the original brief

CHRONOS was built to the following specification, reproduced in full. It is kept here as
the definition of done; where the implementation departs from it (e.g. dataset size),
the departure is deliberate and noted in the sections above.

```text
Build an extraordinary interactive web application called CHRONOS: The Time Machine.

CHRONOS is a visually stunning, interactive 3D historical time machine that lets users
explore the evolution of human civilization across 5,000 years.

This must feel like a premium scientific instrument from the future, not a conventional
history website.

### Core Experience

Create a beautiful interactive 3D Earth that users can freely rotate, zoom, and explore.

At the bottom of the screen, place a cinematic timeline spanning 3000 BCE through the present.

As the user drags the timeline, the world changes dynamically.

1. Travel Through Time
- Display historical civilizations, empires, kingdoms, and territories appropriate to the selected year.
- Animate the expansion and contraction of empires over time.
- Show major cities appearing, growing, and sometimes disappearing.
- Display historically significant trade routes and migration patterns.
- Provide a smooth animated transition between historical periods.

2. Explore Civilizations

Click any civilization to reveal an elegant information panel containing:
- Its historical timeline
- Major rulers and notable individuals
- Estimated population where evidence exists
- Scientific and technological achievements
- Architectural landmarks
- Major conflicts and historical turning points

3. Witness Historical Events

Add an Events mode that displays animated markers for:
- Major battles
- Founding of cities
- Important inventions
- Historic migrations
- Major discoveries
- Collapse of civilizations

Users should be able to select an event and view a cinematic camera transition to its
geographic location.

4. Compare Two Moments in History

Introduce a split-screen mode where users can independently set two dates.

For example, compare the Mediterranean in 200 BCE against 200 CE.

The two synchronized 3D globes should make territorial and geographic changes easy to
understand.

5. The Butterfly Effect Explorer

Create an interactive alternate-history sandbox.

Users can select a historical turning point and modify its outcome.

For example:
- What if the Roman Empire never collapsed?
- What if the Library of Alexandria survived?
- What if the Mongol Empire remained unified?

Generate clearly labeled hypothetical scenarios with plausible consequences, without
presenting speculation as historical fact.

### Visual Design

Use Three.js and WebGL.

The design should feature:
- A beautifully rendered Earth with atmospheric lighting.
- Subtle glowing territorial boundaries.
- Elegant animated paths representing trade and migration.
- Smooth, cinematic camera movements.
- Gorgeous translucent information panels.
- Sophisticated typography and restrained visual effects.
- Dark graphite backgrounds with gold and electric-blue accents.
- An exceptionally polished timeline with responsive controls.

Think premium planetarium meets historical research laboratory.

### Technical Requirements

- Build a genuinely working interactive application.
- All timeline controls must update the visualization.
- All buttons must have functioning behavior.
- Organize historical information into structured datasets.
- Include at least 20 historically significant civilizations.
- Prioritize historical accuracy over invented details.
- Distinguish verified history, approximate boundaries, and hypothetical scenarios.
- Use actual historical dates rather than generating arbitrary territorial changes.
- Provide an offline demonstration dataset with multiple historical periods.
- Optimize rendering to maintain smooth interaction.

### The Ultimate Test

A user should be able to select the year 500 BCE, rotate the globe to Persia, advance
time to 200 BCE, and visually explore how the political landscape changed.

Then they should be able to select Rome, follow its rise and expansion, inspect important
historical events, and compare the empire at two different moments.

Do not create a static concept or decorative mockup. Build the complete functioning
interactive application.

Make the result visually breathtaking, intellectually fascinating, and surprisingly
intuitive to use.
```