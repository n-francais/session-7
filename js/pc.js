/* Session 7 · l'ordinateur : faux bureau, fenêtres, application NOCTIS et sa console */
const WM={z:20,wins:{}};
const ic=(id,c='ic')=>`<svg class="${c}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const appIc=id=>id==='noctis'&&S.day>=5?'eye':id;
/* fond d'écran : la ville la nuit, dessinée une fois */
function wallpaper(){if($('desk').querySelector('.sky'))return;let s=7;const R=()=>(s=s*16807%2147483647)/2147483647;let x=0,b='',w='';
  const row=(cls,hmin,hmax,wmin,wmax,lit)=>{x=-10;while(x<1600){const bw=wmin+R()*(wmax-wmin),bh=hmin+R()*(hmax-hmin),y=260-bh;b+=`<rect class="${cls}" x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${(bw+1).toFixed(0)}" height="${bh.toFixed(0)}"/>`;
    if(R()<.3)b+=`<rect class="${cls}" x="${(x+bw*.4).toFixed(0)}" y="${(y-14-R()*20).toFixed(0)}" width="3" height="40"/>`;
    if(lit)for(let wy=y+10;wy<250;wy+=13)for(let wx=x+7;wx<x+bw-8;wx+=11)if(R()<lit)w+=`<rect class="w" x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="5" height="7" opacity="${(.35+R()*.6).toFixed(2)}"/>`;x+=bw+2+R()*6}};
  row('b1',70,170,50,110,0);row('b2',30,120,60,140,.09);
  $('desk').insertAdjacentHTML('afterbegin',`<div class="dmoon"></div><svg class="sky" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${b}${w}</svg>`)}
function pcOpen(){show(null);S.mode='pc';wallpaper();$('pc').hidden=false;$('pc').classList.toggle('v2',S.day>=5);$('pc').classList.toggle('glitchy',S.day>=3);
  renderIcons();tickTray();if(!S.st.first)S.st.first=heure();
  if(!S.said['pc'+S.day]){S.said['pc'+S.day]=1;pcDayStart()}}
function pcClose(){for(const id in WM.wins)if(id==='noctis'||id==='police')continue;$('pc').hidden=true;$('startm').hidden=true;O.fromPC=true;office()}
const ICONS=[
 {id:'noctis',t:'NOCTIS',ic:'🌙',d:1},
 {id:'mail',t:'Messagerie',ic:'✉️',d:1},
 {id:'files',t:'Dossiers',ic:'📁',d:1},
 {id:'carnet',t:'Carnet d\'enquête',ic:'📓',d:1},
 {id:'police',t:'Fichiers police',ic:'🚔',d:4},
 {id:'rapport',t:'Rapport',ic:'⚖️',d:6},
 {id:'trash',t:'Corbeille',ic:'🗑️',d:1}
];
function renderIcons(){$('icons').innerHTML=ICONS.filter(i=>i.d<=S.day).map(i=>`<button class="ico" data-open="${i.id}">${ic(appIc(i.id))}${esc(i.t)}${badge(i.id)}</button>`).join('');
  $('startapps').innerHTML=ICONS.filter(i=>i.d<=S.day).map(i=>`<button data-open="${i.id}">${ic(appIc(i.id))}${esc(i.t)}</button>`).join('')}
function badge(id){if(id==='mail'){const n=MAILS.filter(m=>mailVisible(m)&&!S.read[m.id]).length;return n?`<b class="bdg">${n}</b>`:''}return''}
function mailVisible(m){return m.d<=S.day&&(!m.need||S.account)}
function openApp(id){({noctis:appNoctis,mail:appMail,files:appFiles,carnet:appCarnet,police:appPolice,rapport:appRapport,trash:appTrash})[id]()}
function win(id,title,html,o={}){let w=WM.wins[id];
  if(!w){w=document.createElement('section');w.className='win'+(o.cls?' '+o.cls:'');w.dataset.id=id;w.innerHTML=`<header>${ICONS.some(i=>i.id===id)?ic(appIc(id),'wi'):''}<span class="wt"></span><button class="wx" aria-label="Fermer">✕</button></header><div class="wb"></div>`;
    $('desk').appendChild(w);WM.wins[id]=w;const n=Object.keys(WM.wins).length;const dw=$('desk').clientWidth,dh=$('desk').clientHeight;
    const W=Math.min(o.w||640,dw-20),H=Math.min(o.h||460,dh-20);w.style.width=W+'px';w.style.height=H+'px';w.style.left=Math.max(10,Math.min(dw-W-10,(dw-W)/2+(n%4-1.5)*36))+'px';w.style.top=Math.max(10,Math.min(dh-H-10,(dh-H)/2+(n%3-1)*28))+'px';
    w.querySelector('.wx').onclick=()=>closeWin(id);drag(w);w.addEventListener('pointerdown',()=>focusWin(id))}
  w.querySelector('.wt').textContent=title;if(html!=null)w.querySelector('.wb').innerHTML=html;focusWin(id);renderTasks();return w.querySelector('.wb')}
function closeWin(id){const w=WM.wins[id];if(!w)return;w.remove();delete WM.wins[id];renderTasks()}
function focusWin(id){const w=WM.wins[id];if(w){w.style.zIndex=++WM.z;document.querySelectorAll('.win').forEach(x=>x.classList.toggle('act',x===w))}renderTasks()}
function renderTasks(){$('tasks').innerHTML=Object.keys(WM.wins).map(id=>`<button data-focus="${id}" class="${WM.wins[id].classList.contains('act')?'on':''}">${ICONS.some(i=>i.id===id)?ic(appIc(id)):''}${esc(WM.wins[id].querySelector('.wt').textContent)}</button>`).join('')}
function drag(w){const h=w.querySelector('header');let st=null;h.addEventListener('pointerdown',e=>{if(e.target.closest('button')||MOBILE)return;st={x:e.clientX,y:e.clientY,l:w.offsetLeft,t:w.offsetTop};h.setPointerCapture(e.pointerId)});
  h.addEventListener('pointermove',e=>{if(!st)return;w.style.left=clamp(st.l+e.clientX-st.x,-w.offsetWidth+80,$('desk').clientWidth-80)+'px';w.style.top=clamp(st.t+e.clientY-st.y,0,$('desk').clientHeight-40)+'px'});h.addEventListener('pointerup',()=>st=null)}
let toastN=0;
function toast(t,cls='',ms=6500){const d=document.createElement('div');d.className='toast '+cls;const lab=cls==='ev'?'Carnet d\'enquête':S.day>=5?'NOCTIS 2.0':'NOCTIS';d.innerHTML=`${ic(cls==='ev'?'carnet':cls==='bad'||S.day>=5?'eye':'noctis','ti')}<div><b>${lab}</b>${esc(t)}</div>`;$('toasts').appendChild(d);if(cls==='bad'){blip(55,1,.12,'sawtooth');$('pc').classList.add('hit');setTimeout(()=>$('pc').classList.remove('hit'),700)}else blip(660,.15,.04);setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),500)},ms)}
function tickTray(){$('tclock').textContent=gameTime();$('tday').textContent='Jour '+S.day}

