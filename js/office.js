/* Session 7 · le bureau en 3D (Three.js 0.147, vue à la première personne) */
const O={on:false,keys:{},joy:{x:0,y:0},yaw:0,pitch:0,mode:'walk',x:.4,z:1.6,hit:[],last:0,bob:0};
let T3bloom=null,T3scene=null;/* intensités des lampes */const LK={tube:.95,win:2.3,street:3.4,desk:3.4};const shUp=()=>{if(T3&&T3.r)T3.r.shadowMap.needsUpdate=true};
let T3=null,T3fin=null,REAL=false,RAY=null;
if(location.protocol==='file:'||location.hostname==='localhost')window.__s7={O,S};
const cnv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const speck=(g,w,h,n,a,c)=>{for(let i=0;i<n;i++){g.globalAlpha=a*Math.random();g.fillStyle=c;const s=1+Math.random()*3;g.fillRect(Math.random()*w,Math.random()*h,s,s)}g.globalAlpha=1};
const PROC={
 floor:(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=`hsl(26,32%,${24+Math.random()*12}%)`;g.fillRect(i*w/8,0,w/8-2,h)}speck(g,w,h,3000,.3,'#000')},
 wall:(g,w,h)=>{g.fillStyle='#7d8a80';g.fillRect(0,0,w,h);speck(g,w,h,9000,.18,'#2a302b')},
 desk:(g,w,h)=>{g.fillStyle='#3b2416';g.fillRect(0,0,w,h)},
 metal:(g,w,h)=>{g.fillStyle='#4d5458';g.fillRect(0,0,w,h)},
 asphalt:(g,w,h)=>{g.fillStyle='#1a1b1d';g.fillRect(0,0,w,h);speck(g,w,h,14000,.5,'#3a3b3e')},
 fabric:(g,w,h)=>{g.fillStyle='#24262b';g.fillRect(0,0,w,h)},
 cork:(g,w,h)=>{g.fillStyle='#8a6440';g.fillRect(0,0,w,h);speck(g,w,h,16000,.5,'#4a2e18')}
};
/* Une page de papier dessinée (texte réel, lisible quand on s'approche) */
function paperCanvas(title,lines,o={}){return cnv(o.w||600,o.h||800,(g,w,h)=>{const k=w/600,ink=o.ink||'#1d1a15';g.fillStyle=o.bg||'#ece4d0';g.fillRect(0,0,w,h);
  /* grain, fibres et bords jaunis */
  speck(g,w,h,Math.round(2600*k*k*h/800),.07,'#6b5a3a');speck(g,w,h,Math.round(900*k*k*h/800),.06,'#ffffff');
  g.globalAlpha=.05;g.strokeStyle='#5a4a30';g.lineWidth=1;for(let i=0;i<40;i++){const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+8*k,y+4*k,x+(10+Math.random()*20)*k,y+(Math.random()-.5)*12*k);g.stroke()}g.globalAlpha=1;
  const vg=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.hypot(w,h)*.55);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(120,85,30,.24)');g.fillStyle=vg;g.fillRect(0,0,w,h);
  if(o.ruled){g.strokeStyle='rgba(70,110,170,.22)';g.lineWidth=1.4;for(let y=110*k;y<h-20;y+=30*k){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}g.strokeStyle='rgba(200,60,60,.3)';g.beginPath();g.moveTo(30*k,0);g.lineTo(30*k,h);g.stroke()}
  if(o.holes){g.fillStyle='rgba(35,28,20,.6)';[.3,.7].forEach(f=>{g.beginPath();g.arc(14*k,h*f,7*k,0,7);g.fill()})}
  /* tache de café */
  if(o.stain){const sx=w*(.62+Math.random()*.2),sy=h*(.55+Math.random()*.25),sr=62*k;g.strokeStyle='rgba(120,75,30,.28)';g.lineWidth=5*k;g.beginPath();g.arc(sx,sy,sr,.3,5.9);g.stroke();g.lineWidth=2*k;g.strokeStyle='rgba(120,75,30,.18)';g.beginPath();g.arc(sx+3*k,sy-2*k,sr-7*k,0,7);g.stroke();g.fillStyle='rgba(140,95,45,.06)';g.beginPath();g.arc(sx,sy,sr,0,7);g.fill()}
  /* en-tête : logo, administration, référence */
  let y=70;if(o.logo){g.save();g.translate(w-70*k,52*k);g.strokeStyle=ink;g.lineWidth=2.5*k;g.beginPath();g.arc(0,0,28*k,0,7);g.stroke();g.beginPath();g.arc(0,0,22*k,0,7);g.stroke();g.fillStyle=ink;g.font=`bold ${22*k}px Karla,sans-serif`;g.textAlign='center';g.fillText(o.logo,0,8*k);g.restore()}
  g.fillStyle=ink;if(o.head){g.font=`${Math.max(12,20*k)}px Karla,sans-serif`;g.fillText(o.head,40,44);y=96}
  g.font=`${o.ts||34}px "Special Elite",monospace`;g.fillText(title,40,y);g.fillRect(40,y+16,w-80,2);
  if(o.ref){g.font=`${Math.max(11,16*k)}px Karla,sans-serif`;g.globalAlpha=.75;g.fillText(o.ref,40,y+38*Math.max(.7,k));g.globalAlpha=1;y+=14}
  g.font=`${o.fs||24}px "${o.hand?'Caveat':'Special Elite'}",monospace`;y+=64;
  lines.forEach(l=>{if(l&&l[0]==='!'){g.fillStyle='#a3261c';l=l.slice(1)}else g.fillStyle=ink;let line='';l.split(' ').forEach(wd=>{if(g.measureText(line+wd).width>w-84){g.fillText(line,40,y);y+=(o.fs||24)*1.35;line=''}line+=wd+' '});g.fillText(line,40,y);y+=(o.fs||24)*1.75});
  /* petits caractères */
  if(o.small){const ss=Math.max(10,Math.round(17*k));g.font=`${ss}px "Special Elite",monospace`;g.fillStyle=ink;g.globalAlpha=.82;y=Math.max(y,y-ss*.4);o.small.forEach(l=>{let line='';l.split(' ').forEach(wd=>{if(g.measureText(line+wd).width>w-84){g.fillText(line,40,y);y+=ss*1.3;line=''}line+=wd+' '});g.fillText(line,40,y);y+=ss*1.55});g.globalAlpha=1}
  /* signature manuscrite */
  if(o.sig){const sy=h-(o.stamp?190:80)*Math.max(.6,k);g.strokeStyle='#1c2a5a';g.lineWidth=2.2*k;g.beginPath();g.moveTo(44*k,sy);for(let i=0;i<7;i++)g.bezierCurveTo(60*k+i*22*k,sy-28*k,70*k+i*22*k,sy+18*k,84*k+i*22*k,sy-4*k);g.stroke();g.fillStyle=ink;g.font=`${Math.max(10,16*k)}px Karla,sans-serif`;g.fillText(o.sig,44*k,sy+26*k)}
  if(o.foot){g.font=`${Math.max(9,14*k)}px Karla,sans-serif`;g.fillStyle=ink;g.globalAlpha=.6;g.textAlign='center';g.fillText(o.foot,w/2,h-16*Math.max(.7,k));g.textAlign='left';g.globalAlpha=1}
  if(o.stamp){g.save();g.translate(w-170*k,h-130*k);g.rotate(-.2);g.globalAlpha=.85;g.strokeStyle='#a3261c';g.lineWidth=4*k;g.strokeRect(-110*k,-34*k,220*k,68*k);g.fillStyle='#a3261c';g.font=`${34*k}px VT323,monospace`;g.textAlign='center';g.fillText(o.stamp,0,12*k);g.restore()}
  /* agrafe et plis */
  if(o.staple){g.strokeStyle='#9a9ea2';g.lineWidth=3*k;g.beginPath();g.moveTo(14*k,30*k);g.lineTo(38*k,14*k);g.stroke();g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.beginPath();g.moveTo(15*k,32*k);g.lineTo(39*k,16*k);g.stroke()}
  if(!o.nofold&&h>w*.9)[1/3,2/3].forEach(f=>{const fy=h*f;g.fillStyle='rgba(0,0,0,.07)';g.fillRect(0,fy,w,2);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,fy+2,w,2)})})}
/* L'envers d'un indice : une note manuscrite */
function backCanvas(txt,o={}){const W=600,H=Math.round(clamp(600*(o.ar||1.33),260,1100));return cnv(W,H,(g,w,h)=>{g.fillStyle=o.bg||'#e9e2cf';g.fillRect(0,0,w,h);speck(g,w,h,o.kraft?9000:2600,o.kraft?.16:.07,o.kraft?'#3a2a18':'#6b5a3a');
  const vg=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.hypot(w,h)*.55);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(90,60,20,.3)');g.fillStyle=vg;g.fillRect(0,0,w,h);
  if(o.kraft){g.fillStyle='rgba(40,28,16,.5)';[[30,30],[w-30,30],[30,h-30],[w-30,h-30]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,7,0,7);g.fill()})}
  const fs=Math.round(clamp(Math.sqrt(w*h/(txt.length+20))*.95,26,52));g.font=`${fs}px Caveat,"Special Elite",cursive`;g.fillStyle=o.ink||'#1f2c5c';g.save();g.translate(w/2,h/2);g.rotate(-.03);
  const ls=[];txt.split('|').forEach((par,pi)=>{if(pi)ls.push('');let line='';par.trim().split(' ').forEach(wd=>{if(g.measureText(line+wd).width>w-90){ls.push(line);line=''}line+=wd+' '});ls.push(line)});g.textAlign='center';const y0=-(ls.length-1)*fs*.6;ls.forEach((l,i)=>g.fillText(l.trim(),0,y0+i*fs*1.2));g.restore();
  /* empreinte de pouce */
  if(o.print){g.save();g.translate(w*.72,h*.7);g.rotate(.5);g.strokeStyle='rgba(120,20,16,.55)';g.lineWidth=2;for(let i=1;i<16;i++){g.beginPath();g.ellipse(0,0,i*3,i*4.2,0,.2+i*.05,Math.PI*2-.3);g.stroke()}g.restore()}})}
/* Visage stylisé pour les polaroïds */
function faceCanvas(name,o={}){return cnv(256,310,(g,w,h)=>{g.fillStyle='#ece6d6';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,230);gr.addColorStop(0,o.red?'#2a0a08':o.c||'#55524c');gr.addColorStop(1,o.red?'#100302':'#1c1b1a');g.fillStyle=gr;g.fillRect(14,14,w-28,222);
  const sk=o.red?'#3a0c0a':o.skin||'#0f0e0d';g.fillStyle=sk;g.beginPath();g.ellipse(w/2,112+(o.dy||0),40+(o.fw||0),50,0,0,7);g.fill();g.beginPath();g.ellipse(w/2,240,82,66,0,Math.PI,0);g.fill();
  if(o.hair){g.fillStyle=o.hair;g.beginPath();g.ellipse(w/2,86,46,30,0,Math.PI,0);g.fill()}if(o.glasses){g.strokeStyle='#888';g.lineWidth=3;g.strokeRect(w/2-34,104,28,18);g.strokeRect(w/2+6,104,28,18)}
  speck(g,w,236,700,.2,'#fff');g.fillStyle=o.red?'#a3261c':'#2b2218';g.font='30px "Caveat","Special Elite",cursive';g.textAlign='center';g.fillText(name,w/2,282)})}

/* ---------- Le tableau d'enquête, redessiné chaque jour ---------- */
let corkImg=null;
function boardDraw(c){const g=c.getContext('2d'),W=c.width,H=c.height,d=S.day;
  if(corkImg){for(let x=0;x<W;x+=1024)for(let y=0;y<H;y+=1024)g.drawImage(corkImg,x,y,1024,1024);}else PROC.cork(g,W,H);
  const pins=[];const pin=(x,y,col)=>{g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(x+4,y+5,11,0,7);g.fill();g.fillStyle=col;g.beginPath();g.arc(x,y,11,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(x-3,y-3,3,0,7);g.fill()};
  const pola=(x,y,name,o={},rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=14;g.shadowOffsetY=6;g.drawImage(faceCanvas(name,o),-96,-116,192,232);g.restore();pin(x,y-104,o.pin||'#d23a2a');return[x,y-104]};
  const note=(x,y,txt,col='#f3e27a',rot=0,w=250)=>{g.save();g.translate(x,y);g.rotate(rot);g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=10;g.fillStyle=col;g.fillRect(0,0,w,w*.8);g.shadowBlur=0;g.fillStyle='#2a2418';g.font='30px Caveat,cursive';let yy=40,line='';txt.split(' ').forEach(wd=>{if(g.measureText(line+wd).width>w-30){g.fillText(line,14,yy);yy+=32;line=''}line+=wd+' '});g.fillText(line,14,yy);g.restore();pin(x+w/2,y+8,'#2a6ad2')};
  const clip=(x,y,title,lines,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=12;g.drawImage(paperCanvas(title,lines,{w:600,h:700,ts:30,fs:22,bg:'#e9e3d3'}),0,0,300,350);g.restore();pin(x+150,y+10,'#e0c030')};
  /* carte de France stylisée */
  g.save();g.translate(1420,640);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=16;g.fillStyle='#e8e0c8';g.fillRect(0,0,520,560);g.shadowBlur=0;g.strokeStyle='#8a7a5a';g.lineWidth=3;
  g.beginPath();[[230,30],[330,60],[430,110],[460,200],[420,300],[440,380],[380,470],[300,520],[200,510],[120,470],[90,380],[40,300],[60,210],[30,140],[140,110],[180,60]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke();
  g.fillStyle='#2a2418';g.font='26px "Special Elite"';g.fillText('Les six villes',20,40);const city={Lille:[260,70],Strasbourg:[430,200],Lyon:[350,330],Marseille:[360,470],Nantes:[120,300],Rennes:[110,230]};
  Object.entries(city).forEach(([n,[x,y]])=>{g.fillStyle='#a3261c';g.beginPath();g.arc(x,y,9,0,7);g.fill();g.fillStyle='#2a2418';g.font='20px Karla';g.fillText(n,x+12,y+6)});
  if(d>=4){g.strokeStyle='rgba(163,38,28,.8)';g.setLineDash([8,6]);g.beginPath();Object.values(city).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.setLineDash([])}
  if(D.city&&d>=5){g.fillStyle='#000';g.beginPath();g.arc(260,250,12,0,7);g.fill();g.fillStyle='#a3261c';g.font='24px Caveat';g.fillText('toi ('+D.city+') ?',275,258)}g.restore();
  /* victimes */
  const V=[['Adrien',{hair:'#2a1d12'}],['Léa',{hair:'#6a3a1a',fw:-4}],['Samir',{skin:'#1a120c',glasses:1}],['Jo',{hair:'#111'}],[S.ev.clara?'Clara':'?',{c:'#333'}],['Inès',{hair:'#120a06',fw:-6}]];
  const vp=V.map(([n,o],i)=>pola(130+i*215,200+(i%2)*40,n,o,(i%3-1)*.05));
  g.fillStyle='#f4f0e6';g.fillRect(40,20,560,60);g.fillStyle='#a3261c';g.font='42px "Special Elite"';g.fillText('AFFAIRE NOCTIS · 6 DISPARUS',52,64);
  /* suspects connus */
  const SP={julien:[180,690,{hair:'#3a2a1a'}],theo:[420,720,{glasses:1,hair:'#5a4a30'}],delorme:[660,690,{hair:'#777',fw:6}],pons:[900,720,{hair:'#999',fw:8}],sacha:[1140,690,{hair:'#1a1a1a',fw:-5}],lenoir:[1240,1000,{c:'#1a1a1a',red:0,glasses:1}]};
  const sp={};Object.entries(SP).forEach(([k,[x,y,o]])=>{if(!S.known[k])return;sp[k]=pola(x,y,SUSPECTS[k].n.split(' ')[0],Object.assign({pin:'#2a6ad2'},o),(x%3-1)*.04);
    if(SUSPECTS[k].clear&&isCleared(k)){g.save();g.strokeStyle='rgba(30,30,30,.85)';g.lineWidth=10;g.beginPath();g.moveTo(x-90,y-100);g.lineTo(x+90,y+110);g.stroke();g.restore()}else{g.fillStyle='#a3261c';g.font='54px Caveat';g.fillText('?',x+70,y-70)}});
  /* fils rouges */
  const thread=(a,b,col='#b01818')=>{g.strokeStyle=col;g.lineWidth=4;g.beginPath();g.moveTo(...a);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+40,...b);g.stroke()};
  if(sp.julien)thread(vp[0],sp.julien);if(sp.theo)[0,2].forEach(i=>thread(vp[i],sp.theo));if(sp.delorme)thread(vp[1],sp.delorme);if(sp.sacha)thread(vp[5],sp.sacha);if(sp.lenoir)vp.forEach(v=>thread(v,sp.lenoir,'#e01010'));
  /* papiers et post-it selon les jours et les découvertes */
  if(S.ev.vl_pay)clip(40,930,'RELEVÉ · MOREL',['Cabinet V.L.','−45 € / mois'],-.05);
  if(S.ev.samir)clip(380,960,'NOTES DE SAMIR',['SUJET 3','VISITE : 4 nov.','SUJET 7 : en préparation'],.04);
  if(S.ev.plate)clip(720,950,'BERLINE',['EV-312-OS','Cabinet V.L. SARL'],-.03);
  note(1450,60,d<3?'Tous insomniaques ?':'Tous insomniaques. Tous seuls. Même médecin ?',undefined,.04);
  if(S.ev.tanneurs)note(1720,330,'OSSIAN. Rue des Tanneurs. Des lits ???','#f7b3c2',-.06);
  if(d>=3)note(1720,60,'3 h 12. Toujours 3 h 12.','#c7f0b0',.05,220);
  if(S.ev.car)note(1080,950,'Berline noire en bas. Depuis le jour 3.','#f3e27a',.03,230);
  if(d>=6){pola(1800,1060,N(),{red:1,pin:'#d23a2a'},.08);g.fillStyle='#a3261c';g.font='40px Caveat';g.fillText('7',1880,960)}
}
const CLEARED={julien:'julien_geo',theo:'theo_conf',delorme:'delorme_clear',pons:'pons_car',sacha:'sacha_pay'};
const isCleared=k=>!!S.ev[CLEARED[k]];

/* ---------- Objets du bureau : enquête et vie privée ---------- */
const WIN=['La rue est vide. La pluie tombe sur le lampadaire.','La rue est vide. Il pleut toujours. Le lampadaire grésille.','Une berline noire est garée sous le lampadaire. Moteur éteint. Personne ne descend.',
 ()=>!S.ch.plaque?'La rue est vide. Tout l\'immeuble est dans le noir, sauf le lampadaire d\'en face.':S.ch.plaque==='look'?'La berline est toujours là, plaque EV-312-OS. L\'homme au volant ne te quitte pas des yeux.':'Une berline noire, phares éteints. D\'ici, en restant caché, tu ne vois pas la plaque.','La berline n\'est plus là. À sa place, une Peugeot grise, plaque DK-551-PN. Un homme en sort et lève les yeux vers ta fenêtre. Ton voisin d\'en face.',()=>danger()>=2?'La berline est garée juste devant ta porte. La portière est ouverte. Il n\'y a personne au volant.':'La rue est vide. Il reste une place sèche sous le lampadaire, et des traces de pas qui vont jusqu\'à ton immeuble.'];
const VM={4:{k:'j4_repondeur',t:'Un message reçu à 3 h 12. Une respiration. Puis : « Tu dors ? »',ev:'voice'},5:{k:'j5_voisin',t:'Ton voisin d\'en face, Gérard Pons. Il voit ta lumière toute la nuit.',sus:'pons'},6:{k:'j6_repondeur',t:'« Il est trois heures douze. Laisse la porte ouverte cette nuit. »'}};
const ROOM=[
 {id:'board',from:1,t:'Tableau d\'enquête',txt:()=>S.day>=6?`Quelqu'un a punaisé une septième photo, en rouge. Toi, endormi·e, prise de nuit. Au dos : « ${N()} ».`:S.day===1?'Six visages, six villes. Au feutre : « Tous insomniaques ? » Tu l\'enrichiras au fil de l\'enquête.':'Le tableau grandit avec ce que tu trouves. Les suspects innocentés sont barrés.',ev:()=>S.day>=6?'seventh':null},
 {id:'rapport',from:1,t:'Rapport de la brigade',txt:()=>'Six disparitions en trois mois, aucun corps. Un seul point commun : NOCTIS. Au crayon, dans la marge : « Qui leur a conseillé ce logiciel ? »',ev:()=>'brief'},
 {id:'releve',from:2,t:'Relevé bancaire d\'Adrien',txt:()=>'Relevé d\'Adrien Morel. Chaque mois, 45 € prélevés par « Cabinet V.L. · médecine du sommeil ». Depuis septembre.',ev:()=>'vl_pay'},
 {id:'window',from:1,t:'Fenêtre',view:[[-3.2,1.66,.5],[-4.6,.95,.5]],txt:()=>{const w=WIN[S.day-1];return typeof w==='function'?w():w},ev:()=>S.day===3?'car':S.day===5?'pons_seen':null},
 {id:'fixe',from:1,t:'Téléphone fixe',p:()=>S.calls[S.day]?'Rappeler Morane':'Décrocher : Morane appelle',act:'fixe'},
 {id:'tel',from:2,t:'Téléphone sous scellé',p:()=>'Fouiller le téléphone de '+(S.day===5&&!S.tel.clara?'la victime 5':TEL[telToday()[0]].real||TEL[telToday()[0]].n),act:'tel'},
 {id:'tel2',from:3,when:()=>S.day===3||S.day===6&&S.ch.sacha==='report',t:'Second téléphone',p:()=>'Fouiller le téléphone de '+(S.day===3?'Samir':'Sacha'),act:'tel2'},
 {id:'enveloppe',from:4,when:()=>S.day===4&&S.ch.delorme==='share',t:'Enveloppe de Delorme',txt:()=>'« Comme promis. M.D. » Une photo prise devant chez Léa : une berline noire, plaque EV-312-OS. Morane peut chercher à qui elle est.',ev:()=>'photo_b'},
 {id:'repondeur',from:4,t:'Répondeur',p:()=>'Écouter le répondeur',txt:()=>VM[S.day]?VM[S.day].t:'Aucun nouveau message.',act:'voicemail'},
 {id:'scelles',from:4,t:'Carton de scellés',txt:()=>'Les affaires de Jo Marchand : une clé, un ticket de train et un petit miroir de poche. Sur le couvercle : « Je n\'écris plus à l\'endroit. »'},
 {id:'journal',from:3,t:'Le Courrier de l\'Est',txt:()=>'Article signé Marc Delorme : « NOCTIS, l\'appli qui veille sur vos nuits ». Publié le 25 octobre, après Léa. Son article sur Samir est daté du 10 novembre. Il arrive toujours après.',ev:()=>S.ev.delorme?'delorme_clear':null,sus:'delorme'},
 {id:'card',from:5,t:'Carte sous la porte',txt:()=>'Glissée sous la porte pendant la nuit : « Dr V. Lenoir · Médecine du sommeil · rue des Tanneurs ». Le carton est encore froid.',ev:()=>'card',sus:'lenoir'},
 {id:'clock',from:1,t:'Horloge',txt:()=>`Elle indique ${heure()}. L'heure exacte, chez toi. Pas celle de la nuit dans le jeu.`},
 {id:'door',from:4,when:()=>S.day!==5,t:'Porte',p:()=>S.day===4?S.bolt?'Retirer le verrou':'Pousser le verrou':O.doorAsk?'Ouvrir la porte':'Écouter à la porte',act:'door'},
 /* vie privée */
 {id:'photo',from:1,t:'Photo encadrée',txt:()=>S.day>=6?'Ce n\'est plus la même photo. C\'est toi, endormi·e dans ton lit, prise depuis l\'intérieur de ta chambre.':'Toi et ta sœur Camille, l\'été dernier, au bord d\'un lac. Tu souris. À l\'époque, tu dormais encore.'},
 {id:'carnet',from:1,t:'Ton carnet de sommeil',txt:()=>S.day>=3?'« Nuit 41 : 2 h de sommeil. Nuit 42 : réveil à 3 h 12. Nuit 43 : 3 h 12. » Plus bas, une écriture qui n\'est pas la tienne : « Nuit 44 : tu as bien dormi. »':'Ton écriture : « Nuit 38 : 2 h de sommeil. Nuit 41 : réveil à 3 h 12 sans raison. Le docteur dit d\'essayer une appli. »'},
 {id:'portable',from:1,t:'Ton téléphone',p:()=>'Regarder ton téléphone',act:'moi',txt:()=>''},
 {id:'factures',from:2,t:'Factures',txt:()=>S.day>=3?'Électricité : impayée. Et une facture NOCTIS Premium à ton nom : « offert par le Cabinet V.L. ». Elle date de septembre. Tu as créé ton compte il y a trois jours.':'Électricité, deuxième relance. Loyer. Une enveloppe NOCTIS que tu n\'as pas encore ouverte.',ev:()=>S.day>=3?'old_acc':null},
 {id:'pv',from:3,t:'PV de stationnement',txt:()=>`Un PV à ton nom : rue des Tanneurs, le 14 septembre, 18 h 40. Tu ne te souviens pas d'y être allé·e.`,ev:()=>'pv'},
 {id:'manteau',from:4,t:'Ton manteau',txt:()=>'Dans la poche, une ordonnance pliée en quatre. « Dr V. Lenoir, médecine du sommeil. Patient : '+N()+'. Zolpidem 10 mg. 12 septembre. » Et une carte de rendez-vous : « Prochain rendez-vous : jour 7, 3 h 12. »',ev:()=>'ordo',sus:'lenoir'},
 {id:'bouteilles',from:1,t:'Bouteilles',txt:()=>'Trois bouteilles vides. « Pour dormir », disais-tu. Ça n\'a jamais marché.'},
 {id:'lunettes',from:1,t:'Lunettes et cigarettes',txt:()=>'Tes lunettes de lecture, un paquet presque vide. Tu as arrêté de fumer en mars. Tu as recommencé en septembre.'},
 {id:'pc',from:1,t:'S\'asseoir à l\'ordinateur',sit:true,view:[[-1,1.18,-1.75],[-1,1.06,-2.6]]}
];
const BLOCK=[[3.45,4,-1.85,-.65],[1.35,2.25,2.3,3],[-2.05,.05,-3,-1.95],[2.55,3.85,-3,-2.2],[3.1,4,-.4,1.4],[2.25,3.35,1.8,3],[-3.8,-3,-3,-2.1],[1.25,1.95,-3,-2.35],[-2.05,-.55,2.35,3],[1.6,2.2,2.5,3]];

/* ---------- Construction de la scène ---------- */
/* téléphone : un seul petit fichier (modèles + textures), demandé dès l'écran titre */
let PK=null;const PKSIZE=2325156,PKP={v:0};
async function packLoad(){const r=await fetch('assets/mobile.json');if(!r.ok)throw new Error('pack '+r.status);let txt;
  if(r.body&&r.body.getReader){const rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;PKP.v=Math.min(1,n/PKSIZE)}txt=await new Blob(ch).text()}else txt=await r.text();
  const d=JSON.parse(txt),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  await Promise.all(Object.keys(d.tex).map(async k=>{const im=await createImageBitmap(new Blob([un(d.tex[k])],{type:'image/webp'}));d.tex[k]=cnv(im.width,im.height,g=>g.drawImage(im,0,0));im.close&&im.close()}));
  PKP.v=1;d.un=un;return d}
