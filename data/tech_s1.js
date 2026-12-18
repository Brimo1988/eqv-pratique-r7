/* Techniques — Station 1 (évaluation clinique + conseils d'élevage). Source : CPE_Cheval_Station1_Evaluation_clinique_FR_2026.pdf */
window.TECH = window.TECH || [];
window.TECH.push(

/* ===================================================================== contention */
{id:"contention", st:1, n:1, t:"Attraper et contenir le cheval", s:"Licol, sécurité, nœud de queue", col:"linear-gradient(135deg,#1565c0,#64b5f6)", gal:"s1_contention",
src:"Évaluation clinique cheval, p. 16-19, 23-24",
fiche:[
 {n:"Élément éliminatoire (« dismissible event », MOA 2026) si le cheval n'est pas attrapé et mis au licol en 10 minutes. La grille accorde 5 pts pour un licol posé de façon sécuritaire (≤ 5 min ; au-delà, un assistant le pose).", k:"danger"},
 {h:"Matériel", l:["**Longe** qui s'attache au **licol**.","Utiliser un **licol plat** (répartit la pression), **pas de licol en corde** (licol éthologique) : moins sécuritaire.","Parties du licol : têtière, montants, boucle, muserolle (dessus du nez), sous-barbe, sous-gorge, anneau d'attache, mousqueton, lanière de liaison."]},
 {h:"Sécurité", l:["**Ne jamais approcher par l'arrière.** Entrer quand le cheval vous fait face ; sinon attirer son attention avec un peu de foin.","Approcher **par l'avant** pour qu'il vous voie ; rester **près de la sortie**, jamais dans un coin.","**Ne jamais enrouler la longe autour de la main.**"]},
 {h:"Mettre le licol (8 étapes)", ol:["Approcher par le **côté gauche** (les boucles sont à gauche) ; se placer entre l'encolure et l'épaule.","Passer la **longe par-dessus l'encolure**.","Prendre la **muserolle** et la glisser sur le nez.","Passer la **têtière** par-dessus la nuque, derrière les oreilles.","**Boucler** le licol.","Retirer la longe de l'encolure.","Longe dans la **main gauche** (sans l'enrouler) ; main droite près du licol, auriculaire du côté du cheval.","**Confier la longe à l'assistant. Ne pas attacher le cheval.**"]},
 {h:"Cheval d'aplomb et nœud de queue", l:["Demander à l'assistant de placer le cheval **d'aplomb** : membres perpendiculaires au sol, posture neutre.","Pour évaluer les postérieurs : **nouer la queue**."]},
 {ol:["Repérer l'extrémité du coccyx.","Juste en dessous : torsader les crins dans le sens **antihoraire**.","Tenir la queue de la main gauche, passer la main droite sous la queue.","Passer la main droite en travers de la queue.","Saisir l'extrémité de la queue.","Tirer l'extrémité à travers la boucle."]}
],
cases:[
 {t:"Cheval de dos dans son box", c:"Vous entrez dans la station : le cheval est au fond du box, la croupe tournée vers la porte.", st:[
  {k:"q", q:"Que faites-vous ?", o:[["Attirer son attention avec un peu de foin pour qu'il vous fasse face",1,"On n'entre que lorsque le cheval fait face."],["Entrer et passer derrière lui pour atteindre la tête",0,"Ne jamais approcher par l'arrière."],["Lui taper sur la croupe pour qu'il se retourne",0,"Risque de ruade."]]},
  {k:"q", q:"Où vous tenez-vous dans le box ?", o:[["Près de la sortie",1,"Oui."],["Dans un coin pour le bloquer",0,"Jamais dans un coin."]]},
  {k:"q", q:"Par quel côté approchez-vous pour mettre le licol ?", o:[["Le côté gauche, entre encolure et épaule",1,"Les boucles sont à gauche."],["Par l'avant, face à la tête",0,"On approche par l'avant pour être vu, mais on se place à gauche pour poser le licol."],["Le côté droit",0,"Les boucles sont à gauche."]]},
  {k:"o", q:"Remettez la pose du licol dans l'ordre.", o:["Longe par-dessus l'encolure","Muserolle sur le nez","Têtière derrière les oreilles","Boucler le licol","Retirer la longe de l'encolure","Confier la longe à l'assistant"], e:"La longe sur l'encolure garde le contrôle pendant la pose."}
 ]},
 {t:"Erreurs de sécurité", c:"L'examinateur observe votre manière de tenir le cheval.", st:[
  {k:"q", q:"Vous avez enroulé la longe autour de la main pour mieux tenir.", o:[["Dangereux : ne jamais enrouler la longe",1,"Si le cheval tire, la main est prise."],["Correct, c'est plus solide",0,"Faute de sécurité."]]},
  {k:"q", q:"Quel licol choisissez-vous ?", o:[["Licol plat",1,"Répartit mieux la pression."],["Licol en corde (éthologique)",0,"Moins sécuritaire selon le document."]]},
  {k:"q", q:"Pendant l'examen, le cheval doit être :", o:[["Tenu par l'assistant, jamais attaché",1,"Oui."],["Attaché court à l'anneau du box",0,"Ne pas attacher le cheval."]]},
  {k:"q", q:"Délai maximal pour attraper et mettre le licol avant élimination ?", o:[["10 minutes",1,"Dismissible event (MOA 2026). Visez moins de 5 min pour les points."],["30 minutes",0,"Non."],["Aucune limite",0,"Non."]]}
 ]}
]},

/* ===================================================================== anamnese */
{id:"anamnese", st:1, n:2, t:"Anamnèse, examen à distance, douleur et stress", s:"Questions, grimace, niveau de PAS", col:"linear-gradient(135deg,#6a3fc1,#9575cd)", gal:"s1_distance", diag:"st1",
src:"Évaluation clinique cheval, p. 4, 20-29",
fiche:[
 {h:"Gérer ses 45 minutes (suggestion)", tb:{c:["Étape","Temps"],r:[["Attraper + licol","10 min max"],["Anamnèse","5 min"],["Examen à distance","5 min"],["Examen physique complet","13 min"],["Problèmes · DDx · examens · interprétation","6 min"],["Dx · traitement · pronostic · prévention · communication","6 min"]]}},
 {l:["Pièges : trop de temps sur l'anamnèse ou à distance, oublier un côté, **ne pas verbaliser**, longe enroulée.","Phrase de clôture : « En résumé, ce cheval présente… Mes diagnostics différentiels sont… Je propose… Le pronostic est… Pour prévenir, je recommande… Avez-vous des questions ? »"]},
 {h:"Questions d'anamnèse (et pourquoi)", l:["**Motif** de consultation ; **depuis quand** (aigu / chronique) ; déjà survenu ? lien avec activité, saison, changement de régie.","**Traitements** donnés, efficacité ; médicaments (lequel, dose, quand).","**Autres animaux atteints ou morts** : gravité, contagiosité ; un cadavre aide (nécropsie).","**Utilisation** du cheval, programme d'entraînement.","**Vermifugation, vaccination, parage/ferrure**.","**Transports** (fréquence, distance) : troubles respiratoires et digestifs ; maladies régionales ou exotiques.","**Comportement** changé (douleur).","**Alimentation** : pâturage, foin, grain (plantes toxiques, cantharides dans la luzerne) ; **appétit** ; changement d'alimentation (ulcères, coliques, fourbure).","**Tic** (à l'appui, rongeur) : usure dentaire, coliques.","**Eau** : abreuvoir ou seau, chauffe-eau l'hiver (eau gelée → impaction).","**Logement** : seul, en groupe, autres espèces ; **nouvel arrivant**, compétition (gourme, influenza, EHV)."]},
 {h:"Examen à distance (5 min)", l:["Regarder de **face, des deux côtés et de derrière**.","Posture, comportement, conformation, symétrie, **signes de douleur**.","**État corporel** (idéal ≈ 5/9, Henneke).","**Respiration** : fréquence, effort, éternuements, toux, jetage.","Pelage, tuméfactions, **atrophie musculaire**, plaies.","Confirmer le **sexe** (étalon / hongre)."]},
 {h:"Langage corporel", l:["Oreilles en avant, pointes rapprochées : attention. Sur le côté, pointes écartées : **détendu**. **Plaquées en arrière**, rigides : irrité, intention agressive.","**Triangulation et rides** au-dessus de l'œil : anxiété.","Menton « en coupe », bouche tendue, museau aplati, lèvre inférieure contractée : tension."]},
 {h:"Échelle de grimace du cheval (Horse Grimace Scale)", p:"6 unités d'action faciale, chacune notée **0 (absent), 1 (modéré), 2 (net)** → **score sur 12** (Dalla Costa 2014)."},
 {l:["**Oreilles** tenues raides vers l'arrière","**Yeux** partiellement ou complètement fermés","**Tension au-dessus de l'œil** (os proéminent)","**Muscles masticateurs** (joues) proéminents","**Bouche** crispée, lèvre inférieure tombante","**Naseaux** tendus, profil aplati"]},
 {h:"Niveau de peur, anxiété et stress (PAS)", tb:{c:["Niveau","Signes","Conduite"],r:[["Faible ou absent","Muscles détendus, d'aplomb, yeux doux, oreilles en avant ou de côté, « attention sans tension »","ALLEZ"],["Modéré","Se fige, s'agite, attention fixée, arc-bouté, muscles tendus, arrache la nourriture","PRUDENCE"],["Élevé","Fuite, immobilisation (freeze), combat ; refuse la nourriture ; ne tolère ni manipulation ni procédure","ARRÊT"]]}}
],
cases:[
 {t:"Colique depuis ce matin", c:"Le propriétaire appelle pour un hongre de 12 ans qui se roule depuis ce matin. Vous avez 5 minutes d'anamnèse.", st:[
  {k:"m", q:"Quelles questions sont prioritaires ? (cochez tout)", o:[["Depuis quand et évolution",1],["Changement récent d'alimentation",1],["Accès à l'eau (gelée ? abreuvoir défectueux ?)",1],["Médicaments déjà donnés (lequel, dose, quand)",1],["Couleur préférée du propriétaire",0]], e:"Durée, alimentation, eau et traitements orientent le diagnostic et l'interprétation de l'examen."},
  {k:"q", q:"Pourquoi demander les médicaments déjà donnés ?", o:[["Un AINS peut masquer la douleur et modifier l'examen",1,"Oui."],["Pour la facture",0,"Non."]]},
  {k:"q", q:"Combien de temps consacrer à l'anamnèse ?", o:[["Environ 5 min, questions ciblées",1,"Des points sont retirés pour une série interminable de questions non ciblées."],["15 min pour ne rien oublier",0,"Trop long."]]},
  {k:"q", q:"L'eau est fournie dans un seau dehors, en janvier, sans chauffe-eau. Vous pensez à :", o:[["Baisse de consommation → colique d'impaction",1,"Oui."],["Coup de chaleur",0,"Non."]]}
 ]},
 {t:"Évaluer la douleur à distance", c:"Une jument opérée hier : oreilles raides vers l'arrière (net), yeux mi-clos (modéré), tension au-dessus de l'œil (modéré), joues normales, bouche crispée (net), naseaux normaux.", st:[
  {k:"q", q:"Score de grimace ?", o:[["6 / 12",1,"2 + 1 + 1 + 0 + 2 + 0 = 6."],["4 / 12",0,"Recompter : net = 2, modéré = 1."],["10 / 12",0,"Trop élevé."]]},
  {k:"q", q:"Combien d'unités compte l'échelle ?", o:[["6, notées 0 à 2",1,"Score total sur 12."],["4, notées 0 à 3",0,"Non."]]},
  {k:"q", q:"Oreilles plaquées en arrière et rigides, sans contexte de douleur, signifient plutôt :", o:[["Irritation, intention agressive",1,"Prudence."],["Cheval détendu",0,"Détendu = oreilles de côté, pointes écartées."]]}
 ]},
 {t:"Niveau de PAS avant l'examen", c:"Le cheval se fige, regarde fixement la porte, muscles du visage tendus, poids sur l'arrière ; il arrache la carotte de votre main.", st:[
  {k:"q", q:"Niveau de PAS ?", o:[["Modéré : PRUDENCE",1,"Signes modérés."],["Faible : ALLEZ",0,"Il n'est pas détendu."],["Élevé : ARRÊT",0,"Il mange encore et ne fuit pas."]]},
  {k:"q", q:"Conduite ?", o:[["Ralentir, manipulations douces, adapter l'ordre de l'examen",1,"Adapter l'examen au niveau de PAS."],["Forcer pour finir dans les temps",0,"Le PAS monterait."],["Abandonner l'examen",0,"Réservé au niveau élevé."]]},
  {k:"m", q:"Signes d'un niveau ÉLEVÉ (cochez tout)", o:[["Fuite ou combat",1],["Refuse toute nourriture",1],["Immobilisation (freeze)",1],["Oreilles de côté, yeux doux",0]], e:"Oreilles de côté et yeux doux = niveau faible."}
 ]}
]},

/* ===================================================================== examen */
{id:"examen", st:1, n:3, t:"Examen physique complet", s:"Circuit, état corporel, valeurs normales, calculateur de poids", col:"linear-gradient(135deg,#0d47a1,#1e88e5)", gal:["s1_etat_corporel","s1_mesures","s1_tete","s1_coeur","s1_poumons","s1_digestif","s1_musculo"], tool:"poids", diag:"circuit",
src:"Évaluation clinique cheval, p. 30-54",
fiche:[
 {h:"Le circuit (toujours le même)", ol:["**Tête** côté gauche : muqueuses, TRC, nœuds lymphatiques, pouls facial, œil gauche.","**Encolure** : jugulaire, trachée, pli de peau.","**Garrot, scapula, dos**.","**Antérieur gauche** (+ face médiale de l'antérieur droit).","**Cœur gauche** : foyers P, A, M.","**Poumons gauche**.","**Abdomen gauche** (2 quadrants).","**Postérieur gauche** (+ face médiale du postérieur droit).","**Température** (sur le côté de la croupe, jamais derrière).","**Postérieur droit** → **abdomen droit** (valve iléo-cæcale) → **poumons droit** → **cœur droit** (T) → **antérieur droit** → **œil droit**."]},
 {n:"Une main sur le cheval, rester près de l'épaule ou de la hanche, jamais directement derrière. Verbaliser chaque observation."},
 {h:"Valeurs normales du cheval adulte", tb:{c:["Paramètre","Normale"],r:[["Température","Jument 37,3-38,2 °C · étalon 37,2-38,1 °C · BHS 37,5-38,5 °C · fièvre > 38,5 °C"],["Fréquence cardiaque","28-44 bpm"],["Fréquence respiratoire","8-16/min (souvent 10-14)"],["TRC","< 2 s"],["Muqueuses","roses, humides"],["Borborygmes","présents dans les 4 quadrants (≥ 1 min chacun)"],["État corporel","≈ 5/9 (Henneke)"],["Poids","ruban ou PT² × L ÷ 11 880"]]}},
 {n:"Mémo : « 28-44 / 8-16 / 38 » = FC, FR et température autour de 38. Pouls digital bondissant + chaleur du sabot : penser fourbure ou abcès.", k:"ok"},
 {h:"État corporel de Henneke (1-9)", l:["Palper **6 régions** : encolure, garrot, milieu des côtes, derrière l'épaule, ligne du dos (sillon), base de la queue.","**1** émacié : apophyses, côtes, hanches proéminentes, aucune graisse.","**3** maigre : côtes facilement visibles, base de la queue proéminente.","**5** modéré : **dos plat, côtes non visibles mais facilement palpables**, encolure et épaules fondues dans le corps.","**7** charnu : sillon possible, côtes palpables individuellement mais espaces comblés de graisse.","**9** extrêmement gras : sillon évident, graisse en plaques, cuisses qui se touchent, flanc comblé."]},
 {h:"Poids au ruban barymétrique", l:["Extrémité « zéro » dans la main gauche ; lancer le ruban juste derrière le garrot, récupérer sous le ventre.","Boucle ajustée (passage de sangle) ; lire le poids.","**Formule (Carroll et Huntington)** : poids (kg) = périmètre thoracique² (cm) × longueur du corps (cm) ÷ 11 880."]},
 {h:"Tête", l:["Symétrie (yeux, naseaux, oreilles), sécrétions ; **flux d'air** dans les deux naseaux, odeur.","Muqueuses roses, humides ; **TRC < 2 s**.","Percussion des **sinus** si indiqué (bouche ouverte, tenir la langue).","Nœuds **intermandibulaires** ; **rétropharyngés** à deux mains (gourme !).","Nuque : douleur (bursite nucale) ; yeux ; oreilles (plaques auriculaires : se voient, inutile de palper)."]},
 {h:"Pouls", l:["**Artère faciale** : face ventrale de la mandibule, comprimer contre la face médiale.","**Artère faciale transverse** : dépression ≈ 2,5 cm caudale au canthus latéral, sous l'arcade zygomatique.","Pouls aussi au tiers ventral de l'encolure."]},
 {h:"Encolure, dos et membres", l:["Encolure : ligament nucal (**cou cresté** : SME, DPIP) ; **pli de peau** (retour lent = déshydratation) ; larynx ; trachée (anneaux, auscultation) ; **remplissage jugulaire** (perfusion, hydratation).","Garrot, scapula, musculature épaxiale.","Membres : glisser les deux mains (chaleur, tuméfaction), **pouls digital** (bondissant = inflammation, fourbure), seimes ; au postérieur : grasset, jambe, jarret, canon, boulet, paturon."]},
 {h:"Cœur, poumons, abdomen", l:["Cœur : P 3e, A 4e, M 5e EIC à gauche ; T 3e-4e EIC à droite ; stéthoscope sous le triceps.","Poumons : bord caudoventral 17e EIC (tuber coxae) → 11e EIC (pointe de l'épaule) → olécrâne ; 2-3 cycles par site ; sac si plainte respiratoire.","Abdomen : 4 quadrants, ≥ 1 min chacun. Gauche : dorsal (intestin grêle, petit côlon), ventral (côlon ventral gauche). Droit : dorsal (base du cæcum, **valve iléo-cæcale** = « chasse d'eau » 1-3/min), ventral (côlon ventral droit)."]},
 {h:"Température", l:["Sur le côté, jamais derrière ; base de la queue main droite, puis tenir la queue.","Index guide le thermomètre lubrifié vers l'anus, incliné vers la paroi rectale.","Faible stress : palper doucement latéralement à la base de la queue, le cheval lève la queue."]}
],
cases:[
 {t:"Interpréter les mesures", c:"Hongre de 9 ans, abattu : T 39,4 °C, FC 60 bpm, FR 28/min, TRC 3 s, muqueuses rouge brique, pli de peau lent.", st:[
  {k:"q", q:"Température de 39,4 °C :", o:[["Fièvre (> 38,5 °C)",1,"Oui."],["Normale",0,"La limite haute est 38,5 °C."],["Hypothermie",0,"Non."]]},
  {k:"q", q:"FC 60 bpm :", o:[["Tachycardie (normale 28-44)",1,"Oui."],["Normale",0,"Non."]]},
  {k:"q", q:"TRC 3 s et pli de peau lent :", o:[["Déshydratation, perfusion diminuée",1,"TRC normal < 2 s."],["Normal",0,"Non."],["Surcharge liquidienne",0,"Non."]]},
  {k:"q", q:"FR 28/min :", o:[["Tachypnée (normale 8-16)",1,"Oui."],["Normale",0,"Non."]]},
  {k:"m", q:"Examens complémentaires raisonnables à demander (cochez tout)", o:[["NFS (tube EDTA)",1],["Biochimie",1],["Lactate",1],["Radiographie du crâne d'emblée",0]], e:"Bilan raisonnable et ciblé ; l'imagerie se décide selon l'orientation."}
 ]},
 {t:"Note d'état corporel", c:"Jument de selle : dos plat, côtes non visibles mais facilement palpables, graisse de la base de la queue qui devient spongieuse, encolure et épaules qui se fondent dans le corps.", st:[
  {k:"q", q:"Note de Henneke ?", o:[["5 / 9",1,"Description du 5 (modéré)."],["3 / 9",0,"Côtes facilement visibles à 3."],["8 / 9",0,"Côtes difficiles à palper à 8."]]},
  {k:"m", q:"Les 6 régions palpées (cochez tout)", o:[["Encolure",1],["Garrot",1],["Milieu des côtes",1],["Derrière l'épaule",1],["Ligne du dos",1],["Base de la queue",1],["Sabot",0]], e:"Six régions de Henneke."},
  {k:"q", q:"Périmètre thoracique 190 cm, longueur 160 cm. Poids estimé ?", o:[["≈ 486 kg",1,"190² × 160 ÷ 11 880 = 486 kg."],["≈ 390 kg",0,"Refaire le calcul."],["≈ 620 kg",0,"Refaire le calcul."]]}
 ]},
 {t:"Suivre le circuit", c:"L'examinateur note si vous oubliez un côté.", st:[
  {k:"o", q:"Remettez le début du circuit (côté gauche) dans l'ordre.", o:["Tête et œil gauche","Encolure","Garrot, scapula, dos","Antérieur gauche","Cœur gauche","Poumons gauche","Abdomen gauche","Postérieur gauche"], e:"Puis température, et tout le côté droit dans l'ordre inverse."},
  {k:"q", q:"Où prenez-vous la température ?", o:[["Placé sur le côté de la croupe, jamais directement derrière",1,"Oui."],["Debout derrière le cheval",0,"Danger de ruade."]]},
  {k:"q", q:"Vous entendez une « chasse d'eau » 2 fois par minute dans le quadrant dorsal droit :", o:[["Valve iléo-cæcale, normale",1,"1 à 3/min."],["Signe de colique grave",0,"Non, c'est normal."]]},
  {k:"q", q:"Pouls digital bondissant et sabot chaud :", o:[["Penser fourbure ou abcès de pied",1,"Oui."],["Normal après l'exercice",0,"Le pouls digital normal est difficile à percevoir."]]},
  {k:"q", q:"Où palper le pouls facial transverse ?", o:[["≈ 2,5 cm caudal au canthus latéral, sous l'arcade zygomatique",1,"Oui."],["Sous l'oreille",0,"Non."],["Au bord du naseau",0,"Non."]]}
 ]},
 {t:"Plainte respiratoire et ganglions", c:"Yearling arrivé il y a 10 jours, fièvre, jetage nasal purulent bilatéral, gonflement sous la gorge.", st:[
  {k:"q", q:"Quels nœuds lymphatiques palpez-vous à deux mains ?", o:[["Rétropharyngés (et intermandibulaires)",1,"Penser gourme."],["Préscapulaires seulement",0,"Insuffisant."]]},
  {k:"q", q:"Diagnostic le plus probable ?", o:[["Gourme (Streptococcus equi)",1,"Nouvel arrivant, fièvre, jetage, adénopathie."],["Asthme équin sévère",0,"Pas de fièvre ni d'adénopathie."],["Fourbure",0,"Non."]]},
  {k:"q", q:"Mesure de prévention immédiate :", o:[["Isoler le cheval et appliquer la biosécurité",1,"Maladie contagieuse."],["Vacciner tout de suite le cheval malade",0,"La vaccination ne contrôle pas une épidémie."]]}
 ]}
]},

/* ===================================================================== alimentation */
{id:"alim", st:1, n:4, t:"Alimentation, juments et poulains, logement", s:"Conseils d'élevage · calculateur de ration", col:"linear-gradient(135deg,#2e7d32,#81c784)", tool:"ration",
src:"Évaluation clinique cheval, p. 5-8",
fiche:[
 {h:"Principes", l:["**Fermentateur post-gastrique** (cæcum, côlon) : la protéine microbienne du gros intestin est peu utilisée → la **qualité protéique (lysine)** compte.","**Pas de vésicule biliaire** → petits repas fréquents, aux mêmes heures.","**Transitions progressives** : variation d'énergie ≤ 10-15 % par semaine.","Ration totale ≈ **2 % du poids vif en matière sèche/j** (≈ 10 kg pour 500 kg) ; max ≈ 2,5 %.","**Eau** ≈ 5 L/100 kg/j (21-29 L/j pour 500 kg) ; jument en lactation 12-14 L/100 kg/j."]},
 {h:"Fourrages", l:["Idéal : herbe ou foin de graminées à volonté.","**Minimum 1,5-2 % PV en MS/j**, **jamais < 1,25 %**, même pour faire maigrir.","Fourrage **≥ 50 %** de la ration ; distribuer en continu ou en le plus de repas possible.","Luzerne pas seule (trop riche en Ca, protéines, énergie).","Propre, sec, sans poussière ni moisissure. **Mélilot moisi** → dicoumarol → hémorragies. **Fétuque à endophyte** → agalactie, gestation prolongée, placenta épaissi.","SME, DPIP (Cushing) ou fourbure : foin pauvre en glucides non structuraux (trempé), pâturage restreint.","**Asthme équin sévère** : foin trempé ou étuvé, litière peu poussiéreuse."]},
 {h:"Céréales et matières grasses", l:["La plupart des chevaux de loisir n'ont **pas besoin** de céréales.","Concentrés **≤ 50 %** (idéalement 20-30 %) ; au-delà de 30 % : bactéries Gram −, selles molles, risque de colique et de fourbure.","Exemple : 450 kg à 2 % PV (9 kg/j) → 6,5-7 kg de foin + 2-3 kg de concentré.","Matières grasses ≈ 3-4 % d'une ration normale, jusqu'à 10 % (introduire progressivement) ; oméga-3 possibles."]},
 {h:"Minéraux, protéines, carences", l:["Ca:P **≥ 1:1**, idéal **≈ 1,5:1** (jusqu'à 3:1 si P suffisant). Sel à volonté.","Protéines brutes : adulte 8-10 % · croissance 14-16 % · fin de gestation 10-11 % · lactation 12-14 %.","Cu : OCD, os. Mg : nervosité. Fe : anémie (rare). **Se** : myopathie nutritionnelle (« muscle blanc »), sols pauvres de l'Est du Canada. Iode : goitre. **Vit. E** : EDM, maladie du motoneurone (sans herbe verte)."]},
 {h:"Poulain et jument", l:["**Règle 1-2-3** : debout ≤ 1 h, tète ≤ 2 h, méconium ≤ 3 h (placenta en 1-3 h, ne jamais tirer).","**Colostrum** dans les 6-8 h (1-2 L dans les 12 premières heures) ; absorption des IgG en chute après 12 h, quasi nulle à 24 h ; doser les **IgG à 12-24 h (> 800 mg/dL)**.","Vers 10 semaines ou au sevrage : grain + fourrage, creep feeder. **Sevrage à 4-6 mois** : 14-16 % de protéines.","Gestation ≈ 11 mois : entretien jusqu'au 5e mois, puis énergie +14 % (9e), +18 % (10e), +23 % (11e mois).","**Pic de lactation** : énergie ≈ 2 × l'entretien."]},
 {h:"Logement", l:["Bonne **ventilation** ; couchage propre et sec (nettoyé toutes les 24 h).","**Box 3,7 × 3,7 m** (12 × 12 pi) ; sol antidérapant drainé ; fenêtres protégées ; plafond haut.","**Litière ≥ 15 cm** (copeaux de pin, sciure). Éviter sable si nourri au sol (colique de sable), **noyer noir** (fourbure), cèdre frais, écales de cacao.","Aliments en contenants fermés ; désinfection ; séparer juments, poulains, sevrons des adultes.","Extérieur : abri à 3 murs ou couverture ; tolère ≈ −18 °C sans vent ni humidité, jusqu'à ≈ −40 °C avec abri et poil d'hiver ; **ombre l'été**.","Froid : **augmenter le fourrage** (chaleur de fermentation) et fournir de l'**eau non gelée**.","Pas de barbelés."]}
],
cases:[
 {t:"Cheval de loisir obèse", c:"Hongre de 500 kg, note 8/9, cou cresté, nourri au foin de luzerne à volonté et 3 kg de grain par jour. Il travaille 1 h par semaine.", st:[
  {k:"q", q:"Que faites-vous du grain ?", o:[["Le supprimer : un cheval de loisir n'en a généralement pas besoin",1,"Oui."],["Le doubler pour l'énergie",0,"Non."],["Le garder tel quel",0,"Il contribue à l'obésité."]]},
  {k:"q", q:"Quantité minimale de fourrage même pour le faire maigrir ?", o:[["Jamais moins de 1,25 % PV en MS (≈ 6,25 kg pour 500 kg)",1,"Oui."],["0,5 % PV",0,"Dangereux (ulcères, coliques, hyperlipémie)."],["Aucun minimum",0,"Non."]]},
  {k:"q", q:"Quel foin conseillez-vous ?", o:[["Foin de graminées pauvre en glucides non structuraux, trempé au besoin",1,"Indiqué en cas de SME."],["Luzerne seule",0,"Trop riche."],["Foin moisi trempé",0,"Jamais de moisissure."]]},
  {k:"q", q:"Vitesse de transition alimentaire :", o:[["Progressive : variation d'énergie ≤ 10-15 % par semaine",1,"Oui."],["Changement total en une journée",0,"Risque de colique et de fourbure."]]}
 ]},
 {t:"Poulaillage de la nuit", c:"Une jument a pouliné il y a 3 h. Le poulain est debout depuis 2 h 30 mais n'a pas encore tété.", st:[
  {k:"q", q:"Selon la règle 1-2-3, le poulain aurait dû téter :", o:[["Dans les 2 heures",1,"Debout ≤ 1 h, tète ≤ 2 h, méconium ≤ 3 h."],["Dans les 12 heures",0,"Trop tard."]]},
  {k:"q", q:"Dans quel délai le colostrum doit-il être reçu idéalement ?", o:[["6 à 8 h (1-2 L dans les 12 premières heures)",1,"L'absorption des IgG chute après 12 h."],["48 h",0,"L'absorption est quasi nulle à 24 h."]]},
  {k:"q", q:"Quand et quoi doser pour le transfert d'immunité ?", o:[["IgG à 12-24 h, cible > 800 mg/dL",1,"Oui."],["Glucose à 1 semaine",0,"Non."]]},
  {k:"q", q:"Le placenta n'est pas encore sorti à 1 h :", o:[["Attendre (normal en 1-3 h), ne jamais tirer",1,"Oui."],["Tirer fermement dessus",0,"Jamais."]]}
 ]},
 {t:"Régie d'hiver", c:"Un propriétaire garde ses chevaux dehors à −25 °C. Ils ont un abri à 3 murs et un bon poil d'hiver.", st:[
  {k:"q", q:"Que conseillez-vous pour l'alimentation ?", o:[["Augmenter le fourrage : sa fermentation produit de la chaleur",1,"Oui."],["Augmenter seulement le grain",0,"Le fourrage chauffe mieux."]]},
  {k:"q", q:"Et pour l'eau ?", o:[["Eau non gelée (chauffe-eau) pour éviter les coliques d'impaction",1,"Oui."],["La neige suffit",0,"Non."]]},
  {k:"q", q:"Un cheval asthmatique (ex-RAO) vit au box. Conseil ?", o:[["Foin trempé ou étuvé et litière peu poussiéreuse",1,"Oui."],["Foin sec en filet suspendu au-dessus de sa tête",0,"La poussière aggrave l'asthme."]]},
  {k:"q", q:"Taille de box recommandée :", o:[["3,7 × 3,7 m (12 × 12 pi)",1,"Oui."],["2 × 2 m",0,"Trop petit pour se coucher et se rouler."]]}
 ]}
]},

/* ===================================================================== vaccination */
{id:"vaccin", st:1, n:5, t:"Vaccination (AAEP)", s:"Vaccins essentiels, selon le risque, poulains", col:"linear-gradient(135deg,#ad1457,#f06292)", diag:"vaccins",
src:"Évaluation clinique cheval, p. 9-11 (AAEP)",
fiche:[
 {h:"Vaccins essentiels (core) chez l'adulte", tb:{c:["Vaccin","Primovaccination","Rappel","Jument gestante","À retenir"],r:[["Tétanos","2 doses à 4-6 sem","Annuel","4-6 sem avant la mise bas","Rappel si plaie pénétrante ou chirurgie et dernière dose > 6 mois"],["EEE / WEE","2 doses à 4-6 sem","Annuel, avant la saison des vecteurs (printemps)","4-6 sem avant la mise bas","Tous les 6 mois à envisager : < 5 ans, zones endémiques"],["Virus du Nil occidental","2 doses à 4-6 sem","Annuel, avant les vecteurs","4-6 sem avant la mise bas (si déjà vaccinée)","Jument jamais vaccinée : vacciner hors gestation"],["Rage","1 seule dose","Annuel","4-6 sem avant la mise bas ou avant la saillie","Zoonose mortelle, essentiel au Canada"]]}},
 {n:"Essentiels AAEP = tétanos, EEE/WEE, VNO, rage. Vaccins IM ; 2e dose de primovaccination 4-6 sem après la 1re (sauf rage : 1 dose).", k:"ok"},
 {h:"Vaccins selon le risque (adulte)", tb:{c:["Vaccin","Primo","Rappel","Remarques"],r:[["Influenza","Inactivé 2-3 doses à 3-4 sem · vivant IN 1 dose","Annuel ; 6 mois si exposition continue","4-6 sem avant la mise bas"],["EHV-1/4 (rhinopneumonie)","Inactivé 2-3 doses · VVM 2 doses","Annuel ; 6 mois (< 5 ans, haras, compétition)","Avortement : vaccin à 5, 7 et 9 mois de gestation. Aucun vaccin contre la forme neurologique (EHM)"],["Gourme (S. equi)","Tué : 3 doses à 3 sem · VVM IN : 2 doses à 2-3 sem","Annuel avant l'exposition","Pas pour contrôler une épidémie. Titre SeM ≥ 1:3200 : ne pas vacciner (purpura)"],["Fièvre du Potomac","2 doses à 3-4 sem","6-12 mois (3-4 mois en zone très endémique)","4-6 sem avant la mise bas"],["Botulisme","3 doses à 4 sem","Annuel","Jument non vaccinée : 1re dose à 8 mois de gestation"],["Artérite virale (AVE)","Étalon : sérologie AVANT la 1re dose","Étalon annuel, 3-4 sem avant la monte","Isoler l'étalon 3 sem ; pas chez la jument gestante"],["Rotavirus","—","—","Juments à 8, 9 et 10 mois de gestation"],["Leptospirose","2 doses à 3-4 sem","Annuel","Utilisable chez la jument gestante"],["Charbon (anthrax)","2 doses à 3-4 sem","Annuel","Pâturages endémiques ; pas en gestation ni avec antibiotiques"]]}},
 {h:"Poulains", l:["Mère **vaccinée** : commencer à **4-6 mois** (anticorps colostraux) ; 3 doses : 4-6 mois → 4-6 sem → 10-12 mois (tétanos, EEE/WEE, VNO, EHV).","Mère **non vaccinée ou inconnue** : tétanos dès **3-4 mois**, puis 4-6 sem, puis 10-12 mois.","**Rage** : âge de la 1re dose selon l'étiquette (4-6 mois) ; mère vaccinée : 2 doses à 4-6 sem d'intervalle.","Influenza inactivé : 2-3 doses à 3-4 sem dès 4-6 mois ; vivant IN : 1 dose ≥ 11 mois.","Puis rappel annuel (ou semestriel selon le risque). Sud-est des É.-U. : dose de plus d'EEE/WEE et VNO à 2-3 mois."]}
],
cases:[
 {t:"Plaie pénétrante", c:"Un hongre s'est blessé sur un clou ce matin. Dernier rappel tétanos il y a 9 mois.", st:[
  {k:"q", q:"Que faites-vous pour le tétanos ?", o:[["Rappel de vaccin tétanique",1,"Plaie pénétrante et dernière dose > 6 mois."],["Rien, il est vacciné dans l'année",0,"Le document demande un rappel si > 6 mois."],["Primovaccination complète en 3 doses",0,"Il est déjà vacciné."]]},
  {k:"q", q:"Voie d'administration des vaccins ?", o:[["IM",1,"Oui."],["IV",0,"Non."]]},
  {k:"m", q:"Quels sont les 4 vaccins essentiels AAEP ? (cochez tout)", o:[["Tétanos",1],["EEE / WEE",1],["Virus du Nil occidental",1],["Rage",1],["Gourme",0],["Influenza",0]], e:"Gourme et influenza sont des vaccins selon le risque."}
 ]},
 {t:"Jument gestante", c:"Jument de 9 ans, gestante de 4 mois, vaccinée chaque année. Le propriétaire veut un programme.", st:[
  {k:"q", q:"Vaccin contre l'avortement à EHV-1 :", o:[["À 5, 7 et 9 mois de gestation",1,"Oui."],["Une seule dose à 11 mois",0,"Non."],["Contre-indiqué en gestation",0,"Non, il est homologué pour ça."]]},
  {k:"q", q:"Rappels des vaccins essentiels avant la mise bas :", o:[["4-6 semaines avant la mise bas",1,"Pour enrichir le colostrum."],["Le jour de la mise bas",0,"Trop tard."]]},
  {k:"q", q:"Vaccin rotavirus :", o:[["Jument à 8, 9 et 10 mois de gestation",1,"Prévient la diarrhée du poulain."],["Au poulain à la naissance",0,"Non."]]},
  {k:"q", q:"Quel vaccin éviter chez la jument gestante ?", o:[["Charbon (anthrax)",1,"Pas en gestation."],["Leptospirose",0,"Utilisable en gestation."],["Tétanos",0,"Recommandé."]]}
 ]},
 {t:"Poulain et gourme", c:"Poulain de 2 mois, mère vaccinée. Un cas de gourme sévit dans l'écurie voisine.", st:[
  {k:"q", q:"Quand commencer les vaccins essentiels du poulain ?", o:[["Vers 4-6 mois",1,"Les anticorps colostraux interfèrent avant."],["Tout de suite à 2 mois",0,"Mère vaccinée : on attend 4-6 mois."],["À 1 an",0,"Trop tard."]]},
  {k:"q", q:"Vacciner un cheval contre la gourme pendant une épidémie :", o:[["N'est pas un moyen de contrôler l'épidémie",1,"Le document le précise."],["Est la mesure principale",0,"Non : isolement et biosécurité."]]},
  {k:"q", q:"Cheval avec un titre SeM ≥ 1:3200 :", o:[["Ne pas vacciner (risque de purpura hémorragique)",1,"Oui."],["Faire 2 rappels",0,"Dangereux."]]}
 ]}
]},

/* ===================================================================== vermifugation */
{id:"vermif", st:1, n:6, t:"Vermifugation (AAEP 2024)", s:"Programme par âge, coproscopie, TRCF", col:"linear-gradient(135deg,#795548,#bcaaa4)", diag:"vermif",
src:"Évaluation clinique cheval, p. 12-14 (AAEP 2024)",
fiche:[
 {h:"Objectifs", l:["Minimiser le risque de **maladie parasitaire**.","Contrôler l'**excrétion d'œufs** (contamination du pâturage).","Préserver l'**efficacité** des vermifuges, éviter la **résistance**.","**Pas éradiquer** les parasites !"]},
 {h:"Points généraux", l:["Dose selon le **poids réel** (ruban).","Pâturage : cyathostomes (petits strongles), grands strongles, ténias. Box et pâturage : ascarides (poulains), oxyures.","**Coproscopie des nouveaux arrivants** avant le pâturage.","Résistances : cyathostomes aux **benzimidazoles et au pyrantel** (très répandues) ; **Parascaris** aux **lactones macrocycliques** (ivermectine, moxidectine).","Période de réapparition des œufs après LM : **≈ 4-5 sem** aujourd'hui (8-16 sem dans les années 1990)."]},
 {n:"À abandonner (AAEP 2024) : vermifugation à intervalle fixe toute l'année (ex. toutes les 8 semaines) ; rotation « à l'aveugle » des classes ; coproscopie pour diagnostiquer une maladie parasitaire (pas de corrélation avec les larves enkystées).", k:"danger"},
 {h:"Programme selon l'âge", tb:{c:["Âge","Traitements","Cibles / produits"],r:[["Poulain (< 12 mois)","2-3 mois : 1er · ≈ 5 mois : 2e · 5-6 mois : coproscopie · 6-9 mois (sevron au pâturage) : 3e","Ascarides : benzimidazole (fenbendazole ou oxibendazole 10 mg/kg PO), pyrantel possible. Sevron : LM + praziquantel. Pas de traitement sélectif à cet âge"],["Yearling","Protocole « fort excréteur » : printemps, mi-saison, automne (± 1-2 de plus)","Praziquantel au 2e semestre"],["2-3 ans","3-4 traitements/an","Praziquantel 1/an (2e semestre)"],["Adulte (5-15 ans)","Base 1-2 traitements/an pour TOUS ; forts excréteurs (> 500 OPG) : + 1-2 pendant la saison de transmission","LM (dont 1 à l'automne : gastérophiles, grands strongles) ; praziquantel 1/an fin d'automne"],["Senior (> 15 ans)","Comme l'adulte, surveiller l'excrétion","Certains redeviennent forts excréteurs (DPIP)"]]}},
 {h:"Coproscopie et efficacité", l:["Coproscopie (OPG) **1-2 fois/an** chez tous les adultes : **faible < 200 · modéré 200-500 · fort > 500 OPG**.","**TRCF (FECRT)** chaque année : ≥ 5 chevaux positifs partageant le pâturage, ≥ 40 œufs comptés avant traitement, recoproscopie **à 14 j**.","Contrôle de la période de réapparition des œufs : 4, 6 ou 8 sem après une LM.","**Ténias** : praziquantel ou pyrantel à double dose, 1/an, fin d'automne.","**Nouveaux arrivants** : quarantaine, coproscopie, traitement larvicide (moxidectine), contrôle à 14 j avant le pâturage."]},
 {h:"Gestion du pâturage", l:["Éviter surcharge et surpâturage ; faucher les refus.","**Ramasser le crottin toutes les 24-72 h** (les œufs deviennent larves infestantes en 5-7 j).","**Composter** le fumier (≥ 40 °C, ≥ 1 semaine) ; ne jamais épandre de fumier frais sur un pâturage pâturé.","**Herser seulement par temps chaud et sec**, puis reposer 3-4 sem.","Pâturage mixte avec des ruminants ; foin et grain surélevés ; abreuvoirs propres."]}
],
cases:[
 {t:"Écurie qui vermifuge toutes les 8 semaines", c:"Une écurie de 12 chevaux adultes vermifuge à l'ivermectine toutes les 8 semaines toute l'année.", st:[
  {k:"q", q:"Que pensez-vous de ce programme ?", o:[["À abandonner : intervalle fixe toute l'année (résistance)",1,"AAEP 2024."],["Idéal, à garder",0,"Non."],["Il faut passer à toutes les 4 semaines",0,"Pire pour la résistance."]]},
  {k:"q", q:"Que proposez-vous pour classer les chevaux ?", o:[["Coproscopie (OPG) 1-2 fois/an chez chaque adulte",1,"Faible < 200, modéré 200-500, fort > 500 OPG."],["Vermifuger tout le monde sans test",0,"Non."]]},
  {k:"q", q:"Un adulte excrète 650 OPG :", o:[["Fort excréteur : base 1-2 traitements + 1-2 de plus en saison de transmission",1,"Oui."],["Faible excréteur",0,"Non (> 500)."],["Aucun traitement",0,"Non : tous les adultes reçoivent au moins 1-2 traitements/an."]]},
  {k:"q", q:"Comment vérifier l'efficacité des vermifuges ?", o:[["TRCF chaque année, recoproscopie à 14 j",1,"≥ 5 chevaux positifs, ≥ 40 œufs comptés."],["Une coproscopie tous les 5 ans",0,"Non."]]}
 ]},
 {t:"Programme du poulain", c:"Poulain né en avril ; le propriétaire demande le programme de vermifugation.", st:[
  {k:"q", q:"Premier traitement :", o:[["Vers 2-3 mois, contre les ascarides",1,"Oui."],["Dès la naissance",0,"Non."],["À 1 an",0,"Trop tard."]]},
  {k:"q", q:"Quelle famille contre les ascarides ?", o:[["Benzimidazole (fenbendazole ou oxibendazole)",1,"Parascaris résiste souvent aux LM."],["Ivermectine seule",0,"Résistance des ascarides aux LM."]]},
  {k:"q", q:"Sevron au pâturage à 6-9 mois :", o:[["Lactone macrocyclique + praziquantel",1,"Strongles et ténias."],["Rien",0,"Non."]]},
  {k:"q", q:"Traitement sélectif selon la coproscopie chez le poulain ?", o:[["Non, pas à cet âge",1,"On traite tous les poulains."],["Oui, comme l'adulte",0,"Non."]]}
 ]},
 {t:"Nouvel arrivant et pâturage", c:"Un cheval acheté aux enchères arrive à l'écurie.", st:[
  {k:"o", q:"Remettez le protocole d'arrivée dans l'ordre.", o:["Quarantaine","Coproscopie","Traitement larvicide (moxidectine)","Coproscopie de contrôle à 14 j","Mise au pâturage"], e:"Ne pas contaminer le pâturage avec des parasites résistants."},
  {k:"q", q:"À quelle fréquence ramasser le crottin du paddock ?", o:[["Toutes les 24-72 h",1,"Avant que les œufs deviennent larves (5-7 j)."],["Une fois par mois",0,"Trop tard."]]},
  {k:"q", q:"Quand herser le pâturage ?", o:[["Par temps chaud et sec, puis reposer 3-4 sem",1,"Sinon le hersage disperse les larves."],["Par temps humide, puis remettre les chevaux tout de suite",0,"Non."]]},
  {k:"q", q:"Contre les ténias :", o:[["Praziquantel (ou pyrantel double dose) 1/an, fin d'automne",1,"Oui."],["Fenbendazole",0,"Non."]]}
 ]}
]},

/* ===================================================================== pieds */
{id:"pieds", st:1, n:7, t:"Soins des pieds et soins dentaires préventifs", s:"Conseils d'élevage", col:"linear-gradient(135deg,#37474f,#78909c)", gal:"boi_pince",
src:"Évaluation clinique cheval, p. 15",
fiche:[
 {h:"Soins des pieds", l:["Essentiels à la **mobilité et au confort**.","**Curer les pieds tous les jours** : seimes, abcès, pourriture de la fourchette.","**Maréchalerie toutes les 6-8 (10) semaines** (parage, ferrure) ; la corne pousse plus vite l'été.","Poulains et sevrons : aplombs et alignement osseux (**corrections angulaires précoces**).","Ferrure adaptée : semelles anti-neige, crampons ou clous à glace l'hiver.","Suppléments : **biotine 15-20 mg/j**, zinc, méthionine, iode.","Hydrater la corne en climat froid et sec ; éviter l'alternance humide/sec."]},
 {h:"Soins dentaires (script d'1 minute)", l:["Dents hypsodontes, éruption continue ≈ 2-3 mm/an ; pointes vestibulaires des supérieures, linguales des inférieures.","Examen buccal complet avec spéculum, sous sédation, **au moins 1 fois/an** ; **2-5 ans : tous les 6 mois**.","Râpage des surdents au besoin, surtout si dent manquante ou malocclusion.","Signes : quidding, haleine fétide, perte de poids, fibres longues dans le crottin, jetage unilatéral, fistule, refus du mors, encensement.","Voir la rubrique **Dentisterie** pour l'âge, le Triadan et le râpage."]},
 {n:"Astuce de la station 1 : un « script » d'1 minute par thème = objectif · fréquence · âge · produit/acte · surveillance.", k:"ok"}
],
cases:[
 {t:"Conseils pour un cheval sain", c:"L'examinateur choisit le thème « soins des pieds » pour un cheval de selle de 8 ans.", st:[
  {k:"q", q:"À quelle fréquence curer les pieds ?", o:[["Tous les jours",1,"Oui."],["Une fois par mois",0,"Trop peu."]]},
  {k:"q", q:"Intervalle de maréchalerie ?", o:[["6-8 (jusqu'à 10) semaines",1,"Oui."],["6 mois",0,"Trop long."],["Toutes les semaines",0,"Inutile."]]},
  {k:"q", q:"Supplément pour la qualité de la corne :", o:[["Biotine 15-20 mg/j (± zinc, méthionine, iode)",1,"Oui."],["Vitamine C 10 g/j",0,"Non."]]},
  {k:"q", q:"Ferrure d'hiver :", o:[["Semelles anti-neige et crampons ou clous à glace",1,"Oui."],["Fers nus sans crampons",0,"Risque de glissade et de bottes de neige."]]}
 ]},
 {t:"Cheval boiteux en été", c:"Une jument boite brusquement d'un antérieur : pouls digital bondissant, sabot chaud, douleur à la pince à sabot sur une zone.", st:[
  {k:"q", q:"Hypothèse principale ?", o:[["Abcès de pied (ou fourbure si bilatéral)",1,"Pouls bondissant + chaleur."],["Tendinite",0,"Pas de chaleur du sabot."]]},
  {k:"q", q:"Quelle prévention rappeler au propriétaire ?", o:[["Curer les pieds chaque jour et éviter l'alternance humide/sec",1,"Oui."],["Ne jamais curer pour ne pas abîmer la sole",0,"Non."]]},
  {k:"q", q:"Le thème « soins dentaires » est demandé pour un cheval de 3 ans. Fréquence ?", o:[["Tous les 6 mois (2-5 ans)",1,"Éruption des définitives, capsules."],["Tous les 2 ans",0,"Non."]]}
 ]}
]}
);
