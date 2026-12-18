/* ---------- helpers ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const C={maroon:'#75e3ae',gold:'#ffdc83',blue:'#7bc8f5',orange:'#75e3ae',green:'#2f8f6b',grey:'#8a8590'};
const RAMP=['#c9dcf0','#8db4de','#4a86c5','#1f4e8c'];
const tt=$('#tt');
function tip(el,html){el.addEventListener('mousemove',e=>{tt.style.display='block';tt.innerHTML=html;tt.style.left=Math.min(e.clientX+14,innerWidth-270)+'px';tt.style.top=e.clientY+14+'px'});el.addEventListener('mouseleave',()=>tt.style.display='none')}
function svg(w,h,inner){return `<svg viewBox="0 0 ${w} ${h}" role="img">${inner}</svg>`}
function bindTips(root){$$(root+' [data-t]').forEach(e=>tip(e,e.dataset.t))}
function chips(sel,cb){$$(sel+' .chip').forEach(b=>b.onclick=()=>{$$(sel+' .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');cb(b.dataset.m)})}
const clamp=(a,b,c)=>Math.max(b,Math.min(c,a));
/* data of the route finder, skill, Countries chart and route browser (results_p3.ipynb) */
const NEW={"transit":[["Geography",20.7,28.0],["Science",22.5,19.2],["Countries",2.0,15.6],["History",11.0,8.6],["Everyday life",7.6,6.5],["People",12.7,5.4],["Citizenship",4.5,5.2],["Language and literature",4.0,3.1],["Religion",2.5,2.5],["Design and Technology",5.0,1.9],["Business Studies",1.8,1.2],["IT",1.7,1.0],["Music",2.1,0.8],["Mathematics",0.9,0.6],["Art",0.8,0.4]],"skill":[[-24.4,-2.7,-5.5,0.2,228],[-4.9,4.0,1.2,6.8,227],[6.2,5.9,3.4,8.4,227],[17.6,9.1,6.4,11.7,227],[35.2,13.8,10.9,16.7,227]],"cards":[{"k":"an element or chemical","kind":"Chemistry","games":818,"pages":[{"page":"Periodic table","lists":69,"gap":23.9,"lo":19.3,"hi":28.5,"opened":192,"reach":19,"easy":false,"route":"Iron → Chemical element → Periodic table","from_":"Chemical element, Chemistry, Hydrogen"},{"page":"Gold","lists":19,"gap":17.3,"lo":4.1,"hi":30.5,"opened":30,"reach":65,"easy":true,"route":null,"from_":"Africa, Alchemy, Periodic table"}]},{"k":"physics or space","kind":"Physics","games":1088,"pages":[{"page":"Solar System","lists":19,"gap":12.7,"lo":6.3,"hi":19.2,"opened":185,"reach":34,"easy":false,"route":"Moon → Solar System","from_":"Earth, Asteroid, Moon"},{"page":"Jupiter","lists":16,"gap":24.8,"lo":5.1,"hi":44.6,"opened":10,"reach":18,"easy":false,"route":"Sun → Jupiter","from_":"Asteroid, Solar System, Planet"},{"page":"Physics","lists":27,"gap":11.4,"lo":2.7,"hi":20.1,"opened":69,"reach":42,"easy":false,"route":"Science → Physics","from_":"Science, Gravitation, Chemistry"}]},{"k":"a maths article","kind":"Mathematics","games":193,"pages":[{"page":"Mathematics","lists":53,"gap":21.3,"lo":8.2,"hi":34.4,"opened":93,"reach":57,"easy":true,"route":null,"from_":"Science, Brain, Arithmetic"}]},{"k":"an African place","kind":"African Geography","games":304,"pages":[{"page":"Africa","lists":85,"gap":21.7,"lo":13.2,"hi":30.2,"opened":140,"reach":86,"easy":true,"route":null,"from_":"Europe, North Africa, India"}]},{"k":"a Latin-American place","kind":"Central and South American Geography","games":239,"pages":[{"page":"Spanish language","lists":39,"gap":28.4,"lo":20.4,"hi":36.4,"opened":13,"reach":83,"easy":true,"route":null,"from_":"Latin, Spain, Language"},{"page":"Brazil","lists":29,"gap":20.1,"lo":6.7,"hi":33.5,"opened":27,"reach":80,"easy":true,"route":null,"from_":"Theatre, South America, Atlantic Ocean"},{"page":"South America","lists":57,"gap":22.2,"lo":12.3,"hi":32.0,"opened":62,"reach":76,"easy":true,"route":null,"from_":"North America, Earth, Brazil"},{"page":"North America","lists":46,"gap":15.3,"lo":5.3,"hi":25.4,"opened":38,"reach":87,"easy":true,"route":null,"from_":"United States, Earth, Continent"}]},{"k":"an Asian place","kind":"Geography of Asia","games":303,"pages":[{"page":"Asia","lists":49,"gap":18.9,"lo":10.7,"hi":27.0,"opened":67,"reach":84,"easy":true,"route":null,"from_":"Europe, Earth, Africa"}]},{"k":"a country","kind":"Countries","games":197,"pages":[{"page":"Middle East","lists":27,"gap":22.8,"lo":14.0,"hi":31.6,"opened":12,"reach":84,"easy":true,"route":null,"from_":"Egypt, Asia, Arabic language"}]},{"k":"weather or climate","kind":"Climate and the Weather","games":217,"pages":[{"page":"Global warming","lists":24,"gap":20.8,"lo":6.3,"hi":35.2,"opened":22,"reach":40,"easy":false,"route":"Earth → Global warming","from_":"Climate, Greenhouse effect, Fossil fuel"},{"page":"Weather","lists":41,"gap":19.8,"lo":4.6,"hi":34.9,"opened":18,"reach":23,"easy":false,"route":"Climate → Weather","from_":"Climate, Temperate, Meteorology"}]},{"k":"a US president","kind":"USA Presidents","games":152,"pages":[{"page":"President of the United States","lists":100,"gap":12.6,"lo":2.2,"hi":22.9,"opened":77,"reach":55,"easy":true,"route":null,"from_":"United States, Washington, D.C., George W. Bush"}]},{"k":"a food or plant","kind":"Food and agriculture","games":1662,"pages":[{"page":"Fruit","lists":26,"gap":22.9,"lo":13.4,"hi":32.4,"opened":128,"reach":41,"easy":false,"route":"Agriculture → Fruit","from_":"Agriculture, Apple, Plant"},{"page":"Bread","lists":23,"gap":19.3,"lo":3.3,"hi":35.3,"opened":11,"reach":11,"easy":false,"route":"Wheat → Bread","from_":"Wheat, Yeast, Cereal"},{"page":"Agriculture","lists":19,"gap":5.3,"lo":1.9,"hi":8.7,"opened":444,"reach":84,"easy":true,"route":null,"from_":"Mexico, United States, Scotland"}]},{"k":"a video game","kind":"Computer and Video games","games":165,"pages":[{"page":"Nintendo","lists":53,"gap":31.2,"lo":14.5,"hi":47.9,"opened":25,"reach":18,"easy":false,"route":"Japan → Nintendo","from_":"Japan, Computer and video games, Nintendo Entertainment System"}]}],"listed":[93,88,87,68,57],"prof":{"1":[3.24,4.99,5.11,5.15,5.11,4.6],"2":[3.03,4.86,4.9,4.79,4.54,3.61],"3":[3.05,5.22,5.07,4.86,4.44,2.75],"4":[2.91,5.12,4.91,4.61,4.06,1.98],"5":[2.79,5.11,4.92,4.5,3.38,1.25]},"show":{"1":[[["Invertebrate",37],["Mammal",199],["Human",165],["Culture",97]],[["New Caledonia",24],["Pacific Ocean",185],["Indian Ocean",119],["Saudi Arabia",110]],[["Voting",13],["Democracy",153],["Nazi Germany",140],["Berlin",138]],[["Virus",34],["Ottoman Empire",164],["Austria",232],["Nazism",122],["Adolf Hitler",109]],[["Banana",42],["Buddhism",144],["Religion",168],["Christianity",343],["Jesus",116]],[["Cat",31],["Color",157],["Human",165],["Science",135],["Technology",70],["Computer",87]]],"2":[[["Heliocentrism",17],["Physics",128],["Chemistry",81],["Periodic table",110],["Arsenic",34]],[["Congo River",26],["Copper",156],["Periodic table",110],["Selenium",23]],[["Babylonia",33],["Ancient Egypt",124],["Archaeology",77],["Paleontology",29]],[["Jorge Luis Borges",16],["Argentina",189],["Antarctica",104],["Penguin",26]],[["Organization",14],["Human",165],["Mammal",199],["Dinosaur",98],["Cretaceous",85],["Jurassic",47]],[["Stratford-upon-Avon",7],["Aluminium",107],["Chemical element",138],["Periodic table",110],["Krypton",30]]],"3":[[["Cryptography",20],["Pakistan",189],["Afghanistan",143],["Morphine",11]],[["Pyramid",15],["Earth",269],["Plant",185],["Seed",72],["Bean",17]],[["Stone Age",23],["Copper",156],["Chemical element",138],["Periodic table",110],["Plutonium",37]],[["Amazon River",20],["Atlantic Ocean",250],["Great Britain",180],["Roman Britain",31],["Hadrian's Wall",14]],[["Dorset",32],["Philosophy",190],["Religion",168],["Agnosticism",12]],[["Pea",19],["Latin",443],["Science",135],["Chemistry",81],["Periodic table",110],["Rhodium",13]]],"4":[[["Acceleration",20],["Physics",128],["Chemistry",81],["Salt",76],["Potassium",71],["Potassium iodide",6]],[["Archimedes",13],["Philosophy",190],["Biology",85],["Charles Darwin",56],["Galápagos Islands",10]],[["Minoan civilization",17],["Gold",179],["Periodic table",110],["Einsteinium",9]],[["Ant",27],["Earth",269],["Antarctica",104],["Snow",59],["Avalanche",10]],[["Fox",22],["Sanskrit",100],["Vietnam",146],["Cambodia",85],["Angkor Wat",5]],[["Oat",11],["Nitrogen",109],["Periodic table",110],["Fermium",7]]],"5":[[["Goose",18],["Bird",237],["Insect",105],["Bee",25],["Honey bee",1]],[["Set",12],["Mathematics",151],["Science",135],["Chemistry",81],["Periodic table",110],["Nickel",51],["Raney nickel",1]],[["Mammoth",13],["Mammal",199],["Human",165],["Literature",80],["Novel",77],["Pride and Prejudice",3]],[["Euclidean geometry",13],["Gravitation",114],["Mineral",121],["Diamond",68],["Volcanic pipe",2]],[["Milk",41],["Water",191],["Hydrogen",155],["Quantum mechanics",62],["Neutron",120],["Electric charge",42],["Isospin",2]],[["Code of Hammurabi",8],["Slavery",118],["American Civil War",145],["Mississippi River",57],["Mark Twain",33],["Mark Twain House",1]]]}};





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
 const small=innerWidth<600,W=small?384:720,bw=small?54:92,gap=small?14:40,x0=(W-5*bw-4*gap)/2+12,top=34,base=284,ly=(top+base)/2;let s=`<clipPath id="rateClip"><rect x="0" y="0" width="${W}" height="${base}"/></clipPath>`;
 D.forEach(([r,l,n,c],i)=>{const x=x0+i*(bw+gap),h=(base-top)*n/8792,y=base-h,t=n.toLocaleString('en-US');
  s+=`<g clip-path="url(#rateClip)"><rect x="${x}" y="${y}" width="${bw}" height="${h+8}" rx="5" fill="${c}" data-t="<b>Rating ${r}${l?` (${l})`:''}</b><br>${t} ratings, ${Math.round(100*n/tot)}% of all ratings"/></g><text x="${x+bw/2}" y="${y-9}" text-anchor="middle" font-size="15" font-weight="600" fill="#1b1a1f">${t}</text><text x="${x+bw/2}" y="${base+26}" text-anchor="middle" font-size="19" font-weight="500" fill="#1b1a1f">${r}</text>`;
  if(l)s+=`<text x="${x+bw/2}" y="${base+46}" text-anchor="middle" font-size="14" fill="#5f5d66">${l}</text>`});
 s+=`<text x="${x0-28}" y="${ly}" transform="rotate(-90 ${x0-28} ${ly})" text-anchor="middle" font-size="14" fill="#5f5d66">Number of games</text>`;
 s+=`<line x1="${x0-12}" x2="${W-x0+36}" y1="${base}" y2="${base}" stroke="#1b1a1f"/>`;
 $('#chRate').innerHTML=svg(W,338,s);bindTips('#chRate')})();

