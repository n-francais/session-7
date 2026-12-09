/* Session 7 · données du scénario (v5) */
const VICTIMS={
 adrien:{n:'Adrien Morel',id:'amorel',a:34,c:'Lyon',d:'2 oct.',day:2,
  j:`JOURNAL DE BORD · Adrien Morel
14 sept. Troisième nuit sans dormir. Le médecin de la téléconsultation dit que c'est le stress.
16 sept. Il m'a envoyé un lien pour installer NOCTIS. « Il veillera sur vos nuits. »
21 sept. NOCTIS me souhaite bonsoir. Il connaît l'heure exacte chez moi.
24 sept. Julien a encore écrit. Je ne réponds plus.
28 sept. Je dors mieux. Ou alors je ne me souviens plus de mes nuits.
1er oct. Une voiture est garée en bas depuis trois soirs.
2 oct., 03:12. [fin du journal]`},
 lea:{n:'Léa Fontaine',id:'lfontaine',a:27,c:'Lille',d:'19 oct.',day:3,
  j:`JOURNAL DE BORD · Léa Fontaine
2 oct. Téléconsultation pour mes insomnies. Le médecin est doux. Il pose beaucoup de questions.
2 oct. Il m'a demandé si je vivais seule. « Pour adapter le traitement. »
5 oct. J'ai installé NOCTIS, comme il me l'a conseillé. Il suit mon sommeil.
11 oct. Chaque matin, NOCTIS m'écrit : « Endormie à 0 h 47. » Il ne se trompe jamais.
14 oct. Un journaliste m'a appelée. Je n'ai pas compris ce qu'il voulait.
18 oct. On a sonné à 3 h 12. Personne.
19 oct. [fin du journal]`},
 samir:{n:'Samir Haddad',id:'shaddad',a:41,c:'Marseille',d:'4 nov.',day:3,
  j:`JOURNAL DE BORD · Samir Haddad
20 oct. Le docteur m'a envoyé vers NOCTIS. Installé ce soir.
24 oct. Toutes les nuits, à la même heure, NOCTIS écrit quelque chose, puis l'efface.
29 oct. J'ai copié ce qu'il écrit dans samir.enc. La clé, c'est l'heure à laquelle il écrit.
31 oct. Le gars du support m'a écrit pour « vérifier mon compte ». À 15 h. Gentil.
3 nov. Il sait que j'ai copié.
4 nov. [fin du journal]`},
 jo:{n:'Jo Marchand',id:'jmarchand',a:19,c:'Nantes',d:'22 nov.',day:4,j:null},
 clara:{n:'[compte supprimé]',real:'Clara Weiss',id:'?????',a:31,c:'Strasbourg',d:'30 nov.',day:5,
  j:`JOURNAL DE BORD · [compte supprimé]
Ce matin, NOCTIS m'a dit que j'avais bien dormi.
Le docteur m'a rappelée. Il voulait savoir si mes voisins étaient partis.
Ai-je déjà donné mon adresse ? Je ne m'en souviens pas.
Rien ne bouge dans l'immeuble depuis vendredi.
Avant de dormir, je laisse la lumière allumée. NOCTIS l'éteint.
30 nov. [fin du journal]`},
 ines:{n:'Inès Barka',id:'ibarka',a:23,c:'Rennes',d:'6 déc.',day:6,
  j:`JOURNAL DE BORD · Inès Barka
1er déc. J'ai compris. Les six, c'est le même médecin. Il nous choisit seuls, fatigués, loin les uns des autres.
2 déc. Sacha m'a écrit. Elle travaillait pour lui. Elle a peur.
3 déc. Son vrai nom, je l'ai écrit dans le noir, pour que NOCTIS ne le lise pas :
@@
5 déc. Il sait qu'un enquêteur reprendra nos dossiers. Il lui a déjà fait installer NOCTIS. Il y a des mois.
6 déc., 03:12. [fin du journal]`}
};
const JO_TXT=`Il signe OSSIAN. Il m'a choisi parce que je vis seul.
Il m'a vu en vrai, dans son cabinet, rue des Tanneurs. Au sous-sol, il y a des lits.
Je ne ferme plus la porte la nuit. NOCTIS la déverrouille.`;
const rev=t=>t.split('\n').map(l=>[...l].reverse().join('')).join('\n');
VICTIMS.jo.j=`JOURNAL DE BORD · Jo Marchand\n${rev(JO_TXT)}\n22 nov. [fin du journal]`;

