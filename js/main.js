/* Session 7 · déroulé des jours, fins, événements */
function show(id){if(id&&UI){$(UI).hidden=true;UI=null}for(const o of['intro','brief','sum','d7','end','alert'])$(o).hidden=o!==id}
async function typeInto(el,t,ms=28,skip){el.textContent='';for(let i=0;i<=t.length;i++){if(skip&&skip()){el.textContent=t;return}el.textContent=t.slice(0,i);if(i%5==0)click();await sleep(ms)}}
const SFX={};
async function sfx(k,v=.6,o={}){initAudio();if(!AC)return;try{if(SFX[k]===undefined){SFX[k]=null;const r=await fetch(`assets/sfx/${k}.mp3`);if(r.ok)SFX[k]=await AC.decodeAudioData(await r.arrayBuffer())}const b=SFX[k];if(!b)return;
  const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=o.rate||1;g.gain.value=v;let n=s;if(o.lp){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp;n=s.connect(f)}n.connect(g).connect(master);s.start(AC.currentTime+(o.at||0));return new Promise(r=>{s.onended=r;setTimeout(r,(b.duration+(o.at||0))*1000+100)})}catch(e){}}
async function doorKnock(n=3){for(let i=0;i<n;i++){sfx('porte_coup_0'+(1+i%3),.9,{lp:1400});await sleep(520)}if(!SFX.porte_coup_01)knock(n)}
function addEv(k){if(!k||S.ev[k])return false;S.ev[k]=1;S.evDay[k]=S.day;if(EVID[k]){if(S.mode==='pc'||UI)toast(EVID[k].t.slice(0,110)+(EVID[k].t.length>110?'…':''),'ev',5000);blip(880,.2,.05);blip(1320,.25,.03,'sine',.1)}
  if(['card','ordo','plate','ines','soussol'].includes(k))S.known.lenoir=1;if(k==='theo_logs')S.known.theo=1;if(k==='sacha')S.known.sacha=1;save();todoDraw();return true}
async function briefing(){show('brief');if(MOBILE)officePrep();let fast=false;$('brief').addEventListener('pointerdown',()=>fast=true,{once:true});
  await typeInto($('bstory'),`${N()}, brigade numérique, 21 h 50.\n\nSix personnes ont disparu en trois mois, dans six villes. Aucun corps, aucune effraction : leurs portes étaient déverrouillées. Sur leurs six ordinateurs, la même application de sommeil, NOCTIS.\n\nTa mission : créer un compte NOCTIS sous couverture depuis le PC du bureau, et observer de l'intérieur. Six nuits. Le septième jour, le procureur attend un nom.\n\nChaque nuit, le téléphone d'un disparu arrive sur ton bureau. Chaque nuit, une question. Fouille, réponds, et choisis à qui faire confiance.`,14,()=>fast);
  $('files').innerHTML=Object.keys(VICTIMS).map((k,i)=>{const x=VICTIMS[k];return`<div class="file" style="animation-delay:${i*.15}s"><div class="ph"><i></i><small>n° ${i+1}</small></div><div><b>${esc(x.n)}</b>${x.a} ans · ${esc(x.c)}<br>Disparu·e le ${esc(x.d)}<br>NOCTIS installé</div><span class="st">DISPARU·E</span></div>`}).join('');
  $('bgo').hidden=false;$('bgo').focus()}
