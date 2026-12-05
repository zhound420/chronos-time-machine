import { formatYear, clamp } from "../core/util.js";
import { EVENTS, EVENT_TYPES } from "../data/events.js";

export const YEAR_MIN = -3000;
export const YEAR_MAX = 2026;

const BANDS = [
  { name: "Bronze Age", from: -3000, to: -1200, hue: "rgba(146,104,42,.30)" },
  { name: "Iron Age", from: -1200, to: -550, hue: "rgba(110,92,60,.26)" },
  { name: "Classical Antiquity", from: -550, to: 476, hue: "rgba(160,120,52,.30)" },
  { name: "Post-Classical", from: 476, to: 1450, hue: "rgba(92,110,140,.24)" },
  { name: "Early Modern", from: 1450, to: 1800, hue: "rgba(120,96,150,.22)" },
  { name: "Modern", from: 1800, to: 2026, hue: "rgba(70,130,150,.24)" },
];

export class Timeline {
  constructor({ onYear, onJump, onPlayState }) {
    this.onYear = onYear;
    this.onJump = onJump;
    this.onPlayState = onPlayState;

    this.track = document.getElementById("timeline-track");
    this.playhead = document.getElementById("playhead");
    this.progress = document.getElementById("timeline-progress");
    this.valueEl = document.getElementById("year-value");
    this.contextEl = document.getElementById("year-context");
    this.readout = document.getElementById("year-readout");

    this.year = YEAR_MIN;
    this.playing = false;
    this.speedIdx = 0;
    this.speeds = [1, 3, 10];
    this.baseRate = 30; // years per second at 1×

    this._buildBands();
    this._buildTicks();
    this._buildLabels();
    this._buildEventDots();
    this._bind();
    this.setYear(YEAR_MIN, true);
  }

  yearToPct(y) {
    return ((clamp(y, YEAR_MIN, YEAR_MAX) - YEAR_MIN) / (YEAR_MAX - YEAR_MIN)) * 100;
  }
  pctToYear(p) {
    return YEAR_MIN + (clamp(p, 0, 100) / 100) * (YEAR_MAX - YEAR_MIN);
  }

  _buildBands() {
    const wrap = document.getElementById("timeline-bands");
    wrap.innerHTML = "";
    for (const b of BANDS) {
      const el = document.createElement("div");
      el.className = "band";
      el.style.width = `${((b.to - b.from) / (YEAR_MAX - YEAR_MIN)) * 100}%`;
      el.style.background = b.hue;
      el.textContent = b.name;
      wrap.appendChild(el);
    }
  }

  _buildTicks() {
    const wrap = document.getElementById("timeline-ticks");
    wrap.innerHTML = "";
    for (let y = YEAR_MIN; y <= YEAR_MAX; y += 100) {
      const t = document.createElement("div");
      t.className = "tick" + (y % 500 === 0 ? " major" : "");
      t.style.left = `${this.yearToPct(y)}%`;
      wrap.appendChild(t);
    }
  }

  _buildLabels() {
    const wrap = document.getElementById("timeline-labels");
    wrap.innerHTML = "";
    for (let y = -3000; y <= 2000; y += 500) {
      const l = document.createElement("div");
      l.className = "tl-label";
      l.style.left = `${this.yearToPct(y)}%`;
      l.textContent = formatYear(y).replace(" BCE", "B").replace(" CE", "");
      wrap.appendChild(l);
    }
  }

  _buildEventDots() {
    const wrap = document.getElementById("timeline-events");
    wrap.innerHTML = "";
    for (const ev of EVENTS) {
      const d = document.createElement("div");
      d.className = "tl-ev";
      d.style.left = `${this.yearToPct(ev.year)}%`;
      d.style.background = (EVENT_TYPES[ev.type] || {}).color || "#d9b45b";
      d.style.boxShadow = `0 0 5px ${(EVENT_TYPES[ev.type] || {}).color || "#d9b45b"}`;
      d.title = `${formatYear(ev.year)} — ${ev.title}`;
      wrap.appendChild(d);
    }
  }

  _bind() {
    let dragging = false;
    const setFromEvent = (e) => {
      const rect = this.track.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      this.setYear(this.pctToYear(pct), false, true);
    };
    this.track.addEventListener("pointerdown", (e) => {
      dragging = true;
      this.track.setPointerCapture(e.pointerId);
      this._pause();
      setFromEvent(e);
    });
    this.track.addEventListener("pointermove", (e) => {
      if (dragging) setFromEvent(e);
    });
    const stop = () => { dragging = false; };
    this.track.addEventListener("pointerup", stop);
    this.track.addEventListener("pointercancel", stop);

    document.getElementById("btn-play").addEventListener("click", () => {
      if (this.playing) this._pause();
      else this._play();
    });
    document.getElementById("btn-speed").addEventListener("click", (e) => {
      this.speedIdx = (this.speedIdx + 1) % this.speeds.length;
      e.currentTarget.textContent = `${this.speeds[this.speedIdx]}×`;
    });
    for (const btn of document.querySelectorAll(".jump-btn")) {
      btn.addEventListener("click", () => {
        this._pause();
        this.onJump(parseFloat(btn.dataset.year));
      });
    }
  }

  _play() {
    if (this.year >= YEAR_MAX) this.setYear(YEAR_MIN, true);
    this.playing = true;
    document.getElementById("btn-play").textContent = "❚❚";
    document.getElementById("btn-play").classList.add("playing");
    this.onPlayState(true);
  }
  _pause() {
    if (!this.playing) return;
    this.playing = false;
    document.getElementById("btn-play").textContent = "▶";
    document.getElementById("btn-play").classList.remove("playing");
    this.onPlayState(false);
  }
  togglePlay() { this.playing ? this._pause() : this._play(); }
  pause() { this._pause(); }

  // Called every frame while playing.
  tick(dt) {
    if (!this.playing) return;
    const y = this.year + this.baseRate * this.speeds[this.speedIdx] * dt;
    if (y >= YEAR_MAX) {
      this.setYear(YEAR_MAX, false, true);
      this._pause();
    } else {
      this.setYear(y, false, true);
    }
  }

  setYear(y, silent = false, fromUser = false) {
    this.year = clamp(Math.round(y * 10) / 10, YEAR_MIN, YEAR_MAX);
    const pct = this.yearToPct(this.year);
    this.playhead.style.left = `${pct}%`;
    this.progress.style.width = `${pct}%`;
    const yr = Math.round(this.year);
    if (this._lastYr !== yr) {
      this._lastYr = yr;
      this.valueEl.innerHTML = yr < 0
        ? `${Math.max(1, -yr)} <small>BCE</small>`
        : `${yr} <small>CE</small>`;
    }
    if (!silent) this.onYear(this.year, fromUser);
  }

  pulse() {
    this.readout.classList.remove("pulse");
    void this.readout.offsetWidth;
    this.readout.classList.add("pulse");
  }

  setContext(text) {
    if (this.contextEl.textContent !== text) this.contextEl.textContent = text;
  }
}