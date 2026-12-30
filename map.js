// Positions from the LaTeX figure. The branches follow the original study order.
function courseMap() {
  const rows = [
    [123, 'A1 A2 A3 A4 A5 A6', [114,308,502,696,890,1084]],
    [223, 'C1 B1 D1 E1', [114,405,794,1084]],
    [323, 'C2 C3 B2 D2 D3 E2', [114,308,502,696,890,1084]],
    [423, 'C4 B4 B3 E3 D4 E4', [114,308,502,696,890,1084]],
    [538, 'C5 G1 F1 F2 E5', [114,405,696,890,1084]],
    [650, 'G3 G2 H1 H2 F3 F4', [114,308,502,696,890,1084]]
  ];
  const formulas = {
    A1: String.raw`x_\alpha:U_\alpha\subset\mathbb R^n\longrightarrow M`,
    A2: String.raw`M^n,\quad x_\beta^{-1}\circ x_\alpha\in C^\infty`,
    A3: String.raw`v=\alpha'(0),\quad vf=(f\circ\alpha)'(0)`,
    G1: String.raw`R(X,Y)=[\nabla_Y,\nabla_X]+\nabla_{[X,Y]}`
  };
  const labels = rows.map(([y,ids,xs]) => ids.split(' ').map((id,i)=>{
    const topic = topics[id], studied = done(id);
    return `<div class="atlas-node" data-ref="${id}" style="left:${xs[i]}px;top:${y-76}px">
      <a class="atlas-main" href="#topic/${id}" aria-label="${id} ${topic.t}${studied?', all three questions correct':''}">
        <span class="atlas-title"><span><span class="atlas-ref">${studied?'<span class="atlas-mark">✓</span>':''}${id}</span> ${topic.t}</span></span>
        <span class="atlas-formula"><span>${math(formulas[id]||topic.f)}</span></span>
      </a>
      <span class="atlas-work"><span>${topic.hw.map(h=>`<a href="#hw/${h}" aria-label="Homework ${h}">${h}</a>`).join('')}</span></span>
    </div>`;
  }).join('')).join('');
  return `<figure class="atlas">
    <style>
    .atlas{margin:0;width:100%;min-width:0;color:var(--ink);font-family:var(--serif)}
    .atlas .atlas-legend{display:flex;align-items:center;justify-content:space-between;gap:6px 20px;flex-wrap:wrap;font:400 15px/1.5 var(--serif);padding:4px 0 11px;border-bottom:1px solid #aebac760;text-align:left}
    .atlas .atlas-legend em{font-style:normal;font-variant:small-caps;letter-spacing:.06em;margin-right:.45em}
    .atlas .atlas-legend .atlas-use{flex:1 1 415px}
    .atlas .atlas-tools{display:flex;align-items:center;gap:4px;font:400 13px/1.25 var(--ui)}
    .atlas .atlas-tools button{border:0;border-radius:0;background:transparent;color:var(--blue);font:inherit;min-width:34px;padding:4px 7px;height:34px;cursor:pointer;box-shadow:none}
    .atlas .atlas-tools button[data-zoom="in"],.atlas .atlas-tools button[data-zoom="out"]{font-size:20px}
    .atlas .atlas-tools button:hover:not(:disabled){background:#214f870c}
    .atlas .atlas-tools button:disabled{opacity:.38;cursor:default}
    .atlas .atlas-tools button[data-zoom="reset"]{min-width:56px;letter-spacing:0;font-variant-numeric:tabular-nums}
    .atlas .atlas-pan{overflow:auto;overscroll-behavior-x:contain;max-height:85svh;padding:0;outline-offset:3px;scrollbar-color:#97a9bb transparent;scrollbar-width:thin}
    .atlas .atlas-paper{margin:auto;position:relative;overflow:hidden}
    .atlas .atlas-surface{width:1198px;height:620px;transform-origin:top left;position:absolute;inset:0 auto auto 0}
    .atlas .atlas-edges{position:absolute;top:0;left:0;display:block;width:100%;height:100%;overflow:visible;pointer-events:none;color:#596b7c}
    .atlas .atlas-node{position:absolute;width:173px;transform:translate(-50%,-50%);white-space:nowrap;line-height:1;text-align:center;pointer-events:none}
    .atlas .atlas-node a{color:inherit;text-decoration:none;background:none;display:inline-block;padding:0;border:0;cursor:pointer;pointer-events:auto}
    .atlas .atlas-node a.atlas-main{display:block;width:var(--label-width,100%);margin:auto}
    .atlas .atlas-title,.atlas .atlas-formula,.atlas .atlas-work{display:flex;justify-content:center;align-items:center}
    .atlas .atlas-title>span,.atlas .atlas-formula>span,.atlas .atlas-work>span{display:inline-flex;flex:none;align-items:baseline;line-height:1.15;white-space:nowrap}
    .atlas .atlas-title{height:19px;font:400 16px/1.1 var(--serif);color:var(--ink)}
    .atlas .atlas-ref{color:var(--blue);font-size:12.5px;margin-right:4px}
    .atlas .atlas-mark{color:#2e6a51;font-family:var(--ui);font-size:11px;margin-right:2px}
    .atlas .atlas-formula{height:26px;font-size:13.6px}
    .atlas .atlas-formula .katex{font-size:1em}
    .atlas .atlas-work{height:18px;font:400 12.5px/1 var(--serif)}
    .atlas .atlas-work a{padding:3px 3.2px;color:var(--blue)}
    .atlas .atlas-main:is(:hover,:focus-visible) .atlas-title,.atlas .atlas-work a:is(:hover,:focus-visible){color:var(--blue);text-decoration:underline;text-underline-offset:3px}
    .atlas .atlas-node[data-near] .atlas-title{color:var(--blue)}
    .atlas .atlas-edges path[data-active]{stroke:var(--blue);stroke-width:1.65}
    .atlas .atlas-tools select{background:transparent;color:var(--blue);font:inherit;border:0;border-radius:0;max-width:145px;margin-right:auto}
    .atlas .atlas-tools select[hidden]{display:none}
    .atlas .atlas-key{display:flex;gap:8px 25px;flex-wrap:wrap;justify-content:center;border-top:1px solid #aebac760;padding:12px 0;font:400 12px/1.4 var(--ui);color:#4b6176}
    .atlas .atlas-key span{display:inline-flex;align-items:center;gap:7px}
    .atlas .atlas-key i{width:24px;border-top:1px dashed #596b7c}
    .atlas .atlas-key b{font-weight:400;color:#2e6a51}
    @media(max-width:780px){.atlas .atlas-tools{width:100%;justify-content:flex-end}.atlas .atlas-legend{font-size:14px}.atlas .atlas-key{justify-content:flex-start}}
    @media print{.atlas .atlas-tools{display:none}.atlas .atlas-pan{overflow:visible;max-height:none}.atlas .atlas-paper{width:100%!important;height:auto!important;aspect-ratio:1198/620;container-type:inline-size}.atlas .atlas-surface{transform:scale(calc(100cqw / 1198px))!important}}
    </style>
    <figcaption class="atlas-legend">
      <span class="atlas-use"><em>Fig. 1</em> Select a topic or formula for its definition. Blue numbers open the related homework.</span>
      <div class="atlas-tools" role="group" aria-label="Diagram controls">
        <select aria-label="Jump to a branch" hidden><option value="">Jump to…</option>${['Manifolds','Vector fields','Integrability','Metrics','Connections','Geodesics','Curvature','Variations'].map((name,i)=>`<option value="${'ABCDEFGH'[i]}1">${'ABCDEFGH'[i]} · ${name}</option>`).join('')}</select>
        <button type="button" data-zoom="out" aria-label="Zoom out">−</button>
        <button type="button" data-zoom="reset" title="Reset zoom" aria-label="Reset zoom">100%</button>
        <button type="button" data-zoom="in" aria-label="Zoom in">+</button>
        <button type="button" data-zoom="fit" title="Fit the diagram to the available width">Fit width</button>
      </div>
    </figcaption>
    <div tabindex="0" role="region" aria-label="Riemannian geometry diagram" class="atlas-pan">
      <div class="atlas-paper"><div class="atlas-surface">
        <svg class="atlas-edges" viewBox="0 76 1198 620" aria-hidden="true"></svg>
        ${labels}
      </div></div>
    </div>
    <div class="atlas-key"><span><i></i> Related concepts</span><span><b>✓</b> All three questions correct</span></div>
  </figure>`;
}

