/* Session 7 · données du scénario (v5) */
const VICTIMS={
 adrien:{n:'Adrien Morel',id:'amorel',a:34,c:'Lyon',d:'2 oct.'},
 lea:{n:'Léa Fontaine',id:'lfontaine',a:27,c:'Lille',d:'19 oct.'},
 samir:{n:'Samir Haddad',id:'shaddad',a:41,c:'Marseille',d:'4 nov.'},
 jo:{n:'Jo Marchand',id:'jmarchand',a:19,c:'Nantes',d:'22 nov.'},
 clara:{n:'[compte supprimé]',real:'Clara Weiss',id:'?????',a:31,c:'Strasbourg',d:'30 nov.'},
 ines:{n:'Inès Barka',id:'ibarka',a:23,c:'Rennes',d:'6 déc.'}
};

/* Suspects : tous ceux qu'on peut accuser. clear = l'élément qui les innocente. */
const SUSPECTS={
 julien:{n:'Julien Ferrand',r:'Ex-compagnon d\'Adrien. Messages menaçants en septembre.',why:'« Tu vas le regretter » : il menaçait Adrien.',clear:'Vit à Montréal depuis août. Il n\'a jamais quitté le Canada.',day:2},
 theo:{n:'Théo Marchal',r:'Support technique de NOCTIS. A consulté le compte de Samir.',why:'Il a ouvert les comptes des six victimes.',clear:'Il ne se connecte qu\'en journée, et a avoué revendre des données de sommeil. Pas de visites à 3 h 12.',day:2},
 delorme:{n:'Marc Delorme',r:'Journaliste au Courrier de l\'Est. Était à Lille et Marseille.',why:'Il a appelé Léa et était à Marseille la semaine de Samir.',clear:'Ses articles sont tous écrits après les disparitions. Il n\'a même pas de compte NOCTIS.',day:3},
 pons:{n:'Gérard Pons',r:'Voisin d\'en face. Une voiture sombre garée sous ta fenêtre.',why:'Sa voiture ressemble à la berline qui te surveille.',clear:'Sa Peugeot grise (DK-551-PN) n\'est pas la berline noire (EV-312-OS).',day:4},
 sacha:{n:'Sacha Roy',r:'Arrivée sur NOCTIS au jour 5. Connue dans les six villes.',why:'Elle sait des choses que seul le tueur devrait savoir.',clear:'Ancienne infirmière du Cabinet V.L. Elle a fui. Elle sait, parce qu\'elle a vu.',day:5},
 lenoir:{n:'Victor Lenoir',r:'Médecin du sommeil. Cabinet V.L., rue des Tanneurs.',why:'',clear:'',day:6}
};