(()=>{const box=document.getElementById('rtb');if(!box)return;
 const COL=['#85daba','#7dcbd3','#ffdc83','#efaf71','#f5a999'];
 const profTxt={1:'Level 1: a quick hop to the hubs, then you stay high until the very end: the target is itself well-connected.',2:'Level 2: you stay on hubs for most of the route, then dive.',3:'Level 3: zoom out, glide through hubs, then a steeper dive towards a less connected target.',4:'Level 4: the dive starts earlier: the target is even less connected.',5:'Level 5: the classic “zoom out → zoom in”. You must reach a hub within the first couple of clicks, then narrow down sharply to a much less connected target.'};
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let L=5,R=0;
 const W=760,H=340,X0=132,X1=W-58,T=46,B=H-62,xs=f=>X0+(X1-X0)*f,y=v=>B-(B-T)*v/7.6;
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
  [0,1,2,3,4,5,6,7].forEach(v=>s+=`<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${v?'#345849':'#598073'}"/><text x="${X0-30}" y="${y(v)+4}" text-anchor="end" font-size="12.5" fill="#bad1c6">${v}</text>`);
  s+=`<text transform="translate(${X0-84},${(T+B)/2}) rotate(-90)" text-anchor="middle" font-size="12.5" fill="#bad1c6">log in-degree</text>`;
  s+=`<text x="${xs(0)}" y="${H-12}" text-anchor="middle" font-size="12.5" fill="#bad1c6">start</text><text x="${xs(1)}" y="${H-12}" text-anchor="middle" font-size="12.5" fill="#bad1c6">target</text>`;
  s+=`<path d="${smooth(avg)}" fill="none" stroke="#d4decb" stroke-width="2" stroke-dasharray="5 6"/>`;
  s+=`<g font-size="12.5" fill="#bad1c6"><line x1="${X1-262}" x2="${X1-236}" y1="14" y2="14" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><text x="${X1-228}" y="18">this route</text><line x1="${X1-150}" x2="${X1-124}" y1="14" y2="14" stroke="#d4decb" stroke-width="2" stroke-dasharray="5 6"/><text x="${X1-116}" y="18">average route, level ${L}</text></g>`;
  s+=`<path class="rt-line" d="${smooth(pts)}" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`;
  pts.forEach(([x,yy,a,k],j)=>{const end=j===0||j===n-1,above=j===peak||(!end&&Math.log1p(k)>=at(j/(n-1))),anc=j===0?'start':j===n-1?'end':'middle',dx=j===0?-10:j===n-1?10:0;
   s+=`<g class="rt-node" style="--d:${(j/(n-1))*.75}s"><circle cx="${x}" cy="${yy}" r="${end?8:j===peak?7.5:6}" fill="${end?c:'#fff'}" stroke="${c}" stroke-width="2.5" data-t="<b>${a}</b><br>in-degree ${fmt(k)} (log in-degree ${Math.log1p(k).toFixed(1)})"/>`;
   const ly=above?yy-26:yy+24;
   s+=`<text x="${x+dx}" y="${ly}" text-anchor="${anc}" font-size="13.5" font-weight="600" fill="#fff8db">${a}</text><text x="${x+dx}" y="${ly+15}" text-anchor="${anc}" font-size="11.5" fill="#bad1c6">in-degree ${fmt(k)}</text></g>`});
  box.querySelector('svg').innerHTML=s;bindTips('#rtb svg');
  lev.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.l===L)));
  dots.innerHTML=NEW.show[L].map((_,i)=>`<i style="background:${i===R?c:'#598073'}"></i>`).join('');
  const hub=pts[peak],tg=pts[n-1];
  box.querySelector('#rtInfo').innerHTML=`<b>Level ${L} · Route ${R+1} of ${NEW.show[L].length} · ${n-1} clicks</b> ${rt.map(r=>r[0]).join(' → ')}`;
  if(anim&&!reduce){const p=box.querySelector('.rt-line'),len=p.getTotalLength();p.style.strokeDasharray=len;p.style.strokeDashoffset=len;p.getBoundingClientRect();p.style.transition='stroke-dashoffset .8s ease-out';p.style.strokeDashoffset=0;box.classList.remove('go');void box.offsetWidth;box.classList.add('go')}
 }
 draw(false);
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){draw(true);o.disconnect()}},{threshold:.35}).observe(box);
})();
// find-the-link game on the real Plant article
(()=>{const PL=[{"h":"Plant","p":[[12,14,"Life",18,"Organism",7,"Tree",4,"Flower",8,"Fern",5,"Moss",7,15,26,19,"Fern",8,17,22,21,16,14,27,22,10,33,27,17,14,23,20,"Photosynthesis",17,16,10],[43,21,17,26,5]]},{"h":"Classification","p":[["Aristotle",25,15,22,9,11,"Carolus Linnaeus",22,24,19,"Animal",20,21,38,33,"Fungus",18,13,24,24,16,9,14,28,21,24,18,23,16,19,33,9],[24,21,12,20,32,23,16,4],[11,11,17,9],[18,8,41,20,28,24],[18,8,29,18,27,28,12,27,28,30,19],[38,18,20,14,26,6]]},{"h":"Embryophytes","p":[[17,30,37,23,20,14,20,9,29,24,8,"Moss",22,12],[6,17,"Eukaryote",15,32,17,14,"Photosynthesis",7,"Light",4,"Carbon dioxide",13,17,21,6,36,16,33,18,12,22,33,15,27,16,31,45],[36,31,13,21,38,38,20,41,16,38,21,16,5,25,29,23,16,19],[37,4,"Silurian",14,4,"Devonian",15,20,14,32,14,29,34,13,35,20,21,27,24,31,30],[32,26,26,24,33,39,17,4,"Permian",4,"Triassic",11,30,23,26,9,18,"Seed",25,26,32,38,14,12,15,11,11,25,11,31,11],[17,12,17,17,18,28,34,14,11,11,14,42,23,8,"Tree",10,35,13,12,20,20,13,10,22,"Jurassic",35,"Cretaceous",14,16,38,13,24,30,7,17,8,21]]},{"h":"Algae and fungi","p":[[36,32,44,7,21,26,29,43,10,20,27,20,15,18,22,45],[31,20,10,24,6,30,11,10,24,33,16,16,24,30,38,10,13,8,10,27,38,"Mitochondrion",18],[32,32,40,32,15,18,18,21,25,19,20,23,18,23,18,28,9,22,37,13,6],[30,"Fungus",27,26,21,13,22,10,25,17,17,10,25,18,16,16,32,27,18,21,26,26,"Animal",16,14,21]]},{"h":"Importance","p":[[12,20,28,32,29,24,17,43,33,9,29,14,4,"Agriculture",14,34,40,16,9]]},{"h":"Food","p":[[13,31,31,23,7,6,"Herbivore",25,19,10,"Corn",4,"Wheat",4,"Rice",15,10,4,"Potato",14,14,15,39,24,18,19,"Coffee",4,"Tea",4,"Wine",4,"Beer",4,"Alcohol",4,"Sugar",11,11,14,"Sugar beet",9,23,10,"Soybean",4,"Canola",4,"Safflower",4,"Sunflower",7,26,11,17,27,7]]},{"h":"Nonfood products","p":[["Wood",11,39,41,8,15,"Cotton",9,24,23,34,29,19,"Biofuel",4,"Coal",4,"Petroleum",29,17,36,6,"Morphine",33,13,31,21,7,28,9,12,23,24,20,34,21,35,33,22,14,21,10,38,29,26,36,14,30,40,33,25,18,9,19,27,6,8,18]]},{"h":"Aesthetic uses","p":[[30,26,17,10,10,45,20,11,21,10,26,16,27,18,17,14,28,26,9,9,7,38,18,24,18,18,26,29,40,25,15,14,31,31,15,33,33,29,"Forest",31,27,24,19,18,27,13]]},{"h":"Scientific and cultural uses","p":[[17,26,26,26,29,15,20,19,9,"Gregor Mendel",7,30,22,18,17,18,12,24,11,18,25,12,34,7,24,7,28,22,18,12,23,14,19,25,28,17,14,17,18,10,22,7,"Gardening",6,29,19,27,21,25,18]]},{"h":"Negative effects","p":[["Weed",10,9,15,8,18,28,11,21,17,32,21,"Invasive species",23,27,22,26,29,20,11,15,15,24,17,29,22,31,11,"Tobacco",20,30,4,"Lung cancer",9,8]]},{"h":"Growth","p":[[7,30,12,13,8,10,9,12,16,22,33,8,"Photosynthesis",16,9,"Sunlight",17,16,36,23,24,29,6,26,19,33,6,"Nitrogen",4,"Phosphorus",17,20,19,27,9,14,34,12,10,19,17,24,14,12,26,11],[18,14,10,21,21,28,13,37,15],[26,18,7],[22,34,15],[15,16,30,12],[37,33,12,10,19,17,16,13,"Temperate",10,29,12,10,21,17,21,7],[18,34,21,17,33,27,9,12,21,30,7,5],[30,28,15,29,23,12,48,10,24,19,16,21,13]]},{"h":"Ecological relationships","p":[[4,"Photosynthesis",12,11,9,22,30,9,15,36,18,25,8,8,6,19,28,19,13,15,27,34,21,7,22,8,12,8,24,27,19,19],[15,21,29,27,26,"Nitrogen fixation",23,24,"Nitrogen cycle",7,13,17,"Soil",34,27,13,22,18,25,7],[31,17,17,"Flower",20,14,22,23,15,"Fruit",11,12,30,16,14,"Ant",22,9,23,8,13,11,9,4,"Herbivore",23,18,15,"Fertilizer",4],[29,18,30,22,30,14,18,11,9,22,9,25,19,43,14,33,9,18,28,40,33,24,9,22,8],[13,29,20,38,27,24,18,30,23,12,39,21,15,15,12,38,18,13,18,13],[34,18,43,30,24,34,25,18,19,30,11,25,"Fern",4,"Moss",24,30,13,35,18],[5,28,6,17,"Sundew",11,29,17,31]]},{"h":"Fossils","p":[[5,"Fossil",35,38,"Amber",15,31,11,35,33,36,27,20,22,27,20,13,27,34,15,10],[30,32,24,12,29,20,9,18,19,31,21,10,12,9],[17,18,19,25,22,23,13,18,9,8,"Coal",9,33,17,13,16,26,10,18,7,"Glasgow",4,"Scotland",5,23,15,17,17],[33,27,19,24,34,16,27,11,18,"Arecaceae",16],[14,9,16,10,28,7,15,11,12,34,32,28,17,7,21,31,25,38,14,17,15,6,11],[26,38,36,27,27,21,35]]},{"h":"Internal Distribution","p":[[23,15,20,30,21,10,"Photosynthesis",6,20,6,"Photosynthesis",21,21,15,16,8]]}],TG='Sunlight';const box=$('#plantBox'),ck=$('#clicks');let n=0,done=false;
 let h='';PL.forEach((sec,si)=>{h+=`<h4${si?'':' class="first"'}>${sec.h}</h4>`;
  sec.p.forEach(pa=>{h+='<p class="fl">'+pa.map(it=>typeof it==='number'?`<span class="bar" style="width:${Math.round(it*6.4)}px"></span>`:`<button class="lk" data-t="${it}">${it}</button>`).join('')+'</p>'})});
 box.innerHTML=h;
 box.onclick=e=>{const b=e.target.closest('.lk');if(!b||done||b.classList.contains('wrong'))return;n++;
  if(b.dataset.t===TG){b.classList.add('right');done=true;ck.textContent='found! in '+n+' click'+(n>1?'s':'');ck.classList.add('found')}
  else{b.classList.add('wrong');ck.textContent='clicks: '+n}};
 })();