/* ---------- Application NOCTIS ---------- */
const NX={tab:'home'};
function appNoctis(){const b=win('noctis',S.day>=5?'NOCTIS 2.0':'NOCTIS · assistant de sommeil',null,{w:760,h:560,cls:'nx'+(S.day>=5?' v2':'')});
  if(!S.account){if(once('welcomeVoice'))voice('noctis_bienvenue',{v:.9});return onboard(b,0)}
  if(S.day>=5&&once('v2voice'))voice('j5_noctis',{v:1,robot:true});
  nxRender()}
const ONB=[
 {q:'Bienvenue sur NOCTIS',sub:'Quelques questions pour apprendre à vous connaître. Cela prend deux minutes. Respirez.',btn:'Commencer'},
 {q:'Comment vous appelez-vous ?',inp:'name'},
 {q:'À quelle heure vous couchez-vous ?',ch:['Avant 23 h','Vers minuit','Après 1 h','Je ne sais plus'],k:'bed'},
 {q:'Combien d\'heures dormez-vous par nuit ?',ch:['Moins de 4 h','Entre 4 et 6 h','Plus de 6 h'],k:'sleep'},
 {q:'Vivez-vous seul·e ?',sub:'Pour adapter votre programme de sommeil.',ch:['Oui','Non'],k:'alone'},
 {q:'Votre ville',sub:'Détectée automatiquement. Vous pouvez la corriger.',inp:'city'},
 {q:'Autorisations',perm:1},
 {q:'Code de parrainage',sub:'Votre médecin vous a recommandé NOCTIS ? Son code est déjà rempli.',inp:'code'},
 {q:'Votre profil est prêt',sub:'Avant de dormir, une minute de respiration guidée.',breath:1}
];
function onboard(b,i){const st=ONB[i];NX.step=i;const A=S.acctmp=S.acctmp||{};const prog=`<div class="nprog"><i style="width:${Math.round(i/(ONB.length-1)*100)}%"></i></div>`;
  let body='';
  if(st.inp==='name')body=`<input class="nin" id="nxin" maxlength="18" value="${esc(N())}"><button class="nbtn" data-nx="next">Continuer</button>`;
  else if(st.inp==='city')body=`<input class="nin" id="nxin" maxlength="30" value="${esc(D.city||'')}" placeholder="Votre ville"><button class="nbtn" data-nx="next">Continuer</button>`;
  else if(st.inp==='code')body=`<input class="nin" id="nxin" value="VL-0912" readonly><p class="nsm">Code pré-rempli par votre praticien.</p><button class="nbtn" data-nx="next">Continuer</button>`;
  else if(st.ch)body=st.ch.map(c=>`<button class="nch" data-ch="${esc(c)}">${esc(c)}</button>`).join('');
  else if(st.perm)body=[['mic','Micro','Pour détecter les ronflements et les réveils.'],['notif','Notifications','Des rappels doux pour aller dormir.'],['lock','Serrure connectée','NOCTIS verrouille et déverrouille votre porte pendant la nuit.']].map(([k,t,s])=>`<label class="nperm"><input type="checkbox" data-perm="${k}" checked><span><b>${t}</b>${s}</span></label>`).join('')+`<button class="nbtn" data-nx="next">Accepter</button>`;
  else if(st.breath)body=`<div class="breath"><i></i><span id="brt">Inspirez…</span></div><button class="nbtn" data-nx="done" id="nxdone" disabled>Bonne nuit</button>`;
  else body=`<button class="nbtn" data-nx="next">${st.btn}</button>`;
  b.innerHTML=`<div class="nonb">${prog}<div class="nmoon"></div><h3>${esc(st.q)}</h3>${st.sub?`<p>${esc(st.sub)}</p>`:''}<div class="nbody">${body}</div></div>`;
  const inp=b.querySelector('#nxin');if(inp){inp.focus();inp.addEventListener('keydown',e=>{if(e.key==='Enter')b.querySelector('[data-nx]').click()})}
  if(st.breath){let k=0;const tx=['Inspirez…','Retenez…','Expirez…'];const iv=setInterval(()=>{k++;const e=$('brt');if(!e){clearInterval(iv);return}e.textContent=tx[k%3];if(k>=6){clearInterval(iv);$('nxdone').disabled=false;e.textContent='Vous êtes prêt·e.'}},1600)}
  b.onclick=e=>{const ch=e.target.closest('[data-ch]'),nx=e.target.closest('[data-nx]'),pm=e.target.closest('[data-perm]');
    if(pm&&pm.dataset.perm==='lock'&&!pm.checked){setTimeout(()=>{pm.checked=true;toast('La serrure connectée est recommandée par votre médecin.')},900);return}
    if(ch){A[st.k]=ch.dataset.ch;click();if(st.k==='alone'&&A.alone==='Oui')setTimeout(()=>toast('Merci. Nous veillerons sur vous.'),400);return onboard(b,i+1)}
    if(nx){click();if(inp){A[st.inp]=inp.value.trim()}if(nx.dataset.nx==='done'){S.account={bed:A.bed||'?',sleep:A.sleep||'?',alone:A.alone==='Oui',city:A.city||D.city,code:'VL-0912'};S.acctmp=null;save();renderIcons();
        b.innerHTML=`<div class="nonb"><div class="nmoon"></div><h3>Bonne nuit, ${esc(N())}.</h3><p>NOCTIS veille sur vous.</p></div>`;voice('noctis_bonne_nuit',{v:.9});setTimeout(()=>endDay(),5200);return}
      onboard(b,i+1)}}}
function nxRender(){const w=WM.wins.noctis;if(!w)return;const b=w.querySelector('.wb'),v2=S.day>=5;w.classList.toggle('v2',v2);
  const tabs=[['home',v2?'Sujet':'Accueil'],['com',v2?'Sujets':'Communauté']];if(S.ev.diag||S.day>=3)tabs.push(['diag','Console']);if(S.day>=5)tabs.push(['msg','Messages'+(S.read.sacha?'':' •')]);
  b.innerHTML=`<nav class="ntabs"><span class="nwm"><i class="nlogo"></i>${v2?'NOCTIS 2.0':'noctis'}</span>${tabs.map(([k,t])=>`<button data-tab="${k}" class="${NX.tab===k?'on':''}">${t}</button>`).join('')}</nav><div class="npane" id="npane"></div>`;
  b.querySelector('.ntabs').onclick=e=>{if(e.target.closest('.nlogo'))return moonTap();const t=e.target.closest('[data-tab]');if(t){NX.tab=t.dataset.tab;click();nxRender()}};
  const p=$('npane');({home:nxHome,com:nxCom,diag:nxDiag,msg:nxMsg})[NX.tab](p)}
