/* ---------- helpers ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const C={maroon:'#135029',gold:'#e3b23c',blue:'#2a62a8',orange:'#135029',green:'#2f8f6b',grey:'#8a8590'};
const RAMP=['#c9dcf0','#8db4de','#4a86c5','#1f4e8c'];
const tt=$('#tt');
function tip(el,html){el.addEventListener('mousemove',e=>{tt.style.display='block';tt.innerHTML=html;tt.style.left=Math.min(e.clientX+14,innerWidth-270)+'px';tt.style.top=e.clientY+14+'px'});el.addEventListener('mouseleave',()=>tt.style.display='none')}
function svg(w,h,inner){return `<svg viewBox="0 0 ${w} ${h}" role="img">${inner}</svg>`}
function bindTips(root){$$(root+' [data-t]').forEach(e=>tip(e,e.dataset.t))}
function chips(sel,cb){$$(sel+' .chip').forEach(b=>b.onclick=()=>{$$(sel+' .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');cb(b.dataset.m)})}
const clamp=(a,b,c)=>Math.max(b,Math.min(c,a));
/* data of the route finder, skill, Countries chart and route browser (results_p3.ipynb) */
const NEW={"transit":[["Geography",20.7,28.0],["Science",22.5,19.2],["Countries",2.0,15.6],["History",11.0,8.6],["Everyday life",7.6,6.5],["People",12.7,5.4],["Citizenship",4.5,5.2],["Language and literature",4.0,3.1],["Religion",2.5,2.5],["Design and Technology",5.0,1.9],["Business Studies",1.8,1.2],["IT",1.7,1.0],["Music",2.1,0.8],["Mathematics",0.9,0.6],["Art",0.8,0.4]],"skill":[[-24.4,-2.7,-5.5,0.2,228],[-4.9,4.0,1.2,6.8,227],[6.2,5.9,3.4,8.4,227],[17.6,9.1,6.4,11.7,227],[35.2,13.8,10.9,16.7,227]],"cards":[{"k":"an element or chemical","kind":"Chemistry","games":818,"pages":[{"page":"Periodic table","lists":69,"gap":23.9,"lo":19.3,"hi":28.5,"opened":192,"reach":19,"easy":false,"route":"Iron → Chemical element → Periodic table","from_":"Chemical element, Chemistry, Hydrogen"},{"page":"Gold","lists":19,"gap":17.3,"lo":4.1,"hi":30.5,"opened":30,"reach":65,"easy":true,"route":null,"from_":"Africa, Alchemy, Periodic table"}]},{"k":"physics or space","kind":"Physics","games":1088,"pages":[{"page":"Solar System","lists":19,"gap":12.7,"lo":6.3,"hi":19.2,"opened":185,"reach":34,"easy":false,"route":"Moon → Solar System","from_":"Earth, Asteroid, Moon"},{"page":"Jupiter","lists":16,"gap":24.8,"lo":5.1,"hi":44.6,"opened":10,"reach":18,"easy":false,"route":"Sun → Jupiter","from_":"Asteroid, Solar System, Planet"},{"page":"Physics","lists":27,"gap":11.4,"lo":2.7,"hi":20.1,"opened":69,"reach":42,"easy":false,"route":"Science → Physics","from_":"Science, Gravitation, Chemistry"}]},{"k":"a maths topic","kind":"Mathematics","games":193,"pages":[{"page":"Mathematics","lists":53,"gap":21.3,"lo":8.2,"hi":34.4,"opened":93,"reach":57,"easy":true,"route":null,"from_":"Science, Brain, Arithmetic"}]},{"k":"an African place","kind":"African Geography","games":304,"pages":[{"page":"Africa","lists":85,"gap":21.7,"lo":13.2,"hi":30.2,"opened":140,"reach":86,"easy":true,"route":null,"from_":"Europe, North Africa, India"}]},{"k":"a Latin-American place","kind":"Central and South American Geography","games":239,"pages":[{"page":"Spanish language","lists":39,"gap":28.4,"lo":20.4,"hi":36.4,"opened":13,"reach":83,"easy":true,"route":null,"from_":"Latin, Spain, Language"},{"page":"Brazil","lists":29,"gap":20.1,"lo":6.7,"hi":33.5,"opened":27,"reach":80,"easy":true,"route":null,"from_":"Theatre, South America, Atlantic Ocean"},{"page":"South America","lists":57,"gap":22.2,"lo":12.3,"hi":32.0,"opened":62,"reach":76,"easy":true,"route":null,"from_":"North America, Earth, Brazil"},{"page":"North America","lists":46,"gap":15.3,"lo":5.3,"hi":25.4,"opened":38,"reach":87,"easy":true,"route":null,"from_":"United States, Earth, Continent"}]},{"k":"an Asian place","kind":"Geography of Asia","games":303,"pages":[{"page":"Asia","lists":49,"gap":18.9,"lo":10.7,"hi":27.0,"opened":67,"reach":84,"easy":true,"route":null,"from_":"Europe, Earth, Africa"}]},{"k":"a country","kind":"Countries","games":197,"pages":[{"page":"Middle East","lists":27,"gap":22.8,"lo":14.0,"hi":31.6,"opened":12,"reach":84,"easy":true,"route":null,"from_":"Egypt, Asia, Arabic language"}]},{"k":"weather or climate","kind":"Climate and the Weather","games":217,"pages":[{"page":"Global warming","lists":24,"gap":20.8,"lo":6.3,"hi":35.2,"opened":22,"reach":40,"easy":false,"route":"Earth → Global warming","from_":"Climate, Greenhouse effect, Fossil fuel"},{"page":"Weather","lists":41,"gap":19.8,"lo":4.6,"hi":34.9,"opened":18,"reach":23,"easy":false,"route":"Climate → Weather","from_":"Climate, Temperate, Meteorology"}]},{"k":"a US president","kind":"USA Presidents","games":152,"pages":[{"page":"President of the United States","lists":100,"gap":12.6,"lo":2.2,"hi":22.9,"opened":77,"reach":55,"easy":true,"route":null,"from_":"United States, Washington, D.C., George W. Bush"}]},{"k":"a food or plant","kind":"Food and agriculture","games":1662,"pages":[{"page":"Fruit","lists":26,"gap":22.9,"lo":13.4,"hi":32.4,"opened":128,"reach":41,"easy":false,"route":"Agriculture → Fruit","from_":"Agriculture, Apple, Plant"},{"page":"Bread","lists":23,"gap":19.3,"lo":3.3,"hi":35.3,"opened":11,"reach":11,"easy":false,"route":"Wheat → Bread","from_":"Wheat, Yeast, Cereal"},{"page":"Agriculture","lists":19,"gap":5.3,"lo":1.9,"hi":8.7,"opened":444,"reach":84,"easy":true,"route":null,"from_":"Mexico, United States, Scotland"}]},{"k":"a video game","kind":"Computer and Video games","games":165,"pages":[{"page":"Nintendo","lists":53,"gap":31.2,"lo":14.5,"hi":47.9,"opened":25,"reach":18,"easy":false,"route":"Japan → Nintendo","from_":"Japan, Computer and video games, Nintendo Entertainment System"}]}],"listed":[93,88,87,68,57],"prof":{"1":[3.24,4.99,5.11,5.15,5.11,4.6],"2":[3.03,4.86,4.9,4.79,4.54,3.61],"3":[3.05,5.22,5.07,4.86,4.44,2.75],"4":[2.91,5.12,4.91,4.61,4.06,1.98],"5":[2.79,5.11,4.92,4.5,3.38,1.25]},"show":{"1":[[["Invertebrate",37],["Mammal",199],["Human",165],["Culture",97]],[["New Caledonia",24],["Pacific Ocean",185],["Indian Ocean",119],["Saudi Arabia",110]],[["Voting",13],["Democracy",153],["Nazi Germany",140],["Berlin",138]],[["Virus",34],["Ottoman Empire",164],["Austria",232],["Nazism",122],["Adolf Hitler",109]],[["Banana",42],["Buddhism",144],["Religion",168],["Christianity",343],["Jesus",116]],[["Cat",31],["Color",157],["Human",165],["Science",135],["Technology",70],["Computer",87]]],"2":[[["Heliocentrism",17],["Physics",128],["Chemistry",81],["Periodic table",110],["Arsenic",34]],[["Congo River",26],["Copper",156],["Periodic table",110],["Selenium",23]],[["Babylonia",33],["Ancient Egypt",124],["Archaeology",77],["Paleontology",29]],[["Jorge Luis Borges",16],["Argentina",189],["Antarctica",104],["Penguin",26]],[["Organization",14],["Human",165],["Mammal",199],["Dinosaur",98],["Cretaceous",85],["Jurassic",47]],[["Stratford-upon-Avon",7],["Aluminium",107],["Chemical element",138],["Periodic table",110],["Krypton",30]]],"3":[[["Cryptography",20],["Pakistan",189],["Afghanistan",143],["Morphine",11]],[["Pyramid",15],["Earth",269],["Plant",185],["Seed",72],["Bean",17]],[["Stone Age",23],["Copper",156],["Chemical element",138],["Periodic table",110],["Plutonium",37]],[["Amazon River",20],["Atlantic Ocean",250],["Great Britain",180],["Roman Britain",31],["Hadrian's Wall",14]],[["Dorset",32],["Philosophy",190],["Religion",168],["Agnosticism",12]],[["Pea",19],["Latin",443],["Science",135],["Chemistry",81],["Periodic table",110],["Rhodium",13]]],"4":[[["Acceleration",20],["Physics",128],["Chemistry",81],["Salt",76],["Potassium",71],["Potassium iodide",6]],[["Archimedes",13],["Philosophy",190],["Biology",85],["Charles Darwin",56],["Galápagos Islands",10]],[["Minoan civilization",17],["Gold",179],["Periodic table",110],["Einsteinium",9]],[["Ant",27],["Earth",269],["Antarctica",104],["Snow",59],["Avalanche",10]],[["Fox",22],["Sanskrit",100],["Vietnam",146],["Cambodia",85],["Angkor Wat",5]],[["Oat",11],["Nitrogen",109],["Periodic table",110],["Fermium",7]]],"5":[[["Goose",18],["Bird",237],["Insect",105],["Bee",25],["Honey bee",1]],[["Set",12],["Mathematics",151],["Science",135],["Chemistry",81],["Periodic table",110],["Nickel",51],["Raney nickel",1]],[["Mammoth",13],["Mammal",199],["Human",165],["Literature",80],["Novel",77],["Pride and Prejudice",3]],[["Euclidean geometry",13],["Gravitation",114],["Mineral",121],["Diamond",68],["Volcanic pipe",2]],[["Milk",41],["Water",191],["Hydrogen",155],["Quantum mechanics",62],["Neutron",120],["Electric charge",42],["Isospin",2]],[["Code of Hammurabi",8],["Slavery",118],["American Civil War",145],["Mississippi River",57],["Mark Twain",33],["Mark Twain House",1]]]}};





/* ---------- players, team ---------- */
(()=>{const skin=['#f1c9a5','#e0ac7b','#b57a52','#f3d3b0','#f1c9a5'],hair=['#2a2230','#6b3b1e','#1d1d1d','#d9b44a','#8b4a22'],num=[8,23,10,6,15];let h='';
 num.forEach((n,i)=>{const x=210+i*84;h+=`<g class="pl" data-t="Player #${n}: ready!"><circle cx="${x}" cy="225" r="21" fill="${skin[i]}"/><path d="M${x-21} 222c3-22 39-22 42 0-8-8-34-8-42 0z" fill="${hair[i]}"/><circle cx="${x-7}" cy="228" r="2" fill="#222"/><circle cx="${x+7}" cy="228" r="2" fill="#222"/><path d="M${x-6} 236q6 5 12 0" stroke="#222" fill="none"/><rect x="${x-24}" y="246" width="48" height="40" rx="9" fill="#135029"/><text x="${x}" y="274" text-anchor="middle" font-size="20" fill="#fff"  font-weight="bold">${n}</text><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="${2+i*.3}s" repeatCount="indefinite"/></g>`});
 $('#players').innerHTML=h;bindTips('#players')})();

/* ---------- generic bar chart ---------- */
function barChart(sel,{labels,series,colors,ymax=100,h=300,w=760,unit='%',names,ci}){
  const L=50,B=h-50,T=20,R=w-10,n=labels.length,gw=(R-L)/n,k=series.length,bw=Math.min(70,gw*.8/k);
  let s='';
  for(let v=0;v<=ymax;v+=ymax/5){const y=B-(B-T)*v/ymax;s+=`<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="#eee"/><text x="${L-8}" y="${y+4}" text-anchor="end" font-size="12" fill="#888" >${v}${unit}</text>`}
  labels.forEach((lb,i)=>{const cx=L+gw*(i+.5);s+=`<text x="${cx}" y="${B+20}" text-anchor="middle" font-size="13" >${lb}</text>`;
    series.forEach((ser,j)=>{const v=ser[i],bh=(B-T)*v/ymax,x=cx-bw*k/2+j*bw,c=ci&&ci[j][i],yv=q=>B-(B-T)*q/ymax,mx=x+(bw-4)/2,top=c?yv(c[1]):B-bh;
      s+=`<rect x="${x}" y="${B}" width="${bw-4}" height="0" rx="4" fill="${colors[j]}" data-t="<b>${labels[i]}</b><br>${names?names[j]+': ':''}${v}${unit}${c?` (95% CI ${c[0]}–${c[1]}${unit})`:''}"><animate attributeName="height" from="0" to="${bh}" dur=".6s" fill="freeze"/><animate attributeName="y" from="${B}" to="${B-bh}" dur=".6s" fill="freeze"/></rect>${c?`<path d="M${mx} ${yv(c[0])}V${yv(c[1])}M${mx-6} ${yv(c[0])}h12M${mx-6} ${yv(c[1])}h12" stroke="#1b1a1f" stroke-width="1.5" fill="none" pointer-events="none"/>`:''}${v?`<text x="${mx}" y="${top-6}" text-anchor="middle" font-size="12.5" font-weight="bold"  fill="${colors[j]}">${v}${unit}</text>`:''}`})});
  $(sel).innerHTML=svg(w,h,s)+(names&&k>1?`<div class="legend">${names.map((n,j)=>`<span><i style="background:${colors[j]}"></i>${n}</span>`).join('')}</div>`:'');bindTips(sel)}

/* difficulty ratings given by players after a finished game (counts of the "rating" column of paths_finished.tsv; 22,817 finished games have no rating) */
(()=>{const D=[['1','easy',8542,'#86b596'],['2','',8792,'#5f9a75'],['3','',7261,'#3d7d56'],['4','',2748,'#1d6039'],['5','brutal',1158,'#0c3a1e']],tot=D.reduce((a,d)=>a+d[2],0);
 const small=innerWidth<600,W=small?360:720,bw=small?54:92,gap=small?14:40,x0=(W-5*bw-4*gap)/2,top=34,base=284;let s=`<clipPath id="rateClip"><rect x="0" y="0" width="${W}" height="${base}"/></clipPath>`;
 D.forEach(([r,l,n,c],i)=>{const x=x0+i*(bw+gap),h=(base-top)*n/8792,y=base-h,t=n.toLocaleString('en-US');
  s+=`<g clip-path="url(#rateClip)"><rect x="${x}" y="${y}" width="${bw}" height="${h+8}" rx="5" fill="${c}" data-t="<b>Rating ${r}${l?` (${l})`:''}</b><br>${t} ratings, ${Math.round(100*n/tot)}% of all ratings"/></g><text x="${x+bw/2}" y="${y-9}" text-anchor="middle" font-size="15" font-weight="600" fill="#1b1a1f">${t}</text><text x="${x+bw/2}" y="${base+26}" text-anchor="middle" font-size="19" font-weight="500" fill="#1b1a1f">${r}</text>`;
  if(l)s+=`<text x="${x+bw/2}" y="${base+46}" text-anchor="middle" font-size="14" fill="#5f5d66">${l}</text>`});
 s+=`<line x1="${x0-12}" x2="${W-x0+12}" y1="${base}" y2="${base}" stroke="#1b1a1f"/>`;
 $('#chRate').innerHTML=svg(W,338,s);bindTips('#chRate')})();