function bindMap() {
  const root=document.querySelector('.atlas');
  if(!root || root.dataset.mounted) return;
  root.dataset.mounted="1";
  const get=sel=>root.querySelector(sel);
  const pan=get('.atlas-pan'),paper=get('.atlas-paper'),stage=get('.atlas-surface'),svg=get('.atlas-edges');
  const nodes=Array.from(root.querySelectorAll('.atlas-node'));
  const byId=Object.fromEntries(nodes.map(el=>[el.dataset.ref,el]));
  const jump=get('select'), reset=get('[data-zoom="reset"]');
  let zoom=1, fit=false;
  function size(){
    const available=pan.clientWidth;
    if(!available)return;
    const natural=Math.max(available,available<780?1340:1150);
    const scale=fit?available/natural:zoom;
    const width=Math.round(natural*scale);
    paper.style.width=width+'px';
    paper.style.height=Math.ceil(width*620/1198)+'px';
    stage.style.transform=`scale(${width/1198})`;
    jump.hidden=width<=available+1;
    reset.textContent=Math.round(100*scale)+'%';
    get('[data-zoom="in"]').disabled=scale>=2;
    get('[data-zoom="out"]').disabled=scale<=Math.min(.75,available/natural)+.001;
  }
  root.querySelectorAll('[data-zoom]').forEach(button=>button.onclick=()=>{
    const centre=[(pan.scrollLeft+pan.clientWidth/2)/paper.offsetWidth,(pan.scrollTop+pan.clientHeight/2)/paper.offsetHeight];
    const action=button.dataset.zoom;
    const fitted=pan.clientWidth/Math.max(pan.clientWidth,pan.clientWidth<780?1340:1150);
    const low=Math.min(.75,fitted),current=fit?fitted:zoom;
    fit=action==='fit';
    zoom=action==='reset'?1:Math.max(low,Math.min(2,current*(action==='in'?1.25:0.8)));
    size();
    pan.scrollLeft=action==='reset'?0:centre[0]*paper.offsetWidth-pan.clientWidth/2;
    pan.scrollTop=action==='reset'?0:centre[1]*paper.offsetHeight-pan.clientHeight/2;
  });
  jump.onchange=()=>{
    const el=byId[jump.value];
    if(!el)return;
    jump.value='';
    el.querySelector('a').focus({preventScroll:true});
    el.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
  };
  function draw(){
    if(!root.isConnected)return;
    const widths=nodes.map(el=>Array.from(el.querySelectorAll('.atlas-title>span,.atlas-formula>span,.atlas-work>span')).map(s=>[s,s.offsetWidth]));
    const points={};
    nodes.forEach((el,i)=>{
      const x=parseFloat(el.style.left),y=parseFloat(el.style.top)+76;
      widths[i].forEach(([s,w])=>s.style.transform=`scale(${Math.min(1,173/(w||1))})`);
      const w=Math.min(173,Math.max(...widths[i].slice(0,2).map(row=>row[1])));
      el.style.setProperty('--label-width',w+'px');
      points[el.dataset.ref]={x,y,r:x+w/2+4,l:x-w/2-4,t:y-36,b:y+35};
    });
    let paths=`<defs><marker id="atlas-tip" orient="auto" markerWidth="7" markerHeight="7" refX="6.5" refY="3.5" markerUnits="userSpaceOnUse"><path d="M0 0 L6.5 3.5 0 7 1.8 3.5Z" fill="currentColor"/></marker></defs>`;
    function arrow(from,to,d,dashed=false){
      paths+=`<path data-pair="${from} ${to}" d="${d}" fill="none" stroke="currentColor" stroke-width=".92" ${dashed?'stroke-dasharray="3.2 3"':''} marker-end="url(#atlas-tip)"/>`;
    }
    function pair(list,render){
      list.split(' ').forEach(s=>{const a=s.slice(0,2),b=s.slice(2);render(points[a],points[b],(...args)=>arrow(a,b,...args),a,b)});
    }
    pair('A1A2 A2A3 A3A4 A4A5 A5A6 B3B4 B4C4 B3E3 F1F2 G2G3 H1H2 F3F4',(a,b,line,id)=>{
      line(`M${a.x<b.x?a.r:a.l} ${a.y} H${a.x<b.x?b.l:b.r}`,id==='A5');
    });
    pair('C1C2 E1E2 C2C4 B2B3 D2E3 D3D4 E2E4 C4C5 F2F3',(a,b,line,id)=>line(`M${a.x} ${a.b}V${b.t}`,id==='C2'));
    pair('B1C3 B1B2 D1D2 D1D3 G1G2 G1H1',(a,b,line)=>{
      const x=a.x+Math.sign(b.x-a.x)*14, mid=(a.b+b.t)/2;
      line(`M${x} ${a.b}C${x} ${mid+5},${b.x} ${mid-5},${b.x} ${b.t}`);
    });
    function branch(source,targets,y){
      const a=points[source];
      targets.forEach(target=>{
        const b=points[target], d=Math.sign(b.x-a.x);
        arrow(source,target,`M${a.x} ${a.b}V${y}${d?`H${b.x-5*d}Q${b.x} ${y},${b.x} ${y+5}`:''}V${b.t}`);
      });
      for(const x of new Set([a.x,...targets.slice(1,-1).map(k=>points[k].x)])){
        paths+=`<circle cx="${x}" cy="${y}" r="1.55" fill="currentColor"/>`;
      }
    }
    branch('A3',['C1','B1','D1','E1'],173);
    branch('E4',['G1','F1','E5'],480);
    arrow('C1','C3','M176 258 Q219 270 243 287',true);
    arrow('C3','C4','M247 358 Q225 377 179 387');
    arrow('D1','E4',`M${points.D1.r} 223 H982 Q987 223 987 228 V369 Q987 374 992 374 H1049 Q1054 374 1054 379 V387`);
    arrow('B4','G1','M308 458 C308 479 300 488 321 502',true);
    arrow('F1','H1','M696 573 C696 602 598 580 565 614');
    arrow('F2','H2','M827 573 C809 589 809 599 767 614');
    svg.innerHTML=paths;
  }
  function focus(id){
    const related=new Set();
    svg.querySelectorAll('[data-pair]').forEach(edge=>{
      const ids=edge.dataset.pair.split(' '),active=ids.includes(id);
      edge.toggleAttribute('data-active',active);
      if(active)ids.forEach(k=>related.add(k));
    });
    nodes.forEach(el=>el.toggleAttribute('data-near',related.has(el.dataset.ref)));
  }
  nodes.forEach(el=>{
    el.onpointerenter=()=>focus(el.dataset.ref);
    el.onpointerleave=()=>focus(null);
    el.addEventListener('focusin',el.onpointerenter);
    el.addEventListener('focusout',el.onpointerleave);
  });
  size();
  draw();
  document.fonts.ready.then(draw);
  if(window.ResizeObserver){
    const observer=new ResizeObserver(()=>root.isConnected?size():observer.disconnect());
    observer.observe(pan);
  }
}

