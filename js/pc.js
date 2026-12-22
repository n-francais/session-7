/* Session 7 · l'ordinateur : faux bureau, fenêtres, messagerie, dossiers et application NOCTIS */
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
  renderIcons();tickTray();todoDraw();if(!S.st.first)S.st.first=heure();
  if(!S.said['pc'+S.day]){S.said['pc'+S.day]=1;pcDayStart()}
  pcChoice()}
function pcClose(){for(const id in WM.wins)if(id==='noctis'||id==='police')continue;$('pc').hidden=true;$('startm').hidden=true;O.fromPC=true;office()}
const ICONS=[
 {id:'noctis',t:'NOCTIS',ic:'🌙',d:1},
 {id:'mail',t:'Messagerie',ic:'✉️',d:1},
 {id:'files',t:'Dossiers',ic:'📁',d:1},
 {id:'carnet',t:'Carnet d\'enquête',ic:'📓',d:1},
 {id:'police',t:'Fichiers police',ic:'🚔',d:3},
 {id:'rapport',t:'Rapport',ic:'⚖️',d:6},
 {id:'trash',t:'Corbeille',ic:'🗑️',d:1}
];
function renderIcons(){$('icons').innerHTML=ICONS.filter(i=>i.d<=S.day).map(i=>`<button class="ico" data-open="${i.id}">${ic(appIc(i.id))}${esc(i.t)}${badge(i.id)}</button>`).join('');
  $('startapps').innerHTML=ICONS.filter(i=>i.d<=S.day).map(i=>`<button data-open="${i.id}">${ic(appIc(i.id))}${esc(i.t)}</button>`).join('')}
function badge(id){if(id==='mail'){const n=MAILS.filter(m=>mailVisible(m)&&!S.read[m.id]).length;return n?`<b class="bdg">${n}</b>`:''}return''}
function mailVisible(m){return m.d<=S.day&&(!m.need||S.account)&&(!m.when||m.when())}
function openApp(id){({noctis:appNoctis,mail:appMail,files:()=>appFiles(),carnet:carnetOpen,police:appPolice,rapport:appRapport,trash:appTrash})[id]()}
function win(id,title,html,o={}){let w=WM.wins[id];
  if(!w){w=document.createElement('section');w.className='win'+(o.cls?' '+o.cls:'');w.dataset.id=id;w.innerHTML=`<header>${ICONS.some(i=>i.id===id)?ic(appIc(id),'wi'):''}<span class="wt"></span><button class="wx" aria-label="Fermer">✕</button></header><div class="wb"></div>`;
    $('desk').appendChild(w);WM.wins[id]=w;const n=Object.keys(WM.wins).length;const fw=$('desk').clientWidth,dw=fw-(fw>1000?230:0),dh=$('desk').clientHeight; /* la place du post-it reste libre à droite */
    const W=Math.min(o.w||640,dw-20),H=Math.min(o.h||460,dh-20);w.style.width=W+'px';w.style.height=H+'px';w.style.left=Math.max(10,Math.min(dw-W-10,(dw-W)/2+(n%4-1.5)*36))+'px';w.style.top=Math.max(10,Math.min(dh-H-10,(dh-H)/2+(n%3-1)*28))+'px';
    w.querySelector('.wx').onclick=()=>closeWin(id);drag(w);w.addEventListener('pointerdown',()=>focusWin(id))}
  w.querySelector('.wt').textContent=title;if(html!=null)w.querySelector('.wb').innerHTML=html;focusWin(id);renderTasks();return w.querySelector('.wb')}