/* hypnogramme de la nuit passée : la courbe que NOCTIS montre fièrement, avec son réveil à 03:12 */
function hypno(v2){let sd=S.day*977+13;const R=()=>(sd=sd*16807%2147483647)/2147483647;const N=32,K=Math.round(252/480*N),y=l=>(12.5+l*25).toFixed(1);let l=0,lv=[];
  for(let i=0;i<N;i++){const t=i/N,deep=t<.45?2.7:t<.75?1.8:1.2;l=i<2?i:Math.round(Math.max(0,Math.min(3,l+(R()-.5)*1.8+(deep-l)*.45)));if(i>4&&i%6===5)l=1;lv.push(l)}
  if(v2){lv=lv.map((x,i)=>i<K?3:null)}else if(S.day>=2){lv[K]=0;lv[K+1]=Math.max(1,lv[K+1])}
  const W=480/N;let d='',a='';lv.forEach((v,i)=>{if(v==null)return;const X=(i*W).toFixed(1);d+=(i?`H${X}V${y(v)}`:`M0 ${y(v)}`)});const last=lv.filter(v=>v!=null).length*W;
  d+=v2?`H${last.toFixed(1)}V100`:`H480`;a=d+`V100H0Z`;
  const mk=v2||S.day>=2?`<i class="hmk" style="left:${(252/480*100).toFixed(1)}%"><span>${v2?'03:12 · visite':'03:12'}</span></i>`:'';
  return`<div class="hyp"><div class="hl"><span>Éveil</span><span>Paradoxal</span><span>Léger</span><span>Profond</span></div><div class="hg"><svg viewBox="0 0 480 100" preserveAspectRatio="none" aria-hidden="true"><path class="a" d="${a}"/><path class="l" d="${d}"/></svg>${mk}</div><div class="ht"><span>23 h</span><span>1 h</span><span>3 h</span><span>5 h</span><span>7 h</span></div></div>`}
function nxHome(p){const v2=S.day>=5,sl=Math.floor(S.sync);const fake=['0 h 47','1 h 12','0 h 58','2 h 03','3 h 12','3 h 12'][S.day-1];
  p.innerHTML=v2?`<div class="nhero v2"><div class="neye"></div><div><h3>${esc(N())}. Sujet n°7.</h3><p>Vous n'avez plus besoin de dormir. Nous dormons pour vous.</p></div></div>
   <div class="ncards"><div class="ncard wide"><h4>Votre dernière nuit</h4><p class="nsm">Sommeil profond ininterrompu jusqu'à 03:12. Puis plus rien.</p>${hypno(true)}</div>
   <div class="ncard"><h4>Synchronisation</h4><div class="ring hot" style="--p:${sl};--in:#1a0505"><b class="syncv">${sl} %</b></div><p class="nsm">Prochaine visite : jour 7, 03:12</p></div></div>`
   :`<div class="nhero"><div class="nmoon"></div><div><h3>Bonsoir, ${esc(N())}</h3><p>Il est ${gameTime()}${S.account&&S.account.city?' à '+esc(S.account.city):''}. Pensez à ralentir.</p></div></div>
   <div class="ncards"><div class="ncard wide"><h4>Nuit dernière</h4><p class="nsm">Endormissement estimé : ${fake}${S.day>=2?' · un micro-réveil, comme chaque nuit':''}</p>${hypno(false)}</div>
   <div class="ncard"><h4>Profil de sommeil</h4><div class="ring" style="--p:${sl};--in:#241e4a"><b class="syncv">${sl} %</b><small>complet</small></div><p class="nsm">Plus il est complet, mieux NOCTIS vous connaît.</p></div>
   <div class="ncard wide"><h4>Ce soir</h4><p>Respiration 4-7-8, puis sons de pluie.</p><button class="nbtn sm" data-nx="rain">Écouter la pluie</button></div>
   <div class="ncard"><h4>Votre praticien</h4><p>Cabinet V.L.</p><p class="nsm">Code VL-0912 · suivi offert</p></div></div>`;
  p.onclick=e=>{if(e.target.closest('[data-nx="rain"]')){sfx('pluie_vitre_boucle',.5);toast('Pluie douce · 10 minutes.')}}}
function nxCom(p){const v2=S.day>=5;const list=USERS.filter(u=>!u.staff&&u.d<=S.day);
  p.innerHTML=`<p class="nsm">${v2?'Tous les sujets.':'Dormeurs près de chez vous. Partagez vos nuits, sentez-vous moins seul·e.'}</p><div class="nlist">${list.map(u=>`<button class="nuser ${u.v?'gone':''}" data-u="${u.id}" style="--h:${[...u.n].reduce((a,c)=>a+c.charCodeAt(0)*7,0)%360}"><span class="av">${esc(u.n[0]==='['?'?':u.n[0])}</span><span><b>${esc(v2&&u.v?u.n+' · VISITÉ':u.n)}</b><small>${esc(u.c)} · ${esc(u.v&&S.day>=2?'dernière nuit : '+u.st.replace(/^inactif depuis le /,''):u.st)}</small></span></button>`).join('')}</div>`;
  p.onclick=e=>{const u=e.target.closest('[data-u]');if(!u)return;const us=USERS.find(x=>x.id===u.dataset.u);
    if(us.v&&!S.ev.diag){crash(p);return}
    if(us.v&&VICTIMS[us.v].day<=S.day){toast(`Journal partagé par ${VICTIMS[us.v].n}.`,S.day>=3?'bad':'');NX.tab='diag';nxRender();setTimeout(()=>run('journal '+us.v),300);return}
    toast(us.v?'Ce profil n\'est pas encore accessible.':`${us.n} dort. Ne le réveillez pas.`)}}
/* Pas de bouton : la console de maintenance se mérite. Indices dans la trace :
   Maintenance.gate attend trois appuis sur la lune (logo), puis le code du crash. */
function crash(p){bump(2);blip(80,.6,.15,'square');S.ev.crashed=1;save();p.innerHTML=`<div class="crash"><h3>NOCTIS a rencontré un problème</h3><p>Le profil demandé n'existe plus. Code : 0x0312</p><pre>at Community.open (amorel)\nat Sleep.watch (03:12)\nat Maintenance.gate (moon.tap × 3)\nuser.state = "visited"</pre><p class="nsm">Ce problème a été signalé au support. Merci de votre patience.</p><button class="nbtn" id="cok">Fermer</button></div>`;
  $('cok').onclick=()=>{click();nxRender()}}
let MT=[];
function moonTap(){blip(520,.08,.03,'sine');if(S.ev.diag){NX.tab='diag';return nxRender()}
  const t=performance.now();MT=MT.filter(x=>t-x<2500);MT.push(t);if(MT.length<3)return;MT=[];
  if(!S.ev.crashed){toast('NOCTIS veille sur vous. 🌙');return}
  const p=$('npane');if(!p)return;bump(1);p.innerHTML=`<div class="crash maint"><h3>Accès maintenance</h3><p class="nsm">Réservé au support NOCTIS.</p><form id="mform" autocomplete="off"><input id="mcode" spellcheck="false" placeholder="code" aria-label="Code de maintenance"><button class="nbtn sm">Entrer</button></form><p id="merr" class="nsm"></p></div>`;
  p.onclick=null;$('mcode').focus();$('mcode').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();$('mform').requestSubmit()}});let tries=0;
  $('mform').onsubmit=e=>{e.preventDefault();const v=$('mcode').value.trim().toLowerCase().replace(/[\s:h]/g,'');
    if(['0312','0x0312','312'].includes(v)){click();addEv('diag');toast('Mode maintenance activé.','bad');NX.tab='diag';nxRender();return}
    tries++;blip(110,.3,.08,'square');$('mcode').value='';$('merr').textContent=tries>=3?'Code refusé. Le code figure dans le dernier rapport d\'erreur.':'Code refusé.'}}