/* Suspects : tous ceux qu'on peut accuser. clear = l'élément qui les innocente. */
const SUSPECTS={
 julien:{n:'Julien Ferrand',r:'Ex-compagnon d\'Adrien. Messages menaçants en septembre.',why:'« Tu vas le regretter » : il menaçait Adrien.',clear:'Vit à Montréal depuis août. Il n\'a jamais quitté le Canada.',day:2},
 theo:{n:'Théo Marchal',r:'Support technique de NOCTIS. Consulte les comptes des victimes.',why:'Il a ouvert les comptes des six victimes.',clear:'Il ne se connecte qu\'en journée, et a avoué revendre des données de sommeil. Pas de visites à 3 h 12.',day:2},
 delorme:{n:'Marc Delorme',r:'Journaliste au Courrier de l\'Est. Était à Lille et Marseille.',why:'Il a appelé Léa et était à Marseille la semaine de Samir.',clear:'Ses articles sont tous écrits après les disparitions. Il n\'a même pas de compte NOCTIS.',day:3},
 pons:{n:'Gérard Pons',r:'Voisin d\'en face. Une voiture sombre garée sous ta fenêtre.',why:'Sa voiture ressemble à la berline qui te surveille.',clear:'Sa Peugeot grise (DK-551-PN) n\'est pas la berline noire (EV-312-OS).',day:4},
 sacha:{n:'Sacha Roy',r:'Arrivée sur NOCTIS au jour 5. Connue dans les six villes.',why:'Elle sait des choses que seul le tueur devrait savoir.',clear:'Ancienne infirmière du Cabinet V.L. Elle a fui. Elle sait, parce qu\'elle a vu.',day:5},
 lenoir:{n:'Victor Lenoir',r:'Médecin du sommeil. Cabinet V.L., rue des Tanneurs.',why:'',clear:'',day:6}
};

