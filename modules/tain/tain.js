const MODULE='tain';let stars=0,completed=new Set(),selectedSort=null;
function say(text){return window.DuduAudio.play(text).catch(()=>{})}
function addStar(step){stars++;document.getElementById('starCount').textContent=stars;completed.add(step);document.getElementById('progressBar').style.width=Math.min(100,completed.size/8*100)+'%'}
function record(payload){window.DuduLearning?.saveEvent({moduleId:MODULE,...payload})}
document.addEventListener('click',e=>{const el=e.target.closest('[data-say],.en');if(el&&!el.closest('button[data-read-story]')){const text=el.dataset.say||el.textContent;say(text)}});
document.getElementById('soundTest').onclick=()=>say('contain, mountain, retain, curtain');

const guided=[
 {word:'contain',group:'tei',why:'最后一节有重音：con-TAIN，/teɪn/ 很清楚。'},
 {word:'mountain',group:'weak',why:'重音在前面：MOUN-tain，结尾弱化成 /tən/。'},
 {word:'retain',group:'tei',why:'最后一节有重音：re-TAIN。'},
 {word:'captain',group:'weak',why:'重音在前面：CAP-tain，结尾读 /tɪn/。'}
];
const rounds=document.getElementById('guidedRounds');
guided.forEach((q,i)=>{const box=document.createElement('div');box.className='quizq';box.innerHTML=`<p>${i+1}. <button class="btn yellow play">🔊 播放单词</button> 听完以后选：</p><div class="quiz-options"><button data-answer="tei">🦁 /teɪn/</button><button data-answer="weak">🐢 /tən/ 或 /tɪn/</button></div><div class="feedback"></div>`;box.querySelector('.play').onclick=()=>say(q.word);box.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>{if(box.dataset.done)return;const ok=btn.dataset.answer===q.group;btn.classList.add(ok?'good':'bad');const f=box.querySelector('.feedback');f.className='feedback show '+(ok?'ok':'no');f.textContent=(ok?'答对了！':'再听一次也没关系。')+q.why;record({type:'attempt',category:'pronunciation',skill:'tain-sound-discrimination',item:q.word,prompt:`Which sound family is ${q.word}?`,answer:btn.dataset.answer,correctAnswer:q.group,correct:ok});if(ok){box.dataset.done=1;addStar('guided-'+i)}});rounds.appendChild(box)});

const builds=[
 {p:'con-',w:'contain',m:'包含；容纳',logic:'con- 有“在一起”的感觉：把东西拿在里面。'},
 {p:'re-',w:'retain',m:'保留；留住',logic:'re- 有“向后、留回”的感觉：不要让已有的东西跑掉。'},
 {p:'ob-',w:'obtain',m:'获得',logic:'历史上是“拿到、取得”的感觉。'},
 {p:'de-',w:'detain',m:'留住；耽搁',logic:'把人或东西向后留住，不让它马上走。'},
 {p:'per-',w:'pertain',m:'与……有关',logic:'某件事伸展、连接到另一件事。'},
 {p:'abs-',w:'abstain',m:'克制；不做',logic:'把自己从某件事旁边拉开、忍住。'}
];
const prefixBox=document.getElementById('prefixes');
function showBuild(x,btn){document.querySelectorAll('.prefix').forEach(b=>b.classList.remove('active'));btn?.classList.add('active');const word=document.getElementById('builtWord');word.textContent=x.w;word.dataset.say=x.w;document.getElementById('builtMeaning').textContent=x.m;document.getElementById('builtLogic').textContent=x.logic;say(x.w);record({type:'explore',category:'etymology',skill:'prefix-root-map',item:x.w})}
builds.forEach((x,i)=>{const b=document.createElement('button');b.className='prefix'+(i===0?' active':'');b.textContent=x.p;b.onclick=()=>showBuild(x,b);prefixBox.appendChild(b)});document.getElementById('playBuilt').onclick=()=>say(document.getElementById('builtWord').textContent);