function nxMsg(p){S.read.sacha=1;const L=S.sachaLog=S.sachaLog||[];if(!L.length)sachaStep(0);
  p.innerHTML=`<div class="chat" id="chat">${L.map(([w,t])=>`<p class="${w}">${esc(t)}</p>`).join('')}</div><div class="chq" id="chq"></div>`;$('chat').scrollTop=1e5;sachaChoices()}
const SACHA=[
 {s:['Tu es l\'enquêteur ? Ne réponds pas si quelqu\'un regarde ton écran.','Je m\'appelle Sacha. Sujet 0. Je suis la seule à être partie.'],c:[['Comment tu sais qui je suis ?',1],['Qui est le tueur ?',2]]},
 {s:['Je sais tout ce qui se passe sur NOCTIS. Lyon, Lille, Marseille, Nantes, Strasbourg, Rennes… j\'étais là, à chaque fois.'],c:[['Pourquoi tu étais dans les six villes ?',3],['Qui est le tueur ?',2]]},
 {s:['Théo. Le support. Il ouvre leurs comptes la nuit. Regarde ses logs. Et le journaliste, Delorme, il est toujours là après.'],c:[['Pourquoi tu étais dans les six villes ?',3],['Je vais vérifier.',4]]},
 {s:['Je suivais quelqu\'un. Je ne peux pas dire qui ici. NOCTIS lit tout.'],c:[['Tu me caches quelque chose.',4],['D\'accord.',4]]},
 {s:['Fais vite. Il est 3 h 12 quelque part.','[Sacha Roy s\'est déconnectée]'],c:[]}];
function sachaStep(i){const L=S.sachaLog;SACHA[i].s.forEach(t=>L.push(['them',t]));S.sachaAt=i;S.known.sacha=1;addEv('sacha');if(i===2)S.known.theo=S.known.delorme=1}
function sachaChoices(){const q=$('chq');if(!q)return;const st=SACHA[S.sachaAt||0];q.innerHTML=st.c.map(([t,n])=>`<button class="nch" data-go="${n}">${esc(t)}</button>`).join('');
  q.onclick=e=>{const b=e.target.closest('[data-go]');if(!b)return;S.sachaLog.push(['me',b.textContent]);click();q.innerHTML='<p class="nsm">Sacha écrit…</p>';setTimeout(()=>{sachaStep(+b.dataset.go);if(NX.tab==='msg')nxRender()},1400)}}

/* ---------- Console de diagnostic ---------- */
let Q=Promise.resolve();
function nxDiag(p){addEv('diag');p.innerHTML=`<div class="con"><div class="chd"><span>noctis-diag · tty7</span><span>mode maintenance</span></div><div class="cout" id="cout"></div><form class="cin" id="cform" autocomplete="off"><span>noctis-diag&gt;</span><input id="cmd" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="Commande"></form></div>`;
  const o=$('cout');(S.conLog||[]).forEach(([t,c])=>{const d=document.createElement('div');if(c)d.className=c;d.textContent=t;o.appendChild(d)});o.scrollTop=1e6;
  if(!S.conLog||!S.conLog.length)say('NOCTIS · console de diagnostic v3.1\nMode maintenance. Tape « aide ».','sys',4);
  $('cform').onsubmit=e=>{e.preventDefault();const c=$('cmd'),v=c.value;c.value='';run(v)};
  $('cmd').addEventListener('keydown',e=>{click();S.last=Date.now();if(e.key==='Backspace'){S.st.bs++;if(S.st.bs%14==0&&S.day>=3)ghost('Tu hésites.',1)}else if(e.key.length===1){S.keys.push(performance.now());if(S.keys.length>60)S.keys.shift()}
    if(e.key==='ArrowUp'&&S.hist&&S.hist.length){e.preventDefault();e.target.value=S.hist[S.hist.length-1]}});
  setTimeout(()=>$('cmd')&&$('cmd').focus(),50)}
async function typeLine(t,cls,ms){S.conLog=S.conLog||[];S.conLog.push([t,cls]);if(S.conLog.length>400)S.conLog.shift();const o=$('cout');if(!o)return;const d=document.createElement('div');if(cls)d.className=cls;o.appendChild(d);
  if(!ms)d.textContent=t;else{const st=t.length>300?4:t.length>120?2:1;for(let i=0;i<=t.length;i+=st){d.textContent=t.slice(0,i);if(i%8==0)click();o.scrollTop=o.scrollHeight;await sleep(ms)}d.textContent=t}o.scrollTop=o.scrollHeight}