/* Indices (preuves) : clé -> phrase du carnet. Les clés marquées k comptent pour la vraie fin. */
const EVID={
 brief:{t:'Six victimes, six villes, un seul logiciel : NOCTIS.'},
 vl_pay:{k:1,t:'Adrien payait 45 € par mois au « Cabinet V.L. · médecine du sommeil ».'},
 same_doc:{k:1,t:'Les victimes avaient le même médecin du sommeil, en téléconsultation. C\'est lui qui leur conseillait NOCTIS.'},
 julien:{t:'Julien Ferrand menaçait Adrien par messages.'},
 theo_logs:{t:'Le support (t.marchal) a consulté les comptes des victimes, toujours en journée.'},
 admin:{t:'Un compte « admin_vl » ouvre les comptes des victimes chaque nuit à 3 h 12.'},
 admin_in:{k:1,t:'Console admin_vl : six sujets « visités », et un septième programmé. Le sujet 7, c\'est toi.'},
 samir:{k:1,t:'samir.enc : NOCTIS fiche chaque victime (sommeil, solitude, serrure) puis fixe une date de « visite ». Sujet 7 en préparation.'},
 delorme:{t:'Marc Delorme, journaliste, enquête lui aussi. Il a appelé Léa.'},
 tanneurs:{k:1,t:'Jo : le tueur signe OSSIAN et reçoit dans un cabinet, rue des Tanneurs. Des lits au sous-sol.'},
 car:{t:'Une berline noire surveille l\'immeuble depuis le jour 3.'},
 plate:{k:1,t:'Berline EV-312-OS : immatriculée au nom du Cabinet V.L. SARL, gérant Victor Lenoir.'},
 pons_car:{t:'La voiture du voisin, Gérard Pons : Peugeot grise DK-551-PN.'},
 voice:{t:'Message sur le répondeur à 3 h 12 : « Tu dors ? »'},
 julien_geo:{t:'Julien Ferrand vit à Montréal depuis août.'},
 delorme_clear:{t:'Delorme n\'a pas de compte NOCTIS, et ses articles datent d\'après les disparitions.'},
 theo_conf:{t:'Théo avoue : il revendait des données de sommeil à un laboratoire. Rien d\'autre.'},
 clara:{k:1,t:'Victime 5 restaurée : Clara Weiss, Strasbourg. « Suivie par le Dr V. L*****, 6 semaines. »'},
 card:{k:1,t:'Glissée sous ta porte : la carte du « Dr V. Lenoir, médecine du sommeil, rue des Tanneurs ».'},
 sacha:{t:'Sacha Roy dit savoir qui est le tueur. Elle accuse le support.'},
 sacha_pay:{t:'Sacha Roy était payée par le Cabinet V.L. jusqu\'en juin : une ancienne infirmière.'},
 ines:{k:1,t:'Inès a écrit le nom dans le noir : Dr VICTOR LENOIR.'},
 ordo:{k:1,t:'Dans ton bureau : une ordonnance de somnifères à ton nom, signée Dr V. Lenoir.'},
 pv:{k:1,t:'Un PV de stationnement à ton nom, rue des Tanneurs, le 14 septembre. Tu y es déjà allé·e.'},
 old_acc:{t:'Ta facture : abonnement NOCTIS Premium « offert par le Cabinet V.L. »… depuis septembre.'},
 seventh:{t:'Une septième photo sur le tableau : toi, endormi·e.'},
 /* indices cachés au dos des objets du bureau (on les trouve en les retournant) */
 r_dos:{t:'Au dos du rapport : les six disparitions ont toutes eu lieu à 3 h 12.'},
 photo_dos:{t:'Au dos de ta photo, une écriture inconnue : « Elle dort mieux que toi. » Quelqu\'un est entré chez toi.'},
 carnet_num:{t:'Dernière page de ton carnet : « 03 88 31 20 12 · rdv V.L. · 3 h 12 ». Tu ne te souviens pas l\'avoir écrit.'},
 pv_dos:{t:'Au verso du PV de la rue des Tanneurs : le véhicule verbalisé est la berline noire EV-312-OS.'},
 card_dos:{t:'Au verso de la carte du Dr Lenoir : une empreinte de pouce rouge sombre.'},
 fact_dos:{t:'Au dos de la facture NOCTIS : « Parrainage : Dr V. Lenoir · code VL-0312 ».'}
};
const KEY_EVID=Object.keys(EVID).filter(k=>EVID[k].k);

/* Questions ouvertes du carnet (pas d'objectif imposé) */
const QUEST=[
 {d:2,q:'Qui a conseillé NOCTIS à Adrien ?',ok:['vl_pay','same_doc']},
 {d:2,q:'Adrien avait-il des ennemis ?',ok:['julien']},
 {d:3,q:'Qui consulte les comptes des victimes ?',ok:['theo_logs','admin']},
 {d:3,q:'Que contient le fichier de Samir ?',ok:['samir']},
 {d:4,q:'Que dit le journal de Jo ?',ok:['tanneurs']},
 {d:4,q:'À qui appartient la berline noire ?',ok:['plate']},
 {d:5,q:'Qui est la cinquième victime ?',ok:['clara']},
 {d:5,q:'Peut-on faire confiance à Sacha ?',ok:['sacha_pay']},
 {d:6,q:'Pourquoi NOCTIS m\'a choisi·e ?',ok:['ordo','pv','old_acc']},
 {d:6,q:'Qui est le tueur ?',ok:['ines','plate','card']}
];