/* Indices : clé -> phrase du carnet */
const EVID={
 brief:{t:'Six victimes, six villes, un seul logiciel : NOCTIS.'},
 r_dos:{t:'Au dos du rapport : les six disparitions ont toutes eu lieu à 3 h 12.'},
 conseil:{t:'Le Cabinet V.L. a envoyé à Adrien le lien pour installer NOCTIS.'},
 vl_pay:{t:'Adrien payait 45 € par mois au « Cabinet V.L., médecine du sommeil ».'},
 julien:{t:'Julien Ferrand menaçait Adrien par messages.'},
 julien_geo:{t:'Julien Ferrand vit à Montréal depuis août.'},
 lea_doc:{t:'Léa : le Cabinet V.L. lui a demandé si elle vivait seule, puis d\'installer NOCTIS.'},
 lea_312:{t:'Léa : on a sonné à 3 h 12. La nuit suivante, à 3 h 12, sa porte s\'est déverrouillée.'},
 delorme:{t:'Marc Delorme, journaliste, avait contacté Léa. Il enquête lui aussi.'},
 delorme_clear:{t:'Les articles de Delorme datent toujours d\'après les disparitions.'},
 samir_doc:{t:'Samir : le Cabinet V.L. suivait ses nuits et lui a fait installer NOCTIS.'},
 samir:{t:'Samir : NOCTIS fiche chaque victime, puis fixe une « visite » à 3 h 12. Un sujet 7 se prépare.'},
 theo_logs:{t:'Théo Marchal, du support, a consulté le compte de Samir. En pleine journée.'},
 theo_conf:{t:'Théo avoue : il revendait des données de sommeil. Rien d\'autre.'},
 tanneurs:{t:'Jo : le tueur signe OSSIAN et reçoit rue des Tanneurs. Des lits au sous-sol.'},
 car:{t:'Une berline noire est garée sous ta fenêtre depuis le jour 3.'},
 pv_dos:{t:'Au verso du PV : le véhicule verbalisé rue des Tanneurs est une berline noire, EV-312-OS.'},
 photo_b:{t:'La photo de Delorme : une berline noire devant chez Léa, plaque EV-312-OS.'},
 plate:{t:'La berline EV-312-OS appartient au Cabinet V.L. Gérant : Victor Lenoir.'},
 pons_car:{t:'La voiture du voisin, Gérard Pons : une Peugeot grise, DK-551-PN.'},
 clara:{t:'Victime 5 : Clara Weiss, Strasbourg. Suivie par le « Dr V. L. ».'},
 admin:{t:'Serrure de Clara : un compte « admin_vl » l\'ouvre chaque nuit à 3 h 12.'},
 registre:{t:'Le registre de Théo : admin_vl, créé par le Cabinet V.L., a ouvert les six portes à 3 h 12.'},
 faux:{t:'Les faux mails de 3 h 12 sont tous partis du compte admin_vl, au Cabinet V.L.'},
 sacha:{t:'Sacha Roy travaillait au Cabinet V.L. Elle a prévenu des victimes.'},
 sacha_pay:{t:'Sacha Roy : infirmière de nuit au Cabinet V.L. jusqu\'en juin.'},
 soussol:{t:'Photo de Sacha : les lits du sous-sol, rue des Tanneurs, et la blouse du Dr V. Lenoir.'},
 ines:{t:'Inès a écrit le nom dans le noir : Dr VICTOR LENOIR.'},
 /* indices bonus : ton propre passé avec le cabinet */
 photo_dos:{t:'Au dos de ta photo, une écriture inconnue : « Elle dort mieux que toi. »'},
 carnet_num:{t:'Dans ton carnet : « 03 88 31 20 12, rdv V.L., 3 h 12 ». Tu ne te souviens pas l\'avoir écrit.'},
 pv:{t:'Un PV à ton nom, rue des Tanneurs, le 14 septembre. Tu y es déjà allé·e.'},
 old_acc:{t:'Ton abonnement NOCTIS date de septembre, « offert par le Cabinet V.L. ».'},
 fact_dos:{t:'Au dos de la facture NOCTIS : « Parrainage : Dr V. Lenoir, code VL-0312 ».'},
 ordo:{t:'Une ordonnance à ton nom, signée Dr V. Lenoir. Tu as été son patient : tu peux témoigner.'},
 voice:{t:'Message sur le répondeur à 3 h 12 : « Tu dors ? »'},
 card:{t:'Glissée sous ta porte : la carte du « Dr V. Lenoir, médecine du sommeil ».'},
 card_dos:{t:'Au verso de la carte du Dr Lenoir : une empreinte de pouce rouge sombre.'},
 moi_trajet:{t:'Ton téléphone : une heure passée au 14, rue des Tanneurs, le 14 septembre.'},
 moi_photo:{t:'Dans ton téléphone, une photo de toi, endormi·e, prise à 3 h 12.'},
 seventh:{t:'Une septième photo sur le tableau : toi, endormi·e.'}
};

