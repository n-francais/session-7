/* Session 7 · décor haute qualité : rendu, lumières, mobilier détaillé. Appelé par office.js une fois les modèles chargés. */

/* ---------- Rendu : scène en HDR lissée + occlusion ambiante, puis étalonnage ---------- */
function makeScenePass(T,sc,cam){
  const RT=(o={})=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,...o}),base=RT({samples:4});
  base.depthTexture=new T.DepthTexture(4,4);base.depthTexture.type=T.UnsignedIntType;
  const a1=RT({depthBuffer:false}),a2=RT({depthBuffer:false}),V='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const U={tD:{value:base.depthTexture},ip:{value:cam.projectionMatrixInverse},px:{value:new T.Vector2()},f:{value:1}};
  const POS='uniform sampler2D tD;uniform mat4 ip;uniform vec2 px;uniform float f;varying vec2 vUv;vec3 P(vec2 u){vec4 q=ip*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.);return q.xyz/q.w;}';
  const ao=new T.ShaderMaterial({uniforms:U,vertexShader:V,depthTest:false,depthWrite:false,fragmentShader:POS+`
    void main(){vec3 p=P(vUv);if(-p.z>12.){gl_FragColor=vec4(1.);return;}
      vec3 r=P(vUv+vec2(px.x,0.))-p,l=p-P(vUv-vec2(px.x,0.)),u=P(vUv+vec2(0.,px.y))-p,d=p-P(vUv-vec2(0.,px.y));
      vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(d.z)?u:d));
      vec2 g=mod(gl_FragCoord.xy,4.);float a0=(g.x*4.+g.y)/16.*6.2832,R=.42,s=0.;
      for(int i=0;i<12;i++){float k=(float(i)+.5)/12.,a=a0+float(i)*2.4;vec2 o=vec2(cos(a),sin(a))*k*R*f/-p.z*.5;o.x*=px.x/px.y;
        vec3 v=P(vUv+o)-p;float vv=dot(v,v);s+=max(0.,dot(v,n)-.012-.002*-p.z)/(vv+.012)*smoothstep(R*R*1.6,0.,vv);}
      gl_FragColor=vec4(mix(clamp(1.-s*.075,.12,1.),1.,smoothstep(7.,12.,-p.z)));}`});
  const bl=new T.ShaderMaterial({uniforms:{tA:{value:a1.texture},...U},vertexShader:V,depthTest:false,depthWrite:false,fragmentShader:'uniform sampler2D tA;'+POS+`
    void main(){float z=P(vUv).z,s=0.,w=0.;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 u=vUv+(vec2(float(i),float(j))-1.5)*px;float k=max(.001,1.-abs(P(u).z-z)*9.);s+=texture2D(tA,u).r*k;w+=k;}gl_FragColor=vec4(s/w);}`});
  const mix=new T.ShaderMaterial({uniforms:{tC:{value:base.texture},tA:{value:a2.texture},on:{value:1}},vertexShader:V,depthTest:false,depthWrite:false,
    fragmentShader:'uniform sampler2D tC,tA;uniform float on;varying vec2 vUv;void main(){vec4 c=texture2D(tC,vUv);float a=mix(1.,texture2D(tA,vUv).r,on),l=dot(c.rgb,vec3(.3,.6,.1));gl_FragColor=vec4(c.rgb*mix(a,1.,smoothstep(.5,1.6,l)),1.);}'});
  const q=new T.FullScreenQuad(ao),p=new T.Pass();p.needsSwap=false;p.ao=true;
  p.setSize=(w,h)=>{base.setSize(w,h);const a=Math.max(1,w>>1),b=Math.max(1,h>>1);a1.setSize(a,b);a2.setSize(a,b);U.px.value.set(1/a,1/b)};
  p.render=(r,write,read)=>{r.setRenderTarget(base);r.clear();r.render(sc,cam);
    if(p.ao){U.f.value=cam.projectionMatrix.elements[5];q.material=ao;r.setRenderTarget(a1);q.render(r);q.material=bl;r.setRenderTarget(a2);q.render(r)}
    mix.uniforms.on.value=p.ao?1:0;q.material=mix;r.setRenderTarget(read);q.render(r)};
  return p}
