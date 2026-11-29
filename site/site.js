/* InnovateX landing page: module suite, EI chat comparison, follow-one-idea scroll story,
   AI decision sorter, KPI day slider, and gentle reveal motion. Content works without JS except the generated parts. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 1. module suite ---------- */
  var ICON = {
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    pause: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    voice: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
    story: '<path d="M4 19l5-6 4 3 7-9"/><path d="M15 7h5v5"/>',
    council: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="4" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="12" cy="20" r="2"/><circle cx="4" cy="12" r="2"/>',
    ai: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9.5 13h.01M14.5 13h.01"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>'
  };
  /* Each module plays a short example conversation (illustrative, InnovateX is fictional).
     side: "me" = right, blue bubble · "them" = left, grey bubble · "bot" = left, AI bubble · "sys" = centred note */
  var MODULES = [
    { id: "purpose", icon: "compass", c: "#2f5bff", name: "Purpose compass", short: "Purpose-driven leadership", owner: "Nhung", slide: "02", tag: "30% of leader bonuses tied to safety", thread: "Leadership update", chat: [
      ["them", "CEO", "New this quarter: 30% of my bonus depends on how safe and collaborative your teams feel."],
      ["me", "", "Wait, not just revenue?"],
      ["them", "CEO", "Not just revenue. Profit matters. So do the people who build it."],
      ["me", "", "Then I'm joining the Braintrust squad."],
      ["sys", "", "Engagement target: +30 pts in 12 months"] ] },
    { id: "ei", icon: "pause", c: "#d98a00", name: "Pause · Understand · Rebuild", short: "Emotional intelligence", owner: "Harry", slide: "03", tag: "Every manager trained in 30 days", thread: "Manager · 1:1", chat: [
      ["me", "", "We missed the launch. It was my module. I'm sorry."],
      ["them", "Manager", "Thanks for telling me. Let's look at what happened, not who."],
      ["them", "Manager", "What would have helped you catch it earlier?"],
      ["me", "", "A check-in with Marketing in week 2."],
      ["them", "Manager", "Let's add it. And thank you for raising it."] ] },
    { id: "drive", icon: "spark", c: "#0b9e7b", name: "Drive engine", short: "Employee motivation", owner: "Harry", slide: "04", tag: "10% time · pilots approved in 7 days", thread: "Team lead", chat: [
      ["me", "", "Can I use my 10% time to prototype the onboarding fix?"],
      ["them", "Team lead", "Yes. Send me one page and I'll decide by Friday."],
      ["sys", "", "Friday"],
      ["them", "Team lead", "Approved. Your mentor is An from Design."],
      ["me", "", "Five days, not 45. That's new."] ] },
    { id: "speak", icon: "voice", c: "#2a8de0", name: "Speak-Up & Learn", short: "Psychological safety", owner: "Dương", slide: "05", tag: "Every voice answered in 48 hours", thread: "Anonymous channel", chat: [
      ["me", "Anonymous", "Support handoffs lose context every single week."],
      ["them", "Ops manager", "Received, thank you. You'll hear back within 7 days."],
      ["sys", "", "Acknowledged in 6 hours"],
      ["them", "Ops manager", "Update: we're testing a shared handoff form next sprint."],
      ["me", "Anonymous", "That was fast. Thank you for listening."] ] },
    { id: "story", icon: "story", c: "#e0a100", name: "Understand → Believe → Act", short: "Communication and storytelling", owner: "Dương", slide: "06", tag: "One idea from every employee", thread: "#all-hands", chat: [
      ["them", "CEO", "Why we're changing: launches are down 35%. Here's our 90-day roadmap."],
      ["me", "", "What stays the same?"],
      ["them", "CEO", "Our products and our teams. What changes is how we decide."],
      ["them", "Manager", "Listening session on Thursday. Bring one idea."],
      ["me", "", "I'll bring two."] ] },
    { id: "council", icon: "council", c: "#9a44ec", name: "Innovation Council", short: "Inclusion", owner: "HLinh", slide: "07", tag: "Juniors speak first, leaders last", thread: "Innovation Council", chat: [
      ["them", "Chair", "Juniors first today. Mai, what do you think?"],
      ["me", "Mai · junior", "Customers keep asking for offline mode."],
      ["them", "Finance lead", "Costs look fine if we pilot it in one market."],
      ["them", "Chair", "All views recorded. The decision and our reasons go out tonight."],
      ["sys", "", "Challenge ideas, not people"] ] },
    { id: "ai", icon: "ai", c: "#6b6cf7", name: "Human-in-the-loop AI", short: "Hybrid and AI leadership", owner: "HLinh", slide: "08", tag: "AI sorts, people decide", thread: "Idea pipeline", chat: [
      ["bot", "AI assistant", "I grouped 42 new ideas into 5 themes. The biggest one is onboarding."],
      ["them", "Panel lead", "Thanks. The panel will choose which ones to test."],
      ["me", "", "Will the AI score my idea?"],
      ["them", "Panel lead", "No. AI sorts, people decide, and no one is ranked."] ] },
    { id: "pilot", icon: "flask", c: "#3b4cc0", name: "Fair-test pilot", short: "Innovation and change", owner: "Nhật Minh", slide: "09", tag: "Idea to decision in 6 weeks", thread: "IX-001 · pilot", chat: [
      ["me", "Support agent", "Idea: a shared handoff form between Support and Product."],
      ["them", "Panel", "Scored for impact, effort and risk. Approved for a two-week test."],
      ["sys", "", "Weeks 3 to 4: test running"],
      ["them", "Panel", "Expand if returns fall 20% and it adds under 2 minutes."],
      ["them", "Panel", "We'll publish the result and the lesson, pass or fail."] ] }
  ];
  var suite = $("#suite"), panel = $("#module"), chatTimers = [];
  function esc(t) { return String(t).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function renderModule(m) {
    chatTimers.forEach(clearTimeout); chatTimers = [];
    panel.style.setProperty("--c", m.c);
    panel.innerHTML =
      '<div class="mod-info"><span class="eyebrow" style="color:' + m.c + '">' + m.short + ' · ' + m.owner + '</span><h3>' + m.name + '</h3>' +
      '<p class="mod-tag">' + m.tag + '</p>' +
      '<div class="meta"><span class="chip v">Slide ' + m.slide + '</span><span class="chip">Example conversation</span></div>' +
      '<button class="btn btn-ghost replay" type="button">Replay chat</button>' +
      '<a class="go" href="deck/index.html#slide-' + m.slide + '" style="color:' + m.c + '">See it on slide ' + m.slide + ' →</a></div>' +
      '<div class="phone"><div class="ph-top"><span class="ph-av" style="background:' + m.c + '">' + m.name.charAt(0) + '</span><span><b>' + m.thread + '</b><small>InnovateX</small></span></div>' +
      '<div class="ph-body" aria-live="polite"></div></div>';
    var body = panel.querySelector(".ph-body");
    function play() {
      chatTimers.forEach(clearTimeout); chatTimers = []; body.innerHTML = "";
      var t = 60;
      m.chat.forEach(function (msg, i) {
        var side = msg[0];
        chatTimers.push(setTimeout(function () {
          var el = document.createElement("div");
          el.className = "im " + side;
          var prev = m.chat[i - 1];
          var showName = msg[1] && side !== "sys" && (!prev || prev[1] !== msg[1] || prev[0] !== side);
          el.innerHTML = (showName ? '<small>' + esc(msg[1]) + '</small>' : "") + '<p>' + esc(msg[2]) + '</p>' + (side === "me" && i === m.chat.length - 1 ? '<em>Read</em>' : "");
          body.appendChild(el); body.scrollTop = body.scrollHeight;
        }, t));
        t += reduce ? 0 : 140;
      });
    }
    panel.querySelector(".replay").addEventListener("click", play);
    play();
  }
  MODULES.forEach(function (m, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "tile"; b.setAttribute("role", "tab"); b.id = "tile-" + m.id;
    b.setAttribute("aria-selected", i === 0 ? "true" : "false");
    b.style.setProperty("--c", m.c);
    var unread = m.chat.filter(function (x) { return x[0] !== "sys"; }).length;
    b.innerHTML = '<span class="badge" aria-label="' + unread + ' messages">' + unread + '</span>' +
      '<span class="ic"><svg viewBox="0 0 24 24">' + ICON[m.icon] + '</svg></span><b>' + m.name + '</b><small>' + m.tag + '</small>' +
      '<span class="cta"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>See the chat</span>';
    b.addEventListener("click", function () {
      $$(".tile", suite).forEach(function (t) { t.setAttribute("aria-selected", String(t === b)); });
      b.classList.add("seen");
      renderModule(m);
      if (window.innerWidth < 980) panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
    suite.appendChild(b);
  });
  suite.firstChild.classList.add("seen");
  renderModule(MODULES[0]);

  /* ---------- 2. moment of truth: plays the blame reaction, then the EI response, when scrolled into view ---------- */
  var CHAT = {
    blame: { label: "Blame reaction", chat: [
      ["them", "Head of Engineering", "Marketing missed it. Again. We can't ship if they can't keep up.", "bad"],
      ["them", "Marketing lead", "…", "quiet"],
      ["me", "You · junior engineer", "(saw the risk two weeks ago, says nothing)", "quiet"],
      ["them", "Head of Engineering", "Next time, follow the process.", "bad"],
      ["sys", "", "The room goes quiet. The idea is lost."] ] },
    ei: { label: "EI manager", chat: [
      ["them", "EI manager", "I'm frustrated too, so let me pause for a second.", ""],
      ["them", "EI manager", "What happened, and what do we fix? Not who did this.", "good"],
      ["them", "EI manager", "I spoke 1:1 with both teams. Both of your feelings are fair.", ""],
      ["me", "You · junior engineer", "I saw the dependency risk two weeks ago. Can I share it?", ""],
      ["them", "EI manager", "Thank you for raising it. That's exactly what we need.", "good"],
      ["sys", "", "Pause → Understand → Rebuild"] ] }
  };
  var chat = $("#chat"), segBtns = $$("#moment .seg button"), momentSec = $("#moment");
  chat.innerHTML = '<div class="ph-top"><span class="ph-av">#</span><span><b>#pilot-review</b><small id="chat-sub">launch missed by 2 weeks</small></span></div><div class="ph-body" id="chat-body"></div>';
  var chatBody = $("#chat-body"), items = [], blameEnd = 0;
  function bubble(msg, prev) {
    var el = document.createElement("div");
    el.className = "im " + msg[0] + (msg[3] ? " " + msg[3] : "");
    el.innerHTML = (msg[1] && (!prev || prev[1] !== msg[1]) ? "<small>" + msg[1] + "</small>" : "") + "<p>" + msg[2] + "</p>";
    return el;
  }
  CHAT.blame.chat.forEach(function (m, i) { items.push(bubble(m, CHAT.blame.chat[i - 1])); });
  var rw = document.createElement("div"); rw.className = "rewind"; rw.textContent = "Rewind. Same moment, emotionally intelligent manager:"; items.push(rw);
  blameEnd = items.length;
  CHAT.ei.chat.forEach(function (m, i) { items.push(bubble(m, CHAT.ei.chat[i - 1])); });
  items.forEach(function (el) { el.classList.add("hide"); chatBody.appendChild(el); });
  var shown = -1;
  function setSeg(mode) {
    segBtns.forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.mode === mode)); });
    chat.classList.toggle("is-blame", mode === "blame");
    $("#chat-sub").textContent = "launch missed by 2 weeks · " + CHAT[mode].label;
  }
  function show(n) {
    n = Math.max(1, Math.min(items.length, n));
    if (n === shown) return;
    shown = n;
    items.forEach(function (el, i) { el.classList.toggle("hide", i >= n); });
    setSeg(n > blameEnd ? "ei" : "blame");
    var last = items[n - 1];
    chatBody.scrollTop = Math.max(0, last.offsetTop + last.offsetHeight - chatBody.clientHeight + 16);
  }
  function progress() {
    var r = momentSec.getBoundingClientRect(), vh = window.innerHeight;
    var total = r.height - vh * 0.6;
    return Math.max(0, Math.min(1, (vh * 0.35 - r.top) / Math.max(1, total)));
  }
  function onScroll() { show(1 + Math.round(progress() * (items.length - 1))); }
  segBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var target = b.dataset.mode === "ei" ? items.length : blameEnd - 1;
      var r = momentSec.getBoundingClientRect(), vh = window.innerHeight, total = r.height - vh * 0.6;
      var p = (target - 1) / (items.length - 1);
      window.scrollTo({ top: window.scrollY + r.top - vh * 0.35 + p * total + 2, behavior: reduce ? "auto" : "smooth" });
    });
  });
  if (reduce) { show(items.length); }
  else { window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll); onScroll(); }

  /* ---------- 3. pilot scroll story: the scene follows the step in view ---------- */
  var CAPS = [
    "A problem lands on paper: tickets lose context between Support and Product.",
    "Product, Engineering and Support gather around it: impact, effort, risk.",
    "They go back to work and run a two-week test. The data comes in.",
    "The panel publishes the decision and the lesson for everyone."
  ];
  var FILL = ["16%", "38%", "70%", "100%"];
  var steps = $$("#steps .step"), scene = $("#scene");
  function setStep(i) {
    steps.forEach(function (s, k) { s.classList.toggle("on", k === i); });
    scene.setAttribute("data-s", String(i));
    $("#tl-fill").style.width = FILL[i];
    $("#stage-cap").textContent = CAPS[i];
  }
  steps.forEach(function (s, i) {
    s.addEventListener("click", function () { setStep(i); });
    s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setStep(i); } });
  });
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setStep(parseInt(en.target.dataset.i, 10)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach(function (s) { so.observe(s); });
  }
  setStep(0);

  /* ---------- 4. AI decision sorter ---------- */
  var DECISIONS = [
    ["Summarize meetings", "ai"], ["Translate documents", "ai"], ["Route ideas to the right teams", "ai"],
    ["Group ideas across departments; a human panel selects", "hy"], ["Find survey themes; managers interpret", "hy"], ["Suggest pilot options; teams test, leaders approve", "hy"],
    ["Evaluate employee ideas and performance", "hu"], ["Promotion and disciplinary decisions", "hu"], ["Conflict resolution and ethics", "hu"]
  ];
  var tray = $("#tray"), msg = $("#sort-msg"), placed = 0;
  var LABEL = { ai: "AI-led", hy: "Hybrid", hu: "Human-led" };
  function chip(d) { var b = document.createElement("button"); b.type = "button"; b.className = "dchip"; b.textContent = d[0]; b.dataset.col = d[1]; return b; }
  function placeAll() {
    tray.innerHTML = ""; $$(".col .list").forEach(function (l) { l.innerHTML = ""; });
    DECISIONS.forEach(function (d) { var c = chip(d); c.disabled = true; $('.col .list[data-col="' + d[1] + '"]').appendChild(c); });
  }
  function shuffle() {
    $$(".col .list").forEach(function (l) { l.innerHTML = ""; });
    tray.innerHTML = ""; placed = 0;
    DECISIONS.slice().sort(function () { return Math.random() - 0.5; }).forEach(function (d) {
      var c = chip(d);
      c.setAttribute("aria-label", d[0] + ". Click to place it.");
      c.addEventListener("click", function () {
        c.disabled = true; c.removeAttribute("aria-label");
        $('.col .list[data-col="' + d[1] + '"]').appendChild(c);
        placed++;
        msg.textContent = placed < DECISIONS.length ? "“" + d[0] + "” → " + LABEL[d[1]] + ". " + (DECISIONS.length - placed) + " left." : "All nine sorted. The rule: the more a decision affects people, the more a human owns it.";
      });
      tray.appendChild(c);
    });
    msg.textContent = "Click a card to see which zone it belongs to.";
  }
  $("#shuffle").addEventListener("click", shuffle);
  placeAll();

  /* ---------- 5. KPI slider ---------- */
  var C = 2 * Math.PI * 42;
  var KPIS = [
    { nm: "1 · TRUST", c: "#7f9bff", from: 45, to: 60, max: 100, fmt: function (v) { return Math.round(v) + "%"; }, text: "feel safe to speak up (Edmondson survey). Assumed 45% baseline; 70% by 12 months.", strong: "60% by Day 90" },
    { nm: "2 · VOICE", c: "#c08bff", from: 0, to: 70, max: 100, fmt: function (v) { return Math.round(v) + "%"; }, text: "use at least one speak-up channel. Healthy companies see 65–85% (Culture Amp).", strong: "70% participation" },
    { nm: "3 · SPEED", c: "#ffc04d", from: 45, to: 7, max: 45, fmt: function (v) { return Math.round(v) + " d"; }, text: "to decide a small pilot, down from 45. Plus 90% of ideas answered within 48 hours.", strong: "7 days, not 45" },
    { nm: "4 · TOGETHER", c: "#2fd3a8", from: 0, to: 50, max: 100, fmt: function (v) { return Math.round(v) + "%"; }, text: "of pilots mix departments, because silos were how we got here.", strong: "Half of all pilots" },
    { nm: "5 · RESULTS", c: "#ff8a70", from: 0, to: 6, max: 6, fmt: function (v) { return String(Math.round(v)); }, text: "launched in 90 days, with at least three scaled within a year. Fail small, win big.", strong: "6 pilots → 3 scaled" }
  ];
  var grid = $("#kpis-grid");
  grid.innerHTML = KPIS.map(function (k, i) {
    return '<div class="kcard" style="--c:' + k.c + '"><span class="nm">' + k.nm + '</span><div class="ring"><svg viewBox="0 0 104 104"><circle class="bg" cx="52" cy="52" r="42"/><circle class="fg" id="kr' + i + '" cx="52" cy="52" r="42" stroke-dasharray="0 999"/></svg><b id="kv' + i + '">–</b></div><p><strong>' + k.strong + "</strong> " + k.text + "</p></div>";
  }).join("");
  var day = $("#day"), out = $("#day-out");
  function setDay(d) {
    var t = d / 90;
    out.textContent = "Day " + d;
    day.style.setProperty("--p", (t * 100) + "%");
    KPIS.forEach(function (k, i) {
      var v = k.from + (k.to - k.from) * t;
      var frac = k.nm.indexOf("SPEED") > -1 ? (45 - v) / (45 - 7) : v / k.max;
      $("#kr" + i).setAttribute("stroke-dasharray", (Math.max(0, Math.min(1, frac)) * C).toFixed(1) + " 999");
      $("#kv" + i).textContent = k.fmt(v);
    });
  }
  day.addEventListener("input", function () { setDay(parseInt(day.value, 10)); });
  setDay(90);

  /* ---------- 6. hero network: drifting nodes joined by thin lines ---------- */
  (function () {
    var cv = document.getElementById("hero-net");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), dots = [], w = 0, h = 0, dpr = Math.min(2, window.devicePixelRatio || 1);
    var COLORS = ["#7f9bff", "#ffc04d", "#2fd3a8", "#c08bff", "#ff8a70"];
    function size() {
      var r = cv.getBoundingClientRect(); w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(70, w * h / 16000));
      dots = [];
      for (var i = 0; i < n; i++) dots.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, c: COLORS[i % COLORS.length] });
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < dots.length; i++) {
        var a = dots[i];
        if (!reduce) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1; }
        for (var k = i + 1; k < dots.length; k++) {
          var b = dots[k], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
          if (d < 14000) { ctx.strokeStyle = "rgba(150,170,255," + (0.18 * (1 - d / 14000)) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.fillStyle = a.c; ctx.beginPath(); ctx.arc(a.x, a.y, 2, 0, 6.3); ctx.fill();
      }
      if (!reduce) requestAnimationFrame(frame);
    }
    size(); frame();
    window.addEventListener("resize", function () { size(); if (reduce) frame(); });
  })();

  /* ---------- 8. card tilt + shine ---------- */
  if (!reduce) {
    $$(".tcard").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--ry", ((x - 0.5) * 12).toFixed(2) + "deg");
        c.style.setProperty("--rx", ((0.5 - y) * 10).toFixed(2) + "deg");
        c.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      });
      c.addEventListener("pointerleave", function () { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
    });
  }

  /* ---------- 7. reveal on scroll (motion only; content is visible at rest) ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    var first = true;
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        if (!first) en.target.classList.add("in");
        ro.unobserve(en.target);
      });
      first = false;
    }, { threshold: 0.12 });
    $$(".reveal, #gantt").forEach(function (el) { ro.observe(el); });
    // KPI dashboard: play Day 0 → 90 the first time it scrolls into view
    var played = false;
    var ko = new IntersectionObserver(function (entries) {
      if (played || !entries[0].isIntersecting) return;
      played = true; ko.disconnect();
      var t0 = null;
      (function tick(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / 1800), d = Math.round(90 * (1 - Math.pow(1 - p, 3)));
        day.value = d; setDay(d);
        if (p < 1) requestAnimationFrame(tick);
      })(performance.now());
    }, { threshold: 0.4 });
    ko.observe($(".dash"));
  }
})();

/* Reference list from content/references.js (shared with the deck's References slide). */
(function () {
  var list = document.getElementById("refs-list"), refs = window.IX_REFERENCES;
  if (!list || !refs) return;
  list.innerHTML = refs.map(function (r) {
    return "<li>" + r.apa + (r.url ? ' <a href="' + r.url + '">' + r.url.replace(/^https:\/\//, "") + "</a>" : "") + "</li>";
  }).join("");
})();

/* The deck's References slide links to index.html#sources: open the collapsed reference list there. */
(function () {
  var refs = document.querySelector("details.refs");
  function openRefs() { if (refs && location.hash === "#sources") refs.open = true; }
  openRefs();
  window.addEventListener("hashchange", openRefs);
})();
