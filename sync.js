/* Synchronisation de la progression d'Ilyan avec une feuille Google.
 *
 * Les pages de révision enregistrent tout dans localStorage, sous des clés
 * qui commencent par "ilyan-". Ce script :
 *   1. au chargement, récupère les données de la feuille Google et, si elles
 *      sont plus récentes que celles de l'appareil, les recopie puis recharge
 *      la page une fois ;
 *   2. à chaque enregistrement d'une page, envoie la clé modifiée à la feuille
 *      (regroupé toutes les 2 secondes, et à la fermeture de la page).
 * Sans adresse de script ou sans code, la page marche comme avant, en local.
 */
(function () {
  "use strict";
  var CFG = window.CENTRE_CONFIG || {};
  var PREFIX = "ilyan-";
  var META = "sync-meta";      // horodatage de chaque clé sur cet appareil
  var CODE = "sync-code";      // code secret saisi une fois par appareil
  var LS = window.localStorage;
  var rawSet = Storage.prototype.setItem;
  var rawRemove = Storage.prototype.removeItem;

  function readMeta() { try { return JSON.parse(LS.getItem(META)) || {}; } catch (e) { return {}; } }
  function writeMeta(m) { rawSet.call(LS, META, JSON.stringify(m)); }
  function code() { return LS.getItem(CODE) || ""; }
  function enabled() { return !!(CFG.scriptUrl && code()); }

  var pending = {}, timer = null, ready = false;
  function mark(key, deleted) {
    // Avant la première lecture de la feuille, une écriture vient du démarrage
    // de la page (valeurs par défaut) : on ne la date pas, pour ne pas écraser
    // une progression plus riche enregistrée depuis un autre appareil.
    if (!ready && enabled()) return;
    var m = readMeta(); m[key] = Date.now(); writeMeta(m);
    pending[key] = deleted ? null : LS.getItem(key);
    clearTimeout(timer); timer = setTimeout(flush, 2000);
  }
  function flush(useBeacon) {
    clearTimeout(timer);
    var keys = Object.keys(pending);
    if (!keys.length || !enabled()) return;
    var m = readMeta();
    var items = keys.map(function (k) { return { key: k, value: pending[k], updated: m[k] || Date.now() }; });
    pending = {};
    var body = JSON.stringify({ code: code(), page: location.pathname, items: items });
    // text/plain évite la requête préalable CORS, qu'Apps Script ne gère pas.
    if (useBeacon && navigator.sendBeacon) {
      navigator.sendBeacon(CFG.scriptUrl, new Blob([body], { type: "text/plain;charset=utf-8" }));
      return;
    }
    status("envoi");
    fetch(CFG.scriptUrl, { method: "POST", body: body, headers: { "Content-Type": "text/plain;charset=utf-8" } })
      .then(function (r) { return r.json(); })
      .then(function (r) { status(r && r.ok ? "ok" : "erreur", r && r.error); })
      .catch(function () {
        // Hors ligne : on remet les clés en attente pour le prochain essai.
        items.forEach(function (it) { if (!(it.key in pending)) pending[it.key] = it.value; });
        status("hors-ligne");
      });
  }

  // Intercepte les écritures des pages (persist() appelle localStorage.setItem).
  Storage.prototype.setItem = function (k, v) {
    rawSet.call(this, k, v);
    if (this === LS && String(k).indexOf(PREFIX) === 0) mark(String(k), false);
  };
  Storage.prototype.removeItem = function (k) {
    rawRemove.call(this, k);
    if (this === LS && String(k).indexOf(PREFIX) === 0) mark(String(k), true);
  };
  window.addEventListener("pagehide", function () { flush(true); });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(true); });

  // Au chargement : récupère la feuille et applique ce qui est plus récent.
  function pull(onDone) {
    var done = function (changed) { ready = true; if (onDone) onDone(changed); };
    if (!enabled()) { ready = true; status("local"); return onDone && onDone(false); }
    status("lecture");
    var url = CFG.scriptUrl + "?code=" + encodeURIComponent(code());
    fetch(url).then(function (r) { return r.json(); }).then(function (r) {
      if (!r || !r.ok) { status("erreur", r && r.error); return done(false); }
      var m = readMeta(), changed = false, toPush = false;
      (r.items || []).forEach(function (it) {
        if (String(it.key).indexOf(PREFIX) !== 0) return;
        var local = m[it.key] || 0, remote = +it.updated || 0;
        if (remote > local) {
          if (it.value === null || it.value === "") rawRemove.call(LS, it.key);
          else rawSet.call(LS, it.key, it.value);
          m[it.key] = remote; changed = true;
        }
      });
      // Clés plus récentes ici que dans la feuille : on les envoie.
      var remoteKeys = {}; (r.items || []).forEach(function (it) { remoteKeys[it.key] = +it.updated || 0; });
      for (var i = 0; i < LS.length; i++) {
        var k = LS.key(i);
        if (k.indexOf(PREFIX) !== 0) continue;
        if (!m[k]) m[k] = 1;  // donnée créée avant la synchro : plus ancienne que tout
        if (m[k] > (remoteKeys[k] || 0)) { pending[k] = LS.getItem(k); toPush = true; }
      }
      writeMeta(m);
      ready = true;
      if (toPush) flush(); else status("ok");
      done(changed);
    }).catch(function () { status("hors-ligne"); done(false); });
  }

  // Petit indicateur discret + bouton Accueil sur les pages de matière.
  var badge;
  var LABELS = { local: "Non synchronisé", lecture: "Synchro…", envoi: "Enregistrement…", ok: "Enregistré dans Google", erreur: "Erreur de synchro", "hors-ligne": "Hors ligne" };
  function status(s, detail) {
    window.CENTRE_SYNC_STATUS = s;
    if (!badge) return;
    badge.dataset.s = s;
    badge.title = LABELS[s] + (detail ? " : " + detail : "");
    badge.querySelector("span").textContent = LABELS[s];
    document.dispatchEvent(new CustomEvent("centre-sync", { detail: s }));
  }
  function ui() {
    if (document.body.dataset.home !== undefined) return; // l'accueil a sa propre barre
    var css = document.createElement("style");
    css.textContent = ".cs-bar{position:fixed;z-index:9999;right:max(10px,env(safe-area-inset-right,0px));bottom:max(10px,env(safe-area-inset-bottom,0px));display:flex;gap:6px;font:600 13px/1 system-ui,sans-serif}" +
      ".cs-bar a,.cs-bar div{display:flex;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;background:#1e1b2e;color:#fff;text-decoration:none;box-shadow:0 2px 8px rgba(0,0,0,.2)}" +
      ".cs-bar i{width:8px;height:8px;border-radius:50%;background:#999}" +
      ".cs-bar [data-s=ok] i{background:#3ccf7e}.cs-bar [data-s=erreur] i{background:#f2584c}.cs-bar [data-s=hors-ligne] i{background:#f2b84c}.cs-bar [data-s=lecture] i,.cs-bar [data-s=envoi] i{background:#7aa7ff}" +
      ".cs-bar div span{display:none}.cs-bar div:hover span{display:inline}@media print{.cs-bar{display:none}}";
    document.head.appendChild(css);
    var bar = document.createElement("nav");
    bar.className = "cs-bar";
    bar.innerHTML = '<a href="../">← Accueil</a><div><i></i><span></span></div>';
    document.body.appendChild(bar);
    badge = bar.querySelector("div");
    status(window.CENTRE_SYNC_STATUS || "local");
  }

  window.CentreSync = {
    pull: pull, flush: flush, enabled: enabled,
    setCode: function (c) { rawSet.call(LS, CODE, String(c || "").trim()); },
    code: code,
    status: function () { return window.CENTRE_SYNC_STATUS; },
    bindBadge: function (el) { badge = el; status(window.CENTRE_SYNC_STATUS || "local"); }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ui); else ui();

  // Sur une page de matière : si la feuille avait plus récent, on recharge une fois
  // pour que la page relise localStorage.
  if (!window.CENTRE_NO_AUTOPULL) {
    pull(function (changed) {
      if (changed && !sessionStorage.getItem("cs-reloaded")) {
        sessionStorage.setItem("cs-reloaded", "1");
        location.reload();
      } else sessionStorage.removeItem("cs-reloaded");
    });
  }
})();
