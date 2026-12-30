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
function routeDiagram(id,cover=false){
  const d=diagrams[id];
  return `<div class="routes" data-routes="${id}">
    <div class="line"><span class="label">${id} · Diagram</span>
      <span class="cd-actions"><button class="quiet" data-tex-map aria-label="Download diagram as LaTeX">LaTeX</button><button class="quiet" data-lab aria-pressed="${cover}">${cover?'Reveal labels':'Cover labels'}</button></span></div>
    <h3>${d.name}</h3>
    <div class="route-picture" aria-live="polite">${commutativeDiagram(d.arrows,cover)}</div>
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
function relatedFigures(id){
  const j=homeworkDiagram[id];
  return `<details class="reveal ruled diagram-note"><summary>${icon('right')} Related diagrams</summary>
  <div class="scope"><label for="hw-figure">Topic</label><select id="hw-figure">
    ${[...new Set([j,...tasks[id].topics])].map(k=>`<option value="${k}">${k} · ${topics[k].t}</option>`).join('')}
  </select></div>
  <div id="hw-routes">${problemFigure(j)}</div></details>`;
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
 <p>Solve the original first. Then try the same argument with new data in the variant. Each has its own proof, diagram and LaTeX file.</p>
 <div class="stepctrl"><button class="btn" data-draw>Draw a problem ${icon('next')}</button><button class="quiet" data-draw-variant>Draw a variant</button><a class="quiet" href="#diagrams/A1">Practise diagrams →</a></div></div>`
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
   el.querySelector('.cd-figure').dataset.covered=String(cover);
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
 if('allLines'in d||'foldLines'in d){
   const lines=[...button.closest('.fullproof').querySelectorAll('.proofLine')];
   lines.forEach(el=>el.open=!('foldLines'in d));
 }
});

// Re-measure visible display formulas after navigation, disclosure and font loading.
// Keep small type legible. Exceptionally long expressions can still be scrolled.
function fitDisplays(){
 alignDiagrams();
 const visible=[...document.querySelectorAll('main .display>.katex-display')].filter(k=>k.clientWidth);
 for(const k of visible)k.style.removeProperty('font-size');
 const sizes=visible.map(k=>[k,(k.parentElement.clientWidth-3)/k.scrollWidth]);
 for(const [k,ratio] of sizes)if(ratio<.99)k.style.fontSize=Math.max(.755,ratio-.022)+'em';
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