function closeWin(id){const w=WM.wins[id];if(!w)return;w.remove();delete WM.wins[id];renderTasks()}
function focusWin(id){const w=WM.wins[id];if(w){w.style.zIndex=++WM.z;document.querySelectorAll('.win').forEach(x=>x.classList.toggle('act',x===w))}renderTasks()}
function renderTasks(){$('tasks').innerHTML=Object.keys(WM.wins).map(id=>`<button data-focus="${id}" class="${WM.wins[id].classList.contains('act')?'on':''}">${ICONS.some(i=>i.id===id)?ic(appIc(id)):''}${esc(WM.wins[id].querySelector('.wt').textContent)}</button>`).join('')}
function drag(w){const h=w.querySelector('header');let st=null;h.addEventListener('pointerdown',e=>{if(e.target.closest('button')||MOBILE)return;st={x:e.clientX,y:e.clientY,l:w.offsetLeft,t:w.offsetTop};h.setPointerCapture(e.pointerId)});
  h.addEventListener('pointermove',e=>{if(!st)return;w.style.left=clamp(st.l+e.clientX-st.x,-w.offsetWidth+80,$('desk').clientWidth-80)+'px';w.style.top=clamp(st.t+e.clientY-st.y,0,$('desk').clientHeight-40)+'px'});h.addEventListener('pointerup',()=>st=null)}
let toastN=0;
function toast(t,cls='',ms=6500){const d=document.createElement('div');d.className='toast '+cls;const lab=cls==='ev'?'Carnet d\'enquête':S.day>=5?'NOCTIS 2.0':'NOCTIS';d.innerHTML=`${ic(cls==='ev'?'carnet':cls==='bad'||S.day>=5?'eye':'noctis','ti')}<div><b>${lab}</b>${esc(t)}</div>`;$('toasts').appendChild(d);while($('toasts').children.length>(MOBILE?2:4))$('toasts').firstChild.remove();if(cls==='bad'){blip(55,1,.12,'sawtooth');$('pc').classList.add('hit');setTimeout(()=>$('pc').classList.remove('hit'),700)}else blip(660,.15,.04);setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),500)},ms)}
function tickTray(){$('tclock').textContent=gameTime();$('tday').textContent='Jour '+S.day}