/* ---------- Part 2: mini players ---------- */
(()=>{let h='';[0,1,2,3,4].forEach(i=>{const x=270+i*88;h+=`<circle cx="${x}" cy="150" r="15" fill="${['#f1c9a5','#e0ac7b','#b57a52','#f3d3b0','#f1c9a5'][i]}"/><rect x="${x-15}" y="164" width="30" height="24" rx="6" fill="#135029"/><text x="${x}" y="182" text-anchor="middle" font-size="13" fill="#fff" font-weight="bold">${[8,23,10,6,15][i]}</text>`});
 h+='<rect x="60" y="60" width="26" height="90" rx="6" fill="#4a6fa5"/><circle cx="73" cy="45" r="16" fill="#f1c9a5"/><path d="M86 80L240 56" stroke="#4a6fa5" stroke-width="7" stroke-linecap="round"/>';if($('#mini'))$('#mini').innerHTML=h})();

/* ---------- Part 2: odds ratios ---------- */
(()=>{const ds=['2','3','4','5','6+'];
 const pr=[[1.16,1.14,1.18],[1.70,1.68,1.73],[1.71,1.66,1.77],[1.48,1.36,1.61],[1.80,1.37,2.36]];
 const tp=[[2.40,2.33,2.48],[2.35,2.27,2.44],[1.46,1.35,1.58],[1.16,0.93,1.43],[0.76,0.47,1.24]];
 /* road to the target: bars start at x1 (no effect) */
 const W=760,H=338,B=194,Y=v=>B-(v-1)*114,ry=289;let s='',r='';
 const ci=(c,v)=>[[c,c,Y(v[2]),Y(v[1])],[c-5,c+5,Y(v[2]),Y(v[2])],[c-5,c+5,Y(v[1]),Y(v[1])]].map(([a,b,e,f])=>`<line x1="${a}" x2="${b}" y1="${e}" y2="${f}" stroke="#1b1a1f" stroke-width="1.5"/>`).join('');
 ds.map((d,i)=>[d,pr[i],tp[i]]).reverse().forEach(([d,h,t],i)=>{const x=86+i*133;
  [[h,x-21,C.blue,'hub','Hub (PageRank)',h[0]>t[0]],[t,x+21,C.gold,'topic','Same topic as target',t[0]>h[0]]].forEach(([v,c,col,lab,nm,win])=>{
   const ns=v[1]<1&&v[2]>1;
   s+=`<g data-t="<b>${nm}</b>, ${d} clicks away<br>OR = ${v[0].toFixed(2)} (95% CI ${v[1].toFixed(2)}–${v[2].toFixed(2)})${ns?'<br>Not significant':''}">`;
   s+=`<rect x="${c-17}" y="${Math.min(B,Y(v[0]))}" width="34" height="${Math.abs(B-Y(v[0]))}" fill="${col}" opacity="${win?1:.45}"/>`+ci(c,v)+`<text x="${c}" y="${Y(v[2])-7}" text-anchor="middle" font-size="13.5" ${win?'font-weight="bold" fill="#1b1a1f"':'fill="#666"'}>×${v[0].toFixed(2)}</text>`;
   s+='</g>';r+=`<text x="${c}" y="${ry-21}" text-anchor="middle" font-size="12.5" fill="#666">${lab}</text>`});
  r+=`<circle cx="${x}" cy="${ry}" r="9" fill="#fff" stroke="#1b1a1f" stroke-width="3"/><text x="${x}" y="${ry+37}" text-anchor="middle" font-size="14" font-weight="600" fill="#1b1a1f">${d} clicks</text>`});
 s+=`<line x1="36" x2="672" y1="${B}" y2="${B}" stroke="#555" stroke-dasharray="5 4"/><text x="28" y="${B+4}" text-anchor="end" font-size="12.5" fill="#666">×1</text>`
  +`<rect x="28" y="${ry-9}" width="704" height="18" rx="9" fill="#c9c8ce"/><line x1="40" x2="720" y1="${ry}" y2="${ry}" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>`+r
  +`<line x1="712" x2="712" y1="${ry}" y2="${ry-62}" stroke="#1b1a1f" stroke-width="3"/><path d="M713 ${ry-62}h34l-9 11 9 11h-34z" fill="${C.maroon}"/><text x="712" y="${ry+37}" text-anchor="middle" font-size="14" font-weight="600" fill="${C.maroon}">target</text>`;
 $('#chOdds').innerHTML=svg(W,H,s);bindTips('#chOdds')})();

/* ---------- Part 2: quiz ---------- */
const Q=[
 {d:'3 clicks from the target',t:'Target: <b>Lemon</b>. You are on <b>Fruit</b>. Links: <i>Citrus</i> · <i>Agriculture</i> · <i>United States</i> · <i>20th century</i>.',ans:0,fb:['Near the target the topic matters most (OR ≈ 2.4 at d = 2–3). <i>Citrus</i> shares the target’s category.','Not now: hubs pay off when you are far away. Close to the target, follow its topic.','A hub is tempting, but with the target this close, stay in its topic.','A big hub, but not the best choice at this distance.']},
 {d:'5+ clicks from the target',t:'Target: <b>Quetzal</b> (a bird). You are on <b>Pottery</b>. Links: <i>Clay</i> · <i>Ancient Greece</i> · <i>Europe</i> · <i>Glaze</i>.',ans:2,fb:['Clay is close to nothing in the target’s world. Zoom out first.','A decent hub, but <i>Europe</i> is better connected.','Far from the target: zoom out to a hub. <i>Europe</i> links to almost everything, then you can go for the bird.','Too specific. You need to get “general” first.']},
 {d:'2 clicks from the target',t:'Target: <b>Piano</b>. You are on <b>Mozart</b>. Links: <i>Austria</i> · <i>Classical music</i> · <i>18th century</i> · <i>Europe</i>.',ans:1,fb:['A hub, but you’re already near. Stay on topic.','Same topic as the target, one step from <i>Piano</i>.','Well connected, but far from the target’s topic.','Same: hub-first is for far targets only.']}];
(()=>{let h='',i=0;const root=$('#quiz');
 function draw(){const q=Q[i];root.innerHTML=`<p class="title">Quiz ${i+1}/${Q.length} · ${q.d}</p><p>${q.t}</p><div id="opts"></div><div class="fb" id="fb"></div><button class="chip" id="nxt" style="display:none">Next →</button>`;
  const names=[...q.t.matchAll(/<i>(.*?)<\/i>/g)].map(m=>m[1]);
  names.forEach((n,k)=>{const b=document.createElement('button');b.className='opt';b.textContent=n;b.onclick=()=>{$$('#opts .opt').forEach(x=>x.disabled=true);b.classList.add(k===q.ans?'good':'bad');if(k!==q.ans)$$('#opts .opt')[q.ans].classList.add('good');$('#fb').innerHTML=q.fb[k];$('#nxt').style.display='inline-block';$('#nxt').textContent=i<Q.length-1?'Next →':'Start again'};$('#opts').appendChild(b)});
  $('#nxt').onclick=()=>{i=(i+1)%Q.length;draw()}}
 draw()})();

/* ---------- Step 3: real winning routes per level (route browser, same look as the difficulty landscape) ---------- */
(()=>{const box=document.getElementById('rtb');if(!box)return;
 const COL=['#135029','#379c89','#dfaa24','#e27845','#8e385e'];
 const profTxt={1:'Level 1: a quick hop to the hubs, then you stay high until the very end: the target is itself well-connected.',2:'Level 2: you stay on hubs for most of the route, then dive.',3:'Level 3: zoom out, glide through hubs, then a steeper dive towards a less connected target.',4:'Level 4: the dive starts earlier: the target is even less connected.',5:'Level 5: the classic “zoom out → zoom in”. You must reach a hub within the first couple of clicks, then narrow down sharply to a much less connected target.'};
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let L=5,R=0;
 const W=760,H=340,X0=112,X1=W-58,T=46,B=H-62,xs=f=>X0+(X1-X0)*f,y=v=>B-(B-T)*v/7.6;
 const smooth=p=>{let d=`M${p[0][0]},${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;
   d+=` C${b[0]+(c[0]-a[0])/6},${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6},${c[1]-(e[1]-b[1])/6} ${c[0]},${c[1]}`}return d};
 const fmt=k=>k.toLocaleString('en-US');
 const lev=box.querySelector('.levels'),dots=box.querySelector('#rtDots');
 lev.innerHTML=[1,2,3,4,5].map(l=>`<button data-l="${l}" aria-pressed="${l===L}"><i style="background:${COL[l-1]}"></i>Level ${l}</button>`).join('');
 lev.querySelectorAll('button').forEach(b=>b.onclick=()=>{L=+b.dataset.l;R=0;draw(true)});
 box.querySelector('#rtPrev').onclick=()=>{R=(R+NEW.show[L].length-1)%NEW.show[L].length;draw(true)};
 box.querySelector('#rtNext').onclick=()=>{R=(R+1)%NEW.show[L].length;draw(true)};
 function draw(anim){
  const c=COL[L-1],rt=NEW.show[L][R],n=rt.length,P=NEW.prof[L],avg=P.map((v,i)=>[xs(i/5),y(v)]);
  const at=f=>{const q=f*5,i=Math.min(4,Math.floor(q)),t=q-i;return P[i]*(1-t)+P[i+1]*t};
  const pts=rt.map(([a,k],j)=>[xs(j/(n-1)),y(Math.log1p(k)),a,k]);
  const peak=pts.reduce((m,p,i)=>p[3]>pts[m][3]?i:m,0);
  let s='';
  [7,3.5,0].forEach(v=>s+=`<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${v?'#eee':'#d8d5da'}"/>`);
  s+=`<text x="${X0-16}" y="${y(7)+4}" text-anchor="end" font-size="12.5" fill="#77747c">well linked</text><text x="${X0-16}" y="${y(0)+4}" text-anchor="end" font-size="12.5" fill="#77747c">few links</text>`;
  s+=`<text x="${xs(0)}" y="${H-12}" text-anchor="middle" font-size="12.5" fill="#77747c">start</text><text x="${xs(1)}" y="${H-12}" text-anchor="middle" font-size="12.5" fill="#77747c">target</text>`;
  s+=`<path d="${smooth(avg)}" fill="none" stroke="#a9a6ad" stroke-width="2" stroke-dasharray="5 6"/>`;
  s+=`<g font-size="12.5" fill="#77747c"><line x1="${X1-262}" x2="${X1-236}" y1="14" y2="14" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><text x="${X1-228}" y="18">this route</text><line x1="${X1-150}" x2="${X1-124}" y1="14" y2="14" stroke="#a9a6ad" stroke-width="2" stroke-dasharray="5 6"/><text x="${X1-116}" y="18">average route, level ${L}</text></g>`;
  s+=`<path class="rt-line" d="${smooth(pts)}" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`;
  pts.forEach(([x,yy,a,k],j)=>{const end=j===0||j===n-1,above=j===peak||(!end&&Math.log1p(k)>=at(j/(n-1))),anc=j===0?'start':j===n-1?'end':'middle',dx=j===0?-10:j===n-1?10:0;
   s+=`<g class="rt-node" style="--d:${(j/(n-1))*.75}s"><circle cx="${x}" cy="${yy}" r="${end?8:j===peak?7.5:6}" fill="${end?c:'#fff'}" stroke="${c}" stroke-width="2.5" data-t="<b>${a}</b><br>${fmt(k)} page${k===1?'':'s'} link to it"/>`;
   const ly=above?yy-26:yy+24;
   s+=`<text x="${x+dx}" y="${ly}" text-anchor="${anc}" font-size="13.5" font-weight="600" fill="#1b1a1f">${a}</text><text x="${x+dx}" y="${ly+15}" text-anchor="${anc}" font-size="11.5" fill="#77747c">${fmt(k)} link${k===1?'':'s'} in</text></g>`});
  box.querySelector('svg').innerHTML=s;bindTips('#rtb svg');
  lev.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.l===L)));
  dots.innerHTML=NEW.show[L].map((_,i)=>`<i style="background:${i===R?c:'#d8d5da'}"></i>`).join('');
  const hub=pts[peak],tg=pts[n-1];
  box.querySelector('#rtInfo').innerHTML=`<b>Level ${L} · route ${R+1} of ${NEW.show[L].length} · ${n-1} clicks</b>${rt.map(r=>r[0]).join(' → ')}. It climbs to <i>${hub[2]}</i> (${fmt(hub[3])} pages link to it), ${tg[3]>=50?`and stays high: the target, <i>${tg[2]}</i>, has ${fmt(tg[3])} pages linking to it.`:`then comes down to <i>${tg[2]}</i> (${fmt(tg[3])}).`}<br><span class="note">${profTxt[L]}</span>`;
  if(anim&&!reduce){const p=box.querySelector('.rt-line'),len=p.getTotalLength();p.style.strokeDasharray=len;p.style.strokeDashoffset=len;p.getBoundingClientRect();p.style.transition='stroke-dashoffset .8s ease-out';p.style.strokeDashoffset=0;box.classList.remove('go');void box.offsetWidth;box.classList.add('go')}
 }
 draw(false);
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){draw(true);o.disconnect()}},{threshold:.35}).observe(box);
})();

/* ---------- first click chart ---------- */

/* ---------- Part 3 ---------- */
function stackBar(sel,rows,cols,W=700,labW=130){const rh=48;let s='';
 rows.forEach((r,i)=>{let x=labW;const y=10+i*(rh+10),tot=r.v.reduce((a,b)=>a+b,0);
  s+=`<text x="${labW-8}" y="${y+rh/2+4}" text-anchor="end" font-size="13" >${r.l}</text>`;
  r.v.forEach((v,j)=>{const w=(W-labW-10)*v/tot;s+=`<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="${cols[j]}" data-t="${r.l}<br>${r.n[j]}: ${v}%"><animate attributeName="width" from="0" to="${w}" dur=".7s"/></rect>`+(w>34?`<text x="${x+w/2}" y="${y+rh/2+4}" text-anchor="middle" font-size="13" fill="${['#efe445','#a8da6c','#c9dcef'].includes(cols[j])?'#222':'#fff'}" >${v}%</text>`:'');x+=w})});
 $(sel).innerHTML=svg(W,rows.length*(rh+10)+10,s);bindTips(sel)}
stackBar('#chZones',[{l:'target link (when missed)',v:[12,9,7,72],n:['list+intro','1st section','2nd section','the rest']},{l:'what they clicked instead',v:[55,11,7,27],n:['list+intro','1st section','2nd section','the rest']}],['#4a6fa5','#8cb6e0','#c9dcef','#8d8d8d'],760,190);
const nxtCols=['#c9dcf0','#8db4de','#4a86c5','#1f4e8c','#135029'],nxtN=['1 click later','2 clicks later','3 clicks later','4+ clicks later','gave up'];
barChart('#chNext',{labels:['1 click','2 clicks','3 clicks','4+','gave up'],series:[[49,14,6,8,23]],colors:['#2a62a8'],h:260,w:380,ymax:50});
(()=>{const r=[[52,17,8,8,15],[49,15,6,8,21],[50,11,8,8,26],[41,8,6,6,41],[34,5,1,5,56]];
 stackBar('#chGiveUp',r.map((v,i)=>({l:'level '+(i+1),v,n:nxtN})),nxtCols,380,64)})();