const sortWords=[
 {w:'maintain',g:'tei'},{w:'fountain',g:'weak'},{w:'attain',g:'tei'},{w:'certain',g:'weak'},
 {w:'sustain',g:'tei'},{w:'curtain',g:'weak'},{w:'ascertain',g:'tei'},{w:'Britain',g:'weak'}
];
const bank=document.getElementById('wordBank');sortWords.forEach((x,i)=>{const b=document.createElement('button');b.className='wordcard';b.textContent=x.w;b.dataset.i=i;b.onclick=()=>{document.querySelectorAll('#wordBank .wordcard').forEach(z=>z.style.borderColor='');b.style.borderColor='#5c8df6';selectedSort=i;say(x.w)};bank.appendChild(b)});
function send(group){const f=document.getElementById('sortFeedback');if(selectedSort===null){f.className='feedback show no';f.textContent='先点一个单词，再选择它的家。';return}const x=sortWords[selectedSort],card=bank.querySelector(`[data-i="${selectedSort}"]`),ok=x.g===group;record({type:'attempt',category:'pronunciation',skill:'tain-sound-sorting',item:x.w,prompt:`Sort ${x.w} by its ending sound.`,answer:group,correctAnswer:x.g,correct:ok});if(ok){card.classList.add('used');const copy=document.createElement('span');copy.className='wordcard en';copy.dataset.say=x.w;copy.textContent=x.w;document.getElementById(group==='tei'?'teiBasket':'weakBasket').appendChild(copy);f.className='feedback show ok';f.textContent='送对了！'+(group==='tei'?'结尾的 /teɪn/ 很清楚。':'结尾是轻声 /tən/ 或 /tɪn/。');addStar('sort-'+selectedSort);selectedSort=null}else{f.className='feedback show no';f.textContent='这个家不对。点单词再听一次，注意最后一小段。'}}
document.getElementById('sendTei').onclick=()=>send('tei');document.getElementById('sendWeak').onclick=()=>send('weak');

const quiz=[
 {q:'“这个盒子装着十张卡。”选哪个词？',sentence:'This box ___ ten cards.',audio:'This box has ten cards.',opts:['contains','attains','detains'],a:0,why:'contain 表示“包含、装有”。'},
 {q:'“我想保留这张卡。”选哪个词？',sentence:'I want to ___ this card.',audio:'I want to keep this card.',opts:['retain','obtain','sustain'],a:0,why:'retain 是“保留已有的东西”。'},
 {q:'“我终于达到了目标。”选哪个词？',sentence:'I finally ___ my goal.',audio:'I finally reached my goal.',opts:['attained','contained','entertained'],a:0,why:'attain 常和 goal、level 搭配，表示“达到”。'},
 {q:'哪个词不属于拉丁 tenēre“拿住”家族？',sentence:'Choose the sound-neighbor.',audio:'Choose the sound neighbor.',opts:['obtain','sustain','ascertain'],a:2,why:'ascertain 来自 certain；它只是同样读 /teɪn/。'},
 {q:'哪个单词的 tain 是轻声？',sentence:'Choose the weak ending.',audio:'Choose the weak ending.',opts:['maintain','mountain','detain'],a:1,why:'mountain 重音在前面，结尾弱读 /tən/。'}
];
const qa=document.getElementById('quizArea');quiz.forEach((x,i)=>{const d=document.createElement('div');d.className='quizq';d.innerHTML=`<p>${i+1}. ${x.q}</p><div class="tiny en" data-say="${x.audio}">${x.sentence}</div><div class="quiz-options">${x.opts.map((o,j)=>`<button data-j="${j}" data-say="${o}">${o}</button>`).join('')}</div><div class="feedback"></div>`;d.querySelectorAll('[data-j]').forEach(btn=>btn.onclick=e=>{e.stopPropagation();if(d.dataset.done)return;say(btn.dataset.say);const j=+btn.dataset.j,ok=j===x.a;btn.classList.add(ok?'good':'bad');const f=d.querySelector('.feedback');f.className='feedback show '+(ok?'ok':'no');f.textContent=(ok?'答对了！':'这个不是最合适的。')+x.why;record({type:'attempt',category:i===3?'etymology':i===4?'pronunciation':'vocabulary',skill:'tain-use',item:'quiz-'+i,prompt:x.q,answer:x.opts[j],correctAnswer:x.opts[x.a],correct:ok});if(ok){d.dataset.done=1;addStar('quiz-'+i)}});qa.appendChild(d)});

document.querySelectorAll('[data-toggle-cn]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.toggleCn).classList.toggle('show-cn'));
document.querySelectorAll('[data-read-story]').forEach(b=>b.onclick=()=>{const s=document.getElementById(b.dataset.readStory);const texts=[...s.querySelectorAll('.sentence')].map(x=>x.dataset.say);window.DuduAudio.playSequence(texts);record({type:'story_play',category:'reading',skill:'tain-context',item:b.dataset.readStory})});
document.getElementById('finishBtn').onclick=()=>{record({type:'completion',category:'module',skill:'tain',stars});document.getElementById('finishBtn').textContent='✅ 已保存本次通关';document.getElementById('finishBtn').disabled=true;addStar('finish')};
window.addEventListener('load',()=>record({type:'module_open',category:'reading',skill:'tain'}));