const PKLOAD=MOBILE?packLoad().catch(e=>{console.warn('pack',e);return null}):Promise.resolve(null);
/* géométrie compactée -> glTF standard en mémoire */
function packJson(m){const b=PK.un(m.b),TY={p:['VEC3',3],n:['VEC3',3],u:['VEC2',2],i:['SCALAR',1]},parts=[],views=[],acc=[];let off=0;
  m.a.forEach(a=>{const[type,c]=TY[a.k],len=a.n*c,src=a.k==='n'?new Int8Array(b.buffer,a.o,len):new Uint16Array(b.buffer,a.o,len);let out;
    if(a.k==='i')out=new Uint16Array(src);else{out=new Float32Array(len);for(let i=0;i<len;i++)out[i]=a.k==='n'?src[i]/127:a.lo[i%c]+src[i]/65535*a.s[i%c]}
    const A={bufferView:views.length,componentType:a.k==='i'?5123:5126,count:a.n,type};if(a.k==='p'){A.min=a.lo;A.max=a.lo.map((v,i)=>v+a.s[i])}acc.push(A);views.push({buffer:0,byteOffset:off,byteLength:out.byteLength});parts.push([off,out]);off+=(out.byteLength+3)&~3});
  const bin=new Uint8Array(off);parts.forEach(([o,x])=>bin.set(new Uint8Array(x.buffer),o));return[{...m.j,accessors:acc,bufferViews:views,buffers:[{byteLength:off}]},bin]}
