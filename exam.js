'use strict';
const exam = {...exam1,...exam2,...exam3};
const homeworkDiagram={
  'I.1':'A2','I.2':'A1','I.3':'A6','I.4':'A6','I.5':'B3','I.6':'B4','I.7':'C3','I.8':'C5','I.9':'D2','I.10':'A5',
  'II.1':'D4','II.2':'B4','II.3':'E3','II.4':'E4','II.5':'D1','II.6':'G1','II.7':'D3','II.8':'D4','II.9':'G2','II.10':'G2','II.11':'C4',
  'III.1':'E3','III.2':'E3','III.3':'E2','III.4':'G2','III.5':'G3','III.6':'F1','III.7':'H2'
};
function equation(f, className=''){
  return `<div class="display derivation ${className}">${math(f,true)}</div>`
}
function paragraphs(parts){
  return parts.map(s=>s.startsWith('$$')&&s.endsWith('$$')?equation(s.slice(2,-2)):`<p>${tx(s)}</p>`).join('')
}
function diagramTeX(id,cover=false) {
  const [A,f,B,l,r,C,h,D]=diagrams[id].arrows;
  const lab=f=>cover?'?':f;
  const arrow=f=>String.raw`\xrightarrow{\;\,${lab(f)}\,\;}`;
  const v=(f,right=false)=>{
    let a=String.raw`{\scriptstyle ${lab(f)}}`, b=String.raw`\phantom{${a}}`;
    return String.raw`${right?b:a}\,\Big\downarrow\,${right?a:b}`;
  };
  if(!D)return String.raw`\begin{array}{ccc}
    ${A}&${arrow(f)}&${B}\\[-1pt]
    &{\scriptstyle ${lab(l)}}\,\searrow&${v(r,true)}\\[-1pt]
    &&${C}
    \end{array}`;
  return String.raw`\begin{array}{ccc}
    ${A}&${arrow(f)}&${B}\\[1pt]
    ${v(l)}&&${v(r,true)}\\[1pt]
    ${C}&${arrow(h)}&${D}
    \end{array}`;
}
function routeDiagram(id,cover=false){
  const d=diagrams[id];
  return `<div class="routes" data-routes="${id}">
    <div class="line"><span class="label">${id} · Diagram</span>
      <button class="quiet" data-lab aria-pressed="${cover}">${cover?'Reveal labels':'Cover labels'}</button></div>
    <h3>${d.name}</h3>
    <div class="route-picture" aria-live="polite">${equation(diagramTeX(id,cover))}</div>
    <p>${tx(d.prompt)}</p>
    <details class="reveal equation-check"><summary>${icon('right',16)} Compare the two paths</summary>
      ${equation(d.eq)}<p>${tx(d.answer)}</p>
    </details>
  </div>`;
}
function diagramDrill(id){
 const i=ids.indexOf(id);
 return `<article class="subpage drill"><a class="quiet" href="#map">← Course map</a>
 <div class="label problemno">Oral practice · ${i+1} of ${ids.length}</div><h1>Read the diagram</h1>
 <p>Name each arrow aloud. Start at the upper left and explain where the two paths end.</p>
 <div class="scope"><label for="diagram-select">Topic</label><select id="diagram-select">${ids.map(k=>`<option value="${k}" ${k===id?'selected':''}>${k} · ${topics[k].t}</option>`).join('')}</select></div>
 ${routeDiagram(id,true)}
 <div class="stepctrl"><a href="#diagrams/${ids[(i+1)%ids.length]}" class="btn">Next diagram ${icon('next')}</a>
 <button class="quiet" data-random-diagram>Random diagram</button><a class="quiet" href="#topic/${id}/diagram">Read the lesson</a></div>
 <div class="label problemno">Related homework</div><div class="refs related">${topics[id].hw.map(hwlink).join('')}</div></article>`
}
function problemFigure(id){
 return `${routeDiagram(id)}<a class="quiet" href="#topic/${id}/diagram">Read ${topics[id].t} →</a>`
}
function extendedHomework(id){
  const d=exam[id], j=homeworkDiagram[id], expanded=view[2]==='exam';
  return `<details class="reveal ruled diagram-note"><summary>${icon('right')} Related diagrams</summary>
  <div class="scope"><label for="hw-figure">Topic</label><select id="hw-figure">
    ${[...new Set([j,...tasks[id].topics])].map(k=>`<option value="${k}">${k} · ${topics[k].t}</option>`).join('')}
  </select></div>
  <div id="hw-routes">${problemFigure(j)}</div></details>
  <details class="fullproof" ${expanded?'open':''}><summary>${icon('right')} Full exam solution <small>${d.steps.length} steps</small></summary>
  <div class="proofTools"><button class="quiet" data-all-lines>Expand all</button><button class="quiet" data-fold-lines>Collapse all</button><button class="quiet" data-print-answer>${icon('print',15)} Print solution</button></div>
  <div class="reasoning">${d.steps.map(([title,...parts],i)=>`<details class="proofLine" ${i===0||expanded?'open':''}>
    <summary><span class="counter">${i+1}.</span><span>${esc(title)}</span>${icon('down',17)}</summary>
    <div class="work">${paragraphs(parts)}
    ${i+1<d.steps.length?`<button class="quiet nextLine" data-next-line>Next step ${icon('down',15)}</button>`:''}</div>
    </details>`).join('')}</div>
  <p class="examcheck"><strong>At the board.</strong> ${tx(d.check)}</p>
  </details>`;
}
function questionDetails(id,category){
 const title=category==='exercise'?'Show every calculation':category==='proof'?'Read the full proof':'Review the definition and notation';
 let content;
 if(category==='definition')content=`<p>${tx(topics[id].body)}</p>${equation(topics[id].f)}<p><strong>Remember.</strong> ${tx(bank[id].takeaway)}</p>`;
 else content=paragraphs((category==='exercise'?calculations:proofs)[id]);
 return `<details class="reveal examfeedback"><summary>${icon('right',15)} ${title}</summary>${content}</details>`
}
function examPractice(){
 return `<div class="examPractice"><div class="label">Exam rehearsal</div>
 <p>Pick a problem, write your solution and defend each step aloud. Then open the full calculation and check which hypotheses you used.</p>
 <div class="stepctrl"><button class="btn" data-draw>Draw a problem ${icon('next')}</button><a class="quiet" href="#diagrams/A1">Practise diagrams →</a></div></div>`
}
document.addEventListener('change',e=>{
  if(e.target.id==='hw-figure'&&ids.includes(e.target.value))$('#hw-routes').innerHTML=problemFigure(e.target.value);
  if(e.target.id==='diagram-select'&&ids.includes(e.target.value))goto('diagrams/'+e.target.value)
});
document.addEventListener('click',e=>{
 let button=e.target.closest('button');
 if(!button)return;
 const d=button.dataset;
 if('lab' in d){
   const el=button.closest('.routes'),cover=button.getAttribute('aria-pressed')!=='true';
   el.querySelector('.route-picture').innerHTML=equation(diagramTeX(el.dataset.routes,cover));
   button.textContent=cover?'Reveal labels':'Cover labels';
   button.setAttribute('aria-pressed',String(cover));
   if(cover)el.querySelector('.equation-check').open=false;
 }
 if('draw'in d)goto('hw/'+shuffled(hwIDs.filter(k=>k!==view[1]))[0]);
 if('randomDiagram'in d)goto('diagrams/'+shuffled(ids.filter(k=>k!==view[1]))[0]);
 if('nextLine'in d){
   const next=button.closest('.proofLine').nextElementSibling;
   if(next){next.open=true;next.querySelector('summary').focus({preventScroll:true});next.scrollIntoView({block:'start'})}
 }
 if('allLines'in d||'foldLines'in d||'printAnswer'in d){
   const lines=[...button.closest('.fullproof').querySelectorAll('.proofLine')];
   const orig=lines.map(el=>el.open);
   lines.forEach(el=>el.open=!('foldLines'in d));
   if('printAnswer'in d){
     document.body.classList.add('exam-print');
     window.addEventListener('afterprint',()=>{document.body.classList.remove('exam-print');lines.forEach((el,i)=>el.open=orig[i])},{once:true});
     window.print();
   }
 }
});

// Re-measure visible display formulas after navigation, disclosure and font loading.
// Keep small type legible. Exceptionally long expressions can still be scrolled.
function fitDisplays(){
 const visible=[...document.querySelectorAll('main .display>.katex-display')].filter(k=>k.clientWidth);
 for(const k of visible)k.style.removeProperty('font-size');
 const sizes=visible.map(k=>[k,(k.parentElement.clientWidth-3)/k.scrollWidth]);
 for(const [k,ratio] of sizes)if(ratio<.99)k.style.fontSize=Math.max(.755,ratio-.009)+'em';
}
let fitFrame;
function requestFit(){
 cancelAnimationFrame(fitFrame);
 fitFrame=requestAnimationFrame(fitDisplays);
}
new MutationObserver(requestFit).observe(document.getElementById('main'),{subtree:true,childList:true});
document.addEventListener('toggle',requestFit,true);
window.addEventListener('resize',requestFit);
document.fonts.ready.then(requestFit);
document.fonts.addEventListener('loadingdone',requestFit);