/* étalonnage final : aberration légère, ACES, sRGB, ombres froides / lumières chaudes, vignette, grain */
const FINAL_FS=`uniform sampler2D tDiffuse;uniform float t,v,fear,ex;varying vec2 vUv;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);}
vec3 aces(vec3 c){c*=ex/.6;c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);
  return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
void main(){vec2 d=vUv-.5;float ca=.0012*length(d)+fear*.006;
  vec3 c=vec3(texture2D(tDiffuse,vUv+d*ca).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-d*ca).b);
  c=aces(c);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.94);c+=mix(vec3(-.012,.004,.014),vec3(.022,.006,-.018),smoothstep(.12,.7,l))*smoothstep(0.,.12,l);
  c*=mix(1.,smoothstep(.98,.28,length(d)*(v+fear*.4)),.78);
  c+=(h(vUv*800.)-.5)*(.026+fear*.05);
  c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*vec3(1.1,.85,.8),fear*.5);gl_FragColor=vec4(c,1.);}`;

/* ---------- Textures dessinées ---------- */
function corkCanvas(){return cnv(1024,1024,(g,w,h)=>{const r=RNG(17);g.fillStyle='#a87a4a';g.fillRect(0,0,w,h);
  const C=['#8a5c32','#c09460','#b58550','#6e4524','#d0a672','#9a6c3e'];for(let i=0;i<15000;i++){g.globalAlpha=.25+r()*.45;g.fillStyle=C[r()*6|0];const s=1.5+r()*r()*9;g.beginPath();g.ellipse(r()*w,r()*h,s,s*(.5+r()*.5),r()*3,0,7);g.fill()}
  g.globalAlpha=.6;g.fillStyle='#3a2212';for(let i=0;i<700;i++)g.fillRect(r()*w,r()*h,1+r()*3,1+r()*2);g.globalAlpha=1})}
function moonArt(){return cnv(640,960,(g,w,h)=>{g.fillStyle='#d9ceb4';g.fillRect(0,0,w,h);speck(g,w,h,7000,.12,'#5a4526');g.fillStyle='#171a24';g.fillRect(50,60,w-100,h-230);
  const r=RNG(41);g.fillStyle='#d9ceb4';for(let i=0;i<150;i++){g.globalAlpha=.3+r()*.6;g.beginPath();g.arc(60+r()*(w-120),70+r()*(h-250),.6+r()*1.7,0,7);g.fill()}g.globalAlpha=1;
  const moon=(x,y,R,p)=>{g.save();g.beginPath();g.arc(x,y,R,0,7);g.clip();g.fillStyle='#e6dcc2';g.fillRect(x-R,y-R,2*R,2*R);for(let i=0;i<R/2;i++){g.fillStyle='rgba(110,96,70,.22)';g.beginPath();g.arc(x+(r()-.5)*2*R,y+(r()-.5)*2*R,r()*R*.24,0,7);g.fill()}
    if(p){g.fillStyle='#171a24';g.beginPath();g.arc(x+p*R,y,R*1.03,0,7);g.fill()}g.restore();g.strokeStyle='rgba(217,206,180,.5)';g.lineWidth=1.5;g.beginPath();g.arc(x,y,R,0,7);g.stroke()};
  moon(w/2,340,150,0);[-1.5,-.9,-.45,0,.45,.9,1.5].forEach((p,i)=>moon(110+i*70,640,26,p||.001));
  g.strokeStyle='rgba(217,206,180,.45)';g.lineWidth=1;[178,190,214].forEach(R=>{g.beginPath();g.arc(w/2,340,R,0,7);g.stroke()});for(let i=0;i<60;i++){const a=i/60*Math.PI*2;g.beginPath();g.moveTo(w/2+Math.cos(a)*190,340+Math.sin(a)*190);g.lineTo(w/2+Math.cos(a)*(i%5?200:214),340+Math.sin(a)*(i%5?200:214));g.stroke()}
  g.fillStyle='#2a2116';g.textAlign='center';g.font='42px "Special Elite",serif';g.fillText('PHASES DE LA LUNE',w/2,h-105);g.font='22px "Special Elite",serif';g.fillText('planche VII · observatoire de nuit',w/2,h-62)})}
