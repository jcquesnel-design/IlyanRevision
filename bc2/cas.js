/* BC2 — Cas cliniques (interprétation de bilans) et reconnaissance d'images.
 * Chaque question : o = options, a = index de la bonne réponse, h = 2 indices, ex = justification.
 */
window.BC2 = window.BC2 || {};

function bilan(rows) {
  return '<table class="bilan"><thead><tr><th>Paramètre</th><th>Résultat</th><th>Valeurs usuelles</th></tr></thead><tbody>' +
    rows.map(r => '<tr><td>' + r[0] + '</td><td><b>' + r[1] + '</b></td><td>' + (r[2] || "") + '</td></tr>').join("") +
    '</tbody></table>';
}

BC2.CASES = [
/* ===== Hémopathies et leucémies aiguës ===== */
{id:"k-lam",t:"la",titre:"Fatigue, fièvre et gencives qui saignent",
 contexte:"<p>M. R., 58 ans, consulte pour une grande fatigue depuis 3 semaines, une fièvre et des saignements des gencives.</p>"+bilan([
  ["Hémoglobine","82 g/L","130–170"],["VGM","92 fL","80–100"],["Réticulocytes","25 G/L","20–120"],
  ["Plaquettes","28 G/L","150–400"],["Leucocytes","34 G/L","4–10"],
  ["Formule (frottis)","Blastes 70 %, PN 8 %, lymphocytes 20 %, monocytes 2 %","—"],["Alarme automate","BLASTE, IG","—"]]),
 qs:[
  {q:"Comment caractériser l'anémie ?",o:["Normocytaire, normochrome, arégénérative","Microcytaire, régénérative","Macrocytaire, arégénérative","Normocytaire, régénérative"],a:0,h:["Regarde le VGM puis les réticulocytes.","Réticulocytes < 120 G/L = la moelle ne répond pas."],ex:"VGM 92 fL (normal) et réticulocytes 25 G/L (< 120) : anémie normocytaire arégénérative, d'origine centrale, typique d'une moelle envahie."},
  {q:"Le frottis montre des blastes et des PN sans métamyélocytes ni myélocytes. C'est :",o:["Un hiatus de maturation","Un continuum de maturation","Une myélémie","Une érythromyélémie"],a:0,h:["Il n'y a pas de stades intermédiaires.","C'est le « trou » typique des LA."],ex:"Hiatus de maturation : blastes + PN résiduels, sans intermédiaires. Il oriente vers une leucémie aiguë, et non vers une LMC."},
  {q:"Quelle est la conduite immédiate du technicien ?",o:["Prévenir le biologiste en urgence","Rendre les résultats et attendre","Refaire le prélèvement dans 8 jours","Doser la ferritine"],a:0,h:["Le patient saigne et a de la fièvre.","Blastes au frottis = urgence."],ex:"Des blastes circulants imposent l'appel immédiat du biologiste : risque infectieux (neutropénie) et hémorragique (thrombopénie, CIVD)."},
  {q:"Certains blastes contiennent des bâtonnets rouge-violet. L'hypothèse principale est :",o:["Une LAM","Une LAL B","Une LLC","Un myélome"],a:0,h:["Ce sont des corps d'Auer.","Ils n'existent que dans la lignée myéloïde."],ex:"Les corps d'Auer (granulations primaires MPO+) signent la lignée myéloïde : LAM."},
  {q:"Quels examens confirment le diagnostic et le type de LA ?",o:["Myélogramme (≥ 20 % de blastes), cytochimie MPO, immunophénotypage, caryotype","Électrophorèse des protéines et dosage du fer","Bilan lipidique et glycémie","ECBU et hémocultures seulement"],a:0,h:["Il faut regarder la moelle.","Puis préciser la lignée et les anomalies génétiques."],ex:"Myélogramme : ≥ 20 % de blastes = LA. MPO+ et CD13/CD33/CD117 = LAM. Caryotype et biologie moléculaire précisent le pronostic."}]},

{id:"k-lal",t:"la",titre:"Un enfant pâle avec des ganglions",
 contexte:"<p>Lina, 6 ans, est pâle, a des douleurs osseuses et des ganglions cervicaux. Le myélogramme montre 85 % de blastes.</p>"+bilan([
  ["Hémoglobine","78 g/L","110–140"],["Plaquettes","45 G/L","150–400"],["Leucocytes","12 G/L","5–15"],
  ["Blastes sanguins","40 %","0"],["Cytochimie MPO des blastes","Négative","—"],["Immunophénotypage","CD19+, CD79a+, CD10+, CD3−, MPO−","—"]]),
 qs:[
  {q:"Le nombre de leucocytes est normal. La LA est-elle exclue ?",o:["Non, les leucocytes sont en nombre variable dans une LA","Oui","Oui, car l'enfant a moins de 10 ans","Oui, car les plaquettes sont > 20 G/L"],a:0,h:["Le diagnostic repose sur les blastes, pas sur le nombre de GB.","Il existe des LA leucopéniques."],ex:"Dans une LA, les leucocytes peuvent être élevés, normaux ou bas. Ici, le myélogramme (85 % de blastes ≥ 20 %) affirme la LA."},
  {q:"MPO négative : vers quelle lignée s'oriente-t-on ?",o:["Lymphoïde","Myéloïde","Érythroïde","Plasmocytaire"],a:0,h:["La MPO est une enzyme des granulations myéloïdes.","Les lymphoblastes n'en ont pas."],ex:"MPO négative → LAL (à confirmer par immunophénotypage)."},
  {q:"Avec CD19+, CD79a+, CD10+, le diagnostic est :",o:["LAL B","LAL T","LAM","LLC"],a:0,h:["CD3 est négatif.","CD19 et CD79a sont des marqueurs B."],ex:"Marqueurs B (CD19, CD79a, CD10), CD3 négatif : LAL B, la LA la plus fréquente de l'enfant."},
  {q:"Dans la classification, cette maladie est une :",o:["Hémopathie maligne aiguë lymphoïde","Hémopathie chronique lymphoproliférative","Hémopathie myéloproliférative","Hémopathie myélodysplasique"],a:0,h:["Il y a un blocage de maturation (blastes).","La lignée est lymphoïde."],ex:"Blocage de maturation = aiguë ; lignée B = lymphoïde : leucémie aiguë lymphoblastique B."}]},

{id:"k-lmc",t:"hemop",titre:"Grosse rate et leucocytes très élevés",
 contexte:"<p>M. D., 45 ans, se plaint d'une pesanteur à gauche. On palpe une splénomégalie.</p>"+bilan([
  ["Hémoglobine","118 g/L","130–170"],["Plaquettes","520 G/L","150–400"],["Leucocytes","120 G/L","4–10"],
  ["Formule","PN 50 %, métamyélocytes 12 %, myélocytes 18 %, promyélocytes 4 %, blastes 2 %, basophiles 6 %, éosinophiles 4 %, lymphocytes 4 %","—"]]),
 qs:[
  {q:"Comment qualifier la présence de myélocytes et métamyélocytes ?",o:["Une myélémie importante (> 2 %)","Une érythroblastose","Un hiatus de maturation","Une formule normale"],a:0,h:["Ce sont des cellules immatures de la lignée granuleuse.","Le seuil pathologique est 2 %."],ex:"34 % de cellules granuleuses immatures : myélémie très importante, bien au-dessus de 2 %."},
  {q:"Tous les stades de maturation sont présents. On parle de :",o:["Continuum de maturation","Hiatus de maturation","Blocage de maturation","Aplasie"],a:0,h:["C'est l'inverse de la LA.","Il n'y a pas de « trou » entre blastes et PN."],ex:"Continuum (tous les stades, peu de blastes) : prolifération sans blocage, typique de la LMC."},
  {q:"Dans quelle famille classer cette hémopathie ?",o:["Syndrome myéloprolifératif","Syndrome lymphoprolifératif","Leucémie aiguë myéloïde","Syndrome myélodysplasique"],a:0,h:["Elle est chronique (pas de blocage).","La lignée touchée est myéloïde."],ex:"Prolifération chronique de la lignée myéloïde : SMP. Avec la splénomégalie, la basophilie et la myélémie : LMC."},
  {q:"Quel examen confirme le diagnostic ?",o:["Recherche du chromosome Philadelphie / BCR-ABL","Électrophorèse des protéines","Cytochimie MPO","Test de Coombs"],a:0,h:["C'est une anomalie génétique.","t(9;22)."],ex:"La LMC est définie par t(9;22) et le transcrit BCR-ABL (caryotype, FISH ou PCR)."}]},

{id:"k-llc",t:"hemop",titre:"Une hyperlymphocytose de découverte fortuite",
 contexte:"<p>Mme P., 72 ans, fait une prise de sang de routine. Elle ne se plaint de rien.</p>"+bilan([
  ["Hémoglobine","128 g/L","120–160"],["Plaquettes","190 G/L","150–400"],["Leucocytes","38 G/L","4–10"],
  ["Lymphocytes","85 % soit 32,3 G/L","1–4"],["Frottis","Petits lymphocytes matures, nombreuses ombres de Gumprecht","—"]]),
 qs:[
  {q:"Que sont les ombres de Gumprecht ?",o:["Des lymphocytes fragiles écrasés à l'étalement","Des blastes","Des plaquettes géantes","Des hématies fragmentées"],a:0,h:["C'est un artefact du frottis.","Ces cellules sont très fragiles."],ex:"Ombres de Gumprecht : noyaux de lymphocytes écrasés lors de l'étalement, très évocateurs de LLC."},
  {q:"À quelle famille appartient cette hémopathie ?",o:["Syndrome lymphoprolifératif chronique","Leucémie aiguë lymphoblastique","Syndrome myéloprolifératif","Hyperlymphocytose réactionnelle virale"],a:0,h:["Les cellules sont matures (pas de blocage).","Elles sont lymphoïdes."],ex:"Lymphocytes matures en excès, patiente âgée, évolution lente : SLP, probablement LLC."},
  {q:"Quel examen confirme le diagnostic de LLC ?",o:["L'immunophénotypage des lymphocytes sanguins","Le myélogramme","Le caryotype médullaire seul","La sérologie EBV"],a:0,h:["On cherche des marqueurs CD.","Il se fait sur le sang."],ex:"Immunophénotypage sanguin : population B monoclonale CD5+ CD19+ CD23+ (score de Matutes élevé)."},
  {q:"Pourquoi éliminer une cause réactionnelle ?",o:["Une hyperlymphocytose peut venir d'une infection virale ou de la coqueluche","Parce que la LLC n'existe pas après 70 ans","Parce que les plaquettes sont normales","Ce n'est pas utile"],a:0,h:["Pense au tableau des causes d'hyperlymphocytose.","Chez l'enfant surtout."],ex:"Hyperlymphocytoses réactionnelles : coqueluche, viroses, mononucléose. Ici, l'âge, l'absence de symptômes et les ombres orientent vers la LLC."}]},

{id:"k-myel",t:"hemop",titre:"Douleurs osseuses et VS très élevée",
 contexte:"<p>M. B., 66 ans, a mal au dos depuis 2 mois. Le frottis montre des hématies en rouleaux.</p>"+bilan([
  ["Hémoglobine","95 g/L","130–170"],["VS 1re heure","110 mm","< 20"],["Calcémie","2,85 mmol/L","2,20–2,60"],
  ["Créatinine","145 µmol/L","60–110"],["Électrophorèse","Pic étroit en zone γ (32 g/L)","—"],["Myélogramme","Plasmocytes 30 %","< 4 %"]]),
 qs:[
  {q:"Que traduit le pic étroit en zone γ ?",o:["Une immunoglobuline monoclonale","Une inflammation aiguë","Une carence en albumine","Une hémolyse"],a:0,h:["Un seul clone produit une seule Ig.","L'immunofixation en précisera le type."],ex:"Pic étroit = immunoglobuline monoclonale produite par un clone de plasmocytes."},
  {q:"Pourquoi les hématies sont-elles en rouleaux ?",o:["L'excès de protéines diminue leur répulsion","Elles sont fragmentées","Le prélèvement est sur citrate","Une carence en fer"],a:0,h:["C'est lié à la VS très élevée.","Les protéines s'interposent entre les hématies."],ex:"L'excès d'Ig neutralise les charges négatives des hématies : elles s'empilent en rouleaux et sédimentent vite (VS ↗)."},
  {q:"Avec 30 % de plasmocytes médullaires, le diagnostic est :",o:["Un myélome","Une LLC","Une LAM","Une maladie de Vaquez"],a:0,h:["Le seuil est 10 %.","Pic monoclonal + plasmocytes + atteinte osseuse."],ex:"Plasmocytes ≥ 10 % + pic monoclonal + hypercalcémie, insuffisance rénale, anémie, douleurs osseuses : myélome."},
  {q:"Dans la classification, le myélome est :",o:["Un syndrome lymphoprolifératif","Un syndrome myéloprolifératif","Une leucémie aiguë","Un syndrome myélodysplasique"],a:0,h:["Les plasmocytes viennent des lymphocytes B.","C'est une maladie chronique."],ex:"Le myélome est un SLP de la lignée B (plasmocytes), comme la LLC et la maladie de Waldenström."}]},

{id:"k-vaq",t:"hemop",titre:"Un teint rouge et des maux de tête",
 contexte:"<p>M. L., 61 ans, a le visage rouge, des maux de tête et des démangeaisons après la douche.</p>"+bilan([
  ["Hémoglobine","195 g/L","130–170"],["Hématocrite","58 %","40–50"],["Leucocytes","13 G/L","4–10"],
  ["Plaquettes","480 G/L","150–400"],["Mutation JAK2 V617F","Présente","—"],["EPO sérique","Basse","—"]]),
 qs:[
  {q:"Quel est le signe dominant ?",o:["Une polyglobulie","Une thrombopénie","Une lymphocytose","Une anémie"],a:0,h:["Regarde l'hématocrite.","58 % est bien au-dessus de 50 %."],ex:"Hb 195 g/L et Ht 58 % : polyglobulie."},
  {q:"Une EPO basse avec JAK2 muté oriente vers :",o:["Une maladie de Vaquez (polyglobulie primitive)","Une polyglobulie secondaire à une hypoxie","Une déshydratation","Une LMC"],a:0,h:["Dans une hypoxie, l'EPO serait haute.","La moelle produit sans être stimulée."],ex:"Polyglobulie primitive (moelle autonome, EPO freinée, JAK2 muté) : maladie de Vaquez."},
  {q:"La maladie de Vaquez appartient aux :",o:["SMP","SLP","LA","Aplasies"],a:0,h:["Elle est chronique.","Elle touche la lignée myéloïde (rouge)."],ex:"Les 4 SMP : LMC, Vaquez, thrombocytémie essentielle, myélofibrose primitive."}]},

{id:"k-lam3",t:"la",titre:"Des blastes et un syndrome hémorragique grave",
 contexte:"<p>Mme T., 38 ans, a des ecchymoses diffuses et saigne aux points de ponction. Le frottis montre des promyélocytes anormaux contenant des fagots de corps d'Auer.</p>"+bilan([
  ["Plaquettes","22 G/L","150–400"],["TQ","45 %","70–100"],["TCA ratio","1,5","< 1,2"],
  ["Fibrinogène","0,8 g/L","2–4"],["D-dimères","> 20 000 µg/L","< 500"],["Frottis","Schizocytes présents","—"]]),
 qs:[
  {q:"Quel syndrome biologique d'hémostase reconnais-tu ?",o:["Une CIVD","Une hémophilie A","Une maladie de Willebrand","Une carence en vitamine K"],a:0,h:["Plaquettes et fibrinogène sont consommés.","Les D-dimères sont très élevés."],ex:"Thrombopénie + fibrinogène bas + temps allongés + D-dimères très élevés + schizocytes : CIVD."},
  {q:"Quel type de LA donne typiquement ce tableau ?",o:["La LAM3 (promyélocytaire)","La LAL B","La LAL T","La LLC"],a:0,h:["Fagots de corps d'Auer.","Les granulations libèrent des substances procoagulantes."],ex:"LAM3 : promyélocytes à fagots, CIVD fréquente et grave."},
  {q:"Quelle anomalie génétique la confirme ?",o:["t(15;17)","t(9;22)","t(8;21)","Trisomie 21"],a:0,h:["Ce n'est pas le chromosome Philadelphie.","Gène de fusion PML-RARA."],ex:"t(15;17) / PML-RARA : LAM3. Elle répond à un traitement ciblé (acide tout-trans rétinoïque)."},
  {q:"Les D-dimères très élevés signifient que :",o:["La coagulation est activée et la fibrine est lysée","Le patient prend des AVK","Le fibrinogène est en excès","Les plaquettes sont activées seulement"],a:0,h:["Les D-dimères proviennent de la fibrine stabilisée.","La fibrinolyse est réactionnelle."],ex:"D-dimères = fibrine formée puis dégradée par la plasmine : coagulation activée + fibrinolyse."}]},

/* ===== Hémostase ===== */
{id:"k-hemo",t:"hemost",titre:"Un genou gonflé après une chute",
 contexte:"<p>Tom, 3 ans, a le genou gonflé et douloureux après une petite chute. Son oncle maternel « saigne beaucoup ».</p>"+bilan([
  ["Plaquettes","280 G/L","150–400"],["TQ","95 %","70–100"],["TCA ratio","2,4","< 1,2"],
  ["TCA patient + témoin (50/50)","Ratio 1,1 (corrigé)","—"],["Facteur VIII","3 %","50–150"],["Facteur IX","98 %","50–150"],["TOP","Normal","—"]]),
 qs:[
  {q:"Un TCA allongé corrigé par le plasma témoin évoque :",o:["Un déficit en facteur","Un anticoagulant circulant","Une thrombopénie","Une hyperfibrinolyse"],a:0,h:["Le témoin apporte le facteur manquant.","Un inhibiteur, lui, agirait aussi sur le témoin."],ex:"Correction = déficit en facteur. Non correction = anticoagulant circulant."},
  {q:"Quel est le diagnostic ?",o:["Hémophilie A","Hémophilie B","Maladie de Willebrand","Maladie de Rosenthal"],a:0,h:["Quel facteur est bas ?","Le VIII."],ex:"Facteur VIII bas, IX normal, TOP normal : hémophilie A."},
  {q:"Quelle est sa sévérité ?",o:["Modérée","Sévère","Mineure","Ce n'est pas une hémophilie"],a:0,h:["Seuils : 1 % et 5 %.","3 % est entre les deux."],ex:"Sévère < 1 %, modérée 1–5 %, mineure 5–40 % : 3 % = modérée."},
  {q:"Pourquoi l'oncle maternel est-il touché ?",o:["Transmission récessive liée à l'X, par la mère","Transmission autosomique dominante","Contamination","Hasard"],a:0,h:["Ce sont surtout les garçons qui sont malades.","Les femmes sont conductrices."],ex:"Récessive liée à l'X : la mère, conductrice, transmet l'X porteur ; garçons atteints."}]},

{id:"k-vwd",t:"hemost",titre:"Règles abondantes et saignements de nez",
 contexte:"<p>Léa, 24 ans, a des règles très abondantes et des épistaxis depuis l'adolescence. Sa mère a les mêmes symptômes.</p>"+bilan([
  ["Plaquettes","250 G/L","150–400"],["TQ","92 %","70–100"],["TCA ratio","1,3","< 1,2"],
  ["TOP (temps d'occlusion)","Allongé","—"],["Facteur VIII","35 %","50–150"],["VWF:Ag","28 %","50–150"],["VWF:RCo (activité)","25 %","50–150"]]),
 qs:[
  {q:"Le TOP allongé avec plaquettes normales oriente vers :",o:["Un défaut de l'hémostase primaire (fonction plaquettaire ou VWF)","Un déficit en facteur VII","Une hyperfibrinolyse","Un excès de fibrinogène"],a:0,h:["Le TOP explore l'adhésion et l'agrégation.","Les plaquettes sont pourtant en nombre normal."],ex:"TOP allongé + plaquettes normales : thrombopathie ou maladie de Willebrand."},
  {q:"Le diagnostic le plus probable est :",o:["Maladie de Willebrand","Hémophilie A","Thrombasthénie de Glanzmann","CIVD"],a:0,h:["VWF:Ag et VWF:RCo sont bas.","La transmission touche la fille et la mère."],ex:"VWF antigène et activité bas, TOP allongé, transmission autosomique : maladie de Willebrand (type 1, déficit quantitatif)."},
  {q:"Pourquoi le facteur VIII est-il bas ?",o:["Le VWF transporte et protège le FVIII","Elle est aussi hémophile","Le FVIII est consommé par une CIVD","Un anticoagulant le détruit"],a:0,h:["Le VWF a deux rôles.","Sans transporteur, le FVIII est vite éliminé."],ex:"Le VWF protège le FVIII de la dégradation : quand le VWF baisse, le FVIII baisse, d'où le TCA un peu allongé."}]},

{id:"k-acc",t:"hemost",titre:"Un TCA allongé chez une femme qui fait des phlébites",
 contexte:"<p>Mme K., 34 ans, a fait deux phlébites et deux fausses couches. Elle ne saigne pas.</p>"+bilan([
  ["Plaquettes","170 G/L","150–400"],["TQ","90 %","70–100"],["TCA ratio","1,8","< 1,2"],
  ["TCA patient + témoin (50/50)","Ratio 1,7 (non corrigé)","—"],["dRVVT","Positif","—"]]),
 qs:[
  {q:"Que signifie l'absence de correction par le plasma témoin ?",o:["Présence d'un anticoagulant circulant","Déficit en facteur VIII","Déficit en facteur IX","Erreur de tube"],a:0,h:["Un déficit serait corrigé.","Quelque chose inhibe aussi le plasma normal."],ex:"Non correction = inhibiteur dans le plasma du patient (anticoagulant circulant)."},
  {q:"Avec des thromboses et des fausses couches, on évoque :",o:["Un anticoagulant lupique (syndrome des antiphospholipides)","Une hémophilie acquise","Une maladie de Willebrand","Une carence en vitamine K"],a:0,h:["Elle ne saigne pas, elle thrombose.","Ce sont des anticorps antiphospholipides."],ex:"Anticoagulant lupique : TCA allongé in vitro, mais risque thrombotique in vivo (SAPL)."},
  {q:"Ce patient est-il à risque hémorragique ?",o:["Non, le risque est thrombotique","Oui, très élevé","Oui, car le TCA est allongé","Oui, comme dans une hémophilie"],a:0,h:["Paradoxe classique.","L'allongement est un artefact de laboratoire."],ex:"L'anticoagulant lupique gêne les phospholipides du réactif : le TCA s'allonge, mais in vivo il favorise les thromboses."}]},

{id:"k-foie",t:"hemost",titre:"Deux patients avec un TP bas",
 contexte:"<p>Patient A : 55 ans, cirrhose alcoolique. Patient B : 70 ans, sous antibiotiques et nutrition pauvre depuis 3 semaines.</p>"+bilan([
  ["TP patient A","38 %","70–100"],["Facteur V patient A","30 %","70–120"],["TP patient B","40 %","70–100"],["Facteur V patient B","95 %","70–120"]]),
 qs:[
  {q:"Quel dosage distingue les deux causes ?",o:["Le facteur V","Le facteur VIII","Les D-dimères","Le TOP"],a:0,h:["Il est fabriqué par le foie sans vitamine K.","Il est normal dans la carence en vitamine K."],ex:"Facteur V : bas dans l'insuffisance hépatique, normal dans la carence en vitamine K."},
  {q:"Le patient B a :",o:["Une carence en vitamine K","Une insuffisance hépatique","Une hémophilie","Une CIVD"],a:0,h:["Son facteur V est normal.","Antibiotiques + dénutrition = moins de vitamine K."],ex:"TP bas + facteur V normal : déficit des facteurs vitamine K-dépendants (II, VII, IX, X), corrigé par la vitamine K."},
  {q:"Le patient A a :",o:["Une insuffisance hépatique","Une carence en vitamine K","Une hémophilie B","Un anticoagulant lupique"],a:0,h:["Le foie fabrique presque tous les facteurs.","Le facteur V est bas lui aussi."],ex:"Tous les facteurs hépatiques baissent, y compris le V : insuffisance hépatique (le FVIII reste normal)."}]},

/* ===== Fibrinolyse et traitements ===== */
{id:"k-avk",t:"fibri",titre:"Un patient sous AVK qui saigne",
 contexte:"<p>M. G., 78 ans, est sous AVK pour une fibrillation auriculaire (cible INR 2–3). Il a des hématomes et saigne des gencives depuis qu'il prend un nouvel antibiotique.</p>"+bilan([
  ["INR","5,8","cible 2–3"],["Plaquettes","210 G/L","150–400"],["Hémoglobine","118 g/L","130–170"]]),
 qs:[
  {q:"Comment interpréter l'INR ?",o:["Surdosage en AVK","INR dans la cible","Sous-dosage en AVK","L'INR ne sert pas pour les AVK"],a:0,h:["Compare à la cible 2–3.","5,8 est presque le double."],ex:"INR 5,8 > 3 : surdosage, risque hémorragique (ici des saignements sont présents)."},
  {q:"Pourquoi l'antibiotique a-t-il pu déséquilibrer le traitement ?",o:["Il diminue la flore intestinale productrice de vitamine K","Il active les plaquettes","Il augmente la synthèse du facteur VII","Il n'a aucun lien"],a:0,h:["Une partie de la vitamine K vient des bactéries intestinales.","Moins de vitamine K = effet AVK renforcé."],ex:"Moins de vitamine K disponible : l'effet des AVK augmente, l'INR monte."},
  {q:"Quel est l'antidote des AVK ?",o:["La vitamine K","La protamine","L'aspirine","Le t-PA"],a:0,h:["Les AVK sont des anti-vitamine K.","La protamine, c'est pour l'héparine."],ex:"Antidote des AVK : vitamine K (± concentré de facteurs en cas d'hémorragie grave). Protamine = antidote de l'héparine."},
  {q:"Quels facteurs sont diminués sous AVK ?",o:["II, VII, IX, X","V, VIII","XI, XII","Fibrinogène et XIII"],a:0,h:["Ce sont les facteurs vitamine K-dépendants.","Il y en a 4."],ex:"AVK : facteurs II, VII, IX, X non fonctionnels (et protéines C, S)."}]},

{id:"k-kaulla",t:"fibri",titre:"Saignements après une chirurgie",
 contexte:"<p>M. N., 60 ans, saigne de façon diffuse après une chirurgie de la prostate (organe riche en activateurs du plasminogène).</p>"+bilan([
  ["Plaquettes","190 G/L","150–400"],["TQ","78 %","70–100"],["Fibrinogène","1,1 g/L","2–4"],
  ["Temps de lyse des euglobulines (Kaulla)","1 h 15","> 3 h"],["PDF","Très élevés","—"]]),
 qs:[
  {q:"Comment interpréter le test de Kaulla ?",o:["Fibrinolyse exagérée","Fibrinolyse normale","Hypofibrinolyse","Test non interprétable"],a:0,h:["Le seuil est 3 h.","1 h 15 est bien plus rapide."],ex:"Temps de lyse < 3 h : fibrinolyse anormale, exagérée."},
  {q:"Pourquoi le fibrinogène est-il bas ?",o:["La plasmine dégrade aussi le fibrinogène","Il est consommé par les plaquettes","Le foie ne le produit plus","Erreur de tube"],a:0,h:["La plasmine n'est pas spécifique de la fibrine.","Les PDF sont très élevés."],ex:"En hyperfibrinolyse, la plasmine dégrade fibrine ET fibrinogène : fibrinogène bas, PDF élevés."},
  {q:"Dans le Kaulla, que contient le précipité des euglobulines ?",o:["Plasminogène, activateurs et fibrinogène","Les inhibiteurs de la fibrinolyse","Les plaquettes","Uniquement l'albumine"],a:0,h:["On élimine le surnageant.","On garde ce qui permet la lyse."],ex:"Précipité à pH 5,9 : plasminogène, activateurs, fibrinogène. Les inhibiteurs restent dans le surnageant éliminé."}]},

/* ===== LCS ===== */
{id:"k-meningo",t:"lcs",titre:"Fièvre, raideur de nuque et purpura",
 contexte:"<p>Hugo, 17 ans, a 40 °C, une raideur de nuque et des taches violacées qui ne s'effacent pas à la pression. PL en urgence.</p>"+bilan([
  ["Aspect","Trouble","Eau de roche"],["Leucocytes","2 400 /mm³","< 5"],["Formule","PN 92 %","—"],
  ["Protéinorachie","2,8 g/L","0,15–0,45"],["Glycorachie","0,8 mmol/L","—"],["Glycémie","6,0 mmol/L","—"],["Gram","Diplocoques à Gram négatif","—"]]),
 qs:[
  {q:"Calcule le rapport glycorachie/glycémie et interprète-le.",o:["0,13 : effondré, en faveur d'une méningite bactérienne","0,13 : normal","0,75 : normal","1,3 : élevé"],a:0,h:["0,8 / 6,0.","La normale est 0,50 à 0,66."],ex:"0,8 / 6,0 = 0,13, très inférieur à 0,50 : les bactéries consomment le glucose. Méningite purulente."},
  {q:"Quel germe évoquer ?",o:["Neisseria meningitidis","Streptococcus pneumoniae","Listeria monocytogenes","Streptococcus agalactiae"],a:0,h:["Diplocoques Gram négatif.","Le purpura est un signe d'alerte."],ex:"Diplocoques Gram − + purpura chez un adolescent : méningocoque (purpura fulminans)."},
  {q:"Sur quel milieu et dans quelle atmosphère cultiver ?",o:["Gélose chocolat supplémentée, 5 % de CO₂","Sabouraud, aérobiose","Milieu sélectif Drigalski","Löwenstein-Jensen"],a:0,h:["Le méningocoque est exigeant.","Pas de milieu sélectif dans le LCS."],ex:"Gélose chocolat supplémentée sous CO₂ (+ gélose au sang, bouillon), milieux préchauffés."},
  {q:"Le LCS est arrivé au laboratoire après 1 h au réfrigérateur. Risque ?",o:["Culture faussement négative : le méningocoque meurt au froid","Aucun","Augmentation des leucocytes","Contamination par des levures"],a:0,h:["Le transport doit se faire à température ambiante.","Le germe est fragile."],ex:"Le méningocoque est très sensible au froid : transport immédiat, à température ambiante."}]},

{id:"k-virale",t:"lcs",titre:"Deux LCS clairs à lymphocytes",
 contexte:"<p>Patient A : 22 ans, céphalées, fièvre depuis 2 jours, en été. Patient B : 40 ans, immigré récent, fièvre et amaigrissement depuis 3 semaines.</p>"+bilan([
  ["Leucocytes A","180 /mm³ (lymphocytes 90 %)","< 5"],["Protéines A","0,6 g/L","0,15–0,45"],["Glycorachie/glycémie A","0,62","0,50–0,66"],
  ["Leucocytes B","250 /mm³ (lymphocytes 85 %)","< 5"],["Protéines B","2,1 g/L","0,15–0,45"],["Glycorachie/glycémie B","0,28","0,50–0,66"]]),
 qs:[
  {q:"Orientation pour le patient A ?",o:["Méningite virale","Méningite tuberculeuse","Méningite à pneumocoque","LCS normal"],a:0,h:["La glycorachie est normale.","Saison, âge et évolution courte."],ex:"LCS lymphocytaire, protéines modérées, glycorachie normale : méningite virale (entérovirus surtout)."},
  {q:"Orientation pour le patient B ?",o:["Méningite tuberculeuse","Méningite virale","Méningite à méningocoque","Hémorragie méningée"],a:0,h:["Glycorachie basse + lymphocytes.","Évolution lente, amaigrissement."],ex:"Lymphocytaire + glycorachie basse + protéines très élevées + évolution subaiguë : tuberculose (ou cryptocoque)."},
  {q:"Pour le patient B, quel examen direct est demandé ?",o:["Ziehl-Neelsen (recherche de BAAR)","Encre de Chine seule","Bichro-latex","Coloration MGG seule"],a:0,h:["Les mycobactéries sont acido-alcoolo-résistantes.","Les BAAR apparaissent rouges."],ex:"Recherche de BAAR au Ziehl-Neelsen (ou auramine), culture longue sur Löwenstein-Jensen ou milieu liquide, PCR."},
  {q:"Pour le patient A, quel examen confirme le virus ?",o:["PCR sur le LCS (entérovirus, HSV)","Culture sur gélose chocolat","Ziehl-Neelsen","Antifongigramme"],a:0,h:["Les virus ne poussent pas sur gélose.","On recherche leur génome."],ex:"Le diagnostic viral passe par la biologie moléculaire (PCR) sur le LCS conservé."}]},

{id:"k-nn",t:"lcs",titre:"Un nouveau-né fébrile",
 contexte:"<p>Bébé né il y a 5 jours, fièvre et refus de boire. Mère porteuse de streptocoque B non traitée.</p>"+bilan([
  ["Aspect","Trouble","—"],["Leucocytes","1 100 /mm³ (PN 85 %)","10–30 chez le nouveau-né"],["Glycorachie/glycémie","0,20","0,50–0,66"],["Gram","Cocci à Gram positif en chaînettes","—"]]),
 qs:[
  {q:"Quel germe est le plus probable ?",o:["Streptococcus agalactiae","Escherichia coli K1","Neisseria meningitidis","Haemophilus influenzae"],a:0,h:["Cocci Gram + en chaînettes.","La mère était porteuse."],ex:"Strepto B (S. agalactiae) : cocci Gram + en chaînettes, transmis par la flore vaginale maternelle."},
  {q:"Quels sont les 3 germes du nouveau-né ?",o:["Strepto B, E. coli K1, Listeria","Pneumocoque, méningocoque, Haemophilus","Staphylocoque, Pseudomonas, Klebsiella","Cryptococcus, Candida, Aspergillus"],a:0,h:["Un cocci +, un bacille −, un bacille +.","Ils viennent de la mère."],ex:"Nouveau-né : S. agalactiae, E. coli K1, Listeria monocytogenes."},
  {q:"Quel test rapide peut confirmer ce germe sur le LCS ?",o:["Recherche d'antigènes solubles (agglutination ou immunochromatographie)","Encre de Chine","Ziehl-Neelsen","Test de Kaulla"],a:0,h:["On cherche un constituant du germe dans le liquide.","Utile si l'examen direct est douteux."],ex:"Les antigènes solubles (strepto B, pneumocoque, méningocoque…) donnent un résultat rapide, avant la culture."}]},

/* ===== Mycologie ===== */
{id:"k-crypto",t:"myco",titre:"Méningite chez un patient immunodéprimé",
 contexte:"<p>M. S., 35 ans, infecté par le VIH (CD4 < 100/mm³), a des céphalées depuis 3 semaines. Il élève des pigeons.</p>"+bilan([
  ["Aspect","Clair","—"],["Leucocytes","40 /mm³ (lymphocytes 80 %)","< 5"],["Glycorachie/glycémie","0,35","0,50–0,66"],["Encre de Chine","Levures entourées d'un halo clair","—"]]),
 qs:[
  {q:"Quel champignon est en cause ?",o:["Cryptococcus neoformans","Candida albicans","Aspergillus fumigatus","Malassezia furfur"],a:0,h:["Le halo est une capsule.","Pigeons + SNC."],ex:"Levure capsulée vue à l'encre de Chine, terrain immunodéprimé, pigeons : Cryptococcus neoformans."},
  {q:"Sur quel milieu le cultiver ?",o:["Sabouraud sans cycloheximide (actidione)","Sabouraud + actidione","Gélose chocolat 24 h","Milieu de Löwenstein"],a:0,h:["L'actidione inhibe certaines levures.","Le cryptocoque y est sensible."],ex:"Sabouraud + antibiotique SANS actidione, incubation prolongée (au moins 3 semaines)."},
  {q:"Quel test rapide complète l'encre de Chine ?",o:["Recherche d'antigène cryptococcique","Bichro-latex Albicans","Tube germinatif","Test de Kaulla"],a:0,h:["Antigène capsulaire soluble.","Agglutination ou immunochromatographie."],ex:"L'antigène cryptococcique (capsulaire) est recherché dans le LCS et le sérum : plus sensible que l'encre de Chine."}]},

{id:"k-cand",t:"myco",titre:"Un muguet après des antibiotiques",
 contexte:"<p>Mme V., 80 ans, diabétique, sous antibiotiques depuis 10 jours, a un enduit blanchâtre sur la langue et les joues.</p>"+bilan([
  ["Examen direct","Levures bourgeonnantes + pseudomycélium","—"],["Culture Sabouraud 48 h","Colonies blanches crémeuses","—"],
  ["CandiSelect 4","Colonies de la couleur de l'hexosaminidase","—"]]),
 qs:[
  {q:"Quels sont les facteurs favorisants de cette patiente ?",o:["Antibiothérapie, diabète, âge","Alimentation pauvre en sucre","Peau sèche","pH buccal alcalin"],a:0,h:["Il y en a trois dans l'énoncé.","Les antibiotiques détruisent la flore protectrice."],ex:"Antibiothérapie (déséquilibre de la flore), diabète et âge favorisent la candidose."},
  {q:"Quel est le genre le plus probable ?",o:["Candida","Cryptococcus","Aspergillus","Malassezia"],a:0,h:["Levures + pseudomycélium.","Muguet."],ex:"Levures bourgeonnantes + pseudomycélium dans un muguet : Candida."},
  {q:"Le CandiSelect 4 montre la couleur de l'hexosaminidase. Conclusion ?",o:["Identification directe de C. albicans","Identification présomptive de C. glabrata","Cryptococcus","Résultat ininterprétable"],a:0,h:["La phosphatase sert aux autres espèces.","L'hexosaminidase est spécifique."],ex:"Activité hexosaminidase + couleur caractéristique : identification directe de C. albicans."},
  {q:"Pour choisir un antifongique, on réalise :",o:["Un antifongigramme (ATB Fungus ou E-test)","Un antibiogramme sur Mueller-Hinton","Un test de Kaulla","Une électrophorèse"],a:0,h:["On cherche une CMI.","Par dilution ou par diffusion."],ex:"Antifongigramme : ATB Fungus (dilution) ou E-test (diffusion) → CMI."}]},

/* ===== Lipides ===== */
{id:"k-eal",t:"lip",titre:"Un bilan lipidique à interpréter",
 contexte:"<p>M. F., 52 ans, fumeur, à jeun depuis 12 h. Sérum limpide.</p>"+bilan([
  ["Cholestérol total","2,80 g/L","< 2,00"],["HDL-cholestérol","0,40 g/L","> 0,35"],["Triglycérides","2,00 g/L","< 1,50"]]),
 qs:[
  {q:"La formule de Friedewald est-elle applicable ?",o:["Oui : à jeun et TG < 3,4 g/L","Non : TG > 1,50 g/L","Non : le patient fume","Non : HDL trop bas"],a:0,h:["Deux conditions.","À jeun + TG sous 3,4 g/L."],ex:"Patient à jeun, sérum limpide, TG 2,00 < 3,4 g/L : Friedewald applicable."},
  {q:"Calcule le LDL-cholestérol.",o:["2,00 g/L","2,40 g/L","1,60 g/L","2,20 g/L"],a:0,h:["LDL = CT − HDL − TG/5.","TG/5 = 0,40."],ex:"2,80 − 0,40 − 2,00/5 = 2,80 − 0,40 − 0,40 = 2,00 g/L."},
  {q:"Comment interpréter ce bilan ?",o:["Hypercholestérolémie avec LDL élevé et hypertriglycéridémie modérée","Bilan normal","Hypercholestérolémie isolée avec TG normaux","HDL trop bas"],a:0,h:["Compare chaque valeur aux valeurs de référence.","Le HDL est correct."],ex:"CT et LDL élevés, TG 2,00 > 1,50 : dyslipidémie mixte ; HDL 0,40 > 0,35, correct. Avec le tabac, le risque cardiovasculaire est augmenté."},
  {q:"Convertis le CT en mmol/L.",o:["7,2 mmol/L","3,2 mmol/L","1,1 mmol/L","10,8 mmol/L"],a:0,h:["Facteur 2,58.","2,80 × 2,58."],ex:"2,80 × 2,58 = 7,22 ≈ 7,2 mmol/L."}]},

{id:"k-lacte",t:"lip",titre:"Un sérum lactescent",
 contexte:"<p>Mme J., 47 ans, prélevée en fin de matinée. Après centrifugation, le sérum est blanc laiteux.</p>"+bilan([
  ["Cholestérol total","2,60 g/L","< 2,00"],["HDL-cholestérol","0,38 g/L","> 0,35"],["Triglycérides","5,20 g/L","< 1,50"]]),
 qs:[
  {q:"Quelle est la cause probable de l'aspect lactescent ?",o:["Excès de triglycérides (chylomicrons)","Excès de LDL","Hémolyse","Bilirubine élevée"],a:0,h:["Le prélèvement a été fait en fin de matinée.","Les chylomicrons diffusent la lumière."],ex:"Sérum lactescent : TG très élevés, chylomicrons (patiente peut-être non à jeun)."},
  {q:"Peut-on calculer le LDL par Friedewald ?",o:["Non, car TG > 3,4 g/L","Oui, LDL = 1,18 g/L","Oui, après dilution","Oui, toujours"],a:0,h:["Vérifie la valeur des TG.","5,20 > 3,4."],ex:"TG > 3,4 g/L : Friedewald non applicable ; on dose le LDL directement ou on refait le bilan à jeun."},
  {q:"Quelle conduite proposer ?",o:["Contrôler à jeun depuis 12 h et doser le LDL directement si besoin","Rendre le LDL calculé","Centrifuger plus longtemps","Rien, c'est normal"],a:0,h:["Le jeûne élimine les chylomicrons.","Il existe un dosage direct du LDL."],ex:"Nouveau prélèvement après 12 h de jeûne ; si TG restent > 3,4 g/L, dosage direct du LDL-cholestérol."}]}
];

