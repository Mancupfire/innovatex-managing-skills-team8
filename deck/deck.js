/* InnovateX deck engine: scales the 1600×900 stage, handles navigation (#slide-NN deep links),
   speaker notes, contents, full screen, and the interactive parts of slides 3, 4, 9 and 11. */
(function () {
  "use strict";
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var stage = document.getElementById("stage");
  var wrap = document.getElementById("stage-wrap");
  var viewer = document.getElementById("viewer");
  var notesPanel = document.getElementById("notes-panel");
  var progress = document.getElementById("progress");
  var toc = document.getElementById("toc");
  var tocList = document.getElementById("toc-list");
  var counter = document.getElementById("counter");
  var tbTitle = document.getElementById("tb-title");
  var current = -1;
  var timers = [];
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  /* ---------- build progress + contents ---------- */
  slides.forEach(function (s, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.style.setProperty("--seg", (getComputedStyle(s).getPropertyValue("--acc") || "#2f5bff").trim() || "#2f5bff");
    b.setAttribute("aria-label", "Slide " + (i + 1) + ": " + s.dataset.topic);
    b.title = pad(i + 1) + " · " + s.dataset.topic;
    b.addEventListener("click", function () { lastDir = 1; go(i); });
    progress.appendChild(b);

    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "#" + s.id;
    a.innerHTML = "<span>" + pad(i + 1) + "</span><span>" + s.dataset.topic + "<small>" + s.dataset.owner + "</small></span>";
    a.addEventListener("click", function (e) { e.preventDefault(); go(i); openToc(false); });
    li.appendChild(a);
    tocList.appendChild(li);
  });

  /* ---------- scaling ---------- */
  function fit() {
    var r = wrap.getBoundingClientRect();
    var s = Math.min(r.width / 1600, r.height / 900) * 0.98;
    stage.style.transform = "scale(" + s + ") translate(-50%, -50%)";
    stage.style.transformOrigin = "0 0";
    stage.style.left = "50%"; stage.style.top = "50%";
    stage.style.transform = "translate(" + (-800 * s) + "px," + (-450 * s) + "px) scale(" + s + ")";
  }
  window.addEventListener("resize", fit);

  /* ---------- navigation ---------- */
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function go(i, fromHash) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === current) return;
    clearTimers();
    if (current >= 0) slides[current].classList.remove("is-on");
    current = i;
    var s = slides[i];
    // force animation replay
    void s.offsetWidth;
    s.classList.add("is-on");
    counter.textContent = pad(i + 1) + " / " + pad(slides.length);
    tbTitle.textContent = s.dataset.topic + " · " + s.dataset.owner;
    Array.prototype.forEach.call(progress.children, function (b, k) {
      b.classList.toggle("on", k === i); b.classList.toggle("done", k < i);
    });
    Array.prototype.forEach.call(tocList.querySelectorAll("a"), function (a, k) { a.classList.toggle("on", k === i); });
    if (!fromHash && location.hash !== "#" + s.id) {
      try { history.replaceState(null, "", "#" + s.id); } catch (e) { location.hash = s.id; }
    }
    renderNotes();
    updateTracker(s);
    onEnter(s);
  }
  var lastDir = 1;
  function step(d) { lastDir = d; go(current + d); }
  /* Fragment lists (slide 3): arrows reveal one step at a time. Returns true when it handled the key. */
  function setToggle(s, fix) {
    var g = s.querySelector("[data-toggle]");
    s.classList.toggle("show-fix", fix);
    g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.mode === (fix ? "fix" : "diag"))); });
  }
  var HEADLESS = /HeadlessChrome/.test(navigator.userAgent);
  /* → / ← first play the current slide's own steps; returns true when it handled the key. */
  function fragment(d) {
    var sl = slides[current];
    if (!sl) return false;
    if (sl.querySelector("[data-toggle]")) {
      var isFix = sl.classList.contains("show-fix");
      if (d > 0 && !isFix) { setToggle(sl, true); return true; }
      if (d < 0 && isFix) { setToggle(sl, false); return true; }
      return false;
    }
    if (sl.dataset.moneyRain) {
      if (d > 0 && !sl.dataset.rained) { sl.dataset.rained = "1"; moneyRain(sl); return true; }
      if (d < 0 && sl.dataset.rained) { sl.dataset.rained = ""; resetMoney(sl); return true; }
      return false;
    }
    if (sl.dataset.fireworks && d > 0) { fireworks(sl, 4); return true; }
    var g = sl.querySelector("[data-fragments]");
    if (!g) return false;
    var tabs = g.querySelectorAll('[role="tab"]');
    var cur = Array.prototype.findIndex.call(tabs, function (b) { return b.getAttribute("aria-selected") === "true"; });
    var next = cur + d;
    if (next < -1 || next >= tabs.length || (d < 0 && cur < 0)) return false;
    if (next === -1) { clearFragments(g); return true; }
    selectTab(g, tabs[next]);
    return true;
  }
  function clearFragments(g) {
    g.querySelectorAll('[role="tab"]').forEach(function (b) {
      b.setAttribute("aria-selected", "false"); b.classList.remove("past");
      if (b.parentElement.classList.contains("kw")) b.parentElement.classList.remove("lit");
    });
    if (g.dataset.target) document.getElementById(g.dataset.target).setAttribute("data-step", g.dataset.tabs === "ix" ? "-1" : "0");
    var fs = g.closest(".slide"); if (fs && g.dataset.tabs === "ix") fs.classList.remove("focus");
    if (g.dataset.detail) document.getElementById(g.dataset.detail).textContent = g.dataset.empty || "";
    if (g.dataset.tabs === "kpi") {
      document.querySelectorAll("#kdetail .kp").forEach(function (p) { p.hidden = true; });
      document.getElementById("kmeter").innerHTML = "";
      var hint = document.querySelector("#kdetail .kp-hint"); if (hint) hint.hidden = false;
    }
  }
  document.getElementById("btn-prev").addEventListener("click", function () { if (!fragment(-1)) step(-1); });
  document.getElementById("btn-next").addEventListener("click", function () { if (!fragment(1)) step(1); });

  function fromHash() {
    var id = (location.hash || "").slice(1);
    var k = slides.findIndex(function (s) { return s.id === id; });
    return k < 0 ? 0 : k;
  }
  window.addEventListener("hashchange", function () { go(fromHash(), true); });

  /* ---------- moving tracker tab ---------- */
  var tracker = document.getElementById("tracker"), pill = document.getElementById("tr-pill");
  function updateTracker(s) {
    var m = /slide-(\d+)/.exec(s.id);
    tracker.classList.toggle("hide", !m);
    if (!m) return;
    var k = parseInt(m[1], 10) - 1;
    tracker.style.setProperty("--i", k);
    pill.style.setProperty("--tc", (getComputedStyle(s).getPropertyValue("--acc") || "#2f5bff").trim());
    Array.prototype.forEach.call(tracker.querySelectorAll("span"), function (sp, j) { sp.classList.toggle("on", j === k); sp.classList.toggle("done", j < k); });
  }

  /* ---------- notes ---------- */
  var notesOn = false;
  function renderNotes() {
    var s = slides[current];
    var n = s.querySelector(".notes");
    document.getElementById("notes-title").textContent = pad(current + 1) + " · " + s.dataset.topic;
    var words = n ? n.textContent.trim().split(/\s+/).length : 0;
    document.getElementById("notes-meta").textContent = s.dataset.owner + " · " + words + " words · ≈" + Math.max(1, Math.round(words / 2.3)) + " s at 140 wpm" + (n && n.dataset.time ? " · target " + n.dataset.time : "");
    document.getElementById("notes-body").innerHTML = n ? n.innerHTML : "";
  }
  function toggleNotes(force) {
    notesOn = typeof force === "boolean" ? force : !notesOn;
    notesPanel.hidden = !notesOn;
    document.getElementById("btn-notes").setAttribute("aria-pressed", String(notesOn));
    try { localStorage.setItem("ix-notes", notesOn ? "1" : "0"); } catch (e) {}
    requestAnimationFrame(fit);
  }
  document.getElementById("btn-notes").addEventListener("click", function () { toggleNotes(); });

  /* ---------- contents ---------- */
  function openToc(on) { toc.classList.toggle("open", on); if (on) { var a = tocList.querySelector("a.on"); if (a) a.focus(); } }
  document.getElementById("btn-toc").addEventListener("click", function () { openToc(!toc.classList.contains("open")); });

  /* ---------- full screen ---------- */
  function toggleFs() {
    var d = document;
    if (!d.fullscreenElement) { (d.documentElement.requestFullscreen ? d.documentElement.requestFullscreen() : Promise.reject()).catch(function () {}); }
    else if (d.exitFullscreen) d.exitFullscreen();
  }
  document.getElementById("btn-fs").addEventListener("click", toggleFs);
  document.addEventListener("fullscreenchange", function () { viewer.classList.toggle("is-fs", !!document.fullscreenElement); setTimeout(fit, 50); });

  /* ---------- keys ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
    var k = e.key;
    if (k === "ArrowRight" || k === "PageDown" || (k === " " && t.tagName !== "BUTTON")) { e.preventDefault(); if (!fragment(1)) step(1); }
    else if (k === "ArrowLeft" || k === "PageUp") { e.preventDefault(); if (!fragment(-1)) step(-1); }
    else if (k === "Home") { e.preventDefault(); go(0); }
    else if (k === "End") { e.preventDefault(); go(slides.length - 1); }
    else if (k === "f" || k === "F") toggleFs();
    else if (k === "n" || k === "N") toggleNotes();
    else if (k === "t" || k === "T") openToc(!toc.classList.contains("open"));
    else if (k === "p" || k === "P") window.print();
    else if (k === "Escape") { openToc(false); if (document.activeElement) document.activeElement.blur(); }
  });
  // Buttons on slides give the arrow keys back right after a click.
  stage.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) setTimeout(function () { b.blur(); }, 0); });

  /* ---------- counters ---------- */
  function runCounters(s) {
    if (/HeadlessChrome/.test(navigator.userAgent)) return; // PDF export: keep final values
    s.querySelectorAll("[data-count]").forEach(function (el) {
      var end = parseFloat(el.dataset.count), suf = el.dataset.suffix || "", t0 = null, dur = 1300;
      var fmt = function (v) { return (v < 0 ? "−" : "") + Math.abs(Math.round(v)) + suf; };
      el.textContent = fmt(0);
      function tick(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(end * e);
        if (p < 1 && s.classList.contains("is-on")) requestAnimationFrame(tick); else el.textContent = fmt(end);
      }
      timers.push(setTimeout(function () { requestAnimationFrame(tick); }, 450));
    });
  }

  /* ---------- tabs (slides 3, 9, 11) ---------- */
  function selectTab(group, btn) {
    var tabs = group.querySelectorAll('[role="tab"]');
    var idx = Array.prototype.indexOf.call(tabs, btn);
    tabs.forEach(function (b, k) {
      b.setAttribute("aria-selected", String(b === btn));
      b.classList.toggle("past", k < idx);
      if (b.parentElement.classList.contains("kw")) b.parentElement.classList.toggle("lit", b === btn);
    });
    if (group.dataset.target) document.getElementById(group.dataset.target).setAttribute("data-step", btn.dataset.step);
    var fs = group.closest(".slide"); if (fs && group.dataset.tabs === "ix") fs.classList.add("focus");
    if (group.dataset.detail) document.getElementById(group.dataset.detail).textContent = btn.dataset.text;
    if (group.dataset.tabs === "kpi") showKpi(btn.dataset.k);
  }
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    group.addEventListener("click", function (e) {
      var btn = e.target.closest('[role="tab"]');
      if (!btn) return;
      group.dataset.user = "1";
      selectTab(group, btn);
    });
  });
  document.querySelectorAll("[data-advance]").forEach(function (b) {
    b.addEventListener("click", function () {
      var group = document.querySelector('[data-tabs="' + b.dataset.advance + '"]');
      var tabs = group.querySelectorAll('[role="tab"]');
      var cur = Array.prototype.findIndex.call(tabs, function (t) { return t.getAttribute("aria-selected") === "true"; });
      selectTab(group, tabs[(cur + 1) % tabs.length]);
    });
  });

  /* ---------- KPI meters (slide 11) ---------- */
  var KPI = {
    trust: { c: "#2f5bff", rows: [["Baseline*", 45, "45%"], ["Day 90", 60, "60%"], ["12 months", 70, "70%"]] },
    voice: { c: "#8f3fe0", rows: [["Day 90", 70, "70%"], ["Healthy low", 65, "65%"], ["Healthy high", 85, "85%"]] },
    speed: { c: "#d97706", rows: [["Reply ≤48h", 90, "90%"], ["Pilot today", 100, "45 d"], ["Pilot target", 15.6, "7 d"]] },
    together: { c: "#0b9474", rows: [["Mixed pilots", 50, "≥50%"], ["Single-dept", 50, "≤50%"]] },
    results: { c: "#e8452a", rows: [["Pilots · 90 d", 100, "6"], ["Scaled · 12 m", 50, "≥3"]] }
  };
  function showKpi(k) {
    var hint = document.querySelector("#kdetail .kp-hint"); if (hint) hint.hidden = true;
    document.querySelectorAll("#kdetail .kp").forEach(function (p) { p.hidden = p.dataset.k !== k; });
    var m = document.getElementById("kmeter"), d = KPI[k];
    m.innerHTML = d.rows.map(function (r) {
      return '<div class="row"><span>' + r[0] + '</span><div class="trk"><div class="fill" style="--c:' + d.c + '" data-w="' + r[1] + '"></div></div><b>' + r[2] + "</b></div>";
    }).join("");
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      m.querySelectorAll(".fill").forEach(function (f) { f.style.width = f.dataset.w + "%"; });
    }); });
  }
  showKpi("trust");

  /* ---------- slide 4 toggle ---------- */
  document.querySelectorAll("[data-toggle]").forEach(function (g) {
    var slide = g.closest(".slide");
    g.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      slide.classList.toggle("show-fix", b.dataset.mode === "fix");
    });
  });

  function resetMoney(s) {
    var b = s.querySelector("[data-money]"); if (b) { b.textContent = "£?"; b.parentElement.classList.remove("ding"); }
    var r = s.querySelector(".money-rain"); if (r) r.remove();
  }

  /* ---------- fireworks (last slide): runs while the slide is on; → adds a volley ---------- */
  var fw = null;
  function fireworks(s, extra) {
    var cv = s.querySelector("canvas.fw"); if (!cv) return;
    var ctx = cv.getContext("2d"), COLORS = ["#ffb020", "#ff5a3c", "#2f5bff", "#9a44ec", "#0fd3a0", "#ffffff", "#7f9bff"];
    if (!fw || fw.cv !== cv) fw = { cv: cv, parts: [], rockets: [], next: 0, running: false };
    function launch() {
      fw.rockets.push({ x: 120 + Math.random() * 1360, y: 900, vx: (Math.random() - .5) * 3, vy: -(13 + Math.random() * 5), t: 30 + Math.random() * 25, c: COLORS[(Math.random() * COLORS.length) | 0] });
    }
    for (var i = 0; i < (extra || 3); i++) setTimeout(launch, i * 180);
    if (fw.running) return;
    fw.running = true;
    (function frame() {
      if (!s.classList.contains("is-on")) { fw.running = false; ctx.clearRect(0, 0, 1600, 900); fw.parts = []; fw.rockets = []; return; }
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.22)"; ctx.fillRect(0, 0, 1600, 900);
      ctx.globalCompositeOperation = "lighter";
      if (--fw.next <= 0) { launch(); fw.next = 40 + Math.random() * 40; }
      fw.rockets = fw.rockets.filter(function (r) {
        r.x += r.vx; r.y += r.vy; r.vy += .22; r.t--;
        ctx.fillStyle = r.c; ctx.beginPath(); ctx.arc(r.x, r.y, 3, 0, 6.3); ctx.fill();
        if (r.t <= 0 || r.vy >= 0) {
          var n = 70 + (Math.random() * 40 | 0);
          for (var k = 0; k < n; k++) {
            var a = Math.random() * 6.283, sp = 1.5 + Math.random() * 6;
            fw.parts.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 60 + Math.random() * 30, c: Math.random() < .2 ? "#ffffff" : r.c });
          }
          return false;
        }
        return true;
      });
      fw.parts = fw.parts.filter(function (p) {
        p.x += p.vx; p.y += p.vy; p.vx *= .97; p.vy = p.vy * .97 + .07; p.life--;
        ctx.globalAlpha = Math.max(0, p.life / 90); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 2.4, 0, 6.3); ctx.fill();
        return p.life > 0;
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    })();
  }

  /* ---------- money effect (slide 8) ---------- */
  function moneyRain(s) {
    var old = s.querySelector(".money-rain"); if (old) old.remove();
    var box = document.createElement("div"); box.className = "money-rain"; box.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 46; i++) {
      var el = document.createElement("i");
      var bill = i % 3 === 0;
      el.className = bill ? "bill" : "coin";
      el.textContent = bill ? "£" : (i % 2 ? "£" : "$");
      el.style.left = (Math.random() * 100) + "%";
      el.style.setProperty("--dx", ((Math.random() - .5) * 220).toFixed(0) + "px");
      el.style.setProperty("--rot", ((Math.random() - .5) * 900).toFixed(0) + "deg");
      el.style.animationDelay = (Math.random() * 1.1).toFixed(2) + "s";
      el.style.animationDuration = (1.6 + Math.random() * 1.2).toFixed(2) + "s";
      box.appendChild(el);
    }
    s.appendChild(box);
    timers.push(setTimeout(function () { box.remove(); }, 4200));
    var b = s.querySelector("[data-money]");
    if (b) {
      var t0 = null; b.textContent = "£0";
      timers.push(setTimeout(function () {
        (function tick(ts) {
          if (!t0) t0 = ts;
          var p = Math.min(1, (ts - t0) / 1600), e = 1 - Math.pow(1 - p, 3), v = 1000000 * e;
          b.textContent = p < 1 ? "£" + Math.round(v / 1000) + "K" : "£1M+";
          if (p < 1 && s.classList.contains("is-on")) requestAnimationFrame(tick); else { b.textContent = "£1M+"; b.parentElement.classList.add("ding"); }
        })(performance.now());
      }, 700));
      b.parentElement.classList.remove("ding");
    }
  }

  /* ---------- per-slide entry ---------- */
  function onEnter(s) {
    runCounters(s);
    s.querySelectorAll("[data-fragments]").forEach(function (g) {
      var tabs = g.querySelectorAll('[role="tab"]');
      if (lastDir < 0 || HEADLESS) selectTab(g, tabs[tabs.length - 1]); else clearFragments(g);
    });
    if (s.dataset.moneyRain) {
      if (lastDir < 0 || HEADLESS) { s.dataset.rained = "1"; } else { s.dataset.rained = ""; resetMoney(s); }
    }
    if (s.dataset.fireworks && !HEADLESS) fireworks(s, 0);
    // slide 3: play the Goleman steps once unless the presenter takes over
    s.querySelectorAll("[data-autoplay]").forEach(function (group) {
      var tabs = group.querySelectorAll('[role="tab"]');
      var gap = parseInt(group.dataset.autoplay, 10) || 2200;
      group.dataset.user = "";
      tabs.forEach(function (b) { b.setAttribute("aria-selected", "false"); b.classList.remove("past"); });
      if (group.dataset.target) document.getElementById(group.dataset.target).setAttribute("data-step", "0");
      tabs.forEach(function (b, k) {
        timers.push(setTimeout(function () { if (!group.dataset.user) selectTab(group, b); }, 1400 + k * gap));
      });
    });
    // slide 4: open on the diagnosis, flip to the fix
    if (s.querySelector("[data-toggle]")) setToggle(s, lastDir < 0);

    // slide 11: light the five numbers up one after another until the presenter clicks one
    s.querySelectorAll("[data-cycle]").forEach(function (g) {
      var tabs = g.querySelectorAll('[role="tab"]'), gap = parseInt(g.dataset.cycle, 10) || 2600, k = 0;
      g.dataset.user = "";
      function tick() {
        if (g.dataset.user || !s.classList.contains("is-on")) return;
        selectTab(g, tabs[k]); k = (k + 1) % tabs.length;
        timers.push(setTimeout(tick, gap));
      }
      timers.push(setTimeout(tick, 900));
    });
    if (s.id === "slide-11") { var sel = s.querySelector('.kpi[aria-selected="true"]'); showKpi(sel ? sel.dataset.k : "trust"); }
  }

  /* ---------- slide 12 card tilt ---------- */
  document.querySelectorAll(".dcard").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ry", ((x - 0.5) * 12).toFixed(2) + "deg"); c.style.setProperty("--rx", ((0.5 - y) * 10).toFixed(2) + "deg");
      c.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    });
    c.addEventListener("pointerleave", function () { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
  });

  /* ---------- print: everything finished ---------- */
  window.addEventListener("beforeprint", function () {
    var sc = document.getElementById("ei-scene"); if (sc) sc.setAttribute("data-step", "4");
    document.querySelectorAll("[data-count]").forEach(function (el) { var v = parseFloat(el.dataset.count); el.textContent = (v < 0 ? "−" : "") + Math.abs(v) + (el.dataset.suffix || ""); });
    var ei = document.querySelectorAll('[data-tabs="ei"] [role="tab"]'); ei.forEach(function (b, k) { b.setAttribute("aria-selected", String(k === 3)); });
  });

  /* ---------- start ---------- */
  var notesPref = null; try { notesPref = localStorage.getItem("ix-notes"); } catch (e) {}
  if (notesPref === "1") toggleNotes(true);
  fit();
  go(fromHash(), true);
  // Read by scripts/build_pdf.py
  document.body.setAttribute("data-deck-ready", "true");
  document.body.setAttribute("data-deck-slides", String(slides.length));
  document.body.setAttribute("data-deck-final", String(slides.length));
})();
