"use strict";
const Q = window.QUESTIONS, app = document.getElementById("app"), mid = document.getElementById("hdrMid");
const DOM = {}; Q.forEach(q => { DOM[q.module] = q.module; });
const PASS = 0.72, KEY = "saa-c03-history-v1", DRAFT = "saa-c03-draft-v1", THEME = "saa-c03-theme", QS = "saa-c03-qstats-v1", RV = "saa-c03-reviews-v1", BACKUP = "saa-c03-last-backup";
let S = null, timerId = null;

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} }
};
const fmt = s => { s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ":" : "") + String(m).padStart(2, "0") + ":" + String(x).padStart(2, "0"); };
const fmtLong = s => s >= 3600 ? Math.floor(s / 3600) + "h " + Math.floor(s % 3600 / 60) + "m" : Math.floor(s / 60) + "m";
const isRight = (q, sel) => !!sel && sel.length === q.answer.length && q.answer.every(a => sel.includes(a));
const TK = q => q.module;
const TL = k => k;
function explHtml(q) {
  const right = q.answer.map(a => `<li><span class="chip g">${a}</span><span>${esc(q.options[a])}</span></li>`).join("");
  const why = (q.why || []).map(w => `<li><span>•</span><span>${esc(w)}</span></li>`).join("");
  const oth = (q.others || []).map(o => `<li><span class="chip">${o.l.join(" ")}</span><span>${esc(o.t)}</span></li>`).join("");
  const sources = (q.sources || [])
    .filter(url => /^https:\/\/(docs\.)?aws\.amazon\.com\//.test(url))
    .map((url, i) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">AWS reference ${i + 1}</a>`)
    .join(" &middot; ");
  if (!right) return `<p>${esc(q.explanation)}</p>`;
  return `<div class="ex"><h4>Correct answer${q.answer.length > 1 ? "s" : ""}</h4><ul>${right}</ul>${why ? `<h4>Why it's right</h4><ul>${why}</ul>` : ""}${oth ? `<h4>Why the other options don't fit</h4><ul>${oth}</ul>` : ""}${sources ? `<p>${sources}</p>` : ""}</div>`;
}
const L = i => "ABCDEF"[i];
const cls = p => p >= 72 ? "g" : p >= 55 ? "y" : "r";

/* theme */
function applyTheme(t) { if (t) document.documentElement.dataset.theme = t; }
applyTheme(store.get(THEME, matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"));
document.getElementById("theme").onclick = () => { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; applyTheme(t); store.set(THEME, t); };
document.getElementById("logo").onclick = () => { if (!S || S.finished || confirm("Leave this exam? Progress is saved and can be resumed.")) { save(); home(); } };

/* modal */
function modal(html, buttons) {
  return new Promise(res => {
    const o = document.createElement("div"); o.className = "ov";
    o.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}<div class="row" style="margin-top:20px;justify-content:flex-end">${buttons.map((b, i) => `<button data-i="${i}" class="${b.cls || ""}">${b.t}</button>`).join("")}</div></div>`;
    document.body.appendChild(o); S && (S.modal = true);
    const done = v => { o.remove(); S && (S.modal = false); res(v); };
    o.querySelectorAll("button").forEach(b => b.onclick = () => done(buttons[b.dataset.i].v));
    o.onclick = e => { if (e.target === o) done(false); };
    o.querySelector("button.primary,button").focus();
  });
}

/* HOME */
function home() {
  clearInterval(timerId); S = null; mid.innerHTML = "";
  const hist = store.get(KEY, []), draft = store.get(DRAFT, null);
  try { navigator.storage?.persist?.(); } catch {}
  const stale = hist.length >= 3 && Date.now() - store.get(BACKUP, 0) > 14 * 864e5;
  const stK = store.get(QS, {}), seenK = Q.filter(q => stK[q.id]), okAns = seenK.filter(q => stK[q.id].last === 1).length;
  const wp = weakPlan(), best = hist.length ? Math.max(...hist.map(r => r.pct)) : null;
  const avg = hist.length ? Math.round(hist.reduce((a, r) => a + r.pct, 0) / hist.length) : null;
  app.innerHTML = `
  <div class="card hero">
    <img src="../assets/cloud.svg" alt="" width="480" height="400">
    <div class="eyebrow">AWS CERTIFICATION &nbsp; / &nbsp; SAA-C03</div>
    <h2>Exam simulator</h2>
    <p>${Q.length} practice questions across ${Object.keys(DOM).length} topics. ${draft ? "Resume your saved session below." : hist.length ? "Use your results to choose the next topic to practise." : "Start with Quick practice for 20 untimed questions with explanations."}</p>
    <nav class="help-links" aria-label="Study resources"><a href="../index.html#start-here">How to practise</a><a lang="vi" href="../index.html?lang=vi#start-here">Hướng dẫn tiếng Việt</a><a href="../index.html#modules">Study modules</a></nav>
  </div>
  ${stale ? `<div class="card" style="border-color:var(--accent)"><div class="row"><span>You have ${hist.length} saved attempts that exist only in this browser. Back them up so they're never lost.</span><span class="spacer"></span><button class="primary" id="exp2">Export backup</button></div></div>` : ""}
  ${draft ? `<div class="card" style="border-color:var(--accent)"><div class="row"><div><b>You have an unfinished exam</b><br><span class="muted small">${esc(draft.title)} · ${Object.keys(draft.ans).length}/${draft.qs.length} answered${draft.limit ? " · " + fmt(draft.left) + " left" : ""}</span></div><span class="spacer"></span>
    <button id="discard" class="danger">Discard</button><button class="primary" id="resume">Resume</button></div></div>` : ""}
  <div class="stats" ${hist.length ? "" : "hidden"}>
    <div class="stat"><span class="muted small">Attempts</span><b>${hist.length}</b></div>
    <div class="stat"><span class="muted small">Best score</span><b>${best ?? "–"}${best != null ? "%" : ""}</b></div>
    <div class="stat"><span class="muted small">Average</span><b>${avg ?? "–"}${avg != null ? "%" : ""}</b></div>
    <div class="stat" title="Different questions you have answered at least once"><span class="muted small">Questions answered</span><b>${seenK.length}<span class="muted" style="font-size:.9rem;font-weight:500"> / ${Q.length}</span></b></div>
    <div class="stat" title="Questions whose most recent answer was right"><span class="muted small">Correct</span><b class="pass">${okAns}</b></div>
    <div class="stat" title="Questions whose most recent answer was wrong"><span class="muted small">Incorrect</span><b class="fail">${seenK.length - okAns}</b></div>
    <div class="stat"><span class="muted small">Time practised</span><b>${fmtLong(hist.reduce((a, r) => a + (r.secs || 0), 0))}</b></div>
  </div>
  <div class="home"><div class="practice">
    <div class="card"><h3>Choose a practice mode</h3><div class="modes">
      <button class="mode feat" data-m="full"><b>Full exam simulation</b><span class="muted small">65 questions · 130 min · results only at the end. Mirrors the real exam length.</span></button>
      <button class="mode" data-m="quick"><b>Quick practice</b><span class="muted small">20 random questions · untimed · instant feedback</span></button>
      <button class="mode" data-m="all"><b>Whole question bank</b><span class="muted small">All ${Q.length} questions · untimed · instant feedback</span></button>
      <button class="mode" data-m="weak"><b>Weak-area drill</b><span class="muted small">${wp.ready ? wp.totalMissed + " missed question" + (wp.totalMissed === 1 ? "" : "s") + " to revisit" + (wp.weakest.length ? " · weakest: " + wp.weakest.map(w => TL(w.k) + " (" + w.p + "%)").join(", ") : "") : "Available after your first attempt"}</span></button>
    </div></div>
    <div class="card"><h3>Practice by topic</h3>
      ${Object.entries(DOM).map(([k, v]) => domRow(k, v)).join("")}
    </div></div>
    <div class="history">
      <div class="card"><h3>Your results</h3>${histHtml(hist)}</div>

    </div>
  </div>`;
  app.querySelectorAll("[data-m]").forEach(b => b.onclick = () => start(b.dataset.m, b.dataset.d));
  const wk = app.querySelector('[data-m=weak]'); if (wk && !wp.ready) wk.disabled = true;
  if (draft) { document.getElementById("resume").onclick = () => { S = draft; S.paused = false; S.elapsed = S.elapsed || 0; S.qs.forEach(q => q.order = Object.keys(q.options)); runTimer(); render(); };
    document.getElementById("discard").onclick = async () => { if (await modal("<h3>Discard unfinished exam?</h3><p>This cannot be undone.</p>", [{ t: "Cancel", v: false }, { t: "Discard", v: true, cls: "danger" }])) { store.del(DRAFT); home(); } }; }
  app.querySelectorAll("[data-rv]").forEach(b => b.onclick = () => reviewAttempt(+b.dataset.rv));
  const ex = document.getElementById("exp"); if (ex) ex.onclick = exportHist;
  const e2 = document.getElementById("exp2"); if (e2) e2.onclick = () => { exportHist(); home(); };
  const im = document.getElementById("imp"); if (im) im.onclick = importHist;
  const clr = document.getElementById("clr");
  if (clr) clr.onclick = async () => { if (await modal("<h3>Clear history?</h3><p>All saved results in this browser will be deleted.</p>", [{ t: "Cancel", v: false }, { t: "Delete", v: true, cls: "danger" }])) { store.del(KEY); home(); } };
  window.scrollTo(0, 0);
}
const domBar = (d, c, t) => { const p = t ? Math.round(100 * c / t) : 0; return `<div class="dom"><div class="row"><span>${esc(d)}</span><span class="spacer"></span><b>${c}/${t} · ${p}%</b></div><div class="bar"><i class="${cls(p)}" style="width:${p}%"></i></div></div>`; };
function domRow(k, v) {
  const qs = Q.filter(q => TK(q) === k), tot = qs.length, st = store.get(QS, {}), hist = store.get(KEY, []);
  const seen = qs.filter(q => st[q.id]).length, a = aggregate(hist)[k], pct = a && a[1] ? Math.round(100 * a[0] / a[1]) : null;
  const drilled = hist.some(r => { const d = r.title; return d === k && r.total >= tot; });   // full drill finished before per-question tracking existed
  const done = tot > 0 && (seen >= tot || drilled), cov = done ? 100 : Math.round(100 * seen / tot);
  const badge = done ? `<span class="tag ok">Completed</span>` : seen || pct != null ? `<span class="tag m">In progress · ${seen}/${tot}</span>` : `<span class="tag">Not started</span>`;
  return `<div style="padding:12px 0;border-bottom:1px solid var(--line)"><div class="row"><span><b>${esc(v)}</b></span>${badge}<span class="spacer"></span>${pct != null ? `<b class="${pct >= 72 ? "pass" : "fail"}" title="Average accuracy">${pct}%</b>` : ""}<span class="muted small">${tot} questions</span><button data-m="domain" data-d="${esc(k)}">${done ? "Practice again" : seen ? "Continue" : "Start"}</button></div><div class="bar" style="margin-top:8px;height:6px"><i class="${done ? "g" : "y"}" style="width:${cov}%"></i></div></div>`;
}
function aggregate(h) { const agg = {}; h.forEach(r => Object.entries(r.byDomain).forEach(([d, v]) => { (agg[d] ??= [0, 0]); agg[d][0] += v[0]; agg[d][1] += v[1]; })); return agg; }
function reviewQuestion(id, revision = 1) {
  return Q.find(q => q.id === id && (q.revision || 1) === revision);
}
function reviewAttempt(date) {
  const r = store.get(KEY, []).find(x => x.date === date), rv = store.get(RV, {})[date];
  if (!r || !rv) return;
  const items = rv.ids.map((id, i) => ({ q: reviewQuestion(id, rv.revisions?.[i]), a: rv.ans[i], f: (rv.flags || []).includes(i) })).filter(x => x.q);
  const ans = {}, flags = []; items.forEach((x, j) => { if (x.a) ans[j] = x.a; if (x.f) flags.push(j); });
  S = { title: r.title + " · " + new Date(r.date).toLocaleDateString(), feedback: false, limit: 0, left: 0, elapsed: r.secs || 0, paused: false, i: 0, flags, ans, revealed: {}, finished: true, date: r.date,
        qs: items.map(x => ({ ...x.q, order: Object.keys(x.q.options) })), result: { correct: r.correct, total: r.total, pct: r.pct, byDomain: r.byDomain } };
  results("all");
}
function histHtml(h) {
  if (!h.length) return `<div class="empty-chart" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p class="muted">Complete a session to see your score, topic accuracy and review history here.</p><button id="imp" class="small">Import backup</button>`;
  const rvs0 = store.get(RV, {}), rows = h.slice().reverse().slice(0, 10).map(r => `<tr><td>${new Date(r.date).toLocaleDateString()}</td><td>${esc(r.title)}</td><td>${r.correct}/${r.total}</td><td class="${r.pct >= PASS * 100 ? "pass" : "fail"}"><b>${r.pct}%</b></td><td>${r.secs != null ? fmt(r.secs) : "–"}</td><td>${rvs0[r.date] ? `<button class="small" data-rv="${r.date}">Review</button>` : `<span class="muted" title="Question review was not saved for attempts made before this feature">–</span>`}</td></tr>`).join("");
  const agg = aggregate(h);
  return `<h3 class="muted small" style="font-weight:600">Accuracy by topic</h3>${Object.keys(DOM).filter(d => agg[d]).map(d => domBar(d, agg[d][0], agg[d][1])).join("")}
  <h3 class="muted small" style="font-weight:600;margin-top:18px">Recent attempts</h3><table><tr><th>Date</th><th>Exam</th><th>Score</th><th>%</th><th>Time</th><th></th></tr>${rows}</table>
  <div class="row" style="margin-top:10px"><button id="exp" class="small">Export backup</button><button id="imp" class="small">Import backup</button><button id="clr" class="small danger">Clear history</button></div>
  <p class="muted small">Results live only in this browser. Export a backup to keep them safe or move them to another device.</p>`;
}
function exportHist() {
  const blob = new Blob([JSON.stringify({ app: "saa-c03-simulator", version: 1, exported: new Date().toISOString(), history: store.get(KEY, []), qstats: store.get(QS, {}), reviews: store.get(RV, {}) }, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "saa-c03-results-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); store.set(BACKUP, Date.now());
}
function importHist() {
  const f = document.createElement("input"); f.type = "file"; f.accept = "application/json,.json";
  f.onchange = async () => {
    try {
      const d = JSON.parse(await f.files[0].text()), ok = r => r && typeof r.date === "number" && typeof r.title === "string" && Number.isFinite(r.correct) && Number.isFinite(r.total) && Number.isFinite(r.pct) && r.byDomain && typeof r.byDomain === "object";
      if (d.app !== "saa-c03-simulator" || !Array.isArray(d.history) || !d.history.every(ok)) throw 0;
      const cur = store.get(KEY, []), seen = new Set(cur.map(r => r.date + r.title)), add = d.history.filter(r => !seen.has(r.date + r.title));
      store.set(KEY, cur.concat(add).sort((a, b) => a.date - b.date));
      if (d.reviews && typeof d.reviews === "object") { const rv = store.get(RV, {}); for (const [k, v] of Object.entries(d.reviews)) if (!rv[k] && v && Array.isArray(v.ids) && v.ids.every(i => typeof i === "string") && v.ans && typeof v.ans === "object") rv[k] = { ids: v.ids, ans: v.ans, flags: Array.isArray(v.flags) ? v.flags.filter(Number.isInteger) : [] }; store.set(RV, rv); }
      if (d.qstats && typeof d.qstats === "object") { const st = store.get(QS, {}); for (const [id, s] of Object.entries(d.qstats)) if (s && Number.isFinite(s.t) && (!st[id] || st[id].t < s.t)) st[id] = { w: +s.w || 0, c: +s.c || 0, last: s.last ? 1 : 0, t: s.t }; store.set(QS, st); }
      home();
      modal(`<h3>Import complete</h3><p>${add.length} new attempt(s) added.</p>`, [{ t: "OK", v: true, cls: "primary" }]);
    } catch { modal("<h3>Import failed</h3><p>That file isn't a valid backup from this simulator.</p>", [{ t: "OK", v: true, cls: "primary" }]); }
  };
  f.click();
}

/* START */
function start(mode, d) {
  let qs, title, feedback = true, limit = 0;
  if (mode === "full") { qs = pick(65); title = "Full exam simulation"; feedback = false; limit = 130 * 60; }
  else if (mode === "quick") { qs = shuffle(Q).slice(0, 20); title = "Quick practice"; }
  else if (mode === "all") { qs = shuffle(Q); title = "Whole question bank"; }
  else if (mode === "weak") { showWeakPlan(); return; }
  else { { const st = store.get(QS, {}); qs = shuffle(Q.filter(q => q.module == d)).sort((a, b) => !!st[a.id] - !!st[b.id]); } title = d; }
  begin(qs, title, feedback, limit);
}
async function begin(qs, title, feedback = true, limit = 0) {
  if (store.get(DRAFT, null)) {
    const replace = await modal("<h3>Replace saved session?</h3><p>Starting a new session replaces your unfinished answers and flags. Completed scores are kept.</p>",
      [{ t: "Keep saved session", v: false }, { t: "Start new session", v: true, cls: "primary" }]);
    if (!replace) return;
  }
  S = { title, feedback, limit, left: limit, elapsed: 0, paused: false, i: 0, flags: [], ans: {}, revealed: {}, finished: false, date: Date.now(),
        qs: qs.map(q => ({ ...q, order: Object.keys(q.options) })) };
  save(); runTimer(); render();
}
// Weak-area plan: every area (domain/topic) with your latest accuracy and the questions you last got wrong in it.
// Accuracy comes from your 5 most recent attempts (falls back to per-question results); areas you never attempted are not treated as weak.
function weakPlan() {
  const hist = store.get(KEY, []).slice(-5), st = store.get(QS, {}), agg = aggregate(hist);
  const keys = [...new Set(Q.map(TK))];
  const acc = k => {
    if (agg[k] && agg[k][1] >= 3) return agg[k][0] / agg[k][1];
    const seen = Q.filter(q => TK(q) === k && st[q.id]);
    return seen.length >= 3 ? seen.filter(q => st[q.id].last === 1).length / seen.length : null;
  };
  const rows = keys.map(k => {
    const qs = Q.filter(q => TK(q) === k);
    return { k, acc: acc(k), total: qs.length, seen: qs.filter(q => st[q.id]).length,
             missed: qs.filter(q => st[q.id] && st[q.id].last === 0).sort((a, b) => st[b.id].w - st[a.id].w) };
  }).sort((a, b) => (a.acc ?? 1.01) - (b.acc ?? 1.01) || b.missed.length - a.missed.length);   // weakest first, never-attempted last
  const weakest = rows.filter(r => r.acc != null && r.acc < .85).slice(0, 3).map(r => ({ k: r.k, p: Math.round(100 * r.acc) }));
  return { rows, weakest, totalMissed: rows.reduce((a, r) => a + r.missed.length, 0), ready: hist.length > 0 || Object.keys(st).length > 0 };
}
// Drill for the chosen areas: ALL questions you last got wrong there (weakest area first, up to 50);
// if that is fewer than 10, top up with new / least-recent questions from the same areas so a drill is never tiny.
function drillFor(rows, keys, cap = 50, min = 10) {
  const use = rows.filter(r => keys.includes(r.k)), st = store.get(QS, {});
  const picks = [].concat(...use.map(r => r.missed)).slice(0, cap), have = new Set(picks.map(q => q.id));
  const pools = use.map(r => shuffle(Q.filter(q => TK(q) === r.k && !have.has(q.id)))
    .sort((a, b) => (!!st[a.id] - !!st[b.id]) || ((st[a.id] || {}).t - (st[b.id] || {}).t) || 0));
  for (let i = 0; picks.length < min && pools.some(p => p.length); i++) { const p = pools[i % pools.length]; if (p.length) picks.push(p.shift()); }
  return picks;
}
function showWeakPlan() {
  const wp = weakPlan(); mid.innerHTML = `<span class="ttl">Weak-area drill</span><span class="spacer"></span><button class="ibtn" id="wback">Back</button>`;
  const on = new Set(wp.rows.filter(r => r.missed.length || (r.acc != null && r.acc < .85)).map(r => r.k));
  if (!on.size && wp.rows.length) on.add(wp.rows[0].k);
  const label = k => TL(k) + (DOM[k] && DOM[k] !== k ? " · " + DOM[k] : "");
  app.innerHTML = `<div class="card"><h2>Weak-area drill</h2>
    <p class="muted" style="margin-top:0">Your weakest areas come first. The drill contains <b>every question you last got wrong</b> in the areas ticked below (untick any to skip it).</p>
    <div id="wrows">${wp.rows.map(r => { const p = r.acc == null ? null : Math.round(100 * r.acc);
      return `<label class="row" style="padding:12px 0;border-bottom:1px solid var(--line);cursor:pointer;align-items:flex-start">
        <input type="checkbox" data-k="${esc(r.k)}" ${on.has(r.k) ? "checked" : ""} style="margin-top:5px;width:18px;height:18px">
        <div style="flex:1;min-width:180px"><b>${esc(label(r.k))}</b>
          <div class="bar" style="margin-top:6px;height:6px"><i class="${p == null ? "y" : cls(p)}" style="width:${p == null ? 0 : p}%"></i></div></div>
        <div style="min-width:130px;text-align:right">${p == null ? '<span class="muted small">not attempted</span>' : `<b class="${p >= 72 ? "pass" : "fail"}">${p}%</b> <span class="muted small">accuracy</span>`}<br>
          <span class="${r.missed.length ? "fail" : "muted"} small">${r.missed.length ? r.missed.length + " to revisit" : "no missed questions"}</span></div></label>`; }).join("")}</div>
    <div class="row" style="margin-top:16px"><button class="primary" id="wgo"></button><button id="wback2">Back</button>
      <span class="muted small" id="wnote"></span></div></div>`;
  const sel = () => [...app.querySelectorAll("#wrows input:checked")].map(i => i.dataset.k);
  const refresh = () => { const ks = sel(), n = drillFor(wp.rows, ks).length, miss = wp.rows.filter(r => ks.includes(r.k)).reduce((a, r) => a + Math.min(r.missed.length, 50), 0);
    const b = document.getElementById("wgo"); b.disabled = !n; b.textContent = "Start drill (" + n + " question" + (n === 1 ? "" : "s") + ")";
    document.getElementById("wnote").textContent = n && miss < n ? "includes " + (n - miss) + " new/older question(s) to reach the 10-question minimum" : ""; };
  app.querySelectorAll("#wrows input").forEach(i => i.onchange = refresh); refresh();
  document.getElementById("wgo").onclick = () => { const ks = sel(), qs = drillFor(wp.rows, ks);
    begin(qs, "Weak-area drill (" + qs.length + " questions · " + ks.map(TL).join(", ") + ")"); };
  document.getElementById("wback").onclick = document.getElementById("wback2").onclick = home;
  window.scrollTo(0, 0);
}
function pick(n) { return shuffle(Q).slice(0, n); }

function paint() {
  const el = document.getElementById("timer");
  if (el) { el.textContent = "" + (S.limit ? fmt(S.left) + " left" : fmt(S.elapsed)); el.classList.toggle("low", !!S.limit && S.left < 600); }
  const e2 = document.getElementById("elapsed"); if (e2) e2.textContent = "elapsed " + fmt(S.elapsed);
}
// Counts only time the exam is actually running: nothing is added while paused, saved-and-exited, or the tab is closed.
function runTimer() {
  clearInterval(timerId); if (S.finished || S.paused) return;
  S.elapsed = S.elapsed || 0;
  let last = Date.now();
  timerId = setInterval(() => {
    const now = Date.now(), dt = Math.floor((now - last) / 1000); if (!dt) return;
    last += dt * 1000; S.elapsed += dt; if (S.limit) S.left -= dt;
    paint(); if (S.elapsed % 10 < dt) save();
    if (S.limit && S.left <= 0) finish();
  }, 500);
}
function togglePause() {
  if (!S || S.finished) return;
  if (S.paused) { S.paused = false; runTimer(); }
  else { S.paused = true; clearInterval(timerId); }
  save(); render();
}
function save() { if (S && !S.finished) store.set(DRAFT, S); }

/* EXAM */
function render() {
  if (S.finished) return;
  const q = S.qs[S.i], sel = S.ans[S.i] || [], rev = S.feedback && S.revealed[S.i], n = S.qs.length, ord = q.order;
  const answered = Object.keys(S.ans).length;
  mid.innerHTML = `<span class="ttl">${esc(S.title)}</span><div class="prog" title="${answered}/${n} answered"><i style="width:${100 * answered / n}%"></i></div><span class="small" style="color:#c8d0dc;white-space:nowrap">${answered}/${n}</span>
    <span class="spacer"></span>${S.limit ? `<span class="small" id="elapsed" style="color:#c8d0dc;white-space:nowrap">elapsed ${fmt(S.elapsed || 0)}</span>` : ""}<span class="timer ${S.paused ? "low" : S.limit && S.left < 600 ? "low" : ""}" id="timer" title="${S.limit ? "Time left" : "Time elapsed"}">${S.limit ? fmt(S.left) + " left" : fmt(S.elapsed || 0)}</span><button class="ibtn" id="pause" title="Pause (P)">${S.paused ? "Resume" : "Pause"}</button><button class="ibtn" id="quit">Save &amp; exit</button>`;
  const pb = document.getElementById("pause"); if (pb) pb.onclick = togglePause;
  if (S.paused) {
    app.innerHTML = `<div class="card" style="max-width:560px;margin:8vh auto;text-align:center"><h2>Exam paused</h2>
      <p class="muted">Your timer is stopped and the questions are hidden. Time spent paused is not counted.</p>
      <p><b>Time used:</b> ${fmt(S.elapsed || 0)}${S.limit ? " · <b>Time left:</b> " + fmt(S.left) : ""}<br><span class="muted small">${Object.keys(S.ans).length} of ${n} answered</span></p>
      <div class="row" style="justify-content:center"><button class="primary" id="resume2">Resume exam <kbd>P</kbd></button></div></div>`;
    document.getElementById("resume2").onclick = togglePause;
    document.getElementById("quit").onclick = () => { save(); home(); };
    return;
  }
  const ok = isRight(q, sel);
  app.innerHTML = `<div class="exam"><div>
    <div class="card" style="margin:0">
      <div class="row"><span class="tag">Question ${S.i + 1} of ${n}</span><span class="tag">${esc(q.module)}</span>${q.multi ? `<span class="tag m">Select ${q.answer.length}</span>` : ""}<span class="spacer"></span>
        <button id="flag" class="small" aria-pressed="${S.flags.includes(S.i)}">${S.flags.includes(S.i) ? "Flagged" : "Flag for review"} <kbd>M</kbd></button></div>
      <p class="qtext">${esc(q.q)}</p>
      ${q.multi ? `<p class="muted small">Choose ${q.answer.length} options. Every correct option is required.</p>` : ""}
      <div role="${q.multi ? "group" : "radiogroup"}">${ord.map((k, idx) => {
        let c = sel.includes(k) ? "sel" : "";
        if (rev) c = q.answer.includes(k) ? "ok" : (sel.includes(k) ? "bad" : "");
        return `<button class="opt ${c}" data-k="${k}" role="${q.multi ? "checkbox" : "radio"}" aria-checked="${sel.includes(k)}"${rev ? " disabled" : ""}><span class="l">${L(idx)}</span><span>${esc(q.options[k])}</span></button>`;
      }).join("")}</div>
      ${rev ? `<div class="expl ${ok ? "ok" : "bad"}"><b>${ok ? "Correct" : "Incorrect"}</b> · Answer: ${q.answer.map(a => L(ord.indexOf(a))).sort().join(", ")}${explHtml(q)}</div>` : ""}
      <div class="actions row">
        <button id="prev"${S.i ? "" : " disabled"}>← Previous <kbd>←</kbd></button><span class="spacer"></span>
        ${S.feedback && !rev ? `<button id="check" class="primary"${sel.length ? "" : " disabled"}>Check answer <kbd>↵</kbd></button>` : ""}
        ${S.i < n - 1 ? `<button id="next" class="${S.feedback && !rev ? "" : "primary"}">Next → <kbd>→</kbd></button>` : `<button class="primary" id="end">Finish exam</button>`}
      </div>
    </div></div>
    <aside class="side card" style="margin:0"><h3>Questions</h3>
      <div class="pal">${S.qs.map((_, j) => `<button data-j="${j}" aria-label="Question ${j + 1}" class="${[S.ans[j] ? "done" : "", S.flags.includes(j) ? "flag" : "", j === S.i ? "cur" : ""].join(" ")}">${j + 1}</button>`).join("")}</div>
      <div class="legend"><span><i style="background:var(--accent-bg);border-color:var(--accent)"></i>Answered</span><span><i></i>Unanswered</span><span style="color:var(--bad)">Flagged</span></div>
      <p class="muted small" style="margin:6px 0 14px">${answered} answered · ${n - answered} left · ${S.flags.length} flagged</p>
      <button class="primary" id="end2" style="width:100%">Finish exam</button>
      <p class="muted small" style="margin:12px 0 0">Shortcuts: <kbd>A</kbd>–<kbd>F</kbd> choose · <kbd>←</kbd><kbd>→</kbd> navigate · <kbd>M</kbd> flag · <kbd>P</kbd> pause</p>
    </aside></div>`;
  app.querySelectorAll(".opt").forEach(b => b.onclick = () => choose(b.dataset.k));
  app.querySelectorAll(".pal button").forEach(b => b.onclick = () => go(+b.dataset.j));
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  on("prev", () => go(S.i - 1)); on("next", () => go(S.i + 1)); on("flag", toggleFlag); on("check", checkAns);
  on("quit", () => { save(); home(); }); on("end", tryFinish); on("end2", tryFinish);
  const cur = app.querySelector(".pal .cur"); if (cur) cur.scrollIntoView({ block: "nearest" });
}
function choose(k) {
  const q = S.qs[S.i]; if (S.feedback && S.revealed[S.i]) return;
  let a = S.ans[S.i] || [];
  a = q.multi ? (a.includes(k) ? a.filter(x => x !== k) : [...a, k]) : [k];
  a.length ? S.ans[S.i] = a : delete S.ans[S.i]; save(); render();
}
function toggleFlag() { const f = S.flags.indexOf(S.i); f < 0 ? S.flags.push(S.i) : S.flags.splice(f, 1); save(); render(); }
function checkAns() { if (S.feedback && (S.ans[S.i] || []).length && !S.revealed[S.i]) { S.revealed[S.i] = true; save(); render(); } }
function go(i) { if (i < 0 || i >= S.qs.length) return; S.i = i; save(); render(); window.scrollTo({ top: 0 }); }
async function tryFinish() {
  const un = S.qs.length - Object.keys(S.ans).length, fl = S.flags.length;
  const msg = `<h3>Finish exam?</h3><p>${un ? `<b class="fail">${un} unanswered</b> question${un > 1 ? "s" : ""}. ` : "All questions answered. "}${fl ? `<b>${fl} flagged</b> for review. ` : ""}Once you finish you can't change your answers.</p>`;
  if (await modal(msg, [{ t: "Keep working", v: false }, { t: "Finish & see results", v: true, cls: "primary" }])) finish();
}
document.addEventListener("keydown", e => {
  if (!S || S.finished || S.modal || e.ctrlKey || e.metaKey || e.altKey || /select|input|textarea/i.test(e.target.tagName)) return;
  if (e.key.toLowerCase() === "p") { togglePause(); e.preventDefault(); return; }
  if (S.paused) return;
  const k = e.key.toLowerCase(), q = S.qs[S.i], idx = "abcdef".indexOf(k);
  if (idx >= 0 && idx < q.order.length) { choose(q.order[idx]); e.preventDefault(); }
  else if (k === "arrowright") go(S.i + 1);
  else if (k === "arrowleft") go(S.i - 1);
  else if (k === "m") toggleFlag();
  else if (k === "enter" && e.target.tagName !== "BUTTON") { if (S.feedback && !S.revealed[S.i] && (S.ans[S.i] || []).length) checkAns(); else go(S.i + 1); }
});

/* RESULTS */
function finish() {
  clearInterval(timerId); S.finished = true; S.paused = false; store.del(DRAFT);
  const byDomain = {}; let correct = 0;
  S.qs.forEach((q, i) => { const ok = isRight(q, S.ans[i]); (byDomain[q.module] ??= [0, 0])[1]++; if (ok) { correct++; byDomain[q.module][0]++; } });
  const total = S.qs.length, pct = Math.round(100 * correct / total);
  const h = store.get(KEY, []); h.push({ date: S.date, title: S.title, correct, total, pct, secs: S.elapsed || 0, byDomain }); store.set(KEY, h);
  const rvs = store.get(RV, {}); rvs[S.date] = { ids: S.qs.map(q => q.id), revisions: S.qs.map(q => q.revision || 1), ans: S.ans, flags: S.flags };
  Object.keys(rvs).sort((a, b) => b - a).slice(30).forEach(k => delete rvs[k]); store.set(RV, rvs);
  const st = store.get(QS, {}), now = Date.now();
  S.qs.forEach((q, i) => { if (!S.ans[i]) return; const ok = isRight(q, S.ans[i]), s = st[q.id] || { w: 0, c: 0 }; ok ? s.c++ : s.w++; s.last = ok ? 1 : 0; s.t = now; st[q.id] = s; });
  store.set(QS, st);
  S.result = { correct, total, pct, byDomain }; results("all");
}
function results(filter) {
  const { correct, total, pct, byDomain } = S.result, pass = pct >= PASS * 100;
  document.querySelector(".ov")?.remove();
  mid.innerHTML = `<span class="ttl">Results · ${esc(S.title)}</span><span class="spacer"></span><button class="ibtn" id="home">Back to home</button>`;
  const missing = total - S.qs.length;
  const wrong = S.qs.filter((q, i) => !isRight(q, S.ans[i])).length;
  const items = S.qs.map((q, i) => ({ q, i, ok: isRight(q, S.ans[i]) })).filter(x => filter === "all" || (filter === "wrong" ? !x.ok : S.flags.includes(x.i)));
  const doms = Object.keys(DOM).filter(d => byDomain[d]), weak = doms.slice().sort((a, b) => byDomain[a][0] / byDomain[a][1] - byDomain[b][0] / byDomain[b][1])[0];
  app.innerHTML = `<div class="res"><div class="card" style="margin:0"><div class="row" style="gap:24px">
      <div class="ring" style="--p:${pct};--c:var(--${pass ? "ok" : "bad"})"><div class="${pass ? "pass" : "fail"}">${pct}%</div></div>
      <div><h2>${pass ? "Practice target reached" : "Below practice target"}</h2><p style="margin:.2em 0"><b>${correct} of ${total}</b> correct</p>
        <p style="margin:.2em 0"><b>${fmt(S.elapsed || 0)}</b> taken · ${Math.round((S.elapsed || 0) / total)}s per question${S.limit ? " · " + fmt(Math.max(S.left, 0)) + " left of " + fmt(S.limit) : ""}</p>
        <p class="muted small" style="margin:.2em 0">Practice target: ${Math.round(PASS * 100)}%. AWS uses a scaled passing score of 720. Your percentage does not convert directly to that score.</p>
      </div></div>
      <div class="row" style="margin-top:18px">${wrong ? `<button class="primary" id="retry">Retry the ${wrong} incorrect</button>` : ""}<button class="primary" id="again">Take another</button><button id="home2">Home</button></div></div>
    <div class="card" style="margin:0"><h3>Score by topic</h3>${doms.map(d => domBar(d, byDomain[d][0], byDomain[d][1])).join("")}
      ${doms.length > 1 ? `<p class="muted small">Focus next on <b>${esc(weak)}</b>.</p>` : ""}</div></div>

  <div class="card" style="margin-top:18px"><div class="row"><h3 style="margin:0">Review answers</h3>
    ${missing ? `<p class="muted small">Original score preserved. Questions changed or removed since this attempt are excluded from review (${missing}).</p>` : ""}<span class="spacer"></span>
    <select id="flt" aria-label="Filter"><option value="all">All (${S.qs.length})</option><option value="wrong">Incorrect only (${wrong})</option><option value="flag">Flagged only (${S.flags.length})</option></select></div>
    <div class="pal" style="margin-top:14px;max-height:none">${S.qs.map((q, j) => `<button class="${isRight(q, S.ans[j]) ? "r-ok" : "r-bad"} ${S.flags.includes(j) ? "flag" : ""}" data-j="${j}">${j + 1}</button>`).join("")}</div></div>
  ${items.map(({ q, i, ok }) => { const sel = S.ans[i] || [];
    return `<div class="card" id="q${i}"><span class="tag">Q${i + 1}</span><span class="tag">${esc(q.module)}</span><b class="${ok ? "pass" : "fail"}">${ok ? "Correct" : sel.length ? "Incorrect" : "Unanswered"}</b>
    <p class="qtext" style="font-size:1.08rem">${esc(q.q)}</p>${q.order.map((k, idx) => `<div class="opt ${q.answer.includes(k) ? "ok" : sel.includes(k) ? "bad" : ""}"><span class="l">${q.answer.includes(k) ? "" : sel.includes(k) ? "" : L(idx)}</span><span>${esc(q.options[k])}${sel.includes(k) ? " <i class='muted'>(your answer)</i>" : ""}</span></div>`).join("")}
    <div class="expl ${ok ? "ok" : "bad"}">${explHtml(q)}</div></div>`; }).join("") || `<div class="card muted">Nothing to show for this filter.</div>`}`;
  const f = document.getElementById("flt"); f.value = filter; f.onchange = () => results(f.value);
  document.getElementById("home").onclick = document.getElementById("home2").onclick = home;
  document.getElementById("again").onclick = home;
  const rt = document.getElementById("retry"); if (rt) rt.onclick = () => begin(S.qs.filter((q, i) => !isRight(q, S.ans[i])), "Retry: incorrect questions");
  app.querySelectorAll(".pal button").forEach(b => b.onclick = () => { const e = document.getElementById("q" + b.dataset.j); e ? e.scrollIntoView({ behavior: "smooth", block: "start" }) : results("all"); });
  window.scrollTo(0, 0);
}
home();
