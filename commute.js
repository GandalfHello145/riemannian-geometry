'use strict';
// A square is given by A → B, A → C, B → D, C → D.
// For a triangle the last two entries are omitted and C is the lower right object.
function commutativeDiagram(arrows,covered=false){
 const triangle=arrows.length===6;
 const parts=arrows.map((entry,i)=>{
   const object=[0,2,5,7].includes(i);
   return `<span class="${object?'cd-object':'cd-label'}" data-pos="${i}">${math(entry)}</span>`
 }).join('');
 const rays=['top','left','right',...(triangle?[]:['bottom'])].map(k=>`<span class="cd-ray cd-${k}" aria-hidden="true"></span>`).join('');
 return `<div class="cd-measure"><div class="cd-frame"><div class="cd-figure ${triangle?'cd-triangle':'cd-square'}" data-covered="${covered}">${parts}${rays}</div></div></div>`
}
// Work in em so that the diagram scales with text when printed. Use measured
// TeX boxes for arrow endpoints and for the clearance on each side of a label.
function alignDiagrams(){
 const items=[...document.querySelectorAll('main .cd-figure')].filter(el=>el.offsetWidth||el.parentNode.offsetWidth);
 if(!items.length)return;
 const measurements=items.map(el=>{
  const shell=el.parentNode, outer=shell.parentNode;
  const em=parseFloat(getComputedStyle(el).fontSize);
  const boxes=[...el.querySelectorAll('[data-pos]')].map(e=>({e,w:e.offsetWidth/em,h:e.offsetHeight/em}));
  return {el,shell,available:outer.clientWidth/em,boxes};
 });
 for(const {el,shell,available,boxes} of measurements){
  if(!available)continue;
  const [A,f,B,l,r,C,h,D]=boxes;
  const tri=!D, U=tri?C:D;
  const dx=Math.max(5.5,(A.w+B.w)/2+Math.max(3.15,f.w+1.05)+.86,
           tri?0:(C.w+D.w)/2+Math.max(3.15,h.w+1.05)+.86);
  const dy=Math.max(4.35,(B.h+U.h)/2+3.06,tri?Math.min(dx*.72,5.75):(A.h+C.h)/2+3.06);
  const centres=[[A,0,0],[B,dx,0],[U,dx,dy],[f,(A.w-B.w)/4+dx/2,-f.h/2-.22],[r,dx+r.w/2+.33,dy/2]];
  if(tri)centres.push([l,dx*.50-l.w/2-.17,dy*.50+l.h/2+.17]);
  else centres.push([C,0,dy],[h,(C.w-D.w)/4+dx/2,dy+h.h/2+.22],[l,-l.w/2-.33,dy/2]);
  const xmin=Math.min(...centres.map(([p,x])=>x-p.w/2))-.2;
  const ymin=Math.min(...centres.map(([p,x,y])=>y-p.h/2))-.19;
  const width=Math.max(...centres.map(([p,x])=>x+p.w/2))-xmin+.2;
  const height=Math.max(...centres.map(([p,x,y])=>y+p.h/2))-ymin+.19;
  const scale=Math.min(1,(available-.1)/width);
  const place=(node,x,y)=>{node.style.left=((x-xmin)/width*100)+'%';node.style.top=((y-ymin)/height*100)+'%'};
  for(const [box,x,y] of centres)place(box.e,x,y);
  function ray(key,x,y,s,t){
    const node=el.querySelector('.cd-'+key);
    place(node,x,y);
    node.style.width=Math.hypot(s-x,t-y)+'em';
    node.style.transform=`rotate(${Math.atan2(t-y,s-x)}rad)`;
  }
  ray('top',A.w/2+.4,0,dx-B.w/2-.4,0);
  ray('right',dx,B.h/2+.18,dx,dy-U.h/2-.18);
  if(tri){
    const gap=box=>Math.min((box.w/2+.37)/dx,(box.h/2+.18)/dy);
    const start=gap(A),end=1-gap(C);
    ray('left',start*dx,start*dy,end*dx,end*dy);
  }else{
    ray('left',0,A.h/2+.18,0,dy-C.h/2-.18);
    ray('bottom',C.w/2+.4,dy,dx-D.w/2-.4,dy);
  }
  el.style.width=width+'em';el.style.height=height+'em';el.style.transform='scale('+scale+')';
  shell.style.width=width*scale+'em';shell.style.height=height*scale+'em';
  el.classList.add('arranged');
 }
}
// The article download uses the same objects and morphisms as the screen.
function latexDiagram(arrows){
 const [A,f,B,l,r,C,h,D]=arrows, raw=String.raw;
 const arrow=(direction,label,swap='')=>raw`\arrow[${direction},"{${label}}"${swap}]`;
 const a=arrow('r',f)+' '+arrow(D?'d':'dr',l,"'"),b=arrow('d',r);
 return raw`\begin{tikzcd}[row sep=large,column sep=large]
 {${A}} ${a} & {${B}} ${b} \\
 ${D?'{'+C+'} '+arrow('r',h,"'"):''} & {${D||C}}
\end{tikzcd}`
}