const packTex=(T,k)=>{PK.tx=PK.tx||{};if(!PK.tx[k]){const t=PK.tx[k]=new T.CanvasTexture(PK.tex[k]);t.flipY=false;t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping}return PK.tx[k]};
function initOffice(onProgress){if(T3)return Promise.resolve(true);try{
  const T=THREE;if(T.ColorManagement)T.ColorManagement.legacyMode=false;/* couleurs sRGB -> linéaire */const r=new T.WebGLRenderer({canvas:$('oc'),antialias:true,powerPreference:'high-performance'});
  const PRMAX=Math.min(devicePixelRatio||1,MOBILE?1.1:1.25);let PR0=PRMAX;try{const q=+localStorage.getItem('s8pr');if(q>0)PR0=Math.min(PRMAX,q)}catch(e){}r.setPixelRatio(PR0);r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
  r.shadowMap.enabled=true;r.shadowMap.type=MOBILE?T.PCFShadowMap:T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;
  const sc=new T.Scene();sc.background=new T.Color(0x020305);sc.fog=new T.FogExp2(0x05070a,.03);
  const pm=new T.PMREMGenerator(r);if(T.RoomEnvironment)sc.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;
  const cam=new T.PerspectiveCamera(MOBILE?72:62,1,.02,80);cam.rotation.order='YXZ';
  const aniso=r.capabilities.getMaxAnisotropy(),aniso8=Math.min(8,aniso);const TL=new T.TextureLoader();const cache={};
  const mat=(role,o={})=>{const rep=o.rep||[1,1];const m=new T.MeshStandardMaterial({color:o.color||0xffffff,roughness:o.rough ?? .85,metalness:o.metal||0,envMapIntensity:o.env ?? .3});
    if(role){cache[role]=cache[role]||PK&&PK.tex[role+'_diff']||cnv(256,256,PROC[role]);const t=new T.CanvasTexture(cache[role]);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep);m.map=t;
      if(REAL){const ld=(k,f)=>{if(PK){const c=PK.tex[role+'_'+k];if(c&&k!=='diff'){const x=new T.CanvasTexture(c);x.wrapS=x.wrapT=T.RepeatWrapping;x.repeat.set(...rep);f(x)}return}TL.load(`assets/tex/${role}_${k}.jpg`,x=>{x.wrapS=x.wrapT=T.RepeatWrapping;x.repeat.set(...rep);x.anisotropy=aniso8;f(x);m.needsUpdate=true},undefined,()=>{})};
        ld('diff',x=>{x.encoding=T.sRGBEncoding;if(MOBILE)shrinkTex(x,role==='floor'?1024:512);m.map=x});if(!MOBILE||role==='floor')ld('nor',x=>{m.normalMap=x;m.normalScale.set(o.ns||1,o.ns||1);if(MOBILE)shrinkTex(x,512)});if(!MOBILE)ld('rough',x=>{m.roughnessMap=x;m.roughness=o.rough ?? 1})}}
    return m};
  const add=(geo,m,x,y,z,o={})=>{const me=new T.Mesh(geo,m);me.position.set(x,y,z);if(o.ry)me.rotation.y=o.ry;if(o.rx)me.rotation.x=o.rx;if(o.rz)me.rotation.z=o.rz;me.castShadow=o.cast!==false;me.receiveShadow=true;(o.p||sc).add(me);return me};
  const box=(w,h,d,m,x,y,z,o)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,o);
  /* UV à l'échelle du monde : la texture garde la même taille sur tous les murs */
  const wbox=(w,h,d,m,x,y,z,t,o)=>{const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv,F=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*F[f][0]/t,uv.getY(i)*F[f][1]/t)}return add(g,m,x,y,z,o)};
  const wplane=(w,h,m,x,y,z,t,o)=>{const g=new T.PlaneGeometry(w,h),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/t,uv.getY(i)*h/t);return add(g,m,x,y,z,o)};
  const reg=(id,...ms)=>ms.forEach(m=>{m.traverse(c=>{if(c.isMesh){c.userData.item=id;O.hit.push(c)}})});
  const ctex=c=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=aniso8;return t};
  const paper=(title,lines,x,y,z,o={})=>{const m=add(new T.PlaneGeometry(o.w||.21,o.h||.28),new T.MeshStandardMaterial({color:o.dim??0xe6e1d6,map:ctex(paperCanvas(title,lines,{...o,w:Math.round((o.w||.21)*2860),h:Math.round((o.h||.28)*2860)})),roughness:.9,side:T.DoubleSide}),x,y,z,{rx:o.rx??-Math.PI/2,rz:o.rz||0,ry:o.ry||0,cast:false,p:o.p});return m};
  /* pièce */
  wplane(8,6,mat('floor',{color:0xe2d8cc,rough:.62,env:.2,ns:1.2}),0,0,0,1.6,{rx:-Math.PI/2,cast:false});
  const wallM=mat('wall',{color:0xbccbb2,ns:1}),WT=2.2;
  wbox(8,2.8,.1,wallM,0,1.4,-3.05,WT,{cast:false});wbox(8,2.8,.1,wallM,0,1.4,3.05,WT,{cast:false});wbox(.1,2.8,6,wallM,4.05,1.4,0,WT,{cast:false});
  wbox(.1,1,6,wallM,-4.05,.5,0,WT);wbox(.1,.7,6,wallM,-4.05,2.45,0,WT);wbox(.1,1.1,2.6,wallM,-4.05,1.55,-1.7,WT);wbox(.1,1.1,1.6,wallM,-4.05,1.55,2.2,WT);
  /* soubassement en bois, cimaise, plinthes et corniche */
  const wain=mat('desk',{color:0xeadccd,rough:.5,env:.35,ns:.6}),trim=new T.MeshStandardMaterial({color:0x3a2a1e,roughness:.45,envMapIntensity:.4}),crown=new T.MeshStandardMaterial({color:0x9c9580,roughness:.7});
  const WH=.92;wbox(8,WH,.025,wain,0,WH/2,-2.99,1.2,{cast:false});wbox(8,WH,.025,wain,0,WH/2,2.99,1.2,{cast:false});
  wbox(.025,WH,3.95,wain,3.99,WH/2,-1.025,1.2,{cast:false});wbox(.025,WH,.95,wain,3.99,WH/2,2.52,1.2,{cast:false});wbox(.025,WH,6,wain,-3.99,WH/2,0,1.2,{cast:false});
  for(let i=0;i<13;i++){const x=-3.7+i*.62;box(.012,WH-.12,.01,trim,x,WH/2,-2.975,{cast:false});box(.012,WH-.12,.01,trim,x,WH/2,2.975,{cast:false})}
  box(8,.045,.05,trim,0,WH,-2.97);box(8,.045,.05,trim,0,WH,2.97);box(.05,.045,3.95,trim,3.97,WH,-1.025);box(.05,.045,.95,trim,3.97,WH,2.52);box(.05,.045,6,trim,-3.97,WH,0);
  const sk=trim;box(8,.12,.035,sk,0,.06,-2.965);box(8,.12,.035,sk,0,.06,2.965);box(.035,.12,3.95,sk,3.965,.06,-1.025);box(.035,.12,.95,sk,3.965,.06,2.52);box(.035,.12,6,sk,-3.965,.06,0);
  box(8,.09,.09,crown,0,2.755,-2.955,{cast:false});box(8,.09,.09,crown,0,2.755,2.955,{cast:false});box(.09,.09,6,crown,3.955,2.755,0,{cast:false});box(.09,.09,6,crown,-3.955,2.755,0,{cast:false});
  /* tapis */
  add(new T.PlaneGeometry(2.4,1.6),new T.MeshStandardMaterial({map:ctex(rugCanvas()),color:0xd2c4bc,roughness:1}),.6,.004,.4,{rx:-Math.PI/2,cast:false});
  {const fr=ctex(cnv(32,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#d6c9ad';g.lineWidth=1.6;for(let y=2;y<h;y+=4){g.beginPath();g.moveTo(0,y);g.lineTo(w*(.7+Math.random()*.3),y+(Math.random()-.5)*2);g.stroke()}}));
   [[1.85,0],[-.65,Math.PI]].forEach(([x,rz])=>add(new T.PlaneGeometry(.1,1.56),new T.MeshStandardMaterial({map:fr,transparent:true,alphaTest:.3,roughness:1}),x,.005,.4,{rx:-Math.PI/2,rz,cast:false}))}
  /* fenêtre, stores, radiateur */
  const fm=new T.MeshStandardMaterial({color:0x9a917d,roughness:.5});
  box(.16,.08,1.96,fm,-4,.98,.5);box(.16,.08,1.96,fm,-4,2.12,.5);box(.16,1.2,.08,fm,-4,1.55,-.46);box(.16,1.2,.08,fm,-4,1.55,1.46);box(.12,1.1,.05,fm,-4,1.55,.5);
  const drops=add(new T.PlaneGeometry(1.8,1.1),new T.MeshStandardMaterial({map:ctex(dropsCanvas()),transparent:true,roughness:.1,envMapIntensity:.6,depthWrite:false}),-3.98,1.55,.5,{ry:Math.PI/2,cast:false});
  const dm=new T.Object3D();const SLN=19,sl=new T.InstancedMesh(new T.BoxGeometry(.035,.003,1.84),new T.MeshStandardMaterial({color:0x8f897c,roughness:.6,side:T.DoubleSide}),SLN);
  for(let i=0;i<SLN;i++){dm.position.set(-3.9,2.05-i*.04,.5);dm.rotation.z=-.3;dm.updateMatrix();sl.setMatrixAt(i,dm.matrix)}sl.castShadow=true;sc.add(sl);box(.03,.02,1.86,new T.MeshStandardMaterial({color:0x7a7468,roughness:.5,metalness:.3}),-3.9,2.08,.5,{cast:false});box(.03,.012,1.86,new T.MeshStandardMaterial({color:0x7a7468,roughness:.5,metalness:.3}),-3.9,2.05-SLN*.04,.5);add(new T.CylinderGeometry(.003,.003,.7,4),new T.MeshStandardMaterial({color:0xd8d2c4}),-3.86,1.62,1.3,{cast:false});
  /* radiateur : voir decor.js */
  /* dehors */
  const ST=buildStreet(T,sc,add,box,wplane,mat,ctex),ponsWin=ST.ponsWin,lampL=ST.lampL;
  const rainG=new T.BufferGeometry(),RN=MOBILE?200:500,rp=new Float32Array(RN*6);for(let i=0;i<RN;i++){const x=-4.4-Math.random()*10,y=-3+Math.random()*8,z=-5+Math.random()*12;rp.set([x,y,z,x,y-.25,z],i*6)}rainG.setAttribute('position',new T.BufferAttribute(rp,3));
  const rain=new T.LineSegments(rainG,new T.LineBasicMaterial({color:0x9fb2c8,transparent:true,opacity:.35}));sc.add(rain);
  const mkCar=(col,plate,beamOn=true)=>{const car=new T.Group();const ext=(pts,depth,m,o={})=>{const sh=new T.Shape();pts.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));const g=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelSize:o.b??.07,bevelThickness:o.b??.07,bevelSegments:4,curveSegments:8});g.translate(0,0,-depth/2);return add(g,m,0,0,0,{p:car,cast:o.cast!==false})};
    const paint=new T.MeshPhysicalMaterial({color:col,roughness:.32,metalness:.55,clearcoat:.7,clearcoatRoughness:.15,envMapIntensity:.45}),glass=new T.MeshPhysicalMaterial({color:0x07090c,roughness:.06,metalness:.3,envMapIntensity:.9}),chrome=new T.MeshStandardMaterial({color:0xb8bcc0,roughness:.18,metalness:1,envMapIntensity:1});
    ext([[-2.18,.32],[2.16,.32],[2.26,.46],[2.24,.64],[1.35,.76],[-1.85,.82],[-2.22,.76],[-2.27,.5]],1.58,paint);
    ext([[1.28,.74],[.72,1.1],[-.92,1.13],[-1.78,.82]],1.42,glass,{b:.04});
    ext([[.74,1.08],[.62,1.16],[-.86,1.17],[-.98,1.1]],1.5,paint,{b:.05});
    [.05,-.95].forEach(x=>box(.08,.34,1.52,paint,x-(x<0?.0:.0),.96,0,{p:car,rz:x<0?-.45:0}));
    box(4.36,.03,1.76,chrome,0,.62,0,{p:car,cast:false});box(.06,.14,1.6,chrome,2.3,.4,0,{p:car,cast:false});box(.06,.12,1.6,chrome,-2.32,.4,0,{p:car,cast:false});
    const wh=new T.CylinderGeometry(.33,.33,.22,22),tyre=new T.MeshStandardMaterial({color:0x0b0b0b,roughness:.85}),hub=new T.CylinderGeometry(.17,.17,.235,16);
    [[-1.35,.8],[1.35,.8],[-1.35,-.8],[1.35,-.8]].forEach(([x,z])=>{add(wh,tyre,x,.33,z,{p:car,rx:Math.PI/2});add(hub,chrome,x,.33,z,{p:car,rx:Math.PI/2,cast:false});add(new T.CylinderGeometry(.42,.42,.06,20,1,true,0,Math.PI),tyre,x,.36,z+(z>0?.02:-.02),{p:car,rx:Math.PI/2,cast:false})});
    [-.62,.62].forEach(z=>box(.04,.05,.12,paint,.66,.98,z*1.32,{p:car}));
    const wm2=new T.MeshStandardMaterial({color:0x050505,roughness:.9});const drv=new T.Group();add(new T.SphereGeometry(.14,12,10),wm2,-.25,1.0,.35,{p:drv});box(.42,.32,.3,wm2,-.25,.75,.35,{p:drv});car.add(drv);
    const hlm=new T.MeshStandardMaterial({color:0x9a9a92,emissive:0x000000,roughness:.1,metalness:.5});[-.55,.55].forEach(z=>add(new T.CircleGeometry(.11,20),hlm,2.275,.55,z,{p:car,ry:Math.PI/2,cast:false}));
    [-.6,.6].forEach(z=>box(.02,.09,.32,new T.MeshStandardMaterial({color:0x3a0505,emissive:0x660000,emissiveIntensity:.6}),-2.3,.62,z,{p:car,cast:false}));
    const pl=cnv(256,64,(g,w,h)=>{g.fillStyle='#f4f4f0';g.fillRect(0,0,w,h);g.fillStyle='#1a3aa0';g.fillRect(0,0,26,h);g.fillRect(w-26,0,26,h);g.fillStyle='#111';g.font='bold 40px Karla,sans-serif';g.textAlign='center';g.fillText(plate,w/2,47)});
    add(new T.PlaneGeometry(.52,.12),new T.MeshBasicMaterial({map:ctex(pl)}),-2.36,.45,0,{p:car,ry:-Math.PI/2,cast:false});add(new T.PlaneGeometry(.52,.12),new T.MeshBasicMaterial({map:ctex(pl)}),2.34,.42,0,{p:car,ry:Math.PI/2,cast:false});
    let beam=null;if(beamOn){beam=new T.SpotLight(0xfff0d0,0,22,.45,.6,1.2);beam.position.set(2.3,.6,0);beam.target.position.set(9,0,0);car.add(beam);car.add(beam.target)}
    car.rotation.y=-Math.PI/2;sc.add(car);return{car,drv,hlm,beam}};
  const C1=mkCar(0x0e1116,'EV-312-OS');C1.car.position.set(-10.6,-3,1.3);
  const C2=mkCar(0x5a5e62,'DK-551-PN');C2.car.position.set(-10.6,-3,1.6);
  [[0xb9b8b0,'GH-208-LT',-10.6,-14,-Math.PI/2],[0x5a1a1c,'BC-640-MN',-15.25,12.5,Math.PI/2]].forEach(([c,p,x,z,ry])=>{const k=mkCar(c,p,false);k.drv.visible=false;k.car.position.set(x,-3,z);k.car.rotation.y=ry});
  /* poussière en suspension */
  const DN=MOBILE?60:160,dpos=new Float32Array(DN*3);for(let i=0;i<DN;i++)dpos.set([-3.6+Math.random()*3.4,.3+Math.random()*2.2,-2.6+Math.random()*4],i*3);
  const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(dpos.slice(),3));
  const dust=new T.Points(dg,new T.PointsMaterial({size:.011,map:ctex(cnv(32,32,(g,w,h)=>{const r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,240,220,1)');r.addColorStop(1,'rgba(255,240,220,0)');g.fillStyle=r;g.fillRect(0,0,w,h)})),color:0xffe2c0,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending}));
  dust.userData.b=dpos;sc.add(dust);
  /* moniteur CRT (ordinateur de l'enquête) sur le bureau métallique */
  const DY=.79,plast=new T.MeshStandardMaterial({color:0xb4ab94,roughness:.6,envMapIntensity:.3});
  const bez=new T.Shape();{const w=.27,h=.23,rr=.04;bez.moveTo(-w+rr,-h);bez.lineTo(w-rr,-h);bez.quadraticCurveTo(w,-h,w,-h+rr);bez.lineTo(w,h-rr);bez.quadraticCurveTo(w,h,w-rr,h);bez.lineTo(-w+rr,h);bez.quadraticCurveTo(-w,h,-w,h-rr);bez.lineTo(-w,-h+rr);bez.quadraticCurveTo(-w,-h,-w+rr,-h)}
  const bzm=add(new T.ExtrudeGeometry(bez,{depth:.08,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:3}),plast,-1,DY+.29,-2.62);
  const back=add(new T.CylinderGeometry(.17,.25,.36,4,1),plast,-1,DY+.29,-2.76);back.scale.set(1,.8,1);back.rotation.set(Math.PI/2,Math.PI/4,0);box(.3,.06,.28,plast,-1,DY+.03,-2.76);
  const cv=document.createElement('canvas');cv.width=512;cv.height=384;const tex=ctex(cv);
  const scr=add(new T.PlaneGeometry(.44,.33),new T.MeshBasicMaterial({map:tex,toneMapped:false}),-1,DY+.29,-2.522,{cast:false});
  const crtL=new T.PointLight(0x7fc4ff,.35,2.6,2);crtL.position.set(-1,DY+.3,-2.3);sc.add(crtL);reg('pc',bzm,scr,back);
  const kbM=new T.MeshStandardMaterial({color:0x9a917a,roughness:.65,envMapIntensity:.3});box(.47,.026,.165,kbM,-1,DY+.013,-2.36);box(.47,.012,.03,kbM,-1,DY+.03,-2.43);const keys=new T.InstancedMesh(new T.BoxGeometry(.023,.013,.023),new T.MeshStandardMaterial({color:0xa39a83,roughness:.75,envMapIntensity:.3}),60);box(.15,.013,.023,new T.MeshStandardMaterial({color:0xa39a83,roughness:.75}),-1,DY+.033,-2.3);
  for(let i=0;i<60;i++){dm.position.set(-1.203+(i%15)*.029,DY+.033,-2.415+Math.floor(i/15)*.029);dm.rotation.set(0,0,0);dm.updateMatrix();keys.setMatrixAt(i,dm.matrix)}keys.castShadow=true;sc.add(keys);
  add(new T.SphereGeometry(.03,12,8),plast,-.62,DY+.01,-2.36).scale.set(1,.5,1.5);
  /* téléphone fixe + répondeur */
  const phone=new T.Group();const pk=new T.MeshStandardMaterial({color:0x151617,roughness:.35,envMapIntensity:.6});box(.2,.07,.16,pk,0,.035,0,{p:phone});add(new T.CapsuleGeometry?new T.CapsuleGeometry(.025,.17,4,8):new T.CylinderGeometry(.025,.025,.2,8),pk,0,.095,0,{p:phone,rz:Math.PI/2});
  const led=add(new T.SphereGeometry(.008,8,6),new T.MeshBasicMaterial({color:0xff2020}),.07,.072,.065,{p:phone,cast:false});phone.position.set(-.45,DY,-2.66);sc.add(phone);reg('fixe',phone);
  /* papiers sur le bureau */
  reg('rapport',paper('RAPPORT · BRIGADE NUMÉRIQUE',['Objet : disparitions inexpliquées','Six disparitions, six villes.','Aucun corps retrouvé.','Point commun : NOCTIS.','!Qui leur a conseillé ce logiciel ?'],-1.82,DY+.002,-2.2,{rz:.08,stamp:'CONFIDENTIEL',head:'DIRECTION RÉGIONALE · POLICE JUDICIAIRE',ref:'Réf. BN-2025-1187 · transmis le 02/12',logo:'BN',small:['Lille, Lyon, Nantes, Marseille, Strasbourg, Rennes.','Victimes de 24 à 41 ans, vivant seules, insomniaques.','Aucune effraction : portes retrouvées déverrouillées.','Pièces jointes : 6 fiches, 6 relevés NOCTIS.'],sig:'Cdt A. Ferrer',staple:true,stain:true}));
  const fact=new T.Group();sc.add(fact);[[0,0,.1],[.03,.01,-.2]].forEach(([dx,dz,rz],i)=>paper(i?'EDF · 2e RELANCE':'NOCTIS PREMIUM',i?['Montant dû : 214,60 €','Échéance dépassée']:['Abonnement : 0,00 €','Offert par : Cabinet V.L.','Depuis le : 12/09'],dx,.002+i*.001,dz,{rz,p:fact,w:.19,h:.25,bg:i?'#f1eee6':'#e7ecf4',...(i?{head:'EDF · Service clients particuliers',ref:'Réf. client 6 0412 887 553',small:['Consommation : 1 284 kWh (relevé estimé)','Sans paiement sous 8 jours, votre puissance pourra être réduite.'],stamp:'RELANCE',foot:'edf.fr · 09 69 32 15 15'}:{head:'NOCTIS SAS · veille sur vos nuits',ref:'Facture n° NX-0912-7731',logo:'☾',small:['Formule Premium : suivi du sommeil 24 h/24.','Partage des données avec votre médecin : ACTIVÉ.','Prochain prélèvement : aucun.'],foot:'Retournez la page pour les conditions.'})}));fact.position.set(-.42,DY,-2.14);reg('factures',fact);
  const pv=paper('AVIS DE CONTRAVENTION',['Lieu : rue des Tanneurs','Date : 14/09, 18 h 40','Stationnement gênant · 35 €'],-.14,DY+.002,-2.18,{w:.12,h:.17,rz:-.25,bg:'#f6f0c8',ts:30,fs:26,head:'RÉPUBLIQUE FRANÇAISE',ref:'N° 2025-0914-00731',small:['Véhicule : voir au verso.','Agent verbalisateur n° 4471.'],foot:'ANTAI · à régler sous 45 jours',nofold:true});reg('pv',pv);
  /* portable perso */
  const mob=new T.Group();box(.075,.012,.15,new T.MeshStandardMaterial({color:0x111111,roughness:.3,metalness:.4}),0,.006,0,{p:mob});const mobS=add(new T.PlaneGeometry(.065,.135),new T.MeshBasicMaterial({color:0x0a0a0a}),0,.0125,0,{rx:-Math.PI/2,cast:false,p:mob});mob.position.set(-1.55,DY,-2.48);mob.rotation.y=.4;sc.add(mob);reg('portable',mob);
  /* téléphones des disparus, sous scellé transparent */
  const bagM=new T.MeshStandardMaterial({color:0xdfe8ea,transparent:true,opacity:.28,roughness:.12,envMapIntensity:1.2,depthWrite:false}),tagM=new T.MeshStandardMaterial({map:ctex(cnv(256,64,(g,w,h)=>{g.fillStyle='#c3291e';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='700 36px "Stardos Stencil",Impact,sans-serif';g.textAlign='center';g.fillText('SCELLÉ',w/2,46)})),roughness:.6});
  const mkTel=(id,x,z,ry)=>{const g=new T.Group();box(.08,.012,.16,new T.MeshStandardMaterial({color:0x101114,roughness:.25,metalness:.4}),0,.008,.008,{p:g});const s=add(new T.PlaneGeometry(.07,.145),new T.MeshBasicMaterial({color:0x7f9ccc}),0,.0148,.008,{rx:-Math.PI/2,cast:false,p:g});
    box(.125,.003,.23,bagM,0,.0175,-.005,{p:g,cast:false});add(new T.PlaneGeometry(.125,.03),tagM,0,.0195,-.105,{rx:-Math.PI/2,cast:false,p:g});g.position.set(x,DY,z);g.rotation.y=ry;sc.add(g);reg(id,g);return{g,s}};
  const telA=mkTel('tel',-1.44,-2.15,.08),telB=mkTel('tel2',-1.27,-2.13,-.1);
  /* porte, carte, poubelle, tableau, horloge */
  const door=mat('desk',{rep:[1,2],color:0xe6d2be});reg('door',box(.06,2.1,1.0,door,3.98,1.05,1.5));box(.08,2.18,.06,fm,3.98,1.09,.97);box(.08,2.18,.06,fm,3.98,1.09,2.03);box(.08,.06,1.1,fm,3.98,2.17,1.5);
  const hm=new T.MeshStandardMaterial({color:0x9a8a6a,roughness:.3,metalness:.9});
  const card=paper('Dr V. LENOIR',['Médecine du sommeil','rue des Tanneurs'],3.62,.003,1.5,{w:.13,h:.08,rz:.4,bg:'#f2efe6',ts:40,fs:28,logo:'VL',small:['Consultations de nuit, sur rendez-vous.']});reg('card',card);
  add(new T.CylinderGeometry(.14,.12,.32,20,1,true),new T.MeshStandardMaterial({color:0x2a2d30,roughness:.5,metalness:.6,side:T.DoubleSide}),.25,.16,-2.7);
  const bcv=document.createElement('canvas');bcv.width=2048;bcv.height=1280;const btex=ctex(bcv);corkImg=corkCanvas();
  const board=add(new T.PlaneGeometry(2.1,1.31),new T.MeshStandardMaterial({map:btex,roughness:.85}),1.65,1.62,-2.985,{cast:false});
  const fr=new T.MeshStandardMaterial({color:0x2b1d12,roughness:.5});box(2.18,.04,.05,fr,1.65,2.29,-2.98);box(2.18,.04,.05,fr,1.65,.95,-2.98);box(.04,1.38,.05,fr,.58,1.62,-2.98);box(.04,1.38,.05,fr,2.72,1.62,-2.98);reg('board',board);
  const ccv=document.createElement('canvas');ccv.width=ccv.height=256;const cltex=ctex(ccv);
  const clk=add(new T.CylinderGeometry(.16,.16,.04,32),new T.MeshStandardMaterial({color:0x222222,roughness:.4,metalness:.4}),-.4,2.2,-2.98,{rx:Math.PI/2});const cf=add(new T.CircleGeometry(.145,48),new T.MeshStandardMaterial({map:cltex,color:0xc9c2ae,roughness:.3}),-.4,2.2,-2.955,{cast:false});reg('clock',clk,cf);
  /* manteau : construit dans decor.js, sur le portemanteau */
  const coat=new T.Group();sc.add(coat);
  const envl=paper('M. DELORME',['À remettre en main propre','!Urgent'],3.5,.004,1.62,{w:.2,h:.13,rz:.3,bg:'#d9c08a',ts:40,fs:28,nofold:true});reg('enveloppe',envl);
  const newsp=paper('LE COURRIER DE L\'EST',['NOCTIS, l\'appli qui veille sur vos nuits','par Marc Delorme · 25 octobre','Lille : Léa Fontaine, 27 ans, introuvable depuis le 19 octobre…'],1.68,.562,2.5,{w:.3,h:.4,rz:1.2+Math.PI,bg:'#e9e5da',ts:58,fs:40,head:'Quotidien régional · 1,40 € · n° 24 512',small:['« Je dors enfin », témoigne une utilisatrice lyonnaise. L\'application, recommandée par plusieurs médecins du sommeil, compte 80 000 abonnés.','Les familles des disparus, elles, ne dorment plus. Suite page 4.'],nofold:true});reg('journal',newsp);
  /* guéridon à côté du fauteuil */
  const gt=mat('desk',{color:0xc8ac94,rough:.5,env:.4});box(.8,.035,.5,gt,1.8,.54,2.6);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(.035,.52,.035,gt,1.8+a*.36,.26,2.6+b*.21));box(.74,.02,.44,gt,1.8,.14,2.6);
  const relP=paper('RELEVÉ DE COMPTE · A. MOREL',['12/09  CABINET V.L.  -45,00','15/09  MONOPRIX     -32,18','12/10  CABINET V.L.  -45,00','12/11  CABINET V.L.  -45,00'],3.45,1.93,-2.62,{w:.19,h:.25,rz:-.05,bg:'#eef0ea',ts:40,fs:30,head:'BANQUE DU NORD-EST',ref:'Compte n° 0001 2245 8890 · A. MOREL',small:['Solde au 30/11 : 412,07 €','Libellé complet : CABINET V.L. MÉDECINE DU SOMMEIL, prélèvement SEPA.'],holes:true});reg('releve',relP);
  /* affichages muraux */
  paper('DÉCEMBRE',['L  M  M  J  V  S  D','1  2  3  4  5  6  7','8  9 10 11 12 13 14','15 16 17 18 19 20 21','22 23 24 25 26 27 28'],-3.35,1.6,-2.97,{rx:0,w:.34,h:.46,bg:'#f3efe4',ts:80,fs:52});
  paper('CONSIGNES',['Scellés : registre obligatoire','Ne rien sortir du bureau','Clés à l\'accueil'],3.97,1.5,.45,{rx:0,ry:-Math.PI/2,w:.26,h:.34,bg:'#efe9d2',ts:56,fs:40});
  paper('ARCHIVES 2019-2025',['Affaires classées','Rayonnage B'],-1.3,2.25,2.97,{rx:0,ry:Math.PI,w:.36,h:.12,bg:'#e9e2cc',ts:70,fs:44});
  /* plafonnier */
  const RD=buildRoomDetails(T,sc,add,box,wplane,ctex),tube=RD.tube;const CL=buildClutter(T,sc,add,box,ctex,paper,DY);
  const cl=new T.PointLight(0xcfe6d6,LK.tube,10,1.6);cl.position.set(0,2.5,0);cl.castShadow=!MOBILE;cl.shadow.mapSize.set(1024,1024);cl.shadow.bias=-.002;cl.shadow.normalBias=.03;cl.shadow.radius=4;sc.add(cl);
  sc.add(new T.HemisphereLight(0x6f86a0,0x2a1c10,.07));
  const winL=new T.SpotLight(0xff9f52,LK.win,13,.5,.35,1.1);winL.position.set(-7.4,3.4,1.9);winL.target.position.set(-1.4,0,.1);winL.castShadow=!MOBILE;winL.shadow.mapSize.set(1024,1024);winL.shadow.bias=-.0008;winL.shadow.normalBias=.015;winL.shadow.camera.near=1;winL.shadow.camera.far=14;sc.add(winL);sc.add(winL.target);
  const moon=new T.DirectionalLight(0x6f86b0,.03);moon.position.set(-9,4,1);sc.add(moon);
  const lampHead=[-1.76,1.47,-2.76],dl=new T.SpotLight(0xffb066,LK.desk,4.5,.86,.7,1.4);dl.position.set(...lampHead);dl.target.position.set(-1.25,DY,-2.3);dl.castShadow=true;dl.shadow.mapSize.set(MOBILE?1024:2048,MOBILE?1024:2048);dl.shadow.camera.near=.06;dl.shadow.bias=-.0006;dl.shadow.normalBias=.01;dl.shadow.radius=3;sc.add(dl);sc.add(dl.target);
  reg('window',add(new T.PlaneGeometry(1.8,1.1),new T.MeshBasicMaterial({visible:false}),-3.95,1.55,.5,{ry:Math.PI/2,cast:false}),sl);
  /* lampe du téléphone (nuit de la panne) : toujours dans la scène, éteinte le reste du temps */
  const torch=new T.SpotLight(0xfff3dc,0,9,.42,.55,1.2);sc.add(torch);sc.add(torch.target);
  /* post-traitement */
  let comp=null;
  if(MOBILE)T3fin=cssFin();else if(T.EffectComposer&&T.RenderPass&&T.ShaderPass){comp=new T.EffectComposer(r,new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:0}));T3scene=makeScenePass(T,sc,cam);comp.addPass(T3scene);try{if(localStorage.getItem('s7ao')==='0')T3scene.ao=false}catch(e){}
    if(!MOBILE&&T.UnrealBloomPass){const bp=new T.UnrealBloomPass(new T.Vector2(256,256),.32,.55,.92);comp.addPass(bp);T3bloom=bp;try{if(localStorage.getItem('s7bloom')==='0')bp.enabled=false}catch(e){}}
    const fin=new T.ShaderPass({uniforms:{tDiffuse:{value:null},t:{value:0},v:{value:1.05},ex:{value:1.4},fear:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:FINAL_FS});
    comp.addPass(fin);T3fin=fin}
  T3={torch,envl,telA,telB,moon,add,box,mat,reg,paper,scr,lampHead,glass:[drops.material],relP,T,r,sc,cam,tex,cv,C1,C2,dust,winL,cl,tube,lampL,phone,led,card,ccv,cltex,rain,rp,RN,comp,crtL,bcv,btex,mob,mobS,fact,pv,coat,newsp,ponsWin,dl,ctex,faceCanvas,ST,RD,CL,models:{}};
  const rs=()=>{const w=innerWidth,h=innerHeight;r.setSize(w,h,false);if(comp){comp.setPixelRatio&&comp.setPixelRatio(r.getPixelRatio());comp.setSize(w,h)}cam.aspect=w/h;cam.updateProjectionMatrix()};rs();T3.rs=rs;addEventListener('resize',rs);
  if(MOBILE)$('office').classList.add('touch');
  return loadModels(onProgress).then(()=>{try{upgradeOffice()}catch(e){console.warn('décor',e)}if(MOBILE)try{optimizeMobile()}catch(e){console.warn('mobile',e)}shUp();return true})}catch(e){console.warn(e);T3=null;return Promise.resolve(false)}}

/* ---------- Décor : rue haussmannienne et détails du bureau ---------- */
const RNG=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const glowCanvas=()=>cnv(128,128,(g,w,h)=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.18,'rgba(255,255,255,.55)');gr.addColorStop(.5,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
/* façade d'en face : 36 m × 15 m, du trottoir (y=-3) au faîte ; renvoie la couleur et les fenêtres allumées */
function facadeCanvases(FW,FH,Y0,ponsZ,ponsY){const CW=2560,CH=1080,PX=CW/FW,PY=CH/FH,r=RNG(7);
  const u=z=>(FW/2-z)*PX,v=y=>(Y0+FH-y)*PY;const col=document.createElement('canvas'),emi=document.createElement('canvas');col.width=emi.width=CW;col.height=emi.height=CH;
  const g=col.getContext('2d'),e=emi.getContext('2d');e.fillStyle='#000';e.fillRect(0,0,CW,CH);
  const rect=(c,z0,z1,y0,y1)=>c.fillRect(u(z1),v(y1),(z1-z0)*PX,(y1-y0)*PY);
  /* pierre de taille, plus sombre et mouillée en bas */
  g.fillStyle='#6a6256';g.fillRect(0,0,CW,CH);speck(g,CW,CH,60000,.16,'#2c2822');speck(g,CW,CH,20000,.1,'#a59c8c');
  g.strokeStyle='rgba(30,26,22,.22)';g.lineWidth=1.5;for(let y=Y0;y<Y0+12;y+=.42){g.beginPath();g.moveTo(0,v(y));g.lineTo(CW,v(y));g.stroke()}
  /* rez-de-chaussée à refends */
  g.strokeStyle='rgba(20,18,15,.55)';g.lineWidth=4;for(let y=Y0+.5;y<.4;y+=.5){g.beginPath();g.moveTo(0,v(y));g.lineTo(CW,v(y));g.stroke()}
  const wet=g.createLinearGradient(0,v(Y0+4),0,v(Y0));wet.addColorStop(0,'rgba(0,0,0,0)');wet.addColorStop(1,'rgba(8,8,10,.55)');g.fillStyle=wet;g.fillRect(0,v(Y0+4),CW,v(Y0)-v(Y0+4));
  /* coulures sous les appuis */
  /* boutiques */
  const shop=(z0,z1,kind,label)=>{g.fillStyle='#17191b';rect(g,z0,z1,Y0,-.2);
    if(kind==='shutter'){g.fillStyle='#4a4d50';rect(g,z0+.1,z1-.1,Y0,-.35);g.fillStyle='rgba(0,0,0,.35)';for(let y=Y0;y<-.35;y+=.09)rect(g,z0+.1,z1-.1,y,y+.025);
      g.lineWidth=7;g.lineCap='round';['#b8463a','#e0d8c8','#3a6ab0'].forEach((c,i)=>{g.strokeStyle=c;g.beginPath();let z=z0+.5+i*.7,y=-2.1+r()*.6;g.moveTo(u(z),v(y));for(let k=0;k<6;k++){z+=.25+r()*.2;y+=(r()-.5)*.5;g.lineTo(u(z),v(y))}g.stroke()})}
    else if(kind==='cafe'){const za=z0+.12,zb=z1-.12,X0=u(zb),cw=(zb-za)*PX,ct=v(-.4),ch=v(Y0+.35)-ct;
      [[g,false],[e,true]].forEach(([c,em])=>{const dk=em?'rgba(0,0,0,.92)':'#170b05';
        const cg=c.createLinearGradient(0,ct,0,ct+ch);cg.addColorStop(0,em?'#a86a34':'#e9b77a');cg.addColorStop(.55,em?'#6a3412':'#b8763a');cg.addColorStop(1,em?'#220e04':'#5a3014');c.fillStyle=cg;c.fillRect(X0,ct,cw,ch);
        for(let s=0;s<3;s++){const sy=ct+ch*(.2+s*.15);c.fillStyle=dk;c.fillRect(X0+cw*.08,sy,cw*.5,3);for(let b=0;b<18;b++){const bh=8+((b*7+s*3)%5)*3;c.fillStyle=em?`rgba(${110+b%3*40},${60+b%4*20},20,.85)`:['#3a5a2a','#6a2a1a','#8a6a2a','#2a3a4a'][(b+s)%4];c.fillRect(X0+cw*.08+b*cw*.5/18+2,sy-bh,4,bh)}}
        for(let k=0;k<4;k++){const px=X0+cw*(.15+k*.23);c.fillStyle=dk;c.fillRect(px-1,ct,2,ch*.12);c.fillStyle=em?'#ffe6b0':'#ffd890';c.beginPath();c.ellipse(px,ct+ch*.14,11,7,0,Math.PI,0);c.fill()}
        c.fillStyle=em?'rgba(0,0,0,.9)':'#3a1c0c';c.fillRect(X0+cw*.04,ct+ch*.62,cw*.56,ch*.38);c.fillStyle=em?'rgba(160,90,40,.6)':'#8a5a2a';c.fillRect(X0+cw*.04,ct+ch*.62,cw*.56,3);
        const sil=(x,y,k)=>{c.fillStyle=dk;c.beginPath();c.ellipse(x,y,9*k,11*k,0,0,7);c.fill();c.beginPath();c.moveTo(x-18*k,y+60*k);c.quadraticCurveTo(x-20*k,y+14*k,x,y+13*k);c.quadraticCurveTo(x+20*k,y+14*k,x+18*k,y+60*k);c.fill()};
        sil(X0+cw*.3,ct+ch*.38,1.05);sil(X0+cw*.8,ct+ch*.48,.9);c.fillStyle=dk;c.fillRect(X0+cw*.7,ct+ch*.74,cw*.18,4);c.fillRect(X0+cw*.785,ct+ch*.74,4,ch*.26);
        c.fillStyle=em?'#000':'#2a0e0e';for(let k=0;k<=3;k++)c.fillRect(X0+k*cw/3-3,ct,6,ch)});
      g.fillStyle='rgba(255,255,255,.07)';g.beginPath();g.moveTo(X0+cw*.12,ct);g.lineTo(X0+cw*.24,ct);g.lineTo(X0+cw*.07,ct+ch);g.lineTo(X0-cw*.05,ct+ch);g.fill()}
    else{const gr=g.createLinearGradient(0,v(-.4),0,v(Y0));gr.addColorStop(0,kind==='pharma'?'#1b3a33':'#3a2414');gr.addColorStop(1,'#08090a');g.fillStyle=gr;rect(g,z0+.12,z1-.12,Y0+.35,-.4);
      g.fillStyle='#22201d';for(let z=z0+.12;z<z1;z+=(z1-z0-.24)/3)rect(g,z-.03,z+.03,Y0+.35,-.4);
      e.fillStyle=kind==='pharma'?'rgba(40,120,90,.35)':'rgba(150,80,30,.35)';rect(e,z0+.12,z1-.12,Y0+.35,-.4)}
    if(label){g.fillStyle='#101112';rect(g,z0,z1,-.2,.28);g.font=`bold ${Math.round(.34*PY)}px Karla,sans-serif`;g.textAlign='center';g.textBaseline='middle';
      g.fillStyle=kind==='pharma'?'#53d39a':'#d8c9a6';g.fillText(label,u((z0+z1)/2),v(.04));e.font=g.font;e.textAlign='center';e.textBaseline='middle';e.fillStyle=kind==='pharma'?'#3fc48a':'#6a5a3a';e.fillText(label,u((z0+z1)/2),v(.04))}};
  shop(-16,-11.4,'shutter');shop(-7.2,-2.6,'pharma','PHARMACIE');shop(3.4,8.2,'cafe','BAR TABAC · LE CENTRAL');shop(10.8,15.5,'shutter');
  /* porte cochère sous la fenêtre de Pons */
  g.fillStyle='#16201b';g.beginPath();g.moveTo(u(-.6),v(Y0));g.lineTo(u(-.6),v(-1.1));g.arc(u(.8),v(-1.1),1.4*PX,Math.PI,0);g.lineTo(u(2.2),v(Y0));g.fill();
  g.strokeStyle='#0b0f0d';g.lineWidth=5;g.beginPath();g.moveTo(u(.8),v(Y0));g.lineTo(u(.8),v(.3));g.stroke();for(let y=Y0+.4;y<-1;y+=.55){g.strokeRect(u(-.4),v(y+.45),1*PX,.4*PY);g.strokeRect(u(1),v(y+.45),1*PX,.4*PY)}
  /* bandeau et corniche du premier étage */
  g.fillStyle='#857c6d';rect(g,-FW/2,FW/2,.28,.6);g.fillStyle='rgba(0,0,0,.45)';rect(g,-FW/2,FW/2,.22,.3);
  /* étages : trois rangs de fenêtres, une colonne tous les 2,2 m alignée sur la fenêtre de Pons */
  const rows=[[ponsY-.6,ponsY+.6],[3.55,5.05],[6.6,7.85]],cols=[];for(let z=ponsZ-2.2*8;z<FW/2;z+=2.2)if(z>-FW/2+.6)cols.push(z);
  rows.forEach(([y0,y1],ri)=>cols.forEach(z=>{const z0=z-.45,z1=z+.45,isPons=ri===0&&Math.abs(z-ponsZ)<.01;
    g.fillStyle='#8f8676';rect(g,z0-.12,z1+.12,y0-.12,y1+.1);g.fillStyle='#9d9483';rect(g,z0-.2,z1+.2,y0-.2,y0-.08);
    g.fillStyle='#8a8172';g.beginPath();g.moveTo(u(z-.1),v(y1+.1));g.lineTo(u(z+.1),v(y1+.1));g.lineTo(u(z+.14),v(y1+.34));g.lineTo(u(z-.14),v(y1+.34));g.fill();
    const on=!isPons&&r()<.3,tv=on&&r()<.15;
    if(on){const gr=g.createLinearGradient(0,v(y1),0,v(y0));gr.addColorStop(0,tv?'#9ab8ff':'#ffd79a');gr.addColorStop(1,tv?'#4a64a8':'#b8783e');g.fillStyle=gr;rect(g,z0,z1,y0,y1);e.fillStyle=gr;rect(e,z0,z1,y0,y1);
      g.fillStyle='rgba(60,30,15,.55)';e.fillStyle='rgba(0,0,0,.6)';const cw=.12+r()*.18;[[z0,z0+cw],[z1-cw,z1]].forEach(([a,b])=>{rect(g,a,b,y0,y1);rect(e,a,b,y0,y1)});
      if(r()<.4){g.fillStyle='rgba(20,10,5,.7)';e.fillStyle='rgba(0,0,0,.75)';const sz=z0+.25+r()*.3;rect(g,sz,sz+.16,y0,y0+.35+r()*.35);rect(e,sz,sz+.16,y0,y0+.35+r()*.35)}}
    else{const gr=g.createLinearGradient(u(z1),v(y1),u(z0),v(y0));gr.addColorStop(0,'#0b0e13');gr.addColorStop(.55,'#1a212a');gr.addColorStop(1,'#07090c');g.fillStyle=gr;rect(g,z0,z1,y0,y1);
      if(r()<.5){g.fillStyle='rgba(150,150,140,.18)';rect(g,z0,z0+.2,y0,y1);rect(g,z1-.2,z1,y0,y1)}}
    g.fillStyle='#d8d2c4';rect(g,z-.025,z+.025,y0,y1);rect(g,z0,z1,y0+(y1-y0)*.62,y0+(y1-y0)*.62+.04);
    if(ri!==1){g.fillStyle='#141517';rect(g,z0,z1,y0+.33,y0+.36);for(let k=z0+.04;k<z1;k+=.09)rect(g,k,k+.015,y0,y0+.35)}}));
  /* coulures sous les appuis */
  g.globalAlpha=.25;for(let i=0;i<120;i++){const z=-FW/2+r()*FW,y=1+r()*7;const gr=g.createLinearGradient(0,v(y),0,v(y-1-r()*1.5));gr.addColorStop(0,'#2a241c');gr.addColorStop(1,'rgba(42,36,28,0)');g.fillStyle=gr;rect(g,z,z+.04+r()*.06,y-2.5,y)}g.globalAlpha=1;
  /* toit mansardé en ardoise avec lucarnes */
  g.fillStyle='#24272d';rect(g,-FW/2,FW/2,9.1,Y0+FH);g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=2;for(let z=-FW/2;z<FW/2;z+=.3){g.beginPath();g.moveTo(u(z),v(9.1));g.lineTo(u(z),v(Y0+FH));g.stroke()}
  speck(g,CW,v(9.1),9000,.12,'#5a6070');
  cols.forEach((z,i)=>{if(i%2)return;g.fillStyle='#7a7264';rect(g,z-.5,z+.5,9.6,11.3);g.beginPath();g.moveTo(u(z-.62),v(11.3));g.lineTo(u(z),v(11.9));g.lineTo(u(z+.62),v(11.3));g.fill();
    const on=r()<.25;g.fillStyle=on?'#e8b878':'#0d1015';rect(g,z-.3,z+.3,9.75,11);if(on){e.fillStyle='#c89458';rect(e,z-.3,z+.3,9.75,11)}g.fillStyle='#cfc8b8';rect(g,z-.02,z+.02,9.75,11)});
  return{col,emi}}
/* ciel : lueur orangée de la ville au-dessus des toits, silhouettes lointaines */
function skyCanvas(){return cnv(1024,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#030407');gr.addColorStop(.55,'#0d0f15');gr.addColorStop(.82,'#2b2019');gr.addColorStop(1,'#3a2a1c');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const r=RNG(5);g.fillStyle='rgba(120,110,100,.06)';for(let i=0;i<14;i++){g.beginPath();g.ellipse(r()*w,h*.25+r()*h*.4,80+r()*160,14+r()*20,0,0,7);g.fill()}
  g.fillStyle='#07080b';let x=0;while(x<w){const bw=40+r()*110,bh=h*(.06+r()*.14);g.fillRect(x,h-bh,bw,bh);if(r()<.6){g.fillRect(x+bw*.2,h-bh-14-r()*12,8,30)}
    for(let k=0;k<3;k++)if(r()<.3){g.fillStyle='#b98a52';g.fillRect(x+r()*(bw-8),h-bh+6+r()*(bh-14),5,7);g.fillStyle='#07080b'}x+=bw}})}
/* gouttes et coulures sur la vitre */
function dropsCanvas(){return cnv(640,400,(g,w,h)=>{g.fillStyle='rgba(150,170,190,.08)';g.fillRect(0,0,w,h);const r=RNG(3);
  for(let i=0;i<420;i++){const x=r()*w,y=r()*h,d=.5+r()*r()*2.6;g.fillStyle='rgba(190,205,222,.26)';g.beginPath();g.ellipse(x,y,d*.8,d,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.arc(x-d*.3,y-d*.35,d*.32,0,7);g.fill()}
  g.lineCap='round';for(let i=0;i<14;i++){let x=r()*w,y=r()*h*.6;g.strokeStyle='rgba(200,214,230,.14)';g.lineWidth=1+r()*1.2;g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){x+=(r()-.5)*5;y+=8+r()*16;g.lineTo(x,y)}g.stroke()}})}
/* tapis persan usé */
function rugCanvas(){return cnv(1024,680,(g,w,h)=>{const r=RNG(9);g.fillStyle='#4e1714';g.fillRect(0,0,w,h);
  const dia=(x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s*.8,y);g.lineTo(x,y+s);g.lineTo(x-s*.8,y);g.fill()};
  g.fillStyle='#1d2235';g.fillRect(24,24,w-48,h-48);g.fillStyle='#6a1c17';g.fillRect(78,78,w-156,h-156);
  g.strokeStyle='#c39a55';g.lineWidth=4;g.strokeRect(24,24,w-48,h-48);g.strokeRect(78,78,w-156,h-156);g.lineWidth=2;g.strokeRect(36,36,w-72,h-72);g.strokeRect(66,66,w-132,h-132);
  for(let x=60;x<w-40;x+=28){dia(x,51,9,'#b98a46');dia(x,h-51,9,'#b98a46');dia(x,51,4,'#6a1c17');dia(x,h-51,4,'#6a1c17')}
  for(let y=80;y<h-60;y+=28){dia(51,y,9,'#b98a46');dia(w-51,y,9,'#b98a46');dia(51,y,4,'#6a1c17');dia(w-51,y,4,'#6a1c17')}
  g.save();g.beginPath();g.rect(80,80,w-160,h-160);g.clip();for(let y=104;y<h-90;y+=34)for(let x=104+((y/34|0)%2)*20;x<w-90;x+=40){dia(x,y,7,'rgba(29,34,53,.55)');dia(x,y,3,'rgba(195,154,85,.55)')}
  const cx=w/2,cy=h/2;g.fillStyle='#1d2235';g.beginPath();g.ellipse(cx,cy,210,140,0,0,7);g.fill();g.strokeStyle='#c39a55';g.lineWidth=5;g.stroke();
  g.fillStyle='#8a2a1f';g.beginPath();g.ellipse(cx,cy,150,96,0,0,7);g.fill();for(let k=0;k<8;k++){const a=k/8*Math.PI*2;dia(cx+Math.cos(a)*100,cy+Math.sin(a)*64,16,'#c39a55')}dia(cx,cy,44,'#c39a55');dia(cx,cy,26,'#1d2235');
  [[120,120],[w-120,120],[120,h-120],[w-120,h-120]].forEach(([x,y])=>{dia(x,y,30,'#1d2235');dia(x,y,16,'#c39a55')});g.restore();
  const wr=g.createRadialGradient(cx+60,cy+20,20,cx+60,cy+20,300);wr.addColorStop(0,'rgba(210,180,150,.22)');wr.addColorStop(1,'rgba(210,180,150,0)');g.fillStyle=wr;g.fillRect(0,0,w,h);
  speck(g,w,h,40000,.14,'#000');speck(g,w,h,9000,.08,'#e0c8a8')})}