/* ---------- Bonus: race the coach bot on real games (data: assets/data/race.json) ---------- */
(()=>{const box=document.getElementById('race');if(!box)return;
 fetch(box.dataset.src).then(r=>r.json()).then(RACE=>{const nice=s=>s.replace(/_/g,' ');const RG=RACE,NM=RG.names.map(nice),A=RG.adj,HUB=new Set(RG.hubs),TOP=RG.tops.map(nice);
 const rev=A.map(()=>[]);A.forEach((l,i)=>l.forEach(j=>rev[j].push(i)));
 const bfs=t=>{const d=new Int16Array(A.length).fill(-1);d[t]=0;const q=[t];for(let k=0;k<q.length;k++){const u=q[k];for(const v of rev[u])if(d[v]<0){d[v]=d[u]+1;q.push(v)}}return d};
 const root=$('#race');let R=1,G=null,cur,path,D,stack,done=false,gaveUp=false,help=false,last={};
 const ORD={},POS={};
 function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function pick(r){R=r;if(!ORD[R]||POS[R]>=ORD[R].length){const prev=ORD[R]&&ORD[R][ORD[R].length-1];ORD[R]=shuffle(RG.games.filter(g=>g.r===R));if(prev&&ORD[R].length>1&&ORD[R][0]===prev)ORD[R].push(ORD[R].shift());POS[R]=0}
  G=ORD[R][POS[R]++];restart()}
 function restart(){const g=G;
  cur=g.s;path=[g.s];stack=[g.s];D=bfs(g.t);done=false;gaveUp=false;draw()}
 const tag=i=>(HUB.has(i)?'hub · ':'')+(RG.cats[i]>=0?TOP[RG.cats[i]]:'');
 const dd=i=>D[i]<0?'∞':D[i];
 function botHtml(){const c=true,p=G.coach,ok=G.cok,W={r:'closest category',h:'a hub, nearly as close',t:'sees the target',b:'back'};let h=[];p.forEach((x,i)=>{const w=c&&i?` <span class="note">(${W[G.why[i-1]]})</span>`:'';if(x==='<')h.push('<span class="note">↩ back</span>');else h.push((x===G.t?`<b class="tgt">${NM[x]}</b>`:NM[x])+(x==='<'?'':w))});
  const n=p.length-1;return `<b class="sans">Coach bot: ${ok?n+' clicks':'did not make it in 20 clicks'}</b><br>${h.join(' → ')}`}
 function shortest(){const r=[G.s];let c=G.s;while(c!==G.t){c=A[c].find(x=>D[x]===D[c]-1);if(c===undefined)break;r.push(c)}return r.map(x=>NM[x]).join(' → ')}
 function draw(){const t=G.t,links=A[cur];
  const head=`<div>${[1,2,3,4,5].map(r=>`<button class="chip ${r===R?'on':''}" data-r="${r}">Level ${r}</button>`).join('')}</div>
  <div><button class="chip" id="rcNew">↻ new game</button><button class="chip" id="rcRestart">⟲ restart this game</button>${done||gaveUp?'':'<button class="chip" id="rcGive">give up</button>'+(stack.length>1?'<button class="chip" id="rcBack">↩ back</button>':'')}</div>
  <p class="sans" style="margin:10px 0 4px">Start: <b>${NM[G.s]}</b> · Target: <b class="tgt">${NM[t]}</b>${help&&tag(t)?` <span class="note">(${tag(t)})</span>`:''}<br>You are on: <b>${NM[cur]}</b> · clicks: <b>${path.length-1}</b> · shortest possible: <b>${G.d}</b></p>
  <div class="pathbar">${path.map(x=>x==='<'?'<span>↩</span>':`<span>${NM[x]}</span>`).join(' → ')}</div>`;
  const hint=help&&!done&&!gaveUp
   ? '<p class="note" role="status">'+(D[cur]<0?'No route from here. Go back one page.':D[cur]===1?'The target is on this page.':"At least "+dd(cur)+" clicks left. Category labels appear under the links.")+'</p>'
   : '';
  let body;
  if(done||gaveUp){const you=path.length-1,bp=G.coach,bok=G.cok,bot=bp.length-1;let verdict;
   if(gaveUp)verdict=bok?'You gave up; the bot made it.':'You gave up, and so did the bot.';
   else if(!bok)verdict='You beat the bot: it did not reach the target!';
   else verdict=you<bot?'You beat the bot!':you===bot?'A draw with the bot.':'The bot was faster this time.';
   body=`<div class="botrow"><div class="card gold"><b class="sans">You: ${gaveUp?'gave up after '+you+(you===1?' click':' clicks'):you+(you===1?' click':' clicks')}</b><br>${path.map(x=>x==='<'?'<span class="note">↩ back</span>':NM[x]).join(' → ')}</div><div class="card maroon">${botHtml()}</div></div>
   <p class="sans" style="font-size:18px;margin:6px 0">${verdict}</p><p class="note" style="margin:0 0 10px">One of the shortest routes (${G.d} clicks): ${shortest()}</p><button class="chip" id="rcAgain">play another level ${R} game</button>`}
  else body=`<button class="help-switch" id="rcHelp" role="switch" aria-checked="${help}"><i aria-hidden="true"></i>Hint</button>${hint}
   <div class="gamegrid" style="max-height:330px;overflow:auto">${links.map(l=>`<button class="gamebtn" data-l="${l}">${NM[l]}${help?`<span class="t">${tag(l)}</span>`:''}</button>`).join('')}</div>
   <p class="note" style="margin:8px 0 0">${links.length} links on this page, in the order of the article</p>`;
  root.innerHTML=head+body;
  $$('#race [data-r]').forEach(x=>x.onclick=()=>pick(+x.dataset.r));$('#rcNew').onclick=()=>pick(R);$('#rcRestart').onclick=restart;
  if($('#rcAgain'))$('#rcAgain').onclick=()=>pick(R);
  if($('#rcHelp'))$('#rcHelp').onclick=()=>{const y=$('#race .gamegrid').scrollTop;help=!help;draw();$('#race .gamegrid').scrollTop=y;$('#rcHelp').focus({preventScroll:true})};
  if($('#rcGive'))$('#rcGive').onclick=()=>{gaveUp=true;draw()};
  if($('#rcBack'))$('#rcBack').onclick=()=>{stack.pop();cur=stack[stack.length-1];path.push('<');draw()};
  $$('#race .gamebtn').forEach(x=>x.onclick=()=>{const l=+x.dataset.l;
   done=l===t;
   cur=l;path.push(l);stack.push(l);draw()})}
 pick(1)})})();

(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const f=e.target;f.querySelectorAll('svg path[fill="none"]').forEach(x=>x.setAttribute('pathLength','1'));f.classList.add('play');setTimeout(()=>f.classList.remove('play'),1800);io.unobserve(f)}}),{threshold:.25});
document.querySelectorAll('.fig').forEach(f=>io.observe(f));})();
/* C2: a calm start you can see (win rate by number of early moves to a less related title, averaged over levels) */

/* ===== Step 1: what a hub looks like (share of hubs for each kind of title, results_restructured.ipynb, part 4.2) ===== */
(()=>{const box=$('#chHub');if(!box)return;
 /* kind of title, example, number of hubs, number of articles, colour of its hubs */
 const R=[['Continent','Europe, Africa',6,7,'#197054'],['Language of several countries','English language',14,18,'#388a78'],['Country (Europe, Asia)','Switzerland, Japan',74,111,'#57a59b'],
  ['Century','19th century',17,22,'#68aab3'],['World religion','Islam, Christianity',9,9,'#79aeca'],['Empire, ancient civilization','Roman Empire',9,15,'#5e96c0'],['Field of study','Physics, Economics',16,37,'#437eb6'],
  ['Capital or largest city','Madrid, Oslo',17,110],['Person','Marie Curie',16,676],['Animal, plant','Lion, Lemon',12,514],['Lake, river, mountain, island','Mount Everest',0,70],['Anything else','Water, Apollo 11',271,3018]];
 const W=930,x1=300,x2=770,nw=14,top=6,rh=37,gap=9,hg=56,ink='#1b1a1f',mu='#5f5d66',H=R.length*(rh+gap)-gap,f=n=>n.toLocaleString('en-US');
 const D=R.map(([name,ex,h,n,col],i)=>({name,ex,h,n,i,col:col||'#ffcd79',strong:!!col,g:h/n*rh,y:top+i*(rh+gap)}));   /* every kind has the same height rh; g = its share of hubs */
 const G=D.reduce((s,d)=>s+d.g,0),N=R.length*rh-G,y0=top+(H-G-N-hg)/2,y1=y0+G+hg,m=(x1+nw+x2)/2,tx=x2+nw+12;
 const band=(a,b,h,col,op,d)=>h>0?`<path class="k${d.i}" d="M${x1+nw} ${a.toFixed(1)}C${m} ${a.toFixed(1)} ${m} ${b.toFixed(1)} ${x2} ${b.toFixed(1)}V${(b+h).toFixed(1)}C${m} ${(b+h).toFixed(1)} ${m} ${(a+h).toFixed(1)} ${x1+nw} ${(a+h).toFixed(1)}Z" fill="${col}" opacity="${op}" data-t="${d.t}"/>`:'';
 let q0=y0,q1=y1,grey='',hubs='',lab='';
 D.forEach(d=>{d.t=`<b>${d.name}</b><br>${f(d.h)} hubs out of ${f(d.n)} articles`;
  grey+=band(d.y+d.g,q1,rh-d.g,'#b5b1bb',.42,d);q1+=rh-d.g;hubs+=band(d.y,q0,d.g,d.col,.78,d);q0+=d.g;
  lab+=`<g data-k="k${d.i}" data-t="${d.t}"><rect x="0" y="${d.y-3}" width="${x1+nw}" height="${rh+6}" fill="transparent"/><rect x="${x1}" y="${d.y}" width="${nw}" height="${rh}" fill="#cfccd4"/><rect x="${x1}" y="${d.y}" width="${nw}" height="${d.g}" fill="${d.col}"/><text x="${x1-64}" y="${d.y+16}" text-anchor="end" font-size="15" font-weight="600" fill="${ink}">${d.name}</text><text x="${x1-64}" y="${d.y+32}" text-anchor="end" font-size="13" fill="${mu}">${d.ex}</text><text x="${x1-12}" y="${d.y+25}" text-anchor="end" font-size="18" font-weight="600" fill="${d.strong?ink:mu}">${Math.round(100*d.h/d.n)}%</text></g>`});
 const c0=y0+G/2,c1=y1+N/2;
 lab+=`<g data-end="hub"><rect x="${x2}" y="${y0}" width="${W-x2}" height="${G}" fill="transparent"/><rect x="${x2}" y="${y0}" width="${nw}" height="${G}" fill="${C.maroon}"/><text x="${tx}" y="${c0-4}" font-size="19" font-weight="600" fill="${C.maroon}">A hub</text><text x="${tx}" y="${c0+16}" font-size="14" fill="${mu}">10% of all articles</text></g>`
  +`<g data-end="not"><rect x="${x2}" y="${y1}" width="${W-x2}" height="${N}" fill="transparent"/><rect x="${x2}" y="${y1}" width="${nw}" height="${N}" fill="#b5b1bb"/><text x="${tx}" y="${c1-4}" font-size="19" font-weight="600" fill="${mu}">Not a hub</text><text x="${tx}" y="${c1+16}" font-size="14" fill="${mu}">90% of all articles</text></g>`;
 box.innerHTML=`<svg viewBox="0 0 ${W} ${top+H+6}" role="img" aria-label="Share of hubs for each kind of title: ${D.map(d=>d.name+' '+Math.round(100*d.h/d.n)+'%').join(', ')}">${grey+hubs+lab}</svg>`;bindTips('#chHub');
 /* hovering a kind of title brings out its two ribbons; a ribbon: that ribbon, its kind and where it ends; “A hub” or “Not a hub”: every ribbon that ends there */
 const s=box.firstChild;
 const show=els=>{s.classList.add('on');els.forEach(e=>e.classList.add('hi'))},hide=()=>{s.classList.remove('on');s.querySelectorAll('.hi').forEach(e=>e.classList.remove('hi'))};
 const kinds=[...s.querySelectorAll('[data-k]')],ends=[...s.querySelectorAll('[data-end]')],endOf=p=>ends[p.getAttribute('fill')==='#b5b1bb'?1:0],on=(e,f)=>{e.addEventListener('mouseenter',()=>show(f()));e.addEventListener('mouseleave',hide)};
 kinds.forEach(g=>{const own=[...s.querySelectorAll('path.'+g.dataset.k)];on(g,()=>[g,...own,...own.map(endOf)]);own.forEach(p=>on(p,()=>[g,p,endOf(p)]))});
 ends.forEach(e=>on(e,()=>{const own=[...s.querySelectorAll('path')].filter(p=>endOf(p)===e);return[e,...own,...kinds.filter(g=>own.some(p=>p.classList.contains(g.dataset.k)))]}))})();