(()=>{const lab=['1','2','3','4','5'],a=[18.1,18.9,19.2,18.4,18.6],bb=[15.2,14.7,13.9,13.7,0];barChart('#chSections',{labels:['1 click later','2','3','4+','gave up'],series:[a,bb.map(v=>v||0)],colors:['#135029','#2a62a8'],names:['page where link was missed','page where the target was finally clicked'],ymax:25,unit:'',h:280,w:520})})();
// find-the-link game on the real Plant article
(()=>{const PL=[{"h":"Plant","p":[[12,14,"Life",18,"Organism",7,"Tree",4,"Flower",8,"Fern",5,"Moss",7,15,26,19,"Fern",8,17,22,21,16,14,27,22,10,33,27,17,14,23,20,"Photosynthesis",17,16,10],[43,21,17,26,5]]},{"h":"Classification","p":[["Aristotle",25,15,22,9,11,"Carolus Linnaeus",22,24,19,"Animal",20,21,38,33,"Fungus",18,13,24,24,16,9,14,28,21,24,18,23,16,19,33,9],[24,21,12,20,32,23,16,4],[11,11,17,9],[18,8,41,20,28,24],[18,8,29,18,27,28,12,27,28,30,19],[38,18,20,14,26,6]]},{"h":"Embryophytes","p":[[17,30,37,23,20,14,20,9,29,24,8,"Moss",22,12],[6,17,"Eukaryote",15,32,17,14,"Photosynthesis",7,"Light",4,"Carbon dioxide",13,17,21,6,36,16,33,18,12,22,33,15,27,16,31,45],[36,31,13,21,38,38,20,41,16,38,21,16,5,25,29,23,16,19],[37,4,"Silurian",14,4,"Devonian",15,20,14,32,14,29,34,13,35,20,21,27,24,31,30],[32,26,26,24,33,39,17,4,"Permian",4,"Triassic",11,30,23,26,9,18,"Seed",25,26,32,38,14,12,15,11,11,25,11,31,11],[17,12,17,17,18,28,34,14,11,11,14,42,23,8,"Tree",10,35,13,12,20,20,13,10,22,"Jurassic",35,"Cretaceous",14,16,38,13,24,30,7,17,8,21]]},{"h":"Algae and fungi","p":[[36,32,44,7,21,26,29,43,10,20,27,20,15,18,22,45],[31,20,10,24,6,30,11,10,24,33,16,16,24,30,38,10,13,8,10,27,38,"Mitochondrion",18],[32,32,40,32,15,18,18,21,25,19,20,23,18,23,18,28,9,22,37,13,6],[30,"Fungus",27,26,21,13,22,10,25,17,17,10,25,18,16,16,32,27,18,21,26,26,"Animal",16,14,21]]},{"h":"Importance","p":[[12,20,28,32,29,24,17,43,33,9,29,14,4,"Agriculture",14,34,40,16,9]]},{"h":"Food","p":[[13,31,31,23,7,6,"Herbivore",25,19,10,"Corn",4,"Wheat",4,"Rice",15,10,4,"Potato",14,14,15,39,24,18,19,"Coffee",4,"Tea",4,"Wine",4,"Beer",4,"Alcohol",4,"Sugar",11,11,14,"Sugar beet",9,23,10,"Soybean",4,"Canola",4,"Safflower",4,"Sunflower",7,26,11,17,27,7]]},{"h":"Nonfood products","p":[["Wood",11,39,41,8,15,"Cotton",9,24,23,34,29,19,"Biofuel",4,"Coal",4,"Petroleum",29,17,36,6,"Morphine",33,13,31,21,7,28,9,12,23,24,20,34,21,35,33,22,14,21,10,38,29,26,36,14,30,40,33,25,18,9,19,27,6,8,18]]},{"h":"Aesthetic uses","p":[[30,26,17,10,10,45,20,11,21,10,26,16,27,18,17,14,28,26,9,9,7,38,18,24,18,18,26,29,40,25,15,14,31,31,15,33,33,29,"Forest",31,27,24,19,18,27,13]]},{"h":"Scientific and cultural uses","p":[[17,26,26,26,29,15,20,19,9,"Gregor Mendel",7,30,22,18,17,18,12,24,11,18,25,12,34,7,24,7,28,22,18,12,23,14,19,25,28,17,14,17,18,10,22,7,"Gardening",6,29,19,27,21,25,18]]},{"h":"Negative effects","p":[["Weed",10,9,15,8,18,28,11,21,17,32,21,"Invasive species",23,27,22,26,29,20,11,15,15,24,17,29,22,31,11,"Tobacco",20,30,4,"Lung cancer",9,8]]},{"h":"Growth","p":[[7,30,12,13,8,10,9,12,16,22,33,8,"Photosynthesis",16,9,"Sunlight",17,16,36,23,24,29,6,26,19,33,6,"Nitrogen",4,"Phosphorus",17,20,19,27,9,14,34,12,10,19,17,24,14,12,26,11],[18,14,10,21,21,28,13,37,15],[26,18,7],[22,34,15],[15,16,30,12],[37,33,12,10,19,17,16,13,"Temperate",10,29,12,10,21,17,21,7],[18,34,21,17,33,27,9,12,21,30,7,5],[30,28,15,29,23,12,48,10,24,19,16,21,13]]},{"h":"Ecological relationships","p":[[4,"Photosynthesis",12,11,9,22,30,9,15,36,18,25,8,8,6,19,28,19,13,15,27,34,21,7,22,8,12,8,24,27,19,19],[15,21,29,27,26,"Nitrogen fixation",23,24,"Nitrogen cycle",7,13,17,"Soil",34,27,13,22,18,25,7],[31,17,17,"Flower",20,14,22,23,15,"Fruit",11,12,30,16,14,"Ant",22,9,23,8,13,11,9,4,"Herbivore",23,18,15,"Fertilizer",4],[29,18,30,22,30,14,18,11,9,22,9,25,19,43,14,33,9,18,28,40,33,24,9,22,8],[13,29,20,38,27,24,18,30,23,12,39,21,15,15,12,38,18,13,18,13],[34,18,43,30,24,34,25,18,19,30,11,25,"Fern",4,"Moss",24,30,13,35,18],[5,28,6,17,"Sundew",11,29,17,31]]},{"h":"Fossils","p":[[5,"Fossil",35,38,"Amber",15,31,11,35,33,36,27,20,22,27,20,13,27,34,15,10],[30,32,24,12,29,20,9,18,19,31,21,10,12,9],[17,18,19,25,22,23,13,18,9,8,"Coal",9,33,17,13,16,26,10,18,7,"Glasgow",4,"Scotland",5,23,15,17,17],[33,27,19,24,34,16,27,11,18,"Arecaceae",16],[14,9,16,10,28,7,15,11,12,34,32,28,17,7,21,31,25,38,14,17,15,6,11],[26,38,36,27,27,21,35]]},{"h":"Internal Distribution","p":[[23,15,20,30,21,10,"Photosynthesis",6,20,6,"Photosynthesis",21,21,15,16,8]]}],TG='Sunlight';const box=$('#plantBox'),ck=$('#clicks');let n=0,done=false;
 let h='';PL.forEach((sec,si)=>{h+=`<h4${si?'':' class="first"'}>${sec.h}</h4>`;if(!si)h+='<div class="note">↖ most players click here</div>';
  sec.p.forEach(pa=>{h+='<p class="fl">'+pa.map(it=>typeof it==='number'?`<span class="bar" style="width:${Math.round(it*6.4)}px"></span>`:`<button class="lk" data-t="${it}">${it}</button>`).join('')+'</p>'})});
 box.innerHTML=h;
 box.onclick=e=>{const b=e.target.closest('.lk');if(!b||done||b.classList.contains('wrong'))return;n++;
  if(b.dataset.t===TG){b.classList.add('right');done=true;ck.textContent='found! in '+n+' click'+(n>1?'s':'');ck.classList.add('found')}
  else{b.classList.add('wrong');ck.textContent='clicks: '+n}};
 $('#skimMode').onchange=e=>box.classList.toggle('skim',e.target.checked)})();

/* ---------- Bonus: race the coach bot on real games (data: assets/data/race.json) ---------- */
(()=>{const box=document.getElementById('race');if(!box)return;
 fetch(box.dataset.src).then(r=>r.json()).then(RACE=>{const nice=s=>s.replace(/_/g,' ');const RG=RACE,NM=RG.names.map(nice),A=RG.adj,HUB=new Set(RG.hubs),TOP=RG.tops.map(nice);
 const rev=A.map(()=>[]);A.forEach((l,i)=>l.forEach(j=>rev[j].push(i)));
 const bfs=t=>{const d=new Int16Array(A.length).fill(-1);d[t]=0;const q=[t];for(let k=0;k<q.length;k++){const u=q[k];for(const v of rev[u])if(d[v]<0){d[v]=d[u]+1;q.push(v)}}return d};
 const root=$('#race');let R=1,G=null,cur,path,D,stack,msg='',done=false,gaveUp=false,last={};
 const ORD={},POS={};
 function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function pick(r){R=r;if(!ORD[R]||POS[R]>=ORD[R].length){const prev=ORD[R]&&ORD[R][ORD[R].length-1];ORD[R]=shuffle(RG.games.filter(g=>g.r===R));if(prev&&ORD[R].length>1&&ORD[R][0]===prev)ORD[R].push(ORD[R].shift());POS[R]=0}
  G=ORD[R][POS[R]++];restart()}
 function restart(){const g=G;
  cur=g.s;path=[g.s];stack=[g.s];D=bfs(g.t);done=false;gaveUp=false;msg=`Your coach: the target is ${g.d} clicks away at best. ${R>=4?'A hard level: if nothing looks related, go through a hub first.':'Look for a link related to the target.'}`;draw()}
 const tag=i=>(HUB.has(i)?'hub · ':'')+(RG.cats[i]>=0?TOP[RG.cats[i]]:'');
 const dd=i=>D[i]<0?'∞':D[i];
 function botHtml(){const c=true,p=G.coach,ok=G.cok,W={r:'closest topic',h:'a hub, nearly as close',t:'sees the target',b:'back'};let h=[];p.forEach((x,i)=>{const w=c&&i?` <span class="note">(${W[G.why[i-1]]})</span>`:'';if(x==='<')h.push('<span class="note">↩ back</span>');else h.push((x===G.t?`<b style="color:#135029">${NM[x]}</b>`:NM[x])+(x==='<'?'':w))});
  const n=p.length-1;return `<b class="sans">Coach bot: ${ok?n+' clicks':'did not make it in 20 clicks'}</b><br>${h.join(' → ')}`}
 function shortest(){const r=[G.s];let c=G.s;while(c!==G.t){c=A[c].find(x=>D[x]===D[c]-1);if(c===undefined)break;r.push(c)}return r.map(x=>NM[x]).join(' → ')}
 function draw(){const t=G.t,links=A[cur];
  const head=`<div>${[1,2,3,4,5].map(r=>`<button class="chip ${r===R?'on':''}" data-r="${r}">Level ${r}</button>`).join('')}<button class="chip" id="rcNew">↻ new game</button><button class="chip" id="rcRestart">⟲ restart this game</button></div>
  <p class="sans" style="margin:10px 0 4px">Start: <b>${NM[G.s]}</b> · Target: <b style="color:#135029">${NM[t]}</b> · You are on: <b>${NM[cur]}</b> · clicks: <b>${path.length-1}</b> · shortest possible: <b>${G.d}</b></p>
  <div class="pathbar">${path.map(x=>x==='<'?'<span>↩</span>':`<span>${NM[x]}</span>`).join(' → ')}</div>`;
  let body;
  if(done||gaveUp){const you=path.length-1,bp=G.coach,bok=G.cok,bot=bp.length-1;let verdict;
   if(gaveUp)verdict=bok?'You gave up; the bot made it.':'You gave up, and so did the bot.';
   else if(!bok)verdict='You beat the bot: it did not reach the target!';
   else verdict=you<bot?'You beat the bot!':you===bot?'A draw with the bot.':'The bot was faster this time.';
   body=`<div class="botrow"><div class="card gold"><b class="sans">You: ${gaveUp?'gave up after '+you+(you===1?' click':' clicks'):you+(you===1?' click':' clicks')}</b><br>${path.map(x=>x==='<'?'<span class="note">↩ back</span>':NM[x]).join(' → ')}</div><div class="card maroon">${botHtml()}</div></div>
   <p class="sans" style="font-size:18px;margin:6px 0">${verdict}</p><p class="note" style="margin:0 0 10px">One of the shortest routes (${G.d} clicks): ${shortest()}</p><button class="chip" id="rcAgain">play another level ${R} game</button>`}
  else body=`<p class="note" style="margin:6px 0">${links.length} links on this page, in the order of the article${stack.length>1?' · <button class="chip" id="rcBack" style="height:30px;line-height:28px">↩ back</button>':''} · <button class="chip" id="rcGive" style="height:30px;line-height:28px">give up</button></p>
   <div class="gamegrid" style="max-height:330px;overflow:auto">${links.map(l=>`<button class="gamebtn" data-l="${l}">${NM[l]}<span class="t">${tag(l)}</span></button>`).join('')}</div>`;
  root.innerHTML=head+body+`<div class="tip" style="margin-top:12px">${msg}</div>`;
  $$('#race [data-r]').forEach(x=>x.onclick=()=>pick(+x.dataset.r));$('#rcNew').onclick=()=>pick(R);$('#rcRestart').onclick=restart;
  if($('#rcAgain'))$('#rcAgain').onclick=()=>pick(R);
  if($('#rcGive'))$('#rcGive').onclick=()=>{gaveUp=true;msg='Here is how the bot played it.';draw()};
  if($('#rcBack'))$('#rcBack').onclick=()=>{stack.pop();cur=stack[stack.length-1];path.push('<');msg=`Back on ${NM[cur]} (${dd(cur)} left).`;draw()};
  $$('#race .gamebtn').forEach(x=>x.onclick=()=>{const l=+x.dataset.l,before=D[cur],after=D[l];
   if(l===t){msg='Straight into the target!';done=true}
   else if(after<0)msg=`Dead end: the target cannot be reached from ${NM[l]}. Go back.`;
   else if(after<before)msg=`One step closer (${after} left).`+(HUB.has(l)?' A hub, nicely done.':'');
   else if(after===before)msg=`No progress (still ${after} away).`;
   else msg=`Moved away from the target (${after} left). Losers do this early a lot.`;
   cur=l;path.push(l);stack.push(l);draw()})}
 pick(1)})})();