/* Courriels, par jour. h : heure d'envoi. fake : réécrit par NOCTIS (jour 5). */
const MAILS=[
 {d:1,id:'m1',from:'Cdt. Hélène Morane',h:'21:40',s:'Ta mission',b:()=>`${N()},

Le PC du bureau est propre. Voilà ce que tu as dessus :
- Dossiers : les fiches des six disparus.
- Carnet : tes indices. C'est là que tu réponds à ma question du jour.
- NOCTIS : l'appli qu'ils avaient tous. Crée un compte sous couverture, en dernier.

Ouvre une fiche, réponds à la question, crée le compte, puis va dormir.

H. Morane
Brigade numérique`},
 {d:1,id:'m2',from:'NOCTIS',h:'22:30',s:'Bienvenue parmi nous 🌙',need:'account',b:()=>`Bonsoir ${N()},

Merci d'avoir rejoint NOCTIS. Votre profil de sommeil est créé. Cette nuit, nous apprenons à vous connaître.

Respirez. Vous n'êtes plus seul·e.

L'équipe NOCTIS`},
 {d:2,id:'m3',from:'Cdt. Hélène Morane',h:'21:40',s:'Le téléphone d\'Adrien',b:()=>`Le téléphone d'Adrien Morel est sur ton bureau, sous scellé. Son relevé bancaire est sur l'armoire.

Le support de NOCTIS risque de te contacter. Réfléchis à ce que tu veux lui dire.

H. M.`},
 {d:2,id:'m4',from:'Théo, support NOCTIS',h:'19:05',s:'Besoin d\'aide ?',b:()=>`Bonsoir ${N()},

Je vois que votre compte a été créé hier soir${D.city?' depuis '+D.city:''}, vers ${S.st.first||'22 h'}. Tout se passe bien ?

Bonne nuit !
Théo Marchal, support`},
 {d:3,id:'m5',from:'Marc Delorme',h:'18:20',s:'NOCTIS, on devrait parler',b:()=>`Bonjour,

Je suis journaliste au Courrier de l'Est. Je sais que la brigade a repris l'affaire NOCTIS. J'ai couvert Lille et Marseille.

Je vous appelle ce soir.
M. Delorme`},
 {d:3,id:'m6',from:'Cdt. Hélène Morane',h:'21:40',s:'Fichiers police',b:()=>`Je t'ai ouvert l'accès aux Fichiers police : plaques et personnes.

Autre chose : tu as l'air fatigué·e ces jours-ci. Tu dors ?
H. M.`},
 {d:3,id:'m7',from:'Théo Marchal',h:'14:12',s:'Vous êtes de la police',when:()=>S.ch.theo==='police',b:()=>`Vous me l'avez dit, alors je vous le dis aussi. Je revendais des données de sommeil anonymisées à un laboratoire. C'est mal, je sais.

J'ai eu peur, j'ai effacé le registre des accès cette nuit. Je suis désolé. Mais je témoignerai s'il le faut.

Je ne me connecte jamais la nuit. Celui qui ouvre les comptes à 3 h 12, ce n'est pas moi.
Théo`},
 {d:4,id:'m8',from:'(sans expéditeur)',h:'03:12',s:'Tu dors ?',b:()=>`Tu dors ?`},
 {d:5,id:'m9',from:'Théo Marchal',h:'16:30',s:'Je dois vous dire quelque chose',when:()=>S.ch.theo!=='police',b:()=>`Je crois que vous n'êtes pas insomniaque. Tant mieux.

J'ai revendu des données de sommeil à un laboratoire. Mais les portes, ce n'est pas moi. Je joins le registre des accès : chaque nuit, à 3 h 12, un compte admin_vl ouvre une serrure. Il a été créé par le cabinet qui nous finance.
Théo`},
 {d:5,id:'m10',from:'Cdt. Hélène Morane',h:'21:40',s:'Victime 5',b:()=>`Le compte de la cinquième victime a été supprimé du serveur, son nom avec. Il reste son téléphone.

Le labo pense que la réponse est sur l'écran verrouillé.
H. M.`},
 {d:5,id:'f1',fake:1,from:'Cdt. Hélène Morane',h:'03:12',s:'Affaire classée',b:()=>`${N()},

L'enquête est terminée. Vous pouvez dormir. Laissez la porte ouverte, un collègue passera cette nuit.

H. Morane`},
 {d:5,id:'f2',fake:1,from:'Marc Delorme',h:'03:12',s:'Je me suis trompé',b:()=>`NOCTIS est une bonne application. Je dors très bien. Vous devriez dormir aussi.

M. Delorme`},
 {d:5,id:'f3',fake:1,from:'Maman',h:'03:12',s:'Ouvre-lui',b:()=>`Mon enfant,

Le docteur va passer. Il est très gentil. Ouvre-lui.

Maman`},
 {d:6,id:'m11',from:'Cdt. Hélène Morane',h:'21:40',s:'Dernière nuit',b:()=>`Le procureur attend ton rapport ce soir. Icône « Rapport » sur ton bureau.

Un seul nom, et trois preuves : son lien avec les victimes, comment il ouvre les portes, sa présence sur les lieux.

Et ${N()}… ferme ta porte à clé.
H. M.`},
 {d:6,id:'m12',from:'Sacha Roy',h:'20:15',s:'Le sous-sol',when:()=>S.ch.sacha==='trust',b:()=>`Merci de m'avoir crue.

Il s'appelle Victor Lenoir. Ils sont au sous-sol, au 14, rue des Tanneurs. Vivants, je crois. Je guiderai tes collègues jusqu'à eux.

Une voiture me suit depuis hier. Elle sait sûrement où tu es, maintenant.`}
];

