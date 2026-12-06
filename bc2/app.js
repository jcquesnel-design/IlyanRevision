/* BC2 — logique de la page : fiches, cartes (Leitner), quiz et cas à 3 essais, images, contrôle noté, suivi. */
(function () {
"use strict";
const T = BC2.TOPICS, K = {
  act: "ilyan-bc2-activity-v1", cards: "ilyan-bc2-cards-v1", weak: "ilyan-bc2-weak-v1", ctrl: "ilyan-bc2-ctrl-v1"
};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
function persist(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function dkey(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
const tag = t => `<span class="tag" style="background:${T[t].c}">${esc(T[t].court)}</span>`;

/* ---------- état ---------- */
let AS = load(K.act, { days: {} }); if (!AS.days) AS.days = {};
let CB = load(K.cards, {});      // id -> box 1..5
let WK = load(K.weak, {});       // id -> nombre d'échecs
let CT = load(K.ctrl, { hist: [] }); if (!CT.hist) CT.hist = [];
let sel = new Set(Object.keys(T)); // sujets choisis
let tab = "fiches";

function dayRec() { const k = dkey(new Date()); return AS.days[k] || (AS.days[k] = { acts: 0, by: {}, th: {} }); }
function record(mode, t, ok) {
  const r = dayRec(); r.acts++; r.by[mode] = (r.by[mode] || 0) + 1;
  const s = r.th[t] || (r.th[t] = [0, 0]); if (ok) s[0]++; s[1]++;
  persist(K.act, AS);
}
function markWeak(id, ok) {
  if (ok) { if (WK[id]) { delete WK[id]; persist(K.weak, WK); } }
  else { WK[id] = (WK[id] || 0) + 1; persist(K.weak, WK); }
}

/* Toutes les questions à choix, à plat : quiz, images et questions de cas */
function allQ() {
  const out = BC2.QUIZ.map(q => Object.assign({ kind: "quiz" }, q));
  BC2.IMAGES.forEach(q => out.push(Object.assign({ kind: "img" }, q)));
  BC2.CASES.forEach(c => c.qs.forEach((q, i) => out.push(Object.assign({ kind: "cas", id: c.id + "-" + i, t: c.t, caseRef: c }, q))));
  return out;
}
const ALLQ = allQ(); const QBYID = Object.fromEntries(ALLQ.map(q => [q.id, q]));
const inSel = x => sel.has(x.t);

/* ---------- sujets et onglets ---------- */
function renderTopics() {
  const all = sel.size === Object.keys(T).length;
  $("#topics").innerHTML = `<button class="chip" data-tp="*" aria-pressed="${all}">Tous</button>` +
    Object.entries(T).map(([k, v]) => `<button class="chip" data-tp="${k}" aria-pressed="${!all && sel.has(k)}"><span class="dot" style="background:${v.c}"></span>${esc(v.nom)}</button>`).join("");
}
$("#topics").addEventListener("click", e => {
  const b = e.target.closest("[data-tp]"); if (!b) return;
  const k = b.dataset.tp, all = sel.size === Object.keys(T).length;
  if (k === "*") sel = new Set(Object.keys(T));
  else if (all) sel = new Set([k]);
  else { sel.has(k) ? sel.delete(k) : sel.add(k); if (!sel.size) sel = new Set(Object.keys(T)); }
  renderTopics(); render();
});
const TABS = [["fiches", "Fiches"], ["cartes", "Cartes"], ["quiz", "Quiz"], ["cas", "Cas cliniques"], ["images", "Images"], ["ctrl", "Contrôle"], ["suivi", "Suivi"]];
function renderTabs() {
  $("#tabs").innerHTML = TABS.map(([k, n]) => `<button class="tab" role="tab" data-tab="${k}" aria-selected="${tab === k}">${n}</button>`).join("");
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (!b) return; tab = b.dataset.tab; session = null; renderTabs(); render(); });

/* ---------- moteur de question à 3 essais ---------- */
/* opts.single : une seule chance (contrôle). opts.onDone(okFirstTry) */
function askQ(host, q, opts) {
  opts = opts || {};
  const order = shuffle(q.o.map((_, i) => i));
  let tries = 0, done = false;
  const img = q.img ? figureHtml(q.img) : "";
  host.innerHTML = `${img}<p class="q">${esc(q.q)}</p><div class="opts">${order.map(i => `<button class="opt" data-i="${i}">${esc(q.o[i])}</button>`).join("")}</div>
    ${opts.single ? "" : `<p class="tries">3 essais · indices après chaque erreur</p>`}<div class="fb" aria-live="polite"></div>`;
  const fb = host.querySelector(".fb");
  host.querySelector(".opts").addEventListener("click", e => {
    const b = e.target.closest(".opt"); if (!b || done || b.disabled) return;
    const i = +b.dataset.i; tries++;
    if (opts.single) {
      done = true; host.querySelectorAll(".opt").forEach(x => x.disabled = true); b.classList.add("picked");
      opts.onDone && opts.onDone(i === q.a, i); return;
    }
    if (i === q.a) {
      done = true; b.classList.add("right"); host.querySelectorAll(".opt").forEach(x => x.disabled = true);
      fb.innerHTML = `<div class="expl"><b>${tries === 1 ? "Bravo, du premier coup !" : "Bonne réponse."}</b> ${esc(q.ex)}</div>`;
      opts.onDone && opts.onDone(tries === 1);
    } else {
      b.classList.add("wrong"); b.disabled = true;
      if (tries < 3) {
        fb.innerHTML = `<div class="hint"><b>Indice ${tries} :</b> ${esc(q.h[tries - 1])}</div>`;
        host.querySelector(".tries").textContent = `Encore ${3 - tries} essai${3 - tries > 1 ? "s" : ""}`;
      } else {
        done = true; host.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add("right"); });
        fb.innerHTML = `<div class="expl ko"><b>La réponse était : ${esc(q.o[q.a])}.</b> ${esc(q.ex)}</div>`;
        opts.onDone && opts.onDone(false);
      }
    }
  });
}

/* ---------- crédits des images ---------- */
let CREDITS = {};
fetch("img/credits.json").then(r => r.json()).then(j => { CREDITS = j; document.querySelectorAll("figcaption[data-img]").forEach(fc => fc.innerHTML = creditHtml(fc.dataset.img)); }).catch(() => {});
function creditHtml(id) {
  const c = CREDITS[id]; if (!c) return "";
  return `Image : ${esc(c.auteur || "auteur inconnu")} · ${esc(c.licence)} · <a href="${esc(c.source)}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
}
function figureHtml(id) { return `<figure><img src="img/${id}.jpg" alt="Image de microscopie ou de laboratoire à identifier" loading="lazy"><figcaption data-img="${id}">${creditHtml(id)}</figcaption></figure>`; }

/* ---------- Fiches ---------- */
function rFiches(m) {
  const fs = BC2.FICHES.filter(inSel);
  m.innerHTML = `<p class="muted">${fs.length} fiches. Ouvre une fiche, puis entraîne-toi avec les cartes et le quiz du même sujet.</p>` +
    Object.keys(T).filter(t => sel.has(t)).map(t => `<h2>${esc(T[t].nom)}</h2>` + fs.filter(f => f.t === t).map(f =>
      `<details class="fiche" style="--c:${T[t].c}"><summary>${esc(f.titre)}</summary><div class="body">${f.html}</div></details>`).join("")).join("");
  m.querySelectorAll(".body table").forEach(tb => { const d = document.createElement("div"); d.className = "tscroll"; tb.replaceWith(d); d.appendChild(tb); });
  m.addEventListener("toggle", e => { if (e.target.open) { const r = dayRec(); r.acts++; r.by.fiches = (r.by.fiches || 0) + 1; persist(K.act, AS); } }, { capture: true, once: false });
}

/* ---------- Cartes (Leitner 1–5) ---------- */
let session = null;
function rCartes(m) {
  const cs = BC2.CARDS.filter(inSel);
  const box = id => CB[id] || 1;
  const counts = [1, 2, 3, 4, 5].map(b => cs.filter(c => box(c.id) === b).length);
  if (!session || session.kind !== "cartes") {
    const pool = shuffle(cs).sort((a, b) => box(a.id) - box(b.id)).slice(0, 15);
    session = { kind: "cartes", pool: shuffle(pool), i: 0, flip: false, ok: 0 };
  }
  const s = session;
  const head = `<div class="boxes">${counts.map((n, i) => `<div>Boîte ${i + 1}<b>${n}</b></div>`).join("")}</div>
    <p class="muted">On te montre d'abord les cartes des petites boîtes. « Je savais » fait monter la carte ; « À revoir » la renvoie en boîte 1.</p>`;
  if (s.i >= s.pool.length) {
    m.innerHTML = head + `<div class="card"><h2>Série terminée</h2><p>${s.ok} / ${s.pool.length} cartes sues.</p><div class="row"><button class="btn" id="again">Nouvelle série</button></div></div>`;
    $("#again").onclick = () => { session = null; render(); }; return;
  }
  const c = s.pool[s.i];
  m.innerHTML = head + `<div class="card"><div class="meta"><span>${tag(c.t)} Boîte ${box(c.id)}</span><span>Carte <b>${s.i + 1}/${s.pool.length}</b></span></div>
    <div class="flash" id="flash" role="button" tabindex="0">${s.flip ? `<div><p>${esc(c.q)}</p><hr><p class="back">${esc(c.a)}</p></div>` : `<p>${esc(c.q)}</p>`}</div>
    <div class="row">${s.flip ? `<button class="btn ok" id="yes">Je savais</button><button class="btn bad" id="no">À revoir</button>` : `<button class="btn" id="turn">Retourner la carte</button>`}</div></div>`;
  const turn = () => { s.flip = true; render(); };
  if (!s.flip) { $("#turn").onclick = turn; $("#flash").onclick = turn; $("#flash").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); turn(); } }; }
  else {
    const next = ok => { CB[c.id] = ok ? Math.min(5, box(c.id) + 1) : 1; persist(K.cards, CB); record("cartes", c.t, ok); if (ok) s.ok++; s.i++; s.flip = false; render(); };
    $("#yes").onclick = () => next(true); $("#no").onclick = () => next(false);
  }
}

