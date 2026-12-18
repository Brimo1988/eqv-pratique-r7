/* Techniques — Station 2 (8 interventions). Source : CPE_chevaux_Procedures_FR.pdf (+ grille officielle). */
window.TECH = window.TECH || [];
window.TECH.push(

/* ===================================================================== 1 */
{id:"auscult", st:2, n:1, t:"Auscultation cardiorespiratoire et sac de réinhalation", s:"Item i · 15 pts", col:"linear-gradient(135deg,#1565c0,#42a5f5)", gal:"proc_1",
src:"CPE_chevaux_Procedures_FR.pdf, p. 4-6 · Évaluation clinique, p. 44-47",
fiche:[
 {h:"Ce que la grille demande", l:["Ausculter les **deux côtés du thorax AVANT** le sac (3 pts), le **cœur AVANT** le sac (3 pts) et la **trachée** (1 pt).","**Placer le sac** correctement (2 pts).","Ausculter les **deux côtés APRÈS** le sac (4 pts).","**Montrer un champ pulmonaire** sur demande (2 pts)."]},
 {h:"Champ pulmonaire (à montrer avec la main)", l:["Bord **dorsal** : les muscles épaxiaux.","Bord **crânial** : l'épaule (masse du triceps).","Bord **caudoventral** : ligne courbe du **17e espace intercostal** (niveau du tuber coxae) → **11e EIC** (niveau de la pointe de l'épaule) → olécrâne."]},
 {h:"Auscultation pulmonaire de base", l:["FR au repos : **8 à 16/min** (souvent 10 à 14). Compter 30 s × 2, observer l'effort des muscles abdominaux.","Comparer les régions **ventrale, moyenne et dorsale**, puis **gauche et droite** ; écouter 2 à 3 cycles par site.","Commencer en région ventrale juste caudale au cœur (grosses voies aériennes), monter dorsalement, puis avancer caudalement (plus difficile).","Un poumon normal fait **très peu de bruit**. Légèrement plus fort **à droite** : normal. L'inspiration est plus forte que l'expiration (parfois inaudible chez l'obèse)."]},
 {h:"Auscultation cardiaque", tb:{c:["Foyer","Côté","Espace intercostal"],r:[["P · pulmonaire","gauche","3e EIC"],["A · aortique","gauche","4e EIC (sous la ligne de l'épaule)"],["M · mitral","gauche","5e EIC"],["T · tricuspide","droite","3e-4e EIC"]]}},
 {l:["FC au repos : **28 à 44/min**. Avancer le membre ou soulever le triceps, glisser le stéthoscope profondément sous le triceps, juste derrière l'olécrâne.","Le cœur est plus difficile à entendre à droite : faire avancer l'antérieur droit."]},
 {h:"Sac de réinhalation : déroulement", ol:["Ausculter cœur, trachée et les deux hémithorax **sans** le sac.","Placer le sac sur le nez **sans qu'il repose sur les naseaux** et dire à l'assistant : « tenez ici et ne lâchez pas avant que je vous le dise ; le sac ne doit pas reposer sur les naseaux ».","Le CO2 augmente → le cheval respire plus profondément.","Écouter le thorax pendant que le sac est en place (environ **40 secondes**).","Retirer le sac **après une expiration** : les inspirations profondes qui suivent font ressortir les bruits anormaux (sibilances, crépitements).","Ausculter les deux côtés **après** le sac."]},
 {h:"À noter et à verbaliser", l:["Comment le cheval **tolère** la procédure.","Si une **toux** est provoquée.","La **rapidité de récupération** après le retrait du sac."]},
 {n:"Ne pas utiliser le sac chez un cheval en détresse respiratoire.", k:"danger"}
],
cases:[
 {t:"Contrôle de routine : bruits pulmonaires à peine audibles", c:"Hongre de 8 ans, calme, en bonne santé. L'examinateur vous demande l'auscultation cardiorespiratoire complète avec sac de réinhalation.", st:[
  {k:"q", q:"Par quoi commencez-vous ?", o:[["Cœur, trachée et les deux hémithorax, sans le sac",1,"Oui : 7 points de la grille portent sur l'auscultation AVANT le sac."],["Poser tout de suite le sac pour gagner du temps",0,"Vous perdez les points « avant le sac » (3 + 3 + 1)."],["Ausculter seulement le côté gauche, où l'on entend le mieux",0,"Les deux côtés sont exigés, avant et après le sac."]]},
  {k:"q", q:"Comment placez-vous le sac ?", o:[["Sur le nez, sans contact avec les naseaux, tenu par l'assistant avec une consigne claire",1,"C'est la bonne technique."],["Bien serré contre les naseaux pour qu'il soit étanche",0,"Un sac qui repose sur les naseaux panique le cheval et gêne l'inspiration."],["Attaché au licol pour libérer l'assistant",0,"L'assistant le tient et ne le lâche qu'à votre signal."]]},
  {k:"q", q:"Combien de temps et à quel moment écoutez-vous ?", o:[["Environ 40 s avec le sac, puis juste après le retrait",1,"Les inspirations profondes après le retrait révèlent sibilances et crépitements."],["10 s puis on retire le sac",0,"Trop court pour augmenter le CO2."],["Seulement pendant que le sac est en place",0,"Le moment clé est aussi juste après le retrait."]]},
  {k:"m", q:"Que notez-vous à voix haute ? (cochez tout ce qui s'applique)", o:[["La tolérance du cheval",1],["Une toux provoquée ou non",1],["La rapidité de récupération après le retrait",1],["La couleur du pelage",0]], e:"Les trois éléments à noter selon le document : tolérance, toux, récupération."},
  {k:"q", q:"L'examinateur vous demande de montrer le bord caudoventral du champ pulmonaire.", o:[["17e EIC au tuber coxae → 11e EIC à la pointe de l'épaule → olécrâne",1,"Exact."],["De la dernière côte jusqu'au sternum",0,"Trop caudal : le champ s'arrête au 17e EIC."],["Du 13e EIC jusqu'au coude",0,"Le repère dorsal est le 17e EIC au niveau du tuber coxae."]]}
 ]},
 {t:"Cheval en détresse respiratoire", c:"Jument de 14 ans, FR 48/min, naseaux dilatés, effort abdominal marqué, toux.", st:[
  {k:"q", q:"FR à 48/min : comment l'interprétez-vous ?", o:[["Tachypnée (normale : 8 à 16/min)",1,"Oui."],["Valeur normale chez la jument",0,"La normale est 8 à 16/min."],["Bradypnée",0,"C'est l'inverse."]]},
  {k:"q", q:"Utilisez-vous le sac de réinhalation ?", o:[["Non : il est à éviter en détresse respiratoire",1,"Le sac augmente le CO2 et l'effort respiratoire."],["Oui, pour mieux entendre les bruits",0,"Dangereux chez ce cheval : il aggrave la détresse."]]},
  {k:"q", q:"Vous entendez des crépitements à l'inspiration. Ils évoquent plutôt :", o:[["Du liquide ou un exsudat dans les petites voies aériennes (pneumonie, œdème)",1,"Les crépitements traduisent l'ouverture de voies remplies de liquide."],["Un rétrécissement des bronches",0,"Ce sont plutôt les sibilances (sifflements)."],["Un bruit normal",0,"Un poumon normal est presque silencieux."]], e:"Complément de sémiologie (hors document)."},
  {k:"q", q:"Les bruits sont un peu plus forts à droite qu'à gauche. C'est :", o:[["Normal s'ils sont légèrement plus forts à droite",1,"Le document le précise."],["Toujours pathologique",0,"Une légère prédominance droite est normale."]]}
 ]},
 {t:"Auscultation cardiaque", c:"L'examinateur vous demande de localiser les foyers cardiaques et de donner la fréquence normale.", st:[
  {k:"q", q:"Où écoutez-vous la valve mitrale ?", o:[["5e EIC gauche",1,"Oui."],["3e EIC gauche",0,"C'est le foyer pulmonaire."],["3e-4e EIC droit",0,"C'est le foyer tricuspide."]]},
  {k:"q", q:"Comment dégagez-vous la paroi thoracique ?", o:[["Avancer le membre ou soulever le triceps et glisser le stéthoscope sous le triceps, derrière l'olécrâne",1,"Exact."],["Ausculter en arrière de la dernière côte",0,"Le cœur est sous le triceps."],["Ausculter le flanc",0,"Le flanc sert à l'auscultation abdominale."]]},
  {k:"q", q:"FC mesurée : 36/min au repos.", o:[["Normale (28 à 44/min)",1,"Oui."],["Bradycardie",0,"La normale descend à 28/min."],["Tachycardie",0,"Non."]]},
  {k:"o", q:"Remettez dans l'ordre l'auscultation complète de l'item i.", o:["Cœur et poumons gauche + droite sans sac","Trachée","Placer le sac (assistant)","Écouter environ 40 s avec le sac","Retirer après une expiration et écouter","Ausculter les deux côtés après le sac"], e:"Avant le sac → sac en place → juste après le retrait."}
 ]}
]},

/* ===================================================================== 2 */
{id:"inject", st:2, n:2, t:"Injections IM, IV, SC et les 5 médicaments", s:"Item ii · 15 pts · erreur fatale possible", col:"linear-gradient(135deg,#00897b,#4db6ac)", gal:"proc_2", go:["medic","Entraînement « quelle voie ? »"],
src:"CPE_chevaux_Procedures_FR.pdf, p. 7-10",
fiche:[
 {n:"Erreur fatale : phénylbutazone en IM/SC, pénicilline procaïne en IV, ou ponction carotidienne non reconnue.", k:"danger"},
 {h:"Intramusculaire (IM)", l:["**Sites** : encolure (sous le ligament nucal, en avant de la scapula, au-dessus des vertèbres cervicales), **pectoraux** (grands volumes), **semi-membraneux / semi-tendineux** (grands volumes, bon drainage, mais attention à l'arrière-main), **fessier** (mauvais drainage).","**Aiguille** : 20-22 G, 1 à 1,5 po.","Nettoyer à l'alcool (laisser sécher) ou à la chlorhexidine.","Insérer l'aiguille **non montée**, perpendiculaire à la peau, connecter la seringue, **aspirer** (pas de sang), injecter lentement. Ou aiguille montée : pincer la peau, entrer en angle, aspirer avant d'injecter.","**Volume : pas plus de 10 mL par site.**","Complication : infection, abcès ; myosite clostridienne (flunixine)."]},
 {h:"Intraveineuse (IV)", l:["**Site** : veine **jugulaire** (habituellement gauche), **tiers crânial** du cou, distale à la bifurcation.","**Aiguille** : 18 G, 1,5 po. Au maximum **3 ponctions** (grille).","Nettoyer ; occlure la veine avec la main non dominante ; insérer l'aiguille non montée, **biseau vers le haut**, dans l'axe de la veine (angle d'environ 10°).","**Veine** : le sang s'écoule lentement, sombre. **Artère** : jet pulsatile, sang rouge vif → retirer et comprimer.","Reconnecter la seringue, aspirer un peu de sang, et **ré-aspirer 2 à 3 fois** pendant l'injection.","Complications : hématome, thrombose, thrombophlébite, injection intracarotidienne."]},
 {h:"Sous-cutanée (SC)", l:["**Site** : peau lâche, habituellement **derrière le coude** (thorax) ; petits volumes à l'encolure.","**Aiguille** : 20-22 G, 1 à 1,5 po (plus courte).","Pincer la peau, entrer avec un angle faible le long du pli, **aspirer** avant d'injecter."]},
 {h:"Les 5 médicaments (1 tiré au sort)", tb:{c:["Médicament","Voie(s)","Effets / complications","Intracarotidien"],r:[
  ["Acépromazine","IV / IM / SC","Protrusion réversible du pénis ; IV rapide : hypotension et collapsus","Convulsions, mort"],
  ["Xylazine","IV / IM","Sudation, tremblements, ataxie, bradycardie. Antagoniste : yohimbine ou atipamézole","Convulsions, mort"],
  ["Phénylbutazone (AINS)","**IV stricte**","IM/SC : lésions tissulaires ; très irritante en périvasculaire. AINS : ulcères, colite dorsale droite, atteinte rénale","Convulsions, mort, cécité, hémorragie"],
  ["Flunixine (Banamine, AINS)","IV (IM possible)","IM : myosite clostridienne nécrosante. Effets des AINS","Ataxie, hyperventilation, hystérie, faiblesse : disparaissent en quelques minutes"],
  ["Pénicilline procaïne","**IM stricte**","IV accidentelle : réaction à la procaïne (convulsions temporaires, tremblements violents, se jette en arrière). Pas chez l'allergique","—"]]}},
 {n:"Les doses ne sont pas exigées ; il faut parler de la voie, du volume (≤ 10 mL par site en IM), de la méthode et des complications."}
],
cases:[
 {t:"Tirage au sort : phénylbutazone", c:"Le papier tiré indique « phénylbutazone ». L'examinateur vous demande la voie et les complications.", st:[
  {k:"q", q:"Quelle voie choisissez-vous ?", o:[["IV stricte, dans la jugulaire",1,"Oui."],["IM dans l'encolure","F","ERREUR FATALE : la phénylbutazone en IM provoque des lésions tissulaires graves."],["SC derrière le coude","F","ERREUR FATALE : très irritante hors de la veine."]]},
  {k:"m", q:"Effets secondaires courants des AINS (cochez tout)", o:[["Ulcères digestifs",1],["Colite dorsale droite",1],["Atteinte rénale",1],["Protrusion du pénis",0]], e:"La protrusion du pénis est liée à l'acépromazine."},
  {k:"q", q:"Que craint-on si le produit passe en périvasculaire ?", o:[["Une réaction très irritante, des lésions tissulaires",1,"Oui : ré-aspirer souvent pendant l'injection."],["Rien, c'est sans danger",0,"Elle est très irritante."],["Une réaction allergique à la procaïne",0,"Cela concerne la pénicilline procaïne."]]},
  {k:"q", q:"Injection intracarotidienne accidentelle de phénylbutazone :", o:[["Convulsions, mort, cécité, hémorragie",1,"C'est ce que décrit le document."],["Signes légers qui disparaissent en quelques minutes",0,"C'est la flunixine."],["Aucun effet",0,"Non."]]}
 ]},
 {t:"Tirage au sort : pénicilline procaïne", c:"Vous devez discuter de la pénicilline procaïne pour un cheval de 500 kg.", st:[
  {k:"q", q:"Quelle voie ?", o:[["IM stricte",1,"Oui."],["IV lente","F","ERREUR FATALE : la pénicilline procaïne en IV provoque une réaction grave à la procaïne."],["SC",0,"Non : voie IM."]]},
  {k:"q", q:"Volume maximal par site IM ?", o:[["10 mL",1,"Oui : répartir sur plusieurs sites si besoin."],["30 mL",0,"Trop : abcès et douleur."],["2 mL",0,"Trop peu : la limite est 10 mL."]]},
  {k:"q", q:"Pourquoi aspirer avant d'injecter ?", o:[["Pour vérifier qu'on n'est pas dans un vaisseau (risque de réaction à la procaïne)",1,"Exact."],["Pour faire sortir l'air de la seringue",0,"Non."],["Ce n'est pas utile en IM",0,"C'est indispensable avec ce produit."]]},
  {k:"q", q:"Le cheval tremble violemment et se jette en arrière juste après l'injection. Vous pensez à :", o:[["Une réaction à la procaïne (passage IV accidentel)",1,"Les convulsions sont temporaires, mais le cheval peut blesser les manipulateurs."],["Un effet normal de la pénicilline",0,"Non."],["Une colique",0,"Non."]]},
  {k:"q", q:"Contre-indication à retenir :", o:[["Allergie connue à la pénicilline",1,"Oui."],["Cheval âgé de plus de 10 ans",0,"Non."],["Jument",0,"Non."]]}
 ]},
 {t:"Tirage au sort : flunixine méglumine", c:"Le papier indique « Banamine (flunixine) ».", st:[
  {k:"q", q:"Voie de choix ?", o:[["IV (l'IM est possible mais à éviter)",1,"Oui."],["SC",0,"Non."],["Intra-articulaire",0,"Non."]]},
  {k:"q", q:"Complication de l'IM ?", o:[["Myosite clostridienne nécrosante",1,"Oui."],["Protrusion du pénis",0,"C'est l'acépromazine."],["Bradycardie",0,"C'est la xylazine."]]},
  {k:"q", q:"Injection intracarotidienne de flunixine :", o:[["Ataxie, hyperventilation, hystérie, faiblesse qui disparaissent en quelques minutes",1,"Oui."],["Mort immédiate systématique",0,"Pas pour la flunixine selon le document."],["Rien",0,"Des signes transitoires apparaissent."]]}
 ]},
 {t:"Tirage au sort : xylazine et acépromazine", c:"L'examinateur enchaîne deux questions sur les sédatifs.", st:[
  {k:"m", q:"Effets courants de la xylazine (cochez tout)", o:[["Sudation",1],["Tremblements musculaires",1],["Ataxie",1],["Bradycardie",1],["Protrusion du pénis",0]], e:"La protrusion du pénis appartient à l'acépromazine."},
  {k:"q", q:"Quel antagoniste de la xylazine ?", o:[["Yohimbine ou atipamézole",1,"Oui."],["Naloxone",0,"Antagoniste des opioïdes."],["Flumazénil",0,"Antagoniste des benzodiazépines."]]},
  {k:"q", q:"Acépromazine injectée trop vite en IV :", o:[["Hypotension et collapsus",1,"Oui."],["Hypertension",0,"Non."],["Aucun effet",0,"Non."]]},
  {k:"q", q:"Effet secondaire courant de l'acépromazine chez le mâle :", o:[["Protrusion réversible du pénis",1,"Oui."],["Sudation",0,"Xylazine."],["Colite",0,"AINS."]]}
 ]},
 {t:"Réaliser l'injection IV", c:"Démontrez l'injection intraveineuse de sérum physiologique.", st:[
  {k:"q", q:"Où piquez-vous ?", o:[["Jugulaire, tiers crânial du cou, distale à la bifurcation",1,"Oui."],["Jugulaire, tout près de l'entrée de la poitrine",0,"Trop près de la carotide et du thorax."],["Veine céphalique",0,"Ce n'est pas le site usuel."]]},
  {k:"q", q:"Quelle aiguille ?", o:[["18 G, 1,5 po",1,"Oui."],["25 G, 5/8 po",0,"Trop fine et trop courte."],["14 G cathéter",0,"Non pour une injection simple."]]},
  {k:"o", q:"Remettez les étapes dans l'ordre.", o:["Faire contenir le cheval par l'assistant","Nettoyer le site (alcool ou chlorhexidine)","Occlure la veine avec la main non dominante","Insérer l'aiguille non montée, biseau vers le haut","Vérifier l'écoulement lent, non pulsatile","Connecter la seringue et aspirer du sang","Injecter lentement en ré-aspirant 2 à 3 fois"], e:"Occlusion, aiguille seule, vérification veine/artère, puis seringue."},
  {k:"q", q:"Du sang rouge vif sort en jet pulsatile.", o:[["Artère carotide : retirer l'aiguille, comprimer, ne rien injecter",1,"Bonne réaction."],["Continuer et injecter rapidement","F","ERREUR FATALE : injection intracarotidienne (convulsions, mort)."],["Injecter lentement en surveillant",0,"Non : on n'injecte jamais dans l'artère."]]},
  {k:"m", q:"Complications de l'injection IV (cochez tout)", o:[["Hématome",1],["Thrombose",1],["Thrombophlébite",1],["Myosite clostridienne",0]], e:"La myosite est une complication IM."}
 ]},
 {t:"Choisir le site IM", c:"Vous devez injecter un produit IM chez un cheval qui rue facilement.", st:[
  {k:"q", q:"Quel site est le plus sûr pour vous ?", o:[["L'encolure",1,"Site plus sûr pour le manipulateur."],["Le fessier",0,"Près des postérieurs et mauvais drainage."],["Le semi-tendineux",0,"Bon drainage, mais près des postérieurs."]]},
  {k:"q", q:"Limites du site de l'encolure :", o:[["Sous le ligament nucal, en avant de la scapula, au-dessus des vertèbres cervicales",1,"Le « triangle » de l'encolure."],["Sur le bord dorsal de la crinière",0,"Trop haut : ligament nucal."],["Au tiers ventral, près de la jugulaire",0,"Trop bas : vaisseaux et vertèbres."]]},
  {k:"q", q:"Le site du fessier :", o:[["Est déconseillé car il draine mal en cas d'abcès",1,"Oui."],["Est le meilleur pour les grands volumes",0,"Préférer pectoraux ou semi-membraneux."]]},
  {k:"q", q:"Aiguille IM ?", o:[["20-22 G, 1 à 1,5 po",1,"Oui."],["18 G, 3 po",0,"Non."],["25 G, 5/8 po",0,"Trop courte."]]}
 ]}
]},

/* ===================================================================== 3 */
{id:"dent", st:2, n:3, t:"Dentisterie : âge, Triadan et râpage", s:"Item iii · 11 pts · schéma interactif", col:"linear-gradient(135deg,#ef6c00,#ffb74d)", gal:"proc_3", tool:"dent", diag:"dents",
src:"CPE_chevaux_Procedures_FR.pdf, p. 11-18 · Évaluation clinique, p. 15 · Triadan modifié : Floyd 1991 (complément)",
fiche:[
 {h:"Ce que la grille demande (11 pts)", l:["**Préparation** : sédation, spéculum buccal, **rincer la bouche**, **tête basse** (3 pts).","**Estimer l'âge** : incisives, sillon de Galvayne (2 pts).","**Choisir la bonne lime** selon les dents à traiter (3 pts).","**Placer la lime** correctement sur la surface occlusale (3 pts)."]},
 {h:"Estimer l'âge : dents de lait", tb:{c:["Dent","Éruption"],r:[["DI1 · pince de lait (centrale)","≈ 8 jours"],["DI2 · mitoyenne de lait","≈ 8 semaines"],["DI3 · coin de lait","≈ 8 mois"],["Prémolaires temporaires 2, 3, 4","naissance à 2 semaines"]]}},
 {n:"Bouche de lait complète à 8 mois.", k:"ok"},
 {h:"Estimer l'âge : dents permanentes", tb:{c:["Dent","Éruption"],r:[["I1 · pince permanente","2,5 ans"],["I2 · mitoyenne permanente","3,5 ans"],["I3 · coin permanent + canines","4,5 ans"]]}},
 {n:"Bouche permanente complète à 5 ans.", k:"ok"},
 {h:"Sillon de Galvayne (coin supérieur, I3)", l:["Dépression longitudinale sur la face labiale du **coin supérieur**. « Saisissez votre ongle pour sentir le sillon. »","**≈ 10 ans** : apparaît à la gencive (9-10 ans).","**≈ 15 ans** : atteint la mi-hauteur.","**≈ 20 ans** : sur toute la hauteur (18-20 ans).","Forme du coin supérieur : **plus large que haut** de 5 à 9 ans, **carré** vers 9-10 ans, puis **plus haut que large**.","Complément : le sillon disparaît de la moitié supérieure vers 25 ans et totalement vers 30 ans."]},
 {h:"Système de Triadan modifié (numéroter les dents)", p:"Chaque dent porte 3 chiffres : le **quadrant** (1er chiffre) puis la **position** depuis la ligne médiane (2 derniers chiffres). Complément hors document, indispensable pour décrire une lésion."},
 {tb:{c:["Quadrant","Permanentes","Lait"],r:[["Maxillaire droit","1xx","5xx"],["Maxillaire gauche","2xx","6xx"],["Mandibulaire gauche","3xx","7xx"],["Mandibulaire droit","4xx","8xx"]]}},
 {tb:{c:["Position","Dent","Éruption (permanente)"],r:[["01","Pince (I1)","2,5 ans"],["02","Mitoyenne (I2)","3,5 ans"],["03","Coin (I3)","4,5 ans"],["04","Canine (crochet), surtout mâles","4-5 ans"],["05","Dent de loup (PM1), inconstante, surtout maxillaire","5-6 mois"],["06","PM2","2,5 ans"],["07","PM3","3 ans"],["08","PM4","4 ans"],["09","M1","≈ 1 an"],["10","M2","≈ 2 ans"],["11","M3","3,5-4 ans"]]}},
 {l:["**Règle du 4 et du 9** : la canine est toujours **04**, la 1re molaire toujours **09**.","Dents **jugales** (prémolaires + molaires) = **06 à 11** ; les jugales supérieures à râper sont 106-111 et 206-211.","Temporaires : 501-503 (incisives) et 506-508 (prémolaires de lait, les « capsules » perdues entre 2,5 et 4 ans).","Formule adulte : 36 à 44 dents selon canines et dents de loup ; dentition de lait : 24 dents."]},
 {h:"Pourquoi râper ?", l:["Dents **hypsodontes** : la couronne de réserve est sous la gencive ; éruption continue (≈ 2-3 mm/an) compensée par l'usure.","Mastication **elliptique** et **anisognathie** (mandibule plus étroite que le maxillaire) → **pointes d'émail** sur la face **vestibulaire (joue) des supérieures** et **linguale des inférieures**, qui blessent joues et langue.","Dent manquante ou désalignée → **crochets**, marches. Petits crochets : râpe. Crochets longs : coupe-molaires ou ciseau ; aujourd'hui on préfère la **fraise motorisée** (risque de fracture avec le coupe-molaires).","Entretien **tous les 6 mois à 1 an** (examen + râpage) ; de 2 à 5 ans, tous les 6 mois (éruption des définitives, capsules)."]},
 {h:"Équipement", l:["Écarteur buccal (spéculum)","Support de tête rembourré","Seau avec brosse (rincer les instruments)","Miroir dentaire","Pistolet drogueur (seringue de rinçage)","Limes (râpes) manuelles","Lampe frontale"]},
 {h:"Technique du râpage des jugales supérieures", ol:["Porter des gants ; sédation.","**Rincer la bouche** (pistolet drogueur) et **garder la tête basse** (support de tête).","Poser le spéculum, examiner à la lampe frontale et au miroir.","Insérer la râpe **parallèle au côté vestibulaire** (joue) de la bouche.","**Tourner de 45°** pour placer la lime sur les pointes vestibulaires des supérieures, mouvements longs et doux.","Pour les inférieures : insérer **parallèle au côté lingual**, puis tourner de 45°.","Rincer et contrôler au toucher et au miroir."]},
 {h:"Signes de maladie dentaire", l:["**Quidding** : laisse tomber des boulettes d'aliment","Haleine fétide ; jetage nasal unilatéral malodorant","Perte de poids ; fibres longues dans le crottin ; refuse de mâcher le foin","Fistule ou pus sur la joue ou sous la mâchoire","Refus du mors ; encensement (head shaking)"]}
],
cases:[
 {t:"Démontrer le râpage des jugales supérieures", c:"Station 2, item iii. Cheval adulte calme, matériel complet à disposition.", st:[
  {k:"o", q:"Remettez la préparation et le geste dans l'ordre.", o:["Mettre des gants et sédater","Rincer la bouche","Placer la tête basse sur le support","Poser le spéculum et examiner (lampe, miroir)","Insérer la râpe parallèle au côté vestibulaire","Tourner de 45° et râper les pointes"], e:"La grille donne 3 points pour la préparation : sédation, spéculum, rinçage, tête basse."},
  {k:"q", q:"Où se trouvent les pointes d'émail à retirer sur les dents supérieures ?", o:[["Sur la face vestibulaire (côté joue)",1,"Oui : les inférieures ont leurs pointes côté lingual."],["Sur la face linguale",0,"C'est pour les inférieures."],["Sur la face occlusale centrale",0,"Non."]]},
  {k:"q", q:"Pourquoi ces pointes se forment-elles ?", o:[["Mandibule plus étroite que le maxillaire (anisognathie) et mastication latérale elliptique",1,"Exact."],["Parce que les dents ne poussent plus",0,"Elles font éruption en continu."],["À cause des dents de loup",0,"Non."]]},
  {k:"q", q:"Vous voyez un crochet de 1 cm sur 106. Que proposez-vous ?", o:[["Réduction à la fraise motorisée",1,"C'est l'option recommandée aujourd'hui."],["Coupe-molaires sans hésiter",0,"Possible mais risque de fracture : on préfère la fraise."],["Ne rien faire",0,"Un crochet long peut blesser le palais."]]},
  {k:"q", q:"Quelles dents sont les « jugales supérieures » ?", o:[["106-111 et 206-211",1,"Oui : prémolaires et molaires maxillaires."],["101-103 et 201-203",0,"Ce sont les incisives."],["306-311 et 406-411",0,"Ce sont les jugales inférieures."]]}
 ]},
 {t:"Jument de 17 ans qui maigrit", c:"La propriétaire rapporte que sa jument laisse tomber des boulettes de foin et a mauvaise haleine.", st:[
  {k:"m", q:"Quels signes évoquent une maladie dentaire ? (cochez tout)", o:[["Quidding (boulettes qui tombent)",1],["Haleine fétide",1],["Fibres longues dans le crottin",1],["Jetage nasal unilatéral malodorant",1],["Toux sèche à l'effort",0]], e:"La toux à l'effort oriente plutôt vers l'appareil respiratoire."},
  {k:"q", q:"Le sillon de Galvayne atteint la mi-hauteur du coin supérieur. Âge estimé ?", o:[["≈ 15 ans",1,"Oui (10 ans : à la gencive ; 20 ans : toute la hauteur)."],["≈ 10 ans",0,"À 10 ans, il apparaît à la gencive."],["≈ 25 ans",0,"Non."]]},
  {k:"q", q:"Fréquence d'examen dentaire recommandée chez l'adulte :", o:[["Tous les 6 mois à 1 an",1,"Oui."],["Tous les 3 ans",0,"Trop espacé."],["Seulement en cas de signes",0,"L'entretien est préventif."]]},
  {k:"q", q:"Jetage droit malodorant : quelle racine suspectez-vous en priorité ?", o:[["Une jugale maxillaire droite (ex. 108-110), proche des sinus",1,"Les racines des jugales maxillaires caudales sont dans les sinus."],["Une incisive mandibulaire gauche (301)",0,"Côté et arcade incorrects."],["Une jugale mandibulaire gauche (309)",0,"Elle ne communique pas avec le sinus droit."]], e:"Complément clinique (hors document)."}
 ]},
 {t:"Lire le système de Triadan", c:"Le rapport dentaire d'un confrère utilise la numérotation de Triadan.", st:[
  {k:"q", q:"La dent 109 est :", o:[["La 1re molaire maxillaire droite",1,"Quadrant 1 = maxillaire droit ; 09 = M1."],["La 1re molaire mandibulaire gauche",0,"Ce serait 309."],["La 2e prémolaire maxillaire droite",0,"Ce serait 106."]]},
  {k:"q", q:"Une dent de loup maxillaire gauche porte le numéro :", o:[["205",1,"Oui."],["105",0,"Côté droit."],["204",0,"C'est la canine."]]},
  {k:"q", q:"Le chiffre « 04 » désigne toujours :", o:[["La canine",1,"Règle du 4 et du 9."],["Le coin",0,"03."],["La dent de loup",0,"05."]]},
  {k:"q", q:"Cheval de 3 ans : des « capsules » sont présentes sur les jugales. Ce sont :", o:[["Des prémolaires de lait (506-508, 606-608…) en train de tomber",1,"Oui."],["Des molaires permanentes 09",0,"Les molaires n'ont pas de prédécesseur."],["Des canines",0,"Non."]]},
  {k:"q", q:"Le quadrant 3 correspond à :", o:[["Mandibulaire gauche",1,"1 maxillaire droit, 2 maxillaire gauche, 3 mandibulaire gauche, 4 mandibulaire droit."],["Mandibulaire droit",0,"C'est le 4."],["Maxillaire gauche",0,"C'est le 2."]]}
 ]},
 {t:"Estimer l'âge en station", c:"L'examinateur ouvre la bouche d'un jeune cheval : pinces et mitoyennes permanentes, coins encore de lait.", st:[
  {k:"q", q:"Âge estimé ?", o:[["≈ 3,5-4 ans",1,"I2 permanentes à 3,5 ans ; I3 à 4,5 ans."],["≈ 2,5 ans",0,"Seules les pinces seraient permanentes."],["≈ 5 ans",0,"Les coins seraient permanents."]]},
  {k:"q", q:"À quel âge la bouche permanente est-elle complète ?", o:[["5 ans",1,"Oui."],["3 ans",0,"Non."],["8 ans",0,"Non."]]},
  {k:"q", q:"Un poulain a ses pinces et mitoyennes de lait mais pas ses coins. Il a environ :", o:[["2 à 8 mois",1,"DI2 à 8 semaines, DI3 à 8 mois."],["8 jours",0,"Seules les pinces seraient sorties."],["1 an",0,"La bouche de lait serait complète."]]}
 ]}
]},

/* ===================================================================== 4 */
{id:"bandage", st:2, n:4, t:"Bandage de soutien (repos) sur un antérieur", s:"Item iv · 11 pts", col:"linear-gradient(135deg,#5c6bc0,#9fa8da)", gal:"proc_4",
src:"CPE_chevaux_Procedures_FR.pdf, p. 19-20",
fiche:[
 {h:"Ce que la grille demande (11 pts)", l:["Emplacement correct : **ne pas commencer ni finir sur une articulation** (3 pts).","**Tension** appropriée et uniforme (3 pts).","Pose qui commence sur la face **médiale ou latérale** (2 pts).","**Rembourrage visible** en haut et en bas (1 pt).","**Chevauchement d'environ 50 %** (1 pt).","**Aucun pli** (1 pt)."]},
 {h:"Étapes", ol:["Vérifier que les bandes sont **pliées dans le bon sens**.","Membre et bandes **propres et secs** ; plaie éventuelle nettoyée, rincée et pansée.","Rembourrage doux et propre d'**au moins 1 pouce (2,5 cm)**, posé bien à plat, **sans plis**.","**Ne pas commencer ni terminer sur une articulation** (le mouvement desserre le bandage).","Enrouler d'avant en arrière, **de l'extérieur vers l'intérieur** : **sens antihoraire sur les membres gauches**, **horaire sur les membres droits** (médial → crânial → latéral → caudal).","Chevaucher chaque tour d'environ 50 %, tension égale ; laisser dépasser le rembourrage en haut et en bas.","Contrôler **chaque jour** : position, ni trop lâche ni trop serré, **pouls digité**.","Changer le bandage **tous les 2 jours**."]},
 {n:"Complément : un bandage trop serré ou avec des plis peut léser les tendons fléchisseurs (« bandage bow ») et gêner la circulation.", k:"danger"}
],
cases:[
 {t:"Poser un bandage de repos sur l'antérieur gauche", c:"Station 2, item iv. Matériel : rembourrage, bandes de repos.", st:[
  {k:"o", q:"Remettez les étapes dans l'ordre.", o:["Vérifier que les bandes sont pliées dans le bon sens","Membre propre et sec","Poser le rembourrage à plat, sans plis","Commencer sur la face médiale, hors articulation","Enrouler avec 50 % de chevauchement, tension égale","Terminer hors articulation, rembourrage visible en haut et en bas"], e:"Préparation → rembourrage → bande."},
  {k:"q", q:"Dans quel sens enroulez-vous sur l'antérieur GAUCHE ?", o:[["Antihoraire (de l'extérieur vers l'intérieur, d'avant en arrière)",1,"Oui : horaire sur les membres droits."],["Horaire",0,"C'est pour les membres droits."],["Peu importe",0,"Le sens évite de tirer sur les tendons."]]},
  {k:"q", q:"Où commencez-vous la bande ?", o:[["Sur le canon, face médiale ou latérale, hors articulation",1,"Oui."],["Sur le boulet",0,"Jamais sur une articulation."],["Sur le carpe",0,"Jamais sur une articulation."]]},
  {k:"q", q:"Épaisseur minimale du rembourrage ?", o:[["≥ 1 pouce (2,5 cm)",1,"Oui."],["Une simple gaze",0,"Insuffisant."],["Aucun rembourrage",0,"Dangereux pour les tendons."]]},
  {k:"q", q:"Chevauchement des tours ?", o:[["Environ 50 %",1,"Oui."],["Bord à bord, sans chevauchement",0,"La pression serait irrégulière."],["90 %",0,"Trop épais et trop serré."]]}
 ]},
 {t:"Suivi d'un bandage posé hier", c:"Le propriétaire vous appelle : la jambe bandée semble gonflée au-dessus du bandage.", st:[
  {k:"q", q:"Que contrôlez-vous d'abord ?", o:[["La position, la tension et le pouls digité",1,"Le document demande de vérifier chaque jour pouls digité et tension."],["Rien, c'est normal",0,"Un œdème au-dessus peut traduire un bandage trop serré."],["La température rectale seulement",0,"Insuffisant."]]},
  {k:"q", q:"Fréquence de changement d'un bandage de repos ?", o:[["Tous les 2 jours",1,"Oui."],["Toutes les 2 semaines",0,"Trop long."],["Jamais",0,"Non."]]},
  {k:"m", q:"Erreurs qui font perdre des points (cochez tout)", o:[["Plis dans le rembourrage",1],["Commencer sur le boulet",1],["Tension irrégulière",1],["Rembourrage visible en haut et en bas",0]], e:"Le rembourrage visible aux deux extrémités est au contraire exigé."}
 ]}
]},

/* ===================================================================== 5 */
{id:"rectal", st:2, n:5, t:"Examen transrectal sécuritaire", s:"Item v · 11 pts", col:"linear-gradient(135deg,#6d4c41,#a1887f)", gal:"proc_5", diag:"rectal",
src:"CPE_chevaux_Procedures_FR.pdf, p. 21-23",
fiche:[
 {h:"Ce que la grille demande (11 pts)", l:["**Préparer le cheval** : sédation α2, travail/contention, tord-nez, écarter les crins (3 pts).","**Préparer le vétérinaire** : manchon long, **beaucoup de lubrifiant** (2 pts).","**Technique** : progression lente, arrêt si résistance ou onde péristaltique, palpation systématique (4 pts).","**Complications** : perforation / déchirure rectale (la plus grave), irritation de la muqueuse (2 pts)."]},
 {h:"Contention et sédation", l:["Contention correcte **vitale** : idéalement dans un **travail** (cage de contention).","**Tord-nez** : aide à contenir et favorise le relâchement du rectum.","**Sédation α2** (xylazine, détomidine) : meilleur contrôle et relâchement du rectum.","Cheval très jeune, agité ou **déchirure suspectée** : **épidurale à la lidocaïne 2 %**.","Cheval qui pousse ou se tend : **lidocaïne ou mépivacaïne intrarectale**."]},
 {h:"Préparation de l'examinateur", l:["**Manchon long** ; le retourner si les coutures sont marquées ; ± gant chirurgical par-dessus (sensibilité).","**Grande quantité de lubrifiant** (méthylcellulose) sur manchon, main et bras."]},
 {h:"Technique", l:["Doigts et pouce **joints en cône**, passage de l'anus lent et contrôlé.","Avancer **lentement** ; **résistance = arrêt immédiat** de toute progression crâniale.","**Onde péristaltique** : retirer le bras et attendre qu'elle passe.","Complication la plus grave : **perforation iatrogène du rectum**."]},
 {h:"Palpation systématique (sens horaire)", ol:["**Dorsal gauche** : rate contre la paroi gauche → ligament et **espace néphrosplénique** (3-4 doigts, vide chez le cheval normal) → pôle caudal du **rein gauche**.","**Ligne médiane** : **aorte** ; intestin grêle seulement s'il est anormal.","**Dorsal droit** : duodénum (rarement palpable), **base du cæcum** et bandes (taenia) ventrale et médiale.","**Ventral droit** : le cæcum se poursuit.","**Ventral gauche** : **flexure pelvienne**, côlon dorsal ; **petit côlon** reconnaissable à ses crottins formés.","**Caudal, ligne médiane** : vessie, appareil reproducteur (utérus, ovaires, col ; anneaux inguinaux internes chez le mâle)."]}
],
cases:[
 {t:"Décrire l'examen transrectal en station", c:"L'examinateur vous demande comment réaliser un examen rectal en toute sécurité sur un hongre de 7 ans.", st:[
  {k:"o", q:"Remettez la préparation dans l'ordre.", o:["Contention dans un travail","Sédation α2 (xylazine ou détomidine)","Tord-nez si besoin","Écarter les crins de la queue","Manchon long et lubrifiant abondant","Entrer lentement, doigts joints en cône"], e:"Le cheval d'abord, puis l'examinateur, puis le geste."},
  {k:"q", q:"Vous sentez une onde péristaltique arriver sur votre bras.", o:[["Retirer le bras et attendre qu'elle passe",1,"C'est ce qui évite la plupart des déchirures."],["Pousser pour la franchir","F","Risque majeur de perforation rectale."],["Rester immobile en forçant contre",0,"Il faut retirer le bras."]]},
  {k:"q", q:"Complication la plus grave ?", o:[["Perforation (déchirure) iatrogène du rectum",1,"Oui."],["Irritation de la muqueuse",0,"Fréquente mais bénigne."],["Colique de sable",0,"Non."]]},
  {k:"q", q:"Lubrifiant le plus courant ?", o:[["Méthylcellulose hydratée",1,"Oui."],["Huile minérale pure",0,"Non."],["Aucun, la muqueuse suffit",0,"Indispensable : beaucoup de lubrifiant."]]}
 ]},
 {t:"Palpation systématique", c:"Vous êtes dans le rectum d'un cheval sédaté. Vous démarrez dans le quadrant dorsal gauche.", st:[
  {k:"q", q:"Quelle structure trouvez-vous contre la paroi gauche ?", o:[["La rate (son bord caudal)",1,"Oui, puis le ligament néphrosplénique et le rein gauche."],["Le cæcum",0,"Il est à droite."],["La flexure pelvienne",0,"Elle est ventrale."]]},
  {k:"q", q:"L'espace néphrosplénique normal :", o:[["Est vide et admet 3-4 doigts",1,"Oui (parfois inaccessible chez les grandes races)."],["Contient le gros côlon",0,"Ce serait anormal (accrochement néphrosplénique)."],["N'existe pas",0,"Non."]]},
  {k:"q", q:"Dans le quadrant dorsal droit, vous sentez :", o:[["La base du cæcum et ses bandes ventrale et médiale",1,"Oui ; le duodénum est rarement palpable."],["La rate",0,"Elle est à gauche."],["Les ovaires",0,"Ils sont caudaux."]]},
  {k:"q", q:"Une structure remplie de crottins formés est :", o:[["Le petit côlon",1,"Oui, facile à identifier."],["L'intestin grêle",0,"Rarement palpable, seulement s'il est distendu."],["Le cæcum",0,"Non."]]},
  {k:"q", q:"Vous sentez des anses d'intestin grêle distendues.", o:[["Anormal : l'intestin grêle n'est palpé que s'il est distendu",1,"Oui."],["Normal",0,"L'intestin grêle normal n'est pas perçu."]]}
 ]},
 {t:"Poulain agité, déchirure suspectée", c:"Un yearling très agité doit être examiné ; on soupçonne une déchirure rectale.", st:[
  {k:"q", q:"Quelle analgésie / relaxation ajoutez-vous ?", o:[["Épidurale à la lidocaïne 2 %",1,"Recommandée chez le très jeune, l'agité ou si déchirure suspectée."],["Aucune, aller vite",0,"Risque d'aggraver la déchirure."],["Acépromazine seule",0,"L'α2 et l'épidurale sont les options citées."]]},
  {k:"q", q:"Le cheval pousse fort pendant l'examen :", o:[["Lidocaïne ou mépivacaïne intrarectale",1,"Analgésie et relâchement du rectum."],["Forcer la progression",0,"Jamais."],["Retirer définitivement et renoncer",0,"Une option, mais l'anesthésique local intrarectal aide."]]}
 ]}
]},

/* ===================================================================== 6 */
{id:"ophtalmo", st:2, n:6, t:"Examen ophtalmologique de base", s:"Item vi · 11 pts", col:"linear-gradient(135deg,#00838f,#4dd0e1)", gal:"proc_6",
src:"CPE_chevaux_Procedures_FR.pdf, p. 24-33",
fiche:[
 {h:"Ce que la grille demande (11 pts)", l:["Examen **macroscopique** des yeux, à distance puis rapproché (2 pts).","**Réflexes** : pupillaire direct et indirect, réaction à la menace, palpébral (3 pts).","**Ophtalmoscope direct** : dioptrie **−3 à −4** pour la rétine (2 pts).","Sédation, **bloc auriculopalpébral**, dilatation de la pupille (2 pts).","Structures visualisées : tapis, disque optique, étoiles de Winslow (2 pts)."]},
 {h:"Anamnèse et examen à distance", l:["Depuis quand ? Traitements topiques ou systémiques ?","Signes de **déficience visuelle**, expression du cheval.","**Asymétrie** des paupières ou du globe ; peau autour des yeux ; asymétrie faciale ; **écoulement**.","Œil protubérant et cornée gris-bleu : globe agrandi, œdème cornéen.","**Procidence de la 3e paupière** : tétanos, paralysie périodique hyperkaliémique (PPH), parésie du NC III, **syndrome de Horner** (léger énophtalmos et myosis)."]},
 {h:"Examen rapproché", l:["**Point lacrymal** (canal nasolacrymal) visible dans la narine près de la jonction cutanéomuqueuse : absent chez un jeune qui larmoie = canal imperforé.","**Couleur de la conjonctive**.","**Pression intraoculaire** grossière : index et majeur appuient doucement sur le globe à travers la paupière, comparer à l'autre œil. **Jamais sur un œil très douloureux ou à risque de rupture**."]},
 {h:"Réflexes", tb:{c:["Réflexe","Nerfs","Technique · réponse"],r:[["Menace","NC II (afférent) + NC VII (efférent)","Couvrir l'autre œil, avancer le poing vers l'œil · clignement. Répéter de l'autre côté."],["Pupillaire direct","NC II + NC III","Vérifier d'abord la symétrie (anisocorie ?), lumière focale dans un œil · myosis du même œil."],["Pupillaire consensuel","NC II + NC III","Retirer la lumière quelques secondes, restimuler et observer l'œil opposé (l'assistant peut tenir la lumière) · les deux pupilles se contractent."]]}},
 {h:"Bloc du nerf auriculopalpébral (œil douloureux)", l:["Ne **jamais ouvrir de force** un œil douloureux.","Palper la branche du nerf sur l'**arcade zygomatique** et la faire rouler sous la peau.","Aiguille **25-26 G** dans le sous-cutané à côté du nerf, **main appuyée contre la tête** du cheval.","Aspirer puis injecter **1 à 2 mL** d'anesthésique local (mépivacaïne/carbocaïne, lidocaïne).","Bloc **moteur** de la paupière supérieure seulement : la sensibilité persiste → **tétracaïne topique** pour un geste douloureux."]},
 {h:"Ophtalmoscope direct", l:["À quelques pouces de l'œil, régler sur **−3 ou −4** (rouge) pour la rétine, puis tourner vers des valeurs plus **positives** pour remonter vitré → cristallin → segment antérieur.","Dilatation habituelle pour un examen complet, mais le nerf optique se voit souvent sans mydriase.","Stabiliser la main contre la tête du cheval."]},
 {h:"Fond d'œil équin normal", l:["Zone **tapétale** dorsale/centrale (jaune, vert à bleu-violet), **non tapétale** ventrale et périphérique (brune).","**Disque optique** rose, ellipse horizontale, toujours dans la zone **non tapétale**, juste sous la jonction.","**30 à 60 petits vaisseaux** qui partent du bord du disque sur 360° et s'arrêtent près du disque.","**Étoiles de Winslow** : petits points sombres = vaisseaux choroïdiens qui traversent le tapis.","Robes diluées : tapis partiel ou absent (vaisseaux choroïdiens visibles)."]},
 {h:"Fluorescéine, rose bengale, Schirmer", l:["**Fluorescéine** : colore la **perte d'épithélium** (ulcère).","**Rose bengale** : colore l'épithélium **dévitalisé** et la perte d'épithélium.","Bandelette contre la conjonctive ou humectée de sérum puis en gouttes : **éviter le contact avec la cornée**.","**Schirmer** : bandelette pliée sous la paupière inférieure ; normal **≥ 15 mm/60 s** ; comparer les deux yeux."]}
],
cases:[
 {t:"Œil droit fermé et larmoyant", c:"Cheval de 10 ans, œil droit fermé, larmoiement, très douloureux depuis ce matin.", st:[
  {k:"q", q:"Comment ouvrez-vous l'œil pour l'examiner ?", o:[["Bloc du nerf auriculopalpébral",1,"On n'ouvre jamais de force un œil douloureux."],["Écarter les paupières avec force",0,"Risque d'aggraver une lésion, voire une rupture du globe."],["Palper la PIO à travers la paupière",0,"Interdit sur un œil très douloureux."]]},
  {k:"q", q:"Où se fait le bloc ?", o:[["Sur la branche du nerf palpable sur l'arcade zygomatique",1,"Oui."],["Au canthus médial",0,"Non."],["Dans le foramen infraorbitaire",0,"C'est un bloc sensitif de la face."]]},
  {k:"q", q:"Le bloc auriculopalpébral :", o:[["Ne bloque que la motricité de la paupière supérieure : ajouter de la tétracaïne topique",1,"La sensibilité n'est pas modifiée."],["Anesthésie toute la cornée",0,"Non : bloc moteur seulement."]]},
  {k:"q", q:"La fluorescéine prend sur une zone de la cornée :", o:[["Perte d'épithélium (ulcère cornéen)",1,"Oui."],["Œil sec",0,"Le test de Schirmer évalue les larmes."],["Uvéite",0,"La fluorescéine montre la perte d'épithélium."]]},
  {k:"q", q:"Aiguille et volume du bloc ?", o:[["25-26 G, 1 à 2 mL, main appuyée contre la tête",1,"Oui."],["18 G, 10 mL",0,"Trop gros, trop de volume."],["Aucune aiguille : bloc topique",0,"Non."]]}
 ]},
 {t:"Réflexes et nerfs crâniens", c:"L'examinateur vous demande de tester les réflexes oculaires.", st:[
  {k:"q", q:"La réaction à la menace teste :", o:[["NC II (vision) et NC VII (clignement)",1,"Oui."],["NC II et NC III",0,"C'est le réflexe pupillaire."],["NC V seulement",0,"Non."]]},
  {k:"q", q:"Précaution pour la menace :", o:[["Couvrir l'autre œil et ne pas créer de courant d'air",1,"Oui."],["Toucher les cils",0,"C'est le réflexe palpébral."]]},
  {k:"q", q:"Avant le réflexe pupillaire, vous notez des pupilles de tailles différentes. C'est :", o:[["Une anisocorie : déterminer quelle pupille est anormale",1,"Oui."],["Normal chez le cheval",0,"Non."]]},
  {k:"q", q:"Lumière dans l'œil gauche : la pupille droite se contracte aussi. C'est :", o:[["Le réflexe consensuel (indirect), normal",1,"Les deux pupilles se contractent normalement."],["Anormal",0,"Non."]]},
  {k:"q", q:"Procidence de la 3e paupière avec léger énophtalmos et myosis :", o:[["Syndrome de Horner",1,"Oui."],["Glaucome",0,"Non."],["Ulcère",0,"Non."]]}
 ]},
 {t:"Utiliser l'ophtalmoscope direct", c:"Montrez comment examiner la rétine et décrivez ce que vous voyez.", st:[
  {k:"q", q:"Réglage de départ pour la rétine :", o:[["−3 à −4 (rouge)",1,"Puis vers les valeurs positives pour les structures antérieures."],["+10 (noir)",0,"C'est pour la cornée."],["0 uniquement",0,"Insuffisant."]]},
  {k:"q", q:"Où se trouve le disque optique ?", o:[["Dans la zone non tapétale, juste sous la jonction tapétale",1,"Oui."],["Au centre du tapis",0,"Non."],["Tout en haut de la rétine",0,"Non."]]},
  {k:"q", q:"Petits points sombres sur le tapis :", o:[["Étoiles de Winslow (vaisseaux choroïdiens)",1,"Normales."],["Hémorragies",0,"Non."],["Lésions de choriorétinite",0,"Non."]]},
  {k:"q", q:"Test de Schirmer normal chez le cheval :", o:[["≥ 15 mm en 60 s",1,"Oui."],["≥ 5 mm en 60 s",0,"Trop bas."],["Il ne se fait pas chez le cheval",0,"Si."]]}
 ]}
]},

/* ===================================================================== 7 */
{id:"abdo", st:2, n:7, t:"Abdominocentèse", s:"Item vii · 11 pts", col:"linear-gradient(135deg,#c62828,#ef5350)", gal:"proc_7",
src:"CPE_chevaux_Procedures_FR.pdf, p. 34-36",
fiche:[
 {h:"Ce que la grille demande (11 pts)", l:["**Site** : point le plus déclive, **2-3 cm à droite** de la ligne blanche, caudal au xiphoïde (1 pt).","**Tubes** : EDTA violet (cytologie, protéines) ; tube stérile (culture) (2 pts).","**Aiguille ou canule** : 18 G 1,5 po, ou canule à trayon (2 pts).","**Préparation** : tonte 10 × 10 cm, préparation aseptique en 3 temps (1 pt) ; **gants stériles** (1 pt).","**Position** de l'aiguille (1 pt).","**Complications** : entérocentèse, contamination sanguine, hématome (2 pts).","**Liquide normal** : clair, jaune paille, séreux, ne coagule pas (1 pt)."]},
 {h:"Indications", l:["Bilan de **colique**, **perte de poids** ou **fièvre**.","En colique aiguë : **seulement après l'examen physique et l'examen rectal**."]},
 {h:"Matériel", tb:{c:["Méthode","Matériel","Avantage"],r:[["Canule à trayon","Mépivacaïne 2 % (2 mL, seringue 3 mL, aiguille 23-25 G) ; lame de scalpel no 15 ; canule à trayon bovine","Moins de risque d'entérocentèse"],["Aiguille","Aiguille 18 G, 3,75 cm (1,5 po)","Plus rapide ; moins de saignement cutané et de contamination"]]}},
 {l:["Préparation du site : tondeuse, gaze, alcool, chlorhexidine, **gants stériles**.","Tubes : **EDTA (violet)** pour la cytologie et les protéines ; **tube stérile** pour protéines et **culture** si liquide trouble."]},
 {h:"Technique", ol:["Contention : **tord-nez**, de préférence dans un **travail**, et **sédation**.","Site : partie la plus **déclive**, caudale au **xiphoïde**, **2-3 cm à droite** de la ligne médiane (éviter la ligne blanche, les veines superficielles et la rate à gauche). L'échographie peut guider.","**Tondre 10 × 10 cm**, préparation aseptique en 3 temps (alcool / chlorhexidine), **gants stériles**.","Se placer sur le côté, à hauteur de l'épaule, accroupi ; **ne jamais mettre la tête sous l'abdomen**.","**Canule** : bulle d'anesthésique, incision punctiforme à la lame no 15 (≈ 1 cm), puis pousser la canule d'un coup bref et sec.","**Aiguille** : la pousser à travers la paroi ; tourner, retirer légèrement ou faire tourner l'embase.","Pas de liquide : **2e aiguille** à quelques cm (laisser la 1re en place) ; ne pas aspirer à la seringue (l'omentum bouche l'aiguille).","Recueillir par **gravité** dans l'EDTA (secouer le tube pour ne pas trop remplir) ± tube stérile si trouble."]},
 {n:"Liquide péritonéal normal : clair, jaune paille, séreux, ne coagule pas.", k:"ok"},
 {h:"Couleurs de tubes à connaître", tb:{c:["Bouchon","Additif","Usage"],r:[["Violet / lavande","EDTA","Cytologie, protéines totales, NFS"],["Rouge","Sec","Biochimie, électrolytes, sérologie (Coggins)"],["Gris","Fluorure de sodium","Lactate, glucose"],["Jaune","Gel séparateur","Biochimie de routine, sérologie virale"],["Rose","EDTA (transfusion)","Épreuve de compatibilité"],["Vert","Héparine de lithium","Plasma, gaz sanguins, chromosomes"],["Bleu","Citrate de sodium","Profil de coagulation"]]}}
],
cases:[
 {t:"Colique : décrire l'abdominocentèse", c:"Cheval en colique modérée. Examen physique et rectal faits. L'examinateur vous demande de décrire l'abdominocentèse.", st:[
  {k:"q", q:"Où ponctionnez-vous ?", o:[["Point le plus déclive, caudal au xiphoïde, 2-3 cm à droite de la ligne médiane",1,"Oui."],["Sur la ligne blanche",0,"À éviter."],["Flanc gauche",0,"Risque de ponctionner la rate."]]},
  {k:"o", q:"Remettez les étapes dans l'ordre.", o:["Contention (tord-nez, travail) et sédation","Tondre 10 × 10 cm","Préparation aseptique en 3 temps","Gants stériles","Introduire l'aiguille 18 G 1,5 po","Recueillir par gravité dans l'EDTA"], e:"Contention → préparation du site → asepsie → geste."},
  {k:"m", q:"Quels tubes préparez-vous ? (cochez tout)", o:[["EDTA violet (cytologie, protéines)",1],["Tube stérile pour culture si liquide trouble",1],["Citrate bleu",0],["Fluorure gris",0]], e:"Selon la grille : EDTA et tube stérile."},
  {k:"q", q:"Aucun liquide ne sort.", o:[["Placer une 2e aiguille à quelques cm en laissant la 1re",1,"La décompression par la 2e aiguille fait souvent couler la 1re."],["Aspirer fort à la seringue",0,"Échoue souvent : l'omentum obstrue l'aiguille."],["Abandonner",0,"Tourner ou repositionner d'abord."]]},
  {k:"q", q:"Le liquide est clair, jaune paille, ne coagule pas :", o:[["Normal",1,"Oui."],["Hémorragique",0,"Non."],["Septique",0,"Non."]]},
  {k:"m", q:"Complications possibles (cochez tout)", o:[["Entérocentèse",1],["Contamination sanguine",1],["Hématome",1],["Fourbure",0]], e:"La canule réduit le risque d'entérocentèse."}
 ]},
 {t:"Choisir la méthode", c:"Vous hésitez entre aiguille et canule à trayon.", st:[
  {k:"q", q:"Avantage de la canule à trayon ?", o:[["Moins de risque d'entérocentèse",1,"Oui."],["Plus rapide",0,"C'est l'avantage de l'aiguille."],["Pas besoin d'asepsie",0,"Toujours une asepsie stricte."]]},
  {k:"q", q:"Avec une canule, avant de l'introduire vous faites :", o:[["Une bulle de mépivacaïne 2 % et une incision punctiforme à la lame no 15",1,"Oui."],["Rien de particulier",0,"La canule mousse ne traverse pas la peau seule."]]},
  {k:"q", q:"Où vous placez-vous ?", o:[["Sur le côté, accroupi, sans jamais mettre la tête sous l'abdomen",1,"Sécurité avant tout."],["Directement sous le ventre, à genoux",0,"Dangereux."],["Derrière le cheval",0,"Dangereux."]]},
  {k:"q", q:"Pour le lactate du liquide péritonéal, quel tube ?", o:[["Gris (fluorure de sodium)",1,"Oui."],["Bleu (citrate)",0,"Coagulation."],["Vert (héparine)",0,"Gaz sanguins, plasma."]]}
 ]}
]},

/* ===================================================================== 8 */
{id:"ident", st:2, n:8, t:"Identification du cheval et prélèvements sanguins", s:"Item viii · 15 pts · outil « quel tube ? »", col:"linear-gradient(135deg,#546e7a,#90a4ae)", gal:"proc_8", tool:"tubes",
src:"CPE_chevaux_Procedures_FR.pdf, p. 36-38",
fiche:[
 {h:"Ce que la grille demande (15 pts)", l:["**Signalement** : race, âge, sexe, robe (6 pts).","**Marques, épis (rosettes), cicatrices** dans l'ordre : tête → lèvres → gauche → arrière → droite (6 pts).","**Tatouage, marquage au fer, micropuce** (3 pts)."]},
 {h:"Usages", l:["Test de l'**anémie infectieuse équine** (AIE, test de Coggins).","Examen d'**assurance**.","**Certificats de santé** pour le transport (interétatiques / interprovinciaux)."]},
 {h:"Méthode de description", ol:["Signalement : **race, âge, sexe** (étalon, hongre, jument), **robe**.","**Tête** : marques blanches (étoile, liste…), épis.","**Lèvres** : marques, tatouage de la lèvre supérieure (chevaux de course).","Côté **gauche** : encolure, corps, membres (balzanes), cicatrices, épis.","**Arrière** : membres postérieurs, cicatrices.","Côté **droit** : idem.","Identifiants permanents : **tatouage, fer, micropuce** (lecteur)."]},
 {h:"Prélèvement sanguin : aiguilles et tubes", tb:{c:["Analyse","Tube"],r:[["Numération formule sanguine (NFS)","EDTA · lavande / violet"],["Biochimie sérique","Rouge (sérum) ou vert héparine (plasma)"],["Test AIE (Coggins)","Rouge · tube sec (sérum)"]]}},
 {l:["Aiguille : **18-20 G, 1 à 1,5 po**, à la jugulaire.","Voir aussi les 7 couleurs de tubes dans la rubrique Abdominocentèse."]}
],
cases:[
 {t:"Certificat AIE (Coggins)", c:"Un client a besoin d'un test de Coggins pour faire voyager sa jument.", st:[
  {k:"q", q:"Quel tube pour le test AIE ?", o:[["Rouge, tube sec (sérum)",1,"Oui."],["Lavande EDTA",0,"Pour la NFS."],["Bleu citrate",0,"Pour la coagulation."]]},
  {k:"q", q:"Quelle aiguille ?", o:[["18-20 G, 1 à 1,5 po",1,"Oui."],["25 G, 5/8 po",0,"Trop fine : hémolyse, lenteur."],["14 G, 3 po",0,"Inutile."]]},
  {k:"o", q:"Remettez l'ordre de description des marques.", o:["Tête","Lèvres","Côté gauche","Arrière","Côté droit"], e:"Ordre du document : tête - lèvres - gauche - arrière - droite."},
  {k:"m", q:"Qu'est-ce qui fait partie du signalement ? (cochez tout)", o:[["Race",1],["Âge",1],["Sexe",1],["Robe",1],["Poids exact au kilo",0]], e:"Race, âge, sexe, robe = 6 points."},
  {k:"m", q:"Identifiants permanents à rechercher (cochez tout)", o:[["Micropuce",1],["Tatouage (lèvre)",1],["Marquage au fer",1],["Licol",0]], e:"3 points pour tatouage, fer, micropuce."}
 ]},
 {t:"Bilan sanguin complet", c:"Vous voulez une NFS et une biochimie sur un cheval qui maigrit.", st:[
  {k:"q", q:"NFS :", o:[["Tube EDTA lavande",1,"Oui."],["Tube rouge",0,"Sérum : biochimie."],["Tube gris",0,"Glucose, lactate."]]},
  {k:"q", q:"Biochimie sérique :", o:[["Tube rouge (sérum) ou vert héparine (plasma)",1,"Oui."],["Tube bleu",0,"Coagulation."],["Tube rose",0,"Compatibilité transfusionnelle."]]},
  {k:"q", q:"Profil de coagulation :", o:[["Bleu (citrate de sodium)",1,"Oui."],["Lavande",0,"Non."],["Jaune",0,"Non."]]},
  {k:"q", q:"Gaz sanguins :", o:[["Vert (héparine de lithium)",1,"Oui."],["Rouge",0,"Non."],["Gris",0,"Non."]]}
 ]}
]}
);