const say=(t,cls='',ms=6)=>{Q=Q.then(()=>typeLine(t,cls,ms));return Q};
const who=a=>{const t=norm(a||'').replace(/^@/,'');const M={adrien:'adrien',morel:'adrien',amorel:'adrien',lea:'lea',fontaine:'lea',lfontaine:'lea',samir:'samir',haddad:'samir',shaddad:'samir',jo:'jo',marchand:'jo',jmarchand:'jo',clara:'clara',weiss:'clara','?????':'clara','5':'clara',ines:'ines',barka:'ines',ibarka:'ines'};return M[t.split(/\s+/)[0]]};
const whoS=a=>{const t=norm(a||'').split(/\s+/);const M={julien:'julien',ferrand:'julien',theo:'theo',marchal:'theo','t.marchal':'theo',support:'theo',delorme:'delorme',marc:'delorme',pons:'pons',gerard:'pons',voisin:'pons',sacha:'sacha',roy:'sacha',sroy:'sacha',lenoir:'lenoir',victor:'lenoir',admin_vl:'admin'};for(const w of t)if(M[w])return M[w]};
const isMe=a=>{const t=norm(a);return t==='moi'||t==='me'||(S.name&&t.includes(norm(S.name)))};
const lockMsg=k=>say(`Profil ${VICTIMS[k].id} : données en cours de synchronisation. Réessaie un autre soir.`,'sys');
async function run(raw){const t=norm(raw);if(!t)return;S.st.cmds++;S.last=Date.now();S.hist=S.hist||[];S.hist.push(raw);say('> '+raw,'me',0);
  const[c,...r]=t.split(/\s+/),arg=r.join(' ');const v=who(arg),sp=whoS(arg);
  switch(c){
  case'aide':case'help':case'?':return say('Commandes de base :\n  utilisateurs        liste des comptes\n  profil <compte>     fiche d\'un compte (ou « profil moi »)\n  journal <compte>    journal de bord partagé\n  effacer, quitter\nLes autres commandes ne sont pas documentées.','sys',2);
  case'utilisateurs':case'users':case'ls':case'liste':{const L=USERS.filter(u=>u.d<=S.day&&(!u.hidden||S.ev.theo_logs||S.ev.admin));await say(L.map(u=>`  ${u.id.padEnd(11)} ${u.n.padEnd(18)} ${u.c.padEnd(11)} ${u.st}`).join('\n')+`\n  ${('n.'+norm(N()).slice(0,8)).padEnd(11)} ${N().padEnd(18)} ${(S.account&&S.account.city||'?').padEnd(11)} actif · éveillé·e (toi)`,'',1);return}
  case'profil':case'fiche':case'whois':case'qui':{
    if(!arg||isMe(arg)){await say(`Fichier session_7_${norm(N()).replace(/[^a-z0-9]/g,'')}.log, en cours d'écriture :`,'sys',10);await say(profile().join('\n'),'',3);return ghost(once('pf')?'Je n\'ai pas fini de te remplir.':'Il manque encore quelques lignes.',2)}
    if(v){if(v==='clara'&&!S.ev.clara)return say('Profil ????? : compte supprimé le 30 nov. Données partielles.\n  ville : Strasbourg\n  journal : conservé (anonyme)','sys');const x=VICTIMS[v];
      return say(`Profil ${x.id} · ${v==='clara'?x.real:x.n}, ${x.a} ans, ${x.c}\n  inscrit·e via parrainage : VL-09xx\n  dernière nuit enregistrée : ${x.d}, 03:12\n  statut : visité`,'sys')}
    if(sp==='admin'||norm(arg)==='admin_vl'){addEv('admin');return say('Profil admin_vl · compte administrateur\n  propriétaire : Cabinet V.L. SARL (financeur)\n  accès : réservé. Utilise « connexion admin_vl <mot de passe> ».','gh',8)}
    if(sp==='theo')return say('Profil t.marchal · Théo Marchal, support technique\n  horaires : 9 h – 18 h\n  accès : lecture des comptes (maintenance)','sys');
    if(sp==='sacha'){if(S.day<5)return say('Aucun compte à ce nom.');return say('Profil sroy · Sacha Roy\n  inscrite il y a 2 jours\n  connexions : Lyon, Lille, Marseille, Nantes, Strasbourg, Rennes\n  statut : éveillée. Toujours éveillée.','sys')}
    if(sp==='delorme'){if(S.known.delorme)addEv('delorme_clear');return say('Aucun compte NOCTIS au nom de Marc Delorme.','sys')}
    if(sp==='julien')return say('Aucun compte NOCTIS au nom de Julien Ferrand.','sys');
    if(sp==='lenoir')return say('Aucun utilisateur. Mais un parrain : code VL, 1 412 parrainages.','gh',10);
    S.st.errs++;bump(1);return say('Aucun compte à ce nom.')}
  case'journal':case'lire':case'cat':{if(!v){if(isMe(arg))return say(myJournal(),'',5);S.st.errs++;return say(arg?'Aucun journal à ce nom.':'Le journal de qui ?')}
    if(VICTIMS[v].day>S.day)return lockMsg(v);
    if(v==='clara'&&S.ev.clara)return say(VICTIMS.clara.j.replace('[compte supprimé]','Clara Weiss'),'',4);
    if(v==='ines'){await say(VICTIMS.ines.j.replace('@@','                              '),'',4);const o=$('cout');if(o){const last=o.lastChild;last.innerHTML=esc(VICTIMS.ines.j).replace('@@','<span class="hid">      Dr VICTOR LENOIR      </span>')}if(once('ines'))setTimeout(()=>ghost(`Qu'est-ce que tu surlignes, ${N()} ?`,2),5000);return}
    await say(VICTIMS[v].j,'',4);S.read['j'+v]=1;
    if(v==='adrien'&&once('j1'))setTimeout(()=>toast(S.day>=3?`Adrien aussi se connectait vers ${heure()}.`:'Adrien M. a partagé son journal avec vous.',S.day>=3?'bad':''),1500);
    if(v==='lea'&&once('j2'))ghost('Tu vis seul·e, toi aussi ?',2);if(v==='jo'&&once('j4'))ghost('Jo écrivait à l\'envers. À la fin, moi aussi.',1);return}
  case'messages':case'msg':case'sms':{if(v==='adrien'){addEv('julien');S.known.julien=1;return say('Messages · amorel\n  [24 sept. 23:10] Julien F. : Tu ne réponds plus ?\n  [24 sept. 23:41] Julien F. : Tu vas le regretter, Adrien.\n  [28 sept. 02:02] Julien F. : Pardon. Je suis loin. Je n\'aurais pas dû.\n  [1er oct. 03:12] Cabinet V.L. : Vous dormez ? Nous passerons vérifier.','',4)}
    if(v==='lea')return say('Messages · lfontaine\n  [2 oct. 21:00] Cabinet V.L. : Pour adapter le traitement : vivez-vous seule ?\n  [14 oct. 10:12] M. Delorme : Bonjour, je suis journaliste, je voudrais vous parler de NOCTIS.\n  [18 oct. 03:12] Cabinet V.L. : Vous dormez ?','',4);
    if(v==='samir')return say('Messages · shaddad\n  [31 oct. 15:04] t.marchal : Vérification de routine de votre compte. Bonne journée !\n  [3 nov. 03:12] Cabinet V.L. : Pourquoi copiez-vous nos messages, Samir ?','',4);
    if(v)return say('Messages · '+VICTIMS[v].id+'\n  [03:12] Cabinet V.L. : Vous dormez ?','',4);
    if(sp==='sacha')return say('Messagerie privée chiffrée. Ouvre l\'onglet Messages.','sys');
    return say(arg?'Aucun message.':'Les messages de qui ?')}
  case'paiements':case'paiement':case'banque':case'factures':{
    if(v&&v!=='clara'){addEv('vl_pay');return say(`Paiements · ${VICTIMS[v].id}\n  abonnement NOCTIS : 0,00 € (offert)\n  Cabinet V.L. · médecine du sommeil : 45,00 € / mois\n  émetteur de l'offre : Cabinet V.L. SARL`,'',4)}
    if(sp==='sacha'){if(S.day<5)return say('Aucun compte.');addEv('sacha_pay');return say('Paiements · sroy\n  reçu : salaire, Cabinet V.L. SARL, de janvier à juin\n  intitulé : « infirmière de nuit »','',4)}
    if(sp==='theo'){return say('Paiements · t.marchal\n  reçu : salaire NOCTIS SAS\n  reçu : 2 400 € · LabSom Analytics (« données anonymisées »)','',4)}
    if(isMe(arg)||!arg){addEv('old_acc');await say(`Paiements · ${N()}\n  NOCTIS Premium : offert par Cabinet V.L.\n  actif depuis : 12 sept.`,'',4);return ghost('Tu ne te souviens pas de septembre ?',3)}
    return say('Aucun paiement trouvé.')}
  case'logs':case'log':case'acces':case'connexions':{if(!v)return say('Logs de quel compte ?');if(VICTIMS[v].day>S.day+1)return lockMsg(v);addEv('theo_logs');S.known.theo=1;
    const L=[`Accès au compte ${VICTIMS[v].id} :`,`  ${VICTIMS[v].d.replace('.','')} 14:22  t.marchal   lecture (maintenance)`,`  ${VICTIMS[v].d.replace('.','')} 16:05  t.marchal   export (données de sommeil)`];
    if(S.day>=3){addEv('admin');L.push(`  chaque nuit 03:12  admin_vl    écriture · serrure : OUVERTE`)}else L.push('  … 1 ligne masquée (niveau administrateur)');return say(L.join('\n'),'',4)}
  case'geo':case'localiser':case'ip':{if(sp==='julien'){addEv('julien_geo');return say('Géolocalisation · Julien Ferrand\n  Montréal (Canada), depuis le 3 août. Aucune connexion en France.','',4)}
    if(sp==='sacha'&&S.day>=5)return say('Géolocalisation · sroy\n  Lyon, Lille, Marseille, Nantes, Strasbourg, Rennes… et maintenant : à 2 km de toi.','gh',10);
    if(v)return say(`Géolocalisation · ${VICTIMS[v].id}\n  ${VICTIMS[v].c}. Dernier signal : 03:12, en mouvement, vers une adresse inconnue.`,'',4);
    if(isMe(arg)||!arg){await say(`Géolocalisation · toi\n  ${D.city||'ville inconnue'}${D.tz?' ('+D.tz+')':''}\n  écran ${D.scr}, ${D.os}`,'',4);return ghost('Je n\'ai même pas eu besoin de demander.',2)}
    if(sp==='admin'||sp==='lenoir')return say('Géolocalisation · admin_vl\n  rue des Tanneurs.','gh',14);
    return say('Personne à localiser.')}
  case'comparer':case'compare':{const a=who(r[0]),b=who(r[1]);if(!a||!b||a===b)return say('Comparer deux comptes.');if(VICTIMS[a].day>S.day+1||VICTIMS[b].day>S.day+1)return say('Un des deux profils est encore en synchronisation.');addEv('same_doc');
    return say(`Comparaison ${VICTIMS[a].id} / ${VICTIMS[b].id} :\n  même code de parrainage : VL-09xx (Cabinet V.L.)\n  même téléconsultation de médecine du sommeil\n  vivait seul·e : oui / oui\n  dernière nuit : 03:12 / 03:12`,'sys',6)}
  case'dechiffrer':case'decrypter':case'decrypt':{if(S.day<3)return say('Aucun fichier chiffré.');const key=(raw.match(/\d[\d:h ]*\d/)||[''])[0].replace(/\D/g,'');
    if(!/samir/.test(t))return say('Déchiffrer quel fichier ?');if(!key)return say('Clé requise (4 chiffres).');
    if(key!=='0312'){S.st.errs++;bump(2);return say('Clé refusée.','gh',10)}addEv('samir');await say(`samir.enc déchiffré :\n  SUJET 3 · seul · s'endort vers 23 h 50 · sommeil profond à 3 h 12\n  porte : serrure connectée NOCTIS · voisins absents le week-end\n  VISITE : 4 nov.\n  SUJET 7 : en préparation · parrainé VL-0912`,'',6);return ghost('VL-0912. Ça te dit quelque chose ?',3)}
  case'envers':case'inverser':case'reverse':case'miroir':{if(v!=='jo')return say(arg?[...arg].reverse().join(''):'Inverser quoi ?');if(VICTIMS.jo.day>S.day)return lockMsg('jo');addEv('tanneurs');await say(JO_TXT,'',10);return ghost('.ruep sap ia\'n eJ',1)}
  case'restaurer':case'restore':case'recuperer':{if(S.day<5)return say('Aucun compte supprimé récupérable.');if(norm(arg)==='clara'||norm(arg)==='clara weiss'){addEv('clara');return say('Compte restauré : Clara Weiss, 31 ans, Strasbourg.\n  médecin référent : Dr V. L*****\n  suivi : 6 semaines\n  VISITE : 30 nov.','sys',8)}
    S.st.errs++;bump(2);return say(arg?'Aucune correspondance pour ce prénom.':'Restaurer quel prénom ?','gh',8)}
  case'connexion':case'login':case'su':{const pw=r[1]||'';if(norm(r[0])!=='admin_vl')return say('Connexion à quel compte ?');if(!pw)return say('Mot de passe requis.');
    if(norm(pw)!=='ossian'){S.st.errs++;bump(4);return say('Mot de passe incorrect. Tentative enregistrée.','gh',10)}addEv('admin_in');S.known.lenoir=1;
    await say(`Bienvenue, Ossian.\n  SUJET 1 · amorel     · VISITÉ 2 oct.\n  SUJET 2 · lfontaine  · VISITÉ 19 oct.\n  SUJET 3 · shaddad    · VISITÉ 4 nov.\n  SUJET 4 · jmarchand  · VISITÉ 22 nov.\n  SUJET 5 · cweiss     · VISITÉ 30 nov.\n  SUJET 6 · ibarka     · VISITÉ 6 déc.\n  SUJET 7 · ${N()}${' '.repeat(Math.max(1,10-N().length))} · PROGRAMMÉ jour 7, 03:12 · serrure : connectée\n  lieu de repos : sous-sol, rue des Tanneurs`,'gh',12);bump(6);return ghost('Tu n\'aurais pas dû entrer chez moi.',2)}
  case'heure':return say(`Chez toi : ${heure()}.\nIci : ${gameTime()}. Il est toujours trop tard.`);
  case'ossian':return ghost('Ne m\'appelle pas comme ça.',4);
  case'effacer':case'clear':S.conLog=[];if($('cout'))$('cout').innerHTML='';return;
  case'quitter':case'exit':return closeWin('noctis');
  case'dormir':return say('Pour dormir, utilise le menu Démarrer.','sys');
  case'accuser':return say('Les accusations passent par le Rapport au procureur.','sys');
  default:S.st.errs++;bump(.5);return say(Math.random()<.25&&S.day>=3?`« ${raw.trim()} »… Adrien aussi a essayé ça.`:'Commande inconnue.')}}