/* ---------- Série de questions (quiz, images, erreurs) ---------- */
function runSeries(m, kind, pool, title) {
  if (!session || session.kind !== kind) session = { kind, pool: shuffle(pool).slice(0, 10), i: 0, ok: 0, answered: false };
  const s = session;
  if (!s.pool.length) { m.innerHTML = `<div class="card"><p>Aucune question pour ces sujets.</p></div>`; return; }
  if (s.i >= s.pool.length) {
    m.innerHTML = `<div class="card"><h2>${esc(title)} terminé</h2><p class="big">${s.ok}/${s.pool.length}</p><p class="muted">Réponses justes du premier coup.</p>
      <div class="row"><button class="btn" id="again">Nouvelle série</button></div></div>`;
    $("#again").onclick = () => { session = null; render(); }; return;
  }
  const q = s.pool[s.i];
  m.innerHTML = `<div class="bar"><i style="width:${100 * s.i / s.pool.length}%"></i></div>
    <div class="card"><div class="meta"><span>${tag(q.t)}</span><span>Question <b>${s.i + 1}/${s.pool.length}</b> · Justes <b>${s.ok}</b></span></div>
    ${q.caseRef ? `<details><summary><b>Cas : ${esc(q.caseRef.titre)}</b></summary><div class="tscroll">${q.caseRef.contexte}</div></details>` : ""}
    <div id="qh"></div><div class="row"><button class="btn" id="next" hidden>Question suivante</button></div></div>`;
  askQ($("#qh"), q, { onDone: ok => {
    if (ok) s.ok++; record(kind === "erreurs" ? "erreurs" : q.kind, q.t, ok); markWeak(q.id, ok);
    const n = $("#next"); n.hidden = false; n.focus(); n.onclick = () => { s.i++; render(); };
  } });
}
function rQuiz(m) { runSeries(m, "quiz", BC2.QUIZ.filter(inSel).map(q => Object.assign({ kind: "quiz" }, q)), "Quiz"); }
function rImages(m) {
  runSeries(m, "images", BC2.IMAGES.filter(inSel).map(q => Object.assign({ kind: "img" }, q)), "Série d'images");
}

