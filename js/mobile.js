/* Session 7 · version téléphone du bureau 3D : mêmes objets, mais moins de textures, de lampes et d'appels de dessin. */

/* modèles : on ne garde que la couleur (relief et métal non chargés = téléchargement et mémoire divisés) */
function liteGLTF(j){(j.materials||[]).forEach(m=>{delete m.normalTexture;delete m.occlusionTexture;const p=m.pbrMetallicRoughness=m.pbrMetallicRoughness||{};delete p.metallicRoughnessTexture;p.metallicFactor=0;p.roughnessFactor=.62})}
function shrinkTex(t,max){const im=t&&t.image;if(!im||!im.width||Math.max(im.width,im.height)<=max)return;const k=max/Math.max(im.width,im.height);
  t.image=cnv(Math.round(im.width*k),Math.round(im.height*k),(g,w,h)=>g.drawImage(im,0,0,w,h));im.close&&im.close();t.needsUpdate=true}

/* vignette et effet de peur en CSS, à la place du post-traitement plein écran */
function cssFin(){const v=document.createElement('div');v.style.cssText='position:absolute;inset:0;pointer-events:none;background:radial-gradient(75% 65% at 50% 50%,#0000 45%,#000a)';
  const f=v.cloneNode();f.style.background='radial-gradient(70% 60% at 50% 50%,#30000055,#200000dd)';f.style.opacity=0;$('oc').after(v,f);let x=0;
  return{uniforms:{t:{value:0},fear:{get value(){return x},set value(n){if(n!==x){x=n;f.style.opacity=n.toFixed(2)}}}}}}

function optimizeMobile(){const T=THREE,{sc,r}=T3,boardMap=T3.btex,mats=new Set();
  [T3.RD.cl2,T3.crtL,T3.moon].forEach(l=>l&&l.parent&&l.parent.remove(l));
  sc.traverse(o=>{if(o.isMesh)[].concat(o.material).forEach(m=>mats.add(m))});
  mats.forEach(m=>['map','emissiveMap','alphaMap'].forEach(k=>{const t=m[k];if(t&&t!==boardMap&&t!==T3.tex&&t!==T3.cltex){shrinkTex(t,k==='map'&&m.name==='metal_office_desk'?1024:t.image&&t.image.width>1400?1024:t.wrapS===T.RepeatWrapping?1024:640);t.anisotropy=Math.min(t.anisotropy,2)}}));
  /* fusion des objets immobiles : un seul dessin par matière */
  const skip=new Set([...O.hit,T3.scr,T3.CL.pled,T3.CL.glare,T3.led,T3.ponsWin,T3.ST.cross,T3.ST.lampC,T3.RD.tube,T3.RD.tube2,T3.mobS]);
  const roots=new Set([T3.C1.car,T3.C2.car,T3.card,T3.pv,T3.coat,T3.newsp,T3.fact,T3.relP,T3.envl,T3.telA.g,T3.telB.g,T3.phone,T3.mob,T3.models.clipboard,T3.models.cardboard_box_01,T3.models.portable_cassette_player,...T3.CL.days.map(d=>d[0])]);
  sc.updateMatrixWorld(true);const G={},V=new T.Vector3(),N=new T.Matrix3(),C=new T.Color();
  sc.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||skip.has(o)||Array.isArray(o.material)||o.children.length)return;let ok=o.visible;for(let a=o;a;a=a.parent)if(roots.has(a)||!a.visible)ok=false;
    const m=o.material;if(!ok||m.transparent||m.visible===false||m.isShaderMaterial||!o.geometry.attributes.normal)return;
    if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const c=V.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld),out=c.x<-4.12?1:0;
    const flat=m.isMeshStandardMaterial&&!m.isMeshPhysicalMaterial&&!m.map&&!m.alphaMap&&!m.emissive.getHex();
    const key=(flat?`f${Math.round(m.roughness*3)}|${m.metalness>.5?1:0}|${m.side}`:m.uuid)+`|${out}|${o.castShadow}`;(G[key]=G[key]||{flat,out,l:[]}).l.push(o)});
  Object.values(G).forEach(({flat,l})=>{if(l.length<2)return;let nv=0,ni=0;l.forEach(o=>{const g=o.geometry,n=g.attributes.position.count;nv+=n;ni+=g.index?g.index.count:n});
    const P=new Float32Array(nv*3),Q=new Float32Array(nv*3),U=new Float32Array(nv*2),K=flat?new Float32Array(nv*3):null,I=new Uint32Array(ni);let v=0,i=0;
    l.forEach(o=>{const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;N.getNormalMatrix(o.matrixWorld);
      for(let k=0;k<p.count;k++){V.fromBufferAttribute(p,k).applyMatrix4(o.matrixWorld).toArray(P,(v+k)*3);V.fromBufferAttribute(n,k).applyMatrix3(N).normalize().toArray(Q,(v+k)*3);if(u){U[(v+k)*2]=u.getX(k);U[(v+k)*2+1]=u.getY(k)}if(K)o.material.color.toArray(K,(v+k)*3)}
      if(g.index)for(let k=0;k<g.index.count;k++)I[i++]=v+g.index.getX(k);else for(let k=0;k<p.count;k++)I[i++]=v+k;v+=p.count});
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Q,3));g.setAttribute('uv',new T.BufferAttribute(U,2));if(K)g.setAttribute('color',new T.BufferAttribute(K,3));g.setIndex(new T.BufferAttribute(I,1));
    let m=l[0].material;if(flat){m=m.clone();m.color.set(0xffffff);m.vertexColors=true}const me=new T.Mesh(g,m);me.castShadow=l[0].castShadow;me.receiveShadow=true;sc.add(me);l.forEach(o=>o.parent.remove(o))});
  /* visée sur des boîtes : plus tolérant au doigt et bien plus léger que chaque triangle */
  const iv=new T.Matrix4(),ray=new T.Ray(),pt=new T.Vector3();O.hit.forEach(o=>{if(o.isInstancedMesh)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
    o.raycast=function(rc,out){iv.copy(this.matrixWorld).invert();ray.copy(rc.ray).applyMatrix4(iv);if(!ray.intersectBox(this.geometry.boundingBox,pt))return;pt.applyMatrix4(this.matrixWorld);const d=rc.ray.origin.distanceTo(pt);if(d<=rc.far)out.push({distance:d,point:pt.clone(),object:this})}});
  sc.traverse(o=>{if((o.isMesh||o.isSprite)&&!roots.has(o)&&!O.hit.includes(o)){o.updateMatrix();o.matrixAutoUpdate=false}});
  r.toneMappingExposure=1.4}
