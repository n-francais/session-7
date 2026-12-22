/* Session 7 · routine, appels, carnet, choix, nuit de la panne, conséquences */
Object.assign(S,{ch:{},qa:{},calls:{},hints:{},tel:{},telSeen:{},seen:{},proof:{},flags:{},skip:false,struck:false,torch:false,bolt:false,visit:null});

/* ---------- Panneaux par-dessus le bureau ou l'ordinateur ---------- */
let UI=null;
function uiOpen(id){if(UI&&UI!==id)$(UI).hidden=true;UI=id;$(id).hidden=false;$('prompt').hidden=true;$('onote').hidden=true;
  if(S.mode==='office'&&O.on){if(O.mode==='inspect'&&O.back){T3.cam.position.copy(O.back[0]);T3.cam.quaternion.copy(O.back[1]);O.tw=null}if(O.mode==='manip')manClose();O.mode='ui';O.keys={};O.near=null}try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}}
function uiClose(){if(UI)$(UI).hidden=true;UI=null;if(S.mode==='office'&&O.mode==='ui')O.mode='walk';O.near=null;S.last=Date.now();todoDraw()}
/* dialogue à grandes cartes : sert aux appels et aux choix. Le temps est arrêté. */
let DLG=null;
function dialog(o){return new Promise(res=>{uiOpen('dlg');const run=S.running;S.running=false;
  $('dlg').innerHTML=`<div class="dw" role="dialog" aria-modal="true" aria-label="${esc(o.who)}"><div class="dsay"><b>${esc(o.who)}</b><p>${esc(o.text)}</p></div>${o.q?`<h2>${esc(o.q)}</h2>`:''}<div class="dopts ${o.opts.length===1?'one':''}">${o.opts.map((c,i)=>`<button data-i="${i}">${o.opts.length>1?`<i>${i+1}</i>`:''}<span><b>${esc(c.t)}</b>${c.s?`<small>${esc(c.s)}</small>`:''}</span></button>`).join('')}</div>${o.big?'<p class="dfoot">Ce choix change la suite. Le temps est arrêté : prends ton temps.</p>':''}</div>`;
  DLG=i=>{if(!o.opts[i])return;DLG=null;click();S.running=run;uiClose();res(o.opts[i].v??i)};if(o.opts.length===1)$('dlg').querySelector('button').focus()})}
$('dlg').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b&&DLG)DLG(+b.dataset.i)});
document.addEventListener('keydown',e=>{if(DLG&&/^[1-4]$/.test(e.key)){e.preventDefault();DLG(+e.key-1);return}
  if(e.key==='Escape'&&UI&&UI!=='dlg'){e.preventDefault();e.stopImmediatePropagation();UI==='tel'?telClose():uiClose();return}
  if(!S.running||UI||e.repeat||/INPUT|SELECT/.test(e.target.tagName))return;
  if(e.key==='c'||e.key==='C')carnetOpen();if((e.key==='f'||e.key==='F')&&S.day===4&&S.mode==='office')torchToggle()},true);