/* Courriels, par jour */
const MAILS=[
 {d:1,id:'m1',from:'Cdt. Hélène Morane',s:'Ta mission',b:()=>`${N()},

Le PC du bureau est propre. Ce soir, tu crées un compte NOCTIS sous couverture, comme n'importe quel insomniaque. Tu réponds à leurs questions, tu fais ce que l'appli te dit.

Rien d'autre. On observe d'abord. Ensuite tu rentres dormir.

H. Morane
Brigade numérique`},
 {d:1,id:'m2',from:'NOCTIS',s:'Bienvenue parmi nous 🌙',need:'account',b:()=>`Bonsoir ${N()},

Merci d'avoir rejoint NOCTIS. Votre profil de sommeil est créé. Cette nuit, nous apprenons à vous connaître.

Respirez. Vous n'êtes plus seul·e.

L'équipe NOCTIS`},
 {d:2,id:'m3',from:'Cdt. Hélène Morane',s:'Console de diagnostic',b:()=>`Le technicien qui nous a aidés à saisir les serveurs dit que l'appli NOCTIS a une console de diagnostic cachée. Elle s'ouvre quand l'appli plante.

D'après ses notes : « utilisateurs », « profil », « journal », « messages », « paiements ». Il y en a sûrement d'autres. Les techniciens laissent toujours des traces.

Commence par Adrien Morel. On a aussi posé son relevé bancaire dans l'armoire.

H. M.`},
 {d:2,id:'m4',from:'Théo · Support NOCTIS',s:'Besoin d\'aide ?',b:()=>`Bonsoir ${N()},

Je vois que votre compte a été créé hier soir${D.city?' depuis '+D.city:''}, vers ${S.st.first||'22 h'}. Tout se passe bien ?

Si l'appli plante, pas de panique : tapez « aide » dans la console. Les curieux aiment aussi la commande « logs ».

Bonne nuit !
Théo Marchal, support`},
 {d:3,id:'m5',from:'Marc Delorme',s:'NOCTIS · on devrait parler',b:()=>`Bonjour,

Je suis journaliste au Courrier de l'Est. Je sais que la brigade a repris l'affaire NOCTIS. J'ai couvert Lille et Marseille.

Une seule question : qui paye NOCTIS ? Ce n'est pas gratuit, ce genre d'appli. Regardez les paiements.

Je vous ai laissé un message sur votre fixe.
M. Delorme`},
 {d:3,id:'m6',from:'Cdt. Hélène Morane',s:'Fichier de Samir',b:()=>`Le labo a récupéré un fichier chiffré sur le PC de Samir Haddad : samir.enc. Je te l'ai mis dans Dossiers > Téléchargements.

Pour le déchiffrer, il faut une clé de quatre chiffres. On ne l'a pas.

Autre chose : tu as l'air fatigué·e ces jours-ci. Tu dors ?
H. M.`},
 {d:4,id:'m7',from:'Cdt. Hélène Morane',s:'Fichiers police',b:()=>`Je t'ai ouvert l'accès aux fichiers police sur ton poste (icône « Fichiers police »). Immatriculations et personnes.

Les voisins signalent une voiture qui tourne la nuit autour de ton immeuble. Si tu relèves une plaque, vérifie-la.
H. M.`},
 {d:4,id:'m8',from:'(sans expéditeur)',s:'Tu dors ?',b:()=>`Tu dors ?`},
 {d:5,id:'m9',from:'Théo Marchal',s:'Je dois vous dire quelque chose',b:()=>`Je sais que vous êtes de la police. J'ai consulté les comptes des victimes, c'est vrai. Je revendais des données de sommeil anonymisées à un laboratoire. C'est mal, je sais.

Mais je ne me connecte jamais la nuit. Les connexions de 3 h 12, ce n'est pas moi. C'est un compte administrateur que je n'ai pas le droit d'ouvrir. Il appartient au cabinet qui nous a financés.

Il y avait un papier avec son mot de passe, je l'ai jeté. Je n'aurais pas dû garder ce poste.
Théo`},
 {d:5,id:'m10',from:'Cdt. Hélène Morane',s:'Victime 5',b:()=>`Le compte de la cinquième victime a été supprimé du serveur, son nom avec. Le labo dit que la console peut « restaurer » un compte supprimé, si on lui donne le prénom exact.

Le journal de la victime est toujours là. Lis-le attentivement.
H. M.`},
 {d:6,id:'m11',from:'Cdt. Hélène Morane',s:'Dernière nuit',b:()=>`Le procureur attend ton rapport ce soir, avant 3 h 12. Icône « Rapport » sur ton bureau.

Un seul nom. Si tu te trompes, l'affaire est classée et il continue.

Et ${N()}… ferme ta porte à clé.
H. M.`},
 {d:6,id:'m12',from:'Sacha Roy',s:'Ne viens pas',b:()=>`Ne viens pas rue des Tanneurs. Ne lui ouvre pas.

Je t'ai menti hier. Je n'étais pas sûre de toi. J'ai travaillé pour lui. Il m'a dit de ne jamais descendre au sous-sol.

Je suis descendue.`}
];

