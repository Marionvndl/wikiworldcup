/* Review helper: walks through the "topic" -> "category" changes.
   Only active when the page address contains ?review (e.g. http://localhost:4000/wikiworldcup/?review).
   Safe to delete this file and its <script> line in _layouts/default.html once the review is done. */
(() => {
if (!/[?&#]review/.test(location.search + location.hash)) return;

const C = [
 {where:'Lexicon', what:'New term “Category”', find:'The general subject an article falls under',
  before:'(not in the lexicon)', after:'Category: the general subject an article falls under, among 15… Robert West’s data gives a path of categories with subcategories and sub-subcategories (Lion: Science › Biology › Mammals). We only keep the first, most general level. An article can have several paths (Japan: Geography and Countries).'},
 {where:'Lexicon', what:'“On topic vs off topic” replaced by “Same-category click”', find:'A click on an article that shares at least one category',
  before:'On topic vs off topic: Every article belongs to one or more general categories… a click is “on topic” when… Otherwise, it is “off topic”.', after:'Same-category click: A click on an article that shares at least one category with the target article.'},
 {where:'Coaching', what:'Section title', find:'Hub or same-category page', before:'Hub or on-topic page : which one to click?', after:'Hub or same-category page : which one to click?'},
 {where:'Coaching', what:'Intro paragraph', find:'and ones that share the target’s category', before:'…and ones that share the target’s topic.', after:'…and ones that share the target’s category.'},
 {where:'Coaching · chart “Odds of getting closer”', what:'Legend', find:'Shared category', before:'Shared topic', after:'Shared category'},
 {where:'Coaching · chart “Odds of getting closer”', what:'Note under the chart (also a copy for small screens)', find:'PageRank and category are measured differently',
  before:'PageRank and topic are measured differently… the topic matters more…', after:'PageRank and category are measured differently… the category matters more…'},
 {where:'Coaching · scrolling text', what:'“Far from the target”', find:'The estimate for a shared category is uncertain', before:'…for a shared topic is uncertain.', after:'…for a shared category is uncertain.'},
 {where:'Coaching · scrolling text', what:'“Watch the order flip”', find:'From here, follow the target’s category', before:'From here, follow the target’s topic.', after:'From here, follow the target’s category.'},
 {where:'Coaching · scrolling text', what:'“Two clicks away”', find:'A link in the target’s category is associated', before:'A link in the target’s topic…', after:'A link in the target’s category…'},
 {where:'Coaching', what:'Conclusion of the chart', find:'stay in the target’s category', before:'…once you’re close, stay on topic.', after:'…once you’re close, stay in the target’s category.'},
 {where:'Coaching', what:'Levels paragraph', find:'you can look for its category almost right away', before:'…look for its topic almost right away…', after:'…look for its category almost right away…'},
 {where:'Coaching', what:'Levels paragraph', find:'Then, narrow down to the category', before:'Then, narrow down to the topic.', after:'Then, narrow down to the category.'},
 {where:'Categories map', what:'Chapter title', find:'How the categories connect', before:'How the topics connect', after:'How the categories connect'},
 {where:'Categories map', what:'Intro', find:'Zoom out from individual articles to whole categories', before:'…to whole topics.', after:'…to whole categories.'},
 {where:'Categories map', what:'Intro (small text)', find:'Central categories attract more links', before:'Central topics attract more links from other central topics. Select a topic…', after:'Central categories attract more links from other central categories. Select a category…'},
 {where:'Categories map · scrolling text', what:'First step: the definition of “topic” is gone', find:'Each circle is a category', before:'Each circle is a topic, the first category of an article. … the more other topics link to it. … one topic at a time…', after:'Each circle is a category. … the more other categories link to it. … one category at a time…  (the note on the map now says “15 categories”)'},
 {where:'Categories map · scrolling text', what:'Countries step', find:'any other category is 2.95 clicks away', before:'…any other topic is 2.95 clicks away… than from any other topic.', after:'…any other category is 2.95 clicks away… than from any other category.'},
 {where:'Categories map · scrolling text', what:'Geography step', find:'the share of a category’s links that go to Geography', before:'…a topic’s links… half of the other topics…', after:'…a category’s links… half of the other categories…'},
 {where:'Categories map · scrolling text', what:'Science step (and its note on the map)', find:'one of the farthest categories from the others', before:'…one of the farthest topics… (note: “3.56 clicks from the other topics”)', after:'…one of the farthest categories… (note: “3.56 clicks from the other categories”)'},
 {where:'Categories map · scrolling text', what:'Win-rate colour step', find:'how often targets in each category are won', before:'…targets in each topic are won…', after:'…targets in each category are won…'},
 {where:'Categories map · scrolling text', what:'Last step', find:'Your turn: click any category', before:'Your turn: click any topic…', after:'Your turn: click any category…'},
 {where:'Categories map', what:'Caption under the map (a second copy shows on small screens)', find:'Each article counts in the first category listed for it',
  before:'Topic: the first category of an article. Clicks: … two topics … the selected topic’s flows … the other topics’ flows … Each topic … the network of topics …', after:'Each article counts in the first category listed for it. Clicks: … two categories … and every other “topic” in the caption is now “category”.'},
 {where:'Categories map', what:'Coach’s tip', find:'Changing category? Go through a', before:'Changing topic? … from one topic to another. Then look for the target’s own topic.', after:'Changing category? … from one category to another. Then look for the target’s own category.'},
 {where:'Umbrella pages', what:'Intro sentence', find:'Inside a category, articles fall into subcategories', before:'Inside a topic, articles fall into smaller categories, such as Science › Chemistry…', after:'Inside a category, articles fall into subcategories, such as Science › Chemistry…'},
 {where:'Categories map · side panel', what:'Text that appears when you click a category on the map', find:'How the categories connect', interactive:'Scroll to the map, then click any circle (or click outside them).',
  before:'All topics · click a topic · the 15 topics · Distance from the other topics · Closest topics from here · Links that stay inside the topic · are in this topic · When the target is in this topic… · the selected topic’s flows…', after:'Same sentences with “category / categories” everywhere.'},
 {where:'Coaching · level buttons', what:'Game plans that appear when you pick Level 1 to 5 on the chart', find:'Odds of getting closer', interactive:'Click Level 1, 2, 3, 4 or 5 above the chart and read the plan below it.',
  before:'Switch to the topic · A link in the target’s topic now leads · Pick a big page in the target’s topic · Follow the topic · Level 3: on topic from the first click · Stay on topic · Nothing on topic? · Level 4: one hub, then the topic · Take a hub or stay on topic…', after:'Switch to the category · A link in the target’s category now leads · Pick a big page in the target’s category · Follow the category · Level 3: in the target’s category from the first click · Stay in the category · Nothing in the category? · Level 4: one hub, then the category · Take a hub or stay in the category…'},
 {where:'Coaching · chart', what:'Hover text and empty-bar label', find:'Odds of getting closer', interactive:'Hover over a bar of the chart; pick a level where a bar is missing to see the grey label.',
  before:'Shared topic · ×… / Too few on-topic clicks to compare', after:'Shared category · ×… / Too few same-category clicks to compare'},
 {where:'Training game', what:'Text under the game and the coach’s replay', find:null, interactive:'Play a game in the training part: the line under the page, and the coach’s reasons after a game.',
  before:'Topic labels appear under the links. / (closest topic)', after:'Category labels appear under the links. / (closest category)'},
 {where:'Umbrella pages · data', what:'One kind of target', find:null, interactive:'In the umbrella-page figure, look at the list of target kinds.',
  before:'a maths topic', after:'a maths article  (“category” did not fit here: it describes the target article)'},
];

const css = `#rvw{position:fixed;right:18px;bottom:18px;z-index:99999;width:min(440px,calc(100vw - 36px));max-height:70vh;overflow:auto;background:#fbf6df;color:#072f26;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.45);font:15px/1.45 system-ui,sans-serif;padding:16px 18px 14px}
#rvw h5{margin:0 0 2px;font:700 12px system-ui;letter-spacing:.08em;text-transform:uppercase;color:#6b7d74}
#rvw .t{font-weight:700;font-size:16px;margin:0 0 10px}#rvw .lab{font:700 11px system-ui;letter-spacing:.06em;text-transform:uppercase;margin:8px 0 2px}
#rvw .b{background:#f6d6cc;padding:6px 8px;border-radius:6px}#rvw .a{background:#cdebd9;padding:6px 8px;border-radius:6px}
#rvw .i{margin-top:8px;padding:6px 8px;border-left:3px solid #c9a227;background:#f3ecc8}
#rvw .nav{display:flex;gap:8px;align-items:center;margin-top:12px}#rvw button{font:600 14px system-ui;border:1px solid #072f26;background:#072f26;color:#fbf6df;border-radius:6px;padding:6px 12px;cursor:pointer}
#rvw button.g{background:none;color:#072f26}#rvw .n{margin-left:auto;font-weight:600}#rvw .x{position:absolute;top:8px;right:10px;background:none;border:0;color:#072f26;font-size:20px;padding:0 4px}
.rvw-hit{outline:3px solid #ff5a5a!important;outline-offset:4px;background:rgba(255,90,90,.18)!important;border-radius:4px;transition:outline-color .3s}`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

function findEl(text){
 if(!text) return null;
 // deepest elements whose text contains the snippet; prefer one that is visible
 const all=[...document.body.querySelectorAll('*')].filter(el=>!el.closest('#rvw,script,style')&&el.textContent.includes(text)&&![...el.children].some(c=>c.textContent.includes(text)));
 return all.find(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden')||all[0]||null;
}

let i=0, hit=null;
const box=document.createElement('div');box.id='rvw';document.body.appendChild(box);
function show(){
 const c=C[i];
 if(hit)hit.classList.remove('rvw-hit');
 box.innerHTML=`<button class="x" title="Close">×</button><h5>${c.where}</h5><p class="t">${c.what}</p>
 <div class="lab">Before</div><div class="b">${c.before}</div><div class="lab">After</div><div class="a">${c.after}</div>
 ${c.interactive?`<div class="i"><b>Appears on interaction:</b> ${c.interactive}</div>`:''}
 <div class="nav"><button class="g" id="rvP">← Previous</button><button id="rvN">Next →</button><span class="n">${i+1} / ${C.length}</span></div>`;
 box.querySelector('.x').onclick=()=>{box.remove();if(hit)hit.classList.remove('rvw-hit')};
 box.querySelector('#rvP').onclick=()=>{i=(i+C.length-1)%C.length;show()};
 box.querySelector('#rvN').onclick=()=>{i=(i+1)%C.length;show()};
 hit=findEl(c.find);
 if(hit){hit.classList.add('rvw-hit');hit.scrollIntoView({behavior:'smooth',block:'center'});}
}
const start=()=>setTimeout(show,600);
document.readyState==='complete'?start():addEventListener('load',start);
document.addEventListener('keydown',e=>{if(!document.getElementById('rvw'))return;if(e.key==='ArrowRight'&&e.altKey){i=(i+1)%C.length;show()}if(e.key==='ArrowLeft'&&e.altKey){i=(i+C.length-1)%C.length;show()}});
})();