/* ---------- Questions du jour ---------- */
/* need : un indice à choisir par groupe, n'importe lequel du groupe convient */
const QD={
 1:{q:'À quelle heure disparaissent les victimes ?',need:[['r_dos']],r:'Toutes à 3 h 12, à la minute près. Ce n\'est pas un hasard.',h:'Prends le rapport posé sur le bureau et retourne-le (touche R).'},
 2:{q:'Qui a conseillé NOCTIS à Adrien ?',need:[['conseil','vl_pay']],r:'Un médecin du sommeil, le Cabinet V.L. C\'est lui qui a envoyé le lien.',h:'Ouvre les messages d\'Adrien. Qui lui a envoyé le lien ?'},
 3:{q:'Qu\'ont Léa et Samir en commun ?',need:[['lea_doc','lea_312'],['samir_doc','samir']],r:'Le même cabinet, la même appli, la même heure. Quelqu\'un choisit des gens qui vivent seuls.',h:'Il faut un indice de Léa et un de Samir. Le code de Samir est l\'heure que tu vois partout.'},
 4:{q:'Qui surveille ton immeuble ?',need:[['plate']],r:'La berline noire appartient au Cabinet V.L., gérant Victor Lenoir.',h:'Il te faut la plaque de la berline : depuis la fenêtre, ou au dos du PV sur ton bureau. Ensuite, donne-la-moi au téléphone.'},
 5:{q:'Qui ouvre les portes à 3 h 12 ?',need:[['admin','registre','faux']],r:'Un compte administrateur, admin_vl, commande les serrures connectées. Il appartient au cabinet.',h:'Le prénom se lit au début de chaque ligne, sur l\'écran verrouillé. Ensuite, ouvre NOCTIS sur ce téléphone.'},
 6:{q:'Qui est le tueur ?',r:'',h:'Le journal d\'Inès cache un nom. Monte la luminosité de son téléphone. Puis remplis le rapport, sur l\'ordinateur.'}
};
const answered=d=>d===6?!!S.acc:!!S.qa[d];

/* ---------- Routine : le post-it ---------- */
const CHANGED={2:['releve','factures','window'],3:['journal','pv','window','factures'],4:['scelles','window','enveloppe','repondeur'],5:['card','window','repondeur','manteau'],6:['board','photo','window','repondeur','door']};
const telToday=()=>Object.keys(TEL).filter(k=>k!=='moi'&&TEL[k].day===S.day&&telOpenable(k)&&k!=='sacha');
function routine(){const d=S.day;
  if(d===1)return[
   ['Décrocher le téléphone fixe','Vise le téléphone noir, à droite de l\'écran, et appuie sur E.',()=>S.calls[1]],
   ['Retourner le rapport','Prends le rapport à gauche sur le bureau, puis appuie sur R.',()=>S.ev.r_dos],
   ['Lire le courrier','Assieds-toi à l\'ordinateur et ouvre la Messagerie.',()=>S.read.m1],
   ['Ouvrir une fiche','Dans Dossiers, puis Victimes, ouvre la fiche de quelqu\'un.',()=>S.read.fiche],
   ['Répondre à la question','Ouvre le carnet (touche C) et choisis l\'indice qui répond.',()=>S.qa[1]],
   ['Créer ton compte NOCTIS','Sur l\'ordinateur, ouvre NOCTIS. La nuit finira toute seule.',()=>S.account]];
  return[
   ['Écouter Morane','Le téléphone fixe est sur le bureau.',()=>S.calls[d]],
   [d===3?'Fouiller les deux téléphones':'Fouiller le téléphone','Il est sous scellé, à gauche du clavier.',()=>telToday().every(k=>S.telSeen[k]&&S.tel[k])],
   ['Voir ce qui a changé au bureau',{2:'Un relevé sur l\'armoire, des factures.',3:'Le journal, un PV, et la rue.',4:'Le carton de scellés, et la rue.',5:'Regarde près de la porte.',6:'Le tableau et ta photo.'}[d],()=>CHANGED[d].some(i=>S.seen[d+i])],
   d===6?['Envoyer le rapport','Sur l\'ordinateur, icône Rapport.',()=>S.acc]:['Répondre à la question','Dans le carnet (touche C).',()=>S.qa[d]],
   ['Aller dormir','Quand tu veux, avec le bouton ci-dessous.',()=>false]]}
