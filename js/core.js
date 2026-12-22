/* Session 7 · noyau : état, appareil, audio, sauvegarde */
const $=id=>document.getElementById(id);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pad=n=>String(n).padStart(2,'0');
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const heure=()=>{const d=new Date();return d.getHours()+' h '+pad(d.getMinutes())};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const DAY_MS=480000; /* 22 h 00 → 3 h 11 en 8 minutes, puis l'heure se fige : rien ne presse */
const MOBILE=matchMedia('(pointer:coarse)').matches;
let ls={};try{ls=JSON.parse(localStorage.getItem('s7v5')||'{}')}catch(e){}
const store=()=>{try{localStorage.setItem('s7v5',JSON.stringify(ls))}catch(e){}};
const S={name:'',day:1,sync:0,syncAtDawn:0,ev:{},evDay:{},room:{},read:{},acc:null,accName:'',account:null,el:0,running:false,inSum:false,over:false,said:{},keys:[],
  mx:.5,my:.5,touch:false,last:Date.now(),t0:Date.now(),mode:'office',known:{},events:{},
  st:{bs:0,away:0,awayN:0,leaves:0,cmds:0,errs:0,first:''}};
const N=()=>S.name||'toi';
const once=k=>S.said[k]?false:(S.said[k]=1,true);
const elapsed=()=>{const s=Math.floor((Date.now()-S.t0)/1000);return Math.floor(s/60)+' min '+pad(s%60)+' s'};
const gameTime=()=>{const m=Math.floor(22*60+S.el/DAY_MS*312)%1440;return pad(Math.floor(m/60))+':'+pad(m%60)};
function save(){ls.save={v:6,ch:S.ch,qa:S.qa,calls:S.calls,hints:S.hints,tel:S.tel,telSeen:S.telSeen,seen:S.seen,flags:S.flags,evDay:S.evDay,acc:S.acc,accName:S.accName,proof:S.proof,skip:S.skip,vres:S.vres,name:S.name,day:S.day,sync:S.syncAtDawn,ev:S.ev,room:S.room,read:S.read,known:S.known,account:S.account,st:S.st};store()}

/* ---------- Ce que le navigateur sait (tout reste local) ---------- */
const ua=navigator.userAgent;
const D={
  os:/iPhone/.test(ua)?'un iPhone':/iPad/.test(ua)?'un iPad':/Android/.test(ua)?'un téléphone Android':/Mac/.test(ua)?'un Mac':/Win/.test(ua)?'un PC sous Windows':/CrOS/.test(ua)?'un Chromebook':/Linux/.test(ua)?'un poste Linux':'une machine inconnue',
  br:/Edg\//.test(ua)?'Edge':/Firefox/.test(ua)?'Firefox':/OPR\//.test(ua)?'Opera':/Chrome/.test(ua)?'Chrome':/Safari/.test(ua)?'Safari':'un navigateur',
  tz:(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){return''}})(),
  langs:(navigator.languages||[navigator.language]).slice(0,3),scr:screen.width+'×'+screen.height,
  cores:navigator.hardwareConcurrency||0,mem:navigator.deviceMemory||0,dark:matchMedia('(prefers-color-scheme: dark)').matches,bat:null
};
D.city=D.tz.includes('/')?D.tz.split('/').pop().replace(/_/g,' '):'';
const LN={fr:'français',en:'anglais',es:'espagnol',de:'allemand',it:'italien',pt:'portugais',ar:'arabe',nl:'néerlandais',ja:'japonais',zh:'chinois',ru:'russe'};
const langs=()=>[...new Set(D.langs.map(l=>LN[l.slice(0,2)]||l))];
try{navigator.getBattery&&navigator.getBattery().then(b=>{const up=()=>D.bat={lvl:Math.round(b.level*100),ch:b.charging};up();b.addEventListener('levelchange',up);
  b.addEventListener('chargingchange',()=>{up();if(S.running&&S.day>=3)ghost(b.charging?'Tu as branché ton chargeur. Tu comptes rester tard ?':`Débranché. ${D.bat.lvl} %. Inès avait 4 %.`,1)})}).catch(()=>{})}catch(e){}