function nightArt(){return cnv(640,960,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#0c1622');s.addColorStop(.5,'#2c4450');s.addColorStop(.62,'#6a7a70');s.addColorStop(1,'#10150f');g.fillStyle=s;g.fillRect(0,0,w,h);const r=RNG(23);
  for(let i=0;i<2600;i++){g.globalAlpha=.07;g.strokeStyle=['#8fa6a4','#0b1118','#51686c'][r()*3|0];g.lineWidth=2+r()*7;const x=r()*w,y=r()*h*.62;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+30,y-8+r()*16,x+70,y+r()*8);g.stroke()}g.globalAlpha=1;
  g.fillStyle='#141b16';g.beginPath();g.moveTo(0,h*.64);g.quadraticCurveTo(w*.4,h*.54,w,h*.66);g.lineTo(w,h);g.lineTo(0,h);g.fill();
  g.fillStyle='#0a0d0c';g.fillRect(330,455,150,130);g.beginPath();g.moveTo(312,460);g.lineTo(405,385);g.lineTo(498,460);g.fill();g.fillRect(445,390,18,50);
  const l=g.createRadialGradient(372,510,4,372,510,110);l.addColorStop(0,'rgba(255,190,90,.75)');l.addColorStop(1,'rgba(255,170,70,0)');g.fillStyle=l;g.fillRect(250,400,240,230);g.fillStyle='#ffcf7a';g.fillRect(358,492,28,36);g.fillStyle='#0a0d0c';g.fillRect(371,492,2,36);
  const tree=(x,y,a,L,t)=>{if(t<1)return;const X=x+Math.cos(a)*L,Y=y-Math.sin(a)*L;g.strokeStyle='#070908';g.lineWidth=t;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();tree(X,Y,a+.2+r()*.4,L*.74,t*.66);tree(X,Y,a-.2-r()*.4,L*.74,t*.66)};tree(140,720,1.5,150,22);
  g.strokeStyle='rgba(150,150,120,.35)';g.lineWidth=16;g.beginPath();g.moveTo(250,h);g.quadraticCurveTo(480,760,400,590);g.stroke();for(let i=0;i<900;i++){g.globalAlpha=.16;g.strokeStyle=r()<.5?'#2c3a28':'#06090a';g.lineWidth=2;const x=r()*w,y=h*.68+r()*h*.32;g.beginPath();g.moveTo(x,y);g.lineTo(x+r()*8-4,y-14-r()*18);g.stroke()}g.globalAlpha=1})}

