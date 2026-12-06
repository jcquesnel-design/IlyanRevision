/* BC2 — Sujets et fiches de cours.
 * Sources : cours BC2 BioMed 2 (2026-27) ; les parties « Pathologies de l'hémostase » 3 à 5
 * (présentées à l'oral par groupes) sont complétées à partir de références de niveau BTS
 * (Société française d'hématologie, HAS, cours universitaires) en attendant les supports des oraux.
 */
window.BC2 = window.BC2 || {};

BC2.TOPICS = {
  hemop:  { nom: "Hémopathies",            court: "Hémopathies", c: "#c43a6c" },
  la:     { nom: "Leucémies aiguës",        court: "Leucémies",   c: "#8e2f8f" },
  hemost: { nom: "Pathologies de l'hémostase", court: "Hémostase", c: "#b3261e" },
  fibri:  { nom: "Fibrinolyse et traitements", court: "Fibrinolyse", c: "#c27c0e" },
  myco:   { nom: "Mycologie",               court: "Mycologie",   c: "#1d7a4c" },
  lcs:    { nom: "ECB du LCS (méningites)", court: "LCS",         c: "#0f6fa8" },
  lip:    { nom: "Lipides plasmatiques",    court: "Lipides",     c: "#5b4bb7" }
};

BC2.FICHES = [

/* ===================== HÉMOPATHIES ===================== */
{ t: "hemop", titre: "1. Vocabulaire des hémopathies", html: `
<p><b>Hémopathie</b> = maladie du sang, de la moelle osseuse ou des organes hématopoïétiques (tissus lymphoïdes, rate). Elle peut être <b>réactionnelle</b> (carence, infection) ou liée à une <b>anomalie génétique</b> constitutionnelle (thalassémie, drépanocytose) ou acquise (hémopathies malignes).</p>
<p class="warn">Toute anomalie de l'hémogramme n'est pas une hémopathie : grossesse, nouveau-né, effort, infection, inflammation et médicaments modifient aussi l'hémogramme.</p>
<table><tr><th>Terme</th><th>Définition</th></tr>
<tr><td>Myélémie</td><td>Passage dans le sang de cellules <b>immatures de la lignée granuleuse</b> (surtout métamyélocytes et myélocytes). Pathologique si <b>&gt; 2 %</b> et retrouvée à plusieurs reprises.</td></tr>
<tr><td>Érythroblastose (érythroblastémie)</td><td>Passage dans le sang d'<b>érythroblastes</b> (cellules immatures de la lignée rouge).</td></tr>
<tr><td>Érythromyélémie</td><td>Myélémie + érythroblastose sanguine.</td></tr>
<tr><td>Anémie</td><td>Baisse de la concentration en <b>hémoglobine</b>.</td></tr>
<tr><td>Polyglobulie</td><td>Augmentation <b>permanente</b> du volume total des hématies.</td></tr>
<tr><td>Neutropénie</td><td>Baisse des polynucléaires neutrophiles. <b>Agranulocytose</b> : neutropénie profonde &lt; 0,5 × 10⁹/L (toxique ou immunoallergique).</td></tr>
<tr><td>Lymphopénie</td><td>Baisse des lymphocytes (viroses, corticoïdes, déficits immunitaires, lymphomes, chimiothérapie…).</td></tr>
<tr><td>Thrombopénie / hyperthrombocytose</td><td>Baisse / hausse des plaquettes.</td></tr>
<tr><td>Aplasie médullaire</td><td>Production insuffisante de <b>toutes les lignées</b> par disparition des cellules souches.</td></tr>
</table>
<h4>Hyperleucocytoses réactionnelles (isolées, transitoires)</h4>
<table><tr><th>Hyperleucocytose</th><th>Étiologies</th></tr>
<tr><td>Polynucléose neutrophile</td><td>Infections bactériennes (sauf typhoïde, brucellose, tuberculose)</td></tr>
<tr><td>Éosinophilie</td><td>Parasitoses, allergies</td></tr>
<tr><td>Basophilie</td><td>Allergie</td></tr>
<tr><td>Hyperlymphocytose</td><td>Coqueluche, viroses, mononucléose</td></tr>
<tr><td>Hypermonocytose</td><td>Tuberculose, brucellose, endocardite, typhoïde, paludisme, leishmaniose, inflammation</td></tr></table>
<p>Une hyperleucocytose <b>chronique</b> ou associée à d'autres anomalies de l'hémogramme oriente vers une <b>hémopathie maligne</b>.</p>` },

{ t: "hemop", titre: "2. Hématopoïèse et organes lymphoïdes", html: `
<p>La <b>cellule souche hématopoïétique</b> (CD34+) donne deux lignées :</p>
<ul><li><b>Lignée myéloïde</b> (progéniteur myéloïde commun) : hématies, plaquettes (mégacaryocyte), polynucléaires neutrophiles, éosinophiles, basophiles, monocytes (→ macrophages), mastocytes.</li>
<li><b>Lignée lymphoïde</b> (progéniteur lymphoïde commun) : lymphocytes B (→ plasmocytes), lymphocytes T, cellules NK.</li></ul>
<p><b>Progéniteurs</b> : perdent progressivement le caractère souche, donnent 2 ou 3 types cellulaires au maximum. <b>Précurseurs</b> : un seul type de cellule mature, reconnaissables au microscope.</p>
<table><tr><th>Organes lymphoïdes primaires</th><th>Organes lymphoïdes secondaires</th></tr>
<tr><td>Rôle : <b>produire</b> les cellules immunitaires.<br>• <b>Moelle osseuse rouge</b> : hématopoïèse + maturation des LB.<br>• <b>Thymus</b> : maturation des LT.</td>
<td>Rôle : <b>stocker et activer</b> les cellules immunitaires.<br>• Ganglions lymphatiques (filtrent la lymphe)<br>• Rate (filtre le sang)<br>• Tissus lymphoïdes des muqueuses : amygdales, plaques de Peyer, appendice.</td></tr></table>` },

{ t: "hemop", titre: "3. Explorer une hémopathie : la démarche", html: `
<ol><li><b>Tableau clinique</b> → <b>hémogramme</b> sur automate.</li>
<li>Si l'automate émet une ou plusieurs <b>alarmes</b> → <b>frottis sanguin coloré au MGG</b>, lu par le technicien.</li>
<li>Bilan par le biologiste, qui communique avec le prescripteur : c'est l'<b>orientation du diagnostic</b>.</li>
<li>Si nécessaire, <b>examens complémentaires</b> pour confirmer, classer et donner un pronostic :</li></ol>
<table><tr><th>Examen</th><th>Ce qu'il apporte</th></tr>
<tr><td>Myélogramme (ponction médullaire, frottis)</td><td>Richesse de la moelle, % de blastes, cellules anormales</td></tr>
<tr><td>Biopsie ostéo-médullaire (BOM)</td><td>Architecture de la moelle (coupes) : fibrose, envahissement</td></tr>
<tr><td>Colorations cytochimiques</td><td>Ex. : myélopéroxydase (MPO) → lignée myéloïde</td></tr>
<tr><td>Électrophorèse des protéines sériques, immunofixation</td><td>Pic monoclonal (myélome, Waldenström)</td></tr>
<tr><td>Immunophénotypage (cytométrie en flux)</td><td>Marqueurs CD : lignée B, T ou myéloïde</td></tr>
<tr><td>Cytogénétique (caryotype), FISH</td><td>Anomalies chromosomiques : t(9;22), t(15;17)…</td></tr>
<tr><td>PCR</td><td>Gènes de fusion (BCR-ABL), suivi de la maladie résiduelle</td></tr></table>` },

{ t: "hemop", titre: "4. Transformation maligne", html: `
<p>L'<b>homéostasie tissulaire</b> repose sur l'équilibre entre <b>prolifération</b>, <b>différenciation</b> et <b>élimination</b> (sénescence, apoptose = mort cellulaire programmée).</p>
<p>La <b>transformation maligne</b> perturbe cet équilibre par des anomalies des gènes qui contrôlent la vie de la cellule (en général une dizaine d'anomalies sont nécessaires) : prolifération non contrôlée, perte de la spécialisation, invasion des tissus et dissémination.</p>
<ul><li><b>Tumeur bénigne</b> : n'envahit pas son environnement (grain de beauté, verrue).</li>
<li><b>Tumeur maligne</b> (cancer) : envahit les tissus voisins, peut métastaser.</li></ul>
<h4>Facteurs de risque</h4>
<ul><li>Déficit immunitaire (VIH, immunosuppresseurs) ou congénital.</li>
<li>Défaut de réparation de l'ADN (anémie de Fanconi).</li>
<li>Atteinte des <b>proto-oncogènes</b> ou des <b>gènes suppresseurs de tumeur</b> : maladies héréditaires (trisomie 21 et LAL), <b>virus oncogènes</b> (HTLV-1 → lymphome T de l'adulte ; EBV → lymphome de Burkitt).</li>
<li>Agents mutagènes : rayonnements ionisants, benzène, chimiothérapies (agents alkylants).</li></ul>
<h4>Dans les hémopathies malignes</h4>
<p>Une cellule souche, un progéniteur ou un précurseur subit des <b>mutations</b> (translocation, mutation, amplification, délétion) → <b>clone</b> de cellules transformées ; des mutations supplémentaires forment des sous-clones. Phénotype : ↘ apoptose, ↗ prolifération, ↘ différenciation.</p>` },

{ t: "hemop", titre: "5. Classer les hémopathies malignes", html: `
<p>Trois critères : le <b>site</b> de développement, la <b>lignée</b> qui prolifère, le <b>mode d'évolution</b>.</p>
<h4>Site de développement</h4>
<table><tr><th>Leucémie</th><th>Myélome</th><th>Lymphome</th></tr>
<tr><td>Foyer dans la <b>moelle</b> ; les cellules tumorales se déversent dans le <b>sang</b>.</td><td>Foyer dans la <b>moelle</b> ; pas ou peu de passage dans le sang.</td><td>Foyer dans les <b>ganglions</b> ou formations lymphoïdes ; passage dans la moelle et le sang secondaire.</td></tr></table>
<h4>Mode d'évolution</h4>
<table><tr><th></th><th>Prolifération</th><th>Différenciation</th><th>Apoptose</th><th>Dans le sang</th></tr>
<tr><td><b>Syndrome prolifératif (chronique)</b></td><td>+</td><td>=</td><td>−</td><td>Cellules <b>matures et immatures</b> (pas de blocage)</td></tr>
<tr><td><b>Leucémie aiguë</b></td><td>++</td><td>−</td><td>−</td><td>Cellules <b>immatures (blastes)</b>, absence de cellules matures (blocage)</td></tr>
<tr><td><b>Syndrome myélodysplasique</b></td><td>=</td><td>−</td><td>+</td><td><b>Cytopénie</b> (hématopoïèse inefficace)</td></tr></table>
<p>Chronique : évolue sur des années, souvent sans symptôme précis. Aiguë : évolue en <b>quelques semaines</b>.</p>
<h4>Le tableau à savoir par cœur</h4>
<table><tr><th>Lignée</th><th>Chronique</th><th>Aiguë</th></tr>
<tr><td><b>Lymphoïde</b></td><td><b>SLP</b> : syndromes lymphoprolifératifs<br>LLC, maladie de Waldenström, myélome</td><td><b>LAL</b> : leucémie aiguë lymphoblastique</td></tr>
<tr><td><b>Myéloïde</b></td><td><b>SMP</b> : syndromes myéloprolifératifs<br>LMC, maladie de Vaquez, thrombocytémie essentielle, myélofibrose primitive</td><td><b>LAM</b> : leucémie aiguë myéloïde</td></tr></table>` },

{ t: "hemop", titre: "6. Les hémopathies chroniques à connaître", html: `
<p class="src">Compléments de niveau BTS (Société française d'hématologie), dans la continuité du bilan de ton cours.</p>
<table><tr><th>Maladie</th><th>Famille</th><th>Signes biologiques clés</th></tr>
<tr><td><b>LMC</b> (leucémie myéloïde chronique)</td><td>SMP</td><td>Hyperleucocytose avec <b>myélémie</b> en <b>continuum</b> (tous les stades présents), basophilie ; <b>chromosome de Philadelphie</b> t(9;22), gène <b>BCR-ABL</b>.</td></tr>
<tr><td><b>Maladie de Vaquez</b></td><td>SMP</td><td><b>Polyglobulie</b> (Hb et hématocrite ↑) ; mutation <b>JAK2 V617F</b>.</td></tr>
<tr><td><b>Thrombocytémie essentielle</b></td><td>SMP</td><td>Plaquettes durablement <b>&gt; 450 G/L</b> ; risque de thromboses.</td></tr>
<tr><td><b>Myélofibrose primitive</b></td><td>SMP</td><td>Fibrose de la moelle ; <b>dacryocytes</b> et <b>érythromyélémie</b> au frottis.</td></tr>
<tr><td><b>LLC</b> (leucémie lymphoïde chronique)</td><td>SLP</td><td>Hyperlymphocytose de <b>petits lymphocytes B matures</b> (&gt; 5 G/L) ; <b>ombres de Gumprecht</b> (cellules écrasées) au frottis ; CD19+ CD5+ CD23+. Adulte âgé.</td></tr>
<tr><td><b>Myélome multiple</b></td><td>SLP</td><td><b>Plasmocytes</b> médullaires ≥ 10 % ; <b>pic monoclonal</b> (IgG, IgA) à l'électrophorèse ; hématies en <b>rouleaux</b>, VS très élevée ; protéinurie de Bence Jones ; atteinte osseuse.</td></tr>
<tr><td><b>Maladie de Waldenström</b></td><td>SLP</td><td>Pic monoclonal d'<b>IgM</b> ; lymphoplasmocytes.</td></tr></table>` },

/* ===================== LEUCÉMIES AIGUËS ===================== */
{ t: "la", titre: "1. Définition et hiatus de maturation", html: `
<p>Une <b>leucémie aiguë (LA)</b> est une hémopathie maligne due à la <b>prolifération clonale de précurseurs bloqués à un stade précoce de leur maturation : les blastes</b>. Les blastes passent dans le sang, puis peuvent envahir ganglions, rate, foie, reins, système nerveux.</p>
<ul><li>Blocage d'un précurseur <b>myéloïde</b> → <b>LAM</b> (classes LAM 0 à 7).</li>
<li>Blocage d'un précurseur <b>lymphoïde</b> → <b>LAL B</b> ou <b>LAL T</b>.</li></ul>
<h4>Hiatus de maturation</h4>
<table><tr><th></th><th>Myéloblaste</th><th>Promyélocyte</th><th>Myélocyte</th><th>Métamyélocyte</th><th>Polynucléaire</th></tr>
<tr><td>Sang normal</td><td>−</td><td>−</td><td>−</td><td>−</td><td>+</td></tr>
<tr><td>LMC</td><td>+</td><td>+</td><td>+</td><td>+</td><td>+</td></tr>
<tr><td>Leucémie aiguë</td><td><b>+</b></td><td>−</td><td>−</td><td>−</td><td>+</td></tr></table>
<p>LA : des blastes + quelques polynucléaires (reste de l'hématopoïèse normale) et <b>rien entre les deux</b> = <b>hiatus</b>. LMC : tous les stades = <b>continuum</b>.</p>` },

{ t: "la", titre: "2. L'hémogramme qui oriente", html: `
<p>Il montre l'<b>insuffisance médullaire</b> :</p>
<ul><li><b>Anémie</b> (90 %) normocytaire, normochrome, <b>arégénérative</b> (cause centrale) ;</li>
<li><b>Thrombopénie</b> (90 %) ;</li>
<li><b>Neutropénie</b> quasi constante ;</li>
<li>Leucocytes en nombre <b>variable</b> : un nombre normal <b>n'élimine pas</b> une LA ;</li>
<li><b>Blastes</b>, souvent nombreux, parfois presque absents en cas de leucopénie.</li></ul>
<h4>Ce que fait l'automate</h4>
<p>Il ne reconnaît pas un blaste avec certitude. Il produit des <b>alarmes</b> (BLASTE, IG = granuleux immatures, LYM AT = lymphocytes atypiques), des résultats <b>marqués d'un astérisque</b> et des <b>nuages de points anormaux</b>. Les blastes sont classés à tort : myéloblastes comptés en « monocytes », lymphoblastes en « lymphocytes ».</p>
<p class="warn">Toute alarme de blastes ou formule non fiable impose un <b>frottis coloré au MGG</b>. C'est le frottis, pas l'automate, qui établit la présence de blastes.</p>` },

{ t: "la", titre: "3. Reconnaître un blaste", html: `
<ul><li><b>Grande cellule</b> : 15 à 20 µm (jusqu'à 30).</li>
<li><b>Rapport nucléo-plasmatique (RNP) très élevé</b>.</li>
<li>Gros noyau à <b>chromatine fine</b> (claire), souvent <b>1 ou plusieurs nucléoles</b>.</li>
<li>Cytoplasme restreint, <b>légèrement basophile</b>, <b>sans granulations</b>.</li>
<li>Parfois anomalies du noyau : fissures, bourgeons, éperon.</li></ul>
<h4>Corps d'Auer</h4>
<p>Fins <b>bâtonnets rouge-violet</b> dans le cytoplasme, formés par l'agrégation de granulations primaires (azurophiles) riches en <b>myélopéroxydase</b>. Ils n'existent que dans la lignée myéloïde : <b>un corps d'Auer suffit à orienter vers une LAM</b>.</p>
<p>Dans la <b>LAM3</b> (promyélocytaire), les promyélocytes anormaux contiennent des <b>fagots</b> de corps d'Auer ; elle se complique souvent de <b>CIVD</b>.</p>
<h4>Lignée lymphocytaire (rappel)</h4>
<table><tr><th>Cellule</th><th>Taille</th><th>Repères</th></tr>
<tr><td>Lymphoblaste</td><td>10–15 µm</td><td>RNP 0,7, chromatine peu condensée, nucléoles, cytoplasme basophile sans granulations</td></tr>
<tr><td>Petit lymphocyte</td><td>7–9 µm</td><td>Noyau occupant presque toute la cellule, chromatine dense</td></tr>
<tr><td>Grand lymphocyte</td><td>9–15 µm</td><td>Cytoplasme plus abondant, quelques granulations azurophiles</td></tr>
<tr><td>Plasmocyte</td><td>≈ 15 µm</td><td>Noyau excentré en « rayon de roue », cytoplasme très basophile avec zone claire près du noyau</td></tr>
<tr><td>Lymphocyte hyperbasophile (atypique)</td><td>7–15 µm</td><td>Polymorphe, cytoplasme hyperbasophile (mononucléose)</td></tr></table>` },

{ t: "la", titre: "4. La démarche au laboratoire", html: `
<ol><li>Hémogramme automatisé : alarme BLASTE, formule marquée « * », anémie, thrombopénie.</li>
<li>Frottis MGG : formule manuelle, cytologie des 3 lignées.</li>
<li>Blastes + hiatus ? <b>Non</b> → autre orientation (LMC, syndrome mononucléosique, LLC). <b>Oui</b> → suite.</li>
<li>Corps d'Auer ? <b>Oui</b> → orientation <b>LAM</b>. <b>Non</b> → LAL ou LAM, à préciser par la MPO.</li>
<li><b>URGENCE</b> : appel immédiat du biologiste, blastes notés dans la formule.</li>
<li><b>Myélogramme</b> : blastes médullaires <b>≥ 20 %</b> → leucémie aiguë (sinon, pas de LA).</li>
<li><b>Cytochimie MPO</b> : positive → <b>LAM</b> ; négative → <b>LAL</b>.</li></ol>
<table><tr><th></th><th>LAM</th><th>LAL</th></tr>
<tr><td>Cytochimie</td><td>MPO +, estérases avec et sans NaF</td><td>MPO −</td></tr>
<tr><td>Immunophénotypage</td><td>MPO, <b>CD13, CD33, CD117</b></td><td>B : <b>CD19, CD79a, CD10</b> — T : <b>CD3, CD7</b></td></tr>
<tr><td>Caryotype, FISH, PCR</td><td>t(8;21) → LAM2 ; <b>t(15;17) → LAM3</b></td><td>t(9;22) BCR-ABL</td></tr></table>
<p><b>Pour toute LA</b> : bilan d'<b>hémostase</b> (recherche de CIVD) et bilan <b>métabolique</b> (lyse cellulaire : potassium, acide urique, LDH).</p>` },

/* ===================== HÉMOSTASE ===================== */
{ t: "hemost", titre: "1. Deux grands syndromes", html: `
<p>La fluidité du sang repose sur l'équilibre entre <b>activateurs</b> et <b>inhibiteurs</b> de l'hémostase. Une rupture fait pencher la balance vers :</p>
<ul><li>un <b>syndrome hémorragique</b> ;</li><li>un <b>syndrome thrombotique</b>.</li></ul>
<h4>Les tests et ce qu'ils explorent</h4>
<table><tr><th>Test</th><th>Explore</th><th>Allongé si…</th></tr>
<tr><td>TOP (temps d'occlusion plaquettaire)</td><td>Hémostase primaire</td><td>Thrombopénie, thrombopathie, Willebrand</td></tr>
<tr><td>Numération plaquettaire</td><td>Nombre de plaquettes (150–400 G/L)</td><td>—</td></tr>
<tr><td>TQ / TP (temps de Quick)</td><td>Voie extrinsèque + commune : VII, X, V, II, fibrinogène</td><td>AVK, carence en vitamine K, hépatopathie, CIVD</td></tr>
<tr><td>TCA (temps de céphaline activée)</td><td>Voie intrinsèque + commune : XII, XI, IX, VIII, X, V, II</td><td>Hémophilies, héparine, ACC, Willebrand (si FVIII bas)</td></tr>
<tr><td>TT (temps de thrombine)</td><td>Fibrinogène → fibrine</td><td>Héparine, hypo- ou dysfibrinogénémie</td></tr>
<tr><td>D-dimères</td><td>Dégradation de la fibrine</td><td>↗ si coagulation activée puis fibrinolyse (CIVD, thrombose)</td></tr></table>` },

{ t: "hemost", titre: "2. Syndromes hémorragiques", html: `
<h4>Anomalies de l'hémostase primaire</h4>
<ul><li><b>Vasculaires</b> : hémorragies des petits vaisseaux cutanés = <b>purpura</b> (primitives, infectieuses ou immunologiques).</li>
<li><b>Plaquettaires</b> : <b>thrombopénie</b> (trop peu) ou <b>thrombopathie</b> (fonction anormale).</li>
<li><b>Plasmatiques</b> : facteur Willebrand (<b>maladie de Willebrand</b>) ou fibrinogène.</li></ul>
<h4>Anomalies de la coagulation</h4>
<table><tr><th>Constitutives (rares, héréditaires)</th><th>Acquises</th></tr>
<tr><td>Quantitatives ou qualitatives :<br>• déficits en XII, kininogène, prékallicréine, VII, II, V, X, XIII<br>• déficit en XI : maladie de Rosenthal<br>• <b>déficit en VIII : hémophilie A</b><br>• <b>déficit en IX : hémophilie B</b><br>• anomalies du fibrinogène</td>
<td>• <b>Avitaminose K</b> : facteurs vitamine K-dépendants (<b>II, VII, IX, X</b>)<br>• <b>Atteintes hépatiques</b> : défaut de synthèse de nombreux facteurs<br>• <b>Défibrination</b> : consommation (CIVD) ou fibrinolyse primitive<br>• <b>Anticoagulants circulants (ACC)</b> : inhibiteurs pathologiques</td></tr></table>
<p>Bilan type d'un syndrome hémorragique (cours) : TOP N ou ↗, plaquettes N ou ↘, TT, TCA, TQ ↗, fibrinogène ↘, D-dimères N.</p>` },

{ t: "hemost", titre: "3. Syndromes thrombotiques", html: `
<p>La <b>thrombose</b> est la formation anormale d'un caillot dans un vaisseau, par déséquilibre entre activateurs et inhibiteurs.</p>
<table><tr><th>Facteurs</th><th>Caractéristiques</th><th>Exemples</th></tr>
<tr><td>Vasculaires</td><td>Altération de la paroi</td><td>Athérosclérose, diabète : collagène sous-endothélial exposé</td></tr>
<tr><td>Circulatoires (non spécifiques)</td><td>« Mauvaise » circulation</td><td>Stase, HTA, hypercholestérolémie, tabac, diabète</td></tr>
<tr><td>Sanguins (spécifiques)</td><td>Déséquilibre du sang</td><td>Hyperactivité plaquettaire ; <b>déficit en antithrombine, protéine C ou S</b> ; activation de la coagulation ; déficit de la fibrinolyse</td></tr></table>
<p>Bilan de <b>consommation</b> : plaquettes ↘, TT, TCA, TQ ↗, fibrinogène ↘, <b>D-dimères ↗</b>.</p>
<p><b>Traitement</b> : thrombose veineuse → anti-facteurs de coagulation (héparine, AVK) ; thrombose artérielle (infarctus) → antiplaquettaire (aspirine).</p>` },

{ t: "hemost", titre: "4. Pathologies des plaquettes", html: `
<p class="src">Partie présentée à l'oral en classe : contenu complété (niveau BTS).</p>
<h4>Thrombopénies (&lt; 150 G/L)</h4>
<p>Risque hémorragique surtout <b>&lt; 50 G/L</b>, grave <b>&lt; 20 G/L</b> (purpura, saignements muqueux).</p>
<ul><li><b>Centrales</b> (la moelle ne produit pas) : aplasie, envahissement (leucémie), carence en B12/folates.</li>
<li><b>Périphériques</b> (destruction ou consommation) : <b>PTI</b> (purpura thrombopénique immunologique, auto-anticorps), CIVD, hypersplénisme, thrombopénie induite par l'héparine (<b>TIH</b>).</li></ul>
<p class="warn"><b>Fausse thrombopénie à l'EDTA</b> : agrégats plaquettaires in vitro. Vérifier au frottis et contrôler sur tube <b>citraté</b>.</p>
<h4>Thrombopathies (fonction anormale, nombre normal)</h4>
<ul><li>Constitutionnelles : <b>thrombasthénie de Glanzmann</b> (déficit en GPIIb/IIIa : pas d'agrégation, sauf à la ristocétine) ; <b>syndrome de Bernard-Soulier</b> (déficit en GPIb : <b>plaquettes géantes</b>, pas d'agglutination à la ristocétine).</li>
<li>Acquises : <b>aspirine</b>, anti-inflammatoires, insuffisance rénale.</li></ul>
<h4>Explorer la fonction plaquettaire</h4>
<p>Numération + frottis, TOP (PFA), <b>tests d'agrégation</b> (ADP, collagène, adrénaline, acide arachidonique, ristocétine), cytométrie des glycoprotéines.</p>` },

{ t: "hemost", titre: "5. Hémophilies et Willebrand", html: `
<p class="src">Partie présentée à l'oral en classe : contenu complété (niveau BTS).</p>
<h4>Hémophilies</h4>
<ul><li><b>A</b> : déficit en <b>facteur VIII</b> (≈ 85 %) ; <b>B</b> : déficit en <b>facteur IX</b>.</li>
<li>Transmission <b>récessive liée à l'X</b> : les garçons sont atteints, les femmes sont conductrices.</li>
<li>Signes : <b>hémarthroses</b> (saignements dans les articulations), hématomes musculaires.</li>
<li>Bilan : <b>TCA allongé isolé</b> ; TQ, plaquettes et TOP normaux. Le TCA est <b>corrigé</b> par mélange avec un plasma témoin (déficit en facteur).</li>
<li>Sévérité selon le taux de facteur : <b>sévère &lt; 1 %</b>, modérée 1 à 5 %, mineure 5 à 40 %.</li>
<li>Traitement : facteur substitutif ; complication possible : apparition d'un <b>anticorps anti-facteur</b> (inhibiteur).</li></ul>
<h4>Maladie de Willebrand</h4>
<ul><li>Maladie hémorragique constitutionnelle <b>la plus fréquente</b> ; transmission <b>autosomique</b> (garçons et filles).</li>
<li>Le facteur Willebrand (VWF) assure l'<b>adhésion des plaquettes</b> au sous-endothélium (via la GPIb) et <b>transporte le facteur VIII</b>.</li>
<li>Saignements <b>cutanéo-muqueux</b> : épistaxis, gingivorragies, règles abondantes.</li>
<li>Bilan : <b>TOP allongé</b>, plaquettes normales, TCA normal ou allongé (FVIII ↘). Dosages : VWF:Ag, activité (VWF:RCo, cofacteur de la ristocétine), FVIII.</li>
<li>Types : <b>1</b> déficit partiel (le plus fréquent), <b>2</b> qualitatif, <b>3</b> déficit total.</li></ul>` },

{ t: "hemost", titre: "6. Pathologies acquises de la coagulation", html: `
<p class="src">Partie présentée à l'oral en classe : contenu complété (niveau BTS).</p>
<p>Elles se traduisent par une <b>hypo</b>coagulation (risque hémorragique) ou une <b>hyper</b>coagulation (risque thrombotique).</p>
<ul><li><b>Hépatopathie</b> : le foie ne synthétise plus les facteurs ; TP bas <b>avec facteur V bas</b> (le V n'est pas vitamine K-dépendant : c'est ce qui la distingue d'une carence en vitamine K).</li>
<li><b>Hypovitaminose K</b> : facteurs <b>II, VII, IX, X</b> non fonctionnels (et protéines C, S). Causes : nouveau-né (d'où la vitamine K à la naissance), malabsorption, cholestase, antibiotiques, <b>AVK</b>. TP bas, <b>facteur V normal</b>, corrigé par la vitamine K.</li>
<li><b>ACC</b> (auto-anticorps) : TCA allongé <b>non corrigé</b> par le plasma témoin. L'<b>anticoagulant lupique</b> (antiphospholipides) donne paradoxalement un risque de <b>thrombose</b> ; un anti-facteur VIII acquis (hémophilie acquise) donne des hémorragies.</li>
<li><b>CIVD</b> : activation systémique de la coagulation (libération massive de facteur tissulaire) → microthrombi + <b>consommation</b> des plaquettes et des facteurs + fibrinolyse qui « déborde ». Causes : <b>sepsis sévère</b> (35–50 %), traumatismes graves, complications <b>obstétricales</b>, <b>LAM3</b>.</li></ul>
<h4>Résumé (cours)</h4>
<table><tr><th></th><th>TQ</th><th>TCA</th><th>TT</th><th>Plaquettes</th><th>Autres</th></tr>
<tr><td>Maladie hépatique</td><td>↗</td><td>↗</td><td>N ou ↗</td><td>N ou ↘</td><td>Dysfibrinogénémie</td></tr>
<tr><td>CIVD</td><td>↗</td><td>↗</td><td>↗</td><td>↘</td><td>PDF, D-dimères ↗ ; ± schizocytes</td></tr>
<tr><td>Carence en vitamine K</td><td>↗</td><td>N ou ↗</td><td>N</td><td>N</td><td></td></tr>
<tr><td>Transfusion massive</td><td>↗</td><td>↗</td><td>N ou ↗</td><td>↘</td><td>« Dilution » du sang</td></tr>
<tr><td>Anticoagulants oraux (AVK)</td><td>↗</td><td>↗</td><td>N</td><td>N</td><td></td></tr>
<tr><td>Héparine</td><td>↗</td><td>↗</td><td>↗</td><td>N</td><td>Anti-Xa ↗</td></tr></table>` },

/* ===================== FIBRINOLYSE ===================== */
{ t: "fibri", titre: "1. Les 3 temps de l'hémostase", html: `
<ul><li><b>Hémostase primaire</b> (temps plaquettaire) : <b>vasoconstriction</b> + <b>clou plaquettaire</b> (thrombus blanc) au contact du sous-endothélium.</li>
<li><b>Coagulation</b> (hémostase secondaire) : cascade des facteurs (voies intrinsèque, extrinsèque, commune) → <b>caillot de fibrine</b> qui consolide le clou.</li>
<li><b>Fibrinolyse</b> : limite l'extension du thrombus et le <b>détruit</b> lors de la cicatrisation → retour à une circulation normale.</li></ul>
<p>Les 3 temps démarrent <b>simultanément</b> après l'apparition du <b>facteur tissulaire</b>.</p>
<p>Il faut résorber les caillots : un caillot qui se détache et se bloque ailleurs provoque une <b>embolie</b> (embolie pulmonaire, AVC, infarctus).</p>` },

{ t: "fibri", titre: "2. Plasminogène, plasmine et activateurs", html: `
<p><b>Plasminogène</b> : glycoprotéine synthétisée par le <b>foie</b> (≈ 92 kDa, famille des sérine-protéases), <b>zymogène inactif</b>. Deux formes : <b>Glu-plasminogène</b> (native, majoritaire) et <b>Lys-plasminogène</b> (après clivage N-terminal par la plasmine ; plus affin pour la fibrine, plus facilement activé).</p>
<p>Il est activé en <b>plasmine</b> (enzyme active) qui dégrade la fibrine et le fibrinogène.</p>
<table><tr><th>Activateur</th><th>Origine</th><th>Particularité</th></tr>
<tr><td><b>t-PA</b> (activateur tissulaire)</td><td>Cellules endothéliales</td><td><b>Principal activateur physiologique</b> ; activité fortement augmentée <b>en présence de fibrine</b> (action localisée au caillot)</td></tr>
<tr><td><b>u-PA</b> (urokinase)</td><td>Reins, monocytes, cellules tumorales</td><td>Active en phase fluide et à la surface des cellules (récepteur uPAR) ; migration cellulaire</td></tr>
<tr><td>Voie de contact (FXIIa, kallicréine)</td><td>Plasma</td><td>Rôle mineur ; la prékallicréine (facteur Fletcher) est activée par le FXIIa</td></tr></table>
<h4>Inhibiteurs</h4>
<ul><li><b>α2-antiplasmine</b> : neutralise la plasmine libre (évite la dégradation du fibrinogène circulant) ; α2-macroglobuline en secours.</li>
<li><b>PAI-1</b> : inhibe t-PA et u-PA ; libéré par les plaquettes (granules α) (PAI-2 dans le placenta).</li>
<li><b>TAFIa</b> : retire les lysines C-terminales de la fibrine → empêche la fixation du plasminogène et du t-PA ; actif quand il y a beaucoup de thrombine.</li></ul>` },

{ t: "fibri", titre: "3. PDF et D-dimères", html: `
<p>La thrombine clive le fibrinogène (libère les fibrinopeptides A et B) → monomères de fibrine → polymères solubles → le <b>FXIIIa</b> (+ Ca²⁺) crée des liaisons covalentes entre domaines D → <b>fibrine insoluble</b>.</p>
<p>La plasmine clive :</p>
<ul><li>le <b>fibrinogène</b> → fragments D et E = <b>PDFg</b> ;</li>
<li>la <b>fibrine stabilisée</b> → fragment E + <b>D-dimères</b> (deux domaines D restés liés) = <b>PDFn</b>.</li></ul>
<table><tr><th>Marqueur</th><th>Signification d'une hausse</th></tr>
<tr><td><b>PDF</b> (fibrine + fibrinogène)</td><td>Activité fibrinolytique anormale, <b>pas forcément</b> liée à une activation de la coagulation</td></tr>
<tr><td><b>D-dimères</b> (fibrine seulement)</td><td>Fibrinolyse consécutive à une <b>activation de la coagulation</b> (CIVD, thrombose). Ce n'est <b>pas la preuve</b> d'une thrombose.</td></tr></table>` },

{ t: "fibri", titre: "4. Explorer la fibrinolyse", html: `
<p><b>Pré-analytique</b> : tube <b>citrate de sodium</b>, rapport sang/anticoagulant <b>9/1</b>, tube bien rempli, sans stase prolongée. Plasma pauvre en plaquettes (PPP ; double centrifugation si congélation). Délai court : PAI-1 et t-PA sont instables.</p>
<table><tr><th>Test</th><th>Principe</th></tr>
<tr><td><b>Test de Kaulla</b> (temps de lyse des euglobulines)</td><td>Test global. Précipitation à pH 5,9 des <b>euglobulines</b> (activateurs + plasminogène + fibrinogène) ; on <b>élimine le surnageant</b> qui contient les inhibiteurs ; ajout de thrombine calcique → caillot ; on mesure son temps de lyse. <b>Lyse en moins de 3 h = fibrinolyse anormale (exagérée)</b>.</td></tr>
<tr><td>Fibrinogène (méthode chronométrique, von Clauss)</td><td>PPP dilué + <b>excès de thrombine</b> à 37 °C : le temps de coagulation dépend de la concentration en fibrinogène (lecture sur une droite d'étalonnage).</td></tr>
<tr><td>PDF / D-dimères</td><td>ELISA ou agglutination de particules de latex</td></tr>
<tr><td>Plasminogène, plasmine, t-PA</td><td>ELISA (quantité de protéine) ou activité sur <b>substrat chromogène</b> (activité)</td></tr></table>
<h4>Situations pathologiques</h4>
<ul><li><b>CIVD</b> : fibrinolyse généralisée, PDF et D-dimères ↗.</li>
<li><b>Thrombose</b> par hypofibrinolyse : déficit en plasminogène (rare), excès de PAI-1 (obésité, diabète de type 2, syndrome métabolique), TAFI élevé.</li>
<li><b>Hémorragies</b> par hyperfibrinolyse : primitive (déficit en α2-antiplasmine) ou secondaire (cirrhose, chirurgie de la prostate ou du poumon, accouchement, LAM3, surdosage en thrombolytiques).</li>
<li>Infection à <b>streptocoque β-hémolytique</b> : la <b>streptokinase</b> active le plasminogène.</li></ul>` },

{ t: "fibri", titre: "5. Traitements et leur suivi", html: `
<p>Le suivi évite une <b>hémorragie</b> (traitement en excès) ou une <b>thrombose</b> (traitement insuffisant).</p>
<table><tr><th>Traitement</th><th>Action</th><th>Indications</th><th>Suivi</th></tr>
<tr><td><b>Aspirine</b> (antiagrégant)</td><td>Inhibe la cyclo-oxygénase → moins de <b>thromboxane A2</b> → moins d'agrégation</td><td>Thromboses <b>artérielles</b>, antécédent d'infarctus, prothèse valvulaire, thrombocytose</td><td>Test d'agrégation (souvent peu modifié)</td></tr>
<tr><td><b>Héparine</b> (SC ou IV)</td><td>Potentialise l'<b>antithrombine</b> → inhibe le Xa et la thrombine</td><td>Thrombose veineuse, phlébite, embolie pulmonaire (curatif ou préventif)</td><td><b>Ratio TCA</b>, activité <b>anti-Xa</b>, <b>numération plaquettaire</b> (risque de TIH)</td></tr>
<tr><td><b>AVK</b> (voie orale, action retardée)</td><td>Bloque la vitamine K → facteurs <b>II, VII, IX, X</b> non carboxylés, non fonctionnels</td><td>Thrombose veineuse, prévention en cas de fibrillation auriculaire, relais de l'héparine</td><td><b>TQ exprimé en INR</b></td></tr>
<tr><td><b>Fibrinolytique</b> (thrombolytique)</td><td>Active le plasminogène en plasmine (t-PA recombinant, streptokinase)</td><td>Infarctus, thrombose avec occlusion</td><td>Fibrinogène, TCA, TP</td></tr></table>
<p><b>INR</b> = (TQ patient / TQ témoin)<sup>ISI</sup>. Sans traitement ≈ 1 ; zone cible habituelle sous AVK : <b>2 à 3</b>. Un INR trop haut expose à l'hémorragie.</p>` },

/* ===================== MYCOLOGIE ===================== */
{ t: "myco", titre: "1. Les micromycètes", html: `
<p>Tous les mycètes sont <b>eucaryotes</b>, sans organisation tissulaire.</p>
<ul><li><b>Levures</b> : unicellulaires, 3 à 10 µm, multiplication par <b>bourgeonnement</b> (blastospores). Certaines forment un <b>pseudomycélium</b> (files de levures allongées).</li>
<li><b>Champignons filamenteux</b> : pluricellulaires, amas de filaments = <b>mycélium</b>. <b>Moisissures</b> (saprophytes de l'environnement, ex. <i>Aspergillus</i>) et <b>dermatophytes</b> (peau, poils, cheveux, ongles).</li></ul>
<h4>Mode de vie et pouvoir pathogène</h4>
<p>Saprophytisme (sol, eau), commensalisme (peau, muqueuses), parasitisme. Maladies : <b>mycoses</b> (infection), <b>mycotoxicoses</b> (ingestion de toxines), <b>allergies</b>.</p>
<h4>Physiologie</h4>
<ul><li>Multiplication surtout <b>végétative asexuée</b>, par des <b>spores</b>.</li>
<li>Besoins : eau (humidité), carbone (oses, diholosides, amidon…), azote (peptones), sels minéraux ; souvent <b>auxotrophes</b> (facteurs vitaminiques).</li>
<li>En général <b>aérobies stricts</b> (certaines levures aéro-anaérobies) ; 20–25 °C (saprophytes) ou 37 °C (parasites internes) ; large tolérance au pH.</li></ul>
<h4>Culture</h4>
<p>Milieu quasi universel : <b>Sabouraud</b> (peptone, glucose, gélose). Rendu sélectif par un <b>antibiotique</b> (chloramphénicol, gentamicine → élimine les bactéries) et/ou un <b>antifongique</b> (actidione = cycloheximide → élimine les moisissures saprophytes, garde les dermatophytes). Atmosphère humide, bien oxygénée ; 24 à 96 h pour les levures, jusqu'à plusieurs semaines pour les filamenteux.</p>` },

{ t: "myco", titre: "2. Candidoses : diagnostic", html: `
<p>Genre <i>Candida</i> : <b><i>C. albicans</i></b> (60 % des isolements), <i>C. glabrata</i>, <i>C. krusei</i>, <i>C. parapsilosis</i>, <i>C. tropicalis</i>. Saprophytes ou commensaux, ce sont des <b>pathogènes opportunistes</b>.</p>
<p><b>Facteurs favorisants</b> : physiologiques (grossesse, âge), pathologiques (diabète, hémopathie), iatrogènes (<b>antibiothérapie</b>, immunosuppresseurs, chirurgie), locaux (humidité, macération, pH acide).</p>
<h4>Démarche</h4>
<ol><li><b>Prélèvement</b> : tout produit pathologique peut être concerné. <b>Ensemencer avant l'examen direct.</b></li>
<li><b>Examen direct</b> à l'état frais : levures rondes ou ovales, 3–10 µm, bourgeonnantes, ± pseudomycélium → genre <i>Candida</i> suspecté. Levures <b>capsulées</b> → suspicion de <i>Cryptococcus</i>.</li>
<li><b>Isolement</b> à 30–37 °C, 24–48 h : Sabouraud ± chloramphénicol/gentamicine, ou de préférence un <b>milieu chromogène</b> (CandiSelect 4).</li>
<li><b>Identification</b> :
<ul><li>Milieu chromogène : <b><i>C. albicans</i> identifié directement</b> (activité <b>hexosaminidase</b> + couleur). <i>C. tropicalis, glabrata, krusei</i> : identification <b>présomptive</b> (<b>phosphatase</b>), à confirmer.</li>
<li>Sur Sabouraud : test immunologique <b>Bichro-latex Albicans</b> (agglutination de particules de latex) : positif → <i>C. albicans</i> (ou <i>C. dubliniensis</i>, à confirmer par Bichro-Dubli).</li>
<li>Autres : <b>MALDI-TOF</b>, galeries (API Candida, Auxacolor, API 20C AUX), Krusei color, Glabrata RTT.</li></ul></li></ol>
<h4>Manifestations</h4>
<p>Cutanées (intertrigo des plis), des ongles (onychomycose, périonyxis), ORL (<b>muguet</b> : enduit blanchâtre de la bouche, nourrisson et personne âgée), digestives (après antibiotiques), génitales (vulvo-vaginite, balanite), profondes (septicémie, atteintes pulmonaires ou cérébro-méningées).</p>` },

{ t: "myco", titre: "3. Autres levures et cryptococcose", html: `
<table><tr><th>Genre</th><th>Taille</th><th>Repères</th></tr>
<tr><td><i>Candida</i> (albicans, tropicalis…)</td><td>3–10 µm</td><td>Ovoïde ; <b>pseudomycélium +++</b> ; test de filamentation (tube germinatif) + pour <i>C. albicans</i></td></tr>
<tr><td><i>C. glabrata</i></td><td>2–6 µm (petite)</td><td>Ronde ; <b>pas de pseudomycélium</b></td></tr>
<tr><td><i>Cryptococcus neoformans</i></td><td>2–12 µm</td><td>Globuleuse ; <b>capsule +++</b> ; pas de pseudomycélium</td></tr>
<tr><td><i>Malassezia furfur</i></td><td>2–5 µm</td><td>Bourgeonnement <b>unipolaire</b> ; lipophile (pityriasis versicolor)</td></tr>
<tr><td><i>Rhodotorula</i></td><td>2–10 µm</td><td><b>Pigment caroténoïde</b> (colonies orangées)</td></tr>
<tr><td><i>Trichosporon</i></td><td>3–15 µm</td><td>Filaments mycéliens et <b>arthrospores</b> +++</td></tr></table>
<h4><i>Cryptococcus neoformans</i></h4>
<ul><li>Levure sphérique de 5–15 µm, entourée d'une <b>épaisse capsule polyosidique</b> (jusqu'à 10 µm), bourgeonnante, sans pseudomycélium.</li>
<li>Mise en évidence de la capsule : <b>état frais à l'encre de Chine</b> (halo clair sur fond noir).</li>
<li>Saprophyte du sol et des <b>fientes de pigeons</b> ; entre par voie <b>pulmonaire</b> ; <b>tropisme pour le système nerveux central</b> (méningite).</li>
<li>Mycose grave de l'<b>immunodéprimé</b> (sida, hémopathies, corticoïdes).</li></ul>` },

{ t: "myco", titre: "4. Antifongiques et antifongigramme", html: `
<p><b>Antifongique</b> : substance qui détruit spécifiquement les champignons. <b>Fongistatique</b> : inhibe la multiplication. <b>Fongicide</b> : détruit.</p>
<table><tr><th>Famille</th><th>Cible</th><th>Points clés</th></tr>
<tr><td><b>Polyènes</b> (amphotéricine B, nystatine)</td><td>Membrane : complexes avec les <b>stérols</b> → pores, fuite</td><td>Large spectre (<i>Candida, Cryptococcus, Aspergillus</i>) ; toxicité élevée (rénale)</td></tr>
<tr><td><b>Azolés</b> (fluconazole, itraconazole, miconazole)</td><td>Membrane : inhibent la <b>synthèse de l'ergostérol</b></td><td>Toxicité mineure ; résistances (<i>C. krusei</i> naturellement résistant au fluconazole)</td></tr>
<tr><td><b>Échinocandines</b></td><td><b>Paroi</b> : inhibent la 1,3-β-D-glucane synthétase</td><td><i>Candida</i>, <i>Aspergillus</i></td></tr>
<tr><td><b>5-fluorocytosine</b> (5FC)</td><td><b>Noyau</b> : analogue nucléotidique → ARN modifié</td><td>Résistance secondaire fréquente → en association</td></tr>
<tr><td><b>Allylamines</b> (terbinafine)</td><td>Membrane : synthèse des stérols</td><td>Dermatophytes</td></tr>
<tr><td><b>Griséofulvine</b></td><td>Noyau : arrêt des mitoses</td><td>Dermatophytes</td></tr></table>
<h4>Antifongigramme</h4>
<p>But : déterminer la <b>sensibilité</b> d'une souche. Indications : mycoses profondes, patients à risque, mycoses récidivantes.</p>
<ul><li>Par <b>dilution</b> (milieu liquide, micro-méthodes type ATB Fungus) → <b>CMI</b>.</li>
<li>Par <b>diffusion</b> en gélose : bandelette <b>E-test</b> → CMI lue à l'intersection de l'ellipse d'inhibition.</li></ul>` },

/* ===================== LCS ===================== */
{ t: "lcs", titre: "1. Méningite et prélèvement", html: `
<p>L'ECB du LCS explore les infections du système nerveux central, surtout les <b>méningites</b> (virales, bactériennes, plus rarement parasitaires ou fongiques). <b>C'est un examen d'urgence.</b></p>
<p>Le germe franchit une première barrière (oropharynx, tube digestif, placenta), <b>passe dans le sang</b>, puis traverse la <b>barrière hémato-encéphalique</b>. On peut donc aussi le retrouver dans les <b>hémocultures</b>.</p>
<h4>Objectifs</h4>
<ul><li>Orienter très vite le traitement ;</li><li>Affirmer l'origine (bactérienne, virale, fongique) ;</li><li>Établir le profil de la souche (antibiogramme, antifongigramme).</li></ul>
<h4>Prélèvement</h4>
<ul><li><b>Ponction lombaire</b> entre <b>L3-L4 ou L4-L5</b>, en <b>asepsie</b> rigoureuse ; si possible <b>avant tout antibiotique</b>.</li>
<li>Renseignements : âge, signes (convulsions, <b>purpura</b>), immunodépression, voyages, chirurgie ORL ou neurochirurgie, valve.</li>
<li><b>Plusieurs tubes stériles</b> : adulte 80–100 gouttes (tube 1 biochimie 20 gouttes ; autres tubes cyto-bactériologie) ; enfant au moins 20 gouttes. Plusieurs tubes permettent de distinguer une <b>hémorragie méningée</b> (tous rouges) d'une <b>ponction traumatique</b> (seul le 1er est sanglant, éclaircissement).</li></ul>
<p class="warn">Transport <b>immédiat</b>, à <b>température ambiante</b>, <b>à l'abri du froid</b> (le méningocoque est fragile). Résultats de cytologie, biochimie et Gram <b>dans l'heure</b>.</p>` },

{ t: "lcs", titre: "2. Examens macroscopique, cytologique, biochimique", html: `
<h4>Aspect (LCS non centrifugé)</h4>
<ul><li><b>Clair « eau de roche »</b> : normal, ou méningite virale, tuberculeuse, à levure (<i>Cryptococcus</i>) ou à <i>Listeria</i>.</li>
<li><b>Trouble</b> (opalescent → « eau de riz ») : hyperleucocytose, toujours pathologique → méningite <b>purulente</b> bactérienne.</li>
<li><b>Hémorragique</b> : hémorragie méningée (ne coagule pas) ou ponction traumatique (coagule dans le 1er tube).</li>
<li><b>Xanthochromique</b> (jaunâtre) : hémorragie ancienne, ictère grave, hyperprotéinorachie.</li></ul>
<h4>Cytologie</h4>
<ul><li>Numération des leucocytes et hématies <b>par mm³</b> sur LCS <b>non centrifugé</b>, en cellule de comptage (x40).</li>
<li><b>Formule</b> après <b>cytocentrifugation</b> + MGG, interprétable à partir de <b>10 éléments/mm³</b>.</li>
<li><b>Gram</b> après cytocentrifugation ; <b>Ziehl-Neelsen</b> si suspicion de tuberculose (BAAR) ou de <i>Nocardia</i>.</li></ul>
<h4>Biochimie</h4>
<p><b>Protéinorachie</b>, <b>glycorachie</b> (rapportée à la glycémie), <b>lactates</b> (métabolisme anaérobie). Elles orientent vite vers une étiologie bactérienne, tuberculeuse ou virale.</p>` },

{ t: "lcs", titre: "3. Tableau d'orientation des LCS", html: `
<table><tr><th>Paramètre</th><th>Normal</th><th>Purulent</th><th>Lymphocytaire</th><th>Panaché</th><th>Hémorragique</th></tr>
<tr><td>Aspect</td><td>Eau de roche</td><td>Trouble, eau de riz</td><td>Clair, dépoli</td><td>Clair ou trouble</td><td>Trouble, rosé, sanglant</td></tr>
<tr><td>Leucocytes/mm³</td><td>&lt; 5 (10–30 nouveau-né)</td><td><b>&gt; 200</b></td><td>100–500</td><td>&gt; 100</td><td>1 pour 800 hématies</td></tr>
<tr><td>Formule</td><td>—</td><td><b>Polynucléaires neutrophiles</b></td><td><b>Lymphocytes</b></td><td>Équilibrée lympho/PN</td><td>Comme le sang</td></tr>
<tr><td>Protéinorachie</td><td>0,15–0,45 g/L</td><td>Augmentée</td><td>N ou ↗</td><td>Augmentée</td><td>Augmentée</td></tr>
<tr><td>Glycorachie/glycémie</td><td>0,50–0,66</td><td><b>&lt; 0,50</b> (effondrée)</td><td>Normale (sauf tuberculose : basse)</td><td>N ou basse</td><td>—</td></tr>
<tr><td>Orientation</td><td>Pas d'infection</td><td><b>Bactéries pyogènes</b></td><td>Virus, tuberculose, cryptocoque</td><td><b>Listeria</b>, méningite débutante</td><td>Hémorragie méningée / ponction traumatique</td></tr></table>
<p>Un LCS normal n'exclut pas une infection tout au début. Un examen bactériologique négatif avec cytologie anormale : méningite <b>décapitée</b> par un antibiotique, germe fragile, méningite aseptique (médicaments, inflammation).</p>` },

{ t: "lcs", titre: "4. Gram, culture et autres tests", html: `
<h4>Orientation selon l'âge et le Gram</h4>
<table><tr><th>Situation</th><th>Gram</th><th>Germe probable</th></tr>
<tr><td rowspan="3">Nouveau-né</td><td>Cocci Gram + (chaînettes)</td><td><i>Streptococcus agalactiae</i> (strepto B)</td></tr>
<tr><td>Bacille Gram −</td><td><i>Escherichia coli</i> K1</td></tr>
<tr><td>Bacille Gram +</td><td><i>Listeria monocytogenes</i></td></tr>
<tr><td rowspan="2">Nourrisson, enfant (3 mois–5 ans)</td><td>Diplocoques Gram + (lancéolés)</td><td><i>Streptococcus pneumoniae</i></td></tr>
<tr><td>Diplocoques Gram − / petits bacilles Gram −</td><td><i>Neisseria meningitidis</i> / <i>Haemophilus influenzae</i></td></tr>
<tr><td>Enfant &gt; 5 ans, adulte</td><td>Diplocoques Gram + / Gram −</td><td>Pneumocoque / méningocoque</td></tr>
<tr><td>Nosocomiale</td><td>Cocci +, bacilles + ou −, levures</td><td>Staphylocoques, entérobactéries, <i>Pseudomonas</i>, <i>Candida</i></td></tr></table>
<h4>Culture</h4>
<ul><li>Sans délai, sous PSM ; milieux <b>préchauffés à 37 °C</b> ; <b>pas de milieu sélectif</b> (produit monomicrobien).</li>
<li>Systématiques : <b>gélose chocolat supplémentée</b> (35 °C, 5 % CO₂), <b>bouillon d'enrichissement</b> (cœur-cervelle), <b>gélose au sang</b> (si volume suffisant). Lecture quotidienne, <b>5 jours minimum</b>.</li>
<li>Selon le contexte : mycobactéries (MGIT, Löwenstein-Jensen), anaérobies, <i>Cryptococcus</i> (Sabouraud sans cycloheximide, 3 semaines).</li>
<li>Toute culture positive : <b>identification</b> (spectrométrie de masse) + <b>antibiogramme avec CMI</b> ; souches conservées.</li></ul>
<h4>Méthodes rapides</h4>
<ul><li><b>PCR multiplex</b> (tests syndromiques) : bactéries, virus (HSV, entérovirus…), <i>Cryptococcus</i> en moins de 2 h.</li>
<li><b>Antigènes solubles</b> par immunochromatographie : <b>BinaxNOW</b> pneumocoque (polyoside C), méningocoque, <i>Cryptococcus</i>.</li>
<li>Stocker 500 µL à −20 °C avant toute manipulation (biologie moléculaire ultérieure).</li></ul>` },

/* ===================== LIPIDES ===================== */
{ t: "lip", titre: "1. Les lipides et leur polarité", html: `
<table><tr><th>Lipide</th><th>Polarité</th></tr>
<tr><td>Acides gras libres</td><td>Amphiphiles : tête COOH polaire, chaîne apolaire. Transportés par l'<b>albumine</b>.</td></tr>
<tr><td>Triglycérides (glycérol + 3 AG)</td><td><b>Hydrophobes</b> (apolaires)</td></tr>
<tr><td>Cholestérol libre</td><td><b>Amphiphile</b> (OH polaire, noyau stérol apolaire)</td></tr>
<tr><td>Cholestérol estérifié</td><td><b>Hydrophobe</b> (l'OH est estérifié par un AG)</td></tr>
<tr><td>Phospholipides</td><td><b>Amphiphiles</b> (tête phosphate polaire, 2 AG apolaires)</td></tr></table>
<h4>Les lipoprotéines</h4>
<p>Les lipides, peu solubles dans le plasma, circulent dans des <b>lipoprotéines</b> sphériques :</p>
<ul><li><b>Cœur</b> hydrophobe : triglycérides et cholestérol estérifié ;</li>
<li><b>Surface</b> amphiphile : phospholipides, cholestérol libre et <b>apoprotéines</b> (parties polaires tournées vers l'eau).</li></ul>
<h4>Digestion et absorption</h4>
<p>Lipase pancréatique + sels biliaires : TG → monoglycérides + AG ; cholestérol estérase : cholestérol estérifié → cholestérol + AG ; phospholipase → lysophospholipides + AG. Formation de micelles → entérocyte → resynthèse des TG → <b>chylomicrons</b> sécrétés dans la <b>lymphe</b>.</p>` },

{ t: "lip", titre: "2. Les 4 classes de lipoprotéines", html: `
<table><tr><th></th><th>Chylomicrons</th><th>VLDL</th><th>LDL</th><th>HDL</th></tr>
<tr><td>Densité / taille</td><td>&lt; 0,94 ; les plus gros</td><td>Très basse</td><td>Basse</td><td>Haute ; les plus petits</td></tr>
<tr><td>Composant majoritaire</td><td><b>TG alimentaires</b> (≈ 86 %)</td><td><b>TG hépatiques</b></td><td><b>Cholestérol</b> (estérifié)</td><td><b>Protéines</b> (≈ 50 %)</td></tr>
<tr><td>Apoprotéines</td><td>B48, A1, A2, C2, C3, E</td><td><b>B100</b>, C2, C3, E</td><td><b>B100</b></td><td><b>A1</b>, A2, C2, E</td></tr>
<tr><td>Électrophorèse</td><td>Restent au dépôt</td><td>Pré-β</td><td>β</td><td>α</td></tr>
<tr><td>Rôle</td><td>TG de l'intestin → muscles et tissu adipeux</td><td>TG du foie → tissus</td><td>Cholestérol → <b>cellules</b></td><td>Cholestérol des tissus → <b>foie</b></td></tr></table>
<p>La <b>lipoprotéine lipase (LPL)</b> des capillaires hydrolyse les TG des chylomicrons et VLDL ; les VLDL deviennent IDL puis <b>LDL</b>. Les LDL se fixent sur le <b>récepteur LDL</b> (via l'ApoB100) et sont internalisées.</p>
<p><b>« Mauvais cholestérol »</b> : LDL élevé → dépôt dans la paroi artérielle (<b>athérosclérose</b>). <b>« Bon cholestérol »</b> : HDL = <b>transport inverse</b> vers le foie (enzyme <b>LCAT</b> : estérification). Ce sont des simplifications.</p>` },

{ t: "lip", titre: "3. Dosages au laboratoire", html: `
<p><b>Échantillon</b> : sérum ou plasma, patient <b>à jeun depuis 12 h</b>. Observer le sérum : <b>clair</b> = normal ; <b>trouble</b> ou <b>lactescent</b> si les TG sont augmentés (chylomicrons, VLDL).</p>
<h4>Triglycérides : méthode enzymatique en point final (Trinder)</h4>
<ol><li>TG —<b>lipase</b>→ glycérol + acides gras</li>
<li>Glycérol + ATP —<b>glycérol kinase</b>→ glycérol-3-phosphate + ADP</li>
<li>Glycérol-3-P + O₂ —<b>GPO</b>→ dihydroxyacétone-P + H₂O₂</li>
<li>H₂O₂ + 4-aminoantipyrine + 4-chlorophénol —<b>POD</b>→ <b>quinonéimine rose</b> (lue à <b>500 nm</b>)</li></ol>
<p>Étalon : <b>glycérol</b> (soluble dans l'eau, contrairement aux TG ; 1 mole de TG = 1 mole de glycérol). Interférence : le <b>glycérol libre endogène</b> est dosé aussi.</p>
<h4>Cholestérol total : CHOD-PAP</h4>
<ol><li>Cholestérol estérifié —<b>cholestérol estérase</b>→ cholestérol + AG (un détergent libère le cholestérol des lipoprotéines)</li>
<li>Cholestérol + O₂ —<b>cholestérol oxydase</b>→ cholesténone + H₂O₂</li>
<li>2 H₂O₂ + phénol + 4-aminoantipyrine —<b>POD</b>→ quinonéimine rose</li></ol>
<h4>Formule de Friedewald</h4>
<p><b>LDL-c = CT − HDL-c − TG/5</b> (en g/L) ou <b>− TG/2,2</b> (en mmol/L).</p>
<p>Applicable seulement si <b>absence de chylomicrons (à jeun)</b> et <b>TG &lt; 3,4 g/L</b>. Sinon, LDL dosé directement.</p>` },

{ t: "lip", titre: "4. Interpréter un bilan lipidique (EAL)", html: `
<p>On interprète toujours en tenant compte des <b>facteurs de risque cardiovasculaire</b> (âge, tabac, HTA, diabète, antécédents familiaux).</p>
<table><tr><th>Paramètre</th><th>Valeur souhaitable</th><th>Interprétation</th></tr>
<tr><td>Triglycérides</td><td>&lt; 2 g/L (2,3 mmol/L)</td><td>&gt; 2,3 mmol/L : hypertriglycéridémie ; &gt; 4,6 mmol/L : pathologique quel que soit le cholestérol</td></tr>
<tr><td>Cholestérol total</td><td>&lt; 2 g/L (5,1 mmol/L)</td><td>&gt; 5,1 mmol/L : hypercholestérolémie</td></tr>
<tr><td>HDL-c (« bon »)</td><td><b>&gt; 0,35 g/L</b> (0,9 mmol/L)</td><td>Bas : risque augmenté</td></tr>
<tr><td>LDL-c (« mauvais »)</td><td>&lt; 1,6 g/L (4,1 mmol/L) sans autre facteur de risque ; &lt; 1,3 g/L (3,4 mmol/L) avec facteurs de risque</td><td>Au-dessus : risque augmenté ; cibles plus basses selon le risque (recommandations ESC 2021)</td></tr>
<tr><td>CT / HDL</td><td>&lt; 4,5</td><td>&gt; 4,5 (femme) ou &gt; 5 (homme) : risque augmenté</td></tr>
<tr><td>ApoA1 (sur HDL)</td><td></td><td>Basse : risque augmenté</td></tr>
<tr><td>ApoB (sur LDL)</td><td></td><td>Haute : risque augmenté</td></tr></table>
<p><b>Conversions</b> : cholestérol g/L × 2,58 = mmol/L ; triglycérides g/L × 1,14 = mmol/L.</p>` }
];