const cps=()=>{const k=S.keys;if(k.length<8)return 0;return Math.round((k.length-1)/((k[k.length-1]-k[0])/1000)*10)/10};
const quad=()=>S.touch?'sous ton doigt':(S.my<.5?'en haut':'en bas')+(S.mx<.5?' à gauche':' à droite');
function profile(){
  const L=[`Nom : ${N()}`,`Appareil : ${D.os}, ${D.br}`,`Heure locale : ${heure()}${D.city?' ('+D.city+')':''}`,`Langues : ${langs().join(', ')}`,`Écran : ${D.scr} · fenêtre ${innerWidth}×${innerHeight}`];
  if(D.cores)L.push(`Processeur : ${D.cores} cœurs${D.mem?' · mémoire ~'+D.mem+' Go':''}`);
  if(D.bat)L.push(`Batterie : ${D.bat.lvl} %${D.bat.ch?', en charge':''}`);
  L.push(`Thème : ${D.dark?'sombre':'clair'}`,`Visites : ${ls.v||1}`,`Présence : ${elapsed()}`,`Hésitations : ${S.st.bs}`);
  if(cps())L.push(`Vitesse de frappe : ${cps()} touches/s`);
  L.push(`Absences : ${S.st.awayN} (${Math.round(S.st.away)} s)`,`Curseur : ${quad()}`,`Synchronisation : ${Math.floor(S.sync)} %`);
  if(S.account)L.push(`Tes réponses à NOCTIS : couché·e ${norm(S.account.bed)==='je ne sais plus'?'à une heure dont tu ne te souviens plus':S.account.bed.toLowerCase()}, ${S.account.sleep.toLowerCase()} de sommeil, ${S.account.alone?'vit seul·e':'ne vit pas seul·e'}`);
  return L;
}

/* ---------- Audio : ambiance générée + fichiers (voix) ---------- */
let AC,master,nG,nbuf,sndOn=true;const BUF={};
function initAudio(){if(AC)return;
  try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  master=AC.createGain();master.gain.value=sndOn?.8:0;master.connect(AC.destination);
  const len=AC.sampleRate*2;nbuf=AC.createBuffer(1,len,AC.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  const ns=AC.createBufferSource();ns.buffer=nbuf;ns.loop=true;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=500;nG=AC.createGain();nG.gain.value=.025;ns.connect(lp).connect(nG).connect(master);ns.start();
  const o1=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter(),hG=AC.createGain();o1.type='sawtooth';o1.frequency.value=41;o2.frequency.value=43.7;f.type='lowpass';f.frequency.value=140;hG.gain.value=.035;o1.connect(f);o2.connect(f);f.connect(hG).connect(master);o1.start();o2.start();
}
const setG=(g,v,t=.3)=>{if(AC&&g)g.gain.setTargetAtTime(v,AC.currentTime,t)};
function blip(fr,dur,v,type='sine',at=0){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;o.type=type;o.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur+.05)}
function click(){if(!AC)return;const s=AC.createBufferSource(),h=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nbuf;h.type='highpass';h.frequency.value=3500;g.gain.value=.05;s.connect(h).connect(g).connect(master);s.start(0,Math.random(),.015)}
const heart=()=>{blip(52,.18,.28);blip(48,.22,.22,'sine',.22)};
function knock(n=3,v=.5){if(!AC)return;for(let i=0;i<n;i++){const t=i*.55;blip(62,.3,v,'sine',t);blip(120,.09,v*.4,'square',t);
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t0=AC.currentTime+t;s.buffer=nbuf;f.type='bandpass';f.frequency.value=260;f.Q.value=2;g.gain.setValueAtTime(v*.9,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.12);s.connect(f).connect(g).connect(master);s.start(t0,Math.random(),.15)}}
/* voiture qui démarre et accélère, puis s'éloigne */
function carPass(dur=6,v=.5){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain(),pan=AC.createStereoPanner?AC.createStereoPanner():null;
  o.type='sawtooth';o2.type='square';o.frequency.setValueAtTime(32,t);o.frequency.linearRampToValueAtTime(58,t+dur*.25);o.frequency.linearRampToValueAtTime(44,t+dur*.32);o.frequency.linearRampToValueAtTime(92,t+dur*.7);o.frequency.linearRampToValueAtTime(70,t+dur);
  o2.frequency.setValueAtTime(16,t);o2.frequency.linearRampToValueAtTime(46,t+dur*.7);f.type='lowpass';f.frequency.setValueAtTime(220,t);f.frequency.linearRampToValueAtTime(900,t+dur*.65);f.frequency.linearRampToValueAtTime(260,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+dur*.6);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(f);o2.connect(f);let n=f.connect(g);if(pan){pan.pan.setValueAtTime(-.9,t);pan.pan.linearRampToValueAtTime(.9,t+dur);n=g.connect(pan)}n.connect(master);o.start(t);o2.start(t);o.stop(t+dur+.1);o2.stop(t+dur+.1);
  const s=AC.createBufferSource(),nf=AC.createBiquadFilter(),ng=AC.createGain();s.buffer=nbuf;s.loop=true;nf.type='bandpass';nf.frequency.value=700;ng.gain.setValueAtTime(.0001,t);ng.gain.exponentialRampToValueAtTime(v*.5,t+dur*.6);ng.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(nf).connect(ng).connect(master);s.start(t);s.stop(t+dur+.1)}