function startDay(){S.el=0;S.syncAtDawn=S.sync;S.running=true;S.inSum=false;S.events={};S.torch=S.bolt=false;S.visit=null;paintSync();save();office()}
/* messages d'accueil de NOCTIS à chaque connexion (utilisent ce que le navigateur sait) */
function pcDayStart(){const d=S.day;setTimeout(()=>{
  if(d===1){toast(`Bonsoir. Il est ${heure()}${D.city?' à '+D.city:''}. NOCTIS est prêt à vous accueillir.`);setTimeout(()=>{if(!WM.wins.noctis)toast('Ouvrez NOCTIS pour créer votre compte.')},9000)}
  if(d===2){toast(`Bon retour, ${N()}. Vous avez dormi ${['moins de 4 h','4 heures','6 heures'][Math.floor(Math.random()*3)]}. Nous avons veillé.`)}
  if(d===3){toast(`Bonsoir ${N()}. Ton écran fait toujours ${D.scr}.`,'bad')}
  if(d===4){toast(`Tu as hésité ${S.st.bs} fois. Je les ai toutes notées.`,'bad')}
  if(d===5){toast('NOCTIS a été mis à jour. Nous avons trié votre courrier pour vous.','bad')}
  if(d===6){toast(`Dernière nuit, ${N()}. ${D.city?'Il fait froid à '+D.city+' ?':'Il fait froid chez toi ?'}`,'bad')}
},1200)}
const LEARN=[()=>[`ta ville : ${D.city||'pas encore'}`,`l'heure où tu te connectes : ${S.st.first}`,S.account?`tes nuits : ${S.account.sleep.toLowerCase()} de sommeil, ${S.account.alone?'tu vis seul·e':'tu ne vis pas seul·e'}`:'ton compte : pas encore créé'],()=>[`ton appareil : ${D.os}, ${D.br}`,`ton écran : ${D.scr}`],()=>[`ta vitesse de frappe : ${cps()||'?'} touches/s`,`tes hésitations : ${S.st.bs}`],()=>[D.bat?`ta batterie : ${D.bat.lvl} %`:`ton processeur : ${D.cores||'?'} cœurs`,`ton temps de présence : ${elapsed()}`],()=>[`tes absences : ${S.st.awayN}`,`où traîne ton curseur : ${quad()}`]];
function endDay(){if(S.inSum||S.over)return;S.inSum=true;S.running=false;closeAll();
  if(S.day>=6)return day7();
  const d=S.day,gain=Math.round(S.sync-S.syncAtDawn),L=LEARN[d-1](),Q=QD[d],node=TREE.find(n=>n.d===d),pk=node&&picked(node),left=bonusMax(d)-bonusGot();
  $('sumc').innerHTML=`<div class="shd"><h2>Fin du jour ${d}</h2><p>${d===1?'Tu t\'endors devant l\'écran, sans t\'en rendre compte. NOCTIS, lui, ne dort pas.':'3 h 12. L\'écran s\'éteint tout seul.'}</p></div><div class="sum">
   <div class="sring"><div class="ring ${S.sync>=60?'hot':''}" style="--p:${Math.floor(S.sync)}"><b>${Math.floor(S.sync)} %</b><small>synchronisé·e</small></div><p class="meta">+${gain} % cette nuit. Elle monte quand tu te trompes ou quand tu utilises NOCTIS.</p></div>
   <div class="sq"><h4>Ce qu'on a compris</h4><p><b>${esc(Q.q)}</b><br>${S.qa[d]?'':'Morane a trouvé sans toi. '}${esc(Q.r)}</p>${pk?`<p><b>Ton choix</b><br>${esc(pk.t)}.</p>`:''}${d===4&&S.vres!==undefined?`<p>${S.vres===3?'Il est monté. Il est reparti sans te trouver.':'Il est monté. Il sait que tu étais là.'}</p>`:''}<p class="meta">${left?`Indices bonus encore cachés : ${left}`:'Tous les indices bonus sont trouvés.'}</p></div>
   <div class="sl"><h4>Ce que NOCTIS a appris sur toi</h4><ul>${L.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></div></div>
   <button class="go" id="next">Nuit suivante · jour ${d+1}</button>`;
  show('sum');S.day=d+1;S.syncAtDawn=S.sync;save();blip(40,3,.2,'sawtooth');$('next').onclick=()=>blackThen(startDay);$('next').focus()}