/* ---------- How the categories connect: topic network, links going out or coming in (results_p3.ipynb 1.7) ---------- */
(()=>{const box=document.getElementById('tmap');if(!box)return;
 const TM={"Art": {"n": 37, "inward": 13, "reach": 3.05, "near": [["Countries", 2.4], ["Religion", 2.9], ["Citizenship", 3.0]], "out": [["People", 18.2], ["History", 15.4], ["Geography", 15.3]], "inn": [["Geography", 18.0], ["People", 17.6], ["History", 10.5]], "gap": [-2.9, -9.2, 3.4], "art": 0.8, "stops": 0.4, "rank": 4, "oall": [["People", 18.2], ["History", 15.4], ["Geography", 15.3], ["Countries", 9.0], ["Religion", 5.9], ["Science", 5.8], ["Language and literature", 5.6]], "iall": [["Geography", 18.0], ["People", 17.6], ["History", 10.5], ["Science", 8.0], ["Everyday life", 7.1], ["Design and Technology", 6.1]], "xy": [37.7, -260.0], "pr": 0.016}, "Business Studies": {"n": 85, "inward": 15, "reach": 3.05, "near": [["Countries", 2.3], ["Citizenship", 2.8], ["Geography", 2.9]], "out": [["Geography", 30.4], ["Countries", 19.5], ["Citizenship", 8.2]], "inn": [["Geography", 33.2], ["Countries", 10.7], ["Citizenship", 8.0]], "gap": [-10.6, -14.6, -6.7], "art": 1.8, "stops": 1.2, "rank": 5, "oall": [["Geography", 30.4], ["Countries", 19.5], ["Citizenship", 8.2], ["Science", 6.8], ["History", 5.7]], "iall": [["Geography", 33.2], ["Countries", 10.7], ["Citizenship", 8.0], ["History", 7.4], ["People", 7.1], ["Science", 5.3]], "xy": [-64.2, 194.0], "pr": 0.036}, "Citizenship": {"n": 206, "inward": 17, "reach": 2.99, "near": [["Countries", 2.3], ["Business Studies", 2.9], ["Geography", 2.9]], "out": [["Geography", 27.0], ["Countries", 16.4], ["History", 11.2]], "inn": [["Geography", 25.1], ["People", 15.9], ["History", 13.2]], "gap": [-9.7, -12.2, -7.2], "art": 4.5, "stops": 5.2, "rank": 2, "oall": [["Geography", 27.0], ["Countries", 16.4], ["History", 11.2], ["People", 8.1]], "iall": [["Geography", 25.1], ["People", 15.9], ["History", 13.2], ["Countries", 8.4]], "xy": [-121.6, 86.3], "pr": 0.077}, "Countries": {"n": 92, "inward": 27, "reach": 2.47, "near": [["Citizenship", 2.6], ["Geography", 2.6], ["Business Studies", 2.7]], "out": [["Geography", 31.7], ["History", 10.3], ["Citizenship", 9.1]], "inn": [["Geography", 26.1], ["History", 13.4], ["People", 11.4]], "gap": [10.4, 7.8, 13.1], "art": 2.0, "stops": 15.6, "rank": 1, "oall": [["Geography", 31.7], ["History", 10.3], ["Citizenship", 9.1]], "iall": [["Geography", 26.1], ["History", 13.4], ["People", 11.4], ["Everyday life", 8.5], ["Science", 8.2], ["Citizenship", 7.1]], "xy": [8.0, 102.5], "pr": 0.147}, "Design and Technology": {"n": 231, "inward": 12, "reach": 3.48, "near": [["Countries", 2.5], ["Geography", 3.0], ["Citizenship", 3.0]], "out": [["Geography", 30.4], ["Countries", 15.2], ["History", 12.0]], "inn": [["Geography", 21.6], ["History", 14.6], ["Science", 13.2]], "gap": [-3.6, -6.1, -1.1], "art": 5.0, "stops": 1.9, "rank": 13, "oall": [["Geography", 30.4], ["Countries", 15.2], ["History", 12.0], ["Science", 11.6], ["People", 5.9]], "iall": [["Geography", 21.6], ["History", 14.6], ["Science", 13.2], ["People", 10.2]], "xy": [155.9, -146.7], "pr": 0.031}, "Everyday life": {"n": 351, "inward": 19, "reach": 3.36, "near": [["Countries", 2.4], ["Geography", 2.9], ["Citizenship", 2.9]], "out": [["Geography", 25.0], ["Countries", 16.5], ["Science", 14.3]], "inn": [["Geography", 27.0], ["Science", 16.8], ["People", 8.7]], "gap": [-8.9, -10.1, -7.7], "art": 7.6, "stops": 6.5, "rank": 10, "oall": [["Geography", 25.0], ["Countries", 16.5], ["Science", 14.3], ["History", 6.1]], "iall": [["Geography", 27.0], ["Science", 16.8], ["People", 8.7], ["History", 5.6]], "xy": [-90.1, -146.1], "pr": 0.056}, "Geography": {"n": 952, "inward": 46, "reach": 3.01, "near": [["Countries", 2.3], ["Citizenship", 2.9], ["Business Studies", 2.9]], "out": [["Countries", 13.4], ["History", 7.8], ["Science", 7.1]], "inn": [["Science", 10.8], ["History", 10.5], ["People", 10.4]], "gap": [7.1, 6.0, 8.2], "art": 20.7, "stops": 28.0, "rank": 3, "oall": [["Countries", 13.4], ["History", 7.8], ["Science", 7.1], ["Citizenship", 5.8], ["Everyday life", 5.1]], "iall": [["Science", 10.8], ["History", 10.5], ["People", 10.4], ["Countries", 5.8], ["Everyday life", 5.7], ["Citizenship", 5.2]], "xy": [-0.0, -0.0], "pr": 0.232}, "History": {"n": 508, "inward": 26, "reach": 3.13, "near": [["Countries", 2.3], ["Citizenship", 2.9], ["Geography", 2.9]], "out": [["Geography", 25.3], ["Countries", 14.4], ["People", 9.9]], "inn": [["Geography", 20.0], ["People", 12.9], ["Citizenship", 6.3]], "gap": [-2.6, -9.0, 3.7], "art": 11.0, "stops": 8.6, "rank": 7, "oall": [["Geography", 25.3], ["Countries", 14.4], ["People", 9.9], ["Citizenship", 6.3]], "iall": [["Geography", 20.0], ["People", 12.9], ["Citizenship", 6.3], ["Countries", 5.6], ["Science", 5.2]], "xy": [123.0, 28.1], "pr": 0.106}, "IT": {"n": 79, "inward": 42, "reach": 3.6, "near": [["Countries", 2.8], ["Business Studies", 3.3], ["Citizenship", 3.4]], "out": [["Geography", 8.6], ["Science", 7.1], ["People", 6.7]], "inn": [["Everyday life", 12.4], ["Science", 8.4], ["People", 6.8]], "gap": [3.7, -0.8, 8.3], "art": 1.7, "stops": 1.0, "rank": 15, "oall": [["Geography", 8.6], ["Science", 7.1], ["People", 6.7], ["Countries", 6.6], ["Citizenship", 6.2], ["Business Studies", 5.8], ["Language and literature", 5.6]], "iall": [["Everyday life", 12.4], ["Science", 8.4], ["People", 6.8]], "xy": [-245.2, -107.9], "pr": 0.015}, "Language and literature": {"n": 183, "inward": 21, "reach": 3.38, "near": [["Countries", 2.5], ["Citizenship", 3.0], ["Art", 3.0]], "out": [["Geography", 24.5], ["Countries", 11.9], ["History", 10.6]], "inn": [["Geography", 23.3], ["People", 14.7], ["History", 8.8]], "gap": [-8.0, -10.5, -5.6], "art": 4.0, "stops": 3.1, "rank": 12, "oall": [["Geography", 24.5], ["Countries", 11.9], ["History", 10.6], ["People", 9.7]], "iall": [["Geography", 23.3], ["People", 14.7], ["History", 8.8], ["Everyday life", 8.0], ["Science", 7.6], ["Countries", 5.3]], "xy": [89.6, 154.4], "pr": 0.051}, "Mathematics": {"n": 43, "inward": 34, "reach": 3.31, "near": [["Countries", 2.8], ["Art", 3.2], ["Religion", 3.2]], "out": [["People", 16.2], ["Science", 11.0], ["History", 8.4]], "inn": [["People", 17.9], ["Science", 15.9], ["History", 5.7]], "gap": [6.9, 0.8, 12.9], "art": 0.9, "stops": 0.6, "rank": 9, "oall": [["People", 16.2], ["Science", 11.0], ["History", 8.4]], "iall": [["People", 17.9], ["Science", 15.9], ["History", 5.7]], "xy": [-258.4, 78.1], "pr": 0.014}, "Music": {"n": 96, "inward": 28, "reach": 3.37, "near": [["Countries", 2.4], ["Geography", 3.0], ["Citizenship", 3.0]], "out": [["Geography", 24.0], ["Countries", 16.0], ["People", 10.2]], "inn": [["People", 17.8], ["Geography", 14.7], ["Everyday life", 4.4]], "gap": [1.3, -2.1, 4.6], "art": 2.1, "stops": 0.8, "rank": 11, "oall": [["Geography", 24.0], ["Countries", 16.0], ["People", 10.2], ["History", 5.3]], "iall": [["People", 17.8], ["Geography", 14.7]], "xy": [225.9, 133.3], "pr": 0.016}, "People": {"n": 584, "inward": 15, "reach": 3.21, "near": [["Countries", 2.4], ["Citizenship", 2.9], ["Geography", 2.9]], "out": [["Geography", 25.9], ["Countries", 12.6], ["History", 11.0]], "inn": [["History", 17.8], ["Geography", 12.0], ["Science", 9.1]], "gap": [3.8, 2.1, 5.5], "art": 12.7, "stops": 5.4, "rank": 8, "oall": [["Geography", 25.9], ["Countries", 12.6], ["History", 11.0], ["Citizenship", 7.8], ["Science", 7.7], ["Religion", 5.1]], "iall": [["History", 17.8], ["Geography", 12.0], ["Science", 9.1], ["Citizenship", 6.7], ["Religion", 5.7]], "xy": [34.3, -143.5], "pr": 0.079}, "Religion": {"n": 116, "inward": 23, "reach": 3.07, "near": [["Countries", 2.5], ["Art", 3.0], ["Citizenship", 3.0]], "out": [["Geography", 17.5], ["People", 16.0], ["History", 14.5]], "inn": [["Geography", 20.0], ["People", 19.1], ["History", 13.8]], "gap": [2.8, 0.3, 5.2], "art": 2.5, "stops": 2.5, "rank": 6, "oall": [["Geography", 17.5], ["People", 16.0], ["History", 14.5], ["Countries", 7.4], ["Language and literature", 5.9], ["Science", 5.8], ["Citizenship", 5.4]], "iall": [["Geography", 20.0], ["People", 19.1], ["History", 13.8], ["Citizenship", 6.1], ["Science", 5.9], ["Countries", 5.0]], "xy": [186.4, -42.0], "pr": 0.043}, "Science": {"n": 1035, "inward": 59, "reach": 3.56, "near": [["Countries", 2.6], ["Geography", 3.1], ["Citizenship", 3.2]], "out": [["Geography", 17.4], ["Countries", 5.9], ["Everyday life", 4.4]], "inn": [["Geography", 11.1], ["Everyday life", 5.9], ["People", 5.6]], "gap": [2.9, 1.2, 4.5], "art": 22.5, "stops": 19.2, "rank": 14, "oall": [["Geography", 17.4], ["Countries", 5.9]], "iall": [["Geography", 11.1], ["Everyday life", 5.9], ["People", 5.6]], "xy": [-140.2, -41.1], "pr": 0.081}},names=Object.keys(TM).sort((a,b)=>TM[b].gap[0]-TM[a].gap[0]);
 const short={'Business Studies':'Business','Language and literature':'Language & lit.','Design and Technology':'Design & tech.'};
 let sel=null,hov=null,mode='out',colour=false,leaveT=null,story=false,note=null;
 const W=700,H=620,cx=W/2+28,cy=H/2+4,RR=196,rad=n=>7+1.15*Math.sqrt(TM[n].n);
 const pos={};names.forEach(n=>{const [x,y]=TM[n].xy,d=Math.hypot(x,y);pos[n]=[cx+x,cy+y,d?Math.atan2(y,x):Math.PI/2,d]});
 const prRank=n=>1+names.filter(m=>TM[m].pr>TM[n].pr).length;
 const mix=(a,b,t)=>'#'+[0,2,4].map(i=>Math.round(parseInt(a.substr(i+1,2),16)*(1-t)+parseInt(b.substr(i+1,2),16)*t).toString(16).padStart(2,'0')).join('');
 const G0=Math.min(...names.map(n=>TM[n].gap[0])),G1=Math.max(...names.map(n=>TM[n].gap[0])),LO='#26493a',MID='#939466',HI='#ffdc83';   // the same scale as the win-rate heatmap
 const PAL={"Geography": "#75e3ae", "Countries": "#c8553d", "History": "#8c5a2b", "Science": "#7bc8f5", "People": "#b5838d", "Citizenship": "#6d597a", "Everyday life": "#ffdc83", "Language and literature": "#9a3c5a", "Religion": "#5e7c8a", "Business Studies": "#3f8f5f", "Design and Technology": "#d08c2f", "Music": "#7a4e7e", "Art": "#b8442f", "IT": "#3c8dbc", "Mathematics": "#7a8f2a"};
 const col=n=>{if(!colour)return PAL[n];const t=(TM[n].gap[0]-G0)/(G1-G0);return t<.5?mix(LO,MID,2*t):mix(MID,HI,2*t-1)};
 const ecol=n=>colour?C.blue:PAL[n];
 const fmt=v=>(v>0?'+':'')+v.toFixed(1);
 const arrows=()=>{const E=[];if(mode==='to'){const c=hov||sel;if(c)names.forEach(n=>{if(n!==c){const f=TM[n].oall.find(([b])=>b===c);if(f)E.push([n,c,f[1]])}});return E}names.forEach(n=>{if(mode==='out')TM[n].oall.forEach(([b,w])=>E.push([n,b,w]));else TM[n].iall.forEach(([a,w])=>E.push([a,n,w]))});return E};
 const geom=(a,b)=>{const [x1,y1]=pos[a],[x2,y2]=pos[b],dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy),r1=rad(a)+3,r2=rad(b)+5;
  const sx=x1+dx*r1/d,sy=y1+dy*r1/d,ex=x2-dx*r2/d,ey=y2-dy*r2/d,mx=(sx+ex)/2-(ey-sy)*.15,my=(sy+ey)/2+(ex-sx)*.15;return [sx,sy,mx,my,ex,ey]};
 // background: strong flows between other topics, faint and without arrowheads
 function back(a,b,w,all){const [sx,sy,mx,my,ex,ey]=geom(a,b),k=all?1.7:1;
  return `<path d="M${sx},${sy} Q${mx},${my} ${ex},${ey}" fill="none" stroke="${colour?'#d6d3da':PAL[a]}" stroke-width="${w<10?.7:.5+w*.14}" stroke-opacity="${Math.min(.9,k*(w<10?(colour?.35:.22):(colour?.55:.28)))*(all?1:.35)}" stroke-linecap="round"/>`}
 // foreground: every flow of the selected topic, as a clean arrow with its own head and a share tag beside it
 function front(a,b,w){const o=mode==='out'?b:a,c=ecol(o),sw=(story?2:1.2)+w*(story?.3:.26);
  const [x1,y1]=pos[a],[x2,y2]=pos[b],dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d,r1=rad(a)+3,r2=rad(b)+4;
  const hl=Math.max(9,sw*1.9),hw=Math.max(8,sw*2.1);
  const sx=x1+ux*r1,sy=y1+uy*r1,tx=x2-ux*r2,ty=y2-uy*r2;
  // bend: the gentlest curve that keeps clear of the other circles
  const others=names.filter(n=>n!==a&&n!==b);
  const pick=()=>{for(const k of [0,.12,-.12,.24,-.24,.36,-.36]){const mx=(sx+tx)/2-(ty-sy)*k,my=(sy+ty)/2+(tx-sx)*k;let ok=true;
    for(let i=1;i<20&&ok;i++){const s=i/20,x=(1-s)*(1-s)*sx+2*(1-s)*s*mx+s*s*tx,y=(1-s)*(1-s)*sy+2*(1-s)*s*my+s*s*ty;ok=others.every(n=>Math.hypot(x-pos[n][0],y-pos[n][1])>rad(n)+sw/2+3)}
    if(ok)return [mx,my,k]}return [(sx+tx)/2,(sy+ty)/2,0]};
  const [mx,my,k]=pick();
  // the head points along the curve's last tangent; the line stops at its base
  let vx=tx-mx,vy=ty-my;const vl=Math.hypot(vx,vy)||1;vx/=vl;vy/=vl;
  const bx=tx-vx*hl,by=ty-vy*hl,px=-vy,py=vx;
  const ex=bx+vx*.5,ey=by+vy*.5;
  const head=`<path d="M${tx},${ty}L${bx+px*hw/2},${by+py*hw/2}L${bx-px*hw/2},${by-py*hw/2}z" fill="${c}"/>`;
  const line=`<path d="M${sx},${sy} Q${mx},${my} ${ex},${ey}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-opacity=".95" stroke-linecap="round"/>`;
  // tag: beside the middle of the arrow, on the outer side of the bend, away from every circle
  const txt=Math.round(w)+'%',fs=story?14:11,tw=8+fs*.62*txt.length,th=fs*1.5;
  const q=s=>[(1-s)*(1-s)*sx+2*(1-s)*s*mx+s*s*ex,(1-s)*(1-s)*sy+2*(1-s)*s*my+s*s*ey];
  const nx=-(ey-sy),ny=ex-sx,nl=Math.hypot(nx,ny)||1,side0=k<0?-1:1;
  let best=null;for(const s of (mode==='to'?[.3,.22,.4,.15]:[.5,.4,.6,.3,.7]))for(const sd of [side0,-side0]){const [qx,qy]=q(s),off=sw/2+th/2+3,lx=qx+sd*nx/nl*off,ly=qy+sd*ny/nl*off;
    if(names.every(n=>Math.hypot(lx-pos[n][0],ly-pos[n][1])>rad(n)+tw/2+2)){best=[lx,ly];break}}
  if(!best)best=q(.5);const [lx,ly]=best;
  return line+head+`<g class="tm-pct" style="pointer-events:none"><rect x="${lx-tw/2}" y="${ly-th/2}" width="${tw}" height="${th}" rx="${th/2}" fill="#072f26" stroke="${c}" stroke-width="1.2"/><text x="${lx}" y="${ly+fs*.35}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#fff4ca">${txt}</text></g>`}
 function draw(){
  box.querySelectorAll('.chip[data-m]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===mode)));
  const pct=[],cur=hov||sel,none=!cur,E=arrows(),mine=none?[]:E.filter(([a,b])=>(mode==='out'?a:b)===cur),near=none?new Set(names):new Set([cur,...mine.map(([a,b])=>mode==='out'?b:a)]);
  const mk=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0,0L10,5L0,10z" fill="${c}"/></marker>`;
  let s=`<defs>${mk('ahHot',C.blue)}${names.map((n,k)=>mk('ah'+k,PAL[n])).join('')}</defs>`;
  [105,185,265].forEach(r=>s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ecebee" stroke-dasharray="2 6"/>`);
  if(!story)E.filter(([a,b])=>(mode==='out'?a:b)!==cur).sort((p,q)=>p[2]-q[2]).forEach(([a,b,w])=>s+=back(a,b,w,none));
  mine.sort((p,q)=>p[2]-q[2]).forEach(e=>s+=front(...e));
  names.forEach(n=>{const [x,y,a,dc]=pos[n],r=rad(n),on=n===cur,dim=!near.has(n),mid=!dc,lx=mid?x:x+(r+10)*Math.cos(a),ly=mid?y-5:y+(r+10)*Math.sin(a),anc=mid?'middle':Math.cos(a)>.25?'start':Math.cos(a)<-.25?'end':'middle';
   s+=`<g class="tm-node" data-n="${n}" style="cursor:pointer;opacity:${dim?(story?.2:.24):1};filter:${dim?'saturate(.25)':'none'};transition:opacity .25s">${on?`<circle cx="${x}" cy="${y}" r="${r+7}" fill="none" stroke="#ffdc83" stroke-width="2" stroke-opacity=".55"/>`:''}`+
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(n)}" fill-opacity="${colour?1:.88}" stroke="${on?'#fff4ca':'#fff'}" stroke-width="${on?3.5:1.5}"/>`+
    `<text x="${lx}" y="${ly+(Math.sin(a)>.5?12:Math.sin(a)<-.5?-4:5)}" text-anchor="${anc}" font-size="${story?(on?19:15):14}" font-weight="${on?700:400}" style="paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round;pointer-events:none">${short[n]||n}</text></g>`});
  s=s.replace(/<g class="tm-pct".*?<\/g>/g,m=>{pct.push(m);return ''})+pct.join('');
  if(story&&note)s+=`<g style="pointer-events:none"><text x="14" y="46" font-size="40" font-family="Georgia,serif" font-style="italic" fill="#ffdc83">${note[0]}</text>${note.slice(1).map((l,i)=>`<text x="16" y="${72+i*20}" font-size="15" fill="#e8f0ea">${l}</text>`).join('')}</g>`;
  box.classList.toggle('story',story);
  box.classList.toggle('story-colour',story&&colour);
  box.querySelector('#tmSvg').innerHTML=svg(W,H,s);bindTips('#tmap #tmSvg');
  if(story&&colour)box.querySelector('#tmSvg').insertAdjacentHTML('beforeend',`<div class="tm-scale"><div style="height:10px;background:linear-gradient(90deg,${LO},${MID},${HI})"></div><div style="display:flex;justify-content:space-between;margin-top:4px"><span>${fmt(G0)}<br>won less often</span><span style="text-align:right">${fmt(G1)}<br>won more often</span></div></div>`);
  box.querySelectorAll('.tm-node').forEach(g=>{const n=g.dataset.n;g.onclick=()=>{sel=n;hov=null;draw()};
   g.onmouseenter=()=>{clearTimeout(leaveT);if(hov!==n){hov=n;draw()}};g.onmouseleave=()=>{clearTimeout(leaveT);leaveT=setTimeout(()=>{if(hov){hov=null;draw()}},300)}});
  const dot=t=>`<i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${PAL[t]};margin-right:8px"></i>`;
  if(none){const top=[...names].sort((a,b)=>TM[b].pr-TM[a].pr),big=[...E].sort((p,q)=>q[2]-p[2])[0];
   box.querySelector('#tmPanel').innerHTML=`<div class="tm-name">All categories</div><p class="note" style="margin:0 0 18px">hover over or click a category to see its links</p>
    <p>Most central: ${top.slice(0,3).map(t=>`${dot(t)}<b>${t}</b>`).join(', ')}</p>
    <p>Strongest flow: <b>${big[0]} → ${big[1]}</b> <span class="note">(${Math.round(big[2])}% of the ${mode==='out'?'links of '+big[0]:'incoming links of '+big[1]})</span></p>`+
    (colour?`<div style="margin-top:18px;font-size:13px;color:#5f5d66"><div style="height:10px;background:linear-gradient(90deg,${LO},${MID},${HI})"></div><div style="display:flex;justify-content:space-between;margin-top:4px"><span>${fmt(G0)}<br>won less often</span><span style="text-align:right">${fmt(G1)}<br>won more often</span></div></div>`:'')+`<div style="margin-top:14px;font-size:13px;color:#5f5d66">${[5,15,30].map(w=>`<span style="display:inline-flex;align-items:center;gap:6px;margin-right:14px"><i style="display:inline-block;width:26px;height:${(.6+w*.32).toFixed(1)}px;background:#9a97a0"></i>${w}%</span>`).join('')}<br>Each line is a flow of at least 5%, in the colour of the category it starts from. The thicker the line, the larger the share of ${mode==='out'?'that category’s links':'the links into the category it ends at'}.</div>`;return}
  const d=TM[cur],g=d.gap,rk=d.rank===1?'the quickest of the 15 categories':d.rank===15?'the slowest of the 15 categories':`${d.rank}${['th','st','nd','rd'][d.rank]||'th'} quickest of 15`;
  box.querySelector('#tmPanel').innerHTML=`<div class="tm-name" style="border-left:8px solid ${PAL[cur]};padding-left:12px">${cur}</div><p class="note" style="margin:0 0 18px">${d.n.toLocaleString('en-US')} articles · ${hov?'click to keep it selected':'click outside the circles to see all categories again'}</p>
   <p><b>${prRank(cur)===1?'The most central':prRank(cur)+(['th','st','nd','rd'][prRank(cur)]||'th')+' most central'}</b> of the 15 categories <span class="note">(the more the other categories link to it, the more central)</span></p>
   <p>From the other categories, it takes <b>${d.reach.toFixed(2)} clicks</b> on average to get here <span class="note">(${rk})</span></p>
   <p style="margin-bottom:4px">Where its links go <span class="note">(share of its links)</span>:</p><div class="tm-list">${d.out.map(([t,v])=>`<div>${dot(t)}${t} <span class="note">${Math.round(v)}%</span></div>`).join('')}</div>
   <p style="margin:14px 0 4px">Where the links into it come from <span class="note">(share of the links into it)</span>:</p><div class="tm-list">${d.inn.map(([t,v])=>`<div>${dot(t)}${t} <span class="note">${Math.round(v)}%</span></div>`).join('')}</div>
   <p style="margin:14px 0 4px"><b>${d.inward}%</b> of its links stay inside the category</p>
   <p><b>${d.stops}%</b> of the pages on shortest routes are in this category, which has ${d.art}% of all articles</p>
   `+
   (colour?`<p style="margin:14px 0 0">When the target is in this category, players win</p><div class="tm-big" style="color:${g[0]>=0?'#75e3ae':'#5f5d66'}">${fmt(g[0])} points</div><p style="margin:0">${g[0]>=0?'more':'less'} often than the level of the game predicts <span class="note">(95% CI ${fmt(g[1])} to ${fmt(g[2])})</span></p>
   <div style="margin-top:18px;font-size:13px;color:#5f5d66"><div style="height:10px;background:linear-gradient(90deg,${LO},${MID},${HI})"></div><div style="display:flex;justify-content:space-between;margin-top:4px"><span>${fmt(G0)}<br>won less often</span><span style="text-align:right">${fmt(G1)}<br>won more often</span></div></div>`:'')+
   `<div style="margin-top:14px;font-size:13px;color:#5f5d66">${[5,15,30].map(w=>`<span style="display:inline-flex;align-items:center;gap:6px;margin-right:14px"><i style="display:inline-block;width:26px;height:${(.6+w*.32).toFixed(1)}px;background:#9a97a0"></i>${w}%</span>`).join('')}<br>${mode==='out'?`Bright arrows go from ${cur} to the categories that get at least 5% of its links.`:`Bright arrows come into ${cur} from the categories that send at least 5% of the links into it.`} The thicker the arrow, the larger the share, and its colour is the other category’s. Faint lines are the flows between the other categories.</div>`}
 box.querySelector('#tmColour').onchange=e=>{story=false;note=null;colour=e.target.checked;draw()};

 // a click anywhere in the figure except on a topic, the panel or the controls: no topic selected
 box.addEventListener('click',e=>{if(e.target.closest('.tm-node,#tmPanel,.fbar,.cap'))return;if(sel||hov){clearTimeout(leaveT);sel=null;hov=null;draw()}});
 draw();chips('#tmap',m=>{story=false;note=null;mode=m;draw()});
 window.TMAP={set(o){story=!!o.story;note=o.note||null;mode=o.mode||'out';colour=!!o.colour;sel=o.sel||null;hov=null;box.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.m===mode));const x=box.querySelector('#tmColour');if(x)x.checked=colour;draw()}}})();