/* voix : fichiers générés (Piper), passés dans un filtre de répondeur. Sinon synthèse du navigateur. */
const VOICE_TXT={j4_repondeur:'Tu dors ? … Moi non plus. Je t\'écoute respirer depuis des semaines. Bonne nuit.',j4_porte:'Tu es là ?',j6_repondeur:'Il est trois heures douze. Laisse la porte ouverte cette nuit.',
  j3_journaliste:'Bonjour, Marc Delorme, journaliste au Courrier de l\'Est. J\'enquête aussi sur l\'application Noctis. Rappelez-moi, c\'est important.',j5_voisin:'C\'est votre voisin d\'en face. Votre lumière reste allumée toute la nuit… tout va bien ?',
  noctis_bienvenue:'Bienvenue sur Noctis. Respirez. Ce soir, vous allez enfin bien dormir.',noctis_bonne_nuit:'Bonne nuit. Noctis veille sur vous.',j5_noctis:'Noctis a été mis à jour. Vous n\'avez plus besoin de dormir.'};
async function loadVoice(k){if(BUF[k]!==undefined)return BUF[k];BUF[k]=null;if(!AC)return null;
  for(const ext of['mp3','ogg','wav']){try{const r=await fetch(`assets/voice/${k}.${ext}`);if(!r.ok)continue;const a=await r.arrayBuffer();BUF[k]=await AC.decodeAudioData(a);return BUF[k]}catch(e){}}return null}
async function voice(k,o={}){initAudio();const b=await loadVoice(k);
  if(!b){return speak(VOICE_TXT[k]||'',o)}
  const s=AC.createBufferSource();s.buffer=b;s.playbackRate.value=o.rate||1;let n=s;
  if(o.phone){const hp=AC.createBiquadFilter(),lp=AC.createBiquadFilter(),ws=AC.createWaveShaper();hp.type='highpass';hp.frequency.value=380;lp.type='lowpass';lp.frequency.value=3000;const c=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;c[i]=Math.tanh(x*2.2)}ws.curve=c;n=n.connect(hp).connect(ws).connect(lp)}
  if(o.muffle){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;n=n.connect(lp)}
  if(o.robot){const d=AC.createDelay();d.delayTime.value=.012;const g2=AC.createGain();g2.gain.value=.7;n.connect(d).connect(g2).connect(master)}
  const g=AC.createGain();g.gain.value=o.v||1;n.connect(g).connect(master);
  if(o.phone){const hiss=AC.createBufferSource(),hg=AC.createGain(),hf=AC.createBiquadFilter();hiss.buffer=nbuf;hiss.loop=true;hf.type='highpass';hf.frequency.value=2000;hg.gain.value=.018;hiss.connect(hf).connect(hg).connect(master);hiss.start();hiss.stop(AC.currentTime+b.duration/(o.rate||1)+.6)}
  s.start(AC.currentTime+(o.at||0));return new Promise(r=>s.onended=r)}
function speak(t,o={}){return new Promise(res=>{try{const sy=speechSynthesis;if(!sy||!t)return res();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.pitch=o.pitch??(o.female?1.1:.35);u.rate=o.srate??.72;u.volume=o.v??.9;
  const vs=sy.getVoices().filter(v=>/^fr/i.test(v.lang));const m=vs.find(v=>o.female?/female|amelie|audrey|marie|julie|denise/i.test(v.name):/male|thomas|daniel|paul|henri|nicolas/i.test(v.name));if(m||vs[0])u.voice=m||vs[0];
  u.onend=res;u.onerror=res;sy.speak(u);setTimeout(res,9000)}catch(e){res()}})}
function phoneBeep(){blip(1000,.35,.12,'sine');blip(1000,.35,.12,'sine',.5)}

/* ---------- Synchronisation et apparitions ---------- */
function bump(n){if(S.over)return;S.sync=clamp(S.sync+n,0,100);paintSync();if(S.sync>=100&&S.running)setTimeout(()=>day7('sync'),800)}
function paintSync(){const p=Math.floor(S.sync);document.querySelectorAll('.syncv').forEach(e=>e.textContent=p+' %');document.querySelectorAll('.syncb').forEach(e=>e.style.width=p+'%')}
/* ghost : la voix de NOCTIS, en notification sur l'ordinateur ou dans la console */
function ghost(t){if(S.over||!S.running||!t)return;if(typeof toast==='function')toast(t,S.day>=3?'bad':'');}