/* ---------- Cas cliniques ---------- */
function rCas(m) {
  const cs = BC2.CASES.filter(inSel);
  if (!session || session.kind !== "cas") {
    m.innerHTML = `<p class="muted">Chaque cas présente un bilan à interpréter, question par question. 3 essais et 2 indices par question.</p>
      <div class="list">${cs.map(c => {
        const ids = c.qs.map((_, i) => c.id + "-" + i), weak = ids.filter(id => WK[id]).length;
        return `<button class="item" data-case="${c.id}"><span>${tag(c.t)} ${esc(c.titre)}</span><small>${c.qs.length} questions${weak ? ` · ${weak} à revoir` : ""}</small></button>`;
      }).join("") || "<p>Aucun cas pour ces sujets.</p>"}</div>`;
    m.querySelector(".list").onclick = e => { const b = e.target.closest("[data-case]"); if (!b) return; session = { kind: "cas", c: BC2.CASES.find(c => c.id === b.dataset.case), i: 0, ok: 0 }; render(); window.scrollTo(0, 0); };
    return;
  }
  const s = session, c = s.c;
  if (s.i >= c.qs.length) {
    m.innerHTML = `<div class="card"><h2>${esc(c.titre)}</h2><p class="big">${s.ok}/${c.qs.length}</p><p class="muted">Réponses justes du premier coup.</p>
      <div class="row"><button class="btn" id="back">Choisir un autre cas</button><button class="btn ghost" id="redo">Refaire ce cas</button></div></div>`;
    $("#back").onclick = () => { session = null; render(); };
    $("#redo").onclick = () => { s.i = 0; s.ok = 0; render(); }; return;
  }
  const q = Object.assign({ id: c.id + "-" + s.i }, c.qs[s.i]);
  m.innerHTML = `<div class="row"><button class="btn ghost" id="back">← Tous les cas</button></div>
    <div class="card"><div class="meta"><span>${tag(c.t)}</span><span>Question <b>${s.i + 1}/${c.qs.length}</b></span></div>
    <h2>${esc(c.titre)}</h2><div class="tscroll">${c.contexte}</div></div>
    <div class="card"><div id="qh"></div><div class="row"><button class="btn" id="next" hidden>${s.i + 1 < c.qs.length ? "Question suivante" : "Voir le résultat"}</button></div></div>`;
  $("#back").onclick = () => { session = null; render(); };
  askQ($("#qh"), q, { onDone: ok => {
    if (ok) s.ok++; record("cas", c.t, ok); markWeak(q.id, ok);
    const n = $("#next"); n.hidden = false; n.onclick = () => { s.i++; render(); };
  } });
}