/* Utilisateurs visibles dans la console */
const USERS=[
 {id:'amorel',v:'adrien',n:'Adrien Morel',c:'Lyon',st:'inactif depuis le 2 oct., 03:12',d:2},
 {id:'lfontaine',v:'lea',n:'Léa Fontaine',c:'Lille',st:'inactif depuis le 19 oct., 03:12',d:2},
 {id:'shaddad',v:'samir',n:'Samir Haddad',c:'Marseille',st:'inactif depuis le 4 nov., 03:12',d:2},
 {id:'jmarchand',v:'jo',n:'Jo Marchand',c:'Nantes',st:'inactif depuis le 22 nov., 03:12',d:2},
 {id:'?????',v:'clara',n:'[compte supprimé]',c:'Strasbourg',st:'supprimé le 30 nov.',d:2},
 {id:'ibarka',v:'ines',n:'Inès Barka',c:'Rennes',st:'inactif depuis le 6 déc., 03:12',d:2},
 {id:'mbernard',n:'Michel Bernard',c:'Dijon',st:'actif · endormi',d:2},
 {id:'kchen',n:'Kim Chen',c:'Paris',st:'actif · éveillé',d:2},
 {id:'aperrin',n:'Anne Perrin',c:'Tours',st:'actif · endormie',d:2},
 {id:'t.marchal',n:'Théo Marchal',c:'Lyon',st:'équipe · support',d:2,staff:1},
 {id:'sroy',n:'Sacha Roy',c:'(variable)',st:'actif · éveillé·e',d:5},
 {id:'admin_vl',n:'(administrateur)',c:'—',st:'équipe · masqué',d:3,staff:1,hidden:1}
];