/* plafond à dalles 60 × 60, quelques traces d'eau */
function ceilingCanvas(){return cnv(1024,1024,(g,w,h)=>{const r=RNG(11),n=8,c=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=206+Math.floor(r()*16);g.fillStyle=`rgb(${k},${k-4},${k-12})`;g.fillRect(i*c,j*c,c,c)}
  speck(g,w,h,40000,.12,'#6b6455');for(let k=0;k<6;k++){const x=r()*w,y=r()*h,R=30+r()*80,gr=g.createRadialGradient(x,y,R*.1,x,y,R);gr.addColorStop(0,'rgba(140,100,45,.32)');gr.addColorStop(.75,'rgba(130,92,40,.2)');gr.addColorStop(.85,'rgba(110,75,30,.28)');gr.addColorStop(1,'rgba(110,75,30,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,R,0,7);g.fill()}
  g.fillStyle='#9a968c';for(let i=0;i<=n;i++){g.fillRect(i*c-4,0,8,h);g.fillRect(0,i*c-4,w,8)}g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<=n;i++){g.fillRect(i*c+4,0,2,h);g.fillRect(0,i*c+4,w,2)}})}
function louvreCanvas(on){return cnv(256,128,(g,w,h)=>{g.fillStyle=on?'#ffffff':'#6d6c68';g.fillRect(0,0,w,h);g.fillStyle=on?'#b9c4bf':'#3c3c3a';for(let i=0;i<=8;i++)g.fillRect(i*w/8-2,0,4,h);for(let j=0;j<=4;j++)g.fillRect(0,j*h/4-2,w,4)})}
function exitCanvas(){return cnv(256,96,(g,w,h)=>{g.fillStyle='#0f9a52';g.fillRect(0,0,w,h);g.fillStyle='#f4fff6';g.fillRect(150,14,64,68);g.fillStyle='#0f9a52';g.fillRect(160,22,44,60);
  g.fillStyle='#f4fff6';g.beginPath();g.arc(118,24,8,0,7);g.fill();g.lineWidth=9;g.lineCap='round';g.strokeStyle='#f4fff6';g.beginPath();g.moveTo(112,36);g.lineTo(100,60);g.lineTo(116,74);g.moveTo(100,60);g.lineTo(84,78);g.moveTo(110,42);g.lineTo(130,52);g.moveTo(108,40);g.lineTo(90,46);g.stroke();
  g.beginPath();g.moveTo(24,48);g.lineTo(64,48);g.moveTo(48,32);g.lineTo(66,48);g.lineTo(48,64);g.stroke()})}