/* ---------- Le décor ---------- */
function upgradeOffice(){T3.elec=[T3.RD.cl2];const T=THREE,{sc,add,box,mat,ctex,reg}=T3,DY=.79,V2=(x,y)=>new T.Vector2(x,y),V3=(x,y,z)=>new T.Vector3(x,y,z),dm=new T.Object3D();
  const std=(c,r=.6,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
  const lathe=(pts,m,x,y,z,o)=>add(new T.LatheGeometry(pts.map(p=>V2(...p)),o&&o.seg||28),m,x,y,z,o);
  const tube=(pts,r,m,o={})=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V3(...p))),o.n||40,r,8,false),m,0,0,0,o);
  const inst=(geo,m,list,o={})=>{const I=new T.InstancedMesh(geo,m,list.length);list.forEach(([x,y,z,sx=1,sy=1,sz=1,ry=0,rz=0],i)=>{dm.position.set(x,y,z);dm.scale.set(sx,sy,sz);dm.rotation.set(0,ry,rz);dm.updateMatrix();I.setMatrixAt(i,dm.matrix)});dm.scale.set(1,1,1);dm.rotation.set(0,0,0);I.castShadow=o.cast!==false;I.receiveShadow=true;(o.p||sc).add(I);return I};
  const glow=ctex(glowCanvas()),halo=(c,s,x,y,z,o)=>{const p=new T.Sprite(new T.SpriteMaterial({map:glow,color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending}));p.scale.set(s,s,1);p.position.set(x,y,z);sc.add(p);T3.elec.push(p);return p};
  const brass=std(0xa88448,.3,.95),iron=std(0x2a2b2e,.45,.75),wood=mat('desk',{color:0xdcc8b4,rough:.5,ns:.6});
  const clearItem=(g)=>{g.traverse(c=>{const i=O.hit.indexOf(c);if(i>=0)O.hit.splice(i,1)})};

  /* lambris : cadres moulurés dans chaque panneau */
  {const L=[],fr=(cx,cz,w,al)=>{const y0=.2,y1=.82,t=.022,d=.016,m=(y0+y1)/2,H=y1-y0,h=w/2;
      if(al==='x')L.push([cx,y0,cz,w,t,d],[cx,y1,cz,w,t,d],[cx-h,m,cz,t,H,d],[cx+h,m,cz,t,H,d]);else L.push([cx,y0,cz,d,t,w],[cx,y1,cz,d,t,w],[cx,m,cz-h,d,H,t],[cx,m,cz+h,d,H,t])};
   for(let i=0;i<12;i++){fr(-3.39+i*.62,-2.972,.46,'x');fr(-3.39+i*.62,2.972,.46,'x')}for(let i=0;i<9;i++){fr(-3.972,-2.6+i*.65,.49,'z');if(i<6)fr(3.972,-2.6+i*.65,.49,'z')}
   inst(new T.BoxGeometry(1,1,1),mat('desk',{color:0xffffff,rough:.42,ns:.4}),L,{cast:false})}

  /* radiateur en fonte à colonnes */
  {const m=std(0xb0a894,.42,.25),C=[];for(let i=0;i<15;i++)[-3.93,-3.86].forEach(x=>C.push([x,.43,-.13+i*.088]));inst(new T.CapsuleGeometry(.021,.5,6,12),m,C);
   [.2,.66].forEach(y=>[-3.93,-3.86].forEach(x=>add(new T.CylinderGeometry(.026,.026,1.28,12),m,x,y,.49,{rx:Math.PI/2})));
   [[-.1],[1.08]].forEach(([z])=>[-3.93,-3.86].forEach(x=>add(new T.CylinderGeometry(.013,.018,.17,8),m,x,.085,z)));
   add(new T.CylinderGeometry(.016,.016,.2,12),brass,-3.895,.1,1.22);add(new T.CylinderGeometry(.03,.026,.05,14),std(0x2a2622,.5),-3.895,.24,1.22);tube([[-3.895,.2,1.12],[-3.895,.2,1.2],[-3.895,.12,1.22]],.013,brass)}

  /* rideaux de velours et tringle */
  {const vel=mat('fabric',{color:0xc4605c,rough:1});vel.side=T.DoubleSide;const cur=(zc,w,seed)=>{const g=new T.PlaneGeometry(w,2.28,MOBILE?48:72,MOBILE?6:16),p=g.attributes.position;
      for(let i=0;i<p.count;i++){const u=p.getX(i)/w+.5,v=.5-p.getY(i)/2.28,k=1+.12*Math.sin(v*3+seed);p.setXYZ(i,(p.getX(i)+.012*Math.sin(v*5+u*9+seed))*k,p.getY(i),(.034+.03*v)*Math.sin(u*Math.PI*2*6.5+seed+Math.sin(v*2.2+seed)*.7)+.012*Math.sin(u*23+v*4))}
      g.computeVertexNormals();add(g,vel,-3.8,1.27,zc,{ry:Math.PI/2})};cur(-.8,.56,1);cur(1.8,.56,4);
   add(new T.CylinderGeometry(.014,.014,3.3,14),brass,-3.8,2.44,.5,{rx:Math.PI/2});[-1.17,2.17].forEach(z=>add(new T.SphereGeometry(.032,16,12),brass,-3.8,2.44,z));[-.45,1.45].forEach(z=>box(.2,.02,.02,brass,-3.9,2.44,z));
   for(let i=0;i<9;i++)[-1.05+i*.062,1.55+i*.062].forEach(z=>add(new T.TorusGeometry(.021,.004,6,14),brass,-3.8,2.43,z,{cast:false}))}

  /* faisceau de lumière qui traverse les stores */
  {const st=ctex(cnv(128,256,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.filter='blur(2px)';for(let y=26;y<h-20;y+=11){const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#000');gr.addColorStop(.2,'#fff');gr.addColorStop(.48,'#fff');gr.addColorStop(.5,'#222');gr.addColorStop(.52,'#fff');gr.addColorStop(.8,'#fff');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,y,w,5)}}));
   T3.shaft=[];const n=MOBILE?3:16;for(let i=0;i<n;i++){const k=(i+.5)/n*.52;const m=new T.MeshBasicMaterial({map:st,color:0xffa55a,transparent:true,opacity:.034*(1-i/n)*16/n,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});add(new T.PlaneGeometry(1.8,1.1),m,-3.85+6*k,1.55-3.4*k,.5-1.8*k,{ry:Math.PI/2,cast:false}).receiveShadow=false;m.userData.o=m.opacity;T3.shaft.push(m)}}

  /* écran cathodique bombé, cadre intérieur, boutons */
  {const bulge=(z)=>{const g=new T.PlaneGeometry(.44,.33,24,18),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/.22,y=p.getY(i)/.165;p.setZ(i,z+.016*(1-x*x*.5-y*y*.5))}g.computeVertexNormals();return g};
   T3.scr.geometry=bulge(-.006);if(T3.CL.glare){T3.CL.glare.geometry=bulge(-.006);T3.CL.glare.material.opacity=.3}
   const rr=(s,w,h,r)=>{s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);return s};
   const s=rr(new T.Shape(),.24,.186,.03);s.holes.push(rr(new T.Path(),.207,.153,.028));reg('pc',add(new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:2}),std(0x2a2824,.5),-1,DY+.297,-2.527,{cast:false}));
   const p=std(0x9c937e,.6);[.02,.055,.09].forEach(x=>add(new T.CylinderGeometry(.008,.008,.012,14),p,-1+x,DY+.083,-2.52,{rx:Math.PI/2,cast:false}));box(.03,.014,.012,p,-.84,DY+.083,-2.52,{cast:false});
   T3.elec.push(add(new T.SphereGeometry(.0035,8,6),new T.MeshBasicMaterial({color:0x40ff70}),-.81,DY+.083,-2.522,{cast:false}).material);for(let i=0;i<9;i++)box(.3,.004,.006,std(0x2a2720,.8),-1,DY+.52-i*.0001,-2.66-i*.02,{cast:false});
   add(new T.CylinderGeometry(.09,.13,.05,28),std(0xa79e87,.6),-1,DY+.045,-2.68)}

  /* téléphone à touches, combiné et cordon spirale */
  {const ph=T3.phone,led=T3.led;clearItem(ph);[...ph.children].forEach(c=>c!==led&&ph.remove(c));const bk=std(0x3d362d,.28,0,{envMapIntensity:.8}),s=new T.Shape();[[0,0],[.19,0],[.19,.03],[.07,.075],[0,.08]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));
   add(new T.ExtrudeGeometry(s,{depth:.19,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:3}),bk,.095,0,-.09,{p:ph,ry:-Math.PI/2});
   const K=[];for(let r=0;r<4;r++)for(let c=0;c<3;c++)K.push([-.022+c*.028,.066-r*.0083,.005+r*.021]);inst(new T.BoxGeometry(.02,.009,.014),std(0xcfc6b0,.5),K,{p:ph,cast:false});
   const hs=new T.Group();hs.position.set(0,.105,-.055);ph.add(hs);const hc=new T.CatmullRomCurve3([[-.095,-.004,0],[-.06,.018,0],[0,.024,0],[.06,.018,0],[.095,-.004,0]].map(p=>V3(...p)));add(new T.TubeGeometry(hc,24,.014,10,false),bk,0,0,0,{p:hs});[-.09,.09].forEach(x=>add(new T.CylinderGeometry(.026,.03,.034,20),bk,x,-.01,0,{p:hs}));
   const cp=[];for(let i=0;i<=220;i++){const t=i/220,a=t*Math.PI*2*18,b=Math.sin(t*Math.PI);cp.push(V3(-.1-b*.05+Math.cos(a)*.006,.085*(1-t)*(1-t)+.012+Math.sin(a)*.006,-.05+t*.12))}add(new T.TubeGeometry(new T.CatmullRomCurve3(cp),440,.0018,5,false),bk,0,0,0,{p:ph});
   led.position.set(.075,.056,.03);reg('fixe',ph)}

  /* portemanteau : ton manteau et un chapeau */
  {const c=T3.coat;c.position.set(.32,0,2.62);c.rotation.y=Math.PI+.25;BLOCK.push([.08,.56,2.38,3]);
   const wd=std(0x3a2416,.4);lathe([[0,0],[.2,0],[.2,.02],[.06,.05],[.028,.1],[.024,.9],[.032,.93],[.024,.96],[.02,1.72],[.034,1.75],[.02,1.8],[0,1.83]],wd,0,0,0,{p:c,seg:24});
   for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.3;add(new T.TubeGeometry(new T.QuadraticBezierCurve3(V3(0,1.66,0),V3(Math.cos(a)*.13,1.6,Math.sin(a)*.13),V3(Math.cos(a)*.15,1.74,Math.sin(a)*.15)),12,.01,8),wd,0,0,0,{p:c});add(new T.SphereGeometry(.015,10,8),wd,Math.cos(a)*.15,1.745,Math.sin(a)*.15,{p:c})}
   const cm=mat('fabric',{color:0xd0d4de,rough:1});cm.side=T.DoubleSide;
   const cloth=(f,nu,nv)=>{const g=new T.PlaneGeometry(1,1,nu,nv),p=g.attributes.position;for(let i=0;i<p.count;i++){const r=f(p.getX(i)+.5,.5-p.getY(i));p.setXYZ(i,...r)}g.computeVertexNormals();return g};
   const sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
   add(cloth((u,v)=>{const a=u*Math.PI*2+Math.PI/2,sh=sm(0,.1,v),w=.055+.155*sh+.05*v,d=.05+.05*sh+.045*v,f=1+(.05+.1*v)*Math.sin(a*6+Math.sin(v*4)*.6)*sm(.15,.7,v);return[Math.cos(a)*w*f,1.62-v*1.02-.05*sh*Math.abs(Math.cos(a)),Math.sin(a)*d*f+.1]},MOBILE?60:120,MOBILE?16:40),cm,0,0,0,{p:c});
   [-1,1].forEach(s=>add(cloth((u,v)=>{const a=u*Math.PI*2,r=.062-.014*v,w=.006*Math.sin(v*26+a*2);return[s*(.185+.075*sm(0,.25,v)+.02*v)+Math.cos(a)*(r+w)*(.55+.45*sm(0,.15,v)),1.545-v*.66+.02*Math.cos(a)*s*-1,.1+Math.sin(a)*(r+w)+.045*v*v]},24,30),cm,0,0,0,{p:c}));
   box(.006,.92,.006,std(0x0c0d10,.9),.012,1.06,.252,{p:c,rx:-.035,cast:false});
   lathe([[.062,0],[.075,.05],[.07,.055],[.058,.005]],cm,0,1.575,.1,{p:c});[.95,1.08,1.2].forEach(y=>add(new T.CylinderGeometry(.012,.012,.006,14),std(0x14110e,.35),.045,y,.26-(y-1)*.05,{p:c,rx:Math.PI/2}));
   const ft=std(0x25211d,.95);const hat=lathe([[0,.1],[.05,.106],[.085,.096],[.092,.07],[.097,.005],[.15,-.002],[.165,.008],[.15,-.006],[.095,-.004]],ft,0,1.8,0,{p:c,seg:36});ft.side=T.DoubleSide;hat.scale.z=1.14;hat.rotation.set(.12,.4,.09);add(new T.CylinderGeometry(.0985,.0995,.026,36,1,true),std(0x0b0a09,.5),0,1.822,0,{p:c,rz:.09});
   reg('manteau',c)}

  /* lampadaire de lecture derrière le fauteuil */
  {const g=new T.Group();g.position.set(3.32,0,2.7);sc.add(g);lathe([[0,0],[.15,0],[.15,.014],[.05,.035],[.016,.06],[.011,.1],[.011,1.5],[0,1.5]],brass,0,0,0,{p:g});
   const sh=new T.MeshStandardMaterial({color:0xd8b98a,emissive:0xff9a45,emissiveIntensity:.55,roughness:.9,side:T.DoubleSide});add(new T.CylinderGeometry(.12,.21,.26,40,1,true),sh,0,1.6,0,{p:g,cast:false});[[.12,1.73],[.21,1.47]].forEach(([r,y])=>add(new T.TorusGeometry(r,.005,8,40),std(0x5a3a1c,.7),0,y,0,{p:g,rx:Math.PI/2,cast:false}));
   T3.elec.push(add(new T.SphereGeometry(.04,14,10),new T.MeshBasicMaterial({color:new T.Color(3,2,1)}),0,1.58,0,{p:g,cast:false}).material);tube([[.03,1.52,0],[.035,1.42,0],[.03,1.32,0]].map(([x,y,z])=>[3.32+x,y,2.7+z]),.0015,brass,{n:8});
   const l=new T.PointLight(0xff9d52,.85,5.2,1.7);l.position.set(3.2,1.55,2.55);sc.add(l);T3.lampF=l;T3.elec.push(l,sh);halo(0xff9a45,1.3,3.32,1.58,2.7,.2)}

  /* lampe de bureau : ampoule visible et cône de lumière */
  T3.models.desk_lamp_arm_01&&T3.models.desk_lamp_arm_01.traverse(c=>{if(c.isMesh&&/_light$/.test(c.material.name)){c.material=new T.MeshBasicMaterial({color:new T.Color(4.5,3,1.5)});T3.elec.push(c.material);c.castShadow=false}});halo(0xffa850,.6,...T3.lampHead,.3);

  /* classeurs d'archives sur les armoires */
  {const lab=ctex(cnv(128,512,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#d9cfb6';g.fillRect(22,60,w-44,190);g.fillStyle='#2b241a';g.font='26px "Special Elite",monospace';g.textAlign='center';g.fillText('BN',w/2,100);g.fillRect(34,116,w-68,2);for(let i=0;i<4;i++)g.fillRect(36,140+i*24,w-72-(i%2)*18,5);g.strokeStyle='#777';g.lineWidth=7;g.beginPath();g.arc(w/2,400,22,0,7);g.stroke();g.fillStyle='#191919';g.beginPath();g.arc(w/2,400,17,0,7);g.fill()}));
   const side=std(0xffffff,.75),spine=std(0xffffff,.65,0,{map:lab}),pg=std(0xd8d0ba,.95),geo=new T.BoxGeometry(1,1,1),COL=[0x2c3a34,0x5a2420,0x23304a,0x3a3530,0x6a5230,0x1e1f22,0x4a4f48],R=RNG(311);
   sc.children.filter(m=>m.name==='drawer_cabinet').forEach((m,ci)=>{m.updateMatrixWorld(true);const b=new T.Box3().setFromObject(m),c=b.getCenter(V3(0,0,0)),ray=new T.Raycaster(V3(c.x+.02,b.max.y+.2,c.z+.02),V3(0,-1,0)),ys=[];ray.intersectObject(m,true).forEach(h=>{const y=h.point.y;if(y>.9&&y<b.max.y-.12&&!ys.some(v=>Math.abs(v-y)<.12))ys.push(y)});
     const g=new T.Group();g.position.set(c.x,0,c.z);g.rotation.y=m.rotation.y;sc.add(g);const L=[],cols=[];
     ys.forEach((y,si)=>{let x=-.49;const end=si%2?.1:.47;while(x<end){const w=.045+R()*.035,h=.26+R()*.05;if(R()<.1){x+=.05;continue}L.push([x+w/2,y+h/2,.02+R()*.03,w-.003,h,.26,0,R()<.12?-.12:0]);cols.push(COL[R()*7|0]);x+=w}});
     if(L.length){const I=inst(geo,[side,side,pg,side,spine,side],L,{p:g});cols.forEach((k,i)=>I.setColorAt(i,new T.Color(k)))}T3.arch=(T3.arch||[]).concat(ys)})}

  /* tableaux au mur : vraies illustrations sous verre */
  {const fr=(tx,x,z,ry)=>{add(new T.PlaneGeometry(.5,.75),std(0xffffff,.35,0,{map:ctex(tx)}),x,1.55,z,{ry,cast:false})};const F=sc.children.filter(m=>m.name==='hanging_picture_frame_01');F.forEach(m=>m.traverse(c=>{if(c.isMesh)c.castShadow=false}));
   F.forEach((m,i)=>{const b=new T.Box3().setFromObject(m),c=b.getCenter(V3(0,0,0));const s=i?-1:1;const p=add(new T.PlaneGeometry((b.max.x-b.min.x)*.9,(b.max.y-b.min.y)*.93),std(0xffffff,.3,0,{map:ctex(i?nightArt():moonArt()),envMapIntensity:.6}),c.x,c.y,s>0?b.max.z+.004:b.min.z-.004,{ry:s>0?0:Math.PI,cast:false})})}

  /* porte à panneaux, plaque, poignée à béquille */
  {const dw=mat('desk',{color:0xffffff,rough:.45,ns:.5});const P=[];[[.62,.62],[1.55,.8]].forEach(([y,h])=>[1.27,1.73].forEach(z=>{const w=.34,t=.03;P.push([3.945,y-h/2,z,.022,t,w+t],[3.945,y+h/2,z,.022,t,w+t],[3.945,y,z-w/2,.022,h,t],[3.945,y,z+w/2,.022,h,t])}));reg('door',inst(new T.BoxGeometry(1,1,1),dw,P));
   box(.008,.2,.05,brass,3.944,1.02,1.08);add(new T.CylinderGeometry(.01,.01,.05,12),brass,3.92,1.05,1.08,{rz:Math.PI/2});add(new T.CapsuleGeometry(.0095,.1,4,10),brass,3.9,1.05,1.13,{rx:Math.PI/2});add(new T.CylinderGeometry(.007,.007,.004,10),std(0x050505,1),3.938,.96,1.08,{rz:Math.PI/2,cast:false});
   [.35,1.05,1.8].forEach(y=>add(new T.CylinderGeometry(.009,.009,.09,10),brass,3.945,y,2.0))}

  /* corbeille en grillage, gouttes qui glissent sur la vitre */
  T3.glass.forEach(m=>{m.map.wrapS=m.map.wrapT=T.RepeatWrapping});

  /* reflets et lumière indirecte captés dans la pièce elle-même */
  T3.capture=()=>{const hide=[T3.dust,T3.rain];hide.forEach(o=>o.visible=false);sc.environment=null;const rt=new T.WebGLCubeRenderTarget(MOBILE?64:128,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),cc=new T.CubeCamera(.05,60,rt);cc.position.set(.2,1.45,.1);
    T3.r.shadowMap.needsUpdate=true;cc.update(T3.r,sc);const pm=new T.PMREMGenerator(T3.r),e=pm.fromCubemap(rt.texture).texture;if(T3.env)T3.env.dispose();T3.env=sc.environment=e;pm.dispose();rt.dispose();hide.forEach(o=>o.visible=true);T3.r.shadowMap.needsUpdate=true};
  const seen=new Set();sc.traverse(o=>{if(o.isMesh)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.envMapIntensity!==undefined&&!seen.has(m)){seen.add(m);m.envMapIntensity=.55+m.envMapIntensity*1.5}})})}
