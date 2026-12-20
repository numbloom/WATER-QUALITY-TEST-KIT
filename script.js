/* ==========================================================
   Team 6 · Trekking Water Quality Test Kit — deck navigation
   Plain JavaScript, no libraries, works 100% offline.
   ========================================================== */

/* ---- 1) YOUR OWN TEST READINGS (edit these after you test!) ----------------
   Slide "Calibration & Proof": the column "Our reading" appears automatically
   as soon as you type a value here. Leave as null to hide it.
   Example:  t1: "Bottled 48 ppm < Tap 126 ppm < Salty 910 ppm"
   Only enter numbers you really measured with your kit.                      */
const RESULTS = {
  t1: null, // TDS rises: bottled < tap < salty
  t2: null, // Clarity voltage falls: clear > cloudy > muddy
  t3: null, // Temperature vs a thermometer / ice water
  t4: null, // Same sample 5 times
  t5: null  // Battery run-time test
};

/* ---- 2) TIMER ---------------------------------------------------------- */
const TIMER_SECONDS_DEFAULT = 10 * 60;

(function () {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const stage = document.getElementById("stage");
  const viewport = document.getElementById("viewport");
  const total = slides.length;
  let index = 0;

  /* ---- scale the 1920x1080 stage to fit any screen ---- */
  function fit() {
    const s = Math.min(viewport.clientWidth / 1920, viewport.clientHeight / 1080);
    stage.style.transform = "scale(" + s + ")";
  }
  window.addEventListener("resize", fit);

  /* ---- fill "Our reading" cells ---- */
  (function applyResults() {
    let any = false;
    document.querySelectorAll("td.res[data-key]").forEach(function (td) {
      const v = RESULTS[td.dataset.key];
      if (v) { td.textContent = v; any = true; }
    });
    document.querySelectorAll("table.spec.results").forEach(function (t) {
      t.classList.toggle("no-results", !any);
    });
  })();

  /* ---- slide display ---- */
  const pill = document.getElementById("section-pill");
  const counter = document.getElementById("counter");
  const bar = document.getElementById("progress");
  const notesBody = document.getElementById("notes-body");

  function showSlide(n, skipHash) {
    index = Math.max(0, Math.min(total - 1, n));
    slides.forEach(function (s, i) { s.classList.toggle("active", i === index); });
    const cur = slides[index];
    pill.textContent = cur.dataset.section || "";
    pill.style.display = cur.dataset.section ? "" : "none";
    counter.textContent = (index + 1) + " / " + total;
    bar.style.width = ((index + 1) / total) * 100 + "%";
    const nt = cur.querySelector(".notes");
    notesBody.innerHTML = nt ? nt.innerHTML : "<p>No notes for this slide.</p>";
    document.getElementById("notes").scrollTop = 0;
    if (!skipHash) {
      try { history.replaceState(null, "", "#slide-" + (index + 1)); } catch (e) { location.hash = "slide-" + (index + 1); }
    }
    document.body.classList.remove("show-overview");
  }
  const next = function () { showSlide(index + 1); };
  const prev = function () { showSlide(index - 1); };

  document.getElementById("next").addEventListener("click", next);
  document.getElementById("prev").addEventListener("click", prev);

  /* ---- keyboard ---- */
  document.addEventListener("keydown", function (e) {
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowDown" || k === " " || k === "PageDown") { e.preventDefault(); next(); }
    else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") { e.preventDefault(); prev(); }
    else if (k === "Home") showSlide(0);
    else if (k === "End") showSlide(total - 1);
    else if (k === "n" || k === "N") toggleNotes();
    else if (k === "o" || k === "O") toggleOverview();
    else if (k === "f" || k === "F") toggleFullscreen();
    else if (k === "t" || k === "T") toggleTimer();
    else if (k === "Escape") document.body.classList.remove("show-overview");
  });

  /* ---- touch / pointer swipe ---- */
  let sx = 0, sy = 0, tracking = false;
  stage.addEventListener("pointerdown", function (e) {
    if (e.target.closest("button, .code, #overview")) return;
    sx = e.clientX; sy = e.clientY; tracking = true;
  });
  stage.addEventListener("pointerup", function (e) {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) { dx < 0 ? next() : prev(); }
  });

  /* ---- notes / overview / fullscreen / timer ---- */
  function toggleNotes() { document.body.classList.toggle("show-notes"); fit(); }
  function toggleFullscreen() {
    if (!document.fullscreenElement) { (document.documentElement.requestFullscreen || function () {}).call(document.documentElement); }
    else { document.exitFullscreen(); }
  }
  function toggleTimer() { document.body.classList.toggle("show-timer"); }
  function toggleOverview() { document.body.classList.toggle("show-overview"); buildOverview(); }

  function buildOverview() {
    const grid = document.getElementById("overview-grid");
    grid.innerHTML = "";
    slides.forEach(function (s, i) {
      const b = document.createElement("button");
      const small = document.createElement("small");
      small.textContent = (i + 1) + " · " + (s.dataset.section || "");
      b.appendChild(small);
      b.appendChild(document.createTextNode(s.dataset.title || "Slide " + (i + 1)));
      if (i === index) b.className = "cur";
      b.addEventListener("click", function () { showSlide(i); });
      grid.appendChild(b);
    });
  }
  document.getElementById("btn-notes").addEventListener("click", toggleNotes);
  document.getElementById("btn-overview").addEventListener("click", toggleOverview);
  document.getElementById("btn-full").addEventListener("click", toggleFullscreen);
  document.getElementById("btn-timer").addEventListener("click", toggleTimer);
  document.getElementById("overview-close").addEventListener("click", function () { document.body.classList.remove("show-overview"); });

  /* countdown timer */
  let remaining = TIMER_SECONDS_DEFAULT, tick = null;
  const disp = document.getElementById("timer-display");
  function paint() {
    const m = Math.floor(Math.max(0, remaining) / 60), s = Math.max(0, remaining) % 60;
    disp.textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    disp.classList.toggle("low", remaining <= 60);
  }
  document.getElementById("timer-start").addEventListener("click", function () {
    if (tick) { clearInterval(tick); tick = null; this.textContent = "Start"; return; }
    this.textContent = "Pause";
    tick = setInterval(function () { remaining--; paint(); if (remaining <= 0) { clearInterval(tick); tick = null; } }, 1000);
  });
  document.getElementById("timer-reset").addEventListener("click", function () {
    clearInterval(tick); tick = null; remaining = TIMER_SECONDS_DEFAULT; paint();
    document.getElementById("timer-start").textContent = "Start";
  });
  paint();

  /* ---- copy buttons on code blocks ---- */
  document.querySelectorAll(".code .copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const text = btn.parentElement.querySelector("pre").innerText;
      const done = function () { btn.textContent = "Copied ✓"; setTimeout(function () { btn.textContent = "Copy"; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, done); }
      else {
        const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
        ta.select(); try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(ta); done();
      }
    });
  });

  /* ---- start ---- */
  function fromHash() {
    const m = /slide-(\d+)/.exec(location.hash);
    return m ? parseInt(m[1], 10) - 1 : 0;
  }
  window.addEventListener("hashchange", function () { showSlide(fromHash(), true); });
  fit();
  showSlide(fromHash(), true);
})();