/* construit la rue ; renvoie ce que la boucle anime */
function buildStreet(T,sc,add,box,wplane,mat,ctex){const SL=-3,CURB=-9.4,FAR=-16.4,FX=-18.86,LEN=44,aniso=8;
  const tex=c=>{const t=ctex(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t};
  /* chaussée, trottoirs pavés, bordures de granit */
  add(new T.PlaneGeometry(CURB-FAR,LEN),mat('asphalt',{rep:[2,12],rough:.22,metal:.25,env:.9,color:0xa4a4a4}),(CURB+FAR)/2,SL,0,{rx:-Math.PI/2,cast:false});
  const pav=tex(cnv(512,512,(g,w,h)=>{g.fillStyle='#46474a';g.fillRect(0,0,w,h);speck(g,w,h,14000,.2,'#000');speck(g,w,h,5000,.12,'#9a9a9a');g.strokeStyle='rgba(12,12,13,.9)';g.lineWidth=4;
    for(let j=0;j<4;j++){g.beginPath();g.moveTo(0,j*128);g.lineTo(w,j*128);g.stroke();for(let i=0;i<=2;i++){const x=i*256+(j%2)*128;g.beginPath();g.moveTo(x,j*128);g.lineTo(x,j*128+128);g.stroke()}}}));
  const pavM=new T.MeshStandardMaterial({map:pav,roughness:.35,metalness:.15,envMapIntensity:.8});
  wplane(-4.1-CURB,LEN,pavM,(CURB-4.1)/2,SL+.15,0,1.6,{rx:-Math.PI/2,cast:false});wplane(FAR-FX,LEN,pavM,(FAR+FX)/2,SL+.15,0,1.6,{rx:-Math.PI/2,cast:false});
  const gran=new T.MeshStandardMaterial({color:0x8a8884,roughness:.5,envMapIntensity:.6});box(.22,.17,LEN,gran,CURB-.11,SL+.07,0,{cast:false});box(.22,.17,LEN,gran,FAR+.11,SL+.07,0,{cast:false});
  /* marquage : ligne médiane et passage piéton */
  const paint=new T.MeshStandardMaterial({color:0xb9b5a8,roughness:.45,envMapIntensity:.6});
  for(let z=-LEN/2+2;z<LEN/2;z+=5)add(new T.PlaneGeometry(.12,2.6),paint,(CURB+FAR)/2,SL+.006,z,{rx:-Math.PI/2,cast:false});
  for(let x=CURB-.6;x>FAR+.4;x-=1)add(new T.PlaneGeometry(.5,3),paint,x,SL+.006,-8,{rx:-Math.PI/2,cast:false});
  /* flaques qui renvoient la lumière */
  const pud=new T.MeshStandardMaterial({color:0x2a2d33,roughness:.05,metalness:.6,envMapIntensity:.5,transparent:true,opacity:.55,depthWrite:false});
  [[-9.9,3.6,1.6,.7],[-12.4,-2.5,1.1,.5],[-15.6,5,1.4,.6],[-10.2,-6.4,.9,.45],[-13.6,8.5,1.8,.8]].forEach(([x,z,a,b])=>{const m=add(new T.CircleGeometry(1,28),pud,x,SL+.004,z,{rx:-Math.PI/2,cast:false});m.scale.set(b,a,1)});
  /* immeuble d'en face : façade peinte + reliefs (corniche, balcon filant, bandeau de toit) */
  const fc=facadeCanvases(36,15,SL,.8,1.2),fmap=ctex(fc.col),femi=ctex(fc.emi);fmap.anisotropy=femi.anisotropy=aniso;
  add(new T.PlaneGeometry(36,15),new T.MeshStandardMaterial({map:fmap,emissiveMap:femi,emissive:0xffffff,emissiveIntensity:1,roughness:.85,envMapIntensity:.3}),FX,SL+7.5,0,{ry:Math.PI/2,cast:false});
  const stone=new T.MeshStandardMaterial({color:0x7a7264,roughness:.8,envMapIntensity:.3}),iron=new T.MeshStandardMaterial({color:0x121316,roughness:.4,metalness:.7,envMapIntensity:.7});
  box(.32,.16,36,stone,FX+.16,.52,0,{cast:false});box(.5,.14,36,stone,FX+.25,3.42,0,{cast:false});box(.45,.22,36,stone,FX+.22,9.05,0,{cast:false});
  box(.03,.04,36,iron,FX+.47,4.28,0,{cast:false});box(.03,.03,36,iron,FX+.47,3.56,0,{cast:false});
  const bars=new T.InstancedMesh(new T.BoxGeometry(.015,.72,.015),iron,300),dm=new T.Object3D();for(let i=0;i<300;i++){dm.position.set(FX+.47,3.92,-18+i*.12);dm.updateMatrix();bars.setMatrixAt(i,dm.matrix)}sc.add(bars);
  add(new T.CylinderGeometry(.05,.05,12,8),iron,FX+.08,SL+6,-9.3,{cast:false});add(new T.CylinderGeometry(.05,.05,12,8),iron,FX+.08,SL+6,12.9,{cast:false});
  [[-12,1],[-3,.7],[6,1.2],[14,.8]].forEach(([z,s])=>{box(.7,1.3*s,1.1,new T.MeshStandardMaterial({color:0x5a4a3c,roughness:.9}),FX-.6,12.6,z,{cast:false});add(new T.CylinderGeometry(.08,.1,.35,8),new T.MeshStandardMaterial({color:0x7a4a32,roughness:.8}),FX-.45,12.6+.65*s+.17,z+.25,{cast:false})});
  const ponsWin=add(new T.PlaneGeometry(.9,1.2),new T.MeshBasicMaterial({color:0x1a1a1a}),FX+.03,1.2,.8,{ry:Math.PI/2,cast:false});
  /* ciel */
  const sky=add(new T.PlaneGeometry(90,40),new T.MeshBasicMaterial({map:ctex(skyCanvas()),fog:false,depthWrite:false}),-30,14,0,{ry:Math.PI/2,cast:false});sky.renderOrder=-1;
  /* enseignes : croix de pharmacie et carotte de tabac */
  const glow=ctex(glowCanvas());const halo=(c,s,x,y,z,o)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:glow,color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending}));sp.scale.set(s,s,1);sp.position.set(x,y,z);sc.add(sp);return sp};
  const crossC=cnv(128,128,(g,w,h)=>{g.fillStyle='#04140c';g.fillRect(0,0,w,h);g.fillStyle='#3cff9a';g.fillRect(44,10,40,108);g.fillRect(10,44,108,40);g.fillStyle='#c8ffe2';g.fillRect(56,22,16,84);g.fillRect(22,56,84,16)});
  const cross=add(new T.BoxGeometry(.06,.62,.62),new T.MeshBasicMaterial({map:ctex(crossC),toneMapped:false}),FX+.55,.95,-4.9,{cast:false});box(.5,.04,.04,iron,FX+.25,.95,-4.9,{cast:false});
  const crossH=halo(0x30ff90,1.9,FX+.6,.95,-4.9,.45);
  const carrot=new T.Group();const cm=new T.MeshBasicMaterial({color:0xd0281c,toneMapped:false});[1,-1].forEach(s=>{const c=add(new T.ConeGeometry(.16,.34,4),cm,0,s*.17,0,{p:carrot,cast:false});if(s<0)c.rotation.x=Math.PI});carrot.scale.set(1,1,.45);carrot.position.set(FX+.6,1.05,5.8);sc.add(carrot);box(.55,.03,.03,iron,FX+.28,1.3,5.8,{cast:false});halo(0xff3020,1.4,FX+.65,1.05,5.8,.35);
  /* arbres nus sur le trottoir d'en face */
  const treeTex=ctex(cnv(512,768,(g,w,h)=>{const r=RNG(13);g.strokeStyle='#0b0b0c';g.lineCap='round';const br=(x,y,a,l,t)=>{if(t<1.2||l<8)return;const x2=x+Math.cos(a)*l,y2=y-Math.sin(a)*l;g.lineWidth=t;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();
      br(x2,y2,a+.25+r()*.35,l*(.68+r()*.15),t*.68);br(x2,y2,a-.25-r()*.35,l*(.68+r()*.15),t*.68);if(r()<.4)br(x2,y2,a+(r()-.5)*.3,l*.6,t*.6)};br(w/2,h,Math.PI/2,230,22)}));
  const treeM=new T.MeshStandardMaterial({map:treeTex,alphaTest:.4,side:T.DoubleSide,roughness:1});
  [[-9.6,1],[10.6,.95],[-17,1.05]].forEach(([z,s])=>{const t=add(new T.PlaneGeometry(5*s,7.5*s),treeM,-17.3,SL+3.75*s,z,{ry:Math.PI/2+.25,cast:false});const t2=t.clone();t2.rotation.y+=1.3;sc.add(t2)});
  /* réverbères : un éclairé (lumière réelle), deux plus loin (halos seuls) */
  const post=(x,z,dir,main)=>{const g=new T.Group();g.position.set(x,SL,z);sc.add(g);
    add(new T.CylinderGeometry(.15,.2,.55,12),iron,0,.27,0,{p:g});add(new T.CylinderGeometry(.045,.075,4,12),iron,0,2.4,0,{p:g});
    add(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(0,4.3,0),new T.Vector3(0,4.85,0),new T.Vector3(dir*.85,4.68,0)),16,.028,8),iron,0,0,0,{p:g});
    add(new T.ConeGeometry(.24,.24,6,1,true),iron,dir*.85,4.55,0,{p:g});add(new T.CylinderGeometry(.11,.07,.2,6),new T.MeshBasicMaterial({color:0xffcf90,toneMapped:false}),dir*.85,4.36,0,{p:g,cast:false});
    const h=halo(0xffa850,main?2.6:2,x+dir*.85,SL+4.36,z,main?.5:.35);
    const cone=add(new T.ConeGeometry(1.8,4.3,28,1,true),new T.MeshBasicMaterial({color:0xffb070,transparent:true,opacity:main?.045:.03,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}),dir*.85,2.2,0,{p:g,cast:false});
    return{h,cone}};
  const L1=post(-9.05,2.6,-1,true);post(-9.05,-11.5,-1);post(-16.75,9.5,1);
  const lampL=new T.PointLight(0xffa850,3,8.4,1.1);lampL.position.set(-12.4,1.25,2.6);sc.add(lampL);
  return{ponsWin,lampL,lampH:L1.h,lampC:L1.cone,cross,crossH}}

/* petits détails du bureau : dalles, luminaires, sortie de secours, prises, tuyau, extincteur */
function buildRoomDetails(T,sc,add,box,wplane,ctex){
  const ct=ctex(ceilingCanvas());ct.wrapS=ct.wrapT=T.RepeatWrapping;wplane(8,6,new T.MeshStandardMaterial({map:ct,color:0xc4cfd2,roughness:.95,envMapIntensity:.2}),0,2.8,0,4.8,{rx:Math.PI/2,cast:false});
  const fx=new T.MeshStandardMaterial({color:0xcfcbc2,roughness:.5,metalness:.3});
  const fixture=(x,on)=>{box(1.24,.03,.64,fx,x,2.787,0,{cast:false});const lm=ctex(louvreCanvas(on));
    return add(new T.PlaneGeometry(1.14,.54),new T.MeshStandardMaterial({color:on?0xffffff:0x8a8986,map:lm,emissive:on?0xe6f6ec:0,emissiveMap:on?lm:null,emissiveIntensity:1.2,roughness:.6}),x,2.768,0,{rx:Math.PI/2,cast:false})};
  const tube=fixture(0,true),tube2=fixture(2.3,true);fixture(-2.3,false);
  const cl2=new T.PointLight(0xcfe6d6,.14,7,1.8);cl2.position.set(2.3,2.5,0);sc.add(cl2);
  const plastic=new T.MeshStandardMaterial({color:0xe9e5da,roughness:.5});
  /* bloc de sortie au-dessus de la porte */
  box(.06,.15,.38,plastic,4.0,2.42,1.5,{cast:false});add(new T.PlaneGeometry(.34,.12),new T.MeshBasicMaterial({map:ctex(exitCanvas()),toneMapped:false}),3.968,2.42,1.5,{ry:-Math.PI/2,cast:false});
  /* interrupteur, prises */
  box(.015,.1,.07,plastic,3.99,1.1,.84,{cast:false});box(.01,.04,.025,new T.MeshStandardMaterial({color:0xd8d3c6,roughness:.4}),3.98,1.1,.84,{cast:false});
  box(.07,.07,.012,plastic,-.3,.3,-2.968,{cast:false});box(.07,.07,.012,plastic,2.2,.3,2.968,{cast:false});box(.012,.07,.07,plastic,-3.968,.3,-1.6,{cast:false});
  /* détecteur de fumée, grille de ventilation */
  add(new T.CylinderGeometry(.06,.065,.035,20),plastic,1.2,2.78,1.4,{cast:false});
  box(.4,.2,.012,new T.MeshStandardMaterial({color:0xbab4a6,roughness:.5,metalness:.4}),-2.6,2.5,2.985,{cast:false});
  /* colonne de chauffage dans l'angle */
  const pipe=new T.MeshStandardMaterial({color:0xcfc9bb,roughness:.4,metalness:.35});add(new T.CylinderGeometry(.03,.03,2.8,10),pipe,-3.9,1.4,-2.88);[.5,1.6,2.5].forEach(y=>box(.08,.03,.08,pipe,-3.92,y,-2.9,{cast:false}));
  /* extincteur près de la porte */
  const ext=new T.Group();add(new T.CylinderGeometry(.075,.075,.46,18),new T.MeshStandardMaterial({color:0xa8140e,roughness:.35,metalness:.2,envMapIntensity:.8}),0,.23,0,{p:ext});add(new T.CylinderGeometry(.03,.05,.08,12),iron2(T),0,.5,0,{p:ext});box(.14,.02,.02,iron2(T),.04,.54,0,{p:ext});
  ext.position.set(3.88,.62,2.75);sc.add(ext);box(.02,.12,.1,iron2(T),3.985,1.0,2.75,{cast:false});
  return{tube,tube2,cl2}}
const iron2=T=>iron2.m=iron2.m||new T.MeshStandardMaterial({color:0x1b1c1f,roughness:.4,metalness:.7});

