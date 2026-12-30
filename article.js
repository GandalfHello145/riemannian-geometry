'use strict';
// A single data model feeds the web page, the print view and LaTeX export.
const parallel = {...parallel1,...parallel2,...parallel3};
function solutionDocument(id,variant=false){
 const d=variant?parallel[id]:exam[id];
 const f=(variant?parallelFigures:originalFigures)[id];
 const at=f?d.steps.findIndex(step=>f.at.test(step[0])):-1;
 return {
  id,variant,number:id+(variant?'′':''),title:variant?d.title:tasks[id].t,body:variant?d.body:tasks[id].body,
  steps:d.steps,check:d.check,figure:f,at:at<0?0:at,hint:variant?d.hint:tasks[id].solution[0]
 }
}
function problemText(body,typeset=tx,display=equation){
 let s='',start=0;
 for(const match of body.matchAll(/\$([^$]+)\$([.,]?)/g)){
   const f=match[1];
   if(!f.includes('=')||f.length<48)continue;
   s+=typeset(body.slice(start,match.index))+display(f+match[2]);
   start=match.index+match[0].length;
 }
 return s+typeset(body.slice(start))
}
function inlineFigure(doc){
 const fig=doc.figure;
 return `<figure class="inproof">${commutativeDiagram(fig.arrows)}
 <figcaption><b>Diagram ${doc.number}.</b> ${tx(fig.caption)}</figcaption></figure>`
}
function fullSolution(doc,expanded=false){
 const {id,variant,steps,at,check}=doc;
 let number=0;
 const parts=(block)=>block.map(s=>s.startsWith('$$')&&s.endsWith('$$')
  ?`<div class="numbered">${equation(s.slice(2,-2))}<span class="eq-no" aria-hidden="true">(${++number})</span></div>`
  :`<p>${tx(s)}</p>`).join('');
 return `<details class="fullproof" ${expanded?'open':''}>
 <summary>${icon('right')} ${variant?'Full variant solution':'Full exam solution'} <small>${steps.length} steps</small></summary>
 <div class="proofTools"><button class="quiet" data-all-lines>Expand all</button><button class="quiet" data-fold-lines>Collapse all</button><span class="proof-spacer"></span><button class="quiet" data-tex>LaTeX <span class="tex-ext">.tex</span></button><button class="quiet" data-print-answer>${icon('print',15)} Print solution</button></div>
 <div class="reasoning">${steps.map(([title,...lines],i)=>`<details class="proofLine" ${i===0||expanded?'open':''}>
    <summary><span class="counter">${i+1}.</span><span>${esc(title)}</span>${icon('down',17)}</summary>
    <div class="work">${parts(lines)}
    ${doc.figure&&i===at?inlineFigure(doc):''}
    ${i+1<steps.length?`<button class="quiet nextLine" data-next-line>Next step ${icon('down',15)}</button>`:'<div class="qed" aria-label="End of solution">∎</div>'}</div>
    </details>`).join('')}</div>
  <p class="examcheck"><strong>At the board.</strong> ${tx(check)}</p>
 </details>`
}
function homeworkArticle(id){
 const h=tasks[id],n=hwIDs.indexOf(id),solved=state.solved.includes(id),practised=state.variants.includes(id);
 const main=solutionDocument(id),second=solutionDocument(id,true);
 return `<article class="subpage homework-paper">
 <div class="pair-nav"><a class="quiet" href="#hw">← All problems</a><a href="#hw/${id}/variant" class="quiet" data-to-variant>Variant ${second.number} ↓</a><button class="quiet" data-print-pair>${icon('print',15)} Print both</button></div>
 <div class="exercise original" id="original">
 <div class="label problemno">Homework ${id}</div><h1>${esc(h.t)}</h1>
 <div class="qtext">${problemText(h.body)}</div>
 <details class="reveal ruled"><summary>${icon('right')} Hint</summary><p>${tx(main.hint)}</p></details>
 <details class="reveal ruled"><summary>${icon('right')} Short solution</summary>${steps(h.solution.slice(1))}</details>
 ${relatedFigures(id)}
 ${fullSolution(main,view[2]==='exam')}
 <div class="stepctrl"><button class="${solved?'quiet green':'btn'}" data-act="solved">${icon('check')} ${solved?'Practised · undo':'Mark as practised'}</button><a class="quiet" href="#hw/${id}/variant" data-to-variant>Try the variant ↓</a></div>
 </div>
 <div class="exercise variant" id="variant" tabindex="-1">
 <div class="label problemno">Variant ${second.number} · Independent practice</div>
 <h2>${esc(second.title)}</h2>
 <div class="qtext">${problemText(second.body)}</div>
 <details class="reveal ruled"><summary>${icon('right')} Hint</summary><p>${tx(second.hint)}</p></details>
 ${fullSolution(second,view[2]==='variant-solution')}
 <div class="stepctrl"><button class="${practised?'quiet green':'btn'}" data-variant-done>${icon('check')} ${practised?'Variant practised · undo':'Mark variant as practised'}</button>
 <a class="quiet" href="#hw/${id}" data-to-origin>Return to ${id} ↑</a></div>
 </div>
 <div class="linked-lessons"><div class="label problemno">Related definitions</div>
 <div class="refs related">${h.topics.map(topiclink).join('')}</div></div>
 <nav class="leafnav">${n?`<a href="#hw/${hwIDs[n-1]}">← ${hwIDs[n-1]}</a>`:'<a href="#hw">All problems</a>'}
 ${n<hwIDs.length-1?`<a href="#hw/${hwIDs[n+1]}">${hwIDs[n+1]} →</a>`:'<a href="#quiz">Practice →</a>'}</nav></article>`
}
function printExercises(only){
 const targets=only?[only]:$$('.exercise');
 const saved=targets.flatMap(t=>[...t.querySelectorAll('.fullproof,.proofLine')].map(e=>[e,e.open]));
 targets.forEach(t=>t.classList.add('onpaper'));
 document.body.classList.add('exam-print');
 saved.forEach(([e])=>e.open=true);
 fitDisplays();
 window.addEventListener('afterprint',()=>{
   document.body.classList.remove('exam-print');
   targets.forEach(t=>t.classList.remove('onpaper'));
   saved.forEach(([e,opened])=>e.open=opened);
   requestFit();
 },{once:true});
 window.print();
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-to-variant],a[data-to-origin]');
 if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault();e.stopImmediatePropagation();
   const target=$('toVariant'in a.dataset?'#variant':'#original');
   history.replaceState(null,'',a.hash);
   target.scrollIntoView({block:'start'});target.focus({preventScroll:true});return
 }
 const button=e.target.closest('button');
 if(!button)return;
 const d=button.dataset;
 if('variantDone'in d){
   const marked=changeList('variants',view[1]);
   button.className=marked?'quiet green':'btn';
   button.innerHTML=icon('check')+' '+(marked?'Variant practised · undo':'Mark variant as practised')
 }
 if('printPair'in d||'printAnswer'in d)printExercises(button.closest('.exercise'));
 if('tex'in d)saveArticle(solutionDocument(view[1],!!button.closest('.variant')));
 if('drawVariant'in d)goto('hw/'+shuffled(hwIDs)[0]+'/variant');
 if('texMap'in d)saveDiagram(button.closest('.routes').dataset.routes);
});
window.addEventListener('beforeprint',()=>{if(view[0]==='hw')alignDiagrams()});
