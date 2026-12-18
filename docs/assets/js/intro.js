/* Opening animation: the Wikispeedia globe spins, then explodes and its tiles fly away to reveal the page.
   (Brought back from the first version of the site; it now plays on its own layer over the page.) */
(()=>{
const layer=document.getElementById('introLayer');if(!layer)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(reduce||scrollY>40||location.hash&&location.hash!=='#top'){layer.remove();return}

/* the layer over the page (in _layouts/default.html, so it hides the page from the first moment) */
const cv=document.createElement('canvas');layer.appendChild(cv);
document.documentElement.style.overflow='hidden';
const ctx=cv.getContext('2d');

/* ---------- globe tiles ---------- */
const D=Math.PI/180, GL=['W','Ω','Я','世','ع','क','α','ñ','ß','ת','한','ก','Ж','ψ'];
const tiles=[];{let n=0;for(let b=0;b<5;b++){const la0=-90+36*b,off=(b%2)*.5;for(let k=0;k<10;k++){if(b===3&&k===2){n++;continue}tiles.push({la0,la1:la0+36,lo0:(k+off)*36,lo1:(k+off+1)*36,g:(n%2===0)?GL[(n>>1)%GL.length]:'',r1:Math.random(),r2:Math.random(),r3:Math.random()});n++}}}
tiles.forEach(t=>{const lm=(t.la0+t.la1)/2,dl=2.6/Math.max(.4,Math.cos(lm*D)),dp=2.2,pts=[];
 const A=t.la0+dp,B=t.la1-dp,L0=t.lo0+dl,L1=t.lo1-dl;
 for(let i=0;i<4;i++)pts.push([A,L0+(L1-L0)*i/4]);for(let i=0;i<3;i++)pts.push([A+(B-A)*i/3,L1]);for(let i=0;i<4;i++)pts.push([B,L1-(L1-L0)*i/4]);for(let i=0;i<3;i++)pts.push([B-(B-A)*i/3,L0]);
 t.v=pts.map(([la,lo])=>[Math.cos(la*D)*Math.sin(lo*D),Math.sin(la*D),Math.cos(la*D)*Math.cos(lo*D)]);
 const oc=(t.lo0+t.lo1)/2;t.c=[Math.cos(lm*D)*Math.sin(oc*D),Math.sin(lm*D),Math.cos(lm*D)*Math.cos(oc*D)];});
const TILT=.38,ct=Math.cos(TILT),st=Math.sin(TILT),Lg=[-.4,.5,.75];
function rot(v,th){const c=Math.cos(th),s=Math.sin(th);let x=v[0]*c+v[2]*s,z=-v[0]*s+v[2]*c,y=v[1];return[x,y*ct-z*st,y*st+z*ct]}
function shade(n,back){const l=Math.max(0,n[0]*Lg[0]+n[1]*Lg[1]+n[2]*Lg[2]);let v=118+127*(.15+.85*l);if(back)v*=.62;v=Math.round(v);return`rgb(${v},${v+3},${v-1})`}
function drawTile(pts,col,glyph,fs,gx,gy){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=col;ctx.fill();
 if(glyph){ctx.fillStyle='rgba(19,80,41,.85)';ctx.font=`600 ${fs}px "WikiSerif","Libertinus Serif",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(glyph,gx,gy)}}
/* draw the globe at rotation th, exploded by e in [0,1]; returns the tiles' positions */
function globe(cx,cy,R,th,e,alpha,snapshot){
 const recs=[];
 tiles.forEach(t=>{const rc=rot(t.c,th);const s=1+e*(.3+.5*t.r1);const dx=rc[0]*R*(s-1),dy=-rc[1]*R*(s-1),dz=rc[2]+(s-1)*rc[2];
  const back=rc[2]<-.28;if(back&&e<.02)return;
  const pts=t.v.map(v=>{const r=rot(v,th);return[cx+r[0]*R+dx,cy-r[1]*R+dy]});
  let mx=0,my=0;pts.forEach(p=>{mx+=p[0];my+=p[1]});mx/=pts.length;my/=pts.length;
  const sp=e*e*(t.r2*2-1)*2.4,cs=Math.cos(sp),sn=Math.sin(sp);
  const rel=pts.map(p=>{const x=p[0]-mx,y=p[1]-my;return[x*cs-y*sn,x*sn+y*cs]});
  recs.push({t,z:dz,mx,my,rel,col:shade(rc,back),back,g:t.g,vis:Math.max(.0001,rc[2])});});
 recs.sort((a,b)=>a.z-b.z);
 if(!snapshot)recs.forEach(r=>{ctx.globalAlpha=alpha*(r.back?Math.min(1,e*3):1);drawTile(r.rel.map(p=>[p[0]+r.mx,p[1]+r.my]),r.col,r.g&&!r.back?r.g:'',R*.17*(.4+.6*r.vis),r.mx,r.my);});
 ctx.globalAlpha=1;return recs}

/* ---------- the animation ---------- */
const cl=(a,b,c)=>Math.max(b,Math.min(c,a));
function finish(){layer.remove();document.documentElement.style.overflow=''}
function play(){
 const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 const cx=W/2,cy=H*.46,R=Math.min(W,H)*.40;
 const T_ROT=1300,T_EXP=750,T_END=T_ROT+T_EXP,T_FLY=1500;
 const thetaAt=t=>{const q=Math.min(t,T_END)/1000;return .4+1.0*q+1.9*q*q};
 const eAt=t=>t<T_ROT?0:Math.pow(cl((t-T_ROT)/T_EXP,0,1),2);
 const snap=t=>globe(cx,cy,R,thetaAt(t),eAt(t),1,true);
 let recs=null,t0=null;
 function frame(ts){if(t0===null)t0=ts;const t=ts-t0;ctx.clearRect(0,0,W,H);
  if(t<T_END){ /* spin, then start to burst */
   const e=eAt(t),fade=cl(t/500,0,1);
   ctx.globalAlpha=.18*fade;const g=ctx.createRadialGradient(cx,cy,R*.6,cx,cy,R*1.5);g.addColorStop(0,'#e8c15a');g.addColorStop(1,'rgba(232,193,90,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
   if(e<.35){ctx.globalAlpha=fade*(1-e/.35);ctx.fillStyle='#0f3d21';ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();ctx.globalAlpha=1}
   globe(cx,cy,R,thetaAt(t),e,fade);
   requestAnimationFrame(frame);return}
  if(!recs){ /* explosion: every tile keeps its speed and flies out of the screen */
   recs=snap(T_END);const prev=new Map();snap(T_END-16).forEach(r=>prev.set(r.t,r));
   recs.forEach(r=>{const q=prev.get(r.t)||r;r.vx=(r.mx-q.mx)/16;r.vy=(r.my-q.my)/16;
    let dx=r.mx-cx,dy=r.my-cy;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
    const dist=Math.max(W,H)*(.7+Math.random()*.6);r.ax=dx*2*dist/(T_FLY*T_FLY);r.ay=dy*2*dist/(T_FLY*T_FLY);
    r.w0=2*(r.t.r2*2-1)*2.4*(2/T_EXP);r.life=T_FLY*(.85+Math.random()*.3);r.sT=1+Math.random()*.9});
   layer.classList.add('open'); /* the dark background fades and the page appears behind the flying tiles */
  }
  const tf=t-T_END;let done=true;
  recs.forEach(r=>{const q=tf/r.life;if(q<1)done=false;
   const x=r.mx+r.vx*tf+.5*r.ax*tf*tf,y=r.my+r.vy*tf+.5*r.ay*tf*tf;const sc=1+(r.sT-1)*cl(q,0,1),a=q<.55?1:1-(q-.55)/.45,rt=r.w0*tf;
   if(a<=0)return;ctx.globalAlpha=a;const cs=Math.cos(rt)*sc,sn=Math.sin(rt)*sc;
   drawTile(r.rel.map(p=>[x+p[0]*cs-p[1]*sn,y+p[0]*sn+p[1]*cs]),r.col,r.g&&!r.back&&q<.3?r.g:'',R*.17*sc,x,y)});
  ctx.globalAlpha=1;
  if(done){finish();return}
  requestAnimationFrame(frame)}
 requestAnimationFrame(frame)}
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(play,250));
setTimeout(()=>{if(layer.isConnected)finish()},8000); /* safety: never keep the page locked */
})();