/* ---------- Application NOCTIS ---------- */
const NX={tab:'home'};
function appNoctis(){const b=win('noctis',S.day>=5?'NOCTIS 2.0':'NOCTIS · assistant de sommeil',null,{w:760,h:560,cls:'nx'+(S.day>=5?' v2':'')});
  if(!S.account){if(once('welcomeVoice'))voice('noctis_bienvenue',{v:.9});return onboard(b,0)}
  if(S.day>=2)bump(2);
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
  const tabs=[['home',v2?'Sujet':'Accueil'],['com',v2?'Sujets':'Communauté']];
  b.innerHTML=`<nav class="ntabs"><span class="nwm"><i class="nlogo"></i>${v2?'NOCTIS 2.0':'noctis'}</span>${tabs.map(([k,t])=>`<button data-tab="${k}" class="${NX.tab===k?'on':''}">${t}</button>`).join('')}</nav><div class="npane" id="npane"></div>`;
  b.querySelector('.ntabs').onclick=e=>{const t=e.target.closest('[data-tab]');if(t){NX.tab=t.dataset.tab;click();nxRender()}};
  const p=$('npane');({home:nxHome,com:nxCom})[NX.tab](p)}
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
   <div class="ncard"><h4>Synchronisation</h4><div class="ring hot" style="--p:${sl};--in:#1a0505"><b class="syncv">${sl} %</b></div><p class="nsm">Prochaine visite : jour 7, 03:12</p><button class="nbtn sm" data-nx="rain">Se synchroniser</button></div></div>`
   :`<div class="nhero"><div class="nmoon"></div><div><h3>Bonsoir, ${esc(N())}</h3><p>Il est ${gameTime()}${S.account&&S.account.city?' à '+esc(S.account.city):''}. Pensez à ralentir.</p></div></div>
   <div class="ncards"><div class="ncard wide"><h4>Nuit dernière</h4><p class="nsm">Endormissement estimé : ${fake}${S.day>=2?' · un micro-réveil, comme chaque nuit':''}</p>${hypno(false)}</div>
   <div class="ncard"><h4>Profil de sommeil</h4><div class="ring" style="--p:${sl};--in:#241e4a"><b class="syncv">${sl} %</b><small>complet</small></div><p class="nsm">Plus il est complet, mieux NOCTIS vous connaît.</p></div>
   <div class="ncard wide"><h4>Ce soir</h4><p>Séance guidée : respirez, et laissez NOCTIS apprendre. Votre profil se complète plus vite.</p><button class="nbtn sm" data-nx="rain">Commencer la séance</button></div>
   <div class="ncard"><h4>Votre praticien</h4><p>Cabinet V.L.</p><p class="nsm">Code VL-0912 · suivi offert</p></div></div>`;
  p.onclick=e=>{if(e.target.closest('[data-nx="rain"]')){sfx('pluie_vitre_boucle',.5);bump(10);toast('Séance terminée. NOCTIS vous connaît un peu mieux.')}}}
function nxCom(p){const v2=S.day>=5;const list=USERS.filter(u=>u.d<=S.day);
  p.innerHTML=`<p class="nsm">${v2?'Tous les sujets.':'Dormeurs près de chez vous. Partagez vos nuits, sentez-vous moins seul·e.'}</p><div class="nlist">${list.map(u=>`<button class="nuser ${u.v?'gone':''}" data-u="${u.id}" style="--h:${[...u.n].reduce((a,c)=>a+c.charCodeAt(0)*7,0)%360}"><span class="av">${esc(u.n[0]==='['?'?':u.n[0])}</span><span><b>${esc(v2&&u.v?u.n+' · VISITÉ':u.n)}</b><small>${esc(u.c)} · ${esc(u.v&&S.day>=2?'dernière nuit : '+u.st.replace(/^inactif depuis le /,''):u.st)}</small></span></button>`).join('')}</div>`;
  p.onclick=e=>{const u=e.target.closest('[data-u]');if(!u)return;const us=USERS.find(x=>x.id===u.dataset.u);click();
    toast(us.v?v2?`${us.n} dort. Pour de bon.`:'Ce profil a été mis en pause par votre praticien.':`${us.n} dort. Ne le réveillez pas.`)}}
const whoS=a=>{const t=norm(a||'').split(/\s+/);const M={julien:'julien',ferrand:'julien',theo:'theo',marchal:'theo',delorme:'delorme',marc:'delorme',pons:'pons',gerard:'pons',sacha:'sacha',roy:'sacha',lenoir:'lenoir',victor:'lenoir',victorlenoir:'lenoir',lenoirvictor:'lenoir'};for(const w of t)if(M[w])return M[w]};
const isMe=a=>{const t=norm(a);return t==='moi'||t==='me'||!!S.name&&t===norm(S.name)};

/* ---------- Messagerie ---------- */
function appMail(){const b=win('mail','Messagerie · brigade numérique',null,{w:820,h:520,cls:'mail'});const L=MAILS.filter(mailVisible).slice().reverse();const cur=S.mailCur&&L.find(m=>m.id===S.mailCur)||L[0];
  const st=m=>S.flags[m.id]?m.fake?' · FAUX':' · authentique':'';
  b.innerHTML=`<div class="mlist">${L.map(m=>`<button data-m="${m.id}" class="${m===cur?'on':''} ${S.read[m.id]?'':'unr'}"><b>${esc(m.from)}</b>${esc(m.s)}<small>Jour ${m.d}, ${m.h}${st(m)}</small></button>`).join('')}</div><article class="mread">${cur?`<h3>${esc(cur.s)}</h3><p class="mfrom">De : ${esc(cur.from)} · reçu à ${cur.h}</p><pre>${esc(cur.b())}</pre>${cur.id==='m9'?'<div class="attach"><b>Pièce jointe : registre_acces.txt</b><div class="scan">03:12 admin_vl · serrure OUVERTE<br>(six comptes, six nuits)<br>créé par : Cabinet V.L. SARL</div></div>':''}${cur.d===5&&S.calls[5]?S.flags[cur.id]?`<p class="mflag">${cur.fake?'Signalé comme faux. Envoyé depuis le compte admin_vl.':'Ce message est authentique.'}</p>`:'<button class="mfake" id="mfake">Signaler comme faux</button>':''}`:'<p>Aucun message.</p>'}</article>`;
  if(cur&&!S.read[cur.id]){S.read[cur.id]=1;if(cur.id==='m4')S.known.theo=1;if(cur.id==='m5')S.known.delorme=1;if(cur.id==='m7'||cur.id==='m9'){addEv('theo_conf');S.known.theo=1}if(cur.id==='m9')addEv('registre');if(cur.id==='m8')toast('Tu dors ?','bad');if(cur.id==='m12'){addEv('sacha_pay');S.known.lenoir=S.known.sacha=1}save();renderIcons();todoDraw()}
  b.onclick=e=>{const m=e.target.closest('[data-m]');if(m){S.mailCur=m.dataset.m;click();return appMail()}
    if(e.target.id==='mfake'){S.flags[cur.id]=1;if(cur.fake){blip(660,.2,.05);const n=MAILS.filter(x=>x.fake&&!S.flags[x.id]).length;if(n)toast(`Faux repéré. Il en reste ${n}.`,'ev');else addEv('faux')}else{bump(5);blip(110,.3,.07,'square');toast('Celui-là était vrai. NOCTIS s\'amuse de ton erreur.','bad')}save();appMail()}}}
/* ---------- Dossiers ---------- */
function appFiles(path){const b=win('files','Dossiers',null,{w:700,h:460,cls:'files'});path=path||S.fpath||'/';S.fpath=path;
  const F={'/':[['dir','Victimes'],['dir','Pièces']],
   '/Victimes':Object.keys(VICTIMS).map(k=>['vic',k]),
   '/Pièces':[['doc','rapport_brigade.txt'],S.day>=2?['doc','releve_morel.pdf']:null,S.day>=5?['doc','scelles_marchand.txt']:null].filter(Boolean)};
  const items=F[path]||[];
  b.innerHTML=`<div class="fbar"><button data-p="/" aria-label="Racine">${ic('home')}</button> ${esc(path)}</div><div class="fgrid">${path!=='/'?`<button class="fi" data-p="/">${ic('up')}..</button>`:''}${items.map(([t,n])=>t==='dir'?`<button class="fi" data-p="/${n}">${ic('files')}${n}</button>`:t==='vic'?`<button class="fi" data-v="${n}">${ic('vic')}${esc(n==='clara'&&!S.ev.clara?'victime_5':VICTIMS[n].n.split(' ')[0].toLowerCase())}.fiche</button>`:`<button class="fi" data-f="${n}">${ic('doc')}${n}</button>`).join('')}</div><pre class="fview" id="fview"></pre>`;
  b.onclick=e=>{const p=e.target.closest('[data-p]'),vv=e.target.closest('[data-v]'),f=e.target.closest('[data-f]');click();
    if(p)return appFiles(p.dataset.p);const fv=$('fview');
    if(vv){S.read.fiche=1;todoDraw();const x=VICTIMS[vv.dataset.v];fv.textContent=`FICHE · ${vv.dataset.v==='clara'&&!S.ev.clara?'victime n°5 (nom effacé du serveur)':x.n}\n${x.a} ans · ${x.c}\nDisparu·e le ${x.d}, vers 3 h 12.\nNOCTIS installé sur son ordinateur.\nCompte : ${x.id}`;return}
    if(f){fv.textContent=({'rapport_brigade.txt':'Six disparitions en trois mois. Six villes. Aucun corps.\nPoint commun : NOCTIS.\nAucune trace d\'effraction. Les portes étaient déverrouillées.','releve_morel.pdf':'Relevé · Adrien Morel\n12/09  Cabinet V.L. · médecine du sommeil  −45,00\n12/10  Cabinet V.L. · médecine du sommeil  −45,00','scelles_marchand.txt':'Scellés · Jo Marchand\n- un carnet, écrit à l\'envers\n- un miroir de poche\n- une clé (serrure connectée)'})[f.dataset.f]||'';if(f.dataset.f==='releve_morel.pdf')addEv('vl_pay')}}}
/* ---------- Fichiers police ---------- */
function appPolice(){const b=win('police','Fichiers police · accès brigade',null,{w:600,h:420,cls:'police'});
  b.innerHTML=`<div class="phd">${ic('police')}<div><b>Fichier central · personnes et véhicules</b><small>Accès brigade numérique, poste 7. Chaque consultation est journalisée.</small></div></div><form id="pf" class="pf"><select id="pt"><option value="immat">Immatriculation</option><option value="pers">Personne (nom)</option></select><input id="pq" placeholder="AB-123-CD ou NOM" autocomplete="off"><button>Chercher</button></form><pre id="pres">Saisis une plaque ou un nom.</pre>`;
  $('pf').onsubmit=e=>{e.preventDefault();const q=norm($('pq').value).replace(/\s/g,''),ty=$('pt').value,o=$('pres');click();
    if(ty==='immat'){const p=q.replace(/-/g,'');if(p==='ev312os'){addEv('plate');S.known.lenoir=1;o.textContent='EV-312-OS · berline noire\nTitulaire : CABINET V.L. SARL\nGérant : LENOIR Victor\nAdresse : 14, rue des Tanneurs\nSignalée : stationnements nocturnes répétés (Lyon, Lille, Marseille…)';return}
      if(p==='dk551pn'){addEv('pons_car');S.known.pons=1;o.textContent='DK-551-PN · Peugeot 308 grise\nTitulaire : PONS Gérard, 67 ans\nAdresse : en face de ton immeuble\nAucun signalement.';return}
      o.textContent='Aucun véhicule à cette immatriculation.';return}
    const s=whoS($('pq').value);if(isMe(q)){o.textContent=`${N().toUpperCase()}\nFiche en cours de création par : CABINET V.L. SARL\nMotif : « patient »`;ghost('Tu te cherches ?',2);return}
    o.textContent=({lenoir:'LENOIR Victor, 52 ans\nMédecin du sommeil. Cabinet V.L., 14 rue des Tanneurs.\nDeux plaintes classées : « comportement intrusif » (patientes).\nVéhicule : berline noire EV-312-OS.',julien:'FERRAND Julien, 36 ans\nRésidence : Montréal (Canada) depuis août.\nMain courante : messages insultants (sept.).',theo:'MARCHAL Théo, 28 ans\nTechnicien, NOCTIS SAS. Aucun antécédent.',delorme:'DELORME Marc, 45 ans\nJournaliste, Courrier de l\'Est. Carte de presse n°11 873.',pons:'PONS Gérard, 67 ans, retraité.\nVéhicule : Peugeot 308 grise DK-551-PN.',sacha:'ROY Sacha, 29 ans\nInfirmière de nuit, sans emploi depuis juin.\nDernier employeur : Cabinet V.L. SARL.'})[s]||'Aucune fiche.';
    if(s==='lenoir')S.known.lenoir=1;if(s==='julien')addEv('julien_geo');if(s==='sacha')addEv('sacha_pay');if(s&&s!=='lenoir')S.known[s]=1}}
/* ---------- Rapport au procureur ---------- */
const rHead=()=>`<div class="rhd">${ic('rapport')}<div><b>Rapport d'enquête</b><small>À l'attention du procureur · brigade numérique</small></div><span class="rno">N° 2026-0312</span></div>`;
function appRapport(){const b=win('rapport','Rapport au procureur',null,{w:580,h:560,cls:'rap'});if(S.acc){b.innerHTML=`<div class="rpaper">${rHead()}<p>Suspect désigné : <b>${esc(S.acc==='self'?N():S.acc==='lenoir'?SUSPECTS.lenoir.n:SUSPECTS[S.accName]?SUSPECTS[S.accName].n:S.accName)}</b>.</p><p>Il ne te reste qu'à aller dormir.</p><div class="rsig"><span>Signé : ${esc(N())}</span><span>Jour ${S.day}</span></div><span class="bigstamp">Transmis</span></div>`;return}
  const sus=Object.keys(SUSPECTS).filter(k=>S.known[k]);
  const opts=Object.keys(EVID).filter(k=>S.ev[k]&&!BONUS[k]).map(k=>`<option value="${k}">${esc(EVID[k].t)}</option>`).join('');
  b.innerHTML=`<div class="rpaper">${rHead()}<p>Un seul nom, et une preuve pour chaque point. Le procureur ne relira pas.</p><form id="rf">${sus.map(k=>`<label class="rs"><input type="radio" name="s" value="${k}"> ${esc(SUSPECTS[k].n)}</label>`).join('')}<label class="rs"><input type="radio" name="s" value="other"> Autre : <input id="rother" autocomplete="off"></label><h4 class="rh">Tes preuves</h4>${SLOTS.map(s=>`<label class="rslot"><span>${s.q}</span><select data-slot="${s.k}"><option value="">(aucune)</option>${opts}</select></label>`).join('')}<div class="rsig"><span>Signé : ${esc(N())}</span><span>Jour ${S.day}</span></div><button class="stampbtn">Transmettre</button></form></div>`;
  $('rother').addEventListener('focus',()=>{b.querySelector('[value=other]').checked=true});
  if(S.day===6&&once('auto'))setTimeout(()=>{const f=$('rother');if(!f)return;b.querySelector('[value=other]').checked=true;let i=0;const txt=N();toast('Je t\'aide.','bad');const iv=setInterval(()=>{if(!$('rother')||i>=txt.length){clearInterval(iv);return}f.value=txt.slice(0,++i);click()},300)},20000);
  $('rf').onsubmit=e=>{e.preventDefault();const s=(b.querySelector('[name=s]:checked')||{}).value;if(!s)return;let name=s==='other'?$('rother').value.trim():s;if(!name)return;
    if(!b.dataset.conf){b.dataset.conf=1;e.submitter&&(e.submitter.textContent='Confirmer : '+(SUSPECTS[name]?SUSPECTS[name].n:name));return}
    if(s==='other'){const w=whoS(name);if(isMe(name)){S.acc='self'}else if(w&&SUSPECTS[w]){name=w}else{S.acc='wrong';S.accName=name}}
    SLOTS.forEach(s=>S.proof[s.k]=b.querySelector(`[data-slot=${s.k}]`).value);
    if(!S.acc){if(name==='lenoir')S.acc='lenoir';else{S.acc='wrong';S.accName=name}}save();
    if(S.acc==='self'){toast('Merci. Je n\'avais plus qu\'une ligne à remplir.','bad');setTimeout(()=>bump(100),1500)}else{toast(S.acc==='lenoir'?`Tu crois que ça change quelque chose, ${N()} ?`:'Bon choix. Pour moi.','bad')}appRapport();todoDraw()}}
function appTrash(){const b=win('trash','Corbeille',null,{w:460,h:300});if(S.day<3){b.innerHTML='<p class="nsm">La corbeille est vide.</p>';return}
  b.innerHTML=`<div class="fgrid"><button class="fi" id="nopen">${ic('doc')}ne_pas_ouvrir.txt</button></div><pre class="fview" id="tv"></pre>`;$('nopen').onclick=()=>{$('tv').textContent=`Je t'ai vu·e ouvrir la corbeille, ${N()}.\nTu jettes quelque chose ?`}}

/* ---------- Événements du bureau ---------- */
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o&&!$('pc').hidden){$('startm').hidden=true;click();openApp(o.dataset.open)}const f=e.target.closest('[data-focus]');if(f)focusWin(f.dataset.focus)});
$('startb').onclick=()=>{$('startm').hidden=!$('startm').hidden;click()};
$('stand').onclick=()=>{$('startm').hidden=true;pcClose()};
$('sleepb').onclick=()=>{$('startm').hidden=true;trySleep()};
$('desk').addEventListener('pointerdown',e=>{if(!e.target.closest('#startm,#startb'))$('startm').hidden=true});

$('sndpc').onclick=()=>{$('startm').hidden=true;$('bSnd').click()};