;(()=>{
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const mobile=()=>innerWidth<820
const frames=all('.frames>*'), scenes=all('.shift article'),miss=all('.miss article')
function stage(els,axis){
 const y=innerHeight*axis
 let prev
 for(let i=0;i<els.length;i++){
  const b=els[i].getBoundingClientRect(),center=b.top+b.height/2
  if(center>y)return i?i-1+clamp((y-prev)/(center-prev)):0
  prev=center
 }
 return els.length-1
}
const sky=$('#sky'),seals=$('#seals'),marks=all('#sky .anchor')
let last=-1
function intro(){
 let t=stage(frames,mobile()?.7:.54)
 if(reduce)t=Math.round(t)
 if(last===t)return
 last=t
 const zoom=smooth((t-.1)/.72),out=smooth((t-1.15)/.69)
 sky.style.opacity=1-out
 if(!reduce)sky.style.transform='scale('+(1+zoom*.08+out*.3)+')'
 marks.forEach((g,i)=>g.style.opacity=smooth((zoom-i*.12)*2))
 seals.style.opacity=out
 seals.querySelectorAll('.coach').forEach((g,i)=>{
 const a=reduce?out:smooth((t-1.15-i*.08)/.55)
 g.style.opacity=a;g.style.transform='translateY('+((1-a)*55)+'px) scale('+(0.85+a*.15)+')'
 // the email links only answer the mouse once the coaches are on screen, not over the golden graph
 g.style.pointerEvents=a>.6?'auto':'none'
})
}
const meter=$('nav i'),links=all('nav a:not(.brand)'),sections=links.map(a=>$(a.hash))
let req=0
function update(){
 req=0
 intro();
 meter.style.width=100*clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%'
 const current=sections.filter(e=>e.getBoundingClientRect().top<innerHeight*.42).length-1
 links.forEach((e,i)=>e.classList.toggle('here',i===current))
}
function queue(){if(!req)req=requestAnimationFrame(update)}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue)
if(document.fonts)document.fonts.ready.then(()=>{queue()})
update()
})()