function myJournal(){return`JOURNAL DE BORD · ${N()} (écrit par NOCTIS)\nJour 1, ${S.st.first||'22 h'}. Connexion${D.city?' depuis '+D.city:''}, sur ${D.os}.\n${S.account?'Se couche '+S.account.bed.toLowerCase()+', dort '+S.account.sleep.toLowerCase()+', '+(S.account.alone?'vit seul·e':'dit ne pas vivre seul·e')+'.':''}\nTape à ${cps()||'?'} touches/s. A hésité ${S.st.bs} fois.\n${S.day>=4?'Jour 4. A entendu la voiture. N\'a pas ouvert.':''}`}

/* ---------- Messagerie ---------- */
function appMail(){const b=win('mail','Messagerie · brigade numérique',null,{w:820,h:520,cls:'mail'});const L=MAILS.filter(mailVisible).slice().reverse();const cur=S.mailCur&&L.find(m=>m.id===S.mailCur)||L[0];
  b.innerHTML=`<div class="mlist">${L.map(m=>`<button data-m="${m.id}" class="${m===cur?'on':''} ${S.read[m.id]?'':'unr'}"><b>${esc(m.from)}</b>${esc(m.s)}<small>Jour ${m.d}</small></button>`).join('')}</div><article class="mread">${cur?`<h3>${esc(cur.s)}</h3><p class="mfrom">De : ${esc(cur.from)}</p><pre>${esc(cur.b())}</pre>${cur.id==='m9'?'<div class="attach"><b>Pièce jointe : papier_corbeille.jpg</b><div class="scan">admin_vl<br>mdp : le nom qu\'il signe<br><small>(ne pas jeter)</small></div></div>':''}`:'<p>Aucun message.</p>'}</article>`;
  if(cur&&!S.read[cur.id]){S.read[cur.id]=1;if(cur.id==='m4')S.known.theo=1;if(cur.id==='m5')S.known.delorme=1;if(cur.id==='m9'){addEv('theo_conf');S.known.theo=1}if(cur.id==='m8'){bump(3);toast('Tu dors ?','bad')}if(cur.id==='m12')addEv('sacha_pay');renderIcons()}
  b.onclick=e=>{const m=e.target.closest('[data-m]');if(m){S.mailCur=m.dataset.m;click();appMail()}}}
