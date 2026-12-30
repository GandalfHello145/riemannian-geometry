'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const ids=Object.keys(topics), hwIDs=Object.keys(tasks);
const groups={A:'Manifolds',B:'Vector fields',C:'Integrability',D:'Metrics',E:'Connections',F:'Geodesics',G:'Curvature',H:'Jacobi fields'};
const titles={A:'Differentiable manifolds',B:'Vector fields and flows',C:'Forms and integrability',D:'Riemannian metrics',E:'Connections and transport',F:'Geodesic geometry',G:'Curvature',H:'Geodesic variations'};
const reading={A:['Manifolds, pp. 1–15','Ch. 0, §§ 2–4'],B:['Vector fields, pp. 1–12','Ch. 0, § 5'],C:['Differential forms, pp. 1–5. Frobenius, pp. 1–11','Ch. 0, § 5 for brackets'],D:['Metrics, pp. 1–11','Ch. 1 and Ch. 7'],E:['Connections, pp. 1–13','Ch. 2 and Ch. 3, Ex. 5–6'],F:['Week 4, pp. 1–16','Ch. 3'],G:['Homework II.6, II.9 and III.4–5','Ch. 4, pp. 89, 94, 97–98'],H:['Week 4 and Homework III.7','Ch. 5, pp. 111 and 122']};
const categories={definition:'Definition',exercise:'Exercise',proof:'Proof'};
const allKeys=ids.flatMap(id=>Object.keys(categories).map(k=>id+'/'+k));
const storageKey='riemann-notebook-v1';
const initial={scores:{},marks:[],read:[],solved:[],recalled:{},last:'A1',session:null};
let state=structuredClone(initial),stored=true,focusGroup='',view=[],session;
try{Object.assign(state,JSON.parse(localStorage.getItem(storageKey)||'{}'))}catch{stored=false}
if(!ids.includes(state.last))state.last='A1';
session=state.session;
function save(){try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{stored=false}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function math(s,displayMode=false){
 return katex.renderToString(s,{displayMode,throwOnError:true,strict:'ignore',trust:false,macros:{
 '\\ip':'\\langle #1,#2\\rangle','\\R':'\\mathbb{R}','\\pa':'\\partial','\\Ric':'\\operatorname{Ric}','\\id':'\\operatorname{id}','\\tr':'\\operatorname{tr}','\\Tr':'\\operatorname{Tr}','\\Lie':'\\mathcal{L}','\\X':'\\mathcal{X}'
 }})
}
const tx=s=>s.split('$').map((part,i)=>i%2?math(part):esc(part)).join('');
const correct=key=>state.scores[key]===true;
const result=id=>Object.keys(categories).filter(k=>correct(id+'/'+k)).length;
const done=id=>result(id)===3;
const groupIDs=g=>ids.filter(i=>i[0]===g);
const needs=()=>allKeys.filter(k=>state.scores[k]===false);
const sumCorrect=()=>allKeys.filter(correct).length;
const glyphs={
 search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
 close:'<path d="M5 5l14 14M19 5 5 19"/>',
 next:'<path d="M3 12h17m-7-7 7 7-7 7"/>',prev:'<path d="M21 12H4m7-7-7 7 7 7"/>',
 down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 6 6 6-6 6"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 save:'<path d="M6 3.5h12v17l-6-4-6 4Z"/>',
 contents:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 print:'<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1"/>',
};
const icon=(k,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${glyphs[k]}</svg>`;
function seal(){
 let paths='';
 const pt=(u,v)=>[23+12*(u-v*.68),20+5*u+6*v-8*(u*u-v*v)].join(' ');
 for(let i=0;i<9;i++){
   let u=i/4-1;
   for(let a=0;a<2;a++)paths+='<path d="M'+Array.from({length:25},(_,j)=>a?pt(u,j/12-1):pt(j/12-1,u)).join('L')+'"/>';
 }
 return `<svg class="seal" width="47" height="44" viewBox="0 0 46 41" fill="none" stroke="currentColor" stroke-width=".92" aria-hidden="true">${paths}</svg>`;
}
function notice(msg){let n=$('#status');n.textContent=msg;n.className='shown';clearTimeout(notice.t);notice.t=setTimeout(()=>n.className='',2700)}
function changeList(list,id){
 let a=state[list],pos=a.indexOf(id);
 if(pos<0)a.push(id);else a.splice(pos,1);save();return pos<0
}
function mast(active){
 let groups=[['topic','Study'],['map','Course map'],['quiz','Practice'],['hw','Homework'],['plan','Study plan']];
 $('#mast').innerHTML=`<div class="topline"><button class="phone iconbtn" data-act="contents" aria-label="Course contents">${icon('contents',21)}</button>
 <a href="#topic/${state.last}" class="brand">${seal()}Riemannian Geometry</a>
 <nav class="tabs">${groups.map(([k,t])=>`<a href="#${k}${k==='topic'?'/'+state.last:''}" ${k===active?'aria-current="page"':''}>${t}</a>`).join('')}</nav>
 <button class="lookup" data-act="search" aria-label="Search notes and homework">${icon('search',19)} <span>Search</span><kbd>/</kbd></button></div>`;
}
function sidebar(){
 return `<div class="contents"><div class="label contents-head">Contents <button title="Open saved topics" data-act="saved" aria-label="Saved topics">${icon('save',16)}${state.marks.length||''}</button></div>
 ${Object.keys(groups).map(g=>`<details class="chapter" ${focusGroup===g?'open':''}><summary><span class="letter">${g}</span>${groups[g]}${icon('down',16)}</summary>
 <div>${groupIDs(g).map(k=>`<a href="#topic/${k}" ${k===view[1]?'aria-current="page"':''}><span class="num">${k}</span><span>${topics[k].t}</span><span class="mini ${done(k)?'ok':result(k)?'some':''}">${done(k)?icon('check',12):''}</span></a>`).join('')}</div>
 </details>`).join('')}
 <a class="progressNote" href="#plan"><span class="label">Topic progress</span><span>${ids.filter(done).length} / 33</span>
 <progress value="${sumCorrect()}" max="99"></progress>
 <small>${sumCorrect()} of 99 answers correct</small></a></div>`
}
const hwlink=k=>`<a class="xref" href="#hw/${k}">${k}</a>`;
const topiclink=k=>`<a class="xref" href="#topic/${k}">${k}  ${topics[k].t}</a>`;
function bookmark(id){
 let yes=state.marks.includes(id);
 return `<button class="iconbtn bookmark" data-act="mark" aria-label="${yes?'Remove bookmark':'Bookmark topic'}" title="${yes?'Remove bookmark':'Bookmark topic'}" aria-pressed="${yes}">${icon('save',21)}</button>`
}
function margins(id,t) {
 const g=id[0], units=[['definition','Definition'],['diagram','Diagram'],['analogy','Everyday analogy'],['example','Worked example'],['recall','At the board'],['practice','Self-test']];
 return `<aside class="margin"><div class="label">On this page</div>
 <div class="jump">${units.map(([k,name])=>`<a href="#topic/${id}/${k}" data-jump="${k}">${name}</a>`).join('')}</div>
 <div class="label">Homework</div>
 <div class="refs">${t.hw.map(hwlink).join('')}</div>
 <div class="label">Reading</div><p>${reading[g][0]}</p><p><i>do Carmo</i><br>${reading[g][1]}</p>
 <button class="quiet" data-act="print">${icon('print',16)} Print topic</button>
 </aside>`
}
function steps(lines){return `<ol class="steps">${lines.map(s=>'<li>'+tx(s)+'</li>').join('')}</ol>`}
function lesson(id){
 let t=topics[id], q=bank[id], g=id[0], n=ids.indexOf(id), isTheorem=['C5','E4','F3','F4'].includes(id);
 let before=ids[n-1],after=ids[n+1], r=reading[g];
 return `<div class="layout"><aside class="side">${sidebar()}</aside>
 <article class="paper">
 <div class="overline"><span class="label">${id} <span class="sep">/</span> ${titles[g]}</span>
 <div class="miniNav">${bookmark(id)}<span class="rule"></span>${before?`<a class="iconbtn" href="#topic/${before}" title="${topics[before].t}" aria-label="Previous topic">${icon('prev')}</a>`:''}<span>${n+1} / 33</span>${after?`<a class="iconbtn" href="#topic/${after}" title="${topics[after].t}" aria-label="Next topic">${icon('next')}</a>`:''}</div></div>
 <h1>${t.t}</h1>
 <p class="lead">${tx(questions[id])}</p>
 ${illustration(id)}
 <section id="definition" class="definition">
 <p><strong>${isTheorem?'Theorem':'Definition'} ${id}.</strong> ${tx(t.body)}</p>
 <div class="display">${math(t.f,true)}</div>
 </section>
 <section id="diagram">${routeDiagram(id)}</section>
 <section id="analogy" class="asideNote"><h2>Everyday analogy</h2><p>${tx(q.analogy)}</p></section>
 <section id="example"><h2>Worked example</h2><p class="problem">${tx(q.worked)}</p>
 <div class="stepslot"></div><div class="stepctrl"><button class="btn" data-act="step">Show first step ${icon('next')}</button><button class="quiet" data-act="allsteps">Show all ${q.steps.length} steps</button></div>
 <details class="reveal board-work"><summary>${icon('right',16)} Full written solution</summary>
 ${paragraphs(board[id])}
 <a class="quiet" href="#hw/${t.hw[0]}">Try Homework ${t.hw[0]} · ${tasks[t.hw[0]].t} →</a></details>
 </section>
 <section id="recall"><h2>At the board</h2>
 <p>${tx(t.oral)}</p>
 <details class="reveal"><summary>${icon('right',16)} Compare your answer</summary><p>${tx(t.answer)}</p></details>
 </section>
 <p class="remember"><strong>Takeaway.</strong> ${tx(q.takeaway)}</p>
 <section id="practice"><div class="line"><h2>Self-test</h2><span class="muted" id="count">${result(id)} of 3 correct</span></div>
 <div id="testArea"></div>
 </section>
 <section class="lowrefs"><h2>Related homework</h2>${t.hw.map(k=>`<a class="linkrow" href="#hw/${k}"><b>${k}</b> <span>${tasks[k].t}</span>${icon('next')}</a>`).join('')}
 <p class="refnote"><i>Reading.</i> ${r[0]}. M. P. do Carmo, <i>Riemannian Geometry</i>, ${r[1]}.</p>
 </section>
 <nav class="leafnav">${before?`<a href="#topic/${before}">${icon('prev')} ${topics[before].t}</a>`:'<a href="#map">Course map</a>'}
 ${after?`<a href="#topic/${after}">${topics[after].t} ${icon('next')}</a>`:'<a href="#quiz">Review all topics →</a>'}</nav>
 </article>${margins(id,t)}</div>`
}
const questions={
 A1:'How do two numbers locate a point on a curved surface?',
 A2:'How can many local descriptions fit together to define a single space?',
 A3:'What does it mean to have a velocity when the space has no ambient coordinates?',
 A4:'How does a differentiable map act on the velocity of a curve?',
 A5:'When does an immersed image carry the topology we started with?',
 A6:'Can we choose positive bases consistently as we move around the manifold?',
 B1:'What does it mean to choose a direction and speed at every point?',
 B2:'If the velocity at every point is prescribed, which path do we follow?',
 B3:'What if every point starts moving at once?',
 B4:'Does it matter in which order we follow two vector fields?',
 C1:'How do we measure an oriented length, area or volume on tangent vectors?',
 C2:'How does differentiation detect local circulation?',
 C3:'Can we prescribe a whole plane of allowed directions at each point?',
 C4:'Does the bracket of allowed fields still point in an allowed direction?',
 C5:'When do tangent planes actually fit together to form leaves?',
 D1:'What extra structure lets us measure lengths and angles?',
 D2:'How can two different-looking surfaces have the same intrinsic geometry?',
 D3:'How does a measurement in one tangent space become the length of a path?',
 D4:'Can a traveller leave the manifold after covering a finite distance?',
 E1:'How do we differentiate vectors that live in different tangent spaces?',
 E2:'How far does the antisymmetric part of a connection differ from the bracket?',
 E3:'Which motions preserve the metric as they flow?',
 E4:'How does the metric select a unique rule for differentiation?',
 E5:'How can a vector travel along a curve without turning intrinsically?',
 F1:'What is the curved-space analogue of travelling straight at constant speed?',
 F2:'How can a starting velocity describe a nearby point?',
 F3:'Why do radial geodesics meet small geodesic spheres at right angles?',
 F4:'How long does the straightest path remain a shortest path?',
 G1:'What remains when we exchange two covariant derivatives and account for the bracket?',
 G2:'How does a two-dimensional tangent plane record curvature?',
 G3:'Which curvatures do we average when we fix a direction or just a point?',
 H1:'How quickly do nearby geodesics separate?',
 H2:'What does the circumference of a small circle tell us about the surface?'
};
function showSteps(n){
 const data=bank[view[1]].steps;
 $('#example .stepslot').innerHTML=steps(data.slice(0,n));
 $('.stepctrl').innerHTML=(n<data.length?`<button class="btn" data-act="step">Next step · ${n+1} of ${data.length} ${icon('next')}</button><button class="quiet" data-act="allsteps">Show all steps</button>`:'<button class="quiet" data-act="hide-steps">Hide solution</button>');
}
function shuffled(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function card(key){return {key,order:shuffled([0,1,2]),choice:null}}
let localCards,localIndex;
function questionHTML(item) {
 const [id,k]=item.key.split('/'),q=bank[id][k],chosen=item.choice,answered=chosen!==null;
 const itemLabel=n=>String.fromCharCode(65+item.order.indexOf(n));
 return `<div class="quizbody" data-key="${item.key}"><p class="qtext">${tx(q.q)}</p>
 <div class="choices">${item.order.map((n,i)=>`<button data-choice="${n}" class="choice ${answered?(n===0?'yes':n===chosen?'no':''):''}" ${answered?'disabled':''}>
 <span>${itemLabel(n)}</span><div>${tx(q.options[n])}</div>${answered&&(n===0||n===chosen)?icon(n===0?'check':'close'):''}</button>`).join('')}</div>
 ${answered?`<div class="feedback" aria-live="polite"><strong class="${chosen===0?'green':'rust'}">${chosen===0?'Correct.':'The correct answer is '+itemLabel(0)+'.'}</strong>
 ${chosen>0?tx(q.reasons[chosen])+' ':''}${tx(q.reasons[0])}
 <details class="reveal"><summary>${icon('right',15)} Why the other options fail</summary>${item.order.filter(n=>n!==0).map(n=>`<p><b>${itemLabel(n)}.</b> ${tx(q.reasons[n])}</p>`).join('')}</details>${questionDetails(id,k)}</div>`:''}</div>`
}
function localTest(){
 let item=localCards[localIndex], answered=item.choice!==null;
 $('#testArea').innerHTML=`<div class="types">${Object.entries(categories).map(([k,t],i)=>`<button data-local="${i}" aria-pressed="${i===localIndex}">${t}${correct(view[1]+'/'+k)?icon('check',15):''}</button>`).join('')}</div>${questionHTML(item)}
 ${answered?`<div class="stepctrl">${localIndex<2?`<button class="btn" data-local="${localIndex+1}">Next question ${icon('next')}</button>`:`<a class="btn" href="#topic/${ids[ids.indexOf(view[1])+1]||ids[0]}">Next topic ${icon('next')}</a>`}<button class="quiet" data-act="again">Try again</button></div>`:'<div class="stepctrl"><button class="quiet" data-act="skip">Show solution</button></div>'}`;
 $('#count').textContent=result(view[1])+' of 3 correct';
}
function record(item,n){
 if(item.choice!==null)return;
 item.choice=n;state.scores[item.key]=n===0;save();
}
function head(k,title,sub){
 return `<div class="label">${k}</div><h1>${title}</h1><p class="lead">${sub}</p>`
}

function practiceHome(){
 return `<article class="subpage">
 ${head('Practice','Test yourself','Start with the definitions. Then try the exercises and decide which proofs hold up.')}
 ${session&&session.at<session.deck.length?`<p class="cont"><a href="#quiz/play">Resume ${session.title} · question ${session.at+1} of ${session.deck.length} →</a></p>`:''}
 <div class="scope"><label for="scope">Topics</label><select id="scope"><option value="">All 33 topics</option>${Object.keys(groups).map(g=>`<option value="${g}">${g}. ${titles[g]}</option>`).join('')}<option value="saved">Bookmarked topics (${state.marks.length})</option></select></div>
 <div id="quizlist">${practiceList('')}</div>
 <div class="stepctrl"><a href="#diagrams/A1" class="quiet">Practise diagrams →</a><a href="#hw" class="quiet">Rehearse exam problems →</a></div>
 <p class="fineprint">A topic is complete when your latest answer in each of the three question types is correct. Oral recall is self-assessed separately.</p>
 </article>`
}
const decknames={definition:'Definitions',exercise:'Exercises',proof:'Choose the proof',oral:'Oral recall',mix:'Mixed practice',retry:'Review mistakes'};
const decknotes={definition:'Recognize the exact hypotheses and the conclusion.',exercise:'Compute a concrete example for each topic.',proof:'Choose the sound argument and find the gaps in the others.',oral:'State each definition aloud, then reveal it and check yourself.',mix:'Ten questions drawn from all three types.',retry:'Revisit questions you last answered incorrectly.'};
function selected(scope){return scope==='saved'?state.marks:scope?groupIDs(scope):ids}
function pool(mode,scope){
 const sel=selected(scope);
 if(mode==='retry')return needs().filter(k=>sel.includes(k.split('/')[0]));
 if(mode==='mix')return allKeys.filter(k=>sel.includes(k.split('/')[0]));
 return sel.map(id=>id+'/'+mode)
}
function practiceList(scope){
 return Object.keys(decknames).map(m=>{
 const list=pool(m,scope),n=m==='mix'?Math.min(10,list.length):list.length;
 let num=list.filter(k=>m==='oral'?state.recalled[k.split('/')[0]]:correct(k)).length;
 return `<button data-deck="${m}" class="deckrow" ${n?'':'disabled'}><span><b>${decknames[m]}</b><small>${decknotes[m]}</small></span><span class="score">${m==='retry'?n+' due':m==='mix'?n+' questions':num+' / '+n}</span>${icon('next',20)}</button>`
 }).join('')
}
function startDeck(mode,scope='',from){
 let keys=from||shuffled(pool(mode,scope));
 if(!keys.length){notice('No questions in this selection.');return}
 if(mode==='mix')keys=keys.slice(0,10);
 session={title:decknames[mode],deck:keys.map(card),at:0,mode,scope};
 state.session=session;save();goto('quiz/play');
}
function playing(){
 if(!session)return practiceHome();
 const {deck,at,mode,title,scope}=session,item=deck[at],oral=mode==='oral';
 if(at===deck.length){
  const misses=deck.filter(q=>q.choice!==0),n=deck.length-misses.length;
  return `<article class="subpage"><a class="quiet" href="#quiz">← Practice</a>
  <h1>${n} of ${deck.length} ${oral?'recalled':'correct'}</h1>
  <p>${misses.length?'Review these topics before the next round.':'Try stating the main idea without looking at the page.'}</p>
  ${misses.map(q=>{let [id,k]=q.key.split('/');return `<a class="linkrow" href="#topic/${id}"><b>${id}</b> <span>${topics[id].t} · ${categories[k]||'Recall'}</span>${icon('next')}</a>`}).join('')}
  <div class="stepctrl">${misses.length?'<button class="btn" data-act="retry">Retry missed questions</button>':''}<button class="quiet" data-act="restart">Repeat round</button><a class="quiet" href="#plan">Study plan →</a></div></article>`
 }
 const [id,k]=item.key.split('/'),t=topics[id];
 return `<article class="subpage playing"><div class="line"><a href="#quiz" class="quiet">← Practice</a><span class="muted">${title} · ${at+1} of ${deck.length}</span></div>
 <progress max="${deck.length}" value="${at+(item.choice===null?0:1)}"></progress>
 <div class="label">${id} / ${oral?'Oral recall':categories[k]}</div>
 <h1>${t.t}</h1>
 ${oral?`<p class="lead">State the definition or theorem aloud. Include its hypotheses.</p>
 <button class="btn" data-act="reveal">Reveal answer</button><div id="oralAnswer" hidden><p>${tx(t.body)}</p><div class="display">${math(t.f,true)}</div><p><strong>Check.</strong> ${tx(bank[id].takeaway)}</p>
 <div class="stepctrl"><button class="btn" data-recall="0">I knew it</button><button class="quiet" data-recall="1">Review again</button></div></div>`:questionHTML(item)}
 <div class="stepctrl">${!oral&&item.choice!==null?`<button class="btn" data-act="advance">${at===deck.length-1?'See results':'Next question'} ${icon('next')}</button>`:''}
 <a class="quiet" href="#topic/${id}">Read the notes</a>
 ${!oral&&item.choice===null?'<button class="quiet" data-act="skip">Show solution</button>':''}</div>
 </article>`
}
function homework(id){
 if(!id)return `<article class="subpage">${head('Homework I–III','Homework','Three problem sets, 28 questions. Each has a hint, a short argument and a full exam solution.')}
 ${examPractice()}
 ${['I','II','III'].map((g,j)=>`<section class="hwset"><h2>${g}. ${['Manifolds and fields','Metrics and connections','Symmetry and curvature'][j]}</h2>${hwIDs.filter(k=>k.split('.')[0]===g).map(k=>`<a href="#hw/${k}" class="linkrow"><b>${k}</b><span>${tasks[k].t}</span>${state.solved.includes(k)?icon('check'):icon('next')}</a>`).join('')}</section>`).join('')}
 <p class="fineprint">Adapted for oral practice from three Riemannian Geometry problem sets by Martin Hallnäs and Genkai Zhang. Statements are condensed. Solutions are independent study notes.</p></article>`
 let h=tasks[id],n=hwIDs.indexOf(id),solved=state.solved.includes(id);
 return `<article class="subpage"><a class="quiet" href="#hw">← All problems</a><div class="label problemno">Homework ${id}</div><h1>${h.t}</h1>
 <p class="qtext">${tx(h.body)}</p>
 <details class="reveal ruled"><summary>${icon('right')} Hint</summary><p>${tx(h.solution[0])}</p></details>
 <details class="reveal ruled"><summary>${icon('right')} Short solution</summary>${steps(h.solution.slice(1))}</details>
 ${extendedHomework(id)}
 <div class="stepctrl"><button class="${solved?'quiet green':'btn'}" data-act="solved">${icon('check')} ${solved?'Practised · undo':'Mark as practised'}</button></div>
 <div class="label problemno">Related definitions</div>
 <div class="refs related">${h.topics.map(topiclink).join('')}</div>
 <nav class="leafnav">${n?`<a href="#hw/${hwIDs[n-1]}">← ${hwIDs[n-1]}</a>`:'<a href="#hw">All problems</a>'}
 ${n<hwIDs.length-1?`<a href="#hw/${hwIDs[n+1]}">${hwIDs[n+1]} →</a>`:'<a href="#quiz">Practice →</a>'}</nav></article>`
}
function plan(){
 const days=[
 ['Wednesday','Manifolds to Frobenius','ABC',[['A','2 h 45 min'],['B','1 h 45 min'],['C','2 h']], 'Use 45 minutes for I.1, I.6 and II.11. Finish by explaining why the bracket detects integrability.'],
 ['Thursday','Metrics to Jacobi fields','DEFGH',[['D','1 h 15 min'],['E','1 h 45 min'],['F','1 h 30 min'],['G','1 h 30 min'],['H','45 min']], 'Use 45 minutes for II.6, III.4 and III.7. State the curvature sign before calculating.'],
 ['Friday','Recall without notes','',[],'Start with all 33 definitions. Retry mistakes, then defend one proof from each homework sheet aloud. Allow about two hours.']
 ];
 let next=ids.find(i=>!done(i));
 return `<article class="subpage">${head('Three days','Ready for Friday','Two days for a first pass, then a shorter oral rehearsal. Take a break about once an hour.')}
 <div class="tally"><strong>${ids.filter(done).length} / 33 topics</strong><span>${sumCorrect()} / 99 questions · ${state.solved.length} / 28 problems</span></div>
 <progress value="${sumCorrect()}" max="99"></progress>
 <div class="stepctrl">${next?`<a class="btn" href="#topic/${next}">Continue with ${next} ${icon('next')}</a>`:''}${needs().length?`<button class="quiet" data-deck="retry">Review mistakes (${needs().length})</button>`:''}<button class="quiet" data-act="saved">Bookmarks (${state.marks.length})</button></div>
 ${days.map(([day,name,part,units,note],i)=>`<section class="day"><div class="label">Day ${i+1} · ${day}</div><h2>${name}</h2>
 ${units.map(([g,time])=>{let list=groupIDs(g);return `<a class="linkrow" href="#topic/${list.find(k=>!done(k))||list[0]}"><b>${g}</b><span>${titles[g]}<small>${time} · ${list.filter(done).length} of ${list.length} topics</small></span>${icon('next')}</a>`}).join('')}
 <p>${note.replace(/I{1,3}\.\d+/g,hwlink)}</p>
 ${part?`<button class="quiet" data-part="${part}">Quiz these definitions →</button>`:'<button class="btn" data-deck="oral">Start oral recall →</button>'}</section>`).join('')}
 <details class="reveal ruled"><summary>${icon('right')} Progress and storage</summary>
 <p>${stored?'Answers and bookmarks stay in this browser on this device. The offline copy and the website keep separate records.':'Storage is disabled. Your progress will last until this tab closes.'} A topic counts once all three latest answers are correct. Nothing is sent to a server.</p>
 <button class="quiet" data-act="clear">Clear local progress</button></details>
 <details class="reveal ruled"><summary>${icon('right')} Sources and conventions</summary>
 <p>These notes follow the course lectures on manifolds, vector fields, Frobenius, forms, metrics, connections and the annotated Week 4 notes. The problem numbers follow Homework I–III. Chapter references are to M. P. do Carmo, <i>Riemannian Geometry</i>.</p>
 <p>We use parametrizations into the manifold and do Carmo’s order for curvature. See ${topiclink('G3')} for the distinction between the homework trace and the normalized Ricci curvature.</p></details>
 </article>`
}
function goto(path){if(location.hash==='#'+path)render();else location.hash=path}
function search(saved=false){
 const d=$('#finder');
 d.innerHTML=`<div class="line"><h2 id="finder-title">${saved?'Bookmarks':'Search the course'}</h2><button class="iconbtn" data-act="close" aria-label="Close">${icon('close')}</button></div>
 <input id="query" type="search" autocomplete="off" placeholder="Find a topic or homework number" aria-label="Filter results"><div id="hits"></div>`;
 let aliases={A1:'charts atlas overlap transition coordinates',A2:'smooth structure topology atlas',A3:'derivation germs velocity',A4:'pushforward jacobian',A5:'immersions',B1:'tangent bundle',B3:'flow box',C1:'pullback wedge',C2:'closed exact',C4:'ideal',D4:'Hopf Rinow',E1:'Christoffel symbols',E4:'Koszul',F2:'normal coordinates',G3:'Einstein tensor constant'};
 let data=saved?state.marks:[...ids,...hwIDs];
 function filter(){
   let a=$('#query').value.toLowerCase().trim();
   const matches=data.filter(k=>[k,(topics[k]||tasks[k]).t,aliases[k]||'',topics[k]?titles[k[0]]:'Homework'].join(' ').toLowerCase().includes(a));
   $('#hits').innerHTML=matches.map(k=>`<a class="linkrow" href="#${topics[k]?'topic':'hw'}/${k}"><b>${k}</b><span>${(topics[k]||tasks[k]).t}</span>${icon('next',16)}</a>`).join('')||`<p>${saved&&!data.length?'Use the bookmark beside a topic title to save it here.':'No matches. Try a topic name or II.6.'}</p>`
 }
 $('#query').oninput=filter;$('#query').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#hits a')?.click()}};filter();
 d.showModal();$('#query').focus()
}
let observer;
function render(){
 $$('dialog[open]').forEach(d=>d.close());
 observer?.disconnect();
 let [page,id,section]=location.hash.slice(1).split('/');
 if(!['topic','map','quiz','hw','plan','diagrams'].includes(page))page='topic';
 if(page==='topic'&&!ids.includes(id))id=state.last;
 if(page==='diagrams'&&!ids.includes(id))id='A1';
 if(page==='hw'&&!hwIDs.includes(id))id=null;
 if(page==='quiz'&&id!=='play')id=null;
 view=[page,id,section];
 if(page==='topic'){
   focusGroup=id[0];state.last=id;if(!state.read.includes(id))state.read.push(id);save()
 }
 mast(page==='diagrams'?'map':page);$('#main').className=page;
 document.title=(page==='topic'?topics[id].t:page==='hw'&&id?tasks[id].t:{diagrams:'Diagram rehearsal',map:'Course map',hw:'Homework',quiz:'Practice',plan:'Study plan'}[page])+' · Riemannian Geometry';
 if(page==='topic'){
   $('#main').innerHTML=lesson(id);activateFigure(id);
   localIndex=0;localCards=Object.keys(categories).map(k=>card(id+'/'+k));localTest();
   let side=$('.side'),current=$('.side [aria-current]');
   if(current&&current.offsetTop>side.clientHeight-85)side.scrollTop=current.offsetTop-side.clientHeight*.65;
   observer=new IntersectionObserver(list=>{for(let obj of list)if(obj.isIntersecting)$$('.jump a').forEach(a=>a.classList.toggle('here',a.dataset.jump===obj.target.id))},{rootMargin:'-11% 0px -58% 0px'});
   $$('.paper section[id]').forEach(s=>observer.observe(s));
 } else if(page==='map'){
   $('#main').innerHTML=`<div class="mapwrap"><div class="maphead"><h1>Course map</h1><a href="#diagrams/A1" class="quiet">Practise diagrams →</a></div>${courseMap()}</div>`;bindMap();
 } else if(page==='hw')$('#main').innerHTML=homework(id);
 else if(page==='diagrams')$('#main').innerHTML=diagramDrill(id);
 else if(page==='quiz')$('#main').innerHTML=id?playing():practiceHome();
 else $('#main').innerHTML=plan();
 window.scrollTo(0,0);
 if(section&&page==='topic'&&['definition','diagram','example','analogy','practice','recall'].includes(section))document.getElementById(section)?.scrollIntoView();
 $('#main').focus({preventScroll:true})
}
document.addEventListener('change',e=>{if(e.target.id==='scope')$('#quizlist').innerHTML=practiceList(e.target.value)});
document.addEventListener('click',e=>{
 const a=e.target.closest('a'),b=e.target.closest('button');
 if(a){
   $$('dialog[open]').forEach(d=>d.close());
   if(a.dataset.jump){e.preventDefault();document.getElementById(a.dataset.jump).scrollIntoView();return}
   if(a.classList.contains('skip')){e.preventDefault();$('#main').focus();return}
   if(a.hash===location.hash&&a.hash&&!e.ctrlKey&&!e.metaKey){e.preventDefault();window.scrollTo(0,0)}
   return
 }
 if(!b||b.disabled)return;
 const d=b.dataset,act=d.act,id=view[1];
 if(d.deck){startDeck(d.deck,$('#scope')?.value||'');return}
 if(d.part){startDeck('definition','',shuffled(ids.filter(k=>d.part.includes(k[0])).map(k=>k+'/definition')));return}
 if('local'in d){localIndex=+d.local;localTest();$('#practice').scrollIntoView();return}
 if('choice'in d||act==='skip'){
   let n=act==='skip'?-1:+d.choice;
   if(view[0]==='topic'){
    record(localCards[localIndex],n);localTest();
    let side=$('.side'),sy=side.scrollTop;side.innerHTML=sidebar();side.scrollTop=sy;
   }else{record(session.deck[session.at],n);$('#main').innerHTML=playing()}
   if(n===-1) $('.examfeedback').open=true;
   $('.feedback')?.scrollIntoView({block:n===-1?'start':'nearest'});return
 }
 if('recall'in d){
   const item=session.deck[session.at];item.choice=+d.recall;
   state.recalled[item.key.split('/')[0]]=item.choice===0;
   session.at++;save();render();return
 }
 switch(act){
 case 'search':search();break;
 case 'saved':$('#drawer').close();search(true);break;
 case 'contents':$('#drawer').innerHTML=`<button class="iconbtn" data-act="close" aria-label="Close">${icon('close')}</button>${sidebar()}`;$('#drawer').showModal();break;
 case 'close':b.closest('dialog').close();break;
 case 'mark':{let v=changeList('marks',id);b.outerHTML=bookmark(id);$('.contents-head button').innerHTML=icon('save',16)+(state.marks.length||'');notice(v?'Topic bookmarked':'Bookmark removed');break}
 case 'step':showSteps($$('.stepslot li').length+1);break;
 case 'allsteps':showSteps(bank[id].steps.length);break;
 case 'hide-steps':showSteps(0);break;
 case 'print':window.print();break;
 case 'again':localCards[localIndex]=card(localCards[localIndex].key);localTest();$('#practice').scrollIntoView();break;
 case 'reveal':$('#oralAnswer').hidden=false;b.hidden=true;break;
 case 'advance':session.at++;save();render();break;
 case 'restart':startDeck(session.mode,session.scope,shuffled(session.deck.map(x=>x.key)));break;
 case 'retry':startDeck(session.mode,session.scope,shuffled(session.deck.filter(x=>x.choice!==0).map(x=>x.key)));break;
 case 'solved':changeList('solved',id);b.innerHTML=icon('check')+' '+(state.solved.includes(id)?'Practised · undo':'Mark as practised');b.className=state.solved.includes(id)?'quiet green':'btn';break;
 case 'clear':if(confirm('Clear your answers, bookmarks and homework progress on this device?')){state=structuredClone(initial);session=null;save();render()}break;
 }
});
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey||e.target.matches('input,textarea,select'))return;
 if(e.key==='/'){e.preventDefault();search()}
 if(view[0]==='quiz'&&view[1]==='play'&&/^[123]$/.test(e.key))$$('.choice')[Number(e.key)-1]?.click();
});
window.addEventListener('hashchange',render);
window.addEventListener('beforeprint',()=>{if(view[0]==='topic'){showSteps(bank[view[1]].steps.length);$('#recall details').open=true; $('.board-work').open=true; $('.equation-check').open=true}});
render();