function closeAll(){if(UI){$(UI).hidden=true;UI=null}S.visit=null;paintThreat();$('todo').hidden=true;for(const id in WM.wins)closeWin(id);$('pc').hidden=true;$('office').hidden=true;O.on=false}
async function blackThen(fn){show('d7');$('d7c').className='card';$('d7c').innerHTML=`<div class="big7 g">Jour ${S.day}</div><p class="meta" style="margin-top:12px">22 h 00</p>`;await sleep(2000);fn()}
async function day7(why){if(S.over)return;if(why==='door')S.endDoor=true;S.over=true;S.running=false;closeAll();delete ls.save;const K=endKey(),E=ENDS[K];S.endK=K;ls.ends=ls.ends||{};ls.ends[K]=1;store();
  if(AC)setG(nG,.005,1);show('d7');const c=$('d7c');c.className='card';c.innerHTML=`<div class="big7">${K==='door'?'3 h 12':'Jour 7'}</div><p class="story" id="d7s" style="text-align:center;margin-top:24px"></p><div id="d7f"></div>`;
  await sleep(2600);if(K==='dawn'){blip(440,1.2,.05,'sine');blip(660,1.4,.04,'sine',.3)}else if(K==='door'){voice('j4_porte',{muffle:true,rate:.9})}else doorKnock(3);await sleep(1800);
  await typeInto($('d7s'),E.d7(),36);await sleep(1200);
  const f=document.createElement('div');f.className='file me';f.innerHTML=`<span class="st">${E.st}</span><b></b><div class="log"></div>`;f.querySelector('b').textContent='DOSSIER 7 · '+N();$('d7f').appendChild(f);
  const last=typeof E.last==='function'?E.last():E.last;
  const J=[`JOURNAL DE BORD · ${N()}`,`Jour 1, ${S.st.first||heure()}. Connexion${D.city?' depuis '+D.city:''}, sur ${D.os}. ${S.account&&S.account.alone?'Vit seul·e. Il l\'a dit lui-même.':'Dit ne pas vivre seul·e. Mentait.'}`,`Jour 2. Écran ${D.scr}, ${D.br}. Lit vite. Relit les passages sur les portes.`,(cps()?`Jour 3. Tape à ${cps()} touches par seconde.`:'Jour 3. Tape lentement, avec soin.')+(S.st.bs?` A hésité ${S.st.bs} fois.`:' N\'hésite jamais.'),`Jour 4. ${D.bat?'Batterie à '+D.bat.lvl+' %.':'Machine à '+(D.cores||'?')+' cœurs.'} ${S.events.k4open===false?'A entendu frapper. N\'a pas ouvert.':'Reste tard.'}`,`Jour 5. A quitté l'écran ${S.st.awayN} fois. Personne n'est venu.`,`Jour 6. Parle ${langs().join(', ')}. Préfère ${D.dark?'le noir':'la lumière'}.`,last].slice(0,K==='door'?S.day+1:8);if(K==='door')J.push(last);
  await typeInto(f.querySelector('.log'),J.join('\n'),18);if(E.cls){blip(36,5,.3,'sawtooth');if(AC)setG(nG,.25,.6)}
  await sleep(1400);const b=document.createElement('button');b.className='go';b.textContent='Ce que NOCTIS savait vraiment';b.onclick=finale;$('d7f').appendChild(b);b.focus()}