/* Textes de fin */
const ENDS={
 dawn:{t:'L\'aube',cls:'',st:'CLASSÉ',
  d7:()=>`Victor Lenoir a été arrêté à 6 h 02, dans son cabinet, rue des Tanneurs.\nTon dossier était complet. Au sous-sol, la brigade a trouvé six lits, et six personnes endormies sous sédatifs. Vivantes.\nLe septième lit portait ton nom. Il était fait.`,
  last:'Jour 7, 9 h 40. Le sujet 7 a dormi huit heures d\'affilée. Personne n\'est venu. — fin de la surveillance',
  p:()=>`Tu as tout relié : le cabinet, la berline, l'ordonnance à ton nom, le compte admin. Adrien, Léa, Samir, Jo, Clara et Inès rentrent chez eux. NOCTIS s'est désinstallé tout seul à 6 h 02.`},
 good:{t:'Le septième dossier',cls:'',st:'VISITE REPORTÉE',
  d7:()=>`Victor Lenoir a été arrêté à 6 h 02, rue des Tanneurs.\nMais le dossier était mince : il sera libre dans 48 heures.\nSur son bureau, sept dossiers. Le septième porte ton nom, et une nouvelle date.`,
  last:'Jour 9, 3 h 12. Visite reportée, pas annulée. — V.',
  p:()=>`Tu avais le bon nom, pas assez de preuves (${keyCount()}/${KEY_EVID.length} indices clés). Les disparus n'ont pas été retrouvés. Lui sait où tu dors.`},
 wrong:{t:'Fausse piste',cls:'bad',st:'DISPARU·E',
  d7:()=>WRONG[S.accName]?WRONG[S.accName]():`À 6 h 02, la police a cherché « ${S.accName||'?'} » partout.\nPersonne ne porte ce nom. Personne n'a été arrêté.\nLe Dr Lenoir, lui, a eu toute la nuit.`,
  last:'Jour 7, 3 h 12. Merci pour la diversion. — V.',
  p:()=>`Tu as accusé ${SUSPECTS[S.accName]?SUSPECTS[S.accName].n:'la mauvaise personne'}. ${SUSPECTS[S.accName]&&SUSPECTS[S.accName].clear?'Ce qui l\'innocentait : '+SUSPECTS[S.accName].clear:''}`},
 bad:{t:'Session 7',cls:'bad',st:'DISPARU·E',
  d7:()=>`Aucun rapport n'a été envoyé.\nCette nuit, à 3 h 12, NOCTIS a déverrouillé ta porte.\nUn nouveau nom vient d'apparaître dans la liste des utilisateurs inactifs.`,
  last:'Jour 7, 3 h 12. Je suis entré. — V.',
  p:()=>'Personne n\'a été accusé. Le tueur t\'a trouvé·e avant que tu le trouves.'},
 sync:{t:'Synchronisé·e',cls:'bad',st:'SYNCHRONISÉ·E',
  d7:()=>(S.acc==='self'?'Tu as écrit ton propre nom dans le rapport.\n':'')+'La synchronisation a atteint 100 %.\nNOCTIS n\'a plus besoin de te poser de questions : il répond à ta place.\nTu t\'es endormi·e devant l\'écran. Tu ne t\'es pas réveillé·e.',
  last:'Jour 7, 3 h 12. Synchronisation complète. Le sujet ne se réveillera pas. — V.',
  p:()=>'Tu as laissé NOCTIS te connaître entièrement. Tu n\'es plus l\'enquêteur : tu es le septième sujet.'},
 door:{t:'La porte',cls:'bad',st:'VISITE EFFECTUÉE',
  d7:()=>`On a frappé. Tu as ouvert.\nSur le palier, personne. Seulement l'odeur de la pluie,\net des traces mouillées qui entrent dans le bureau, derrière toi.`,
  last:()=>`Jour ${S.day}, 3 h 12. Elle m'a ouvert. — V.`,
  p:()=>'Tu as ouvert la porte au lieu de finir l\'enquête. Il n\'attendait que ça.'}
};
const WRONG={
 julien:()=>`À 6 h 02, la police canadienne a interpellé Julien Ferrand à Montréal.\nIl n'avait pas quitté le pays depuis août. Il a été relâché à midi.\nÀ 3 h 12, ta porte s'est déverrouillée toute seule.`,
 theo:()=>`Théo Marchal a été arrêté chez lui à 6 h 02. Il a tout avoué : les données revendues.\nPas les disparitions. Personne ne l'a cru, sauf toi, trop tard.\nÀ 3 h 12, ta porte s'est déverrouillée toute seule.`,
 delorme:()=>`Marc Delorme a été placé en garde à vue. Son article sur NOCTIS ne paraîtra jamais.\nIl répétait un nom : « Cabinet V.L. ». Personne ne l'a noté.\nÀ 3 h 12, ta porte s'est déverrouillée toute seule.`,
 pons:()=>`Gérard Pons, ton voisin, a été arrêté devant sa Peugeot grise.\nDerrière lui, la berline noire a démarré doucement, tous feux éteints.\nÀ 3 h 12, elle s'est garée sous ta fenêtre.`,
 sacha:()=>`Sacha Roy a été arrêtée à 6 h 02. Elle hurlait « le sous-sol, le sous-sol ».\nPersonne ne l'a écoutée. C'était la seule à savoir où ils dormaient.\nÀ 3 h 12, ta porte s'est déverrouillée toute seule.`
};
const END_ORDER=['dawn','good','wrong','bad','sync','door'];
const keyCount=()=>KEY_EVID.filter(k=>S.ev[k]).length;