/* ---------- Désordre qui s'accumule, poste de travail, salissures ---------- */
function buildClutter(T,sc,add,box,ctex,paper,DY){const R=RNG(73121),days=[];const at=(o,d)=>{days.push([o,d]);return o};
  const basic=(map,op)=>new T.MeshBasicMaterial({map,transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  /* ombres de contact sous les meubles */
  const soft=ctex(cnv(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.shadowColor='rgba(0,0,0,1)';g.shadowBlur=W*.16;g.shadowOffsetX=1000;g.fillStyle='#000';g.fillRect(W*.2-1000,H*.2,W*.6,H*.6)}));
  const ao=(x,z,w,d,op=.6,rz=0,y=.0025)=>add(new T.PlaneGeometry(w,d),basic(soft,op),x,y,z,{rx:-Math.PI/2,rz,cast:false});
  ao(-1,-2.5,2.4,1.3,.7);ao(-1.3,2.72,1.5,.75,.75);ao(3.2,-2.7,1.1,.8,.6);ao(3.72,-1.25,.8,1.1,.6);ao(2.8,2.4,1.3,1.3,.55,-2.4);ao(1.8,2.6,1.1,.75,.5);
  ao(3.5,.25,.9,1.4,.55);ao(1.6,-2.6,.8,.7,.55);ao(-3.4,-2.5,.7,.7,.5);ao(-1,-1.5,1,1,.4);
  /* saleté au ras des murs et sous la corniche */
  const grad=(vert)=>ctex(cnv(vert?16:128,vert?128:16,(g,W,H)=>{const gr=vert?g.createLinearGradient(0,0,0,H):g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'rgba(0,0,0,.85)');gr.addColorStop(.35,'rgba(0,0,0,.3)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)}));
  const gV=grad(true),gH=grad(false);
  [[0,-2.72,8,0],[0,2.72,8,Math.PI],[3.72,0,6,-Math.PI/2],[-3.72,0,6,Math.PI/2]].forEach(([x,z,L,a])=>add(new T.PlaneGeometry(L,.45),basic(gV,.55),x,.002,z,{rx:-Math.PI/2,rz:a,cast:false}));
  [[0,2.42,-2.997,0],[0,2.42,2.997,Math.PI],[3.997,2.42,0,-Math.PI/2],[-3.997,2.42,0,Math.PI/2]].forEach(([x,y,z,a])=>add(new T.PlaneGeometry(x?6:8,.6),basic(gV,.45),x,y,z,{ry:a,cast:false}));
  /* tache d'humidité au plafond */
  add(new T.PlaneGeometry(1.1,.9),basic(ctex(cnv(256,256,(g,W,H)=>{g.clearRect(0,0,W,H);const r=RNG(9);for(let k=0;k<5;k++){const cx=128+(r()-.5)*50,cy=128+(r()-.5)*40,rr=50+r()*50;g.strokeStyle=`rgba(96,64,30,${.25+r()*.2})`;g.lineWidth=2+r()*4;g.beginPath();for(let a=0;a<=6.3;a+=.2){const q=rr*(1+.18*Math.sin(a*3+k)+.08*Math.sin(a*7));g.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q*.8)}g.stroke();const gr=g.createRadialGradient(cx,cy,0,cx,cy,rr);gr.addColorStop(0,'rgba(120,90,50,.18)');gr.addColorStop(1,'rgba(120,90,50,0)');g.fillStyle=gr;g.fill()}})),.9),-1.2,2.796,1.7,{rx:Math.PI/2,cast:false});
  /* boulettes de papier (de plus en plus nombreuses) */
  const ball=(s)=>{const g=new T.IcosahedronGeometry(.032,1),p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize(),k=1+.28*Math.sin(n.x*9+s)*Math.sin(n.y*7-s)+.16*Math.sin(n.z*13+s*2);v.copy(n).multiplyScalar(.032*k);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g};
  const pm=new T.MeshStandardMaterial({color:0xe6e1d4,roughness:.92,flatShading:true});
  [[.25,.29,-2.7,1],[.48,.03,-2.52,2],[.06,.03,-2.43,3],[.62,.03,-2.25,3],[-1.62,.03,-1.62,4],[-.25,.03,-1.88,5],[.95,.03,-1.3,5],[-2.2,.03,-.9,6],[.2,.03,-2.62,6],[.4,.31,-2.76,2]].forEach(([x,y,z,d],i)=>{const m=add(ball(i*1.7),pm,x,y,z,{ry:i});m.rotation.set(R()*3,R()*3,0);at(m,d)});
  /* feuilles tombées par terre */
  [['NOCTIS · NOTES',['Pourquoi toujours','la même heure ?'],-.2,-1.75,.5,3],['A. MOREL',['Cabinet V.L. ?','Qui l\'a envoyé là-bas ?'],1.2,-2.15,-.3,4],['03:12',['03:12 03:12 03:12','03:12 03:12 03:12','03:12 03:12'],-2.3,-1.2,1.1,5],['',['Je ne dors plus.'],.4,-.9,2.2,6]].forEach(([t,l,x,z,rz,d],i)=>at(paper(t,l,x,.003+i*.0004,z,{rz,w:.21,h:.28,hand:true,fs:40,ts:44,dim:0xb9b3a6}),d));
  /* pile de dossiers kraft */
  const kraft=new T.MeshStandardMaterial({color:0xa9844f,roughness:.85}),kraft2=new T.MeshStandardMaterial({color:0x8d6c3e,roughness:.85});
  for(let i=0;i<11;i++){const m=box(.25,.013,.33,i%3?kraft:kraft2,.82+(R()-.5)*.04,.0065+i*.014,-2.72+(R()-.5)*.04,{ry:(R()-.5)*.25});at(m,i<5?1:i<8?3:5)}
  /* tasses */
  const mug=(col,coffee)=>{const g=new T.Group(),m=new T.MeshStandardMaterial({color:col,roughness:.25,envMapIntensity:.7});
    add(new T.LatheGeometry([[0,0],[.036,0],[.04,.004],[.04,.092],[.036,.092],[.034,.008],[0,.008]].map(([x,y])=>new T.Vector2(x,y)),24),m,0,0,0,{p:g});
    add(new T.TorusGeometry(.024,.0065,8,16,Math.PI),m,.04,.047,0,{p:g,rz:-Math.PI/2});
    if(coffee)add(new T.CircleGeometry(.034,20),new T.MeshStandardMaterial({color:0x1e0f06,roughness:.08}),0,coffee,0,{p:g,rx:-Math.PI/2,cast:false});sc.add(g);return g};
  const m1=mug(0xe9e3d6,.07);m1.position.set(-.66,DY,-2.6);m1.rotation.y=2.2;
  const m2=mug(0x1d2a44,.03);m2.position.set(2.06,.5575,2.47);m2.rotation.y=.4;at(m2,3);
  const m3=mug(0x7a2019,0);m3.position.set(2.25,0,1.9);m3.rotation.set(0,1,Math.PI/2);m3.position.y=.04;at(m3,5);
  /* auréoles de café sur le bureau */
  const ring=ctex(cnv(128,128,(g,W,H)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);g.strokeStyle='#8a8a8a';g.lineWidth=5;g.beginPath();g.arc(64,64,48,.3,5.6);g.stroke();g.lineWidth=2;g.beginPath();g.arc(66,62,44,2,4.5);g.stroke()}));
  [[-.84,-2.08,1],[-.76,-2.13,3],[-1.5,-2.05,5]].forEach(([x,z,d])=>at(add(new T.PlaneGeometry(.09,.09),new T.MeshStandardMaterial({color:0x3a1e08,roughness:.4,alphaMap:ring,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),x,DY+.0012,z,{rx:-Math.PI/2,rz:R()*6,cast:false}),d));
  /* cendrier qui se remplit */
  const ash=new T.Group();add(new T.CylinderGeometry(.068,.062,.026,24),new T.MeshStandardMaterial({color:0x3b2c1c,roughness:.08,metalness:.1,transparent:true,opacity:.88,envMapIntensity:1}),0,.013,0,{p:ash});
  add(new T.CircleGeometry(.05,18),new T.MeshStandardMaterial({color:0x77736c,roughness:1}),0,.0275,0,{p:ash,rx:-Math.PI/2,cast:false});ash.position.set(-.56,DY,-2.87);sc.add(ash);
  const bm=new T.MeshStandardMaterial({color:0xe8e2d4,roughness:.8}),bf=new T.MeshStandardMaterial({color:0xc98a46,roughness:.8});
  for(let i=0;i<10;i++){const a=i*2.4,b=new T.Group();add(new T.CylinderGeometry(.0045,.0045,.03,8),bm,0,0,.015,{p:b,rx:Math.PI/2});add(new T.CylinderGeometry(.0047,.0047,.018,8),bf,0,0,-.009,{p:b,rx:Math.PI/2});
    b.position.set(Math.cos(a)*.03,.03+(i%3)*.003,Math.sin(a)*.03);b.rotation.y=a+1.5;b.rotation.x=.15;ash.add(b);at(b,i<2?1:i<4?3:i<7?5:6)}
  /* parapluie et flaque près de la porte, traces mouillées après la nuit où l'on a frappé */
  const um=new T.Group(),uf=new T.MeshStandardMaterial({color:0x101216,roughness:.35,envMapIntensity:.8});
  add(new T.ConeGeometry(.045,.62,12),uf,0,.36,0,{p:um,rx:Math.PI});add(new T.CylinderGeometry(.005,.005,.86,6),iron2(T),0,.5,0,{p:um});add(new T.TorusGeometry(.03,.008,8,14,Math.PI),new T.MeshStandardMaterial({color:0x3a2416,roughness:.4}),.03,.93,0,{p:um,rx:0});
  um.position.set(3.88,0,2.3);um.rotation.z=.09;sc.add(um);
  const wet=ctex(cnv(256,256,(g,W,H)=>{g.clearRect(0,0,W,H);const r=RNG(31);g.fillStyle='#fff';for(let k=0;k<9;k++){g.beginPath();g.ellipse(128+(r()-.5)*90,128+(r()-.5)*70,20+r()*50,14+r()*34,r()*3,0,7);g.fill()}}));
  const wetM=new T.MeshStandardMaterial({color:0x0c0c0c,roughness:.04,metalness:.2,alphaMap:wet,transparent:true,opacity:.55,depthWrite:false,envMapIntensity:1.4,polygonOffset:true,polygonOffsetFactor:-2});
  add(new T.PlaneGeometry(.55,.5),wetM,3.72,.0022,2.3,{rx:-Math.PI/2,cast:false});
  const step=ctex(cnv(64,160,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.ellipse(32,52,24,46,0,0,7);g.fill();g.beginPath();g.ellipse(32,128,18,26,0,0,7);g.fill()}));
  const stM=wetM.clone();stM.alphaMap=step;stM.opacity=.5;const prints=new T.Group();
  for(let i=0;i<6;i++){const t=i/5,x=3.75-t*1.5,z=1.5-t*.55+(i%2?.09:-.09);add(new T.PlaneGeometry(.11,.28),stM,x,.0024,z,{rx:-Math.PI/2,rz:Math.PI/2+.35,cast:false,p:prints})}sc.add(prints);at(prints,5);
  /* poste de travail : sous-main, tapis de souris, unité centrale, câbles, multiprise, post-it */
  box(.62,.004,.36,new T.MeshStandardMaterial({color:0x2b3527,roughness:.55,envMapIntensity:.4}),-1,DY+.002,-2.3,{cast:false});
  box(.18,.003,.16,new T.MeshStandardMaterial({color:0x1b2233,roughness:.9}),-.63,DY+.0015,-2.34,{cast:false});
  const plast=new T.MeshStandardMaterial({color:0xb4ab94,roughness:.6,envMapIntensity:.3}),dark=new T.MeshStandardMaterial({color:0x151515,roughness:.5});
  const tw=new T.Group();box(.19,.44,.42,plast,0,.22,0,{p:tw});box(.15,.012,.004,dark,0,.36,.211,{p:tw,cast:false});box(.15,.04,.004,new T.MeshStandardMaterial({color:0xa69d86,roughness:.6}),0,.3,.211,{p:tw,cast:false});
  const pled=add(new T.SphereGeometry(.004,8,6),new T.MeshBasicMaterial({color:0x37ff6a}),.06,.13,.212,{p:tw,cast:false});add(new T.CylinderGeometry(.012,.012,.006,12),plast,0,.1,.212,{p:tw,rx:Math.PI/2});
  for(let k=0;k<5;k++)box(.15,.003,.003,dark,0,.04+k*.012,.212,{p:tw,cast:false});tw.position.set(-2.16,0,-2.66);sc.add(tw);
  const cab=new T.MeshStandardMaterial({color:0x0c0c0c,roughness:.6});
  const cable=(pts,r=.0028)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),48,r,6,false),cab,0,0,0,{cast:false});
  cable([[-.62,DY+.012,-2.39],[-.6,DY+.005,-2.52],[-.72,DY+.005,-2.7],[-.8,DY+.02,-2.88],[-.84,DY-.08,-2.97],[-.8,.2,-2.97],[-.62,.03,-2.93]]);
  cable([[-1,DY+.012,-2.44],[-1.06,DY+.005,-2.52],[-1.2,DY+.005,-2.62],[-1.24,DY+.005,-2.88],[-1.3,DY-.1,-2.97],[-1.8,.5,-2.95],[-2.1,.35,-2.88]]);
  cable([[-1,DY+.2,-2.94],[-1,DY-.05,-2.98],[-.9,.25,-2.98],[-.7,.03,-2.93]],.004);
  cable([[-.45,DY+.02,-2.74],[-.42,DY,-2.97],[-.45,.4,-2.98],[-.55,.03,-2.93]]);
  cable([[-1.72,DY+.02,-2.8],[-1.6,DY-.02,-2.98],[-1.3,.3,-2.98],[-.75,.03,-2.93]]);
  cable([[-.45,.03,-2.92],[-.35,.03,-2.95],[-.3,.12,-2.965],[-.3,.27,-2.965]],.0035);
  box(.3,.04,.06,new T.MeshStandardMaterial({color:0xdedad0,roughness:.5}),-.6,.02,-2.92);add(new T.BoxGeometry(.02,.012,.02),new T.MeshStandardMaterial({color:0xff3020,emissive:0xff2010,emissiveIntensity:1.5}),-.72,.045,-2.92,{cast:false});
  const pi=paper('',['Rappeler','M. Delorme'],-.8,DY+.5,-2.515,{rx:0,rz:-.12,w:.07,h:.07,bg:'#f3e27a',hand:true,fs:110,ts:10,dim:0xe8e0c8});
  const pi2=paper('',['NE PAS','DORMIR'],-1.2,DY+.085,-2.515,{rx:0,rz:.08,w:.065,h:.065,bg:'#f6a6b8',hand:true,fs:120,ts:10,dim:0xe8e0c8});at(pi2,4);
  /* reflet sur la dalle du CRT */
  const glare=add(new T.PlaneGeometry(.44,.33),new T.MeshStandardMaterial({color:0x000000,roughness:.12,metalness:1,envMapIntensity:.9,transparent:true,opacity:.16,depthWrite:false}),-1,DY+.29,-2.519,{cast:false});
  return{days,pled,glare}}

/* ---------- Modèles Poly Haven (CC0) ---------- */
const MODELS=[
 ['metal_office_desk','2k',[-1,0,-2.45],0],
 ['modern_arm_chair_01','2k',[-1,0,-1.55],Math.PI],
 ['desk_lamp_arm_01','2k',[-1.72,.79,-2.72],.6],
 ['drawer_cabinet','2k',[3.2,0,-2.7],0],
 ['wooden_bookshelf_worn','1k',[-1.3,0,2.7],Math.PI],
 ['book_encyclopedia_set_01','1k',[2.66,1.88,-2.68],0],
 ['drawer_cabinet','2k',[3.72,0,-1.25],-Math.PI/2],
 ['potted_plant_02','1k',[-3.4,0,-2.5],.5],
 ['cardboard_box_01','1k',[1.6,0,-2.6],.2,'scelles'],
 ['cardboard_box_01','1k',[3.5,0,.6],1.4],
 ['cardboard_box_01','1k',[3.45,.34,.62],1.3],
 ['cardboard_box_01','1k',[3.5,0,-.1],1.7],
 ['standing_picture_frame_01','1k',[-1.56,.79,-2.78],-Math.PI/2+.4,'photo'],
 ['hanging_picture_frame_01','1k',[-2.6,1.55,-2.99],0],
 ['hanging_picture_frame_01','1k',[1.2,1.55,2.99],Math.PI],
 ['ArmChair_01','1k',[2.8,0,2.4],-2.4],
 ['wine_bottles_01','1k',[1.8,.56,2.72],0,'bouteilles'],
 ['stationery_supplies','1k',[-.15,.79,-2.85],0],
 ['clipboard','1k',[3.45,1.88,-2.62],.05,'releve'],
 ['binder_notebook','1k',[-1.32,.79,-2.11],.1,'carnet'],
 ['portable_cassette_player','1k',[-.15,.79,-2.7],0,'repondeur'],
 ['vintage_stapler','1k',[-.14,.79,-2.47],.3],
 ['magnifying_glass_01','1k',[-1.86,.79,-2.46],1.4],
 ['cigarette_pack','1k',[-.5,.79,-2.42],.7,'lunettes'],
 ['round_spectacles','1k',[-.66,.79,-2.13],2.4,'lunettes'],
 ['wall_clock','1k',[-.2,2.15,2.99],Math.PI]
];
function loadModels(onProgress){const T=THREE;if(!T.GLTFLoader||!REAL){onProgress&&onProgress(1,1);return Promise.resolve()}
  const L=new T.GLTFLoader();let done=0;const GC={};const get=(u)=>GC[u]=GC[u]||(PK?Promise.resolve(packJson(PK.models[u.split('/')[2]])):fetch(u).then(r=>{if(!r.ok)throw new Error(u+' '+r.status);return r.json()})).then(j=>{
    /* buffer en base64 -> GLB en mémoire (les data: URI sont bloquées par certains CSP) */
    let bin;if(PK)[j,bin]=j;else{const b64=j.buffers[0].uri.split(',')[1];bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));delete j.buffers[0].uri;if(MOBILE)liteGLTF(j)}j.buffers[0].byteLength=bin.length;
    const js=new TextEncoder().encode(JSON.stringify(j));const jl=(js.length+3)&~3,bl=(bin.length+3)&~3;
    const out=new Uint8Array(12+8+jl+8+bl);const dv=new DataView(out.buffer);
    dv.setUint32(0,0x46546C67,true);dv.setUint32(4,2,true);dv.setUint32(8,out.length,true);
    dv.setUint32(12,jl,true);dv.setUint32(16,0x4E4F534A,true);out.fill(0x20,20,20+jl);out.set(js,20);
    dv.setUint32(20+jl,bl,true);dv.setUint32(24+jl,0x004E4942,true);out.set(bin,28+jl);
    return new Promise((res,rej)=>L.parse(out.buffer,u.slice(0,u.lastIndexOf('/')+1),res,rej))});
  return Promise.all(MODELS.map(([slug,res,pos,ry,item],idx)=>new Promise(ok=>{get(`assets/models/${slug}/${slug}_${MOBILE?'m':res}.json`).then(g=>{const first=!T3.models[slug];const m=first?g.scene:g.scene.clone(true);m.position.set(...pos);m.rotation.y=ry;m.name=slug;
    m.traverse(c=>{if(c.isMesh){c.castShadow=true;c.receiveShadow=true;if(c.material){c.material.envMapIntensity=.5;if(PK&&c.material.userData.tx&&!c.material.map){c.material.map=packTex(T,c.material.userData.tx);c.material.needsUpdate=true}if(MOBILE&&c.material.roughnessMap)c.material.roughnessMap=null}
      /* les verres (transmission glTF) sortaient noirs avec le post-traitement : vitre simple à la place */
      if(c.material&&/01_wine_/.test(c.material.name)){c.material=new T.MeshStandardMaterial({name:c.material.name,color:/red/.test(c.material.name)?0x3a0710:0x8a7a3a,roughness:.1,envMapIntensity:.8});c.castShadow=false}
      else if(c.material&&(/glass/i.test(c.material.name.replace('magnifying_glass_01',''))||/lense$/.test(c.material.name))){c.material=GLASS();c.castShadow=false}
      if(slug==='metal_office_desk'&&c.material&&!c.material.userData.dk){c.material.color.multiplyScalar(.6);c.material.userData.dk=1}
      if(slug==='standing_picture_frame_01'&&/artwork/.test(c.material.name)){T3.photoMat=c.material=c.material.clone()}
}});
    /* poser l'objet sur sa surface (certains modèles ont l'origine au centre) */
    if(!WALLHUNG.has(slug)){m.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(m);m.position.y+=pos[1]-bb.min.y;if(slug==='wine_bottles_01'){const bc=bb.getCenter(new T.Vector3());m.position.x+=pos[0]-bc.x;m.position.z+=pos[2]-bc.z}}
    T3.sc.add(m);if(slug==='stationery_supplies')potPencils(m);if(first)T3.models[slug]=m;if(item){m.traverse(c=>{if(c.isMesh){c.userData.item=item;O.hit.push(c)}})}
    done++;onProgress&&onProgress(done,MODELS.length);ok()}).catch(e=>{console.warn('modèle',slug,e);done++;onProgress&&onProgress(done,MODELS.length);ok()})}))).then(()=>{try{furnish()}catch(e){console.warn('furnish',e)}
    /* un seul carnet de sommeil sur le bureau : le modèle contient un classeur ouvert en plus */
    const bn=T3.models.binder_notebook;if(bn)bn.traverse(c=>{if(c.isMesh&&c.name==='binder_notebook')c.visible=false})})}
