// Browser smoke test — loads the app in headless Chrome, checks for runtime
// errors, exercises every mode and key interactions, and captures screenshots.
import puppeteer from "puppeteer";
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";

const PORT = 8123;
const server = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: process.cwd(), stdio: "ignore" });
await new Promise((r) => setTimeout(r, 800));

const errors = [];
const logs = [];

const browser = await puppeteer.launch({
  headless: "new",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

page.on("pageerror", (e) => errors.push(`PAGEERROR: ${e.message}`));
page.on("console", (m) => {
  const t = m.type();
  if (t === "error" || t === "warning") logs.push(`[${t}] ${m.text()}`);
  if (t === "error") errors.push(`CONSOLE: ${m.text()}`);
});

const shot = async (name) => {
  mkdirSync("tools/shots", { recursive: true });
  await page.screenshot({ path: `tools/shots/${name}.png` });
};

try {
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: "networkidle0", timeout: 30000 });
  await new Promise((r) => setTimeout(r, 3500));

  // boot completed?
  const bootDone = await page.$eval("#boot", (el) => el.classList.contains("done"));
  console.log("boot done:", bootDone);

  // webgl actually rendering? sample canvas pixels
  const pix = await page.evaluate(() => {
    const c = document.getElementById("scene");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return null;
    const px = new Uint8Array(4);
    gl.readPixels(Math.floor(c.width / 2), Math.floor(c.height / 2), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    return Array.from(px);
  });
  console.log("center pixel:", pix);

  await shot("01-explore-3000bce");

  // travel to 500 BCE via the public hook (the ultimate test)
  await page.evaluate(() => { window.CHRONOS.timeline.setYear(-500); });
  await new Promise((r) => setTimeout(r, 1800));
  await page.evaluate(() => {
    const c = window.CHRONOS.territory.centroids.get("achaemenid");
    if (c) window.CHRONOS.sceneApp.flyTo(c.lat, c.lng, 2.2);
  });
  await new Promise((r) => setTimeout(r, 2200));
  await shot("02-persia-500bce");

  // advance to 200 BCE — the landscape should change (Rome/Carthage rising)
  await page.evaluate(() => { window.CHRONOS.timeline.setYear(-200); });
  await new Promise((r) => setTimeout(r, 2200));
  await shot("03-mediterranean-200bce");

  // Rome rise & expansion: 100 CE
  await page.evaluate(() => {
    window.CHRONOS.timeline.setYear(150);
    const c = window.CHRONOS.territory.centroids.get("rome");
    if (c) window.CHRONOS.sceneApp.flyTo(c.lat, c.lng, 2.0);
  });
  await new Promise((r) => setTimeout(r, 2400));
  await shot("04-rome-150ce");

  // events mode
  await page.evaluate(() => window.CHRONOS.setMode("events"));
  await new Promise((r) => setTimeout(r, 900));
  await page.evaluate(() => {
    // click the first event in the list
    const item = document.querySelector(".event-item");
    if (item) item.click();
  });
  await new Promise((r) => setTimeout(r, 2400));
  await shot("05-events-mode");

  // compare mode
  await page.evaluate(() => window.CHRONOS.setMode("compare"));
  await new Promise((r) => setTimeout(r, 1200));
  await shot("06-compare");

  // butterfly mode + scenario
  await page.evaluate(() => window.CHRONOS.setMode("butterfly"));
  await new Promise((r) => setTimeout(r, 800));
  await page.evaluate(() => {
    const card = document.querySelector('.scenario-card[data-id="rome-survives"]');
    if (card) card.click();
  });
  await new Promise((r) => setTimeout(r, 2400));
  await shot("07-butterfly-rome");

  // back to explore, playback test
  await page.evaluate(() => window.CHRONOS.setMode("explore"));
  await new Promise((r) => setTimeout(r, 600));
  const y0 = await page.evaluate(() => window.CHRONOS.timeline.year);
  await page.evaluate(() => document.getElementById("btn-play").click());
  await new Promise((r) => setTimeout(r, 2000));
  const y1 = await page.evaluate(() => window.CHRONOS.timeline.year);
  console.log("playback advanced:", y0, "→", y1, y1 > y0 ? "OK" : "FAIL");
  await page.evaluate(() => document.getElementById("btn-play").click());

  // civilization index
  await page.evaluate(() => document.getElementById("btn-index").click());
  await new Promise((r) => setTimeout(r, 600));
  await shot("08-index");

  // keyboard nudge
  await page.evaluate(() => window.CHRONOS.timeline.setYear(-490));
  await new Promise((r) => setTimeout(r, 400));
  await page.keyboard.press("ArrowRight");
  await new Promise((r) => setTimeout(r, 300));
  const yk = await page.evaluate(() => window.CHRONOS.timeline.year);
  console.log("keyboard year:", yk, Math.round(yk) === -489 ? "OK" : "CHECK");

} catch (e) {
  errors.push("TEST HARNESS: " + e.message);
} finally {
  await browser.close();
  server.kill();
}

console.log("\n--- console warnings/errors ---");
for (const l of logs.slice(0, 20)) console.log(l);
console.log("\n--- page errors ---");
if (errors.length === 0) console.log("(none)");
for (const e of errors) console.log(e);
process.exit(errors.length ? 1 : 0);