/* ---------- Dossiers ---------- */
function appFiles(path){const b=win('files','Dossiers',null,{w:700,h:460,cls:'files'});path=path||S.fpath||'/';S.fpath=path;
  const F={'/':[['dir','Victimes'],['dir','Pièces'],['dir','Téléchargements']],
   '/Victimes':Object.keys(VICTIMS).map(k=>['vic',k]),
   '/Pièces':[['doc','rapport_brigade.txt'],S.day>=2?['doc','releve_morel.pdf']:null,S.day>=4?['doc','scelles_marchand.txt']:null].filter(Boolean),
   '/Téléchargements':[S.day>=3?['enc','samir.enc']:null,S.day>=5?['doc','note_labo.txt']:null].filter(Boolean)};
  const items=F[path]||[];
  b.innerHTML=`<div class="fbar"><button data-p="/" aria-label="Racine">${ic('home')}</button> ${esc(path)}</div><div class="fgrid">${path!=='/'?`<button class="fi" data-p="/">${ic('up')}..</button>`:''}${items.map(([t,n])=>t==='dir'?`<button class="fi" data-p="/${n}">${ic('files')}${n}</button>`:t==='vic'?`<button class="fi" data-v="${n}">${ic('vic')}${esc(n==='clara'&&!S.ev.clara?'victime_5':VICTIMS[n].n.split(' ')[0].toLowerCase())}.fiche</button>`:`<button class="fi" data-f="${n}">${ic(t==='enc'?'lock':'doc')}${n}</button>`).join('')}</div><pre class="fview" id="fview"></pre>`;
  b.onclick=e=>{const p=e.target.closest('[data-p]'),vv=e.target.closest('[data-v]'),f=e.target.closest('[data-f]');click();
    if(p)return appFiles(p.dataset.p);const fv=$('fview');
    if(vv){const x=VICTIMS[vv.dataset.v];fv.textContent=`FICHE · ${vv.dataset.v==='clara'&&!S.ev.clara?'victime n°5 (nom effacé du serveur)':x.n}\n${x.a} ans · ${x.c}\nDisparu·e le ${x.d}, vers 3 h 12.\nNOCTIS installé sur son ordinateur.\nCompte : ${x.id}`;return}
    if(f){fv.textContent=({'rapport_brigade.txt':'Six disparitions en trois mois. Six villes. Aucun corps.\nPoint commun : NOCTIS.\nAucune trace d\'effraction. Les portes étaient déverrouillées.','releve_morel.pdf':'Relevé · Adrien Morel\n12/09  Cabinet V.L. · médecine du sommeil  −45,00\n12/10  Cabinet V.L. · médecine du sommeil  −45,00','scelles_marchand.txt':'Scellés · Jo Marchand\n- un carnet, écrit à l\'envers\n- un miroir de poche\n- une clé (serrure connectée)','samir.enc':'▒▓░▒▓█▒░▓▒░░▓▒▒█▓▒░░▒▓\n(fichier chiffré · clé à 4 chiffres)','note_labo.txt':'Le serveur garde les comptes supprimés 30 jours.\nPour restaurer : le prénom exact de la personne.'})[f.dataset.f]||'';if(f.dataset.f==='releve_morel.pdf')addEv('vl_pay')}}}
/* ---------- Carnet d'enquête ---------- */
function appCarnet(){const b=win('carnet','Carnet d\'enquête',null,{w:720,h:520,cls:'carnet'});const ev=Object.keys(EVID).filter(k=>S.ev[k]);
  const qs=QUEST.filter(q=>q.d<=S.day);const sus=Object.keys(SUSPECTS).filter(k=>S.known[k]);
  b.innerHTML=`<div class="cgrid"><section><h4>Questions</h4><ul>${qs.map(q=>`<li class="${q.ok.some(k=>S.ev[k])?'ok':''}">${esc(q.q)}</li>`).join('')}</ul><h4>Suspects</h4><ul>${sus.length?sus.map(k=>`<li class="${isCleared(k)?'clr':''}"><b>${esc(SUSPECTS[k].n)}</b> · ${esc(isCleared(k)?SUSPECTS[k].clear:SUSPECTS[k].r)}</li>`).join(''):'<li>Personne pour l\'instant.</li>'}</ul></section>
   <section><h4>Indices (${ev.length})</h4><ul>${ev.filter(k=>EVID[k]).map(k=>`<li>${EVID[k].k?'<i>★</i> ':''}${esc(EVID[k].t)}</li>`).join('')||'<li>Rien encore.</li>'}</ul><p class="nsm">★ preuve solide pour le procureur</p></section></div>`}