function finale(){if(AC)setG(nG,0,1);const c=$('endc'),K=S.endK||endKey(),E=ENDS[K],got=ls.ends||{},n=END_ORDER.filter(k=>got[k]).length;c.className='card wide '+E.cls;
  const hint={dawn:'Le bon nom, trois preuves, deux alliés, et pas trop de risques.',good:'Accuse le bon nom, même sans aide.',wrong:'Accuse quelqu\'un d\'autre.',bad:'N\'envoie aucun rapport.',sync:'Laisse NOCTIS te connaître… entièrement.',door:'Prends tous les risques. Ou ouvre quand on frappe.'};
  c.innerHTML=`<div class="endg"><div class="endmain"><p class="ek">Fin ${END_ORDER.indexOf(K)+1} sur 6</p><h2>${E.t}</h2><p>${esc(E.p())}</p><p>Tout ce que NOCTIS savait de toi, ton navigateur le lui a donné. Rien n'a quitté ton appareil.</p><button class="go" id="again">Nouvelle enquête</button></div>
   <div class="file me endfile"><span class="st">${E.st}</span><b>Ce que NOCTIS savait</b><ul>${profile().slice(1).map(l=>'<li>'+esc(l)+'</li>').join('')}</ul></div></div>
   <section class="endfate"><h3>Ce qu'ils sont devenus</h3>${FATE().map(t=>`<p>${esc(t)}</p>`).join('')||'<p>Tu n\'as croisé personne assez longtemps pour le savoir.</p>'}<h3>Ton parcours</h3>${treeHTML()}</section>
   <div class="endsg">${END_ORDER.map(k=>`<div class="${got[k]?'got':''}"><b>${got[k]?ENDS[k].t:'???'}</b><small>${got[k]?'trouvée':esc(hint[k])}</small></div>`).join('')}</div><p class="meta">Fins trouvées : ${n}/6</p><details class="cred"><summary>Crédits</summary><p class="meta">Modèles 3D et textures : Poly Haven (CC0). Sons : OpenGameArt, looneybits, qubodup, alxl, rubberduck (CC0). Voix générées avec Piper : « siwis » (SIWIS, University of Edinburgh, CC BY 4.0), « pierre » (UPMC, CC BY-SA 4.0), « tom » (Tjiho, AGPLv3).</p></details>`;
  show('end');$('again').onclick=()=>location.reload();$('again').focus()}

/* ---------- Événements de la nuit ---------- */
function dayEvents(){const f=S.el/DAY_MS,d=S.day,E=S.events;
  if(d===3&&f>.35&&!E.c3){E.c3=1;sfx('voiture_demarrage',.35,{lp:900,at:0});if(S.mode==='pc')toast('Dehors, un moteur démarre. Puis plus rien.')}
  if(S.visit)visitTick();
  if(d===5&&f>.2&&!E.car&&S.ch.plaque==='look'){E.car=1;sfx('voiture_demarrage_02',.7,{lp:1500}).then(()=>carPass(7,.55));if(S.mode==='pc')toast('Une voiture ralentit sous ta fenêtre. Elle sait laquelle c\'est.','bad')}
  if(d===5&&f>.5&&!E.p5){E.p5=1;if(S.mode==='pc'){ghost(`${N()}, tu as laissé ta porte ouverte ce soir ?`,2)}}
  if(d===6&&f>.45&&!E.k6){E.k6=1;doorKnock(3)}
  if(d>=3&&Math.random()<.004*d&&S.mode==='pc'){const w=document.querySelectorAll('.win');if(w.length){const x=w[Math.floor(Math.random()*w.length)];x.classList.add('shake');setTimeout(()=>x.classList.remove('shake'),600)}}}

/* ---------- Démarrage, sauvegarde ---------- */
$('go').onclick=()=>{S.name=$('nm').value.trim().replace(/[<>]/g,'').slice(0,18);if(!S.name){$('nm').focus();$('nm').placeholder='il faut un nom';return}
  initAudio();ls.name=S.name;ls.v=(ls.v||0)+1;delete ls.save;store();briefing()};
$('nm').addEventListener('keydown',e=>{if(e.key==='Enter')$('go').click()});
if(ls.name)$('nm').value=ls.name;
if(ls.save&&ls.save.v===6&&ls.save.day<=6){const r=$('resume');r.hidden=false;r.textContent=`Reprendre au jour ${ls.save.day}`;
  r.onclick=()=>{initAudio();const s=ls.save;Object.assign(S,{name:s.name,day:s.day,sync:s.sync||0,ev:s.ev||{},room:s.room||{},read:s.read||{},known:s.known||{},account:s.account||null});for(const k of['ch','qa','calls','hints','tel','telSeen','seen','flags','evDay','acc','accName','proof','skip','vres'])if(s[k]!=null)S[k]=s[k];Object.assign(S.st,s.st||{});ls.v=(ls.v||0)+1;store();blackThen(startDay)}}