(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const f=e.target;f.querySelectorAll('svg path[fill="none"]').forEach(x=>x.setAttribute('pathLength','1'));f.classList.add('play');setTimeout(()=>f.classList.remove('play'),1800);io.unobserve(f)}}),{threshold:.25});
document.querySelectorAll('.fig').forEach(f=>io.observe(f));})();
/* ===== Wikispeedia globe: tiles, intro animation, scroll scenes ===== */
(()=>{
const D=Math.PI/180, GL=['W','Ω','Я','世','ع','क','α','ñ','ß','ת','한','ก','Ж','ψ'];
const tiles=[];{let n=0;for(let b=0;b<5;b++){const la0=-90+36*b,off=(b%2)*.5;for(let k=0;k<10;k++){if(b===3&&k===2){n++;continue}tiles.push({la0,la1:la0+36,lo0:(k+off)*36,lo1:(k+off+1)*36,g:(n%2===0)?GL[(n>>1)%GL.length]:'',r1:Math.random(),r2:Math.random(),r3:Math.random()});n++}}}
tiles.forEach(t=>{const lm=(t.la0+t.la1)/2,dl=2.6/Math.max(.4,Math.cos(lm*D)),dp=2.2,pts=[],e=(a0,a1,o0,o1,n)=>{for(let i=0;i<n;i++){const f=i/n;pts.push([a0+(a1-a0)*f,o0+(o1-o0)*f])}};
 const A=t.la0+dp,B=t.la1-dp,L0=t.lo0+dl,L1=t.lo1-dl;
 for(let i=0;i<4;i++)pts.push([A,L0+(L1-L0)*i/4]);for(let i=0;i<3;i++)pts.push([A+(B-A)*i/3,L1]);for(let i=0;i<4;i++)pts.push([B,L1-(L1-L0)*i/4]);for(let i=0;i<3;i++)pts.push([B-(B-A)*i/3,L0]);
 t.v=pts.map(([la,lo])=>[Math.cos(la*D)*Math.sin(lo*D),Math.sin(la*D),Math.cos(la*D)*Math.cos(lo*D)]);
 const lc=lm,oc=(t.lo0+t.lo1)/2;t.c=[Math.cos(lc*D)*Math.sin(oc*D),Math.sin(lc*D),Math.cos(lc*D)*Math.cos(oc*D)];});
const TILT=.38,ct=Math.cos(TILT),st=Math.sin(TILT),Lg=[-.4,.5,.75];
function rot(v,th){const c=Math.cos(th),s=Math.sin(th);let x=v[0]*c+v[2]*s,z=-v[0]*s+v[2]*c,y=v[1];return[x,y*ct-z*st,y*st+z*ct]}
function shade(z,n,back){const l=Math.max(0,n[0]*Lg[0]+n[1]*Lg[1]+n[2]*Lg[2]);let v=118+127*(.15+.85*l);if(back)v*=.62;v=Math.round(v);return`rgb(${v},${v+3},${v-1})`}
function drawTile(ctx,t,pts,cx,cy,col,glyph,fs,gx,gy){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=col;ctx.fill();
 if(glyph){ctx.fillStyle='rgba(19,80,41,.85)';ctx.font=`600 ${fs}px "WikiSerif","Libertinus Serif",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(glyph,gx,gy)}}
/* render globe at rotation th, explode e in [0,1]; returns tile records */
function globe(ctx,cx,cy,R,th,e,alpha,snapshot){
 const recs=[];
 tiles.forEach(t=>{const rc=rot(t.c,th);const s=1+e*(.3+.5*t.r1);const dx=rc[0]*R*(s-1)*1.0,dy=-rc[1]*R*(s-1)*1.0,dz=rc[2]+(s-1)*rc[2];
  const back=rc[2]<-.28;if(back&&e<.02)return;
  const pts=t.v.map(v=>{const r=rot(v,th);return[cx+r[0]*R+dx,cy-r[1]*R+dy]});
  let mx=0,my=0;pts.forEach(p=>{mx+=p[0];my+=p[1]});mx/=pts.length;my/=pts.length;
  const sp=e*e*(t.r2*2-1)*2.4,cs=Math.cos(sp),sn=Math.sin(sp);
  const rel=pts.map(p=>{const x=p[0]-mx,y=p[1]-my;return[x*cs-y*sn,x*sn+y*cs]});
  recs.push({t,z:dz,mx,my,rel,col:shade(rc[2],rc,back),back,sp,g:t.g,vis:Math.max(.0001,rc[2])});});
 recs.sort((a,b)=>a.z-b.z);
 if(!snapshot)recs.forEach(r=>{ctx.globalAlpha=alpha*(r.back?Math.min(1,e*3):1);const pts=r.rel.map(p=>[p[0]+r.mx,p[1]+r.my]);drawTile(ctx,r.t,pts,0,0,r.col,r.g&&!r.back?r.g:'',R*.17*(.4+.6*r.vis),r.mx,r.my);});
 ctx.globalAlpha=1;return recs}
window.__globe={globe,tiles,rot};

/* nav logo: static globe */
(()=>{const c=document.createElement('canvas'),S=30;c.width=c.height=S*3;c.style.cssText=`width:${S}px;height:${S}px;display:block`;const x=c.getContext('2d');x.scale(3,3);
 const g=globe;
 // small version: no glyphs except W on a few
 const R=S/2-1.5;x.fillStyle='#135029';x.beginPath();x.arc(S/2,S/2,S/2,0,7);x.fill();
 globe(x,S/2,S/2,R,.75,0,1);document.getElementById('navLogo').appendChild(c);document.getElementById('navLogo').style.cssText='display:flex;margin-right:10px'})();

/* ---------- layout vars ---------- */
const nav=document.querySelector('nav');const setNav=()=>document.documentElement.style.setProperty('--navh',nav.offsetHeight+'px');setNav();addEventListener('resize',setNav);

/* ---------- title letters ---------- */
const title=document.getElementById('title');
function mk(txt,cls){const w=document.createElement('span');if(cls)w.className=cls;w.style.display='block';
 txt.split(' ').forEach((word,wi,arr)=>{const ww=document.createElement('span');ww.style.cssText='display:inline-block;white-space:nowrap';[...word].forEach((ch,i)=>{const s=document.createElement('span');s.className='ch'+(i===0?' c':'');s.textContent=ch;ww.appendChild(s)});w.appendChild(ww);if(wi<arr.length-1)w.appendChild(document.createTextNode(' '))});return w}
title.appendChild(mk('Wikispeedia'));title.appendChild(mk('World Cup','l2'));
const chars=[...title.querySelectorAll('.ch')];

/* ---------- intro animation ---------- */
const cv=document.getElementById('gc'),ctx=cv.getContext('2d'),stage=document.getElementById('stage');
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,cl=(a,b,c)=>Math.max(b,Math.min(c,a));
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function finish(){chars.forEach(c=>c.classList.add('on'));cv.style.display='none';document.documentElement.style.overflow='';nav.classList.remove('hid');document.body.classList.remove('pre');}
function intro(){
 const dpr=Math.min(2,devicePixelRatio||1),W=stage.clientWidth,H=stage.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 const cx=W/2,cy=H*.46,R=Math.min(W,H)*.40;
 const T_ROT=1300,T_EXP=750,T_END=T_ROT+T_EXP,T_FLY=1500;
 const thetaAt=t=>{const q=Math.min(t,T_END)/1000;return .4+1.0*q+1.9*q*q};
 const eAt=t=>t<T_ROT?0:Math.pow(cl((t-T_ROT)/T_EXP,0,1),2);
 let recs=null,t0=null,navShown=false;
 document.documentElement.style.overflow='hidden';
 const snap=t=>globe(ctx,cx,cy,R,thetaAt(t),eAt(t),1,true);
 function showNav(){if(navShown)return;navShown=true;nav.classList.remove('hid');document.body.classList.remove('pre');
  const kf=[];for(let i=0;i<=40;i++){const q=i/40;kf.push({transform:`translateY(${(-110*Math.exp(-4.2*q)*Math.cos(q*Math.PI*3.2)).toFixed(2)}%)`})}
  nav.animate(kf,{duration:1300,easing:'linear'})}
 window.__showNav=showNav;
 function frame(ts){if(t0===null)t0=ts;const t=ts-t0;ctx.clearRect(0,0,W,H);
  if(t<T_END){
   const e=eAt(t),fade=cl(t/500,0,1);
   ctx.globalAlpha=.18*fade;const g=ctx.createRadialGradient(cx,cy,R*.6,cx,cy,R*1.5);g.addColorStop(0,'#e8c15a');g.addColorStop(1,'rgba(232,193,90,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
   if(e<.35){ctx.globalAlpha=fade*(1-e/.35);ctx.fillStyle='#0f3d21';ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();ctx.globalAlpha=1}
   globe(ctx,cx,cy,R,thetaAt(t),e,fade);
   requestAnimationFrame(frame);return}
  if(!recs){recs=snap(T_END);const prev=new Map();snap(T_END-16).forEach(r=>prev.set(r.t,r));
   recs.forEach(r=>{const q=prev.get(r.t)||r;r.vx=(r.mx-q.mx)/16;r.vy=(r.my-q.my)/16;
    let dx=r.mx-cx,dy=r.my-cy;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
    const dist=Math.max(W,H)*(.7+Math.random()*.6);r.ax=dx*2*dist/(T_FLY*T_FLY);r.ay=dy*2*dist/(T_FLY*T_FLY);
    r.w0=2*(r.t.r2*2-1)*2.4*(2/T_EXP);r.life=T_FLY*(.85+Math.random()*.3);r.sT=1+Math.random()*.9});
   chars.forEach((c,i)=>setTimeout(()=>c.classList.add('on'),500+i*45));}
  const tf=t-T_END;let done=true;
  recs.forEach(r=>{const q=tf/r.life;if(q<1)done=false;
   const x=r.mx+r.vx*tf+.5*r.ax*tf*tf,y=r.my+r.vy*tf+.5*r.ay*tf*tf;const sc=1+(r.sT-1)*cl(q,0,1),a=q<.55?1:1-(q-.55)/.45,rt=r.w0*tf;
   if(a<=0)return;ctx.globalAlpha=a;const cs=Math.cos(rt)*sc,sn=Math.sin(rt)*sc;
   const pts=r.rel.map(p=>[x+p[0]*cs-p[1]*sn,y+p[0]*sn+p[1]*cs]);
   drawTile(ctx,r.t,pts,0,0,r.col,r.g&&!r.back&&q<.3?r.g:'',R*.17*sc,x,y)});
  ctx.globalAlpha=1;
  if(tf>250)showNav();
  
  if(done){setTimeout(finish,300);return}
  requestAnimationFrame(frame)}
 requestAnimationFrame(frame)}
if(reduce||scrollY>40||location.hash&&location.hash!=='#top')finish();else{(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(intro,250))}

/* ---------- scroll scenes ---------- */
const story=document.getElementById('story');
const p0=document.getElementById('p0'),p1=document.getElementById('p1'),p2=document.getElementById('p2'),marker=document.getElementById('intro');
const sm=x=>x*x*(3-2*x),lerp=(a,b,t)=>a+(b-a)*t;
const G=[12,49,28],W=[255,255,255];
/* Scroll timeline, in px: title page -> intro (U long), the intro slides up by what does not fit on screen (ov1),
   then the same transition again from T2 -> "what awaits you" page (slides up by ov2 on small screens). */
let U=1,T1=0,ov1=0,T2=0,ov2=0,T3=0;
function layout(){const H=stage.clientHeight;U=2.6*(H+nav.offsetHeight)-H;
 ov1=Math.max(0,p1.offsetHeight-H);ov2=Math.max(0,p2.offsetHeight-H);
 T1=U*.66;T2=T1+ov1+U*.06;T3=T2+U*.66;
 story.style.height=Math.round(T3+ov2+U*.14+H)+'px';marker.style.top=Math.round(U*.62)+'px';update()}
function update(){const r=story.getBoundingClientRect(),y=Math.max(0,-r.top),p=cl(y/U,0,1),q=cl((y-T2)/U,0,1);
 const bg=sm(cl((p-.22)/.2,0,1))*(1-sm(cl((q-.22)/.2,0,1)));stage.style.background=`rgb(${G.map((g,i)=>Math.round(lerp(g,W[i],bg))).join(',')})`;
 const o0=sm(cl((p-.08)/.2,0,1));p0.style.opacity=1-o0;p0.style.transform=`translateY(${-o0*50}px)`;
 const i1=sm(cl((p-.36)/.2,0,1)),o1=sm(cl((q-.08)/.2,0,1));p1.style.opacity=i1*(1-o1);p1.style.transform=`translateY(${(1-i1)*40-cl(y-T1,0,ov1)-o1*50}px)`;p1.style.pointerEvents=i1>.6&&o1<.4?'auto':'none';
 const i2=sm(cl((q-.36)/.2,0,1));p2.style.opacity=i2;p2.style.transform=`translateY(${(1-i2)*40-cl(y-T3,0,ov2)}px)`;p2.style.pointerEvents=i2>.6?'auto':'none';
 nav.classList.toggle('glow',i2>.5&&r.bottom>innerHeight*.45);
 // coaches slide in from the sides, together with the intro text
 const mv=Math.min(innerWidth*.6,620);
 document.querySelectorAll('#team .coach').forEach((el,i)=>{const e=sm(cl((p-.36)/.15-i*.05,0,1));const dir=i<3?-1:1;
  el.style.opacity=e;el.style.transform=`translateX(${dir*(1-e)*mv}px)`});
 dispatchEvent(new Event('storyupdate'));
}
let tick=false;addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{update();tick=false})}},{passive:true});addEventListener('resize',layout);layout();new ResizeObserver(layout).observe(p1);new ResizeObserver(layout).observe(p2);
})();

(()=>{const st=document.querySelector('.stats');if(!st)return;const ns=[...st.querySelectorAll('.n')];const fmt=n=>Math.round(n).toLocaleString('en-US');
 const set=(el,v)=>el.textContent=el.dataset.p+fmt(v);ns.forEach(n=>set(n,+n.dataset.v));
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){st.classList.add('in');return}
 // the numbers sit in the intro panel, which is on the page but invisible at first: count only once it has appeared and they are on screen
 const p1=document.getElementById('p1');let ran=false;
 const run=()=>{if(ran)return;const r=st.getBoundingClientRect();if(+p1.style.opacity>.6&&r.top+r.height/2<innerHeight&&r.bottom>0){ran=true;removeEventListener('storyupdate',run);st.classList.add('in');const t0=performance.now();
  (function f(t){const q=Math.min(1,(t-t0)/1600),e=1-Math.pow(1-q,3);ns.forEach((n,i)=>set(n,+n.dataset.v*e));if(q<1)requestAnimationFrame(f)})(t0)}};
 ns.forEach(n=>set(n,0));addEventListener('storyupdate',run);run()})();

(()=>{const P=[.766,.631,.558,.370,.226],PCI=[[74.6,78.7],[60.8,65.3],[52.8,58.7],[34.6,39.5],[20.4,24.8]],TCI={all:[2.0,2.6],ends:[15.6,19.1]},NM=['Warm-up','Easy','Medium','Hard','Expert'];let mode='all',busy=false;const tr=document.getElementById('sim2-track'),out=document.getElementById('sim2-out');
 tr.innerHTML=P.map((p,i)=>`<div class="round" data-k="${i}"><b>Level ${i+1}</b><span>${NM[i]} · ${Math.round(p*100)}% win (${Math.round(PCI[i][0])}–${Math.round(PCI[i][1])}%)</span><div class="res"></div></div>`).join('')+'<div class="round final"><b>Selected</b><span>pass all 5 levels</span><div class="res"></div></div>';
 const cells=[...tr.children],act=()=>mode==='all'?[0,1,2,3,4]:[0,4];
 function reset(){cells.forEach((c,i)=>{c.className='round'+(i<5&&!act().includes(i)?' dim':'');c.querySelector('.res').textContent=''})}
 function readout(){const pr=act().reduce((a,k)=>a*P[k],1);out.innerHTML=`Chance of passing every level: <b>${(pr*100).toFixed(1)}%</b> (95% CI ${TCI[mode][0].toFixed(1)}–${TCI[mode][1].toFixed(1)}%), about 1 player in ${Math.round(1/pr)}.`}
 reset();readout();
 document.querySelectorAll('#sim2 [data-mode]').forEach(b=>b.onclick=()=>{if(busy)return;mode=b.dataset.mode;document.querySelectorAll('#sim2 [data-mode]').forEach(x=>x.classList.toggle('on',x===b));reset();readout()});
 document.getElementById('sim2-play').onclick=async()=>{if(busy)return;busy=true;reset();let alive=true;
  for(const k of act()){await new Promise(r=>setTimeout(r,650));const w=Math.random()<P[k];cells[k].classList.add(w?'won':'lost');cells[k].querySelector('.res').textContent=w?'win':'lose';if(!w){alive=false;break}}
  if(alive){await new Promise(r=>setTimeout(r,500));cells[5].classList.add('won');cells[5].querySelector('.res').textContent='Selected!';out.innerHTML='<b>You are selected for the Swiss team!</b>'}else out.innerHTML='Eliminated. Only '+(P.length&&(act().reduce((a,k)=>a*P[k],1)*100).toFixed(1))+'% of candidates pass every level.';
  busy=false};
 document.getElementById('sim2-many').onclick=()=>{if(busy)return;reset();let n=1000;const N=1000;act().forEach(k=>{let w=0;for(let i=0;i<n;i++)if(Math.random()<P[k])w++;n=w;cells[k].classList.add('won');cells[k].querySelector('.res').textContent=n+' left'});
  cells[5].classList.add(n?'won':'lost');cells[5].querySelector('.res').textContent=n+' of '+N;out.innerHTML=`Out of 1,000 candidates, <b>${n}</b> qualified.`}})();

/* C2: a calm start you can see (win rate by number of early moves to a less related title, averaged over levels) */

/* C1: your level, your playbook (win-rate gap in points, [estimate, lo, hi] per round) */
(()=>{const PB=[
 {n:'First click on a shortest path',g:[[14.2,12.3,16.5],[13.2,11.3,15.7],[13.7,10.6,16.8],[8.2,2.8,12.3],[6.4,4.1,8.7]]},
 {n:'First click on the target\u2019s topic',g:[[7.2,4.9,8.9],[7.8,4.5,10.5],[7.3,4.5,10.5],[14.4,7.8,22.2],[6.0,2.9,9.0]]},
 {n:'First click on a hub',g:[[7.4,4.0,9.7],[5.3,2.4,7.5],[4.1,2.2,7.3],[0.3,-4.6,4.3],[2.6,0.2,4.8]]}];
 function draw(l){l=+l;const W=760,rh=50,L=250,R=W-20,H=PB.length*rh+40,x=v=>L+(R-L)*(v+5)/30;let s='';
  [-5,0,5,10,15,20,25].forEach(v=>{s+=`<line x1="${x(v)}" x2="${x(v)}" y1="10" y2="${H-25}" stroke="${v===0?'#555':'#eee'}"/><text x="${x(v)}" y="${H-8}" text-anchor="middle" font-size="12" fill="#888">${v>0?'+':''}${v}</text>`});
  PB.forEach((r,i)=>{const [v,lo,hi]=r.g[l-1],y=14+i*rh,clear=lo>0,col=clear?C.blue:C.grey;
   s+=`<text x="${L-10}" y="${y+20}" text-anchor="end" font-size="13.5">${r.n}</text><rect x="${Math.min(x(0),x(v))}" y="${y+6}" width="${Math.abs(x(v)-x(0))}" height="24" fill="${col}" opacity=".85" data-t="<b>${r.n}</b><br>Level ${l}: ${v>0?'+':''}${v} points (95% CI ${lo} to ${hi})"/>`;
   s+=`<line x1="${x(lo)}" x2="${x(hi)}" y1="${y+18}" y2="${y+18}" stroke="#222" stroke-width="1.5"/><line x1="${x(lo)}" x2="${x(lo)}" y1="${y+12}" y2="${y+24}" stroke="#222"/><line x1="${x(hi)}" x2="${x(hi)}" y1="${y+12}" y2="${y+24}" stroke="#222"/>`;
   s+=`<text x="${x(hi)+8}" y="${y+23}" font-size="12.5" font-weight="bold" fill="${col}">${v>0?'+':''}${v}</text>`});
  $('#chPlaybook').innerHTML=svg(W,H,s);bindTips('#chPlaybook');
  const ord=PB.map(r=>({n:r.n,v:r.g[l-1][0],lo:r.g[l-1][1]})).sort((a,b)=>b.v-a.v),weak=ord.filter(o=>o.lo<=0);
  $('#pbTxt').innerHTML=`<b class="sans">Level ${l}.</b> The biggest edge goes with: <b>${ord[0].n.toLowerCase()}</b> (+${ord[0].v} points), then ${ord[1].n.toLowerCase()} (+${ord[1].v}).`+(weak.length?` ${weak.map(o=>o.n).join(', ')}: no clear edge at this level.`:'')}
 draw(5);chips('#pbChips',draw)})();

/* C3: stepping stones of each topic (share of winning paths through the article, each target counted once) */
(()=>{const ST={"Geography": {"n": 636, "s": [["Europe", 13], ["Africa", 12], ["North America", 6], ["Atlantic Ocean", 5], ["Asia", 5], ["South America", 4]]}, "Science": {"n": 530, "s": [["Periodic table", 11], ["Animal", 9], ["Earth", 9], ["Bird", 8], ["Science", 8], ["Mammal", 7]]}, "People": {"n": 268, "s": [["United States", 29], ["United Kingdom", 15], ["President of the United States", 12], ["France", 5], ["British monarchy", 4], ["British Empire", 4]]}, "History": {"n": 206, "s": [["United Kingdom", 19], ["England", 13], ["World War II", 12], ["Roman Empire", 6], ["British monarchy", 5], ["British Empire", 5]]}, "Everyday life": {"n": 184, "s": [["Agriculture", 9], ["Fruit", 8], ["Plant", 7], ["Television", 6], ["Japan", 5], ["Film", 5]]}, "Countries": {"n": 179, "s": [["Africa", 20], ["Europe", 19], ["Asia", 8], ["United Nations", 7], ["North America", 6], ["South America", 6]]}, "Citizenship": {"n": 122, "s": [["United Kingdom", 14], ["United Nations", 6], ["Canada", 6], ["Human", 5], ["Democracy", 4], ["United States Constitution", 3]]}, "Design and Technology": {"n": 86, "s": [["London", 14], ["World War II", 6], ["Industrial Revolution", 6], ["Technology", 5], ["Computer", 4], ["Amtrak", 4]]}, "Language and literature": {"n": 67, "s": [["United Kingdom", 21], ["English language", 16], ["Europe", 15], ["England", 12], ["William Shakespeare", 12], ["Language", 8]]}, "Religion": {"n": 66, "s": [["Christianity", 18], ["Religion", 14], ["Roman Catholic Church", 11], ["Philosophy", 8], ["Islam", 8], ["Mythology", 6]]}, "Music": {"n": 45, "s": [["Music", 30], ["United Kingdom", 21], ["Musical instrument", 18], ["Jazz", 15], ["England", 13], ["Hip hop music", 10]]}, "IT": {"n": 37, "s": [["Computer", 54], ["Internet", 31], ["World Wide Web", 22], ["Microsoft Windows", 20], ["Computer science", 15], ["Programming language", 13]]}, "Business Studies": {"n": 33, "s": [["Currency", 15], ["Economics", 10], ["Finance", 7], ["Money", 7], ["Capitalism", 7], ["United Nations", 6]]}, "Mathematics": {"n": 24, "s": [["Mathematics", 66], ["Arithmetic", 14], ["Science", 12], ["Physics", 10], ["Differential equation", 9], ["Ancient Greece", 8]]}, "Art": {"n": 16, "s": [["Art", 34], ["Painting", 14], ["Renaissance", 12], ["Fine art", 10], ["Leonardo da Vinci", 9], ["Paris", 7]]}};const names=Object.keys(ST);
 $('#stChipRow').innerHTML=names.map((n,i)=>`<button class="chip${i?'':' on'}" data-m="${n}">${n}</button>`).join('');
 function draw(n){const d=ST[n],mx=Math.max(...d.s.map(r=>r[1]));
  $('#stList').innerHTML=`<p class="note" style="margin:4px 0 10px">${d.n} targets in this topic</p>`+d.s.map(([a,p])=>`<div style="display:flex;align-items:center;gap:12px;margin:6px 0"><span class="sans" style="width:230px;text-align:right">${a}</span><span style="display:inline-block;height:20px;width:${Math.max(4,380*p/mx)}px;background:var(--blue,#2a62a8)"></span><b class="sans">${p}%</b></div>`).join('')}
 draw(names[0]);chips('#stChips',draw)})();

/* ===== texture: the gold title catches the light under the pointer ===== */
(()=>{const l2=document.querySelector('.p0 h1.wiki .l2'),stage=document.getElementById('stage');
 if(!l2||!stage||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 stage.addEventListener('pointermove',e=>{l2.classList.add('foil');l2.querySelectorAll('.ch').forEach(c=>{const r=c.getBoundingClientRect();c.style.setProperty('--fx',(e.clientX-r.left)+'px');c.style.setProperty('--fy',(e.clientY-r.top)+'px')})},{passive:true});
 stage.addEventListener('pointerleave',()=>l2.classList.remove('foil'))})();

/* ===== gold threads: 2,500 real winning routes (data: assets/data/threads.json) ===== */
(()=>{const box=document.getElementById('threads');if(!box)return;
 const cv=document.getElementById('threadsCv'),ctx=cv.getContext('2d'),S=cv.width,C=S/2,R=S*0.36,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 fetch(box.dataset.src).then(r=>r.json()).then(T=>{
  const xy=T.xy.map(([x,y])=>{const r=Math.hypot(x,y),a=Math.atan2(y,x),r2=0.16+0.84*Math.pow(r,0.8);return[C+Math.cos(a)*r2*R,C+Math.sin(a)*r2*R]});
  const cap=document.getElementById('threadsCap');if(cap)cap.textContent=`${T.n_games.toLocaleString('en-US')} real winning games, drawn at random from the dataset. Labels: the hubs crossed by the most of these routes.`;
  function thread(p){if(p.length<2)return;ctx.beginPath();ctx.moveTo(...xy[p[0]]);
   for(let i=1;i<p.length;i++){const [x0,y0]=xy[p[i-1]],[x1,y1]=xy[p[i]],mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0;ctx.quadraticCurveTo(mx-dy*.18,my+dx*.18,x1,y1)}ctx.stroke()}
  function labels(){const small=cv.clientWidth<600,fs=small?Math.round(15*S/Math.max(1,cv.clientWidth)):38;
   ctx.globalCompositeOperation='source-over';ctx.font='500 '+fs+'px Hanken, Arial, sans-serif';const used=[];
   T.hubs.slice(0,small?4:6).forEach(([i,n,c])=>{const [x,y]=xy[i];let a={'United Kingdom':0.35,'Germany':0.82}[n]??Math.atan2(y-C,x-C); /* these two labels go on the right: on the left their lines cross Europe's cluster */
    while(used.some(u=>Math.abs(((a-u+Math.PI*3)%(Math.PI*2))-Math.PI)<0.42))a+=0.45;used.push(a);
    const lx=C+Math.cos(a)*R*1.02,ly=C+Math.sin(a)*R*1.02;
    /* leader line ending in a dot on the hub: dark outline first so it stays readable over the bright threads (u = 1 CSS pixel) */
    const u=S/Math.max(1,cv.clientWidth);ctx.lineCap='round';
    [['rgba(12,49,28,.75)',4,4],['#fff',1.75,3]].forEach(([col,w,r])=>{ctx.strokeStyle=ctx.fillStyle=col;ctx.lineWidth=w*u;
     ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(lx,ly);ctx.stroke();ctx.beginPath();ctx.arc(x,y,r*u,0,7);ctx.fill()});
    const txt=n,w=ctx.measureText(txt).width;let tx=Math.cos(a)>=0?lx+10:lx-10-w;tx=Math.max(12,Math.min(S-12-w,tx));
    ctx.textAlign='left';ctx.fillStyle='rgba(255,246,214,.95)';ctx.fillText(txt,tx,ly+(Math.sin(a)>0?fs*0.8:-8))})}
  let raf;function draw(){cancelAnimationFrame(raf);ctx.clearRect(0,0,S,S);ctx.lineWidth=1.3;ctx.strokeStyle='rgba(240,200,110,0.035)';ctx.globalCompositeOperation='lighter';
   const P=T.paths.slice().sort(()=>Math.random()-.5);
   if(reduce){P.forEach(thread);labels();return}
   let k=0;const per=Math.ceil(P.length/150);
   const step=()=>{for(let j=0;j<per&&k<P.length;j++,k++)thread(P[k]);if(k<P.length)raf=requestAnimationFrame(step);else labels()};step()}
  const go=()=>(document.fonts&&document.fonts.load?document.fonts.load('500 38px Hanken'):Promise.resolve()).then(draw,draw);
  let done=false;const start=()=>document.body.classList.contains('pre')?setTimeout(start,200):go();new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!done){done=true;start()}}),{threshold:.25}).observe(cv);
  const ag=document.getElementById('threadsAgain');if(ag)ag.onclick=go})})();


/* ===== Step 1: what a hub looks like (share of hubs for each kind of title, results_restructured.ipynb, part 4.2) ===== */
(()=>{const box=$('#chHub');if(!box)return;
 /* kind of title, example, number of hubs, number of articles, colour of its hubs */
 const R=[['Continent','Europe, Africa',6,7,'#197054'],['Official language','English language',11,14,'#388a78'],['Country (Europe, Asia, G20)','Switzerland, Japan',77,100,'#57a59b'],
  ['Century','19th century',17,22,'#68aab3'],['World religion','Islam, Christianity',6,10,'#79aeca'],['Empire, ancient civilization','Roman Empire',9,15,'#5e96c0'],['Field of study','Physics, Economics',16,37,'#437eb6'],
  ['Capital city','Madrid, Oslo',13,101],['Person','Marie Curie',16,676],['Animal, plant','Lion, Lemon',12,514],['Lake, river, mountain, island','Mount Everest',0,70],['Anything else','Water, Apollo 11',278,3038]];
 const W=930,x1=300,x2=770,nw=14,top=6,rh=37,gap=9,hg=56,ink='#1b1a1f',mu='#5f5d66',H=R.length*(rh+gap)-gap,f=n=>n.toLocaleString('en-US');
 const D=R.map(([name,ex,h,n,col],i)=>({name,ex,h,n,i,col:col||'#55525c',strong:!!col,g:h/n*rh,y:top+i*(rh+gap)}));   /* every kind has the same height rh; g = its share of hubs */
 const G=D.reduce((s,d)=>s+d.g,0),N=R.length*rh-G,y0=top+(H-G-N-hg)/2,y1=y0+G+hg,m=(x1+nw+x2)/2,tx=x2+nw+12;
 const band=(a,b,h,col,op,d)=>h>0?`<path class="k${d.i}" d="M${x1+nw} ${a.toFixed(1)}C${m} ${a.toFixed(1)} ${m} ${b.toFixed(1)} ${x2} ${b.toFixed(1)}V${(b+h).toFixed(1)}C${m} ${(b+h).toFixed(1)} ${m} ${(a+h).toFixed(1)} ${x1+nw} ${(a+h).toFixed(1)}Z" fill="${col}" opacity="${op}" data-t="${d.t}"/>`:'';
 let q0=y0,q1=y1,grey='',hubs='',lab='';
 D.forEach(d=>{d.t=`<b>${d.name}</b><br>${f(d.h)} hubs out of ${f(d.n)} articles`;
  grey+=band(d.y+d.g,q1,rh-d.g,'#b5b1bb',.42,d);q1+=rh-d.g;hubs+=band(d.y,q0,d.g,d.col,.78,d);q0+=d.g;
  lab+=`<g data-k="k${d.i}" data-t="${d.t}"><rect x="0" y="${d.y-3}" width="${x1+nw}" height="${rh+6}" fill="transparent"/><rect x="${x1}" y="${d.y}" width="${nw}" height="${rh}" fill="#cfccd4"/><rect x="${x1}" y="${d.y}" width="${nw}" height="${d.g}" fill="${d.col}"/><text x="${x1-64}" y="${d.y+16}" text-anchor="end" font-size="15" font-weight="600" fill="${ink}">${d.name}</text><text x="${x1-64}" y="${d.y+32}" text-anchor="end" font-size="13" fill="${mu}">${d.ex}</text><text x="${x1-12}" y="${d.y+25}" text-anchor="end" font-size="18" font-weight="600" fill="${d.strong?ink:mu}">${Math.round(100*d.h/d.n)}%</text></g>`});
 const c0=y0+G/2,c1=y1+N/2;
 lab+=`<rect x="${x2}" y="${y0}" width="${nw}" height="${G}" fill="${C.maroon}"/><text x="${tx}" y="${c0-4}" font-size="19" font-weight="600" fill="${C.maroon}">A hub</text><text x="${tx}" y="${c0+16}" font-size="14" fill="${mu}">only 10% of</text><text x="${tx}" y="${c0+34}" font-size="14" fill="${mu}">all articles</text>`
  +`<rect x="${x2}" y="${y1}" width="${nw}" height="${N}" fill="#b5b1bb"/><text x="${tx}" y="${c1-4}" font-size="19" font-weight="600" fill="${mu}">Not a hub</text><text x="${tx}" y="${c1+16}" font-size="14" fill="${mu}">90% of all articles</text>`;
 box.innerHTML=`<svg viewBox="0 0 ${W} ${top+H+6}" role="img" aria-label="Share of hubs for each kind of title: ${D.map(d=>d.name+' '+Math.round(100*d.h/d.n)+'%').join(', ')}">${grey+hubs+lab}</svg>`;bindTips('#chHub');
 /* hovering a kind of title brings out its ribbons */
 const s=box.firstChild;s.querySelectorAll('[data-k]').forEach(g=>{g.addEventListener('mouseenter',()=>{s.classList.add('on');s.querySelectorAll('.'+g.dataset.k).forEach(p=>p.classList.add('hi'))});g.addEventListener('mouseleave',()=>{s.classList.remove('on');s.querySelectorAll('.hi').forEach(p=>p.classList.remove('hi'))})})})();

/* ===== Step 2b: route finder; Step 2c: listed share ===== */
(()=>{const K=NEW.cards;$('#fdChips').innerHTML=K.map((c,i)=>`<button class="chip${i?'':' on'}" data-m="${i}">${c.k}</button>`).join('');
 const step=r=>`<div class="pathbar">${r.split(' → ').map(a=>`<span>${a}</span>`).join(' → ')}</div>`;
 const one=(c,p,n)=>{const how=p.easy?`<p style="margin:6px 0 0">Within 2 clicks of <b>${p.reach}%</b> of start pages. Winners mostly arrived from ${p.from_}.</p>`:`<p style="margin:6px 0 0">Only ${p.reach}% of start pages are within 2 clicks, but a short route leads there:</p>${step(p.route)}<p style="margin:0" class="note">Winners mostly arrived from ${p.from_}.</p>`;
  return `<div style="${n?'border-top:1px solid #ddd;margin-top:18px;padding-top:16px':''}"><div class="big" style="font-size:30px">${p.page}</div>
   <p style="margin:4px 0 10px">Links to <b>${p.lists}%</b> of the targets of this kind.</p>
   <p style="margin:0"><b class="sans">How to get there.</b></p>${how}
   <p style="margin:10px 0 0">Players who opened it in their first 5 moves won <b>${p.gap>0?'+':''}${p.gap} points</b> vs expected (95% CI ${p.lo} to ${p.hi}; ${p.opened} of ${c.games.toLocaleString('en-US')} games).${p.opened<30?' <span class="note">Few games: read it as a hint.</span>':''}</p></div>`};
 function draw(i){const c=K[+i];
  $('#fdCard').innerHTML=`<div class="card" style="margin:14px 0 6px"><p class="note" style="margin:0 0 10px">${c.kind}: ${c.pages.length>1?c.pages.length+' pages work':'one page works'}</p>${c.pages.map((p,n)=>one(c,p,n)).join('')}</div>`}
 draw(0);chips('#finder',draw);
 barChart('#chListed',{labels:['Level 1','Level 2','Level 3','Level 4','Level 5'],series:[NEW.listed],colors:[C.blue],h:240})})();

/* ---------- Is winning a skill, or luck? (split-half per player, and practice; results_p3.ipynb 2.0) ---------- */
(()=>{const A=document.getElementById('chSkillA');if(!A)return;const SK={"pts": [[-14.8, 23.3], [10.9, 9.0], [29.5, -22.9], [15.2, 30.0], [47.1, 39.4], [-7.5, 25.2], [-3.5, 10.7], [7.5, -3.3], [24.2, 1.4], [-2.0, -10.7], [44.0, 8.2], [25.8, -8.0], [1.7, -3.0], [-1.3, 12.5], [-16.7, -1.2], [9.0, 14.3], [14.9, 18.4], [12.6, 14.0], [16.3, 21.5], [47.9, 36.2], [-3.8, 16.0], [38.2, 29.5], [37.8, 13.3], [7.4, 3.8], [32.1, 15.8], [-8.4, 4.3], [15.5, 11.4], [6.8, -30.8], [54.2, 43.8], [7.8, 14.3], [19.2, 13.8], [10.0, 2.1], [-20.9, -11.1], [32.3, 33.5], [11.1, -3.0], [26.4, -15.0], [-13.0, -15.7], [-22.3, 15.8], [-1.5, 12.4], [-15.3, 8.6], [24.3, 12.0], [-0.4, 6.0], [13.5, 11.4], [34.9, 19.2], [21.2, -4.3], [-16.9, 12.3], [9.6, -1.7], [16.2, -12.8], [14.9, 10.5], [-42.8, 10.6], [-3.4, -22.0], [4.0, -23.7], [18.4, -4.0], [13.1, -4.5], [3.8, 8.6], [21.4, -55.7], [-18.4, -2.2], [-20.8, 7.6], [35.2, 43.3], [-21.0, -16.5], [-12.7, -6.6], [-1.5, -6.3], [6.5, 1.2], [6.1, 7.0], [-7.8, 52.5], [-29.5, 39.6], [-2.7, -22.7], [44.1, -24.3], [8.4, 9.4], [-15.7, -10.1], [1.4, 7.8], [0.7, 22.6], [12.2, 17.1], [15.0, -12.9], [-0.4, -1.0], [-19.3, -48.0], [-32.8, -7.0], [5.8, 2.6], [49.2, 17.7], [9.4, 8.3], [15.1, 27.2], [-5.8, -17.2], [8.9, -34.0], [10.0, 12.1], [15.2, 18.0], [10.2, 12.0], [22.0, -4.5], [-11.2, -16.0], [6.9, -19.3], [3.3, 16.1], [30.2, 1.1], [42.7, -29.7], [19.4, -25.6], [-19.8, 2.5], [-3.0, 18.2], [27.6, 41.2], [10.6, -22.6], [14.1, 22.9], [26.9, 15.6], [-36.7, -23.6], [21.1, -7.0], [-20.3, 46.0], [-1.6, -13.6], [22.7, -4.3], [11.3, 8.3], [15.2, 2.9], [12.5, -7.7], [23.7, -4.2], [-3.9, -20.1], [-11.7, -14.2], [-10.8, 24.7], [-16.9, 15.2], [17.7, 38.6], [-26.1, -19.6], [2.0, 12.6], [-59.1, 32.0], [9.5, 23.8], [-33.9, -26.7], [-5.1, -56.9], [14.4, -10.4], [30.8, -27.8], [-7.0, 0.5], [16.2, -1.3], [7.0, 31.0], [20.5, 30.4], [5.0, 5.1], [36.6, 14.1], [-9.5, -5.4], [42.1, 25.9], [40.9, 20.1], [-14.8, -0.7], [-1.4, 1.5], [-5.3, 20.2], [30.7, 9.3], [-18.0, 16.7], [-0.8, -0.4], [25.3, 17.2], [-44.3, -16.1], [5.5, 23.1], [-51.0, 5.0], [17.9, 24.8], [13.0, 0.1], [14.0, -35.7], [30.2, 19.1], [-18.9, -15.7], [-8.8, -15.9], [-6.4, 10.3], [-14.7, 24.2], [-36.1, -35.3], [-9.8, -7.8], [23.8, 43.5], [24.9, 20.3], [20.1, 9.2], [-52.3, 12.5], [3.2, 1.6], [34.5, 6.1], [5.7, -20.5], [4.0, 8.1], [8.3, -2.0], [-25.2, 10.1], [5.1, 28.8], [3.5, 6.8], [13.9, 43.1], [-8.9, -18.6], [26.4, 31.3], [0.6, 17.1], [36.2, 29.5], [-16.6, 9.7], [35.2, 25.3], [27.5, -7.5], [-5.8, -20.4], [21.8, 46.5], [47.4, 13.1], [18.5, 16.1], [-13.8, -20.8], [21.7, 0.6], [-5.8, -13.4], [-8.4, -34.1], [-17.8, -25.5], [0.4, -20.3], [-4.0, -27.5], [9.8, -43.5], [-10.6, 6.4], [32.6, 12.1], [5.9, -14.8], [24.6, 4.5], [0.8, -24.3], [42.2, 25.1], [-10.8, 11.7], [-2.1, -5.8], [14.7, 26.4], [20.9, 13.9], [44.7, -11.9], [-14.4, 14.6], [-5.3, 27.4], [36.5, 41.7], [-34.3, 0.9], [11.5, 18.3], [4.1, 18.3], [-26.7, 23.0], [9.8, -17.6], [11.9, -4.6], [-9.0, 25.5], [13.4, 3.5], [-12.6, -13.9], [-8.0, 30.9], [-6.7, 18.7], [0.3, 16.3], [40.0, -7.8], [-63.0, 20.8], [33.0, -0.2], [28.3, 5.1], [-18.2, 13.1], [-8.3, -14.8], [9.2, -20.8], [30.4, 50.6], [13.6, 34.2], [28.5, 13.7], [13.4, 47.3], [32.9, 43.2], [-1.4, 26.0], [13.9, 19.0], [-0.1, -11.9], [7.3, 1.4], [-21.8, -58.8], [-5.6, 11.9], [14.3, 7.8], [29.2, 41.5], [0.6, -9.3], [9.9, 7.9], [-3.7, -17.0], [2.5, -10.8], [-3.2, 0.3], [34.3, 33.9], [-0.5, 39.4], [4.4, 3.7], [14.1, 30.6], [-25.7, 45.0], [7.6, 19.5], [-37.1, -42.1], [37.6, 44.9], [-4.1, 33.6], [-2.7, -4.6], [-17.4, -34.2], [4.6, 0.3], [-3.4, 33.9], [0.2, -1.4], [-2.7, -11.5], [-6.2, 5.1], [-15.9, -16.1], [26.8, -35.4], [15.6, 13.3], [-10.9, -15.7], [17.1, -6.6], [22.2, -10.7], [5.6, -7.0], [-4.4, -3.8], [20.0, 12.4], [-16.2, 1.3], [21.6, -24.7], [22.5, 16.3], [-5.0, 6.0], [-66.0, 1.7], [23.0, -5.2], [1.9, 37.4], [-8.1, 25.6], [2.5, 7.7], [29.9, 41.6], [11.3, 9.0], [-19.6, 7.9], [2.4, 23.1], [22.8, 2.3], [19.0, 19.1], [28.4, 22.1], [40.1, -24.7], [22.0, 35.4], [44.2, 0.7], [-13.4, -7.1], [10.3, 12.1], [11.6, 0.2], [13.4, 9.5], [13.1, 2.9], [0.8, 4.1], [-15.9, 25.4], [5.1, 36.5], [-12.1, 6.9], [-1.0, -11.9], [13.4, -23.8], [-12.6, -35.7], [19.4, -5.3], [-39.1, -40.8], [17.0, -3.2], [0.7, 18.5], [-11.8, -12.3], [-35.1, -40.8], [21.4, 2.4], [-21.6, -3.1], [24.5, 29.1], [-4.0, 5.2], [-0.6, 4.4], [21.6, 20.6], [9.2, 24.1], [-7.2, -0.2], [-36.4, 12.4], [23.7, 7.1], [-9.8, -3.2], [50.4, 20.3], [63.1, 7.3], [19.7, -15.2], [0.1, 7.7], [-19.2, 1.5], [13.7, -9.5], [-4.6, -8.9], [9.8, -8.3], [34.6, -17.3], [19.3, -8.7], [17.4, -6.3], [-22.2, 7.5], [-25.5, 18.5], [21.5, 13.7], [6.9, 27.1], [29.2, -0.3], [20.0, 10.0], [16.5, 8.4], [-9.6, -50.9], [-12.0, -9.1], [13.3, 9.5], [20.0, 15.9], [-9.8, -13.9], [-20.4, 44.5], [8.6, -2.5], [-3.3, 2.2], [-12.2, 7.1], [10.7, 17.5], [19.1, 7.4], [-4.2, 0.4], [5.0, 2.1], [41.9, 4.6], [35.0, -39.4], [16.7, -1.7], [-0.1, -27.8], [-9.3, 26.4], [21.1, 14.2], [-15.7, 14.2], [-5.4, 46.2], [25.5, 26.0], [12.8, 4.8], [14.5, 16.1], [14.0, 54.2], [-36.0, -18.3], [-6.8, 5.6], [7.7, 26.5], [-15.4, -10.4], [24.6, 12.6], [-17.7, -4.1], [-9.1, -21.2], [27.5, 2.4], [12.9, 17.5], [-38.1, -15.4], [-16.8, -7.4], [-18.1, -26.1], [10.1, -5.8], [35.8, 2.1], [3.0, 26.2], [14.3, 8.3], [-3.7, -1.2], [14.8, 14.5], [18.2, -22.6], [-33.8, -30.8], [-10.3, -37.8], [3.1, -14.1], [-27.1, 8.8], [-1.1, 11.5], [30.1, -4.6], [-15.9, -7.5], [6.3, -12.8], [3.8, 4.6], [13.0, 11.5], [29.7, 5.5], [8.8, 7.5], [25.3, -4.7], [5.8, 40.2], [-6.0, 11.9], [23.9, 8.2], [9.5, 4.1], [-26.9, -8.4], [-42.2, 19.8], [43.1, 18.6], [20.3, -27.3], [5.7, 22.7], [12.4, 26.5], [-11.4, -17.9], [-1.5, -21.0], [25.3, 9.7], [-13.7, 55.8], [-3.9, -8.8], [-17.3, 35.9], [5.1, 28.5], [-2.5, -14.7], [8.7, 16.0], [6.0, -2.5], [32.9, -29.3], [13.3, 3.0], [2.1, 5.2], [16.0, 22.5], [16.1, -6.2], [40.1, 29.2], [7.4, 16.5], [9.6, -3.1], [33.6, -20.2], [7.1, -23.3], [-46.2, 38.1], [-7.8, 5.8], [38.7, 51.8], [16.0, -6.9], [26.8, -9.0], [29.1, 6.6], [-26.5, 14.9], [23.6, 21.3], [-20.3, -10.3], [17.7, 0.1], [-12.5, -2.0], [31.3, 34.5], [30.9, 50.4], [24.2, 20.5], [-16.1, -0.5], [20.6, 11.9], [7.4, -13.7], [-3.2, -15.2], [-2.6, 10.2], [3.8, 15.6], [21.0, 18.6], [21.1, 0.5], [0.4, 36.7], [-15.3, -4.4], [7.1, -1.1], [-5.6, 15.2], [40.8, -57.5], [21.1, 5.8], [3.4, -15.4], [25.0, -40.5], [2.4, 7.7], [19.3, 38.0], [29.2, 35.2], [25.1, 34.9], [25.0, 17.3], [3.7, -21.8], [11.0, 16.8], [46.7, 34.2], [32.9, 34.5], [16.8, -16.7], [-35.9, 40.3], [-1.1, -22.4], [-31.8, 10.1], [8.1, 1.3], [2.9, 5.7], [19.7, -26.9], [-25.1, -14.5], [-10.6, 41.1], [11.1, 22.5], [-0.1, 10.3], [52.9, 38.6], [26.4, -9.9], [12.9, -13.9], [30.2, 26.0], [20.9, 37.0], [-38.5, -5.1], [31.7, -7.1], [-17.9, -31.4], [5.3, 10.5], [23.8, 40.2], [17.2, -6.4], [11.7, -20.9], [46.4, 47.1], [-12.6, 6.6], [-13.5, 10.7], [-15.5, 9.7], [29.1, 7.0], [50.6, 25.3], [20.8, 6.5], [5.8, 26.9], [-7.2, 11.9], [-27.0, 7.0], [-11.9, -30.0], [-14.2, -5.4], [48.0, 25.5], [-32.4, 2.4], [4.7, 39.3], [8.2, 23.7], [-4.0, -13.8], [22.0, 12.5], [4.2, 18.7], [53.8, 55.8], [-1.3, -15.2], [-5.0, -22.6], [9.5, 12.3], [33.9, 9.7], [23.6, 24.6], [6.0, -8.8], [26.5, 16.1], [-14.2, -29.2], [-36.1, 29.3], [27.8, 6.5], [0.5, 22.6], [1.8, 36.2], [-13.3, -5.3], [17.2, -13.5], [9.5, 41.3], [-31.3, -17.3], [-46.8, 10.7], [18.0, -6.0], [-7.7, -18.5], [-27.7, -4.6], [14.7, -1.6], [1.6, 0.1], [-25.2, -4.5], [15.3, 6.4], [11.1, -0.7], [6.6, -11.6], [-3.1, -43.4], [47.9, 16.6], [21.2, -15.6], [-14.1, 35.3], [-7.4, -0.2], [9.2, 3.1], [11.4, 19.9], [6.2, 21.1], [9.7, 11.1], [-11.2, 22.9], [-5.2, 26.1], [13.7, -3.0], [6.2, -3.8], [5.6, -4.9], [3.8, 16.6], [-9.3, 10.2], [-9.6, 17.0], [29.9, 19.2], [11.5, -6.5], [11.5, 8.7], [4.8, -14.5], [-13.1, -25.9], [-4.2, -3.9], [-15.5, 15.3], [2.6, 29.5], [42.2, 29.8], [-22.9, -23.0], [12.6, 8.8], [33.5, 33.5], [-20.5, 14.9], [14.5, -12.5], [1.2, 21.0], [34.4, 8.2], [-9.4, 35.4], [14.1, -49.7], [-5.6, 17.2], [35.8, 21.1], [58.7, 36.0], [-16.2, 9.9], [24.7, 21.6], [0.8, -16.5], [24.8, -1.0], [20.6, 46.4], [45.9, 30.7], [-2.7, 46.5], [2.5, 1.4], [15.2, 20.7], [2.8, 0.1], [-15.8, 21.2], [-0.1, 31.0], [26.9, 19.2], [-10.2, 16.1], [23.7, 17.1], [35.0, -26.6], [30.5, 16.2], [16.5, 3.8], [-9.2, 3.3], [27.0, -7.8], [37.9, 13.2], [9.6, -5.7], [15.3, 56.3], [-37.9, -5.5], [-14.3, 22.2], [-35.9, -6.7], [14.7, -6.1], [8.1, 24.6], [18.2, 16.2], [16.2, 33.5], [33.8, 34.2], [-41.9, -31.4], [6.6, 20.4], [-3.5, 29.5], [52.4, 36.9], [-12.2, -25.8], [-43.2, 24.4], [8.1, -11.4], [-3.9, 10.0], [-21.6, 7.3], [-12.2, 22.5], [23.4, -14.3], [6.0, -4.3], [16.6, -13.9], [39.7, 39.5], [-17.4, 1.5], [18.1, 10.0], [-38.9, 1.1], [11.1, 57.7], [22.3, -2.0], [39.4, 21.9], [28.9, 44.7], [-0.7, 11.9], [23.0, -12.6], [-31.9, 39.4], [-19.5, -2.2], [-6.5, 13.1], [28.2, -2.8], [15.8, -14.5], [-17.9, -28.8], [5.0, 4.9], [-1.0, 48.7], [39.4, 20.8], [21.2, 2.4], [-6.3, 0.1], [-31.6, 35.1], [27.9, 20.3], [20.3, -6.2], [5.3, -4.8], [6.2, -6.5], [20.2, 31.2], [-24.4, -23.5], [45.1, 43.5], [-12.0, -8.1], [-13.4, -9.7], [-21.0, -1.5], [11.1, 11.3], [-25.8, -1.7], [10.9, -5.5], [15.6, 10.7], [7.1, 28.3], [-4.1, 12.7], [19.7, -17.7], [29.8, 38.4], [4.2, 15.3], [-9.1, 0.9], [13.3, -21.5], [4.3, 24.4], [45.3, 5.7], [-6.1, 19.2], [-36.0, 16.0], [15.8, 34.3], [-3.9, 20.3], [0.7, -39.0], [33.1, 6.6], [3.4, -8.9], [-12.8, 2.1], [-38.7, -15.8], [5.0, 14.1], [51.3, 25.9], [31.5, -17.0], [61.2, 43.0], [6.7, -5.0], [-6.6, 0.7], [2.1, -5.3], [17.5, 12.4], [34.6, -4.6], [15.4, -1.6], [5.4, 37.4], [-4.4, -1.4], [10.7, 20.7], [35.3, 35.8], [-62.7, -26.9], [-16.2, 8.7], [42.4, 37.2], [7.1, 35.8], [-11.1, -8.3], [15.4, 31.1], [-8.4, 9.8], [14.3, 0.9], [2.3, -27.0], [-13.1, -18.9], [-22.9, -7.9], [-26.1, -32.6], [-14.7, 14.0], [4.4, 8.2], [-20.6, -5.6], [15.4, 4.1], [14.2, 23.9], [16.5, 27.1], [-33.6, 12.2], [0.4, -0.4], [6.2, 56.5], [-18.7, -15.8], [-9.4, -9.6], [3.3, 12.5], [9.6, 16.5], [22.2, 12.9], [-11.1, -33.3], [38.5, -7.9], [16.0, 38.7], [-8.6, 13.8], [10.2, 42.8], [21.8, -14.4], [3.5, -7.6], [16.0, 35.2], [-1.6, 38.0], [-15.1, 2.6], [-7.3, 14.4], [-8.5, 18.0], [-34.2, 31.2], [3.5, 23.4], [-48.9, -18.5], [9.6, -18.2], [3.9, -13.4], [2.1, 28.2], [16.1, 2.9], [35.8, 18.8], [-32.5, -60.7], [-7.6, 26.3], [8.6, 25.8], [-2.4, 42.1], [-1.0, -32.0], [-16.8, 13.9], [8.9, -5.8], [4.6, 17.4], [40.5, -0.3], [2.9, -2.5], [-1.8, -31.8], [10.9, 26.8], [-9.4, -13.1], [-13.7, 45.4], [1.8, 18.4], [-0.3, 7.2], [20.7, 26.9], [25.0, 12.1], [3.7, 22.0], [31.3, 0.2], [22.3, 41.2], [-4.7, 27.3], [-12.2, -10.4], [1.7, -8.2], [36.1, 40.4], [10.6, 6.8], [-3.2, 24.6], [33.4, 29.4], [4.4, 23.1], [-53.3, -14.7], [22.7, 29.1], [-14.4, -30.5], [-24.8, 5.2], [34.7, 35.0], [-2.4, 18.2], [-2.5, -17.9], [42.1, -2.3], [41.6, -7.0], [8.0, 33.3], [-16.9, 9.4], [10.1, -1.3], [19.2, 14.0], [37.1, 18.3], [6.9, 1.4], [-38.9, -27.2], [-9.9, 29.3], [25.3, 10.8], [8.5, -0.3], [-1.3, -43.2], [32.1, 2.4], [43.8, 24.9], [46.4, 6.1], [29.4, -7.0], [-4.5, 10.0], [38.0, 40.9], [-12.9, 13.1], [3.1, 39.4], [20.3, 26.9], [20.1, 20.5], [23.7, 17.7], [-31.3, -16.0], [-8.5, 0.2], [-7.7, 1.4], [-15.8, -19.2], [30.8, 33.5], [17.5, -0.7], [-8.4, 11.4], [2.9, 15.5], [45.1, 27.5], [-6.2, -8.5], [-9.1, -4.4], [-11.6, -7.7], [22.4, 5.3], [20.2, 36.8], [0.7, -11.0], [7.8, 20.5], [-33.6, -17.2], [-29.3, -3.1], [25.3, -6.0], [-14.7, -21.2], [-9.2, 8.9], [-3.4, 28.9], [26.7, 5.3], [1.2, -31.5], [-33.0, -3.1], [17.2, 25.7], [2.0, 24.8], [17.9, -4.3], [-19.8, -28.0], [37.3, 20.1], [-7.4, 44.5], [38.2, 12.3], [-7.6, 18.8], [0.1, 10.8], [-14.2, 34.0], [-7.8, -17.8], [-17.8, -24.0], [33.7, -35.0], [36.2, 13.2], [-55.1, -52.0], [-33.0, -1.9], [-1.2, 1.7], [-25.5, -36.3], [-4.4, -30.9], [14.7, 40.3], [56.0, -1.7], [-31.4, -7.0], [1.4, 12.0], [-8.6, -5.9], [-38.6, -0.2], [32.5, -6.9], [42.5, 21.6], [14.5, 16.8], [-18.9, -4.1], [34.6, -10.5], [8.9, -21.8], [-38.8, -21.3], [32.1, -9.3], [8.2, 27.0], [39.3, 40.2], [25.2, 40.1], [-0.7, -13.4], [24.7, 20.2], [18.1, -0.8], [27.0, -5.8], [-25.0, -44.3], [43.7, 31.9], [3.9, -41.0], [2.1, -40.7], [10.0, 41.4], [20.2, 21.3], [-7.5, 3.1], [18.9, 24.0], [-15.8, 46.1], [-30.2, -36.1], [-10.7, 32.0], [14.5, -12.0], [-8.5, 23.1], [-16.7, 6.8], [23.0, 22.2], [1.5, 15.7], [20.5, 40.9], [13.4, -17.9], [33.7, 1.5], [12.5, -26.4], [14.9, 13.3], [-3.2, 18.6], [20.0, 30.3], [12.1, 3.0], [-8.3, 21.2], [10.1, 11.0], [52.0, -0.6], [11.4, 13.1], [-0.2, -7.4], [-3.2, 3.9], [-16.5, 6.8], [-26.1, -20.8], [-7.2, -15.7], [-3.1, -23.4], [33.1, 14.3], [19.0, 22.4], [34.3, -31.7], [-3.4, 29.1], [-24.8, 24.1], [5.1, 2.8], [-34.3, 3.7], [52.2, 45.5], [36.1, 26.4], [9.9, 19.7], [12.1, 35.6], [22.3, -17.9], [24.6, -1.4], [-20.2, 14.6], [9.8, 27.2], [-10.5, 6.0], [0.8, -20.7], [7.7, 15.5], [1.3, -2.4], [-17.0, -37.6], [31.1, 7.4], [31.1, 26.0], [-22.4, 30.2], [6.1, 25.8], [-3.8, -21.6], [-23.3, -8.3], [37.4, 13.6], [-39.6, -24.2], [26.9, -13.8], [28.4, 2.9], [-29.7, 10.5], [26.1, -9.3], [8.9, -9.0], [29.3, -3.3], [-4.7, 20.2], [11.9, 18.2], [-2.6, 17.2], [-17.2, -20.5], [5.2, -13.0], [-36.4, -40.8], [9.4, -20.3], [6.9, -0.1], [16.7, 33.5], [-5.1, -19.6], [-9.1, -19.8], [37.9, 23.9], [30.4, -18.9], [3.5, -7.7], [2.5, 39.6], [-24.3, 13.8], [47.5, -20.2], [17.9, 37.5], [36.5, -30.2], [26.9, 11.3], [6.3, 29.4], [2.7, -6.3], [17.5, -24.1], [-6.7, 25.4], [24.1, 16.2], [1.1, -10.6], [24.2, -9.8], [13.7, 29.5], [19.0, -41.7], [-10.0, -36.6], [40.9, 17.8], [11.8, 18.9], [2.8, -14.8], [6.1, 19.9], [23.6, -3.4], [24.7, 37.2], [-13.3, -35.0], [30.1, 49.7], [-12.8, -13.2], [52.0, -23.7], [-13.2, 11.3], [-8.0, -25.3], [23.9, -14.2], [-35.8, 11.0], [-4.0, 39.4], [-1.1, 2.3], [-6.7, -38.6], [19.2, 8.5], [-32.5, -17.0], [6.0, -18.7], [-9.0, -4.7], [-12.3, -15.6], [-18.0, 17.2], [-6.0, -23.7], [37.3, -6.4], [-2.7, -10.8], [-11.6, 39.1], [25.3, -29.7], [-9.2, -36.0], [33.5, 34.5], [-25.0, -1.0], [36.4, 38.1], [34.8, -9.7], [6.5, -10.6], [-32.2, -61.9], [-35.1, -15.5], [12.7, 3.9], [-0.7, -12.7], [-5.4, -10.1], [12.6, 46.5], [-0.0, 26.5], [47.7, 11.6], [6.4, 19.2], [33.7, 11.3], [-10.4, 14.8], [-1.1, 0.4], [5.8, 27.5], [15.4, 25.7], [25.0, -1.5], [6.2, -0.2], [-40.2, 4.9], [9.5, 23.5], [-11.0, -39.4], [27.2, 42.2], [41.1, -41.1], [-25.5, -2.2], [20.6, -10.3], [-25.8, 0.6], [-3.6, 30.6], [45.6, 38.6], [26.4, 46.1], [43.3, -33.5], [38.5, 55.7], [-4.1, 53.6], [40.5, 6.3], [51.9, 35.2], [43.7, 33.5], [3.2, -26.3], [-3.9, 9.0], [31.2, 34.2], [2.8, -11.7], [17.0, 0.5], [-0.6, 26.1], [5.1, -0.5], [-6.8, -3.7], [-18.7, 17.7], [4.9, 24.4], [-38.7, -29.9], [35.1, 46.9], [31.4, 23.4], [-9.1, -4.5], [-5.9, 7.7], [4.3, 1.8], [-29.1, -26.4], [13.7, 2.5], [-33.2, 14.7], [10.3, 54.8], [-5.2, 21.2], [-8.6, -0.6], [-4.5, 44.3], [-14.3, -20.6], [11.8, 29.5], [8.1, 0.8], [12.7, 18.9], [20.2, 10.6], [-9.0, 8.9], [4.0, -12.0], [-30.0, 6.1], [0.5, 14.1], [26.4, 14.3], [13.2, 18.4], [-1.1, 4.4], [-30.5, -25.8], [-9.8, 11.9], [-2.5, 8.8], [-3.4, 11.5], [-6.9, -11.9], [-5.6, 40.8], [10.5, -25.2], [13.6, 2.7], [10.7, -5.4], [15.7, 20.0], [36.4, 17.2], [21.6, 15.4], [7.0, -5.7], [24.9, 27.1], [-22.2, 0.9], [49.3, 41.4], [-50.5, -34.7], [21.5, 61.9], [4.7, -36.7], [23.4, 27.7], [13.2, 28.9], [-36.3, -0.3], [26.9, -5.0], [23.8, 43.9], [-12.2, 9.3], [20.1, -14.6], [-7.9, 16.5], [-0.5, -8.4], [40.5, 26.5], [6.5, -42.4], [-9.8, -11.9], [3.0, 0.5], [-5.8, 2.8], [2.6, -4.3], [18.5, -5.2], [5.2, 2.5], [1.0, -0.6], [14.1, -9.0], [23.4, 9.9], [-0.8, 32.6], [17.2, -61.0], [24.3, -5.6], [-12.7, 5.7], [3.8, -32.5], [16.6, 33.0], [6.9, 23.0], [26.5, 43.5], [8.7, 14.2], [-10.8, 6.7], [16.3, 14.5], [14.1, -18.2], [0.2, 26.2], [16.4, 21.0], [10.9, 1.2], [-6.4, 19.3], [35.0, 25.4], [-15.2, 19.4], [3.4, -11.2], [-3.7, 27.6], [23.9, 16.9], [27.2, 49.8], [-10.4, -24.2], [2.7, 6.1], [-10.3, 5.8], [33.3, 21.7], [-20.1, 14.9], [28.1, 34.8], [12.7, 39.9], [-31.4, -0.9], [-2.7, -21.2], [-23.6, 0.8], [26.1, 0.8], [-31.4, 5.9], [40.6, 53.2], [20.8, 30.6], [-7.2, 31.6], [49.3, -27.6], [-35.6, -4.2], [18.3, -6.6], [-14.4, -4.1], [-4.6, 20.8], [25.8, 0.9], [7.3, 9.3], [16.8, 25.5], [10.0, 29.4], [9.0, -15.4], [31.8, 28.9], [-32.1, -5.1], [46.0, -1.9], [-0.4, -30.9], [18.7, 44.1], [4.3, 15.1], [24.5, -3.7], [-3.0, 48.9], [27.7, 11.8], [-4.5, 5.4]], "slope": 0.26833885811616714, "icpt": 4.422505047553947, "between": [["1st", -0.0712, -0.0795, -0.0628, 11747], ["2nd\u20133rd", -0.0026, -0.0119, 0.0068, 10004], ["4th\u20137th", 0.038, 0.0267, 0.0493, 7996], ["8th\u201315th", 0.0506, 0.036, 0.0651, 5454], ["16th+", 0.0581, 0.0354, 0.0808, 4862]], "within": [["1st", -0.0111, -0.0368, 0.0146, 1136], ["2nd\u20133rd", 0.0193, 0.0027, 0.036, 2272], ["4th\u20137th", 0.0217, 0.0108, 0.0326, 4543], ["8th\u201315th", -0.0142, -0.0242, -0.0042, 5451], ["16th+", -0.0108, -0.0198, -0.0019, 4855]]},sm=innerWidth<600;
 const hand=`style="font-family:'Chalk','Segoe Print',cursive;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round"`;
 /* left: every player, odd games vs even games, with the two extremes and what we see */
 {const W=470,H=430,L=54,R=W-14,T=16,B=H-46,lo=-70,hi=70,x=v=>L+(R-L)*(v-lo)/(hi-lo),y=v=>B-(B-T)*(v-lo)/(hi-lo),m=6;let s='';
  [-60,-30,0,30,60].forEach(v=>{s+=`<line x1="${x(v)}" x2="${x(v)}" y1="${T}" y2="${B}" stroke="#f0eef1"/><line x1="${L}" x2="${R}" y1="${y(v)}" y2="${y(v)}" stroke="#f0eef1"/><text x="${x(v)}" y="${B+18}" text-anchor="middle" font-size="11.5" fill="#888">${v>0?'+':''}${v}</text><text x="${L-8}" y="${y(v)+4}" text-anchor="end" font-size="11.5" fill="#888">${v>0?'+':''}${v}</text>`});
  s+=SK.pts.map(([a,b])=>`<circle cx="${x(Math.max(lo,Math.min(hi,a)))}" cy="${y(Math.max(lo,Math.min(hi,b)))}" r="2.4" fill="${C.blue}" opacity=".22"/>`).join('');
  s+=`<line x1="${x(lo)}" y1="${y(lo)}" x2="${x(hi)}" y2="${y(hi)}" stroke="#1b1a1f" stroke-width="1.6" stroke-dasharray="6 5"/>`;
  s+=`<line x1="${x(lo)}" y1="${y(m)}" x2="${x(hi)}" y2="${y(m)}" stroke="#1b1a1f" stroke-width="1.6" stroke-dasharray="2 5"/>`;
  s+=`<line x1="${x(lo)}" y1="${y(SK.icpt+SK.slope*lo)}" x2="${x(hi)}" y2="${y(SK.icpt+SK.slope*hi)}" stroke="${C.maroon}" stroke-width="4" stroke-linecap="round"/>`;
  NEW.skill.forEach(([a,v,l,h,k],i)=>{s+=`<g data-t="<b>${['Worst','2nd','3rd','4th','Best'][i]} fifth of players</b> in their odd games (${a>0?'+':''}${a} points)<br>in their even games: ${v>0?'+':''}${v} points (95% CI ${l} to ${h})<br>${k} players"><line x1="${x(a)}" x2="${x(a)}" y1="${y(l)}" y2="${y(h)}" stroke="${C.maroon}" stroke-width="2"/><circle cx="${x(a)}" cy="${y(v)}" r="7" fill="#fff" stroke="${C.maroon}" stroke-width="3"/></g>`});
  s+=`<text x="${x(30)}" y="${y(62)}" font-size="${sm?22:21}" ${hand} fill="#1b1a1f">all skill</text><text x="${x(36)}" y="${y(m)+26}" font-size="${sm?22:21}" ${hand} fill="#1b1a1f">all luck</text><text x="${x(-66)}" y="${y(-30)}" font-size="${sm?24:23}" ${hand} fill="${C.maroon}">what we see</text>`;
  s+=`<text x="${(L+R)/2}" y="${H-6}" text-anchor="middle" font-size="12" fill="#666">odd-numbered games: points vs expected</text><text x="14" y="${(T+B)/2}" transform="rotate(-90 14 ${(T+B)/2})" text-anchor="middle" font-size="12" fill="#666">even-numbered games</text>`;
  A.innerHTML=`<p class="title" style="text-align:center">The same players, in two halves of their games</p>`+svg(W,H,s);bindTips('#chSkillA')}
 /* right: does the same player improve? each game against the player's own average */
 {const Wn=SK.within,lab=['1st','2nd–3rd','4th–7th','8th–15th','16th+'],W=470,H=430,L=54,R=W-20,T=40,B=H-70,lo=-8,hi=8,x=i=>L+(R-L)*(i+.5)/5,y=v=>B-(B-T)*(v-lo)/(hi-lo);let s='';
  [-8,-4,0,4,8].forEach(v=>s+=`<line x1="${L}" x2="${R}" y1="${y(v)}" y2="${y(v)}" stroke="${v?'#f0eef1':'#999'}"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end" font-size="11.5" fill="#888">${v>0?'+':''}${v}</text>`);
  lab.forEach((l,i)=>s+=`<text x="${x(i)}" y="${B+20}" text-anchor="middle" font-size="12">${l}</text>`);
  const p=Wn.map((r,i)=>[x(i),y(100*r[1])]);
  s+=`<polyline points="${p.map(q=>q.join(',')).join(' ')}" fill="none" stroke="${C.maroon}" stroke-width="4" stroke-linejoin="round"/>`;
  s+=Wn.map((r,i)=>`<g data-t="<b>${lab[i]} game</b> of a player<br>${r[1]>0?'+':''}${(100*r[1]).toFixed(1)} points vs that player's own average (95% CI ${(100*r[2]).toFixed(1)} to ${(100*r[3]).toFixed(1)})"><line x1="${x(i)}" x2="${x(i)}" y1="${y(100*r[2])}" y2="${y(100*r[3])}" stroke="${C.maroon}" stroke-width="1.6"/><circle cx="${x(i)}" cy="${y(100*r[1])}" r="5.5" fill="${C.maroon}"/></g>`).join('');
  s+=`<text x="${(L+R)/2}" y="${y(6.2)}" text-anchor="middle" font-size="${sm?22:21}" ${hand} fill="${C.maroon}">no steady improvement</text>`;
  s+=`<text x="${(L+R)/2}" y="${B+44}" text-anchor="middle" font-size="12" fill="#666">which game of the player it is</text><text x="14" y="${(T+B)/2}" transform="rotate(-90 14 ${(T+B)/2})" text-anchor="middle" font-size="12" fill="#666">points vs the player's own average</text>`;
  document.getElementById('chSkillB').innerHTML=`<p class="title" style="text-align:center">Does the same player improve?</p>`+svg(W,H,s);bindTips('#chSkillB')}
})();

/* ---------- How the topics connect: topic network, links going out or coming in (results_p3.ipynb 1.7) ---------- */
(()=>{const box=document.getElementById('tmap');if(!box)return;
 const TM={"Art": {"n": 37, "inward": 13, "reach": 3.05, "near": [["Countries", 2.4], ["Religion", 2.9], ["Citizenship", 3.0]], "out": [["People", 18.2], ["History", 15.4]], "inn": [["Geography", 18.0], ["People", 17.6]], "gap": [-2.9, -9.2, 3.4], "art": 0.8, "stops": 0.4, "rank": 4}, "Business Studies": {"n": 85, "inward": 15, "reach": 3.05, "near": [["Countries", 2.3], ["Citizenship", 2.8], ["Geography", 2.9]], "out": [["Geography", 30.4], ["Countries", 19.5]], "inn": [["Geography", 33.2], ["Countries", 10.7]], "gap": [-10.6, -14.6, -6.7], "art": 1.8, "stops": 1.2, "rank": 5}, "Citizenship": {"n": 206, "inward": 17, "reach": 2.99, "near": [["Countries", 2.3], ["Business Studies", 2.9], ["Geography", 2.9]], "out": [["Geography", 27.0], ["Countries", 16.4]], "inn": [["Geography", 25.1], ["People", 15.9]], "gap": [-9.7, -12.2, -7.2], "art": 4.5, "stops": 5.2, "rank": 2}, "Countries": {"n": 92, "inward": 27, "reach": 2.47, "near": [["Citizenship", 2.6], ["Geography", 2.6], ["Business Studies", 2.7]], "out": [["Geography", 31.7], ["History", 10.3]], "inn": [["Geography", 26.1], ["History", 13.4]], "gap": [10.4, 7.8, 13.1], "art": 2.0, "stops": 15.6, "rank": 1}, "Design and Technology": {"n": 231, "inward": 12, "reach": 3.48, "near": [["Countries", 2.5], ["Geography", 3.0], ["Citizenship", 3.0]], "out": [["Geography", 30.4], ["Countries", 15.2]], "inn": [["Geography", 21.6], ["History", 14.6]], "gap": [-3.6, -6.1, -1.1], "art": 5.0, "stops": 1.9, "rank": 13}, "Everyday life": {"n": 351, "inward": 19, "reach": 3.36, "near": [["Countries", 2.4], ["Geography", 2.9], ["Citizenship", 2.9]], "out": [["Geography", 25.0], ["Countries", 16.5]], "inn": [["Geography", 27.0], ["Science", 16.8]], "gap": [-8.9, -10.1, -7.7], "art": 7.6, "stops": 6.5, "rank": 10}, "Geography": {"n": 952, "inward": 46, "reach": 3.01, "near": [["Countries", 2.3], ["Citizenship", 2.9], ["Business Studies", 2.9]], "out": [["Countries", 13.4], ["History", 7.8]], "inn": [["Science", 10.8], ["History", 10.5]], "gap": [7.1, 6.0, 8.2], "art": 20.7, "stops": 28.0, "rank": 3}, "History": {"n": 508, "inward": 26, "reach": 3.13, "near": [["Countries", 2.3], ["Citizenship", 2.9], ["Geography", 2.9]], "out": [["Geography", 25.3], ["Countries", 14.4]], "inn": [["Geography", 20.0], ["People", 12.9]], "gap": [-2.6, -9.0, 3.7], "art": 11.0, "stops": 8.6, "rank": 7}, "IT": {"n": 79, "inward": 42, "reach": 3.6, "near": [["Countries", 2.8], ["Business Studies", 3.3], ["Citizenship", 3.4]], "out": [["Geography", 8.6], ["Science", 7.1]], "inn": [["Everyday life", 12.4], ["Science", 8.4]], "gap": [3.7, -0.8, 8.3], "art": 1.7, "stops": 1.0, "rank": 15}, "Language and literature": {"n": 183, "inward": 21, "reach": 3.38, "near": [["Countries", 2.5], ["Citizenship", 3.0], ["Art", 3.0]], "out": [["Geography", 24.5], ["Countries", 11.9]], "inn": [["Geography", 23.3], ["People", 14.7]], "gap": [-8.0, -10.5, -5.6], "art": 4.0, "stops": 3.1, "rank": 12}, "Mathematics": {"n": 43, "inward": 34, "reach": 3.31, "near": [["Countries", 2.8], ["Art", 3.2], ["Religion", 3.2]], "out": [["People", 16.2], ["Science", 11.0]], "inn": [["People", 17.9], ["Science", 15.9]], "gap": [6.9, 0.8, 12.9], "art": 0.9, "stops": 0.6, "rank": 9}, "Music": {"n": 96, "inward": 28, "reach": 3.37, "near": [["Countries", 2.4], ["Geography", 3.0], ["Citizenship", 3.0]], "out": [["Geography", 24.0], ["Countries", 16.0]], "inn": [["People", 17.8], ["Geography", 14.7]], "gap": [1.3, -2.1, 4.6], "art": 2.1, "stops": 0.8, "rank": 11}, "People": {"n": 584, "inward": 15, "reach": 3.21, "near": [["Countries", 2.4], ["Citizenship", 2.9], ["Geography", 2.9]], "out": [["Geography", 25.9], ["Countries", 12.6]], "inn": [["History", 17.8], ["Geography", 12.0]], "gap": [3.8, 2.1, 5.5], "art": 12.7, "stops": 5.4, "rank": 8}, "Religion": {"n": 116, "inward": 23, "reach": 3.07, "near": [["Countries", 2.5], ["Art", 3.0], ["Citizenship", 3.0]], "out": [["Geography", 17.5], ["People", 16.0]], "inn": [["Geography", 20.0], ["People", 19.1]], "gap": [2.8, 0.3, 5.2], "art": 2.5, "stops": 2.5, "rank": 6}, "Science": {"n": 1035, "inward": 59, "reach": 3.56, "near": [["Countries", 2.6], ["Geography", 3.1], ["Citizenship", 3.2]], "out": [["Geography", 17.4], ["Countries", 5.9]], "inn": [["Geography", 11.1], ["Everyday life", 5.9]], "gap": [2.9, 1.2, 4.5], "art": 22.5, "stops": 19.2, "rank": 14}},names=Object.keys(TM).sort((a,b)=>TM[b].gap[0]-TM[a].gap[0]);
 const short={'Business Studies':'Business','Language and literature':'Language & lit.','Design and Technology':'Design & tech.'};
 let sel='Countries',mode='out';
 const W=700,H=620,cx=W/2,cy=H/2+4,RR=196,rad=n=>7+1.15*Math.sqrt(TM[n].n);
 const pos={};names.forEach((n,i)=>{const a=-Math.PI/2+2*Math.PI*i/names.length;pos[n]=[cx+RR*Math.cos(a),cy+RR*Math.sin(a),a]});
 const mix=(a,b,t)=>'#'+[0,2,4].map(i=>Math.round(parseInt(a.substr(i+1,2),16)*(1-t)+parseInt(b.substr(i+1,2),16)*t).toString(16).padStart(2,'0')).join('');
 const col=n=>{const g=TM[n].gap[0],t=Math.min(1,Math.abs(g)/10.6);return g>=0?mix('#eef2f8','#2a62a8',.15+.85*t):mix('#f7f0dd','#e3b23c',.15+.85*t)};
 const fmt=v=>(v>0?'+':'')+v.toFixed(1);
 function edge(a,b,w,hot){const [x1,y1]=pos[a],[x2,y2]=pos[b],dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy),r1=rad(a)+3,r2=rad(b)+4;
  const sx=x1+dx*r1/d,sy=y1+dy*r1/d,ex=x2-dx*r2/d,ey=y2-dy*r2/d,mx=(sx+ex)/2-(ey-sy)*.12,my=(sy+ey)/2+(ex-sx)*.12;
  return `<path d="M${sx},${sy} Q${mx},${my} ${ex},${ey}" fill="none" stroke="${hot?C.blue:'#d9d6dc'}" stroke-width="${1+w*.22}" stroke-opacity="${hot?.9:.75}" marker-end="url(#${hot?'ahHot':'ahCold'})" data-t="<b>${a} → ${b}</b><br>${mode==='out'?`${w}% of ${a}'s links go to ${b}`:`${w}% of ${b}'s in-links come from ${a}`}"/>`}
 function draw(){let s=`<defs><marker id="ahCold" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M0,0L10,5L0,10z" fill="#cfccd3"/></marker><marker id="ahHot" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0,0L10,5L0,10z" fill="${C.blue}"/></marker></defs>`;
  const E=[];names.forEach(n=>{if(mode==='out')TM[n].out.forEach(([b,w])=>E.push([n,b,w,n===sel]));else TM[n].inn.forEach(([a,w])=>E.push([a,n,w,n===sel]))});
  E.sort((p,q)=>p[3]-q[3]).forEach(e=>s+=edge(...e));
  names.forEach(n=>{const [x,y,a]=pos[n],r=rad(n),on=n===sel,lx=x+(r+10)*Math.cos(a),ly=y+(r+10)*Math.sin(a),anc=Math.cos(a)>.25?'start':Math.cos(a)<-.25?'end':'middle';
   s+=`<g class="tm-node" data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${r}" fill="${col(n)}" stroke="${on?'#1b1a1f':'#5f5d66'}" stroke-width="${on?4:1}" data-t="<b>${n}</b><br>${TM[n].n} articles · as a target, same level: ${fmt(TM[n].gap[0])} points"/>`+
    `<text x="${lx}" y="${ly+(Math.sin(a)>.5?12:Math.sin(a)<-.5?-4:5)}" text-anchor="${anc}" font-size="14" font-weight="${on?700:400}">${short[n]||n}</text></g>`});
  box.querySelector('#tmSvg').innerHTML=svg(W,H,s);bindTips('#tmap #tmSvg');
  box.querySelectorAll('.tm-node').forEach(g=>g.onclick=()=>{sel=g.dataset.n;draw()});
  const d=TM[sel],g=d.gap,rk=d.rank===1?'the closest of the 15 topics':d.rank===15?'the farthest of the 15 topics':`${d.rank}${['th','st','nd','rd'][d.rank]||'th'} closest of 15`;
  box.querySelector('#tmPanel').innerHTML=`<div class="tm-name">${sel}</div><p class="note" style="margin:0 0 18px">${d.n.toLocaleString('en-US')} articles · click a topic to change</p>
   <p>Reached in <b>${d.reach.toFixed(2)} clicks</b> on average <span class="note">(${rk})</span></p>
   <p style="margin-bottom:4px">Nearest topics from here:</p><div class="tm-list">${d.near.map(([t,v])=>`<div>${t} <span class="note">${v} clicks</span></div>`).join('')}</div>
   <p style="margin:14px 0 4px">${mode==='out'?'Its links go mostly to:':'Its in-links come mostly from:'}</p><div class="tm-list">${(mode==='out'?d.out:d.inn).map(([t,v])=>`<div>${t} <span class="note">${Math.round(v)}%</span></div>`).join('')}</div>
   <p style="margin:14px 0 4px">Its links that stay inside it: <b>${d.inward}%</b></p>
   <p>On shortest routes: <b>${d.stops}%</b> of the stops, for ${d.art}% of the articles.</p>
   <p style="margin:14px 0 0">As a target, same level:</p><div class="tm-big" style="color:${g[0]>=0?C.blue:'#b8860b'}">${fmt(g[0])} points</div><p class="note" style="margin:0">95% CI ${fmt(g[1])} to ${fmt(g[2])}</p>
   <div class="legend" style="margin-top:18px"><span><i style="background:#2a62a8"></i>easier than its level</span><span><i style="background:#e3b23c"></i>harder than its level</span></div>
   <p class="note" style="margin:4px 0 0">${mode==='out'?'Arrows: each topic’s 2 biggest flows of links to other topics.':'Arrows: the 2 topics that send each topic the most in-links.'} Selected topic in blue.</p>`}
 draw();chips('#tmap',m=>{mode=m;draw()})})();