let TODO_MIN=MOBILE||innerWidth<700;
function todoDraw(){const e=$('todo');if(!e)return;const on=S.running&&!S.inSum&&!S.over;e.hidden=!on||!!UI;if(!on)return;
  const L=routine(),nx=L.findIndex(r=>!r[2]()),pc=S.mode==='pc',min=TODO_MIN||pc&&!e.dataset.pcopen;e.classList.toggle('min',!!min);e.classList.toggle('inpc',pc);
  const odd=S.day===5&&S.calls[5]||S.day===6;
  e.innerHTML=`<button class="tdh" data-t="min" aria-expanded="${!min}"><b>Jour ${S.day}</b><span>${esc(QD[S.day].q)}</span></button>${min?`<p class="tdn">${nx<0?'Tout est fait.':esc(L[nx][0])}</p>`:`<ol>${L.map(([t,h,ok],i)=>`<li class="${ok()?'ok':i===nx?'now':''}">${esc(t)}${i===nx?`<small>${esc(h)}</small>`:''}</li>`).join('')}${odd?`<li class="odd ${S.struck===S.day?'ok':''}"><button data-t="strike">${S.day===5?'Laisser la porte ouverte':'Dormir. Dormir. Dormir.'}</button></li>`:''}</ol>`}
   <div class="tdb"><button data-t="carnet">Carnet</button>${S.day===4&&!pc?`<button data-t="torch">${S.torch?'Éteindre la lampe':'Allumer la lampe'}</button>`:''}${S.day>1||S.account?'<button data-t="sleep">Dormir</button>':S.skip?'':'<button data-t="skip">Passer l\'aide</button>'}</div>`}
$('todo').addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(!t)return;click();t.blur();
  ({min(){if(S.mode==='pc'){const d=$('todo').dataset;d.pcopen?delete d.pcopen:d.pcopen=1;TODO_MIN=false}else TODO_MIN=!TODO_MIN},carnet:carnetOpen,torch:torchToggle,sleep:trySleep,
   strike(){S.struck=S.day;if(S.mode==='pc')toast('Ce n\'est pas ton écriture.','bad');else note('Post-it','Ce n\'est pas ton écriture. Tu rayes la ligne.')},
   skip(){S.skip=true;S.calls[1]=1;S.read.m1=1;S.read.fiche=1;S.ev.r_dos=1;S.qa[1]=1;TODO_MIN=false}})[t.dataset.t]();todoDraw()});

/* ---------- Appels de Morane, sur le téléphone fixe ---------- */
const MOR={
 1:()=>`Bonsoir ${N()}. On va faire simple. Chaque nuit, je t'appelle, je te pose une question, et tu cherches la réponse. Le post-it te rappelle quoi faire. Tu peux le suivre, ou fouiller à ta façon : il y a toujours plus à trouver. Commence par le rapport sur ton bureau. Prends-le, et retourne-le.`,
 2:()=>'Le téléphone d\'Adrien Morel est sur ton bureau, sous scellé. Fouille-le comme si c\'était le tien : messages, paiements, photos. Je veux savoir qui lui a conseillé cette appli.',
 3:()=>'Deux téléphones ce soir, Léa et Samir. Ils ne se connaissaient pas. Trouve ce qu\'ils avaient en commun. Celui de Samir est verrouillé, mais il a laissé une note.',
 4:()=>`Tout l\'immeuble est dans le noir. Prends la lampe de ton téléphone${MOBILE?'':', touche F'}. Celui de Jo est sur le bureau. Les voisins parlent d\'une berline noire. Et si quelqu\'un monte : pousse le verrou, éteins ta lampe, ne bouge plus.`,
 5:()=>'Écoute-moi bien. NOCTIS a pris la main sur ton ordinateur, il réécrit ton courrier. Je t\'ai envoyé un seul mail aujourd\'hui, à 21 h 40. Ce qui arrive à 3 h 12 ne vient pas de nous : signale les faux. Et trouve à qui est le téléphone de la victime 5.',
 6:()=>'Dernière nuit. Le procureur veut un nom et trois preuves : son lien avec les victimes, comment il ouvre les portes, et qu\'il était sur place. Le téléphone d\'Inès est sur ton bureau. Ferme ta porte.'
};
const plateKnown=()=>S.ev.pv_dos||S.ev.photo_b;
async function callMorane(){const d=S.day;
  if(!S.calls[d]){S.calls[d]=1;phoneBeep();await dialog({who:'Cdt. Hélène Morane',text:MOR[d](),opts:[{t:'Raccrocher'}]});save();if(d===5)todoDraw();return}
  if(d>=4&&plateKnown()&&!S.ev.plate){await dialog({who:'Cdt. Hélène Morane',text:'EV-312-OS… Attends. Berline noire, au nom du Cabinet V.L. SARL. Gérant : Victor Lenoir, 14, rue des Tanneurs. Note-le tout de suite.',opts:[{t:'Noter et raccrocher'}]});S.known.lenoir=1;addEv('plate');return}
  await dialog({who:'Cdt. Hélène Morane',text:answered(d)?'Tu as répondu à la question. Continue de fouiller si tu veux, ou va dormir.':QD[d].h,opts:[{t:'Raccrocher'}]})}

