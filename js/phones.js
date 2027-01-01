/* Session 7 · les téléphones des disparus : contenu et interface.
   Chaque élément peut porter un indice (ev) ajouté au carnet quand on l'ouvre. */
/* petites scènes dessinées pour les photos */
const SCN={
 rue:'<rect width="120" height="90" fill="#0b0e15"/><path d="M0 62h120v28H0z" fill="#181a20"/><path d="M88 8h12v3H91v60h-3z" fill="#333"/><circle cx="99" cy="13" r="4" fill="#ffc46b"/><path d="M99 13 78 72h42z" fill="#ffc46b" opacity=".16"/><path d="M22 66l7-12h26l9 12h8v10H14V66z" fill="#050608"/><circle cx="26" cy="77" r="5"/><circle cx="60" cy="77" r="5"/>',
 lac:'<rect width="120" height="90" fill="#8fb6d8"/><path d="M0 46 30 22l22 20 24-28 44 34v8H0z" fill="#5f7f8f"/><path d="M0 52h120v38H0z" fill="#3f7ba0"/><circle cx="48" cy="54" r="7" fill="#d9a887"/><circle cx="68" cy="54" r="7" fill="#c99877"/><path d="M36 90c0-34 24-34 24 0zM57 90c0-34 24-34 24 0z" fill="#a3432f"/>',
 lit:'<rect width="120" height="90" fill="#0a0c12"/><path d="M12 56h96v24H12z" fill="#2b3040"/><path d="M12 44h26v14H12z" fill="#59607a"/><circle cx="30" cy="48" r="7" fill="#8d7868"/><path d="M38 52h70v12H38z" fill="#3c435a"/><path d="M92 6h22v60H92z" fill="#040507"/><path d="M96 66V30a7 7 0 0 1 14 0v36z" fill="#000"/>',
 cabinet:'<rect width="120" height="90" fill="#3a332b"/><rect x="40" y="10" width="40" height="80" fill="#1a1410"/><circle cx="74" cy="52" r="2" fill="#c9a86a"/><rect x="88" y="28" width="26" height="17" fill="#c9a86a"/><path d="M92 33h18M92 37h18M92 41h11" stroke="#3a2a10"/>',
 soussol:'<rect width="120" height="90" fill="#0c0f0e"/><path d="M0 60h120v30H0z" fill="#161a18"/><g fill="#5b6660"><path d="M6 50h22v14H6zM36 50h22v14H36zM66 50h22v14H66zM96 50h22v14H96z"/></g><g fill="#aab5ae"><path d="M6 46h8v6H6zM36 46h8v6h-8zM66 46h8v6h-8z"/></g><path d="M56 0h8l10 34H46z" fill="#e9f2d8" opacity=".14"/>',
 chat:'<rect width="120" height="90" fill="#6d5a48"/><path d="M34 90c0-34 6-44 8-56l9 9h18l9-9c2 12 8 22 8 56z" fill="#1c1a1a"/><circle cx="53" cy="52" r="3" fill="#ffd34d"/><circle cx="67" cy="52" r="3" fill="#ffd34d"/>',
 porte:'<rect width="120" height="90" fill="#14110f"/><rect x="42" y="8" width="36" height="82" fill="#3a2a1e"/><rect x="46" y="8" width="32" height="82" fill="#020203"/><path d="M42 8h6v82h-6z" fill="#6d4b32"/>'
};
const scene=k=>`<svg viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCN[k]}</svg>`;
const APPS={msg:'Messages',photo:'Photos',pay:'Paiements',map:'Trajets',nx:'NOCTIS'};
const JO_TXT=`Il signe OSSIAN. Il m'a choisi parce que je vis seul.
Il m'a vu en vrai, dans son cabinet, rue des Tanneurs.
Au sous-sol, il y a des lits.
Je ne ferme plus la porte la nuit. NOCTIS la déverrouille.`;
const TEL={
 adrien:{n:'Adrien',day:2,sub:'34 ans, Lyon. Disparu le 2 octobre.',
  msg:[
   {w:'Cabinet V.L.',ev:'conseil',l:[['eux','16 sept.','Bonsoir Adrien. Voici le lien pour installer NOCTIS. Il veillera sur vos nuits.'],['moi','16 sept.','Merci docteur. Je l\'installe ce soir.'],['eux','1er oct., 03:12','Vous dormez ?']]},
   {w:'Julien',ev:'julien',kn:'julien',l:[['eux','24 sept.','Tu ne réponds plus ?'],['eux','24 sept.','Tu vas le regretter, Adrien.'],['eux','28 sept.','Pardon. Je suis loin, je n\'aurais pas dû.']]},
   {w:'Maman',l:[['eux','29 sept.','Tu dors mieux, mon grand ?'],['moi','29 sept.','Je crois. Je ne me souviens plus de mes nuits.']]}],
  photo:[{s:'chat',t:'Son chat, Biscotte. Un voisin l\'a recueilli.'},{s:'rue',t:'1er octobre, 23 h 40. Une berline noire, en bas de chez lui. Il a écrit : « trois soirs de suite ».'}],
  pay:[['12 sept.','Cabinet V.L., médecine du sommeil','45,00 €','vl_pay'],['15 sept.','Monoprix','32,18 €'],['12 oct.','Cabinet V.L., médecine du sommeil','45,00 €','vl_pay']],
  map:[['30 sept.','Domicile, travail, domicile'],['1er oct.','Domicile toute la journée'],['2 oct., 03:12','Domicile. Puis le signal se perd.']],
  nx:`14 sept. Troisième nuit sans dormir.
16 sept. Le médecin m'a conseillé NOCTIS.
21 sept. NOCTIS me souhaite bonsoir. Il connaît l'heure exacte chez moi.
28 sept. Je dors mieux. Ou alors je ne me souviens plus.
2 oct., 03:12. [fin du journal]`},
 lea:{n:'Léa',day:3,sub:'27 ans, Lille. Disparue le 19 octobre.',
  msg:[
   {w:'Cabinet V.L.',ev:'lea_doc',l:[['eux','2 oct.','Pour adapter le traitement : vivez-vous seule ?'],['moi','2 oct.','Oui, pourquoi ?'],['eux','2 oct.','Parfait. Installez NOCTIS ce soir.']]},
   {w:'Marc Delorme',ev:'delorme',kn:'delorme',l:[['eux','14 oct.','Bonjour, je suis journaliste. Je voudrais vous parler de NOCTIS.'],['moi','14 oct.','Je ne comprends pas ce que vous voulez.']]},
   {w:'Sonnette connectée',ev:'lea_312',l:[['eux','18 oct., 03:12','Quelqu\'un a sonné. Personne à l\'image.'],['eux','19 oct., 03:12','Porte déverrouillée.']]}],
  photo:[{s:'porte',t:'18 octobre, 03 h 14. Sa porte d\'entrée, ouverte sur le noir.'}],
  pay:[['2 oct.','Cabinet V.L., médecine du sommeil','45,00 €','lea_doc'],['9 oct.','Librairie du Vieux-Lille','18,90 €']],
  map:[['18 oct.','Domicile'],['19 oct., 03:12','En mouvement, vers une adresse inconnue.']],
  nx:`5 oct. J'ai installé NOCTIS, comme le médecin me l'a conseillé.
11 oct. Chaque matin, il m'écrit : « Endormie à 0 h 47. » Il ne se trompe jamais.
18 oct. On a sonné à 3 h 12. Personne.
19 oct. [fin du journal]`},
 samir:{n:'Samir',day:3,sub:'41 ans, Marseille. Disparu le 4 novembre.',
  lock:{type:'code',ok:['0312'],ph:'4 chiffres',q:'Téléphone verrouillé',notes:['Rappel : mon code, c\'est l\'heure à laquelle NOCTIS écrit, chaque nuit.']},
  msg:[
   {w:'Cabinet V.L.',ev:'samir_doc',l:[['eux','20 oct.','Votre insomnie se soigne. Installez NOCTIS, nous suivrons vos nuits.'],['eux','3 nov., 03:12','Pourquoi copiez-vous nos messages, Samir ?']]},
   {w:'Théo, support NOCTIS',ev:'theo_logs',kn:'theo',l:[['eux','31 oct., 15:04','Vérification de routine de votre compte. Bonne journée !']]}],
  photo:[{s:'rue',t:'2 novembre. La même berline noire. Marseille est à trois heures de Lyon.'}],
  pay:[['20 oct.','Cabinet V.L., médecine du sommeil','45,00 €','samir_doc'],['30 oct.','Clé USB 64 Go','12,00 €']],
  map:[['3 nov.','Travail, domicile'],['4 nov., 03:12','En mouvement, vers une adresse inconnue.']],
  nxev:'samir',nx:`Ce que NOCTIS écrit chaque nuit à 03:12, puis efface. J'ai tout copié :
SUJET 3. Vit seul. Sommeil profond à 3 h 12.
Porte : serrure connectée. Voisins absents le week-end.
VISITE : 4 nov.
SUJET 7 : en préparation.`},
 jo:{n:'Jo',day:4,sub:'19 ans, Nantes. Disparition le 22 novembre.',
  msg:[{w:'Cabinet V.L.',l:[['eux','10 nov.','Venez plutôt au cabinet. Ce sera plus simple.'],['eux','22 nov., 03:12','Vous dormez ?']]},
   {w:'Lina',l:[['eux','20 nov.','T\'écris à l\'envers maintenant ?'],['moi','20 nov.','NOCTIS ne sait pas lire dans un miroir.']]}],
  photo:[{s:'cabinet',t:'La plaque d\'un cabinet, rue des Tanneurs. Le nom est rayé. Il reste « Dr V. L ».'},{s:'rue',t:'21 novembre. La berline, garée en bas. Le début de la plaque : EV-3.'}],
  pay:[['10 nov.','Train pour le cabinet','29,00 €']],
  map:[['10 nov.','14, rue des Tanneurs. Deux heures sur place.','','tanneurs'],['22 nov., 03:12','14, rue des Tanneurs. Dernier signal.','','tanneurs']],
  mirror:1,nxev:'tanneurs',nx:JO_TXT},
 clara:{n:'?',real:'Clara',day:5,sub:'31 ans, Strasbourg. Le compte a été effacé, le nom avec.',
  lock:{type:'nom',ok:['clara','clara weiss'],ph:'prénom',q:'À qui est ce téléphone ?',ev:'clara',notes:['Ce matin, NOCTIS m\'a dit que j\'avais bien dormi.','Le docteur m\'a rappelée. Il voulait savoir si mes voisins étaient partis.','Ai-je déjà donné mon adresse ? Je ne sais plus.','Rien ne bouge dans l\'immeuble depuis vendredi.','Avant de dormir, je laisse la lumière allumée. NOCTIS l\'éteint.']},
  msg:[{w:'Cabinet V.L.',ev:'clara',l:[['eux','25 nov.','Suivi terminé. Le Dr V. L. passera vous voir.'],['moi','25 nov.','Passer ? Chez moi ?'],['eux','30 nov., 03:12','Vous dormez ?']]},
   {w:'Sacha Roy',ev:'sacha',kn:'sacha',l:[['eux','28 nov.','Pars de chez toi. Cette nuit. Ne prends pas ton téléphone.'],['moi','28 nov.','Vous êtes qui ?'],['eux','28 nov.','Quelqu\'un qui a travaillé là-bas.']]}],
  photo:[{s:'porte',t:'29 novembre. Elle avait poussé une commode devant la porte. La commode est contre le mur.'}],
  pay:[['4 nov.','Cabinet V.L., médecine du sommeil','45,00 €','vl_pay']],
  map:[['30 nov., 03:12','En mouvement, vers la rue des Tanneurs.']],
  nxev:'admin',nx:`Historique de la serrure connectée
27 nov. 03:12   admin_vl   OUVERTE
28 nov. 03:12   admin_vl   OUVERTE
29 nov. 03:12   admin_vl   OUVERTE
30 nov. 03:12   admin_vl   OUVERTE
Lecture du compte, en journée : t.marchal`},
 ines:{n:'Inès',day:6,sub:'23 ans, Rennes. Disparue le 6 décembre.',light:1,
  msg:[{w:'Sacha Roy',ev:'sacha',kn:'sacha',l:[['eux','2 déc.','Je travaillais pour lui. Il m\'a dit de ne jamais descendre au sous-sol.'],['moi','2 déc.','Et tu es descendue ?'],['eux','2 déc.','Oui.']]},
   {w:'Marc Delorme',kn:'delorme',l:[['moi','4 déc.','Si je disparais, cherchez le médecin, pas l\'appli.']]}],
  photo:[{s:'lit',t:'5 décembre. Elle dort. Elle n\'a pas pris cette photo.'}],
  pay:[['1er déc.','Verrou en acier','39,90 €']],
  map:[['6 déc., 03:12','14, rue des Tanneurs.']],
  nxev:null,nx:`1er déc. J'ai compris. Les six, c'est le même médecin.
3 déc. Son vrai nom, je l'ai écrit dans le noir. NOCTIS baisse toujours la luminosité, il ne le verra pas :
@@
5 déc. Il sait qu'un enquêteur reprendra nos dossiers. Il lui a déjà fait installer NOCTIS. Il y a des mois.
6 déc., 03:12. [fin du journal]`},
 sacha:{n:'Sacha',day:6,when:()=>S.ch.sacha==='report',sub:'29 ans. Morane l\'a convoquée. Elle n\'est jamais arrivée.',
  msg:[{w:'Toi',l:[['moi','hier','Je t\'avais demandé de me croire.']]},{w:'Cabinet V.L.',kn:'lenoir',l:[['eux','juin','Votre contrat d\'infirmière de nuit est terminé.'],['eux','cette nuit, 03:12','Bon retour parmi nous, Sacha.']]}],
  photo:[{s:'soussol',ev:'soussol',t:'14, rue des Tanneurs, le sous-sol. Des lits alignés. Sur une blouse, un nom brodé : Dr V. Lenoir.'}],
  pay:[['janv. à juin','Salaire, Cabinet V.L. SARL','1 940,00 €','sacha_pay']],
  map:[['cette nuit','14, rue des Tanneurs. Dernier signal.']],nx:'Sacha n\'a jamais installé NOCTIS.'},
 moi:{n:'Toi',day:1,sub:'Ton propre téléphone.',
  msg:[{w:'Maman',l:[['eux','hier','Tu dors un peu ? Tu as l\'air à bout, au téléphone.']]},
   {w:'Numéro masqué',from:3,l:[['eux','03:12',()=>`Bonne nuit, ${N()}.`]]}],
  photo:[{s:'lac',t:'Toi et ta sœur Camille, l\'été dernier.'},{s:'lit',from:5,ev:'moi_photo',t:'Toi, endormi·e. Prise à 3 h 12, avec ton propre téléphone.'}],
  pay:[['12 sept.','Pharmacie des Tanneurs','8,40 €']],
  map:[['14 sept.','14, rue des Tanneurs. Une heure sur place.','','moi_trajet'],['hier','Bureau, domicile']],
  nx:()=>S.day>=3?`Journal de ${N()}, tenu par NOCTIS.\nAppareil : ${D.os}, ${D.br}. Écran ${D.scr}.\n${D.city?'Se connecte depuis '+D.city+'.\n':''}Compte créé : le 12 septembre.`:'NOCTIS n\'est pas installé sur ce téléphone.\nIl reste pourtant une icône, grisée.'}
};
const T1={v:null,app:null,sub:null,mirror:false,lum:20,err:''};
const telOpenable=k=>TEL[k]&&TEL[k].day<=S.day&&(!TEL[k].when||TEL[k].when());
const telLocked=k=>TEL[k].lock&&!S.tel[k];
function telOpen(k){if(!telOpenable(k))return;uiOpen('tel');Object.assign(T1,{v:k,app:null,sub:null,mirror:false,lum:20,err:''});if(k!=='moi'&&!TEL[k].lock)S.tel[k]=1;telDraw()}
function telClue(ev,kn){if(kn)S.known[kn]=1;if(ev)addEv(ev);if(T1.v!=='moi')S.telSeen[T1.v]=1;save();todoDraw()}
const seenEv=ev=>ev&&S.ev[ev]?'<i class="tk">dans le carnet</i>':'';
function telBody(){const k=T1.v,P=TEL[k],a=T1.app,day=x=>!x.from||x.from<=S.day,tx=t=>esc(typeof t==='function'?t():t);
  if(telLocked(k)){const L=P.lock;return`<div class="tlock"><b class="tclk">${gameTime()}</b><div class="tnotes"><small>Notes, sur l'écran verrouillé</small>${L.notes.map(n=>`<p>${esc(n)}</p>`).join('')}</div><form id="tform" autocomplete="off"><label for="tin">${L.q}</label><input id="tin" maxlength="14" ${L.type==='code'?'inputmode="numeric"':''} placeholder="${L.ph}"><button>Déverrouiller</button></form><p class="terr" role="status">${esc(T1.err)}</p></div>`}
  if(!a)return`<div class="thome"><b class="tclk">${gameTime()}</b><p>${esc(P.sub)}</p><div class="tapps">${Object.keys(APPS).map(x=>`<button data-app="${x}"><span class="ta ta-${x}">${x==='nx'?ic('noctis'):TI[x]}</span>${APPS[x]}</button>`).join('')}</div></div>`;
  let h='';
  if(a==='msg'){const L=P.msg.filter(day);h=T1.sub===null?L.map((m,i)=>`<button class="trow" data-sub="${i}"><b>${esc(m.w)}</b><small>${tx(m.l[m.l.length-1][2])}</small></button>`).join('')
    :`<h4>${esc(L[T1.sub].w)}</h4>${L[T1.sub].l.map(([w,d,t])=>`<div class="tb ${w}"><small>${esc(d)}</small>${tx(t)}</div>`).join('')}${seenEv(L[T1.sub].ev)}`}
  if(a==='photo'){const L=P.photo.filter(day);h=T1.sub===null?`<div class="tph">${L.map((p,i)=>`<button data-sub="${i}" aria-label="Photo ${i+1}">${scene(p.s)}</button>`).join('')}</div>`:`<div class="tbig">${scene(L[T1.sub].s)}</div><p class="tcap">${esc(L[T1.sub].t)}</p>${seenEv(L[T1.sub].ev)}`}
  if(a==='pay')h=P.pay.map(([d,l,m,ev],i)=>`<button class="trow pay" data-line="${i}"><span><b>${esc(l)}</b><small>${esc(d)}</small></span><span>${m}</span>${seenEv(ev)}</button>`).join('')+'<p class="tcap">Touche une ligne pour l\'examiner.</p>';
  if(a==='map')h=P.map.map(([d,l,,ev],i)=>`<button class="trow" data-line="${i}"><b>${esc(l)}</b><small>${esc(d)}</small>${seenEv(ev)}</button>`).join('')+'<p class="tcap">Touche une ligne pour l\'examiner.</p>';
  if(a==='nx'){let t=typeof P.nx==='function'?P.nx():P.nx;
    if(P.mirror)h=`<pre class="tj ${T1.mirror?'':'mir'}">${esc(t)}</pre><button class="tbtn" id="tmir">${T1.mirror?'Baisser le miroir':'Lire dans un miroir'}</button>`;
    else if(P.light)h=`<pre class="tj">${esc(t).replace('@@',`<span class="tdark" style="color:rgba(236,232,255,${clamp((T1.lum-55)/40,0,1)})">Dr VICTOR LENOIR</span>`)}</pre><label class="tlum">Luminosité<input type="range" id="tlum" min="10" max="100" value="${T1.lum}"></label>`;
    else h=`<pre class="tj">${esc(t)}</pre>`;h+=seenEv(P.nxev)}
  return`<div class="tapp"><h3>${APPS[a]}</h3>${h}</div>`}
