/* Wikispeedia World Championship — interactive parts of the data story.
   No library needed. Each widget only runs if its container is on the page. */
(function () {
  "use strict";

  var SVGNS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function $(id) { return document.getElementById(id); }

  /* ---------------------------------------------------------------
     DATA
     Values read from the figures of the data story.
     TODO: replace with the exact numbers exported from the notebooks.
     --------------------------------------------------------------- */

  // Target PageRank deciles (1 = most obscure, 10 = most famous).
  // p: % of start-target pairs that are [2, 3, 4, 5+] clicks apart. win: % of games won.
  var DECILES = [
    { p: [0, 16, 53, 31], win: 21 },
    { p: [1, 33, 60, 6], win: 33 },
    { p: [2, 48, 48, 2], win: 43 },
    { p: [6, 61, 31, 2], win: 53 },
    { p: [11, 70, 19, 0], win: 50 },
    { p: [16, 72, 12, 0], win: 59 },
    { p: [22, 71, 7, 0], win: 61 },
    { p: [30, 67, 3, 0], win: 70 },
    { p: [42, 56, 2, 0], win: 71 },
    { p: [66, 33, 1, 0], win: 79 }
  ];
  var DIST_LABELS = ["2 clicks apart", "3 clicks apart", "4 clicks apart", "5+ clicks apart"];
  var DIST_COLORS = ["#5b9a72", "#e0c35a", "#d9954a", "#c0392b"];

  // The five rounds: median shortest path and predicted win rate (training pairs).
  var LEVELS = [
    { name: "Warm-up", dist: 2, win: 74 },
    { name: "Easy", dist: 3, win: 63 },
    { name: "Medium", dist: 3, win: 53 },
    { name: "Hard", dist: 3, win: 39 },
    { name: "Expert", dist: 4, win: 25 }
  ];

  // Odds ratio of getting closer to the target, by distance before the click.
  var OR_HUB = { 2: 1.15, 3: 1.7, 4: 1.7, 5: 1.5, 6: 1.75 };
  var OR_TOPIC = { 2: 2.4, 3: 2.35, 4: 1.45, 5: 1.15, 6: 0.75 };

  /* ---------------------------------------------------------------
     Reading progress + current section in the top bar
     --------------------------------------------------------------- */
  var bar = $("progress-bar");
  var navLinks = document.querySelectorAll(".topnav a");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    var current = null;
    navLinks.forEach(function (a) {
      var s = document.querySelector(a.getAttribute("href"));
      if (s && s.getBoundingClientRect().top < 120) current = a;
    });
    navLinks.forEach(function (a) { a.classList.toggle("current", a === current); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------------
     5.1 Fame widget: iceberg + gauge + decile chart + slider
     --------------------------------------------------------------- */
  function fameWidget() {
    var chart = $("decile-chart");
    if (!chart) return;
    var slider = $("decile-slider");
    var readout = $("decile-readout");
    var layers = document.querySelectorAll(".iceberg .layer");

    // Legend
    var legend = $("decile-legend");
    DIST_LABELS.forEach(function (l, i) {
      legend.insertAdjacentHTML("beforeend", '<span><i style="background:' + DIST_COLORS[i] + '"></i>' + l + "</span>");
    });
    legend.insertAdjacentHTML("beforeend", '<span><i class="dot" style="background:#4f6db0"></i>win rate</span>');

    // Gauge arcs (0 to 100, left to right)
    var arcs = $("gauge-arcs");
    var gaugeColors = ["#c0392b", "#d9954a", "#e0c35a", "#a9c97a", "#5b9a72"];
    function polar(r, pct) {
      var a = Math.PI * (1 - pct / 100);
      return [150 + r * Math.cos(a), 160 - r * Math.sin(a)];
    }
    gaugeColors.forEach(function (c, i) {
      var a0 = i * 20, a1 = (i + 1) * 20, R = 125, r = 85;
      var p0 = polar(R, a0), p1 = polar(R, a1), q1 = polar(r, a1), q0 = polar(r, a0);
      el("path", {
        d: "M" + p0 + " A" + R + " " + R + " 0 0 1 " + p1 + " L" + q1 + " A" + r + " " + r + " 0 0 0 " + q0 + " Z",
        fill: c, stroke: "#fffdf5", "stroke-width": 2
      }, arcs);
    });

    // Chart geometry
    var W = 760, H = 330, L = 42, R = 10, T = 14, B = 52;
    var pw = W - L - R, ph = H - T - B, cw = pw / 10, bw = cw * 0.72;
    var y = function (v) { return T + ph * (1 - v / 100); };
    [0, 20, 40, 60, 80, 100].forEach(function (v) {
      el("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: "#e9e3cf" }, chart);
      el("text", { x: L - 6, y: y(v) + 4, "text-anchor": "end", class: "axis" }, chart).textContent = v + "%";
    });
    var cols = [], points = [];
    DECILES.forEach(function (d, i) {
      var g = el("g", { class: "col" }, chart);
      var x = L + i * cw + (cw - bw) / 2, acc = 0;
      el("rect", { x: L + i * cw, y: T, width: cw, height: ph + 34, fill: "#f6efd8", opacity: 0, class: "hl" }, g);
      d.p.forEach(function (v, k) {
        if (v <= 0) { return; }
        el("rect", { x: x, y: y(acc + v), width: bw, height: (v / 100) * ph, fill: DIST_COLORS[k], stroke: "#fffdf5", "stroke-width": 1.5 }, g);
        if (v >= 6) {
          el("text", { x: x + bw / 2, y: y(acc + v / 2) + 4, "text-anchor": "middle", class: "seg-label", fill: k === 1 ? "#26222a" : "#fff" }, g).textContent = v;
        }
        acc += v;
      });
      el("text", { x: x + bw / 2, y: H - B + 20, "text-anchor": "middle" }, g).textContent = i + 1;
      g.addEventListener("click", function () { set(i + 1); });
      cols.push(g);
      points.push([x + bw / 2, y(d.win)]);
    });
    el("text", { x: L, y: H - 8, class: "axis" }, chart).textContent = "← obscure target";
    el("text", { x: L + pw / 2, y: H - 8, "text-anchor": "middle", class: "axis" }, chart).textContent = "target PageRank decile";
    el("text", { x: W - R, y: H - 8, "text-anchor": "end", class: "axis" }, chart).textContent = "famous target →";
    el("polyline", { points: points.join(" "), fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-linejoin": "round" }, chart);
    el("polyline", { points: points.join(" "), fill: "none", stroke: "#4f6db0", "stroke-width": 4.5, "stroke-linejoin": "round" }, chart);
    var dots = points.map(function (p) {
      return el("circle", { cx: p[0], cy: p[1], r: 7, fill: "#4f6db0", stroke: "#fff", "stroke-width": 3 }, chart);
    });

    function fameText(n) {
      if (n <= 3) return "an <b>obscure</b> article that barely anyone knows";
      if (n <= 7) return "an article you <b>half-know</b>";
      return "a <b>famous</b> article that everyone knows";
    }
    function layerFor(n) { return n <= 3 ? "2" : n <= 7 ? "5" : "9"; }

    function set(n) {
      n = Math.max(1, Math.min(10, n));
      slider.value = n;
      var d = DECILES[n - 1];
      cols.forEach(function (g, i) {
        g.style.opacity = i === n - 1 ? 1 : 0.42;
        g.querySelector(".hl").setAttribute("opacity", i === n - 1 ? 1 : 0);
      });
      dots.forEach(function (c, i) { c.setAttribute("r", i === n - 1 ? 12 : 7); });
      $("gauge-num").textContent = d.win + "%";
      $("gauge-needle").style.transform = "rotate(" + (d.win * 1.8 - 90) + "deg)";
      layers.forEach(function (l) { l.classList.toggle("active", l.dataset.decile === layerFor(n)); });
      var far = d.p[2] + d.p[3], close = d.p[0] + d.p[1];
      readout.innerHTML = '<span class="big-num">' + d.win + "%</span> win rate when the target is " + fameText(n) +
        " (decile " + n + " of 10). " + (far > close
          ? "<b>" + far + "%</b> of these targets are 4 clicks or more from the start."
          : "<b>" + close + "%</b> of these targets are only 2 or 3 clicks from the start.");
    }
    slider.addEventListener("input", function () { set(+slider.value); });
    layers.forEach(function (l) { l.addEventListener("click", function () { set(+l.dataset.decile); }); });
    set(2);
  }

  /* ---------------------------------------------------------------
     5.1 Stairs: one step per round
     --------------------------------------------------------------- */
  function stairs() {
    var box = $("stairs");
    if (!box) return;
    var steps = LEVELS.map(function (l, i) {
      var s = document.createElement("div");
      s.className = "step";
      s.innerHTML = "<b>R" + (i + 1) + "</b>" + l.name + "<br>dist ~" + l.dist + "<br>win ≈ " + l.win + "%";
      box.appendChild(s);
      return s;
    });
    function grow() { steps.forEach(function (s, i) { s.style.height = (42 + i * 13.5) + "%"; }); }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (e) {
        if (e[0].isIntersecting) { grow(); io.disconnect(); }
      }, { threshold: 0.3 });
      io.observe(box);
    } else { grow(); }
  }

  /* ---------------------------------------------------------------
     5.2a Coach widget: choose hub or same-topic link at each step
     --------------------------------------------------------------- */
  function coachWidget() {
    var stage = $("coach-stage");
    if (!stage) return;
    // Illustrative route (page names and distances made up for the exercise).
    var STEPS = [
      { page: "Volleyball", d: 6, hub: "United States", topic: "Muscle", topicCat: "Biology" },
      { page: "United States", d: 4, hub: "Europe", topic: "Forest", topicCat: "Plants" },
      { page: "Europe", d: 3, hub: "World War II", topic: "Plant", topicCat: "Plants" },
      { page: "Plant", d: 2, hub: "Water", topic: "Photosynthesis", topicCat: "Plants" }
    ];
    var i = 0, score = 0, route = ["Volleyball"];

    function distLabel(d) { return d >= 6 ? "5+ clicks" : d + " clicks"; }
    function best(d) { return OR_HUB[d] >= OR_TOPIC[d] ? "hub" : "topic"; }
    function orRow(label, v, color) {
      return "<span>" + label + '</span><div class="or-track"><span style="width:' + (v / 2.6) * 100 + "%;background:" + color +
        '"></span><i class="one" style="left:' + (1 / 2.6) * 100 + '%"></i></div><b>×' + v.toFixed(2) + "</b>";
    }

    function render() {
      if (i >= STEPS.length) {
        stage.innerHTML = '<div class="coach-step"><div class="route">Your route: ' + route.map(function (r) { return "<b>" + r + "</b>"; }).join(" → ") +
          ' → <b style="background:#c0392b;color:#fff">Chlorophyll</b></div>' +
          '<div class="feedback"><b>' + score + " / " + STEPS.length + " coach-approved clicks.</b> You are now on <b>Photosynthesis</b>, one click from the target. " +
          'Far away, you went general (hub). Close by, you went specific (topic). Now don\'t miss the link: see <a href="#read">lesson b</a>.</div>' +
          '<button class="btn ghost" id="coach-restart">↺ play again</button></div>';
        $("coach-restart").onclick = function () { i = 0; score = 0; route = ["Volleyball"]; render(); };
        return;
      }
      var s = STEPS[i];
      var opts = [
        { kind: "hub", name: s.hub, tag: '<span class="tag hub">hub · very popular</span>' },
        { kind: "topic", name: s.topic, tag: '<span class="tag topic">same topic as target · ' + s.topicCat + "</span>" }
      ];
      if (i % 2 === 1) opts.reverse();
      stage.innerHTML = '<div class="coach-step">' +
        '<div class="coach-head"><span class="where">You are on: ' + s.page + '</span><span class="dist-pill">target ≈ ' + distLabel(s.d) + " away</span></div>" +
        '<div class="route">Route so far: ' + route.map(function (r) { return "<b>" + r + "</b>"; }).join(" → ") + "</div>" +
        '<div class="choices">' + opts.map(function (o) {
          return '<button class="choice" data-kind="' + o.kind + '"><strong>' + o.name + "</strong>" + o.tag + "</button>";
        }).join("") + "</div><div id=\"coach-fb\"></div></div>";

      stage.querySelectorAll(".choice").forEach(function (btn) {
        btn.onclick = function () {
          var good = best(s.d);
          var picked = btn.dataset.kind;
          if (picked === good) score++;
          stage.querySelectorAll(".choice").forEach(function (b) {
            b.disabled = true;
            b.classList.add(b.dataset.kind === good ? "good" : "bad");
          });
          var msg;
          if (good === "hub") {
            msg = s.d >= 5
              ? "The target is far: <b>go through a hub</b>. A link on the target's topic barely helps this far away."
              : "Still quite far: the hub gives slightly better odds than the topic link. Both help.";
          } else {
            msg = "The target is close now: <b>stay on its topic</b>. It more than doubles your odds of getting closer.";
          }
          $("coach-fb").innerHTML = '<div class="feedback">' + (picked === good ? "✅ Good call! " : "❌ The coach would disagree. ") + msg +
            '<div class="or-bars">' + orRow("hub", OR_HUB[s.d], "#4f6db0") + orRow("same topic", OR_TOPIC[s.d], "#e08a3c") + "</div>" +
            '<p class="caption" style="margin:.4rem 0 0">Odds ratio of getting closer at ' + distLabel(s.d) + " (line = no effect).</p>" +
            '<button class="btn" id="coach-next" style="margin-top:.6rem">next click →</button></div>';
          $("coach-next").onclick = function () { route.push(good === "hub" ? s.hub : s.topic); i++; render(); };
        };
      });
    }
    render();
  }

  /* ---------------------------------------------------------------
     5.2b Skim widget: find the target link in a long article
     --------------------------------------------------------------- */
  function skimWidget() {
    var box = $("article-box");
    if (!box) return;
    var seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    function bars(n) {
      var h = "";
      for (var k = 0; k < n; k++) h += '<span class="txt" style="width:' + (40 + rnd() * 140 | 0) + 'px"></span>';
      return h;
    }
    var SECTIONS = ["Etymology", "Evolution", "Classification", "Algae", "Mosses", "Ferns", "Seed plants", "Structure",
      "Roots", "Stems", "Leaves", "Cells", "Growth", "Energy from light", "Reproduction", "Ecology", "Plants and people", "Diseases"];
    var LINKS = ["Organism", "Kingdom (biology)", "Eukaryote", "Tree", "Flower", "Fungus", "Cell wall", "Cellulose", "Latin",
      "Fossil", "Ordovician", "Carl Linnaeus", "Green algae", "Seaweed", "Moss", "Spore", "Fern", "Conifer", "Seed", "Fruit",
      "Root", "Soil", "Wood", "Leaf", "Stomata", "Carbon dioxide", "Cell (biology)", "Chloroplast", "Water", "Sunlight",
      "Energy", "Oxygen", "Pollen", "Bee", "Ecosystem", "Food chain", "Agriculture", "Wheat", "Rice", "Medicine", "Virus", "Insect"];
    var TARGET_SECTION = 13; // "Energy from light"
    var li = 0;
    function link(name) { return '<button class="lnk">' + name + "</button>"; }
    function para(nLinks, extra) {
      var h = "<p>";
      for (var k = 0; k < nLinks; k++) { h += bars(1 + (rnd() * 3 | 0)) + link(LINKS[li++ % LINKS.length]); }
      if (extra) h += bars(2) + extra;
      return h + bars(2) + "</p>";
    }
    var html = '<h5>Plant</h5><p class="note">↖ most players click here</p>' + para(4) + para(2);
    SECTIONS.forEach(function (t, k) {
      var n = 2 + (rnd() * 3 | 0); // 2 to 4 links: about 3 per section
      html += '<h6 data-sec="' + (k + 1) + '">' + (k + 1) + ". " + t + "</h6>" +
        (k === TARGET_SECTION ? para(n - 1, '<button class="lnk" data-target="1">Chlorophyll</button>') : para(n));
    });
    box.innerHTML = html;

    var clicks = 0, done = false, maxScroll = 0;
    var status = $("skim-status"), out = $("skim-readout");
    box.addEventListener("scroll", function () {
      var m = box.scrollHeight - box.clientHeight;
      maxScroll = Math.max(maxScroll, m > 0 ? box.scrollTop / m : 0);
    });
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".lnk");
      if (!b || done || b.classList.contains("wrong")) return;
      if (b.dataset.target) {
        done = true;
        b.classList.add("found");
        out.innerHTML = '<span class="big-num">🎯</span> Found it, in section ' + (TARGET_SECTION + 1) + " of " + SECTIONS.length +
          ", after " + clicks + " wrong click" + (clicks === 1 ? "" : "s") + ". In real games, when players missed the target link, " +
          "it was below the 2nd section <b>72%</b> of the time.";
        status.textContent = "found!";
        return;
      }
      clicks++;
      b.classList.add("wrong");
      status.textContent = "clicks: " + clicks;
      var inIntro = !b.closest("p").previousElementSibling || !b.closest("p").previousElementSibling.matches("h6");
      out.innerHTML = "❌ <b>" + b.textContent + "</b> is not the target. " + (inIntro
        ? "You're in good company: <b>55%</b> of players who missed the target clicked a link in the introduction."
        : "Keep going: try <b>skim mode</b> and scroll down.");
    });
    $("skim-toggle").addEventListener("change", function () { box.classList.toggle("skim", this.checked); });
  }

  /* ---------------------------------------------------------------
     7. Bonus: championship simulation
     --------------------------------------------------------------- */
  function simWidget() {
    var track = $("sim-track");
    if (!track) return;
    var mode = "all", busy = false;
    var out = $("sim-readout");
    function rounds() { return mode === "all" ? [0, 1, 2, 3, 4] : [0, 4]; }
    function pChamp() { return rounds().reduce(function (p, k) { return p * LEVELS[k].win / 100; }, 1); }

    function draw() {
      track.innerHTML = rounds().map(function (k) {
        return '<div class="round" data-k="' + k + '"><b>Level ' + (k + 1) + '</b><span class="p">' + LEVELS[k].name + " · " + LEVELS[k].win +
          '% win</span><div class="res"></div></div>';
      }).join("") + '<div class="round final"><b>Trophy</b><span class="p">win every round</span><div class="res">🏆</div></div>';
      out.innerHTML = "Chance of winning every round: <b>" + (pChamp() * 100).toFixed(1) + "%</b>, about 1 player in " + Math.round(1 / pChamp()) + ".";
    }

    document.querySelectorAll("#sim-widget .seg button").forEach(function (b) {
      b.onclick = function () {
        if (busy) return;
        mode = b.dataset.mode;
        document.querySelectorAll("#sim-widget .seg button").forEach(function (x) { x.classList.toggle("on", x === b); });
        draw();
      };
    });

    $("sim-play").onclick = function () {
      if (busy) return;
      busy = true; draw();
      var cards = track.querySelectorAll(".round:not(.final)"), final = track.querySelector(".final");
      var j = 0;
      (function next() {
        if (j > 0) cards[j - 1].classList.remove("live");
        if (j === cards.length) {
          final.classList.add("won");
          out.innerHTML = "🏆 <b>Champion!</b> Only about " + (pChamp() * 100).toFixed(1) + "% of players get here.";
          busy = false; return;
        }
        var c = cards[j], k = +c.dataset.k;
        c.classList.add("live");
        c.querySelector(".res").textContent = "🎲";
        setTimeout(function () {
          var won = Math.random() < LEVELS[k].win / 100;
          c.classList.remove("live");
          c.classList.add(won ? "won" : "lost");
          c.querySelector(".res").textContent = won ? "✓" : "✗";
          if (!won) {
            for (var r = j + 1; r < cards.length; r++) cards[r].querySelector(".res").textContent = "–";
            final.classList.add("lost");
            out.innerHTML = "Out at level " + (k + 1) + ". The trophy goes to about " + (pChamp() * 100).toFixed(1) + "% of players: try again!";
            busy = false; return;
          }
          j++; next();
        }, 650);
      })();
    };

    $("sim-many").onclick = function () {
      if (busy) return;
      draw();
      var R = rounds(), N = 1000, hist = new Array(R.length + 1).fill(0);
      for (var n = 0; n < N; n++) {
        var w = 0;
        while (w < R.length && Math.random() < LEVELS[R[w]].win / 100) w++;
        hist[w]++;
      }
      var max = Math.max.apply(null, hist);
      out.innerHTML = "<b>" + hist[R.length] + " of 1,000</b> simulated players brought back the trophy (expected ≈ " + Math.round(pChamp() * N) + ")." +
        '<div class="hist">' + hist.map(function (h, i) {
          return '<div class="' + (i === R.length ? "champ" : "") + '" style="height:' + Math.max(2, (h / max) * 100) + '%"><span>' + h + "</span></div>";
        }).join("") + '</div><div class="hist-labels">' + hist.map(function (h, i) {
          return "<span>" + (i === R.length ? "🏆 all won" : "out at level " + (R[i] + 1)) + "</span>";
        }).join("") + "</div>";
    };
    draw();
  }

  fameWidget();
  stairs();
  coachWidget();
  skimWidget();
  simWidget();
})();