/* Utilisateurs visibles dans la communauté NOCTIS */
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
 {id:'sroy',n:'Sacha Roy',c:'(variable)',st:'actif · éveillé·e',d:5}
];

/* Textes de fin */
const ENDS={
 dawn:{t:'L\'aube',cls:'',st:'CLASSÉ',
  d7:()=>`Victor Lenoir a été arrêté à 6 h 02, dans son cabinet, rue des Tanneurs.\nTon dossier était complet. Au sous-sol, la brigade a trouvé six lits, et six personnes endormies sous sédatifs. Vivantes.\nLe septième lit portait ton nom. Il était fait.`,
  last:'Jour 7, 9 h 40. Le sujet 7 a dormi huit heures d\'affilée. Personne n\'est venu. — fin de la surveillance',
  p:()=>`Le bon nom, trois preuves, et des gens prêts à témoigner. Adrien, Léa, Samir, Jo, Clara et Inès rentrent chez eux. NOCTIS s'est désinstallé tout seul à 6 h 02.`},
 good:{t:'Le septième dossier',cls:'',st:'VISITE REPORTÉE',
  d7:()=>`Victor Lenoir a été arrêté à 6 h 02, rue des Tanneurs.\nMais le dossier ne tenait pas : il sera libre dans 48 heures.\nSur son bureau, sept dossiers. Le septième porte ton nom, et une nouvelle date.`,
  last:'Jour 9, 3 h 12. Visite reportée, pas annulée. — V.',
  p:()=>`Tu avais le bon nom. ${proofCount()<3?`Mais il manquait : ${SLOTS.filter(s=>!slotOk(s)).map(s=>s.q.toLowerCase()).join(' ; ')}.`:'Mais personne n\'était là pour témoigner avec toi.'} Les disparus n'ont pas été retrouvés. Lui sait où tu dors.`},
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
  d7:()=>!S.endDoor?`Ton rapport est parti à 2 h 50. Il l'a su avant le procureur.\nTu avais pris trop de risques : il connaissait ton nom, ton visage, ta fenêtre.\nÀ 3 h 12, ta porte s'est déverrouillée toute seule.`:`On a frappé. Tu as ouvert.\nSur le palier, personne. Seulement l'odeur de la pluie,\net des traces mouillées qui entrent dans le bureau, derrière toi.`,
  last:()=>S.endDoor?`Jour ${S.day}, 3 h 12. On m'a ouvert. — V.`:'Jour 7, 3 h 12. Je savais où te trouver. — V.',
  p:()=>!S.endDoor?`Trop de risques pris (danger ${danger()} sur 4). Le nom écrit dans le rapport n'y changeait plus rien : il est arrivé avant la police.`:'Tu as ouvert la porte au lieu de finir l\'enquête. Il n\'attendait que ça.'}
};
const WRONG={
 julien:()=>`À 6 h 02, la police canadienne a interpellé Julien Ferrand à Montréal.\nIl n'avait pas quitté le pays depuis août. Il a été relâché à midi.\nÀ 3 h 12, ta porte s'est déverrouillée toute seule.`,
 theo:()=>`Théo Marchal a été arrêté chez lui à 6 h 02. Il a tout avoué : les données revendues.\nPas les disparitions. Personne ne l'a cru, sauf toi, trop tard.\nÀ 3 h 12, ta porte s'est déverrouillée toute seule.`,
 delorme:()=>`Marc Delorme a été placé en garde à vue. Son article sur NOCTIS ne paraîtra jamais.\nIl répétait un nom : « Cabinet V.L. ». Personne ne l'a noté.\nÀ 3 h 12, ta porte s'est déverrouillée toute seule.`,
 pons:()=>`Gérard Pons, ton voisin, a été arrêté devant sa Peugeot grise.\nDerrière lui, la berline noire a démarré doucement, tous feux éteints.\nÀ 3 h 12, elle s'est garée sous ta fenêtre.`,
 sacha:()=>`Sacha Roy a été arrêtée à 6 h 02. Elle hurlait « le sous-sol, le sous-sol ».\nPersonne ne l'a écoutée. C'était la seule à savoir où ils dormaient.\nÀ 3 h 12, ta porte s'est déverrouillée toute seule.`
};
const END_ORDER=['dawn','good','wrong','bad','sync','door'];