/* crayons et stylos rangés debout dans le pot (le modèle les présente en rangée, en l'air) */
function potPencils(m){const T=THREE;m.updateMatrixWorld(true);let cup=null;const pens=[];m.traverse(c=>{if(!c.isMesh)return;if(/pencilcup/.test(c.name))cup=c;else if(/pen|pencil/.test(c.name))pens.push(c);else if(/eraser/.test(c.name))pens.eraser=c});if(!cup)return;
  const cb=new T.Box3().setFromObject(cup),cc=cb.getCenter(new T.Vector3()),r=(cb.max.x-cb.min.x)/2;
  pens.forEach((p,i)=>{T3.sc.attach(p);const a=i/pens.length*Math.PI*2;p.rotation.set(0,a*1.7,0);p.rotateZ(Math.PI/2-.08-.05*(i%3));p.updateMatrixWorld(true);
    const b=new T.Box3().setFromObject(p),c=b.getCenter(new T.Vector3());p.position.x+=cc.x+Math.cos(a)*r*.45-c.x;p.position.z+=cc.z+Math.sin(a)*r*.45-c.z;p.position.y+=cb.min.y+.006-b.min.y});
  if(pens.eraser){const e=pens.eraser;T3.sc.attach(e);e.updateMatrixWorld(true);const b=new T.Box3().setFromObject(e),c=b.getCenter(new T.Vector3());e.position.x+=cb.min.x-.04-c.x;e.position.z+=cc.z+.04-c.z;e.position.y+=cb.min.y-b.min.y}}
const WALLHUNG=new Set(['hanging_picture_frame_01','wall_clock']);
let GLASSM=null;const GLASS=()=>GLASSM=GLASSM||new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.04,metalness:0,transparent:true,opacity:.14,envMapIntensity:1.2,depthWrite:false});
/* remplir l'étagère : archives, classeurs, cartons */
function furnish(){const T=THREE,M=T3.models,sh=M.wooden_bookshelf_worn;if(!sh)return;
  sh.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(sh),cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2;
  const ray=new T.Raycaster(new T.Vector3(cx+.05,bb.max.y+.2,cz),new T.Vector3(0,-1,0));const ys=[];
  ray.intersectObject(sh,true).forEach(h=>{const y=h.point.y;if(y>.05&&y<bb.max.y-.08&&!ys.some(v=>Math.abs(v-y)<.12))ys.push(y)});ys.sort((a,b)=>a-b);
  const place=(src,x,y,z,ry,sc=1)=>{if(!src)return;const m=src.clone(true);m.scale.setScalar(sc);m.rotation.set(0,ry,0);m.position.set(x,0,z);m.updateMatrixWorld(true);const b=new T.Box3().setFromObject(m),bc=b.getCenter(new T.Vector3());m.position.x+=x-bc.x;m.position.z+=z-bc.z;m.position.y=y-b.min.y;m.visible=true;m.traverse(c=>{if(c.isMesh)delete c.userData.item});T3.sc.add(m);return m};
  const W=bb.max.x-bb.min.x;
  ys.forEach((y,i)=>{const L=bb.min.x+.08,R=bb.max.x-.08;
    if(i%3===0){place(M.cardboard_box_01,L+.26,y,cz,Math.PI/2+.05,.72);place(M.cardboard_box_01,R-.26,y,cz,Math.PI/2-.06,.72)}
    else if(i%3===1){const e=place(M.book_encyclopedia_set_01,cx,y,cz,Math.PI);if(e){const b=new T.Box3().setFromObject(e),w=b.max.x-b.min.x;if(w>W-.2){e.scale.multiplyScalar((W-.2)/w)}}}
    else{place(M.cardboard_box_01,L+.26,y,cz,Math.PI/2,.72);for(let k=0;k<4;k++)place(M.binder_notebook,R-.27,y+k*.024,cz,k*.06-.09)}});
  T3.shelves=ys}

function photoTex(){const sleepy=S.day>=6;return T3.ctex(cnv(400,500,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);if(sleepy){gr.addColorStop(0,'#0a0d12');gr.addColorStop(1,'#151a20')}else{gr.addColorStop(0,'#8fb6d8');gr.addColorStop(.55,'#d8e4c8');gr.addColorStop(.56,'#3f6a7a');gr.addColorStop(1,'#2a4a3a')}g.fillStyle=gr;g.fillRect(0,0,w,h);
  if(sleepy){g.fillStyle='#2a2f38';g.fillRect(30,300,340,140);g.fillStyle='#c8c0b0';g.beginPath();g.ellipse(120,320,55,40,0,0,7);g.fill();g.fillStyle='#e8e0d0';g.fillRect(170,300,200,80);speck(g,w,h,5000,.25,'#fff');g.fillStyle='#ff3b3b';g.font='26px VT323';g.fillText('03:12',300,40)}
  else{[[140,'#3a2a1a'],[260,'#6a3a1a']].forEach(([x,hc])=>{g.fillStyle='#e0b896';g.beginPath();g.ellipse(x,250,40,50,0,0,7);g.fill();g.fillStyle=hc;g.beginPath();g.ellipse(x,222,44,30,0,Math.PI,0);g.fill();g.fillStyle='#c84a3a';g.fillRect(x-60,300,120,200)})}}))}

/* panne du jour 4 : tout ce qui est branché s'éteint, ampoules et halos compris */
function blackout(off){const T=T3;if(!T.elec)return;T.elec.forEach(o=>{if(o.isLight){if(o.userData.i===undefined)o.userData.i=o.intensity;o.intensity=off?0:o.userData.i}else if(o.isSprite)o.visible=!off;else if(o.isMeshBasicMaterial){if(!o.userData.c)o.userData.c=o.color.clone();o.color.copy(o.userData.c);if(off)o.color.setRGB(.03,.03,.03)}else{if(o.userData.e===undefined)o.userData.e=o.emissiveIntensity;o.emissiveIntensity=off?0:o.userData.e}});
  T.cl.intensity=off?0:LK.tube;T.dl.intensity=off?0:LK.desk;T.crtL.intensity=off?0:.35;T.tube.material.emissiveIntensity=off?0:.9;T.RD.tube2.material.emissiveIntensity=off?0:1}

function dressDay(){const d=S.day,T=T3;shUp();if(T.C2.beam)T.C2.beam.visible=false;if(T.CL)T.CL.days.forEach(([o,m])=>o.visible=d>=m);
  T.C1.car.visible=d===3||d===4&&!!S.ch.plaque||d===6&&danger()>=2;T.envl.visible=d===4&&S.ch.delorme==='share';T.telA.g.visible=d>=2;T.telB.g.visible=d===3||d===6&&S.ch.sacha==='report';T.C1.drv.visible=d>=4;T.C1.hlm.emissive.setHex(d===4?0xfff2cc:0);T.C1.hlm.emissiveIntensity=d===4?3:0;T.C1.beam.intensity=d===4?8:0;T.C1.beam.visible=d===4;
  T.C2.car.visible=d===5;T.C2.drv.visible=false;T.ponsWin.material.color.setHex(d>=4?0xffc370:0x1a1a1a);
  T.card.visible=d>=5;T.pv.visible=d>=3;T.coat.visible=true;T.newsp.visible=d>=3;T.fact.visible=d>=2;
  const vis=(slug,v)=>{if(T.models[slug])T.models[slug].visible=v};vis('clipboard',d>=2);T.relP.visible=d>=2;vis('cardboard_box_01',d>=4);vis('portable_cassette_player',d>=3);
  if(T.photoMat){T.photoMat.map=photoTex();T.photoMat.map.flipY=false;T.photoMat.needsUpdate=true}
  boardDraw(T.bcv);T.btex.needsUpdate=true;T.sc.fog.density=.012+d*.003;const cut=d===4;blackout(cut);if(T.capture&&(!MOBILE||!T.env||T.cut!==cut))T.capture();T.cut=cut}
function drawScreen(t){const g=T3.cv.getContext('2d');const v2=S.day>=5;if(S.day===4){g.fillStyle='#020303';g.fillRect(0,0,512,384);T3.tex.needsUpdate=true;return}
  if(S.mode==='office'){g.fillStyle=v2?'#120406':'#1c3a5a';g.fillRect(0,0,512,384);g.fillStyle=v2?'#ff5a4f':'#e8f0ff';g.font='26px Karla,sans-serif';
    g.fillText(v2?'NOCTIS 2.0 · il est '+gameTime():'Bureau · '+gameTime(),24,40);for(let i=0;i<5;i++){g.fillStyle=v2?'#3a0a0a':'#bcd0e8';g.fillRect(24,70+i*56,40,40)}
    g.fillStyle=v2?'#ff3b3b':'#cfe0ff';g.font='bold 40px Karla';if(S.day>=3)g.fillText(S.day>=5?`je te vois, ${N()}`:`${N()} ?`,120,330)}
  g.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<384;y+=4)g.fillRect(0,y,512,2);T3.tex.needsUpdate=true;
  const c=T3.ccv.getContext('2d'),d=new Date(),R=128;c.fillStyle='#ece6d6';c.fillRect(0,0,256,256);c.fillStyle='#1d1a15';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.fillRect(R+Math.sin(a)*100-3,R-Math.cos(a)*100-3,6,6)}
  const hand=(a,l,w)=>{c.lineWidth=w;c.strokeStyle='#1d1a15';c.beginPath();c.moveTo(R,R);c.lineTo(R+Math.sin(a)*l,R-Math.cos(a)*l);c.stroke()};hand((d.getHours()%12+d.getMinutes()/60)/12*Math.PI*2,60,8);hand(d.getMinutes()/60*Math.PI*2,90,5);c.strokeStyle='#a3261c';hand(d.getSeconds()/60*Math.PI*2,95,2);T3.cltex.needsUpdate=true;
  T3.mobS.material.color.setHex(S.day>=3&&Math.floor(t/1500)%4===0?0x8ab4ff:0x0a0a0a)}
function free(x,z){if(x<-3.65||x>3.65||z<-2.7||z>2.7)return false;const r=.26;return!BLOCK.some(([a,b,c,d])=>x>a-r&&x<b+r&&z>c-r&&z<d+r)}

/* construction du bureau, une seule fois ; sur téléphone elle commence pendant le briefing */
let OFFP=null,OFFOK=false;
const officePrep=()=>OFFP=OFFP||(async()=>{if(MOBILE){const iv=setInterval(()=>{$('loadp').textContent=`Chargement du bureau · ${Math.round(PKP.v*100)} %`;$('loadb').style.width=PKP.v*100+'%'},120);PK=await PKLOAD;clearInterval(iv);$('loadp').textContent='Mise en place du bureau…';await sleep(40)}REAL=PK?true:await new Promise(ok=>{const im=new Image();im.onload=()=>ok(true);im.onerror=()=>ok(false);im.src='assets/tex/floor_diff.jpg'});
    return initOffice((a,b)=>{$('loadp').textContent=`Chargement du bureau · ${a}/${b}`;$('loadb').style.width=Math.round(a/b*100)+'%'});})().then(ok=>(OFFOK=ok,ok));

async function office(){
  if(!window.THREE)return alert('WebGL indisponible');
  if(!T3||!OFFOK){$('load').hidden=false;const ok=await officePrep();$('load').hidden=true;if(!ok)return pcOpen()}
  show(null);S.mode='office';const o=$('office');o.hidden=false;o.classList.remove('fade');
  O.on=true;O.mode='walk';O.doorAsk=false;O.keys={};O.joy={x:0,y:0};
  if(O.fromPC){O.x=-1;O.z=-1.25;O.yaw=0;O.pitch=-.15}else{O.x=.4;O.z=1.7;O.yaw=.25;O.pitch=-.05}O.fromPC=false;
  dressDay();countRoom();todoDraw();$('ohint').hidden=!!S.said.walked;
  $('otitle').textContent=`JOUR ${S.day} · ${gameTime()}`;$('onote').hidden=true;$('prompt').hidden=true;
  if(!S.said['od'+S.day]){S.said['od'+S.day]=1;const msg=OFFICE_INTRO[S.day];if(msg){note(`Jour ${S.day}`,msg);O.noteAt=performance.now()+3500}}
  O.last=performance.now();requestAnimationFrame(frame);
}
const OFFICE_INTRO={1:'21 h 58. Le bureau des pièces à conviction est vide. Le téléphone fixe sonne. Le post-it, en haut à gauche, te dit par quoi commencer.',2:'Tout est calme. Le téléphone d\'Adrien t\'attend sur le bureau.',3:'Deux téléphones ce soir. Et dehors, quelque chose a changé.',4:'Panne de courant. Plus d\'ordinateur, plus de lumière.',5:'L\'écran s\'est allumé avant que tu arrives. Quelqu\'un a glissé quelque chose sous la porte.',6:'Le tableau n\'est plus le même. Dans l\'escalier, des pas montent.'};
function countRoom(){$('ocount').innerHTML=`Synchronisation : <span class="syncv">${Math.floor(S.sync)} %</span>`}
function note(t,txt,isNew){$('onote').innerHTML=`<b>${esc(t)}</b>${esc(txt)}${isNew?'<div class="new">Ajouté à ton carnet d\'enquête.</div>':''}`;$('onote').hidden=false;O.noteAt=performance.now()}
function tweenTo(pos,look,dur,then){const T=T3.T,cam=T3.cam,q0=cam.quaternion.clone(),p0=cam.position.clone(),d=new T.PerspectiveCamera();d.position.set(...pos);d.lookAt(...look);O.tw={p0,q0,p1:new T.Vector3(...pos),q1:d.quaternion.clone(),t0:performance.now(),dur,then}}
function autoView(it){const T=T3.T,b=new T.Box3();O.hit.filter(m=>m.userData.item===it.id&&m.visible!==false).forEach(m=>{let v=true;m.traverseAncestors(a=>{if(a.visible===false)v=false});if(v)b.expandByObject(m)});
  if(b.isEmpty())return[[T3.cam.position.x,T3.cam.position.y,T3.cam.position.z],[0,1,-3]];
  const c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3()),cam=T3.cam,tv=Math.tan(cam.fov*Math.PI/360),asp=Math.max(.5,cam.aspect);
  /* distance pour que l'objet remplisse ~70 % de l'écran, sans passer sous la note du bas */
  const fit=(w,h)=>Math.max(h/2/tv,w/2/(tv*asp))*1.6;
  const wd={n:c.z+3,s:3-c.z,w:c.x+4,e:4-c.x},side=Object.keys(wd).reduce((a,k)=>wd[k]<wd[a]?k:a,'n'),N={n:[0,1],s:[0,-1],w:[1,0],e:[-1,0]}[side];
  let p,look=c.clone();
  if(wd[side]<.3&&c.y>.95){/* accroché au mur : de face */
    const w=side==='n'||side==='s'?s.x:s.z,d=clamp(fit(w,s.y),.45,3.2);p=new T.Vector3(c.x+N[0]*d,c.y,c.z+N[1]*d);look.y-=s.y*.06}
  else{/* posé : vu de trois quarts, depuis le côté de la pièce */
    let hx=-c.x,hz=-c.z;if(c.y>.6&&c.y<1.3&&c.z<-1.7){hx=0;hz=1}const hl=Math.hypot(hx,hz)||1;hx/=hl;hz/=hl;
    const tall=s.y>Math.max(s.x,s.z)*.8,el=tall?.3:1.05,r=Math.max(s.x,s.y,s.z),d=clamp(fit(r,r),.38,2.4);
    p=new T.Vector3(c.x+hx*Math.cos(el)*d,c.y+Math.sin(el)*d,c.z+hz*Math.cos(el)*d)}
  p.x=clamp(p.x,-3.75,3.75);p.z=clamp(p.z,-2.85,2.85);p.y=clamp(p.y,.35,2.6);return[[p.x,p.y,p.z],[look.x,look.y,look.z]]}
function interact(){if(!O.on||O.tw)return;
  if(O.mode==='inspect'){leaveInspect();return}
  if(O.mode==='manip'){manClose();return}
  const it=O.near;if(!it||O.mode!=='walk')return;
  $('prompt').hidden=true;$('ohint').hidden=true;
  if(ACT[it.act]){O.near=null;return ACT[it.act]()}
  if(S.day===4){if(it.sit){O.near=null;return note('Ordinateur','Plus de courant. L\'écran reste noir.')}if(!S.torch&&!['window','door','repondeur'].includes(it.id)){O.near=null;return note('Trop sombre',MOBILE?'Allume ta lampe avec le bouton du post-it.':'Allume ta lampe (touche F).')}}
  if(it.sit){O.mode='sit';$('onote').hidden=true;try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}click();tweenTo(...it.view,1500,()=>{$('office').classList.add('fade');setTimeout(()=>{O.on=false;$('office').hidden=true;pcOpen()},900)});return}
  if(it.act==='door'){if(S.day===4){S.bolt=!S.bolt;O.near=null;blip(140,.08,.2,'square');blip(90,.12,.2,'square',.07);if(S.visit){noise();paintThreat()}return}if(!O.doorAsk){O.doorAsk=true;O.near=null;knock();note('Porte','Trois coups, lents. De l\'autre côté, quelqu\'un respire. Tu peux ouvrir… ou retourner à l\'ordinateur et finir l\'enquête.');return}
    O.mode='sit';$('onote').hidden=true;try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}blip(90,.8,.2,'sawtooth');const v=autoView(it);tweenTo(...v,1400,()=>{$('office').classList.add('fade');setTimeout(()=>{O.on=false;$('office').hidden=true;day7('door')},900)});return}
  let k=it.ev?it.ev():null;if(k==='pons_seen'){k=null;S.known.pons=1}
  const isNew=k&&!S.ev[k];S.room[it.id]=1;S.seen[S.day+it.id]=1;if(k)addEv(k);if(it.sus)S.known[it.sus]=1;save();countRoom();todoDraw();
  if(MAN[it.id]&&manOpen(it)){note(it.t,it.txt(),isNew);manHint(true)}
  else{O.mode='inspect';O.back=[T3.cam.position.clone(),T3.cam.quaternion.clone()];tweenTo(...(it.view||autoView(it)),900,null);note(it.t,it.txt(),isNew)}if(isNew){blip(880,.2,.05);blip(1320,.25,.03,'sine',.1)}
  if(it.id==='window'&&S.day===4&&S.ch.plaque){blip(55,1.4,.18,'sawtooth');T3.C1.beam.intensity=14}
  if(it.act==='voicemail')playVoicemail();
  if(it.id==='board'||k)setTimeout(()=>{boardDraw(T3.bcv);T3.btex.needsUpdate=true},200);
  if(k==='seventh')knock()}