;(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
const paper='#fbf6df',gold='#ffdc83',mint='#75e3ae',sea='#7bc8f5',base='#072f26'
const ns='http://www.w3.org/2000/svg'
const visible=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('arrived');visible.unobserve(e.target)}},{threshold:.12})
function dotBar(el,index,ink,step){
 if(!el||el.dataset.night)return
 el.dataset.night=1
 const svg=el.closest('svg'),id='dust'+index
 const pattern=document.createElementNS(ns,'pattern')
 pattern.setAttribute('patternUnits','userSpaceOnUse');pattern.id=id
 pattern.setAttribute('width',step);pattern.setAttribute('height',step)
 pattern.innerHTML='<rect width="'+step+'" height="'+step+'" fill="'+ink+'" opacity=".19"/><circle cx="'+step/2+'" cy="'+step/2+'" r="'+step*.36+'" fill="'+ink+'"/>'
 svg.prepend(pattern)
 el.setAttribute('fill','url(#'+id+')')
 el.classList.add('dotbar')
 el.style.setProperty('--wait',(index%10)*48+'ms')
 visible.observe(svg)
}
let k=0
all('.dc-compare svg').forEach((g,i)=>g.querySelectorAll('g rect').forEach(el=>dotBar(el,k++,i?mint:gold,4.7)))
const ratingInk='#ffde92' // same colour for the five rating bars
all('#chRate rect[data-t]').forEach((el,i)=>dotBar(el,k++,ratingInk,7))
all('#chOdds g[data-t] rect').forEach(el=>dotBar(el,k++,el.getAttribute('fill'),4.4))
all('#chNext,#chListed,#chSections').forEach(box=>box.querySelectorAll('rect[data-t]').forEach(el=>{
 for(const a of [...el.querySelectorAll('animate')]){el.setAttribute(a.getAttribute('attributeName'),a.getAttribute('to'));a.remove()}
 dotBar(el,k++,el.getAttribute('fill'),5)
}))
all('.lv-heat rect').forEach((el,i)=>{
 const text=el.nextElementSibling,v=parseFloat(text.textContent)
 el.setAttribute('fill',isFinite(v)?'hsl(156 44% '+(12+v*.8)+'%)':'#183e34')
 text.style.fill=v>=43?base:paper
 el.style.setProperty('--wait',i*29+'ms')
})
all('.lv-heat svg,#chHub svg,#dc-flow,#dc-land svg,#chGiveUp svg').forEach(el=>visible.observe(el))
if(reduce)all('svg animate').forEach(a=>{a.parentNode.setAttribute(a.getAttribute('attributeName'),a.getAttribute('to'));a.remove()})
})()

;(()=>{
const [matrix,rates]=[[[2, 1, 0, 16], [2, 1, 1, 10], [2, 2, 0, 38], [2, 2, 1, 54], [2, 3, 0, 130], [2, 3, 1, 131], [2, 4, 0, 96], [2, 4, 1, 129], [2, 5, 0, 162], [2, 5, 1, 221], [2, 6, 0, 298], [2, 6, 1, 520], [2, 7, 0, 287], [2, 7, 1, 498], [2, 8, 0, 258], [2, 8, 1, 781], [2, 9, 0, 294], [2, 9, 1, 1045], [2, 10, 0, 501], [2, 10, 1, 2080], [3, 1, 0, 629], [3, 1, 1, 201], [3, 2, 0, 1179], [3, 2, 1, 670], [3, 3, 0, 1467], [3, 3, 1, 1126], [3, 4, 0, 1634], [3, 4, 1, 1849], [3, 5, 0, 1764], [3, 5, 1, 1659], [3, 6, 0, 1251], [3, 6, 1, 1727], [3, 7, 0, 1661], [3, 7, 1, 2531], [3, 8, 0, 690], [3, 8, 1, 1465], [3, 9, 0, 1027], [3, 9, 1, 2209], [3, 10, 0, 292], [3, 10, 1, 906], [4, 1, 0, 1852], [4, 1, 1, 521], [4, 2, 0, 1531], [4, 2, 1, 647], [4, 3, 0, 798], [4, 3, 1, 530], [4, 4, 0, 265], [4, 4, 1, 258], [4, 5, 0, 193], [4, 5, 1, 231], [4, 6, 0, 168], [4, 6, 1, 264], [4, 7, 0, 88], [4, 7, 1, 123], [4, 8, 0, 20], [4, 8, 1, 41], [4, 9, 0, 20], [4, 9, 1, 55], [4, 10, 0, 8], [4, 10, 1, 11], [5, 1, 0, 854], [5, 1, 1, 149], [5, 2, 0, 99], [5, 2, 1, 23], [5, 3, 0, 19], [5, 3, 1, 7], [5, 4, 0, 1], [5, 4, 1, 1], [5, 5, 0, 1], [5, 5, 1, 2], [5, 6, 1, 1]], [[7549.0, 5469.0, 0.7244668167969267, 0.7125851973393639, 0.7366836899027472], [25937.0, 14343.0, 0.5529937926514246, 0.534433187149478, 0.5696463458601493], [7624.0, 2681.0, 0.3516526757607555, 0.3375669180608189, 0.366260500925], [1157.0, 183.0, 0.1581676750216076, 0.1362478216397823, 0.1801029159519725], [4232.0, 881.0, 0.2081758034026465, 0.194591760843581, 0.2214970542712285], [4241.0, 1394.0, 0.3286960622494694, 0.296827582620612, 0.3721951655241228], [4208.0, 1794.0, 0.4263307984790874, 0.4103169513608233, 0.4431344340121009], [4233.0, 2237.0, 0.5284668084101111, 0.4902550839360066, 0.5477288980952875], [4233.0, 2113.0, 0.4991731632412001, 0.4680258275313175, 0.5501219737887271], [4229.0, 2512.0, 0.5939938519744621, 0.5771683548734817, 0.6112387574124475], [5188.0, 3152.0, 0.607555898226677, 0.5865969810102697, 0.6448537467238916], [3255.0, 2287.0, 0.7026113671274962, 0.686372094334038, 0.7183339821252508], [4650.0, 3309.0, 0.7116129032258065, 0.6723926160095987, 0.7737631127663498], [3798.0, 2997.0, 0.7890995260663507, 0.7738485259983419, 0.8042888346971033]]]
const mint='#ffdc83',iris='#75b4a9',white='#effaf5',dim='#bad1c6',peach='#e99963',grid='#38605e',bg='#072f26'
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),lerp=(a,b,t)=>a+(b-a)*t
const fmt=v=>(100*v).toFixed(1)+'%'
const text=(x,y,s,c=white,size=20,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}" font-size="${size}">${s}</text>`
const line=(x,y,X,Y,c=grid,w=1,dash='')=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash||'none'}"/>`
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${bg}" stroke-width="2"/>`
const whisk=(x,a,b,c)=>line(x,a,x,b,c,2.5)+line(x-6,a,x+6,a,c,2.5)+line(x-6,b,x+6,b,c,2.5)
const chart=id=>document.getElementById(id)
function setup(id,label){
 const v=chart(id).querySelector('.visual')
 v.innerHTML='<svg viewBox="0 0 780 520" role="img" aria-label="'+label+'"></svg>'
 return v.firstChild
}
const overlay=setup('regroup','Win rate by shortest path and target PageRank, with 95% confidence intervals')
const cv=document.createElement('canvas');cv.width=1560;cv.height=1040;cv.setAttribute('aria-hidden','true')
overlay.before(cv)
const ctx=cv.getContext('2d'),phase=chart('regroup').querySelector('.phase'),under=chart('regroup').querySelector('.under')
const dots=[[],[]],counts=rates.map(()=>[0,0])
let total=0,seed=672
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const center=(i,n)=>60+(i+.5)*710/n
function place(i,n,w){
 const idx=n===4?i:i+4,[num,win,p]=rates[idx],count=w?win:num-win
 const k=counts[idx][w]++,columns=Math.max(1,Math.round(Math.sqrt(num*(710/n*.78)/376)))
 const x=center(i,n)+((k%columns+.5)/columns-.5)*(710/n*.78)
 const row=Math.floor(k/columns),height=(w?p:1-p)*376
 return [x,(w?437:61)+(w?-1:1)*height*(row+.5)/Math.ceil(count/columns)]
}
for(const [dist,pr,w,num] of matrix)for(let i=0;i<num;i++){
 const r=Math.sqrt(rand()),ang=total++*2.39996323
 dots[w].push([390+325*r*Math.cos(ang),260+218*r*Math.sin(ang),...place(dist-2,4,w),...place(pr-1,10,w),rand()*.24,1.53*Math.sqrt(138*376/rates[dist-2][0]),1.53*Math.sqrt(55*376/rates[pr+3][0])])
}
/* Once the dots have settled, the bars of both charts (shortest path, then target PageRank) share the fine weave of the 3-click bar, the one with the most games */
const weaves=[[4,0],[10,4]].map(([n,first])=>{
 const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height
 const g=c.getContext('2d');if(!g)return c
 const [num,win,p]=rates[1],w4=710/4*.78,cols4=Math.round(Math.sqrt(num*w4/376)),pitch=p*376/Math.ceil(win/cols4),side=1.53*Math.sqrt(138*376/num)
 const w=710/n*.78,cols=Math.round(w*cols4/w4)
 for(let i=0;i<n;i++)for(let won=0;won<2;won++){
  const rate=rates[first+i][2],height=(won?rate:1-rate)*376,rows=Math.round(height/pitch)
  g.fillStyle=won?mint:iris
  for(let r=0;r<rows;r++)for(let k=0;k<cols;k++)g.fillRect((center(i,n)+((k+.5)/cols-.5)*w)*2-side/2,((won?437:61)+(won?-1:1)*height*(r+.5)/rows)*2-side/2,side,side)
 }
 return c
})
function regroup(t){
 const step=t>1?1:0,move=ease((t-step-.1)/.8),n=step?10:4
 const progress=step+move,mode=progress<.55?0:progress<1.5?1:2
 under.style.visibility=mode?'visible':'hidden' // no confidence intervals on the first view
 phase.style.color=["#fff7dc","#8cdad3","#ffdc83"][mode];phase.textContent=['42,267 attempts','Win rate by shortest path','Win rate by target PageRank'][mode]
 if(ctx){
 ctx.clearRect(0,0,1560,1040)
 const leaving=step?1-ease(move/.15):0,settled=ease((move-.8)/.2) // weave fading out of the first chart, weave fading in
 ctx.globalAlpha=1-leaving-settled
 for(let w=0;w<2;w++){
 ctx.fillStyle=w?mint:iris
 for(const d of dots[w]){
 const k=ease((move-d[6])/.76),a=step*2
 const x=lerp(d[a],d[a+2],k),y=lerp(d[a+1],d[a+3],k)-Math.sin(Math.PI*k)*d[6]*130
 const r=lerp(step?d[7]:2.9,step?d[8]:d[7],k);ctx.fillRect(x*2-r/2,y*2-r/2,r,r)
 }}
 if(leaving){ctx.globalAlpha=leaving;ctx.drawImage(weaves[0],0,0)}
 if(settled){ctx.globalAlpha=settled;ctx.drawImage(weaves[step],0,0)}
 ctx.globalAlpha=1
 }
 const strength=1-Math.abs(progress-Math.round(progress))*2
 let s=''
 if(mode){
 const N=mode===1?4:10
 for(let f=0;f<=1;f+=.25){const y=437-376*f;s+=text(50,y+6,100*f+'%',dim,17,'end')+line(56,y,773,y,'#ffffff44')}
 for(let i=0;i<N;i++){
 const [size,win,p,lo,hi]=rates[i+(N===4?0:4)],x=center(i,N),y=437-p*376
 s+='<g><title>'+win.toLocaleString('en-US')+' of '+size.toLocaleString('en-US')+' won · 95% CI '+fmt(lo)+'–'+fmt(hi)+'</title>'
 s+=line(x-710/N*.395,y,x+710/N*.395,y,bg,3)+whisk(x,437-lo*376,437-hi*376,white)
 s+=text(x,36,fmt(p),mint,N===10?20:27)+text(x,468,N===4?['2','3','4','5+'][i]:i+1,white,22)+'</g>'
 }
 s+=text(410,509,N===4?'Minimum number of clicks':'PageRank decile · lowest to highest',N===4?'#8cdad3':'#ffdc83',20)
 }else s='<rect x="280" y="202" width="220" height="115" rx="58" fill="'+bg+'"/>'+text(390,259,'53.6%',mint,50)+text(390,289,'won',white,22)
 overlay.style.opacity=clamp((strength-.24)/.76);overlay.innerHTML=s
}
const odds=setup('signals','Odds ratios and 95% intervals at distances 6+, 5, 4, 3 and 2')
const series=[
  [[[1.80,1.41,2.30],[.76,.49,1.17],1],[[1.48,1.35,1.62],[1.16,.93,1.44],1],[[1.71,1.65,1.77],[1.46,1.34,1.59],1],[[1.70,1.62,1.80],[2.35,2.13,2.59],2],[[1.16,1.08,1.25],[2.40,2.06,2.80],2]],
  [null,null,null,[[2.14,1.90,2.41],[1.69,1.35,2.13],0],[[1.50,1.38,1.64],[2.28,1.99,2.60],2]],
  [null,null,null,[[1.98,1.77,2.21],[2.20,1.86,2.61],0],[[1.09,.89,1.32],[2.34,1.93,2.84],2]],
  [null,null,null,[[1.78,1.67,1.89],[2.73,2.15,3.45],2],[[1.22,1.07,1.38],[2.84,1.60,5.03],2]],
  [null,null,[[1.81,1.69,1.93],[1.22,1.00,1.50],1],[[1.59,1.43,1.75],[2.27,2.10,2.46],2],[[.90,.82,.99],[2.16,1.88,2.49],2]],
  [[[1.80,1.41,2.30],[.76,.49,1.17],1],[[1.47,1.35,1.61],[1.18,.94,1.47],0],[[1.71,1.64,1.79],[1.57,1.43,1.72],0],[[1.39,1.32,1.46],[2.34,2.12,2.58],2],[[.51,.47,.55],[1.92,1.63,2.26],2]]];