/* ---------- Carnet ---------- */
let CSEL=[],CMSG=null;
function carnetOpen(){if(UI==='dlg')return;CSEL=[];CMSG=null;uiOpen('cov');carnetDraw()}
function carnetDraw(){const d=S.day,Q=QD[d],need=Q.need?Q.need.length:0,done=answered(d),ev=Object.keys(EVID).filter(k=>S.ev[k]).sort((a,b)=>(S.evDay[b]||0)-(S.evDay[a]||0)),sus=Object.keys(SUSPECTS).filter(k=>S.known[k]);
  const box=document.querySelector('.cvin'),sc=box?box.scrollTop:0;
  $('cov').innerHTML=`<div class="cv" role="dialog" aria-label="Carnet d'enquête"><div class="cvh"><h2>${esc(Q.q)}</h2><button id="cvx">Fermer</button></div><div class="cvin"><section>
   ${done?`<p class="cvok">${esc(d===6?'Ton rapport est parti. Il ne reste qu\'à dormir.':Q.r)}</p>`:d===6?'<p>La réponse se donne dans le Rapport, sur l\'ordinateur : un nom et trois preuves.</p>':`<p>${need>1?`Choisis les ${need} indices qui répondent.`:'Choisis l\'indice qui répond.'}</p>`}
   ${ev.length?ev.map(k=>`<button class="cl ${CSEL.includes(k)?'sel':''}" data-clue="${k}" aria-pressed="${CSEL.includes(k)}" ${done||!need?'disabled':''}>${BONUS[k]?'<i>Bonus</i> ':''}${esc(EVID[k].t)}</button>`).join(''):'<p class="cve">Aucun indice pour l\'instant. Fouille le bureau.</p>'}</section>
   <section><h3>Suspects</h3>${sus.length?`<ul>${sus.map(k=>`<li class="${isCleared(k)?'clr':''}"><b>${esc(SUSPECTS[k].n)}</b><br>${esc(isCleared(k)?SUSPECTS[k].clear:SUSPECTS[k].r)}</li>`).join('')}</ul>`:'<p>Personne pour l\'instant.</p>'}
   ${Object.keys(S.qa).length?`<h3>Ce qu'on sait</h3><ul>${Object.keys(S.qa).map(x=>`<li>${esc(QD[x].r)}</li>`).join('')}</ul>`:''}</section></div>
   ${done?'':`<div class="cvb"><p class="${CMSG?'no':''}" role="status">${esc(CMSG||(S.hints[d]?'Morane : '+Q.h:''))}</p>${S.hints[d]?'':'<button id="cvh2">Demander un coup de pouce</button>'}${need?`<button class="cvgo" id="cvgo" ${CSEL.length===need?'':'disabled'}>Répondre</button>`:''}</div>`}</div>`;
  document.querySelector('.cvin').scrollTop=sc}
$('cov').addEventListener('click',e=>{const q=s=>e.target.closest(s),d=S.day,Q=QD[d];if(e.target===$('cov')||q('#cvx'))return uiClose();
  const c=q('[data-clue]');if(c){const k=c.dataset.clue;click();CMSG=null;CSEL=CSEL.includes(k)?CSEL.filter(x=>x!==k):[...CSEL,k].slice(-Q.need.length);return carnetDraw()}
  if(q('#cvh2')){click();S.hints[d]=1;CMSG=null;return carnetDraw()}
  if(q('#cvgo')){const ok=Q.need.every(g=>CSEL.some(k=>g.includes(k)));
    if(ok){S.qa[d]=1;blip(660,.25,.05);blip(990,.35,.04,'sine',.12);save()}else{bump(5);blip(110,.3,.07,'square');CMSG=Q.need.length>1&&Q.need.some(g=>CSEL.some(k=>g.includes(k)))?'Un des deux est bon. Cherche l\'autre.':'Ça ne répond pas à la question. NOCTIS note que tu hésites.'}
    CSEL=[];carnetDraw()}});

/* ---------- Choix des jours 2 à 5 ---------- */
/* tags : a = allié, d = danger, p = preuve */
const TREE=[
 {d:2,k:'theo',q:'Que dire à Théo ?',o:[{v:'police',t:'Dire que tu es de la police',c:'Il avoue plus tôt, mais efface ses traces.',g:'ad'},{v:'cover',t:'Rester sous couverture',c:'Il se confie au jour 5, registre à l\'appui.',g:'p'}]},
 {d:3,k:'delorme',q:'Aider Delorme ?',o:[{v:'share',t:'Partager le dossier',c:'Il t\'aide, mais le tueur sait que tu enquêtes.',g:'ad'},{v:'refuse',t:'Refuser',c:'Personne ne sait que tu enquêtes.',g:''}]},
 {d:4,k:'plaque',q:'Aller à la fenêtre ?',o:[{v:'look',t:'Lire la plaque',c:'Tu lis la plaque, mais on t\'a vu.',g:'pd'},{v:'hide',t:'Rester caché',c:'Personne ne t\'a vu. La plaque est aussi au dos du PV.',g:''}]},
 {d:5,k:'sacha',q:'Croire Sacha ?',o:[{v:'trust',t:'La croire',c:'Elle t\'aide au jour 6, mais NOCTIS la suit jusqu\'à toi.',g:'ad'},{v:'report',t:'La dénoncer à Morane',c:'Elle disparaît, et tu reçois son téléphone.',g:'p'}]}
];
const picked=n=>n.o.find(o=>o.v===S.ch[n.k]);
const tally=g=>TREE.filter(n=>{const o=picked(n);return o&&o.g.includes(g)}).length;
const danger=()=>tally('d');
/* l'ordonnance retrouvée dans le manteau fait du joueur un témoin : elle vaut un allié */
const allies=()=>tally('a')+(S.ev.ordo?1:0);
const CHOICE={
 2:{key:'theo',who:'Théo Marchal, support NOCTIS',text:'« Votre compte est tout neuf, et vous vous intéressez déjà à un disparu. Vous êtes qui, exactement ? »',q:'Que réponds-tu ?',opts:[{v:'police',t:'« Je suis de la police. »',s:'Il aura peur. Il parlera peut-être, ou il effacera quelque chose.'},{v:'cover',t:'« Un simple insomniaque. »',s:'Tu restes sous couverture. Il ne se méfiera pas, mais tu devras attendre qu\'il parle.'}]},
 3:{key:'delorme',who:'Marc Delorme, journaliste, au téléphone',text:'« J\'enquête aussi sur NOCTIS. Donnez-moi ce que vous avez, et je publie. À deux, on ira plus vite. Mais tout le monde le lira. »',q:'Tu partages ton dossier ?',opts:[{v:'share',t:'Partager le dossier',s:'Un journaliste à tes côtés. Mais ce qui est publié, le tueur le lit aussi.'},{v:'refuse',t:'Refuser',s:'Personne ne saura que tu enquêtes. Personne ne t\'aidera non plus.'}]},
 4:{key:'plaque',who:'Dans la rue',text:'Des phares balaient le plafond. Un moteur se coupe, juste en bas. La berline est là.',q:'Que fais-tu ?',opts:[{v:'look',t:'Aller à la fenêtre',s:'Tu peux lire la plaque. Mais s\'il lève les yeux, il te verra.'},{v:'hide',t:'Rester caché',s:'Il ne saura pas que tu es là. Il faudra trouver la plaque autrement.'}]},
 5:{key:'sacha',who:'Appel entrant sur le téléphone de Clara : Sacha Roy',text:'« Ne raccroche pas. J\'étais infirmière là-bas, je sais où ils sont. Ne dis à personne que j\'ai appelé, même pas à la police. »',q:'Que fais-tu ?',opts:[{v:'trust',t:'La croire',s:'Elle connaît les lieux. Mais elle est suivie, et on peut remonter jusqu\'à toi.'},{v:'report',t:'La dénoncer à Morane',s:'La brigade ira la chercher. Tu ne sais pas qui arrivera le premier.'}]}
};
let CHB=false;
async function playChoice(){const d=S.day,c=CHOICE[d];if(!c||S.ch[c.key]||CHB)return;CHB=true;
  if(d===3){sfx('repondeur_bip',.5);phoneBeep()}if(d===4){sfx('voiture_demarrage',.5,{lp:1200});if(T3fin)T3fin.uniforms.fear.value=.6}if(d===5)phoneBeep();
  const v=await dialog({...c,big:1});S.ch[c.key]=v;CHB=false;
  if(d===2){S.known.theo=1;toast(v==='police'?'Théo : « Je… je vous rappelle. »':'Théo : « Bien sûr. Dormez bien. »')}
  if(d===3){S.known.delorme=1;addEv('delorme');S.mode==='pc'?toast(v==='share'?'Delorme a reçu ton dossier.':'Delorme a raccroché.'):note('Marc Delorme',v==='share'?'« Merci. Vous aurez de mes nouvelles demain. »':'« Dommage. Faites attention à vous. »')}
  if(d===4){if(v==='look'){S.known.lenoir=1;S.mode==='office'&&O.on&&(O.mode='inspect',O.back=[T3.cam.position.clone(),T3.cam.quaternion.clone()],tweenTo([-3.2,1.66,.5],[-4.6,.95,.5],900,null));note('Fenêtre','EV-312-OS. Sur le pare-brise, un caducée : « Cabinet V.L., Dr V. Lenoir ». L\'homme au volant lève la tête vers toi.');addEv('plate');blip(55,1.4,.18,'sawtooth');T3.C1.beam.intensity=14}else note('Dans le noir','Tu restes contre le mur. Le moteur refroidit en cliquetant.');
    setTimeout(visitStart,6500)}
  if(d===5)S.mode==='pc'?toast(v==='trust'?'Sacha : « Demain. Je te dirai où. »':'Morane : « On va la chercher. »'):note('Sacha Roy',v==='trust'?'« Demain. Je te dirai où. »':'Morane envoie une voiture. Sur la ligne, Sacha a tout entendu.');
  save();todoDraw()}
/* les choix viennent quand on repose le téléphone fouillé */
function afterTel(){const d=S.day;if(![2,3,4,5].includes(d)||S.ch[CHOICE[d].key])return;if(!telToday().every(k=>S.tel[k]&&S.telSeen[k]))return;
  if(d===2)return;const n=S.day;setTimeout(()=>{if(S.running&&!UI&&S.day===n)playChoice()},1200)}
function pcChoice(){if(S.day===2&&S.telSeen.adrien&&!S.ch.theo)setTimeout(()=>{if(S.running&&!UI&&S.mode==='pc'&&S.day===2)playChoice()},2500)}

/* ---------- Aller dormir ---------- */
async function trySleep(){if(S.inSum||S.over||CHB)return;const d=S.day,say=(t,x)=>S.mode==='pc'?toast(x,'bad'):note(t,x);
  if(S.visit)return say('Pas maintenant','Il y a quelqu\'un dans l\'escalier.');
  if(d===1&&!S.account){say('Pas encore','Crée d\'abord ton compte NOCTIS, sur l\'ordinateur.');return}
  if(CHOICE[d]&&!S.ch[CHOICE[d].key]){await playChoice();if(d===4)return}
  if(d===4&&!S.events.visit)return;
  if(!answered(d)){const v=await dialog({who:`Jour ${d}`,text:d===6?'Ton rapport n\'est pas envoyé. Sans rapport, personne ne sera arrêté.':'Tu n\'as pas répondu à la question du jour. Tu peux dormir quand même, Morane finira par trouver sans toi.',q:'Aller dormir ?',opts:[{v:0,t:'Continuer à chercher'},{v:1,t:'Dormir quand même'}]});if(!v)return}
  endDay()}

/* ---------- Jour 4 : la lampe, l'escalier, la porte ---------- */
const LISTEN=8;
function torchToggle(){if(S.day!==4||S.mode!=='office')return;S.torch=!S.torch;click();noise();if(S.visit)paintThreat();todoDraw()}
function step(v){if(!AC)return;blip(64,.16,v,'sine');blip(38,.22,v*.8,'sine',.02)}
function visitStart(){if(S.day!==4||!S.running||S.events.visit)return;S.events.visit=1;S.bolt=false;const w=S.ch.delorme==='share'?28:42;if(UI&&UI!=='dlg')uiClose();
  S.visit={ph:'come',t:w,max:w,noise:false};blip(1400,.05,.1,'square');blip(900,.06,.1,'square',.09);if(T3fin)T3fin.uniforms.fear.value=.8;O.near=null;paintThreat()}
function paintThreat(){const e=$('threat'),v=S.visit;e.hidden=!v;if(!v)return;const at=v.ph==='at';e.classList.toggle('at',at);
  $('thT').textContent=at?'Il est derrière la porte. Ne bouge plus.':'Des pas dans l\'escalier. NOCTIS vient d\'ouvrir ta serrure.';$('thB').style.width=v.t/v.max*100+'%';
  $('thS').innerHTML=[['Verrou',S.bolt?'mis':'ouvert',S.bolt],['Lampe',S.torch?'allumée':'éteinte',!S.torch],...(at?[['Silence',v.noise?'rompu':'tenu',!v.noise]]:[])].map(([a,b,ok])=>`<span class="${ok?'ok':''}">${a} : ${b}</span>`).join('')}
function visitTick(){const v=S.visit;v.t--;
  if(v.ph==='come'){step(.08+.4*(1-v.t/v.max));setTimeout(()=>S.visit&&step(.06+.3*(1-v.t/v.max)),480);
    if(v.t<=0){Object.assign(v,{ph:'at',t:LISTEN,max:LISTEN,from:performance.now()+1500});O.near=null;doorKnock(3);if(T3fin)T3fin.uniforms.fear.value=1;setTimeout(()=>{if(S.visit===v)voice('j4_porte',{muffle:true,v:1.3})},1900)}}
  else{heart();if(v.t<=0)return visitEnd()}
  paintThreat()}
function noise(){const v=S.visit;if(v&&v.ph==='at'&&!v.noise&&performance.now()>v.from){v.noise=true;blip(180,.12,.12,'square');paintThreat()}}
function visitEnd(){const v=S.visit,score=+S.bolt+ +!S.torch+ +!v.noise;S.visit=null;S.events.vres=score;S.vres=score;O.near=null;paintThreat();bump([15,9,4,0][score]);
  const t=score===3?'Les pas redescendent. Il n\'a rien vu, rien entendu.':!S.bolt?'La poignée a tourné. La porte s\'est ouverte de dix centimètres, puis refermée. De l\'eau de pluie sur le seuil.':S.torch?'Il a vu la lumière sous la porte. Il a dit ton prénom, tout bas, puis il est reparti.':'Il t\'a entendu bouger. Il a ri doucement, puis il est reparti.';
  if(!S.bolt)speak(N(),{pitch:.2,srate:.6,v:.8});note('Silence',t);O.noteAt=performance.now()+3500;save();todoDraw()}

/* ---------- Indices bonus : le jour où ils deviennent trouvables ---------- */
const BONUS={photo_dos:1,carnet_num:1,fact_dos:3,old_acc:3,pv:3,delorme_clear:3,moi_trajet:1,ordo:4,voice:4,card:5,card_dos:5,moi_photo:5,seventh:6};
const bonusGot=()=>Object.keys(BONUS).filter(k=>S.ev[k]).length;
const bonusMax=d=>Object.keys(BONUS).filter(k=>BONUS[k]<=d).length;

/* ---------- Rapport : trois points à prouver ---------- */
const SLOTS=[
 {k:'lien',q:'Son lien avec les victimes',ok:['conseil','vl_pay','lea_doc','samir_doc','clara']},
 {k:'acces',q:'Comment il ouvre les portes à 3 h 12',ok:['registre','faux']},
 {k:'lieu',q:'Sa présence sur les lieux',ok:['plate','soussol']}
];
const slotOk=s=>s.ok.includes(S.proof[s.k]);
const proofCount=()=>SLOTS.filter(slotOk).length;

/* ---------- Fins : la première condition remplie l'emporte ---------- */
function endKey(){if(S.acc==='self'||S.sync>=100)return'sync';if(S.endDoor)return'door';if(!S.acc)return'bad';if(danger()>=3)return'door';if(S.acc!=='lenoir')return'wrong';return proofCount()===3&&allies()>=2?'dawn':'good'}
const FATE=()=>{const K=S.endK,ok=K==='dawn';return[
 S.ch.theo==='police'?`Théo Marchal a témoigné. ${ok?'Son récit a tenu devant le juge.':'Personne ne l\'a cru.'}`:S.ch.theo?'Théo Marchal a quitté NOCTIS. Son registre des accès est au dossier.':'',
 S.ch.delorme==='share'?`Marc Delorme a publié. ${ok?'Trois autres patients se sont fait connaître.':'L\'article a été retiré le lendemain, à 3 h 12.'}`:S.ch.delorme?'Marc Delorme cherche toujours. Il ne saura jamais que tu savais.':'',
 S.ch.sacha==='trust'?(ok?'Sacha Roy a guidé la brigade jusqu\'au sous-sol.':'Sacha Roy a changé de nom. Elle appelle parfois, sans rien dire.'):S.ch.sacha?(ok?'Sacha Roy a été retrouvée au sous-sol, vivante. Elle ne t\'a pas reparlé.':'Sacha Roy n\'est jamais arrivée au commissariat.'):''
].filter(Boolean)};
function treeHTML(){return`<div class="tree">${TREE.map(n=>`<div class="trd"><b>Jour ${n.d}</b><small>${esc(n.q)}</small></div><div class="tro">${n.o.map(o=>{const me=S.ch[n.k]===o.v;return`<div class="${me?'me':''}"><b>${me?esc(o.t):'?'}</b>${me?`<span>${esc(o.c)}</span><em>${[...o.g].map(g=>({a:'<i class="al">+ allié</i>',d:'<i class="da">+ danger</i>',p:'<i class="pr">+ preuve</i>'})[g]).join(' ')}</em>`:''}</div>`}).join('')}</div>`).join('')}</div>
  <p class="trs">Alliés : ${allies()}${S.ev.ordo?' (dont toi : ton ordonnance fait de toi un témoin)':''} · Danger : ${danger()} · Preuves du rapport : ${proofCount()}/3 · Indices bonus : ${bonusGot()}/${bonusMax(6)}</p>`}
document.addEventListener('pointerdown',()=>{if(S.visit&&S.mode==='office'&&UI)noise()},true);