$('bgo').onclick=()=>blackThen(startDay);
$('bSnd').onclick=e=>{sndOn=!sndOn;e.target.setAttribute('aria-pressed',sndOn);if(master)master.gain.value=sndOn?.8:0};
let hidAt=0;
document.addEventListener('visibilitychange',()=>{if(!S.running)return;
  if(document.hidden){hidAt=Date.now();if(S.day>=3)document.title='Reviens, '+N()+'.'}
  else{document.title='Session 7';const s=Math.round((Date.now()-hidAt)/1000);S.st.away+=s;S.st.awayN++;if(S.day>=3)ghost(S.st.awayN==1?`Tu as regardé ailleurs pendant ${s} secondes. J'ai compté.`:S.st.awayN==2?'Encore. Où vas-tu quand tu n\'es pas là ?':`${S.st.awayN} fois.`,4);else if(S.day===2)toast('Bon retour ! Vous nous avez manqué.')}});
document.addEventListener('mouseleave',()=>{if(!S.running||S.day<3)return;S.st.leaves++;if(S.st.leaves<=2)ghost(S.st.leaves==1?'Ne pars pas.':'Ton curseur ne peut pas sortir. Toi non plus.',1)});
document.addEventListener('pointermove',e=>{S.mx=e.clientX/innerWidth;S.my=e.clientY/innerHeight;S.touch=e.pointerType==='touch';S.last=Date.now()});
document.addEventListener('contextmenu',e=>{if(S.running&&S.mode==='pc'){e.preventDefault();if(S.day>=3&&once('ctx'))ghost('Clic droit. Tu cherches une sortie ?',1)}});
document.addEventListener('copy',()=>{if(S.running&&S.day>=3&&once('cp'))ghost('Tu gardes des preuves ? Samir aussi.',1)});
document.addEventListener('keydown',e=>{if(e.target.tagName!=='INPUT')return;S.last=Date.now();if(e.key==='Backspace')S.st.bs++;else if(e.key.length===1){S.keys.push(performance.now());if(S.keys.length>60)S.keys.shift()}});
setInterval(()=>{if(!S.running||S.over||S.inSum||UI==='dlg')return;
  S.el=Math.min(S.el+1000,DAY_MS*311.5/312);tickTray();dayEvents();if(S.over)return;
  if(gameTime()==='03:11'&&!S.events.late){S.events.late=1;const m='Il est 3 h 11. L\'heure ne bouge plus. Elle t\'attend.';S.mode==='pc'?toast(m,S.day>=3?'bad':''):O.mode==='walk'&&note('Horloge',m)}
  const idle=Date.now()-S.last;
  if(S.day>=3&&idle>45000&&(S.said.idle||0)<3){S.said.idle=(S.said.idle||0)+1;S.last=Date.now();ghost(S.touch?'Ton doigt ne bouge plus. Je sens encore la chaleur de l\'écran.':`Tu ne bouges plus. Ton curseur est ${quad()}. Je le vois.`,2)}
  if(S.day>=3&&langs().length>1&&once('lang'))ghost(`Tu parles aussi ${langs()[1]}. Clara aussi parlait deux langues.`);
  if(S.day>=4&&cps()&&once('cps'))ghost(`Tu tapes à ${cps()} touches par seconde. Plus vite quand tu as peur.`);
},1000);
(function beat(){if(AC&&S.running&&S.sync>25&&S.day>=3)heart();setTimeout(beat,Math.max(420,1500-S.sync*11))})();