const controls=[...document.querySelectorAll('#oddLevels button')]
const notes=[...document.querySelectorAll('#signals article')]
let selected=0,position=0,active=null // active: distances lit up while pointing at a move (one level selected)
const signalScene=chart('signals'),signalAside=signalScene.querySelector('aside')
/* Advice for each level: a plan (title, text), then the moves in playing order [when, title, text, distances to light up (0: 6+ clicks … 4: 2 clicks)].
   Starting distances: share of the level's distinct games, as in the Sankey diagram. {h…}: higher PageRank, {t…}: shared topic. */
const advice=[null,
 {title:'Level 1: one hub at most',text:'In 70% of these games, the target is only two clicks from the start. Nearly all the others start at three.',moves:[
  ['3 clicks left','Take a hub','A better-connected page is slightly ahead, {h2.14×} against {t1.69×}, though the gap is within the uncertainty. That’s unique to this level: at level 1, 73% of targets are hubs themselves, and even 85% when the game starts 3 clicks away. Hubs tend to link to each other, so one often leads to another.',[3]],
  ['2 clicks left','Switch to the category','A link in the target’s category now leads, {t2.28×} against {h1.50×}. A hub still helps, so keep it as a plan B.',[4]]]},
 {title:'Level 2: aim for a link that does both',text:'Three in four games start three clicks away, where the two signals are almost equal.',moves:[
  ['3 clicks left','Pick a big page in the target’s category','The two are about equal, {t2.20×} against {h1.98×}. Both help, so a well-connected page in the right category is your best bet.',[3]],
  ['2 clicks left','Forget the hubs','A better-connected page hardly helps any more ({h1.09×}). Follow the category: {t2.34×}.',[4]]]},
 {title:'Level 3: in the target’s category from the first click',text:'Four in five games start three clicks away. That is already close enough to go for the category.',moves:[
  ['3, then 2 clicks left','Stay in the category','No other level rewards it more: {t2.73×} at three clicks and {t2.84×} at two.',[3,4]],
  ['Nothing in the category?','Use a hub early, not late','A better-connected page is a good plan B at three clicks ({h1.78×}), much less at two ({h1.22×}).',[3,4]]]},
 {title:'Level 4: one hub, then the category',text:'Four in ten games start four clicks away, far enough to need a hub. Most others start at three.',moves:[
  ['4 clicks left','Open with a hub','A better-connected page clearly leads: {h1.81×} against {t1.22×} for the category.',[2]],
  ['3, then 2 clicks left','Switch, and don’t go back','The category leads at three clicks, {t2.27×} against {h1.59×}. At two, better-connected pages even go with slightly lower odds ({h0.90×}).',[3,4]]]},
 {title:'Level 5: drop the hubs near the end',text:'Four in five games start at least four clicks away. Hubs help at first, then work against you.',moves:[
  ['4 clicks or more left','Take a hub or stay in the category','Hubs lead at six or more ({h1.80×}). At five and four, it is too close to call. A page that is both is ideal.',[0,1,2]],
  ['3 clicks left','Switch to the category','The category is now clearly ahead: {t2.34×} against {h1.39×}.',[3]],
  ['2 clicks left','Avoid the hubs','A better-connected page goes with half the odds of getting closer ({h0.51×}), probably because few pages link to these targets. Stay in the category: {t1.92×}.',[4]]]}]
const colour=s=>s.replace(/\{([ht])([^}]+)\}/g,(_,k,v)=>'<b class="'+(k==='h'?'hub':'topic')+'">'+v+'</b>')
const panel=document.createElement('div');panel.className='advice';panel.setAttribute('aria-live','polite')
signalScene.querySelector('.narrative').append(panel)
controls.forEach((btn,l)=>btn.onclick=()=>{
 selected=l
 controls.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 // one level: its advice sits next to the chart, which stays where it is on the screen
 const top=signalAside.getBoundingClientRect().top
 signalScene.classList.toggle('one-level',l>0)
 const a=advice[l]
 panel.innerHTML=a?'<h4>'+a.title+'</h4><p>'+a.text+'</p>'+a.moves.map(m=>'<div class="move"><small>'+m[0]+'</small><strong>'+m[1]+'</strong><p>'+colour(m[2])+'</p></div>').join(''):''
 panel.querySelectorAll('.move').forEach((el,i)=>{
  el.onmouseenter=()=>{active=a.moves[i][3];signals(position)}
  el.onmouseleave=()=>{active=null;signals(position)}
 })
 scrollBy({top:signalAside.getBoundingClientRect().top-top,behavior:'instant'})
 active=null
 signals(position)
 scenes.forEach(sc=>sc.last=-1);queue()
})
/* Odds ratio bars with 95% intervals, drawn from x1, above the road. All levels: follows the scroll. One level: shows everything at once. */
function signals(t){
 position=t
 const rows=series[selected],p=selected?4:4*ease(t/2),lit=selected?active||[]:[p]
 odds.setAttribute('viewBox','0 0 760 600')
 odds.setAttribute('aria-label',controls[selected].textContent+' · Odds of getting closer with 95% confidence intervals')
 const x=i=>124+i*128,y=v=>408-(v-.4)*138
 const roadY=i=>492+30*Math.sin(i*Math.PI/2)
 let s=lit.map(q=>'<rect x="'+(x(q)-59)+'" y="14" width="118" height="566" rx="14" fill="#ffffff" opacity=".07"/>').join('')
 for(let v=.5;v<=3.01;v+=.5)s+=line(56,y(v),690,y(v),v===1?white:grid,v===1?1.8:1.2,v===1?'7 7':'')+text(44,y(v)+7,'×'+v,v===1?white:dim,20,'end')
 const ok=rows.map((r,i)=>r?i:-1).filter(i=>i>=0)
 ok.forEach(i=>{
  const r=rows[i]
  ;[0,1].forEach(j=>{
   const [v,l,h]=r[j],c=j?iris:mint,best=r[2]===j+1,cx=x(i)+(j?26:-26),down=v<1
   s+='<g><title>'+(j?'Shared category':'Higher PageRank')+' · ×'+v.toFixed(2)+' · 95% CI '+l.toFixed(2)+'–'+h.toFixed(2)+'</title>'
   s+='<rect x="'+(cx-22)+'" y="'+Math.min(y(v),y(1))+'" width="44" height="'+Math.abs(y(v)-y(1))+'" fill="'+c+'" opacity="'+(best?1:r[2]?.42:.7)+'"/>'
   s+=line(cx,y(l),cx,y(h),white,2)+line(cx-6,y(l),cx+6,y(l),white,2)+line(cx-6,y(h),cx+6,y(h),white,2)
   s+=text(cx,down?y(l)+22:y(h)-9,'×'+v.toFixed(2),best?white:dim,best?21:19)+'</g>'
  })
 })
 s+=line(56,y(1),690,y(1),white,1.8,'7 7')
 if(ok[0]>0){const m=(64+x(ok[0])-50)/2;s+=text(m,y(1.8),'Too few same-category',dim,20)+text(m,y(1.8)+25,'clicks to compare',dim,20)}
 let path=''
 for(let i=0;i<=100;i++)path+=(i?'L':'M')+x(i/25)+' '+roadY(i/25)
 s+='<path d="'+path+'" stroke="#355951" stroke-width="27" stroke-linecap="round" fill="none"/><path d="'+path+'" stroke="#9ab8a8" stroke-width="2" stroke-dasharray="6 8" fill="none"/><path d="'+path+'" pathLength="1" stroke="'+mint+'" stroke-dasharray="1" stroke-dashoffset="'+(selected?0:1-p/4)+'" stroke-width="5" fill="none"/>'
 rows.forEach((r,i)=>{
  s+=r?dot(x(i),roadY(i),13,r[2]===1?mint:r[2]===2?iris:'#80958c'):'<circle cx="'+x(i)+'" cy="'+roadY(i)+'" r="13" fill="#123c34" stroke="#80958c" stroke-width="2"/>'
  s+=text(x(i),562,['6+','5','4','3','2'][i]+' clicks',lit.some(q=>Math.round(q)===i)?mint:white,21)
 })
 s+=lit.map(q=>'<circle cx="'+x(q)+'" cy="'+roadY(q)+'" r="18" fill="none" stroke="'+white+'" stroke-width="2"/>').join('')
 s+=line(712,505,712,452,white,3)+'<path d="M713 452h36l-10 12 10 12h-36z" fill="'+iris+'"/>'+text(726,562,'target',iris,21)
 odds.innerHTML=s
}
const renderers={regroup,signals}
const scenes=Object.keys(renderers).map(id=>({id,root:chart(id),steps:[...chart(id).querySelectorAll('article')],last:-1}))
let pending=false
function draw(){
 pending=false
 for(const sc of scenes){
 const box=sc.root.getBoundingClientRect()
 if(box.bottom<0||box.top>innerHeight)continue
 const y=innerHeight*(innerWidth<820?.713:.52)
 const points=sc.steps.map(el=>{const b=el.getBoundingClientRect();return b.top+b.height/2})
 let p=0
 for(let i=1;i<points.length;i++)p+=clamp((y-points[i-1])/Math.max(1,points[i]-points[i-1]))
 p=reduce?Math.round(p):Math.round(p*140)/140
 if(sc.last===p)continue
 sc.last=p;renderers[sc.id](p)
 }
}
function queue(){if(!pending){pending=true;requestAnimationFrame(draw)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);draw()
})()