/* ---------- Contrôle noté (un seul essai) ---------- */
let timer = null;
function rCtrl(m) {
  clearInterval(timer);
  if (!session || session.kind !== "ctrl") {
    const n = ALLQ.filter(inSel).length;
    const last = CT.hist.slice(-1)[0];
    m.innerHTML = `<div class="card"><h2>Contrôle noté</h2>
      <p>20 questions tirées au hasard dans les sujets choisis (quiz, images, cas). <b>Une seule réponse</b> par question, sans indice. La correction s'affiche à la fin.</p>
      <p class="muted">${n} questions disponibles pour la sélection actuelle : ${[...sel].map(t => esc(T[t].court)).join(", ")}.</p>
      ${last ? `<p class="muted">Dernier contrôle : <b>${last.note.toFixed(1)}/20</b> le ${last.date}.</p>` : ""}
      <div class="row"><button class="btn" id="go"${n ? "" : " disabled"}>Commencer</button></div></div>`;
    $("#go").onclick = () => { session = { kind: "ctrl", pool: shuffle(ALLQ.filter(inSel)).slice(0, 20), i: 0, ans: [], t0: Date.now() }; render(); };
    return;
  }
  const s = session;
  if (s.i >= s.pool.length) return ctrlEnd(m, s);
  const q = s.pool[s.i];
  const clock = () => { const sec = Math.floor((Date.now() - s.t0) / 1000); const el = $("#clock"); if (el) el.textContent = Math.floor(sec / 60) + " min " + String(sec % 60).padStart(2, "0"); };
  m.innerHTML = `<div class="bar"><i style="width:${100 * s.i / s.pool.length}%"></i></div>
    <div class="card"><div class="meta"><span>${tag(q.t)}</span><span>Question <b>${s.i + 1}/${s.pool.length}</b> · <b id="clock"></b></span></div>
    ${q.caseRef ? `<div class="tscroll">${q.caseRef.contexte}</div>` : ""}
    <div id="qh"></div><div class="row"><button class="btn" id="next" hidden>${s.i + 1 < s.pool.length ? "Valider et continuer" : "Terminer le contrôle"}</button></div></div>`;
  clock(); timer = setInterval(clock, 1000);
  askQ($("#qh"), q, { single: true, onDone: (ok, i) => {
    s.ans[s.i] = { ok, i };
    const n = $("#next"); n.hidden = false; n.focus(); n.onclick = () => { s.i++; render(); };
  } });
}
function ctrlEnd(m, s) {
  const ok = s.ans.filter(a => a && a.ok).length, note = 20 * ok / s.pool.length;
  const dur = Math.round((Date.now() - s.t0) / 60000);
  if (!s.saved) {
    s.saved = true;
    s.pool.forEach((q, k) => { const a = s.ans[k]; record("ctrl", q.t, !!(a && a.ok)); markWeak(q.id, !!(a && a.ok)); });
    CT.hist.push({ date: dkey(new Date()), note: Math.round(note * 10) / 10, n: s.pool.length, ok, dur, sujets: [...sel] });
    persist(K.ctrl, CT);
  }
  m.innerHTML = `<div class="card"><h2>Résultat</h2><p class="big">${note.toFixed(1)}/20</p><p class="muted">${ok} bonnes réponses sur ${s.pool.length}, en ${dur} min.</p>
    <div class="row"><button class="btn" id="again">Nouveau contrôle</button></div></div>
    <h2>Correction</h2>` + s.pool.map((q, k) => {
      const a = s.ans[k] || {};
      return `<div class="card"><div class="meta"><span>${tag(q.t)} Question ${k + 1}</span><span>${a.ok ? "✅ Juste" : "❌ Faux"}</span></div>
        <p class="q">${esc(q.q)}</p>${a.ok ? "" : `<p>Ta réponse : <s>${esc(q.o[a.i] ?? "—")}</s></p>`}
        <div class="expl${a.ok ? "" : " ko"}"><b>${esc(q.o[q.a])}.</b> ${esc(q.ex)}</div></div>`;
    }).join("");
  $("#again").onclick = () => { session = null; render(); };
}