const TI={msg:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H10l-5 4v-4H4z" fill="#fff"/></svg>',photo:'<svg viewBox="0 0 24 24"><path d="M3 6h18v13H3z" fill="#fff"/><path d="m5 17 5-6 4 4 2-2 3 4z" fill="#b0563f"/></svg>',pay:'<svg viewBox="0 0 24 24"><path d="M3 6h18v12H3z" fill="#fff"/><path d="M3 9h18v3H3z" fill="#2f5d46"/></svg>',map:'<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 1 6 6c0 5-6 12-6 12S6 14 6 9a6 6 0 0 1 6-6z" fill="#fff"/><circle cx="12" cy="9" r="2.4" fill="#2d5a86"/></svg>'};
function telDraw(){const k=T1.v,tabs=Object.keys(TEL).filter(x=>x!=='moi'&&telOpenable(x)),lk=telLocked(k),P=TEL[k];
  const keep=$('tscr')&&T1.last===k+T1.app+T1.sub?$('tscr').scrollTop:0;T1.last=k+T1.app+T1.sub;
  $('tel').innerHTML=`<div class="telw"><div class="tside"><h2>${k==='moi'?'Ton téléphone':'Téléphones sous scellés'}</h2>${k==='moi'?'':`<div class="ttabs">${tabs.map(x=>`<button data-v="${x}" class="${x===k?'on':''}">${esc(telLocked(x)&&TEL[x].real?'Victime 5':TEL[x].real||TEL[x].n)}</button>`).join('')}</div>`}<p class="tgoal">${k==='moi'?'Rien ne t\'oblige à regarder. Mais tu peux.':`Question du jour : ${esc(QD[S.day]?QD[S.day].q:'')}`}</p><button class="tclose" id="tclose">Reposer le téléphone</button></div>
   <div class="tphone ${k==='moi'?'':'bag'}"><div class="tscreen" id="tscr">${telBody()}</div>${lk?'':`<div class="tnav"><button id="tback" ${T1.app?'':'disabled'}>Retour</button></div>`}</div></div>`;
  $('tscr').scrollTop=keep;
  const f=$('tform');if(f){if(!MOBILE)$('tin').focus();f.onsubmit=e=>{e.preventDefault();const L=P.lock,v=norm($('tin').value).replace(L.type==='code'?/\D/g:/^$/,'');if(!v)return;
    if(L.ok.includes(v)){S.tel[k]=1;T1.err='';blip(660,.2,.05);if(L.ev)telClue(L.ev);save();todoDraw()}else{bump(3);blip(110,.3,.08,'square');T1.err=L.type==='code'?'Mauvais code. Relis la note au-dessus.':'Ce n\'est pas ce prénom. Regarde le début de chaque ligne.'}telDraw()}}
  const lu=$('tlum');if(lu)lu.oninput=()=>{T1.lum=+lu.value;document.querySelector('.tdark').style.color=`rgba(236,232,255,${clamp((T1.lum-55)/40,0,1)})`;if(T1.lum>80&&!S.ev.ines)telClue('ines','lenoir')}}
$('tel').addEventListener('click',e=>{const q=s=>e.target.closest(s),P=TEL[T1.v];if(!P)return;const day=x=>!x.from||x.from<=S.day;
  if(q('#tclose'))return telClose();
  const v=q('[data-v]'),a=q('[data-app]'),s=q('[data-sub]'),l=q('[data-line]');
  if(v){click();return telOpen(v.dataset.v)}
  if(a){click();T1.app=a.dataset.app;T1.sub=null;if(T1.app==='nx'&&P.nxev&&!P.mirror)telClue(P.nxev);else if(T1.v!=='moi'){S.telSeen[T1.v]=1;todoDraw()}}
  else if(s){click();T1.sub=+s.dataset.sub;const it=P[T1.app].filter(day)[T1.sub];telClue(it.ev,it.kn)}
  else if(l){const r=P[T1.app][+l.dataset.line];click();if(r[3])telClue(r[3]);else toast('Rien d\'anormal sur cette ligne.')}
  else if(q('#tmir')){click();T1.mirror=!T1.mirror;if(T1.mirror)telClue('tanneurs')}
  else if(q('#tback')){click();if(T1.sub!==null)T1.sub=null;else T1.app=null}
  else return;telDraw()});
function telClose(){uiClose();afterTel()}