async function playVoicemail(){const v=VM[S.day];if(!v||O.vmBusy)return;O.vmBusy=true;initAudio();await sfx('repondeur_bip',.5);await sleep(400);
  if(v.ev)addEv(v.ev);if(v.sus)S.known[v.sus]=1;save();await voice(v.k,{phone:true,v:1.2});O.vmBusy=false;S.read['vm'+S.day]=1;;todoDraw()}
/* objets qui ouvrent un panneau au lieu de déplacer la caméra */
const ACT={fixe:()=>callMorane(),tel:()=>telOpen(telToday()[0]),tel2:()=>telOpen(S.day===3?'samir':'sacha'),moi:()=>telOpen('moi')};
/* ---------- Prendre un indice en main : le tourner, le retourner ---------- */
const MAN={
 rapport:{w:()=>'Lille 3 h 12|Lyon 3 h 12|Nantes 3 h 12|Marseille 3 h 12|Strasbourg 3 h 12|Rennes 3 h 12',ink:'#3a3a3a',back:()=>'Au dos, au crayon, une colonne d\'heures : Lille 3 h 12 · Lyon 3 h 12 · Nantes 3 h 12 · Marseille 3 h 12 · Strasbourg 3 h 12 · Rennes 3 h 12. Toutes à la même minute.',ev:()=>'r_dos'},
 photo:{kraft:1,w:()=>S.day>=6?'Sujet 7.|Sommeil profond à 3 h 12.|Porte non verrouillée.':'Camille et moi, lac d\'Annecy, juillet.|Elle dort mieux que toi.',ink:()=>S.day>=6?'#8a1a12':'#1b120a',back:()=>S.day>=6?'Au dos, au feutre rouge : « Sujet 7. Sommeil profond à 3 h 12. Porte non verrouillée. »':'Au dos, ton écriture : « Camille et moi, lac d\'Annecy, juillet. » Dessous, une autre écriture, très fine : « Elle dort mieux que toi. »',ev:()=>'photo_dos'},
 carnet:{bg:'#efe8d4',w:()=>'03 88 31 20 12|rdv V.L. · 3 h 12',back:()=>'Sur la dernière page, un numéro que tu ne te rappelles pas avoir noté : « 03 88 31 20 12 · rdv V.L. · 3 h 12 ».',ev:()=>'carnet_num'},
 pv:{bg:'#f2ecc4',w:()=>'Véhicule verbalisé :|berline noire|EV-312-OS',back:()=>'Au verso, l\'agent a recopié le véhicule verbalisé : « berline noire EV-312-OS ». Ce n\'est pas ta voiture.',ev:()=>'pv_dos'},
 card:{bg:'#efece2',print:1,w:()=>'À bientôt.',back:()=>'Au verso : « À bientôt », au stylo. Et une empreinte de pouce, rouge sombre.',ev:()=>'card_dos'},
 factures:{bg:'#e3e8f0',w:()=>S.day>=3?'Parrainage :|Dr V. Lenoir|code VL-0312':'☾  NOCTIS',ink:'#2a3550',back:()=>S.day>=3?'Au dos de la facture NOCTIS, en tout petit : « Parrainage : Dr V. Lenoir · code VL-0312 ».':'Au dos, rien. Juste le logo NOCTIS en filigrane : une lune, un œil fermé.',ev:()=>S.day>=3?'fact_dos':null}
};
function manOpen(it){setTimeout(shUp,50);const T=T3.T,cam=T3.cam,vis=m=>{let v=m.visible!==false;m.traverseAncestors(a=>{if(a.visible===false)v=false});return v};
  const ms=O.hit.filter(m=>m.userData.item===it.id&&vis(m));if(!ms.length)return false;
  let root=ms[0];while(root.parent&&root.parent!==T3.sc)root=root.parent;
  /* repère propre de l'objet : son axe le plus fin est la face, son « haut » est celui du texte */
  const q=root.quaternion.clone();root.quaternion.identity();root.updateMatrixWorld(true);const lb=new T.Box3();ms.forEach(m=>lb.expandByObject(m));const ls=lb.getSize(new T.Vector3());root.quaternion.copy(q);root.updateMatrixWorld(true);
  const thin=['x','y','z'].reduce((a,k)=>ls[k]<ls[a]?k:a,'x'),ax=k=>new T.Vector3(+(k==='x'),+(k==='y'),+(k==='z'));
  const wb=new T.Box3();ms.forEach(m=>wb.expandByObject(m));const c=wb.getCenter(new T.Vector3());
  const n=ax(thin).applyQuaternion(q);if(n.dot(cam.position.clone().sub(c))<0)n.negate();
  let u;if(thin==='y'){u=c.clone().sub(cam.position);u.y=0}else u=ax('y').applyQuaternion(q);
  u.sub(n.clone().multiplyScalar(u.dot(n)));if(u.lengthSq()<1e-6)u.set(0,0,-1).sub(n.clone().multiplyScalar(-n.z));u.normalize();const rt=new T.Vector3().crossVectors(u,n);
  const Q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(rt,u,n)).invert();
  if(!T3.IS){const IS=new T.Scene();IS.add(new T.HemisphereLight(0xfff4e4,0x3a3226,.55));const dl=new T.DirectionalLight(0xfff1dc,.75);dl.position.set(.6,1,1.6);IS.add(dl);const rl=new T.DirectionalLight(0x9fb6d8,.5);rl.position.set(-1,-.4,-1);IS.add(rl);
    const bd=new T.Mesh(new T.PlaneGeometry(20,20),new T.MeshBasicMaterial({color:0x05060a,transparent:true,opacity:.72,depthWrite:false}));bd.position.z=-2;IS.add(bd);
    const IC=new T.PerspectiveCamera(38,1,.01,10);IC.position.set(0,0,1.25);T3.IS=IS;T3.IC=IC}
  const holder=new T.Group(),pivot=new T.Group(),orient=new T.Group(),inner=new T.Group();holder.add(pivot);pivot.add(orient);orient.add(inner);orient.quaternion.copy(Q);
  ms.forEach(m=>{const k=new T.Mesh(m.geometry,m.material);m.updateWorldMatrix(true,false);k.applyMatrix4(m.matrixWorld);k.position.sub(c);inner.add(k)});
  holder.updateMatrixWorld(true);const ob=new T.Box3().setFromObject(orient),os=ob.getSize(new T.Vector3()),oc=ob.getCenter(new T.Vector3());inner.position.sub(oc.clone().applyQuaternion(Q.clone().invert()));
  const cf=MAN[it.id],bt=cf.w?cf.w():cf.back(),ink=typeof cf.ink==='function'?cf.ink():cf.ink;const bp=new T.Mesh(new T.PlaneGeometry(os.x*.97,os.y*.97),new T.MeshStandardMaterial({map:T3.ctex(backCanvas(bt,{ar:os.y/os.x,bg:cf.kraft?'#9a7a52':cf.bg,kraft:cf.kraft,print:cf.print,ink})),color:0xcfc8b8,roughness:.9}));
  bp.position.z=-os.z/2-.0015;bp.rotation.y=Math.PI;pivot.add(bp);
  const s=.46/Math.max(os.x,os.y);holder.scale.setScalar(s);holder.position.y=.17;T3.IS.add(holder);
  ms.forEach(m=>m.visible=false);
  O.man={it,holder,pivot,ms,s,zoom:1,seen:false,spin:0,t0:performance.now()};O.mode='manip';pivot.rotation.x=-.35;
  try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}
  $('prompt').hidden=true;$('act').disabled=false;$('xh').classList.remove('on');
  click&&click();return true}
function manHint(first){$('onote').insertAdjacentHTML('beforeend',`<div class="mhint">${first?'Tourne-le : il y a peut-être quelque chose au dos.<br>':''}${MOBILE?'Glisse pour tourner · touche deux fois pour retourner · bouton pour reposer':'Glisse pour tourner · R : retourner · molette : zoom · E : reposer'}</div>`);O.noteAt=performance.now()+1e9}
function manRot(dx,dy){const M=O.man;if(!M)return;const T=T3.T;M.pivot.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),dx*.009)).premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),dy*.009))}
function manTick(dt){const M=O.man;if(!M)return;const k=O.keys,T=T3.T;
  const kx=(k.ArrowRight||k.KeyD?1:0)-(k.ArrowLeft||k.KeyA?1:0),ky=(k.ArrowDown||k.KeyS?1:0)-(k.ArrowUp||k.KeyW?1:0);if(kx||ky)manRot(kx*dt*260,ky*dt*260);
  if(M.spin>0){const a=Math.min(M.spin,dt*5);M.spin-=a;M.pivot.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),a))}
  const e=Math.min(1,(performance.now()-M.t0)/350);M.holder.scale.setScalar(M.s*M.zoom*(.6+.4*(1-(1-e)**3)));
  const z=new T.Vector3(0,0,1).applyQuaternion(M.pivot.quaternion).z;
  if(z<-.35&&!M.seen){M.seen=true;const cf=MAN[M.it.id],key=cf.ev&&cf.ev(),isNew=key&&!S.ev[key];if(key){addEv(key);}save();countRoom();todoDraw();
    note(M.it.t+' · au dos',cf.back(),isNew);manHint(false);if(isNew){blip(660,.25,.05);blip(990,.3,.04,'sine',.12)}setTimeout(()=>{boardDraw(T3.bcv);T3.btex.needsUpdate=true},200)}}
function manClose(){setTimeout(shUp,50);const M=O.man;if(!M)return;T3.IS.remove(M.holder);M.ms.forEach(m=>m.visible=true);O.man=null;O.mode='walk';$('onote').hidden=true;$('prompt').hidden=true;O.near=null}
function leaveInspect(){if(O.mode!=='inspect'||O.tw)return;const[p,q]=O.back;O.tw={p0:T3.cam.position.clone(),q0:T3.cam.quaternion.clone(),p1:p,q1:q,t0:performance.now(),dur:600,then:()=>{O.mode='walk';$('onote').hidden=true}}}
function frame(now){if(!O.on)return;requestAnimationFrame(frame);const dt=Math.min(.05,(now-O.last)/1000);O.last=now;
  const T=T3.T,cam=T3.cam;
  if(O.tw){const w=O.tw,k=Math.min(1,(now-w.t0)/w.dur),e=k<.5?2*k*k:1-(-2*k+2)**2/2;cam.position.lerpVectors(w.p0,w.p1,e);cam.quaternion.slerpQuaternions(w.q0,w.q1,e);if(k>=1){O.tw=null;w.then&&w.then()}}
  else if(O.mode==='walk'){
    const k=O.keys,fw=clamp((k.KeyW||k.ArrowUp?1:0)-(k.KeyS||k.ArrowDown?1:0)-O.joy.y,-1,1),st=clamp((k.KeyD?1:0)-(k.KeyA?1:0)+O.joy.x,-1,1),tr=(k.ArrowLeft?1:0)-(k.ArrowRight?1:0);
    O.yaw+=tr*2*dt;const sp=1.5*dt,sx=-Math.sin(O.yaw),sz=-Math.cos(O.yaw),rx=Math.cos(O.yaw),rz=-Math.sin(O.yaw);
    const nx=O.x+(sx*fw+rx*st)*sp,nz=O.z+(sz*fw+rz*st)*sp;if(free(nx,O.z))O.x=nx;if(free(O.x,nz))O.z=nz;
    const mv=Math.abs(fw)+Math.abs(st);if(mv){S.said.walked=1;noise()}O.bob+=mv*dt*9;if(mv&&!$('onote').hidden&&now-O.noteAt>900)$('onote').hidden=true;
    cam.position.set(O.x,1.62+Math.sin(O.bob)*.022*Math.min(1,mv),O.z);cam.rotation.set(O.pitch,O.yaw,0);
    if(now-(O.rayT||0)>90){O.rayT=now;
    if(!RAY)RAY=new T.Raycaster();RAY.setFromCamera({x:0,y:0},cam);RAY.far=2.8;const hits=RAY.intersectObjects(O.hit,false);let best=null;
    for(const h of hits){let vis=true;h.object.traverseAncestors(a=>{if(a.visible===false)vis=false});if(!vis||h.object.visible===false)continue;const it=ROOM.find(i=>i.id===h.object.userData.item);if(it&&it.from<=S.day&&(!it.when||it.when())){best=it;break}}
    if(best!==O.near){O.near=best;const pr=$('prompt');pr.hidden=!best;if(best)pr.innerHTML=(MOBILE?'':'<kbd>E</kbd>')+esc(best.p?best.p():best.sit?best.t:'Examiner : '+best.t);$('act').disabled=!best;$('xh').classList.toggle('on',!!best)}
    }
  }else if(O.mode==='manip'){manTick(dt)}else if(O.mode==='inspect'){const k=O.keys;if(k.KeyW||k.KeyS||k.KeyA||k.KeyD||k.ArrowUp||k.ArrowDown||Math.abs(O.joy.x)+Math.abs(O.joy.y)>.3)leaveInspect()}
  const out=S.day===4,fl=out?0:Math.random()<.01*S.day?.3+Math.random()*.5:1.75;T3.cl.intensity=fl/1.75*LK.tube;T3.tube.material.emissiveIntensity=fl/2;T3.RD.tube2.material.emissiveIntensity=out?0:.6+fl/4;T3.dl.intensity=out?0:LK.desk;{const L=T3.torch;L.intensity=out&&S.torch?3.2:0;L.position.copy(cam.position);L.position.y-=.12;cam.getWorldDirection(L.target.position).multiplyScalar(3).add(cam.position)}
  {const k=Math.random()<.04?.45:1;T3.lampL.intensity=k*LK.street;T3.winL.intensity=k*LK.win;T3.ST.lampH.material.opacity=k*.5;T3.ST.lampC.material.opacity=k*.045;if(T3.shaft)T3.shaft.forEach(m=>m.opacity=m.userData.o*k)}{const p=.75+.25*Math.sin(now/700);T3.ST.crossH.material.opacity=.45*p;T3.ST.cross.material.color.setScalar(.6+.4*p)}T3.led.visible=!S.calls[S.day]&&Math.floor(now/600)%2===0;T3.crtL.intensity=out?0:.35+Math.sin(now/60)*.02;
  if(T3.dust){const d=T3.dust,p=d.geometry.attributes.position.array,b=d.userData.b,t=now/1000;for(let i=0;i<p.length/3;i++){p[i*3]=b[i*3]+Math.sin(t*.21+i)*.06;p[i*3+1]=.3+((b[i*3+1]-.3+t*.01*(1+i%3))%2.2);p[i*3+2]=b[i*3+2]+Math.cos(t*.17+i*1.3)*.06}d.geometry.attributes.position.needsUpdate=true}
  const rp=T3.rp;for(let i=0;i<T3.RN;i++){let y=rp[i*6+1]-dt*9;if(y<-3)y+=8;rp[i*6+1]=y;rp[i*6+4]=y-.25}T3.rain.geometry.attributes.position.needsUpdate=true;
  if(now-(O.scrT||0)>(MOBILE?1000:500)){O.scrT=now;drawScreen(now);$('otitle').textContent=`JOUR ${S.day} · ${gameTime()}`}
  if(T3fin){T3fin.uniforms.t.value=now/1000%10;T3fin.uniforms.fear.value=Math.max(0,(T3fin.uniforms.fear.value||0)-dt*.3)}
  if(O.mode==='walk'&&!O.tw){const P=O.perf=O.perf||{n:0,a:0,skip:30};if(P.skip>0)P.skip--;else if(P.prev){P.n++;P.a+=now-P.prev;if(P.n>=(MOBILE?40:90)){const ms=P.a/P.n;P.n=0;P.a=0;P.skip=MOBILE?8:30;
    if(ms>24){const pr=T3.r.getPixelRatio();if(pr>(MOBILE?.61:.76)){const np=Math.max(MOBILE?.6:.75,Math.round((pr-(MOBILE?.17:.25))*100)/100);T3.r.setPixelRatio(np);T3.rs();try{localStorage.setItem('s8pr',np)}catch(e){}}else if(T3scene&&T3scene.ao){T3scene.ao=false;try{localStorage.setItem('s7ao','0')}catch(e){}}else if(T3bloom&&T3bloom.enabled){T3bloom.enabled=false;try{localStorage.setItem('s7bloom','0')}catch(e){}}}}}P.prev=now}else if(O.perf)O.perf.prev=0;
  if(T3.comp)T3.comp.render();else T3.r.render(T3.sc,cam);
  if(O.man&&T3.IS){const r=T3.r,IC=T3.IC;IC.aspect=cam.aspect;IC.updateProjectionMatrix();const ex=r.toneMappingExposure;r.toneMappingExposure=1.1;r.autoClear=false;r.clearDepth();r.render(T3.IS,IC);r.autoClear=true;r.toneMappingExposure=ex}
}
/* commandes */
document.addEventListener('keydown',e=>{if(!O.on||O.mode==='ui'||UI||/BUTTON|INPUT|SELECT/.test(e.target.tagName))return;O.keys[e.code]=true;if(e.code==='KeyE'||e.code==='Enter'||e.code==='Space'){e.preventDefault();interact()}if(e.code==='Escape'&&O.mode==='inspect')leaveInspect();if(O.mode==='manip'){if(e.code==='Escape')manClose();if(e.code==='KeyR'&&O.man)O.man.spin+=Math.PI}if(e.code.startsWith('Arrow'))e.preventDefault()});
document.addEventListener('keyup',e=>{O.keys[e.code]=false});
addEventListener('blur',()=>{O.keys={}});
const look=(dx,dy)=>{if(O.mode==='manip'){manRot(dx,dy);return}if(O.mode!=='walk')return;O.yaw-=dx*.0028;O.pitch=clamp(O.pitch-dy*.0028,-1.2,1.1)};
{const c=$('oc');let drag=null;
  c.addEventListener('click',()=>{if(MOBILE||!O.on||O.mode!=='walk')return;$('ohint').hidden=true;if(document.pointerLockElement!==c){try{const p=c.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(e){}}});
  document.addEventListener('mousemove',e=>{if(O.on&&document.pointerLockElement===c)look(e.movementX,e.movementY)});
  c.addEventListener('pointerdown',e=>{if(!O.on||document.pointerLockElement===c)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};$('ohint').hidden=true});
  c.addEventListener('pointermove',e=>{if(drag&&e.pointerId===drag.id){look((e.clientX-drag.x)*(MOBILE?1.4:1),(e.clientY-drag.y)*(MOBILE?1.4:1));drag.x=e.clientX;drag.y=e.clientY}});
  const end=e=>{if(drag&&e.pointerId===drag.id)drag=null};c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end)}
$('act').addEventListener('click',interact);
$('oc').addEventListener('wheel',e=>{if(O.mode==='manip'&&O.man){e.preventDefault();O.man.zoom=clamp(O.man.zoom*(e.deltaY>0?.9:1.1),.6,2.4)}},{passive:false});
$('oc').addEventListener('dblclick',()=>{if(O.mode==='manip'&&O.man)O.man.spin+=Math.PI});
{const j=$('joy'),kn=$('knob');let id=null;
  const mv=e=>{const r=j.getBoundingClientRect();const x=clamp((e.clientX-r.left-r.width/2)/50,-1,1),y=clamp((e.clientY-r.top-r.height/2)/50,-1,1);O.joy={x,y};kn.style.transform=`translate(${x*38}px,${y*38}px)`};
  j.addEventListener('pointerdown',e=>{id=e.pointerId;j.setPointerCapture(id);mv(e);$('ohint').hidden=true});
  j.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
  const up=()=>{id=null;O.joy={x:0,y:0};kn.style.transform=''};j.addEventListener('pointerup',up);j.addEventListener('pointercancel',up)}