/* ---------- Suivi ---------- */
function rSuivi(m) {
  const now = new Date(); now.setHours(12);
  let cal = "";
  for (let i = 69; i >= 0; i--) {
    const d = new Date(now); d.setDate(d.getDate() - i); const k = dkey(d), r = AS.days[k];
    const n = r ? r.acts : 0, l = n === 0 ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4;
    cal += `<span class="l${l}${i === 0 ? " today" : ""}" title="${k} : ${n} activités"></span>`;
  }
  const tot = {}; Object.values(AS.days).forEach(r => Object.entries(r.th || {}).forEach(([t, [a, b]]) => { const s = tot[t] || (tot[t] = [0, 0]); s[0] += a; s[1] += b; }));
  const nDays = Object.keys(AS.days).filter(k => AS.days[k].acts > 0).length;
  const weakIds = Object.keys(WK).filter(id => QBYID[id]);
  const weakBy = {}; weakIds.forEach(id => { const t = QBYID[id].t; weakBy[t] = (weakBy[t] || 0) + 1; });
  m.innerHTML = `<div class="card"><h2>Régularité</h2><p class="muted">${nDays} jour${nDays > 1 ? "s" : ""} de travail. Les 10 dernières semaines, un carré par jour.</p><div class="cal">${cal}</div></div>
    <div class="card"><h2>Réussite par sujet</h2><p class="muted">Réponses justes du premier coup (cartes, quiz, cas, images, contrôles).</p>
    ${Object.entries(T).map(([t, v]) => { const [a, b] = tot[t] || [0, 0], p = b ? Math.round(100 * a / b) : 0;
      return `<div class="stat"><span>${esc(v.nom)}</span><div class="bar"><i style="width:${p}%;background:${v.c}"></i></div><span class="v">${b ? p + " %" : "—"}</span></div>`; }).join("")}</div>
    <div class="card"><h2>Points faibles</h2>
    ${weakIds.length ? `<p>${weakIds.length} question${weakIds.length > 1 ? "s" : ""} ratée${weakIds.length > 1 ? "s" : ""} à retravailler : ${Object.entries(weakBy).map(([t, n]) => `${tag(t)} ${n}`).join(" ")}</p>
      <div class="row"><button class="btn" id="redoWeak">Refaire mes erreurs</button></div>` : `<p class="muted">Aucune erreur en attente. Une question ratée arrive ici ; réussie du premier coup, elle en sort.</p>`}</div>
    <div class="card"><h2>Contrôles</h2>${CT.hist.length ? `<div class="tscroll"><table><thead><tr><th>Date</th><th>Note</th><th>Durée</th><th>Sujets</th></tr></thead><tbody>${CT.hist.slice().reverse().map(h =>
      `<tr><td>${h.date}</td><td><b>${h.note.toFixed(1)}/20</b></td><td>${h.dur} min</td><td>${h.sujets.length === Object.keys(T).length ? "Tous" : h.sujets.map(t => T[t] ? esc(T[t].court) : t).join(", ")}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">Pas encore de contrôle.</p>`}</div>
    <div class="card" id="bk"><h2>Sauvegarder ma progression</h2>
      <p class="muted">La progression est déjà enregistrée dans Google si la synchro est activée. Ce code sert de copie de secours ou pour un appareil sans synchro.</p>
      <div class="row"><button class="btn ghost" id="bkCopy">Copier mon code</button><button class="btn ghost" id="bkLoad">Charger un code</button></div>
      <textarea id="bkTxt" placeholder="Colle ici un code BC2: pour le charger"></textarea><p id="bkMsg" class="muted" aria-live="polite"></p></div>`;
  const rw = $("#redoWeak");
  if (rw) rw.onclick = () => { tab = "quiz"; session = { kind: "erreurs", pool: shuffle(weakIds.map(id => QBYID[id])).slice(0, 10), i: 0, ok: 0 }; renderTabs(); render(); window.scrollTo(0, 0); };
  $("#bkCopy").onclick = () => {
    const data = {}; Object.values(K).forEach(k => { const v = localStorage.getItem(k); if (v != null) data[k] = v; });
    const code = "BC2:" + btoa(unescape(encodeURIComponent(JSON.stringify(data))));
    $("#bkTxt").value = code;
    (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(() => $("#bkMsg").textContent = "Code copié.", () => { $("#bkTxt").select(); $("#bkMsg").textContent = "Sélectionne et copie le code ci-dessus."; });
  };
  $("#bkLoad").onclick = () => {
    const v = $("#bkTxt").value.trim();
    if (!v.startsWith("BC2:")) { $("#bkMsg").textContent = "Ce n'est pas un code BC2."; return; }
    let data; try { data = JSON.parse(decodeURIComponent(escape(atob(v.slice(4))))); } catch (e) { $("#bkMsg").textContent = "Code illisible."; return; }
    if (!confirm("Remplacer la progression BC2 de cet appareil par celle du code ?")) return;
    Object.entries(data).forEach(([k, val]) => { if (Object.values(K).includes(k)) localStorage.setItem(k, val); });
    location.reload();
  };
}
function renderErr() {
  const m = $("#main"); m.innerHTML = "";
  if (session.i >= session.pool.length) { m.innerHTML = `<div class="card"><h2>Erreurs retravaillées</h2><p class="big">${session.ok}/${session.pool.length}</p><div class="row"><button class="btn" id="again">Retour au suivi</button></div></div>`; $("#again").onclick = () => { session = null; tab = "suivi"; renderTabs(); render(); }; return; }
  runSeries(m, "erreurs", session.pool, "Série d'erreurs");
}

/* ---------- rendu ---------- */
function render() {
  clearInterval(timer);
  const m = $("#main"); const fresh = m.cloneNode(false); m.replaceWith(fresh);
  if (session && session.kind === "erreurs") return renderErr();
  ({ fiches: rFiches, cartes: rCartes, quiz: rQuiz, cas: rCas, images: rImages, ctrl: rCtrl, suivi: rSuivi })[tab](fresh);
}
renderTopics(); renderTabs(); render();
})();