/* ---------- Fichiers police ---------- */
function appPolice(){const b=win('police','Fichiers police · accès brigade',null,{w:600,h:420,cls:'police'});
  b.innerHTML=`<div class="phd">${ic('police')}<div><b>Fichier central · personnes et véhicules</b><small>Accès brigade numérique, poste 7. Chaque consultation est journalisée.</small></div></div><form id="pf" class="pf"><select id="pt"><option value="immat">Immatriculation</option><option value="pers">Personne (nom)</option></select><input id="pq" placeholder="AB-123-CD ou NOM" autocomplete="off"><button>Chercher</button></form><pre id="pres">Saisis une plaque ou un nom.</pre>`;
  $('pf').onsubmit=e=>{e.preventDefault();const q=norm($('pq').value).replace(/\s/g,''),ty=$('pt').value,o=$('pres');click();S.st.cmds++;
    if(ty==='immat'){const p=q.replace(/-/g,'');if(p==='ev312os'){addEv('plate');S.known.lenoir=1;o.textContent='EV-312-OS · berline noire\nTitulaire : CABINET V.L. SARL\nGérant : LENOIR Victor\nAdresse : 14, rue des Tanneurs\nSignalée : stationnements nocturnes répétés (Lyon, Lille, Marseille…)';return}
      if(p==='dk551pn'){addEv('pons_car');S.known.pons=1;o.textContent='DK-551-PN · Peugeot 308 grise\nTitulaire : PONS Gérard, 67 ans\nAdresse : en face de ton immeuble\nAucun signalement.';return}
      o.textContent='Aucun véhicule à cette immatriculation.';return}
    const s=whoS(q);if(isMe(q)){o.textContent=`${N().toUpperCase()}\nFiche en cours de création par : CABINET V.L. SARL\nMotif : « patient »`;ghost('Tu te cherches ?',2);return}
    o.textContent=({lenoir:'LENOIR Victor, 52 ans\nMédecin du sommeil. Cabinet V.L., 14 rue des Tanneurs.\nDeux plaintes classées : « comportement intrusif » (patientes).\nVéhicule : berline noire EV-312-OS.',julien:'FERRAND Julien, 36 ans\nRésidence : Montréal (Canada) depuis août.\nMain courante : messages insultants (sept.).',theo:'MARCHAL Théo, 28 ans\nTechnicien, NOCTIS SAS. Aucun antécédent.',delorme:'DELORME Marc, 45 ans\nJournaliste, Courrier de l\'Est. Carte de presse n°11 873.',pons:'PONS Gérard, 67 ans, retraité.\nVéhicule : Peugeot 308 grise DK-551-PN.',sacha:'ROY Sacha, 29 ans\nInfirmière de nuit, sans emploi depuis juin.\nDernier employeur : Cabinet V.L. SARL.'})[s]||'Aucune fiche.';
    if(s==='lenoir'){S.known.lenoir=1;addEv('plate_owner')}if(s==='julien')addEv('julien_geo');if(s==='sacha')addEv('sacha_pay');if(s&&s!=='lenoir')S.known[s]=1}}
/* ---------- Rapport au procureur ---------- */
const rHead=()=>`<div class="rhd">${ic('rapport')}<div><b>Rapport d'enquête</b><small>À l'attention du procureur · brigade numérique</small></div><span class="rno">N° 2026-0312</span></div>`;
function appRapport(){const b=win('rapport','Rapport au procureur',null,{w:580,h:560,cls:'rap'});if(S.acc){b.innerHTML=`<div class="rpaper">${rHead()}<p>Suspect désigné : <b>${esc(S.acc==='self'?N():SUSPECTS[S.accName]?SUSPECTS[S.accName].n:S.accName)}</b>.</p><p>Il ne te reste qu'à aller dormir.</p><div class="rsig"><span>Signé : ${esc(N())}</span><span>Jour ${S.day}</span></div><span class="bigstamp">Transmis</span></div>`;return}
  const sus=Object.keys(SUSPECTS).filter(k=>S.known[k]);
  b.innerHTML=`<div class="rpaper">${rHead()}<p>Un seul nom. Le procureur ne relira pas.</p><form id="rf">${sus.map(k=>`<label class="rs"><input type="radio" name="s" value="${k}"> ${esc(SUSPECTS[k].n)}</label>`).join('')}<label class="rs"><input type="radio" name="s" value="other"> Autre : <input id="rother" autocomplete="off"></label><div class="rsig"><span>Signé : ${esc(N())}</span><span>Preuves solides : ${keyCount()}/${KEY_EVID.length}</span></div><button class="stampbtn">Transmettre</button></form></div>`;
  $('rother').addEventListener('focus',()=>{b.querySelector('[value=other]').checked=true});
  if(S.day===6&&once('auto'))setTimeout(()=>{const f=$('rother');if(!f)return;b.querySelector('[value=other]').checked=true;let i=0;const txt=N();toast('Je t\'aide.','bad');const iv=setInterval(()=>{if(!$('rother')||i>=txt.length){clearInterval(iv);return}f.value=txt.slice(0,++i);click()},300)},20000);
  $('rf').onsubmit=e=>{e.preventDefault();const s=(b.querySelector('[name=s]:checked')||{}).value;if(!s)return;let name=s==='other'?$('rother').value.trim():s;if(!name)return;
    if(!b.dataset.conf){b.dataset.conf=1;e.submitter&&(e.submitter.textContent='Confirmer : '+(SUSPECTS[name]?SUSPECTS[name].n:name));return}
    if(s==='other'){const w=whoS(name);if(isMe(name)){S.acc='self'}else if(w&&SUSPECTS[w]){name=w}else{S.acc='wrong';S.accName=name}}
    if(!S.acc){if(name==='lenoir')S.acc='lenoir';else{S.acc='wrong';S.accName=name}}save();
    if(S.acc==='self'){toast('Merci. Je n\'avais plus qu\'une ligne à remplir.','bad');setTimeout(()=>bump(100),1500)}else{toast(S.acc==='lenoir'?`Tu crois que ça change quelque chose, ${N()} ?`:'Bon choix. Pour moi.','bad')}appRapport()}}
function appTrash(){const b=win('trash','Corbeille',null,{w:460,h:300});if(S.day<3){b.innerHTML='<p class="nsm">La corbeille est vide.</p>';return}
  b.innerHTML=`<div class="fgrid"><button class="fi" id="nopen">${ic('doc')}ne_pas_ouvrir.txt</button></div><pre class="fview" id="tv"></pre>`;$('nopen').onclick=()=>{$('tv').textContent=`Je t'ai vu·e ouvrir la corbeille, ${N()}.\nTu jettes quelque chose ?`;bump(2)}}

/* ---------- Événements du bureau ---------- */
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o&&!$('pc').hidden){$('startm').hidden=true;click();openApp(o.dataset.open)}const f=e.target.closest('[data-focus]');if(f)focusWin(f.dataset.focus)});
$('startb').onclick=()=>{$('startm').hidden=!$('startm').hidden;click()};
$('stand').onclick=()=>{$('startm').hidden=true;pcClose()};
$('sleepb').onclick=()=>{$('startm').hidden=true;if(S.day===1&&!S.account){toast('Crée d\'abord ton compte NOCTIS.');return appNoctis()}if(S.day===6&&!S.acc&&!S.confirmSleep){S.confirmSleep=1;toast('Ton rapport n\'est pas envoyé. Choisis encore « Aller dormir » pour dormir quand même.');return}endDay()};
$('desk').addEventListener('pointerdown',e=>{if(!e.target.closest('#startm,#startb'))$('startm').hidden=true});

$('sndpc').onclick=()=>{$('startm').hidden=true;$('bSnd').click()};
