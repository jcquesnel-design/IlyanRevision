/**
 * Centre de révision d'Ilyan — stockage de la progression dans cette feuille Google.
 *
 * Installation (une seule fois) : voir google/INSTALLATION.md
 *   1. Dans la feuille : Extensions > Apps Script, coller ce fichier.
 *   2. Remplacer CODE_SECRET ci-dessous par un code de ton choix.
 *   3. Déployer > Nouveau déploiement > Application Web
 *      (Exécuter en tant que : moi ; Accès : tout le monde).
 *   4. Copier l'URL /exec dans config.js du site.
 */

var CODE_SECRET = "CHANGE-MOI";      // le même code est saisi une fois sur chaque appareil
var ONGLET_DONNEES = "Données";       // une ligne par clé enregistrée par les pages
var ONGLET_JOURNAL = "Journal";       // une ligne par envoi, pour suivre l'activité
var ENTETES = ["clé", "matière", "modifié le", "modifié (ms)", "valeur (suite dans les colonnes suivantes si longue)"];
var MORCEAU = 45000;                  // une cellule accepte 50 000 caractères au plus

function doGet(e) {
  if (!autorise_(e.parameter.code)) return json_({ ok: false, error: "code refusé" });
  var feuille = onglet_(ONGLET_DONNEES, ENTETES);
  var n = feuille.getLastRow() - 1;
  var items = [];
  if (n > 0) {
    var largeur = Math.max(5, feuille.getLastColumn());
    feuille.getRange(2, 1, n, largeur).getValues().forEach(function (r) {
      if (!r[0]) return;
      var valeur = r.slice(4).join("");
      items.push({ key: String(r[0]), value: valeur === "" ? null : valeur, updated: Number(r[3]) || 0 });
    });
  }
  return json_({ ok: true, items: items });
}

function doPost(e) {
  var corps;
  try { corps = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: "requête illisible" }); }
  if (!autorise_(corps.code)) return json_({ ok: false, error: "code refusé" });

  var verrou = LockService.getScriptLock();
  verrou.waitLock(20000);
  try {
    var feuille = onglet_(ONGLET_DONNEES, ENTETES);
    var n = feuille.getLastRow() - 1;
    var cles = n > 0 ? feuille.getRange(2, 1, n, 4).getValues() : [];
    var index = {};
    cles.forEach(function (r, i) { index[r[0]] = { ligne: i + 2, maj: Number(r[3]) || 0 }; });

    var ecrites = 0;
    (corps.items || []).forEach(function (it) {
      if (!it || typeof it.key !== "string" || it.key.indexOf("ilyan-") !== 0) return;
      var maj = Number(it.updated) || Date.now();
      var valeur = it.value === null || it.value === undefined ? "" : String(it.value);
      var ligne = [it.key, matiere_(it.key), new Date(maj), maj];
      for (var i = 0; i < valeur.length || i === 0; i += MORCEAU) ligne.push(valeur.substr(i, MORCEAU));
      var existante = index[it.key];
      if (existante) {
        if (maj < existante.maj) return; // la feuille a déjà plus récent
        var largeur = Math.max(ligne.length, feuille.getLastColumn());
        feuille.getRange(existante.ligne, 1, 1, largeur).clearContent();
        feuille.getRange(existante.ligne, 1, 1, ligne.length).setValues([ligne]);
      } else {
        feuille.appendRow(ligne);
        index[it.key] = { ligne: feuille.getLastRow(), maj: maj };
      }
      ecrites++;
    });

    if (ecrites) {
      onglet_(ONGLET_JOURNAL, ["date", "page", "clés enregistrées"])
        .appendRow([new Date(), String(corps.page || ""), (corps.items || []).map(function (i) { return i.key; }).join(", ")]);
    }
    return json_({ ok: true, written: ecrites });
  } finally {
    verrou.releaseLock();
  }
}

function autorise_(code) {
  return CODE_SECRET && CODE_SECRET !== "CHANGE-MOI" && String(code || "") === CODE_SECRET;
}

function matiere_(cle) {
  var m = { hemato: "Hémato", amp: "AMP", elec: "Ions", bio: "Biothèques", ed: "Équa diff", bc2: "BC2" };
  var p = cle.split("-")[1];
  return m[p] || "Anglais";
}

function onglet_(nom, entetes) {
  var classeur = SpreadsheetApp.getActiveSpreadsheet();
  var f = classeur.getSheetByName(nom);
  if (!f) {
    f = classeur.insertSheet(nom);
    f.appendRow(entetes);
    f.setFrozenRows(1);
    f.getRange(1, 1, 1, entetes.length).setFontWeight("bold");
  }
  return f;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
