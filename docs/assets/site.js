/* Sketchbook Studio Labs: renders docs/data/labs.js (built by courseware/build/build_labs.py).
   Progress and the chosen device are kept in this browser only (localStorage). */
(function () {
  "use strict";
  const D = window.LABS_DATA;
  const KEY = "sbs-labs-v9";
  const state = JSON.parse(localStorage.getItem(KEY) || '{"p":"ipad","done":{}}');
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const mmss = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`;
  const id = (L) => `lab-${pad(L.num)}`;
  const stepKey = (L, i) => `${L.num}.s${i}`;
  const checkKey = (L, i) => `${L.num}.c${i}`;

  function progress(L) {
    const total = L.steps.length + L.acceptance.length;
    let n = 0;
    L.steps.forEach((_, i) => { if (state.done[stepKey(L, i)]) n++; });
    L.acceptance.forEach((_, i) => { if (state.done[checkKey(L, i)]) n++; });
    return { n, total, pct: Math.round((100 * n) / total) };
  }

  function setPlatform(p) {
    state.p = p; save();
    document.body.dataset.p = p;
    document.querySelectorAll(".platform button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.p === p)));
  }

  function side(current) {
    const days = D.course.days;
    let h = `<a href="#" class="${current ? "" : "on"}"><span class="n">★</span><span>Start here</span><span class="p"></span></a>`;
    [1, 2, 3].forEach((d) => {
      h += `<h4>Day ${d} · ${esc(days[d])}</h4>`;
      D.labs.filter((L) => L.day === d).forEach((L) => {
        const pr = progress(L);
        h += `<a href="#${id(L)}" class="${current === L ? "on" : ""} ${pr.pct === 100 ? "done" : ""}"><span class="n">${pad(L.num)}</span>` +
             `<span>${esc(L.short)}</span><span class="p">${pr.pct}%</span></a>`;
      });
    });
    $("#side").innerHTML = h;
    let n = 0, t = 0;
    D.labs.forEach((L) => { const p = progress(L); n += p.n; t += p.total; });
    const pct = Math.round((100 * n) / t);
    $("#overallBar").style.width = pct + "%";
    $("#overallPct").textContent = pct + "%";
  }

  function plat(label, cls, items) {
    return (items || []).map((x) => `<div class="plat ${cls}"><b>${label}</b> ${esc(x)}</div>`).join("");
  }

  function videoBlock(L) {
    const v = L.video;
    if (!v) return "";
    const chips = L.chapters.map((c) => `<button class="ts" data-at="${c.at}">▶ ${mmss(c.at)} · ${esc(c.label)}</button>`).join("");
    const credit = `<p class="credit">Original tutorial: “${esc(v.title)}” by ${esc(v.channel)}, made in Procreate. ` +
                   `The video belongs to its creator; the steps on this page are written for Sketchbook Studio.</p>`;
    if (v.embed) {
      return `<section class="card"><h3>Watch the original tutorial</h3><div class="video"><iframe id="yt" loading="lazy" ` +
        `src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0" title="${esc(v.title)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>` +
        `<div style="margin-top:.6rem">${chips}</div>${credit}</section>`;
    }
    return `<section class="card"><h3>Watch the original tutorial</h3><a class="linkout" href="${v.url}" target="_blank" rel="noopener">` +
      `<img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="Video thumbnail"><span><b>${esc(v.title)}</b>${esc(v.channel)} · opens on YouTube ` +
      `(its owner does not allow embedding)</span></a><div style="margin-top:.6rem">${chips}</div>${credit}</section>`;
  }

  function seek(L, at) {
    const v = L.video;
    const f = $("#yt");
    if (v.embed && f) {
      f.src = `https://www.youtube-nocookie.com/embed/${v.id}?rel=0&autoplay=1&start=${at}`;
      f.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      window.open(`${v.url}&t=${at}s`, "_blank", "noopener");
    }
  }

  function labView(L) {
    const i = D.labs.indexOf(L);
    const prev = D.labs[i - 1], next = D.labs[i + 1];
    const steps = L.steps.map((s, k) => {
      const done = !!state.done[stepKey(L, k)];
      const ts = s.at != null && L.video ? `<button class="ts" data-at="${s.at}">▶ ${mmss(s.at)}</button>` : "";
      return `<div class="step ${done ? "done" : ""}"><input type="checkbox" data-k="${stepKey(L, k)}" ${done ? "checked" : ""} aria-label="Step ${k + 1} done">` +
        `<div><h3>${k + 1}. ${esc(s.t)} ${ts}</h3><p>${esc(s.do)}</p>${plat("iPad", "ipad", s.ipad)}${plat("Android", "android", s.android)}` +
        `${s.tip ? `<div class="tip">${esc(s.tip)}</div>` : ""}</div></div>`;
    }).join("");
    const refs = L.refs.length ? `<section class="card"><h3>Reference pictures</h3><p>Also in <code>labs/${esc(L.folder)}/reference/</code>. Tap to enlarge.</p>` +
      `<div class="refs">${L.refs.map((r) => `<figure data-full="${r.file}" data-cap="${esc(r.caption + " " + r.credit)}"><img src="${r.file}" alt="${esc(r.caption)}" loading="lazy"><figcaption>${esc(r.caption)}</figcaption></figure>`).join("")}</div></section>` : "";
    const pal = L.palette.length ? `<section class="card"><h3>Palette</h3><p>Tap a swatch to copy its hex code. iPad: Color → Value → Hex. Android: set Hue · Saturation · Brightness.</p>` +
      `<div class="swatches">${L.palette.map((p) => `<button class="sw" data-hex="#${p.hex}"><i style="background:#${p.hex}"></i><span><b>#${p.hex}</b><br>${esc(p.name)}<br><small>H ${p.hsb[0]} · S ${p.hsb[1]} · B ${p.hsb[2]}</small></span></button>`).join("")}</div></section>` : "";
    const shots = L.screens.length ? `<section class="card"><h3>What it looks like</h3><div class="shots">${L.screens.map((s) => `<img src="${s}" alt="Sketchbook Studio screen" data-full="${s}" data-cap="Sketchbook Studio">`).join("")}</div></section>` : "";
    const checks = L.acceptance.map((a, k) => `<li><label><input type="checkbox" data-k="${checkKey(L, k)}" ${state.done[checkKey(L, k)] ? "checked" : ""}>${esc(a)}</label></li>`).join("");
    return `<article class="hero"><div class="kicker">Lab ${pad(L.num)} · Day ${L.day} · ${L.minutes} min · ${esc(L.level)}</div>` +
      `<h1>${esc(L.title)}</h1><p class="hook">${esc(L.hook)}</p><div class="chips"><span class="chip">${esc(L.codes)}</span>` +
      `<span class="chip">Folder: labs/${esc(L.folder)}</span><span class="chip">${progress(L).pct}% done</span></div></article>` +
      `<div class="grid2"><section class="card dark"><h3>The brief</h3><p>${esc(L.scenario)}</p></section>` +
      `<section class="card"><h3>You will deliver</h3><ul class="tick">${L.deliverables.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></section></div>` +
      `<section class="card lens"><h3>Design lens: ${esc(L.lens.title)}</h3><p>${esc(L.lens.text)}</p></section>` +
      videoBlock(L) + (L.setup ? `<section class="card"><h3>Set-up</h3><p>${esc(L.setup)}</p></section>` : "") + refs + pal + shots +
      `<h2 style="margin-top:1.5rem">Steps</h2><p class="credit">Showing ${state.p === "ipad" ? "iPad" : "Android"} taps. Switch device at the top.</p><div class="steps">${steps}</div>` +
      `<section class="card"><h3>Check your work</h3><ul class="check">${checks}</ul><p><b>Done when:</b> ${esc(L.check)}</p></section>` +
      `<div class="grid2"><section class="card"><h3>Peer review</h3><ol>${L.questions.map((q) => `<li>${esc(q)}</li>`).join("")}</ol></section>` +
      `<section class="card"><h3>If something goes wrong</h3><dl class="trouble">${L.trouble.map((t) => `<dt>${esc(t[0])}</dt><dd>${esc(t[1])}</dd>`).join("")}</dl></section></div>` +
      `<div class="pager">${prev ? `<a class="btn ghost" href="#${id(prev)}">← Lab ${pad(prev.num)}</a>` : `<a class="btn ghost" href="#">← Start here</a>`}` +
      `${next ? `<a class="btn acc" href="#${id(next)}">Lab ${pad(next.num)}: ${esc(next.short)} →</a>` : ""}</div>`;
  }

  function homeView() {
    const c = D.course;
    const days = [1, 2, 3].map((d) => `<section class="card dark"><div class="kicker">Day ${d}</div><h3>${esc(c.days[d])}</h3><div class="lablist">` +
      D.labs.filter((L) => L.day === d).map((L) => `<a href="#${id(L)}"><b>${pad(L.num)}</b><span>${esc(L.short)} · ${L.minutes} min</span></a>`).join("") + `</div></section>`).join("");
    const gaps = D.android_gaps.map((g) => `<tr><td>${esc(g.tool)}</td><td>${esc(g.instead)}</td></tr>`).join("");
    return `<article class="hero"><div class="kicker">${esc(c.title)} · ${esc(c.code)} · ${esc(c.version)}</div>` +
      `<h1>Draw along in Sketchbook Studio: twelve labs, iPad or Android</h1>` +
      `<p class="hook">Day 1 tours the four tool groups you will use all course, Brushes, Adjustments and Filters, Colours and Layers, then you start drawing. ` +
      `Days 2 and 3 turn well-known Procreate tutorials into Sketchbook Studio steps and end with a capstone poster.</p>` +
      `<div class="store"><a class="btn acc" href="${c.ios}" target="_blank" rel="noopener">Get it free on the App Store</a>` +
      `<a class="btn" href="${c.android}" target="_blank" rel="noopener">Get it free on Google Play</a>` +
      `<a class="btn ghost" href="#lab-01">Start Lab 01 →</a></div></article>` +
      `<section class="card"><h3>How to use this page</h3><ol><li>Pick your device at the top: every step shows the taps for iPad or Android.</li>` +
      `<li>Open a lab, watch the chapter on its ▶ chip, then do the step in your app and tick it.</li>` +
      `<li>Your ticks stay in this browser, so you can close the page and carry on later.</li>` +
      `<li>Reference pictures and palettes are on each lab page and in the lab folders of the <a href="${c.repo}">course repository</a>.</li></ol></section>` +
      `<div class="days">${days}</div>` +
      `<section class="card"><h3>On Android? What to do when a tool is missing</h3><table class="gaps"><tr><th>iPad tool</th><th>On Android v1.8, do this</th></tr>${gaps}</table></section>` +
      `<section class="card"><h3>Credits</h3><p class="credit">Tutorial videos belong to their creators (Jaywalker Pictures, Procreate, Bardot Brush, Art with Flo) and are linked or embedded from YouTube. ` +
      `Steps are written by Tertiary Infotech Academy for Sketchbook Studio. Reference photos are public-domain (CC0) pictures from Wikimedia Commons, credited on each lab. ` +
      `<a href="${c.register}">Register for the WSQ course</a>.</p><button class="btn ghost" id="reset">Clear my ticks</button></section>`;
  }

  function render() {
    const m = location.hash.match(/^#lab-(\d{2})$/);
    const L = m ? D.labs.find((x) => x.num === parseInt(m[1], 10)) : null;
    $("#main").innerHTML = L ? labView(L) : homeView();
    side(L);
    document.title = (L ? `Lab ${pad(L.num)} · ${L.short}` : "Sketchbook Studio Labs") + " · Creative Digital Art and Design";
    window.scrollTo(0, 0);
  }

  function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); setTimeout(() => el.classList.remove("on"), 1400); }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, figure, img[data-full]");
    if (!t) return;
    if (t.matches(".platform button")) { setPlatform(t.dataset.p); render(); return; }
    if (t.matches(".ts")) {
      const m = location.hash.match(/^#lab-(\d{2})$/);
      const L = D.labs.find((x) => m && x.num === parseInt(m[1], 10));
      if (L) seek(L, parseInt(t.dataset.at, 10));
      return;
    }
    if (t.matches(".sw")) { navigator.clipboard && navigator.clipboard.writeText(t.dataset.hex); toast(`Copied ${t.dataset.hex}`); return; }
    if (t.id === "reset") { if (confirm("Clear all ticks on this device?")) { state.done = {}; save(); render(); } return; }
    if (t.dataset && t.dataset.full) {
      const lb = $("#lightbox"); $("img", lb).src = t.dataset.full; $("p", lb).textContent = t.dataset.cap || ""; lb.hidden = false;
    }
  });
  $("#lightbox").addEventListener("click", () => { $("#lightbox").hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("#lightbox").hidden = true; });
  document.addEventListener("change", (e) => {
    const k = e.target.dataset && e.target.dataset.k;
    if (!k) return;
    if (e.target.checked) state.done[k] = 1; else delete state.done[k];
    save();
    const st = e.target.closest(".step"); if (st) st.classList.toggle("done", e.target.checked);
    const m = location.hash.match(/^#lab-(\d{2})$/);
    side(m ? D.labs.find((x) => x.num === parseInt(m[1], 10)) : null);
  });
  window.addEventListener("hashchange", render);
  setPlatform(state.p || "ipad");
  render();
})();