;(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const samples=[[66, 33], [271, 141], [928, 559], [1782, 1160], [4502, 3576], [1428, 408], [3648, 1495], [8178, 4224], [7321, 4462], [5362, 3754], [3291, 805], [2509, 858], [1210, 644], [494, 287], [120, 87], [1073, 156], [77, 22], [6, 4], [1, 1]]
const buttons=all('#matrix button')
function heat(i){
 const start=i-i%5, [n,w]=samples[i], [base,won]=samples[start]
 const gap=100*(w/n-won/base)
 for(const el of buttons){
  const k=Number(el.dataset.index)
  el.setAttribute('aria-pressed',k===i)
  el.classList.toggle('ref',k===start&&k!==i)
 }
 const fmt=x=>x.toLocaleString('en-US')
 $('#cellinfo').innerHTML='<b>'+['2','3','4','5+'][start/5]+' clicks · '+['Lowest','Second','Middle','Fourth','Highest'][i%5]+' PageRank group</b><br>'+fmt(w)+' wins in '+fmt(n)+' attempts. '+(i===start?'This is the reference group for this row.':'<strong>'+Math.abs(gap).toFixed(1)+' percentage points '+(gap>=0?'above':'below')+'</strong> the lowest group in this row.')
}
buttons.forEach(el=>el.onclick=el.onfocus=()=>heat(+el.dataset.index))
heat(9)
const root=$('#umbrella'),svg=root.querySelector('svg')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function flow(){
 const top=svg.getBoundingClientRect().top
 const p=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight*.84-top)/(innerHeight*.29)))
 all('#umbrella .lit').forEach(path=>path.style.strokeDashoffset=1-p)
 root.classList.toggle('ready',p>.94)
}
flow();addEventListener('scroll',flow,{passive:true});addEventListener('resize',flow)
})()
;/* Donut of section b) "What happens after a miss?"
   A runner goes around the circle once and paints each result as it passes. */
(() => {
  const box = document.getElementById('missDonut');
  if (!box) return;

  // v = % of the games, c = color, on = color of the number written on it
  const RESULTS = [
    {v: 49, name: '1 click later',   c: '#267058', on: '#fff'},
    {v: 14, name: '2 clicks later',  c: '#418572', on: '#fff'},
    {v: 6,  name: '3 clicks later',  c: '#6bb09b', on: '#1b1a1f'},
    {v: 8,  name: '4+ clicks later', c: '#b4d8c8', on: '#1b1a1f'},
    {v: 23, name: 'quit or timed out', c: '#eea560', on: '#1b1a1f'}
  ];
  const REACHED = 77;            // 49 + 14 + 6 + 8
  const DURATION = 2600;         // of the animation, in ms
  const C = 200, R_IN = 94, R_OUT = 186, R_MID = (R_IN + R_OUT) / 2;

  let sum = 0;
  RESULTS.forEach(r => { r.start = sum / 100; sum += r.v; r.end = sum / 100; });

  // share of the circle (0 = top, clockwise) -> point at distance r from the center
  const point = (share, r) => [C + r * Math.sin(2 * Math.PI * share), C - r * Math.cos(2 * Math.PI * share)];
  function slice(a, b) {
    if (b <= a) return '';
    const big = b - a > .5 ? 1 : 0, p = (s, r) => point(s, r).map(n => n.toFixed(2)).join(' ');
    return `M${p(a, R_OUT)}A${R_OUT} ${R_OUT} 0 ${big} 1 ${p(b, R_OUT)}L${p(b, R_IN)}A${R_IN} ${R_IN} 0 ${big} 0 ${p(a, R_IN)}Z`;
  }

  box.innerHTML = `<svg viewBox="0 0 400 400" role="img" aria-label="${RESULTS.map(r => `${r.name}: ${r.v}%`).join(', ')}">
    <circle class="track" cx="${C}" cy="${C}" r="${R_MID}" fill="none" stroke="#f0eef1" stroke-width="${R_OUT - R_IN}"/>
    ${RESULTS.map((r, i) => `<path data-i="${i}" fill="${r.c}"/>`).join('')}
    ${RESULTS.map((r, i) => { const [x, y] = point((r.start + r.end) / 2, R_MID);
      return `<text class="pct" data-i="${i}" x="${x}" y="${y + 9}" style="fill:${r.on}">${r.v}%</text>`; }).join('')}
    <circle class="runner" r="15" fill="#fff" stroke="#1b1a1f" stroke-width="4"/>
    <text class="big" x="${C}" y="${C + 8}"></text><text class="small" x="${C}" y="${C + 34}"></text></svg>`;

  const $1 = s => box.querySelector(s);
  const paths = [...box.querySelectorAll('path')], labels = [...box.querySelectorAll('.pct')];
  const runner = $1('.runner'), track = $1('.track');
  const center = (a, b) => { $1('.big').textContent = a; $1('.small').textContent = b; };
  let finished = false;

  // pos = how far the runner is (0 to 1)
  function draw(pos) {
    RESULTS.forEach((r, i) => {
      // each color goes a hair under the next one, so no line shows between them
      const under = i < RESULTS.length - 1 ? .002 : 0;
      paths[i].setAttribute('d', pos > r.start ? slice(r.start, Math.min(r.end + under, pos)) : '');
      labels[i].style.opacity = pos >= r.end - .002 ? 1 : 0;
    });
    const [x, y] = point(pos, R_MID);
    runner.setAttribute('cx', x); runner.setAttribute('cy', y);
    center(Math.min(REACHED, Math.round(pos * 100)) + '%', 'reached the target');
    finished = pos >= 1;
    runner.style.display = track.style.display = finished ? 'none' : '';
  }

  function play() {
    const t0 = performance.now();
    const step = now => {
      const t = Math.min(1, Math.max(0, (now - t0) / DURATION));
      draw((1 - Math.cos(Math.PI * t)) / 2);      // soft start and soft end, one single movement
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // pointing at a color shows its result in the center
  function highlight(i) {
    if (!finished) return;
    box.classList.toggle('hover', i !== null);
    [...paths, ...labels].forEach(e => e.classList.toggle('hot', e.dataset.i === i));
    if (i === null) center(REACHED + '%', 'reached the target');
    else center(RESULTS[i].v + '%', RESULTS[i].name);
  }
  box.addEventListener('pointerover', e => { const m = e.target.closest('[data-i]'); highlight(m ? m.dataset.i : null); });
  box.addEventListener('pointerleave', () => highlight(null));

  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { draw(1); return; }
  draw(0);
  new IntersectionObserver((entries, o) => {
    if (entries.some(e => e.isIntersecting)) { o.disconnect(); play(); }
  }, {threshold: .6}).observe(box);
})();

;/* Bars of section b) that grow color by color:
   a color starts and ends at the same time everywhere in the diagram. */

/* The animation, also used by article_bars.js. times = ms given to each color.
   draw(grown) is called at each image, grown = how far each color is (0 to 1). */
function growColors(box, times, draw) {
  // each color starts a bit before the previous one is finished, so the movement never stops
  const starts = [];
  let next = 0;
  times.forEach(time => { starts.push(next); next += .6 * time; });
  const total = Math.max(...times.map((time, j) => starts[j] + time));

  const drawAt = ms => draw(times.map((time, j) => {
    const t = Math.min(1, Math.max(0, (ms - starts[j]) / time));
    return (1 - Math.cos(Math.PI * t)) / 2;                                // soft start and soft end
  }));
  function play() {
    const t0 = performance.now();
    const step = now => {
      const ms = Math.min(total, Math.max(0, now - t0));
      drawAt(ms);
      if (ms < total) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { drawAt(total); return; }
  drawAt(0);
  new IntersectionObserver((entries, o) => {
    if (entries.some(e => e.isIntersecting)) { o.disconnect(); play(); }
  }, {threshold: .6}).observe(box);
}

/* "Now let's check if missing the target link costs more in more difficult games" */
(() => {
  const box = document.getElementById('levelBars');
  if (!box) return;

  const NAMES  = ['1 click later', '2 clicks later', '3 clicks later', '4+ clicks later', 'quit or timed out'];
  const COLORS = ['#267058', '#418572', '#6bb09b', '#b4d8c8', '#eea560'];
  const INK    = ['#fff', '#fff', '#1b1a1f', '#1b1a1f', '#1b1a1f'];       // numbers written on the colors
  const TIMES  = [1100, 800, 700, 700, 1100];
  // one line per level, in % (same order as NAMES)
  const LEVELS = [[52, 17, 8, 8, 15], [49, 15, 6, 8, 21], [50, 11, 8, 8, 26], [41, 8, 6, 6, 41], [34, 5, 1, 5, 56]];

  box.innerHTML = LEVELS.map((values, i) => `<div class="lb-row"><span class="lb-name">level ${i + 1}</span><div class="lb-bar">${
    values.map((v, j) => `<div data-t="level ${i + 1}<br>${NAMES[j]}: ${v}%" style="background:${COLORS[j]};color:${INK[j]}"><b>${v}%</b></div>`).join('')
  }</div></div>`).join('');
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', LEVELS.map((values, i) => `Level ${i + 1}: ` + values.map((v, j) => `${NAMES[j]} ${v}%`).join(', ')).join('. '));
  bindTips('#levelBars');                                                  // tooltips of story.js

  const bars = [...box.querySelectorAll('.lb-bar')].map(b => [...b.children]);
  const sums = LEVELS.map(values => values.reduce((a, b) => a + b));
  let shown = 0;                                                           // number of colors completely drawn

  // a number is written only once its color is complete, and only if it fits
  function numbers() {
    bars.forEach(bar => bar.forEach((part, j) => {
      const number = part.firstChild;
      number.style.opacity = j < shown && number.offsetWidth + 4 <= part.clientWidth ? 1 : 0;
    }));
  }
  numbers();
  addEventListener('resize', numbers);

  growColors(box, TIMES, grown => {
    bars.forEach((bar, i) => bar.forEach((part, j) => { part.style.width = 100 * grown[j] * LEVELS[i][j] / sums[i] + '%'; }));
    const done = grown.filter(g => g >= 1).length;
    if (done !== shown) { shown = done; numbers(); }
  });
})();

;/* "Where the target link was hiding": a small Wikipedia-like article in the middle,
   the link clicked instead on its left, the missed target link on its right.
   Each bar starts next to the part of the page it talks about. Animation: growColors (grow_bars.js). */
(() => {
  const box = document.getElementById('articleBars');
  if (!box) return;

  const LEFT = 'Where players clicked instead', RIGHT = 'Position of the target link (when missed)';
  // left / right = % of the games, height = of this part of the drawing (px), lines = number of text lines drawn
  const PARTS = [
    {name: 'List + introduction', left: 55, right: 12, color: '#548c88', height: 64, lines: 3},
    {name: '1st section',         left: 11, right: 9,  color: '#8cc3b1', height: 60, lines: 2},
    {name: '2nd section',         left: 7,  right: 7,  color: '#c5e3c9', height: 60, lines: 2},
    {name: 'The rest',            left: 27, right: 72, color: '#f3c367', height: 96, lines: 6}
  ];
  const TIMES = [1100, 800, 700, 1100];                  // ms given to each color
  const LONGEST = 72;                                    // the longest bar takes all the space of its side
  const LINE_WIDTHS = [100, 94, 98, 90, 97];             // %, the last line of a part is shorter

  const bar = (part, side, title) => {
    const color = `<i data-t="${title}<br>${part.name}: ${part[side]}%" style="background:${part.color}"></i>`, number = `<b>${part[side]}%</b>`;
    return `<div class="ab-bar ${side}">${side === 'left' ? number + color : color + number}</div>`;
  };
  const text = part => Array.from({length: part.lines}, (_, k) =>
    `<u style="background:${part.color};width:${k === part.lines - 1 ? 62 : LINE_WIDTHS[k]}%"></u>`).join('');

  box.innerHTML = `<div class="ab-head left">${LEFT}</div><div class="ab-page top"><h4>Article</h4></div><div class="ab-head">${RIGHT}</div>` +
    PARTS.map(part => bar(part, 'left', LEFT) +
      `<div class="ab-page" style="height:${part.height}px"><strong>${part.name}</strong>${text(part)}</div>` +
      bar(part, 'right', RIGHT)).join('');
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', [[LEFT, 'left'], [RIGHT, 'right']].map(([title, side]) =>
    `${title}: ` + PARTS.map(part => `${part.name} ${part[side]}%`).join(', ')).join('. '));
  bindTips('#articleBars');                              // tooltips of story.js

  const sides = ['left', 'right'].map(side => [...box.querySelectorAll('.ab-bar.' + side)]);
  growColors(box, TIMES, grown => sides.forEach((bars, s) => bars.forEach((b, j) => {
    const share = PARTS[j][s ? 'right' : 'left'] * grown[j] / LONGEST;
    b.querySelector('i').style.width = `calc((100% - var(--room)) * ${share})`;       // --room = space kept for the number
    b.querySelector('b').style.opacity = grown[j] >= 1 ? 1 : 0;
  })));
})();

;(()=>{
const dialog=document.querySelector('#rateDlg')
document.querySelector('#rateOpen').onclick=()=>dialog.showModal()
dialog.querySelector('button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target!==dialog)return
const r=dialog.getBoundingClientRect()
if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
})()
/* Coaching, umbrella pages: the bars grow with the scroll, like the umbrella above */
;(()=>{const box=document.querySelector('.twocol .fig svg');if(!box)return;const bars=[...box.querySelectorAll('.gbar')],vals=[...box.querySelectorAll('.gval')];const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function grow(){const top=box.getBoundingClientRect().top;const p=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight*.84-top)/(innerHeight*.29)));
bars.forEach((b,i)=>{const q=Math.max(0,Math.min(1,p*1.6-i*.15));b.style.transform=`scaleY(${q})`;vals[i].style.opacity=q>.97?1:0})}
grow();addEventListener('scroll',grow,{passive:true});addEventListener('resize',grow)})()
