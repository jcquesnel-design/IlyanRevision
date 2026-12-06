/* BC2 — logique de la page : fiches, cartes (Leitner), quiz et cas à 3 essais, images, contrôle noté, suivi. */
(function () {
"use strict";
const T = BC2.TOPICS, K = {
  act: "ilyan-bc2-activity-v1", cards: "ilyan-bc2-cards-v1", weak: "ilyan-bc2-weak-v1", ctrl: "ilyan-bc2-ctrl-v1", prog: "ilyan-bc2-prog-v1"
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
let WK = load(K.weak, {});       // id -> [justes, ratées, dernière juste ? 1 : 0]
Object.keys(WK).forEach(id => { if (typeof WK[id] === "number") WK[id] = [0, WK[id], 0]; });
let CT = load(K.ctrl, { hist: [] }); if (!CT.hist) CT.hist = [];
let PS = load(K.prog, { done: {}, self: {} }); PS.done = PS.done || {}; PS.self = PS.self || {}; if (!PS.mode) PS.mode = "2";
let sel = new Set(Object.keys(T)); // sujets choisis
let tab = "prog";

function dayRec() { const k = dkey(new Date()); return AS.days[k] || (AS.days[k] = { acts: 0, by: {}, th: {} }); }
function record(mode, t, ok) {
  const r = dayRec(); r.acts++; r.by[mode] = (r.by[mode] || 0) + 1;
  const s = r.th[t] || (r.th[t] = [0, 0]); if (ok) s[0]++; s[1]++;
  persist(K.act, AS);
}
function markWeak(id, ok) {
  const r = WK[id] || (WK[id] = [0, 0, 1]); if (ok) r[0]++; else r[1]++; r[2] = ok ? 1 : 0;
  persist(K.weak, WK);
}
const isWeak = r => r && r[1] > 0 && (r[2] === 0 || r[1] >= r[0]);
const wscore = r => r[1] * 2 - r[0] + (r[2] === 0 ? 2 : 0);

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
const TABS = [["prog", "Programme"], ["fiches", "Fiches"], ["cartes", "Cartes"], ["quiz", "Quiz"], ["cas", "Cas cliniques"], ["images", "Images"], ["ctrl", "Contrôle"], ["suivi", "Suivi"]];
function renderTabs() {
  $("#tabs").innerHTML = TABS.map(([k, n]) => `<button class="tab" role="tab" data-tab="${k}" aria-selected="${tab === k}">${n}</button>`).join("");
  $("#topics").hidden = tab === "prog" || tab === "suivi";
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
        const ids = c.qs.map((_, i) => c.id + "-" + i), weak = ids.filter(id => isWeak(WK[id])).length;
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

/* ---------- Programme de révision ---------- */
const SEANCES = [
 ["S1", "Hémopathies : vocabulaire et démarche", "Lire les fiches Hémopathies 1 à 3, les fermer, puis réciter le vocabulaire (myélémie, érythroblastose, aplasie, agranulocytose…) et les organes lymphoïdes. Une série de Cartes, puis un Quiz.", "Fiches Hémopathies 1–3 · Cartes, Quiz", ["hemop"], "fiches"],
 ["S2", "Classer les hémopathies", "Fiches Hémopathies 4 à 6. Refaire de mémoire le tableau de classification : aiguë ou chronique, myéloïde ou lymphoïde, et ranger LMC, Vaquez, LLC, myélome, Waldenström. Puis les cas LMC, LLC, myélome et Vaquez.", "Fiches Hémopathies 4–6 · Cas cliniques", ["hemop"], "cas"],
 ["S3", "Leucémies aiguës", "Fiches Leucémies 1 à 4 : hiatus de maturation, les 6 critères du blaste, corps d'Auer, MPO et marqueurs CD. Une série d'Images, puis un Quiz.", "Fiches Leucémies 1–4 · Images, Quiz", ["la"], "images"],
 ["S4", "Interpréter un bilan d'hématologie", "Méthode en 4 temps : lire chaque valeur avec ses références, nommer l'anomalie avec le bon mot, relier les anomalies entre elles, conclure et proposer l'examen suivant. Refaire tous les cas Hémopathies et Leucémies, puis « Réviser mes points faibles » dans le Suivi.", "Cas cliniques · Suivi", ["hemop", "la"], "cas"],
 ["S5", "Pathologies de l'hémostase", "Fiches Hémostase 1 à 6. Construire le tableau « quel test s'allonge pour quelle maladie » : TQ, TCA, TOP, plaquettes, correction par le plasma témoin. Cartes, puis les cas hémophilie, Willebrand, anticoagulant lupique et TP bas.", "Fiches Hémostase 1–6 · Cartes, Cas cliniques", ["hemost"], "cas"],
 ["S6", "Fibrinolyse et traitements", "Fiches Fibrinolyse 1 à 5 : plasmine, activateurs et inhibiteurs, PDF et D-dimères, test de Kaulla, aspirine, héparine, AVK et INR. Quiz, puis les cas AVK et Kaulla.", "Fiches Fibrinolyse 1–5 · Quiz, Cas cliniques", ["fibri"], "quiz"],
 ["S7", "Mycologie", "Fiches Mycologie 1 à 4 : Sabouraud et ses additifs, identification des Candida, Cryptococcus, Malassezia, familles d'antifongiques. Cartes, une série d'Images, puis les cas cryptococcose et muguet.", "Fiches Mycologie 1–4 · Cartes, Images", ["myco"], "images"],
 ["S8", "ECB du LCS", "Fiches LCS 1 à 4. Réciter le tableau d'orientation (purulent, lymphocytaire, panaché) avec le rapport glycorachie / glycémie, et les germes selon l'âge. Une série d'Images (Gram), puis les 3 cas de méningite.", "Fiches LCS 1–4 · Images, Cas cliniques", ["lcs"], "cas"],
 ["S9", "Lipides plasmatiques", "Fiches Lipides 1 à 4 : lipoprotéines, dosages enzymatiques, formule de Friedewald et ses conditions, conversions g/L ↔ mmol/L. Quiz, puis les cas bilan lipidique et sérum lactescent.", "Fiches Lipides 1–4 · Quiz, Cas cliniques", ["lip"], "quiz"],
 ["S10", "Examen blanc", "Contrôle noté sur tous les sujets (20 questions, environ 30 min, une seule réponse par question). Relire toute la correction, puis « Réviser mes points faibles ». Finir par la grille d'auto-évaluation du Suivi.", "Tous les sujets · Contrôle, Suivi", null, "ctrl"]
];
const PIEGES = [
 ["Conclure sur le nombre de leucocytes", "Un nombre de leucocytes normal n'élimine pas une leucémie aiguë : c'est le frottis (blastes) et le myélogramme (≥ 20 %) qui décident."],
 ["Confondre hiatus et continuum", "Blastes + PN sans intermédiaires = hiatus (LA). Tous les stades présents, peu de blastes = continuum (LMC)."],
 ["Caractériser une anémie à moitié", "Toujours donner les 3 critères : VGM (micro / normo / macro), CCMH (hypo / normochrome), réticulocytes (régénérative ou non)."],
 ["Oublier le mélange avec le plasma témoin", "TCA allongé corrigé = déficit en facteur. Non corrigé = anticoagulant circulant."],
 ["TP bas sans doser le facteur V", "Facteur V bas = insuffisance hépatique ; facteur V normal = carence en vitamine K."],
 ["Lire la glycorachie seule", "La rapporter à la glycémie : normal 0,50–0,66 ; effondré dans les méningites bactériennes."],
 ["Friedewald hors conditions", "Seulement si le patient est à jeun et TG < 3,4 g/L. Sinon, dosage direct du LDL."],
 ["Rendre une fausse thrombopénie", "Plaquettes basses sur EDTA sans saignement : chercher des agrégats au frottis et contrôler sur tube citraté."]
];
const SELF = [
 "Je définis myélémie, érythroblastose, aplasie et agranulocytose",
 "Je classe une hémopathie : aiguë ou chronique, myéloïde ou lymphoïde",
 "Je cite les 4 syndromes myéloprolifératifs et les 3 syndromes lymphoprolifératifs du cours",
 "Je distingue hiatus et continuum de maturation",
 "Je décris un blaste et je sais vers quoi oriente un corps d'Auer",
 "Je sépare LAM et LAL avec la MPO et les marqueurs CD",
 "Je relie TQ, TCA, TOP et plaquettes aux principales maladies de l'hémostase",
 "J'interprète un TCA corrigé ou non corrigé par le plasma témoin",
 "J'explique PDF, D-dimères et le test de Kaulla",
 "Je donne le mécanisme et le suivi de l'aspirine, de l'héparine et des AVK",
 "Je reconnais Candida, Cryptococcus et Malassezia à l'examen direct",
 "J'oriente un LCS (purulent, lymphocytaire, panaché) avec le rapport glycorachie / glycémie",
 "Je cite les germes des méningites selon l'âge",
 "Je calcule un LDL par Friedewald et je connais ses conditions",
 "Je convertis le cholestérol et les TG de g/L en mmol/L"
];
const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const KINDS = { fiches: "Fiches", cartes: "Cartes", quiz: "Quiz", img: "Images", cas: "Cas cliniques", ctrl: "Contrôle", erreurs: "Points faibles", plan: "Séance" };
const fmtD = k => { const [y, m, d] = k.split("-").map(Number); return d + " " + MOIS[m - 1]; };

function rProg(m) {
  const groups = PS.mode === "1"
    ? [0, 1, 2, 3, 4].map(d => ["Jour " + (d + 1), "2 séances d'1 h", SEANCES.slice(d * 2, d * 2 + 2)])
    : [["Semaine 1", "Hématologie : hémopathies, leucémies, hémostase", SEANCES.slice(0, 5)], ["Semaine 2", "Fibrinolyse, mycologie, LCS, lipides et examen blanc", SEANCES.slice(5)]];
  const nd = SEANCES.filter(s => PS.done[s[0]]).length;
  m.innerHTML = `<h2>Programme de révision</h2>
    <div class="card"><h3>Mode d'emploi</h3><ol class="guide">
      <li><b>Choisis ton rythme</b> : 2 semaines (1 séance d'1 h par jour de semaine) ou 1 semaine (2 séances par jour).</li>
      <li><b>Fais les séances dans l'ordre.</b> Chaque séance dit quelles fiches relire et quel onglet utiliser. Le bouton « Commencer » ouvre le bon onglet sur le bon sujet.</li>
      <li><b>Coche la séance</b> quand elle est finie : la date s'enregistre et apparaît dans le Suivi.</li>
      <li><b>En fin de semaine, ouvre le Suivi</b> : le sujet en rouge est à reprendre en premier, et la grille d'auto-évaluation montre ce qui n'est pas encore su de mémoire.</li>
      <li><b>Termine chaque séance par « Réviser mes points faibles »</b>, dans le Suivi : une courte série qui reprend les erreurs déjà faites.</li>
    </ol></div>
    <div class="chips" id="mode">${[["2", "Sur 2 semaines"], ["1", "Sur 1 semaine"]].map(([k, l]) => `<button class="chip" aria-pressed="${PS.mode === k}" data-m="${k}">${l}</button>`).join("")}</div>
    <div class="method"><div><b>15 min</b>Relecture active : lire la fiche, la fermer, réciter</div><div><b>30 min</b>Exercices : Cartes, Quiz, Cas cliniques ou Images</div><div><b>15 min</b>Correction : relire chaque erreur et la fiche indiquée</div></div>
    <p class="note">${nd} / ${SEANCES.length} séances faites. Les séances S2 et S4 insistent sur tes deux points faibles : la classification des hémopathies et l'interprétation d'un bilan.</p>
    ${groups.map(([t, sub, list]) => `<div class="grp"><div class="weekhead"><span class="eyebrow">${t}</span><h3>${esc(sub)}</h3></div><div class="seances">${list.map(x => {
      const w = PS.done[x[0]];
      return `<div class="seance${w ? " done" : ""}"><input type="checkbox" id="cb-${x[0]}" data-s="${x[0]}" ${w ? "checked" : ""}>
        <label for="cb-${x[0]}"><span class="code">${x[0]}</span><b>${esc(x[1])}</b>${w ? ` <span class="when">· faite le ${fmtD(w)}</span>` : ""}</label>
        <span class="todo">${esc(x[2])}</span>
        <span class="foot"><span class="note">${esc(x[3])}</span><button class="btn small" data-go="${x[0]}">Commencer →</button></span></div>`;
    }).join("")}</div></div>`).join("")}
    <details class="blk" open><summary>Les 8 pièges des bilans</summary><div class="inner">${PIEGES.map((p, i) => `<div class="prio"><span class="n">${i + 1}</span><b>${esc(p[0])}</b><span class="par">${esc(p[1])}</span></div>`).join("")}</div></details>`;
  m.querySelector("#mode").onclick = e => { const b = e.target.closest("[data-m]"); if (!b) return; PS.mode = b.dataset.m; persist(K.prog, PS); render(); };
  m.addEventListener("change", e => {
    const id = e.target.dataset.s; if (!id) return;
    if (e.target.checked) { PS.done[id] = dkey(new Date()); const r = dayRec(); r.acts++; r.by.plan = (r.by.plan || 0) + 1; persist(K.act, AS); }
    else delete PS.done[id];
    persist(K.prog, PS); render();
  });
  m.addEventListener("click", e => {
    const b = e.target.closest("[data-go]"); if (!b) return;
    const s = SEANCES.find(x => x[0] === b.dataset.go);
    sel = new Set(s[4] || Object.keys(T)); tab = s[5]; session = null;
    renderTopics(); renderTabs(); render(); window.scrollTo(0, 0);
  });
}

/* ---------- Points faibles ---------- */
function weakList() {
  return Object.entries(WK).filter(([id, r]) => QBYID[id] && isWeak(r))
    .map(([id, r]) => ({ q: QBYID[id], r })).sort((a, b) => wscore(b.r) - wscore(a.r));
}
function topicStats(days) {
  const lim = new Date(); lim.setDate(lim.getDate() - (days - 1)); const lk = days ? dkey(lim) : "";
  const out = {}; Object.keys(T).forEach(t => out[t] = [0, 0]);
  Object.entries(AS.days).forEach(([k, d]) => { if (k >= lk) Object.entries(d.th || {}).forEach(([t, r]) => { if (out[t]) { out[t][0] += r[0]; out[t][1] += r[1]; } }); });
  return out;
}
const stLab = p => p < 50 ? [0, "À reprendre", "ko"] : p < 70 ? [1, "Fragile", "warn"] : p < 85 ? [2, "En progrès", ""] : [3, "Maîtrisé", "ok"];
/* Séance de points faibles : erreurs d'abord, complétée par des questions jamais réussies du sujet le plus fragile */
function weakStart(focus) {
  const w = weakList().filter(x => !focus || x.q.t === focus).map(x => x.q);
  let pool = w.slice(0, 10);
  if (pool.length < 8) {
    let t = focus;
    if (!t) { const st = topicStats(0); const worst = Object.keys(T).map(k => ({ k, p: st[k][1] ? st[k][0] / st[k][1] : 1, n: st[k][1] })).filter(x => x.n >= 3).sort((a, b) => a.p - b.p)[0]; t = worst ? worst.k : "hemop"; }
    const used = new Set(pool.map(q => q.id));
    const extra = shuffle(ALLQ.filter(q => q.t === t && !used.has(q.id))).sort((a, b) => ((WK[a.id] || [0])[0] ? 1 : 0) - ((WK[b.id] || [0])[0] ? 1 : 0));
    pool = pool.concat(extra.slice(0, 10 - pool.length));
  }
  tab = "suivi"; session = { kind: "erreurs", pool: shuffle(pool), i: 0, ok: 0, focus };
  renderTabs(); render(); window.scrollTo(0, 0);
}
function renderErr() {
  const m = $("#main"), s = session;
  if (s.i >= s.pool.length) {
    m.innerHTML = `<div class="card"><p class="eyebrow">Bilan de la séance</p><p class="big">${s.ok}/${s.pool.length}</p>
      <p>${(n => n ? `${n} question${n > 1 ? "s" : ""} de cette séance reste${n > 1 ? "nt" : ""} dans les points faibles : une question en sort quand elle est réussie plus souvent que ratée, et que la dernière réponse est juste.` : "Plus aucune question de cette séance dans les points faibles.")(s.pool.filter(q => isWeak(WK[q.id])).length)}</p>
      <div class="row"><button class="btn" id="again">Nouvelle séance</button><button class="btn ghost" id="toSuivi">Voir le Suivi</button></div></div>`;
    $("#again").onclick = () => weakStart(s.focus);
    $("#toSuivi").onclick = () => { session = null; render(); };
    return;
  }
  m.insertAdjacentHTML("beforeend", `<div class="row"><button class="btn ghost" id="quitErr">← Retour au Suivi</button><span class="note">Séance de points faibles${s.focus ? " · " + esc(T[s.focus].nom) : ""}</span></div><div id="errHost" class="panel"></div>`);
  $("#quitErr").onclick = () => { session = null; render(); };
  runSeries($("#errHost"), "erreurs", s.pool, "Séance de points faibles");
}

/* ---------- Suivi ---------- */
function level(d) { if (!d) return 0; const q = d.acts; return q >= 25 ? 4 : q >= 12 ? 3 : q >= 5 ? 2 : 1; }
function tipHTML(date, d) {
  const title = `${JOURS[date.getDay()]} ${date.getDate()} ${MOIS[date.getMonth()]} ${date.getFullYear()}`;
  if (!d) return `<b>${title}</b><br><span class="muted">Pas de travail enregistré ce jour-là.</span>`;
  let o = 0, n = 0; Object.values(d.th || {}).forEach(r => { o += r[0]; n += r[1]; });
  return `<b>${title}</b><br>${d.acts} activité${d.acts > 1 ? "s" : ""}${n ? ` · ${Math.round(o / n * 100)} % de réussite` : ""}<br><span class="muted">${Object.entries(d.by || {}).map(([a, x]) => (KINDS[a] || a) + " " + x).join(" · ")}</span>`;
}
function drawCal(wrap) {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const W = Math.max(8, Math.min(26, Math.floor(((wrap.clientWidth || 360) - 26) / 18)));
  const start = new Date(now); start.setDate(now.getDate() - ((now.getDay() + 6) % 7) - (W - 1) * 7);
  let h = `<div class="cal" style="grid-template-columns:22px repeat(${W},15px);grid-template-rows:15px repeat(7,15px)">`;
  ["L", "", "M", "", "V", "", "D"].forEach((l, i) => h += `<span class="dl" style="grid-column:1;grid-row:${i + 2}">${l}</span>`);
  let lastM = -1; const cells = [];
  for (let w = 0; w < W; w++) for (let r = 0; r < 7; r++) {
    const d = new Date(start); d.setDate(start.getDate() + w * 7 + r);
    if (r === 0 && d.getMonth() !== lastM) { lastM = d.getMonth(); if (w < W - 1) h += `<span class="ml" style="grid-column:${w + 2} / span 3;grid-row:1">${MOIS[lastM]}</span>`; }
    const k = dkey(d), fut = d > now; cells.push(d);
    h += `<button class="c l${fut ? 0 : level(AS.days[k])}${fut ? " fut" : ""}${+d === +now ? " today" : ""}" style="grid-column:${w + 2};grid-row:${r + 2}" data-i="${cells.length - 1}" aria-label="${k}" ${fut ? 'tabindex="-1"' : ""}></button>`;
  }
  wrap.innerHTML = h + "</div>";
  const host = wrap.parentElement; let tip = host.querySelector(".cal-tip");
  if (!tip) { tip = document.createElement("div"); tip.className = "cal-tip"; tip.hidden = true; host.appendChild(tip); }
  const show = b => {
    const d = cells[+b.dataset.i]; tip.innerHTML = tipHTML(d, AS.days[dkey(d)]); tip.hidden = false;
    const hr = host.getBoundingClientRect(), br = b.getBoundingClientRect();
    tip.style.left = Math.min(Math.max(8, br.left - hr.left - 110), hr.width - 238) + "px"; tip.style.top = (br.bottom - hr.top + 6) + "px";
  };
  wrap.querySelectorAll(".c:not(.fut)").forEach(b => { b.onmouseenter = b.onfocus = () => show(b); b.onclick = e => { e.stopPropagation(); show(b); }; b.onmouseleave = b.onblur = () => tip.hidden = true; });
}
document.addEventListener("click", e => { const t = document.querySelector(".cal-tip"); if (t && !e.target.closest(".cal .c")) t.hidden = true; });

function rSuivi(m) {
  const keys = Object.keys(AS.days).filter(k => AS.days[k].acts > 0).sort();
  const now = new Date(); now.setHours(0, 0, 0, 0);
  let streak = 0; const c = new Date(now); if (!AS.days[dkey(c)]) c.setDate(c.getDate() - 1);
  while (AS.days[dkey(c)] && AS.days[dkey(c)].acts) { streak++; c.setDate(c.getDate() - 1); }
  const total = keys.reduce((s, k) => s + AS.days[k].acts, 0);
  let answered = 0; keys.forEach(k => Object.values(AS.days[k].th || {}).forEach(r => answered += r[1]));
  const nd = SEANCES.filter(s => PS.done[s[0]]).length, last = CT.hist[CT.hist.length - 1];
  const all = topicStats(0), d30 = topicStats(30), weak = weakList();
  const nw = t => weak.filter(x => x.q.t === t).length;
  const worst30 = Object.keys(T).filter(t => d30[t][1] >= 3).filter(t => d30[t][0] / d30[t][1] < 0.8).sort((a, b) => d30[a][0] / d30[a][1] - d30[b][0] / d30[b][1])[0];
  m.innerHTML = `<h2>Suivi du travail</h2>
    <div class="stats">${[[nd + " / " + SEANCES.length, "séances faites"], [streak, "jour" + (streak > 1 ? "s" : "") + " d'affilée"], [keys.length, "jour" + (keys.length > 1 ? "s" : "") + " actif" + (keys.length > 1 ? "s" : "")], [total, "activités terminées"], [answered, "réponses corrigées"], [last ? last.note.toFixed(1) + "/20" : "—", "dernier contrôle"]].map(([b, s]) => `<div class="stat"><b>${b}</b><small>${s}</small></div>`).join("")}</div>
    <div class="card cal-host"><div class="row" style="justify-content:space-between"><h3>Jours de travail</h3><div class="legend" aria-hidden="true">Moins <i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i> Plus</div></div>
      <p class="note">Une case par jour. Plus elle est foncée, plus Ilyan a fait d'activités ce jour-là. Touche une case pour le détail.</p><div class="cal-wrap" id="cal"></div></div>
    <div class="card"><div class="row" style="justify-content:space-between"><h3>Compétences</h3><button class="btn" id="wkAll">Réviser mes points faibles</button></div>
      <p class="note">Maîtrise de 0 à 100 % : réponses justes du premier coup sur tout ce qui a été fait (cartes, quiz, cas, images, contrôles). « Réviser mes points faibles » reprend les questions ratées, puis complète avec le sujet le plus fragile.</p>
      <div class="tscroll"><table class="comp"><thead><tr><th>Sujet</th><th>Maîtrise</th><th>Dernière activité</th><th></th></tr></thead><tbody>${Object.entries(T).map(([t, v]) => {
        const [o, n] = all[t], p = n ? Math.round(o / n * 100) : null, [li, lab, cls] = p == null ? [0, "", ""] : stLab(p), w = nw(t);
        const lastDay = Object.keys(AS.days).filter(k => (AS.days[k].th || {})[t]).sort().pop();
        return `<tr><td><span class="dot" style="background:${v.c}"></span>${esc(v.nom)}${w ? ` <span class="pill ko">${w} point${w > 1 ? "s" : ""} faible${w > 1 ? "s" : ""}</span>` : ""}</td>
          <td>${p == null ? `<span class="pill">Pas commencé</span>` : `<span class="mb"><i class="st${li}" style="width:${p}%"></i></span><span class="num">${p} %</span> <span class="pill ${cls}">${lab}</span><br><span class="note">${n} réponse${n > 1 ? "s" : ""}</span>`}</td>
          <td>${lastDay ? fmtD(lastDay) : "—"}</td><td><button class="btn small ghost" data-tr="${t}">Réviser</button></td></tr>`;
      }).join("")}</tbody></table></div></div>
    <div class="card"><h3>Mes points faibles</h3>${weak.length ? `<p class="note">Ce qui a été raté et n'est pas encore acquis. Une question sort de la liste quand elle est réussie plus souvent que ratée et que la dernière réponse est juste.</p>
      ${weak.slice(0, 12).map(x => `<div class="wk-item"><span>${tag(x.q.t)} ${esc(x.q.caseRef ? "Cas « " + x.q.caseRef.titre + " » : " + x.q.q : x.q.q)}</span><span class="k">${x.r[1]} erreur${x.r[1] > 1 ? "s" : ""} / ${x.r[0] + x.r[1]}</span></div>`).join("")}
      ${weak.length > 12 ? `<p class="note">… et ${weak.length - 12} autre${weak.length - 12 > 1 ? "s" : ""}. La séance prend les plus fragiles en premier.</p>` : ""}`
      : `<p class="note">Aucune erreur en attente. Chaque erreur faite dans le Quiz, les Cas, les Images ou le Contrôle viendra s'ajouter ici.</p>`}</div>
    <div class="card"><h3>Réussite par sujet</h3><p class="note">Bonnes réponses du premier coup sur les 30 derniers jours.${worst30 ? ` Le sujet à reprendre en premier : <b>${esc(T[worst30].nom)}</b>.` : ""}</p>
      <div class="selfcheck">${Object.entries(T).map(([t, v]) => { const [o, n] = d30[t], p = n ? Math.round(o / n * 100) : null, cl = p == null ? "" : p < 60 ? "lo" : p < 80 ? "mid" : "hi";
        return `<div class="tline"><span>${esc(v.nom)}</span><span class="bar"><i class="${cl}" style="width:${p || 0}%"></i></span><span class="pc">${p == null ? "pas encore" : p + " % · " + n}</span></div>`; }).join("")}</div></div>
    <div class="card"><h3>Notes aux contrôles</h3>${CT.hist.length ? `<div class="hist">${CT.hist.slice(-10).map(h => `<div class="hb" title="${fmtD(h.date)} · ${h.sujets.length === Object.keys(T).length ? "Tous les sujets" : h.sujets.map(t => T[t] ? T[t].court : t).join(", ")} · ${h.dur} min"><small>${h.note.toFixed(1)}</small><i style="height:${Math.max(3, h.note * 4)}px"></i><small>${fmtD(h.date)}</small></div>`).join("")}</div><p class="note">Les 10 derniers contrôles, notés sur 20.</p>` : `<p class="note">Pas encore de contrôle. Les notes apparaîtront ici.</p>`}</div>
    <div class="card"><h3>Grille d'auto-évaluation</h3><p class="note">Cocher seulement ce qui est réussi de mémoire, sans support.</p>
      <div class="selfcheck" id="self">${SELF.map((s, i) => `<label><input type="checkbox" data-k="${i}" ${PS.self[i] ? "checked" : ""}><span>${esc(s)}</span></label>`).join("")}<p class="note">${Object.values(PS.self).filter(Boolean).length} / ${SELF.length} compétences cochées.</p></div></div>
    <details class="blk" id="bk"><summary>Sauvegarder ou transférer la progression</summary><div class="inner">
      <p class="note">La progression est déjà enregistrée dans Google si la synchro est activée. Ce code sert de copie de secours ou pour un appareil sans synchro.</p>
      <div class="row"><button class="btn ghost" id="bkCopy">Copier mon code</button><button class="btn ghost" id="bkLoad">Charger le code collé</button></div>
      <textarea id="bkTxt" placeholder="Colle ici un code BC2: pour le charger"></textarea><p id="bkMsg" class="note" aria-live="polite"></p></div></details>`;
  drawCal($("#cal"));
  $("#wkAll").onclick = () => weakStart();
  m.querySelectorAll("[data-tr]").forEach(b => b.onclick = () => weakStart(b.dataset.tr));
  $("#self").onchange = e => { const k = e.target.dataset.k; if (k == null) return; PS.self[k] = e.target.checked; persist(K.prog, PS); render(); };
  $("#bkCopy").onclick = () => {
    const data = {}; Object.values(K).forEach(k => { const v = localStorage.getItem(k); if (v != null) data[k] = v; });
    const code = "BC2:" + btoa(unescape(encodeURIComponent(JSON.stringify(data))));
    $("#bkTxt").value = code;
    (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(() => $("#bkMsg").textContent = "Code copié. Colle-le dans cette case sur l'autre appareil, puis touche « Charger le code collé ».", () => { $("#bkTxt").select(); $("#bkMsg").textContent = "Le code est sélectionné dans la case : copie-le."; });
  };
  $("#bkLoad").onclick = () => {
    const v = $("#bkTxt").value.trim();
    if (!v.startsWith("BC2:")) { $("#bkMsg").textContent = "Ce n'est pas un code BC2. Recopie-le en entier."; return; }
    let data; try { data = JSON.parse(decodeURIComponent(escape(atob(v.slice(4))))); } catch (e) { $("#bkMsg").textContent = "Code illisible. Recopie-le en entier, sans espace au début ni à la fin."; return; }
    if (!confirm("Remplacer la progression BC2 de cet appareil par celle du code ?")) return;
    Object.entries(data).forEach(([k, val]) => { if (Object.values(K).includes(k)) localStorage.setItem(k, val); });
    location.reload();
  };
}

/* ---------- rendu ---------- */
function render() {
  clearInterval(timer);
  const m = $("#main"); const fresh = m.cloneNode(false); m.replaceWith(fresh);
  if (session && session.kind === "erreurs") return renderErr();
  ({ prog: rProg, fiches: rFiches, cartes: rCartes, quiz: rQuiz, cas: rCas, images: rImages, ctrl: rCtrl, suivi: rSuivi })[tab](fresh);
}
renderTopics(); renderTabs(); render();
let calRz; window.addEventListener("resize", () => { clearTimeout(calRz); calRz = setTimeout(() => { const c = $("#cal"); if (c) drawCal(c); }, 200); });
})();