/* Images : fichiers dans img/, crédits dans img/credits.json */
BC2.IMAGES = [
{id:"i-auer",t:"la",img:"lam-auer",q:"Frottis sanguin, MGG. Quelle structure vois-tu dans le cytoplasme de ce blaste et que suggère-t-elle ?",o:["Un corps d'Auer : LAM","Un corps de Jolly : asplénie","Une granulation toxique : infection","Une inclusion virale : mononucléose"],a:0,h:["C'est un bâtonnet rouge-violet.","Il est fait de granulations primaires MPO+."],ex:"Corps d'Auer = granulations primaires agrégées, MPO+ : signe de la lignée myéloïde, donc LAM."},
{id:"i-auer2",t:"la",img:"lam-auer2",q:"Ces blastes contiennent des bâtonnets. Quelle cytochimie sera positive ?",o:["Myélopéroxydase (MPO)","Aucune","Perls","PAS uniquement"],a:0,h:["Les bâtonnets sont des corps d'Auer.","C'est l'enzyme des granulations myéloïdes."],ex:"Corps d'Auer → lignée myéloïde → MPO positive."},
{id:"i-fagot",t:"la",img:"lam3-fagot",q:"Cette cellule contient de nombreux corps d'Auer en fagots. Quelle LA et quelle complication redouter ?",o:["LAM3, avec CIVD","LAL B, avec syndrome tumoral","LLC, avec infections","LMC, avec splénomégalie"],a:0,h:["Fagots = promyélocyte anormal.","t(15;17)."],ex:"Cellule « en fagots » : LAM3 promyélocytaire, souvent compliquée de CIVD."},
{id:"i-lal",t:"la",img:"lal",q:"Frottis d'une LA : blastes sans granulations ni corps d'Auer. Quelle hypothèse vérifier en premier ?",o:["LAL : vérifier par MPO négative et immunophénotypage","LAM3 : chercher des fagots","LLC : chercher des ombres","Myélome : faire une électrophorèse"],a:0,h:["Pas de granulations, pas d'Auer.","La cytochimie MPO sépare LAM et LAL."],ex:"L'absence de granulations et d'Auer oriente vers une LAL, à confirmer : MPO négative, marqueurs CD19/CD79a (B) ou CD3/CD7 (T)."},
{id:"i-lal2",t:"la",img:"lal2",q:"Myélogramme envahi de blastes (plus de 20 %). Que conclure ?",o:["Leucémie aiguë","Moelle normale","Myélome","Aplasie médullaire"],a:0,h:["Le seuil est 20 %.","Les cellules sont presque toutes identiques et immatures."],ex:"≥ 20 % de blastes médullaires = leucémie aiguë ; la lignée est ensuite précisée (MPO, CD)."},
{id:"i-llc",t:"hemop",img:"llc",q:"Frottis : nombreux petits lymphocytes et noyaux écrasés. Diagnostic évoqué ?",o:["LLC (ombres de Gumprecht)","LAM","Maladie de Vaquez","Thrombocytémie essentielle"],a:0,h:["Les noyaux écrasés sont des ombres de Gumprecht.","Lymphocytes matures en excès."],ex:"Hyperlymphocytose de petits lymphocytes matures + ombres de Gumprecht : LLC, SLP à confirmer par immunophénotypage."},
{id:"i-lmc",t:"hemop",img:"lmc",q:"Frottis : granuleux à tous les stades de maturation, basophiles. Diagnostic ?",o:["LMC","LAM","LLC","Aplasie"],a:0,h:["Il n'y a pas de hiatus.","C'est un SMP."],ex:"Continuum de maturation + myélémie + basophilie : LMC (SMP, BCR-ABL)."},
{id:"i-myel",t:"hemop",img:"myelome",q:"Moelle : cellules à noyau excentré, cytoplasme très basophile avec zone claire. Quelles cellules et quelle maladie ?",o:["Plasmocytes : myélome","Myéloblastes : LAM","Lymphoblastes : LAL","Érythroblastes : anémie hémolytique"],a:0,h:["Noyau excentré, chromatine en rayon de roue.","Elles produisent les immunoglobulines."],ex:"Plasmocytes nombreux (≥ 10 %) dans la moelle : myélome, avec pic monoclonal à l'électrophorèse."},
{id:"i-schizo",t:"hemost",img:"schizocytes",q:"Ces hématies fragmentées sont des schizocytes. Dans quel contexte d'hémostase les retrouve-t-on ?",o:["CIVD (microangiopathie)","Hémophilie A","Maladie de Willebrand","Carence en vitamine K"],a:0,h:["Les hématies sont coupées par des filaments de fibrine.","Microthrombi dans les petits vaisseaux."],ex:"Schizocytes : hématies fragmentées dans les microthrombi (CIVD, microangiopathies thrombotiques)."},
{id:"i-candf",t:"myco",img:"candida-frais",q:"État frais d'un prélèvement vaginal : levures et filaments. Quel genre ?",o:["Candida","Cryptococcus","Malassezia","Aspergillus"],a:0,h:["Levures + pseudofilaments.","Champignon le plus fréquent en mycologie médicale."],ex:"Levures bourgeonnantes + pseudomycélium : Candida (vulvovaginite candidosique)."},
{id:"i-candp",t:"myco",img:"candida-pseudo",q:"On voit des blastospores et des files de cellules allongées. Comment s'appelle cette structure ?",o:["Pseudomycélium","Vrai mycélium cloisonné","Capsule","Tête aspergillaire"],a:0,h:["Les cellules restent attachées après bourgeonnement.","Les « filaments » sont étranglés aux cloisons."],ex:"Pseudomycélium : files de levures allongées issues du bourgeonnement (Candida sauf C. glabrata)."},
{id:"i-tube",t:"myco",img:"tube-germinatif",q:"Après 2–3 h dans du sérum à 37 °C, la levure émet un filament. Quelle espèce ce test identifie-t-il ?",o:["Candida albicans","Candida glabrata","Cryptococcus neoformans","Malassezia furfur"],a:0,h:["C'est le test de filamentation (tube germinatif).","L'espèce la plus fréquente."],ex:"Test de blastèse (tube germinatif) positif : C. albicans (ou C. dubliniensis)."},
{id:"i-chrom",t:"myco",img:"chromagar",q:"Ce milieu chromogène donne une couleur différente à chaque espèce. Son intérêt principal ?",o:["Identifier les espèces et repérer les cultures mixtes","Mesurer la CMI","Voir la capsule","Remplacer l'examen direct"],a:0,h:["Plusieurs espèces sur la même boîte.","Comme CandiSelect 4."],ex:"Milieux chromogènes : substrats d'enzymes propres à chaque espèce → identification directe ou présomptive, repérage des mélanges."},
{id:"i-crypto",t:"myco",img:"crypto-encre",q:"LCS à l'encre de Chine : levures avec un large halo clair. Diagnostic ?",o:["Cryptococcose (C. neoformans)","Candidose","Aspergillose","Méningite à méningocoque"],a:0,h:["Le halo est une capsule.","Patient immunodéprimé."],ex:"Encre de Chine : capsule en halo clair → Cryptococcus neoformans, méningite de l'immunodéprimé."},
{id:"i-asp",t:"myco",img:"aspergillus",q:"Structure en tête avec une vésicule et des conidies. À quel groupe appartient ce champignon ?",o:["Champignon filamenteux (moisissure) : Aspergillus","Levure : Candida","Bactérie : Actinomyces","Levure capsulée : Cryptococcus"],a:0,h:["Il y a un mycélium et un conidiophore.","C'est une moisissure de l'environnement."],ex:"Tête aspergillaire (conidiophore + vésicule + conidies) : Aspergillus, champignon filamenteux."},
{id:"i-mala",t:"myco",img:"malassezia",q:"Squame cutanée : amas de petites levures rondes et filaments courts. Quel champignon ?",o:["Malassezia furfur","Candida albicans","Cryptococcus","Aspergillus"],a:0,h:["Aspect « spaghetti et boulettes ».","Pityriasis versicolor."],ex:"Malassezia furfur : levures à bourgeonnement unipolaire, lipophiles, pityriasis versicolor."},
{id:"i-meningo",t:"lcs",img:"meningo",q:"LCS, Gram : diplocoques roses en grain de café, dans et hors des PN. Quel germe ?",o:["Neisseria meningitidis","Streptococcus pneumoniae","Listeria","Streptococcus agalactiae"],a:0,h:["Rose = Gram négatif.","Diplocoques en grain de café."],ex:"Diplocoques Gram − en grain de café : méningocoque."},
{id:"i-pneumo",t:"lcs",img:"pneumo",q:"Gram : diplocoques violets lancéolés. Quel germe et quel test rapide sur le LCS ?",o:["Pneumocoque ; antigène BinaxNOW","Méningocoque ; encre de Chine","Listeria ; Ziehl","Strepto B ; tube germinatif"],a:0,h:["Violet = Gram positif.","Diplocoques en flamme de bougie."],ex:"Diplocoques Gram + lancéolés : S. pneumoniae ; antigène polyoside C (BinaxNOW)."},
{id:"i-haemo",t:"lcs",img:"haemophilus",q:"Gram : petits bacilles roses polymorphes. Quel germe, chez un enfant non vacciné ?",o:["Haemophilus influenzae b","Listeria monocytogenes","Streptococcus pneumoniae","Neisseria meningitidis"],a:0,h:["Gram négatif, petits bacilles.","Il a besoin des facteurs X et V (gélose chocolat)."],ex:"Coccobacilles Gram − polymorphes : H. influenzae, devenu rare grâce à la vaccination."},
{id:"i-ecoli",t:"lcs",img:"ecoli",q:"Gram : bacilles roses chez un nouveau-né. Quel germe ?",o:["Escherichia coli K1","Listeria monocytogenes","Streptococcus agalactiae","Pneumocoque"],a:0,h:["Bacilles Gram négatif.","Un des 3 germes du nouveau-né."],ex:"Bacilles Gram − chez le nouveau-né : E. coli K1."},
{id:"i-strepb",t:"lcs",img:"strepb",q:"Gram : cocci violets en chaînettes chez un nouveau-né. Quel germe ?",o:["Streptococcus agalactiae","Neisseria meningitidis","E. coli K1","Haemophilus"],a:0,h:["Cocci Gram + en chaînettes.","Streptocoque du groupe B."],ex:"Cocci Gram + en chaînettes, nouveau-né : S. agalactiae (strepto B)."},
{id:"i-listeria",t:"lcs",img:"listeria",q:"Gram : petits bacilles violets. LCS panaché chez une femme enceinte. Quel germe ?",o:["Listeria monocytogenes","E. coli","Haemophilus","Méningocoque"],a:0,h:["Bacille Gram positif.","Formule panachée."],ex:"Petits bacilles Gram + + LCS panaché, femme enceinte ou immunodéprimé : Listeria."},
{id:"i-bk",t:"lcs",img:"bk-zn",q:"Coloration de Ziehl-Neelsen : bacilles rouges sur fond bleu. Que sont-ils ?",o:["Des BAAR : Mycobacterium tuberculosis","Des bacilles Gram négatif","Des levures","Des Listeria"],a:0,h:["Acido-alcoolo-résistants.","Méningite à glycorachie basse et lymphocytes."],ex:"BAAR au Ziehl : mycobactéries (M. tuberculosis), méningite tuberculeuse."},
{id:"i-lacte",t:"lip",img:"serum-lactescent",q:"Sérum d'aspect laiteux après centrifugation. Quelle conséquence pour le bilan lipidique ?",o:["TG très élevés : Friedewald non applicable","LDL forcément normal","Le cholestérol ne peut pas être dosé","Aucune"],a:0,h:["Le lait diffuse la lumière comme les chylomicrons.","Seuil de 3,4 g/L."],ex:"Sérum lactescent = TG très élevés (chylomicrons) : refaire à jeun, Friedewald non applicable si TG > 3,4 g/L."}
];
