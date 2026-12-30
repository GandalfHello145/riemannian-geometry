// Orthographic projection of the two parameter domains and the upper hemisphere.
function hemisphere(id) {
 const tangent = id==='A3'||id==='A4';
 return `<figure id="globe">
 <svg viewBox="0 0 720 266" role="group" aria-label="Move the point in the parameter disk and its image on the upper hemisphere" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <linearGradient id="wash" x1="0" x2="0.7" y1="0" y2="1"><stop stop-color="#f6fbff"/><stop offset="1" stop-color="#c5daef"/></linearGradient>
   <radialGradient id="shell" cx=".28" cy=".14" r=".92"><stop stop-color="#f9fcff"/><stop offset=".62" stop-color="#e6f0fa"/><stop offset=".9" stop-color="#c7dced"/><stop offset="1" stop-color="#a8c6df"/></radialGradient>
   <marker id="head" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L6 3L0 6L1.7 3Z" fill="#243f62"/></marker>
   <clipPath id="disk"><ellipse cx="145" cy="133" rx="112" ry="70"/></clipPath>
  </defs>
  <g stroke="#284f78" fill="none" stroke-width="1.25">
   <ellipse cx="145" cy="133" rx="112" ry="70" fill="url(#wash)"/>
   <g id="plane-net" stroke="#688eb6" stroke-width=".79" clip-path="url(#disk)"></g>
   <path marker-end="url(#head)" d="M14 133H276"/><path marker-end="url(#head)" d="M145 220V38"/>
   <path d="M291 113 Q351 69 415 113" marker-end="url(#head)"/>
   <path d="M415 148 Q351 192 291 148" marker-end="url(#head)"/>
   <path d="M444 152A124 124 0 0 1 692 152A124 52 0 0 1 444 152Z" fill="url(#shell)"/>
   <g id="sphere-net" stroke="#517fa9" stroke-width=".83"></g>
   <path d="M444 152A124 52 0 0 1 692 152" stroke-dasharray="4 4" opacity=".6" stroke-width="1"/>
   <path d="M444 152A124 124 0 0 1 692 152A124 52 0 0 1 444 152Z"/>
  </g>
  <g class="plotlabel">
    <text x="281" y="139">u</text><text x="138" y="30">v</text>
    <text x="338" y="80">x<tspan font-size="15" dy="4">α</tspan></text>
    <text x="334" y="191">x<tspan font-size="15" dy="5">α</tspan><tspan font-size="14" dx="-11" dy="-15">−1</tspan></text>
    <text x="145" y="248" text-anchor="middle">U<tspan font-size="15" dy="4">α</tspan><tspan dy="-4"> ⊂ ℝ²</tspan></text>
    <text x="568" y="248" text-anchor="middle">x<tspan font-size="15" dy="4">α</tspan><tspan dy="-4">(U</tspan><tspan font-size="15" dy="4">α</tspan><tspan dy="-4">) ⊂ S²</tspan></text>
  </g>
  <g id="points"></g>
  <ellipse id="drag" role="application" aria-label="Parameter point q. Move with arrow keys or drag." tabindex="0" cx="145" cy="133" rx="116" ry="74" fill="transparent"/>
 </svg>
 <figcaption><span><b>Fig. ${id.substring(1)}.</b> ${tangent?'Drag the point. The arrow at p is the image of the arrow at q under the differential.':'Drag the point '+math('q')+' in the disk to move '+math('p=x_\\alpha(q)')+' on the sphere.'}</span><button class="reset" data-reset-fig>↺ Reset</button></figcaption>
 <div class="coords" id="coords" aria-live="polite"></div></figure>`;

}
function mountGlobe(id) {
 const sel=s=>document.querySelector('#globe '+s), svg=sel('svg'), target=sel('#drag');
 const tan=id==='A3'||id==='A4',c=Math.sqrt(1-(52/124)**2),s=52/124;
 const proj=(x,y,z)=>[568+124*x,152-52*y-124*c*z];
 const p2=(x,y)=>[145+112*x,133-70*y];
 let plane='',net='';
 for (let i=-6;i<=6;i++){
   let f=i/7, x=p2(f,0)[0],y=p2(0,f)[1];
   plane+=`<path d="M${x} 60V210M30 ${y}H260"/>`;
 }
 // Draw both families of parameter curves. Z-buffer test via the outward normal.
 for(let i=-9;i<=9;i++)for(let axis=0;axis<2;axis++){
    const t=i/10,r=Math.sqrt(1-t*t);let d='',vis=false;
    for(let j=0;j<=140;j++){
      const a=j*Math.PI/140,b=r*Math.cos(a),x=axis?b:t,y=axis?t:b,z=r*Math.sin(a);
      let [u,v]=proj(x,y,z),seen=s*z-c*y>=0;
      if(seen)d+=(vis?'L':'M')+u.toFixed(2)+' '+v.toFixed(2);
      vis=seen;
    }
    if(d)net+=`<path d="${d}"${i===0?' stroke-width="1.4" stroke="#345f8b"':''}/>`
 }
 sel('#sphere-net').innerHTML=net;sel('#plane-net').innerHTML=plane;
 let x=.43,y=-.49;
 const fmt=v=>Math.abs(v)<.005?'0.00':v.toFixed(2).replace('-','−');
 function draw(){
   const norm=Math.hypot(x,y); if(norm>.975){x*=.975/norm;y*=.975/norm}
   const z=Math.sqrt(1-x*x-y*y),hidden=s*z-c*y<0;
   let [u,v]=p2(x,y),[a,b]=proj(x,y,z);
   function dot(px,py,t,back){
     return `<circle cx="${px}" cy="${py}" r="6.3" fill="${back?'#fff':'#b24123'}" stroke="${back?'#b24123':'#fff'}" stroke-width="1.8"/>
     <text class="plotlabel hot" x="${px+(px>667||px>234&&px<300?-23:10)}" y="${py-10}">${t}</text>`
   }
   let tangent='';
   if (tan) {
     let dx=.23/Math.hypot(1,x/z);
     tangent=`<path stroke="#203452" stroke-width="2.8" marker-end="url(#head)" d="M${u} ${v}h${112*dx} M${a} ${b}l${124*dx} ${124*c*dx*x/z}"/>`;
   }
   sel('#points').innerHTML=`<path d="M145 ${v}H${u}V133" fill="none" stroke="#9e4127" stroke-width="1.1" stroke-dasharray="4 3"/>`+tangent+dot(u,v,'q',false)+dot(a,b,'p',hidden);
   sel('#coords').innerHTML=`<span><i>q</i> = (${fmt(x)}, ${fmt(y)})</span><span class="arr">⟼</span><span><i>p</i> = (${fmt(x)}, ${fmt(y)}, ${fmt(z)})${hidden?' · far side':''}</span>`;
 }
 const at=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());x=(p.x-145)/112;y=(133-p.y)/70;draw()};
 target.onpointerdown=e=>{target.setPointerCapture(e.pointerId);at(e)};
 target.onpointermove=e=>{if(target.hasPointerCapture(e.pointerId))at(e)};
 target.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.key))return;
  e.preventDefault();x+=e.key==='ArrowRight'?.04:e.key==='ArrowLeft'?-.04:0;y+=e.key==='ArrowUp'?.04:e.key==='ArrowDown'?-.04:0;draw();
 };
 sel('[data-reset-fig]').onclick=()=>{x=.43;y=-.49;draw()};draw();
}
function illustration(id){
 if(['A1','A2','A3','A4','A5','A6'].includes(id))return hemisphere(id);
 if(id[0]==='B'||id==='E5')return saddleFigure(id);
 if(id[0]==='C'||id==='E1'||id==='E2')return bracketFigure(id);
 if(id[0]==='D'||id==='E3'||id==='E4')return lengthFigure(id);
 if(id[0]==='F')return greatFigure(id);
 if(['G1','G2','G3','H1','H2'].includes(id))return circleFigure(id);
 return '';
}
function activateFigure(id){
 if(document.getElementById('lifts'))mountBracket();
 if(document.getElementById('lengths'))mountLength();
 if(document.getElementById('great'))mountGreat();
 if(document.getElementById('globe'))mountGlobe(id);
 if(document.getElementById('saddle'))mountSaddle();
 if(document.getElementById('curves'))mountCircle();
}

// The two lifts of a unit square for the Heisenberg distribution.
function bracketFigure(id){
 const cap={
 C1:'The one-form $\\omega=dt+\\lambda(y\\,dx-x\\,dy)$ kills both fields. Each path is tangent to its kernel along both edges.',
 C2:'Here $d\\omega=-2\\lambda\\,dx\\wedge dy$. The height difference is the negative of its integral over the unit square.',
 C3:'At every point the two fields span a plane. Both routes follow allowed directions, yet their end heights can differ.',
 C4:'The bracket $[X,Y]=2\\lambda\\,\\partial_t$ points outside the distribution when $\\lambda\\ne0$.',
 C5:'At $\\lambda=0$ the integral surfaces are horizontal planes. Otherwise $\\omega\\wedge d\\omega\\ne0$, so no integral surface exists.',
 E1:'For the standard flat connection $\\nabla_X Y=\\lambda\\partial_t$ while $\\nabla_Y X=-\\lambda\\partial_t$.',
 E2:'For the standard connection $\\nabla_XY-\\nabla_YX=2\\lambda\\partial_t=[X,Y]$. The flows can fail to commute even with zero torsion.'
 };
 return `<figure id="lifts"><p>Follow each field for one time unit, starting at the origin.</p>
 <div class="display">${math('X=\\partial_x-\\lambda y\\,\\partial_t,\\quad Y=\\partial_y+\\lambda x\\,\\partial_t',true)}</div>
 <svg viewBox="0 0 690 212" role="img" aria-label="Two paths project to the same corner of a square but arrive at different heights">
 <path d="M37 122 L218 155 358 98 177 65 Z" fill="#eaf1f7" stroke="#68839c" stroke-dasharray="4 4"/>
 <path d="M37 122L260 163 M37 122L211 51 M37 193V20 M358 13V187" fill="none" stroke="#7b8693"/>
 <g font-size="17" font-style="italic" fill="#364b60"><text x="12" y="130">O</text><text x="269" y="169">x</text><text x="216" y="50">y</text><text x="19" y="26">t</text></g>
 <g id="liftPaths"></g>
 <g font-size="19"><text x="405" y="49" fill="#214f87">First X, then Y</text><text x="405" y="76" id="xy" fill="#214f87"></text>
 <text x="405" y="127" fill="#a23f20">First Y, then X</text><text x="405" y="154" id="yx" fill="#a23f20"></text></g>
 </svg>
 <div class="controlrow"><label for="twist">λ = <output id="lambda"></output></label><input id="twist" type="range" min="0" max="1" value=".75" step=".05"><span>Height gap <output id="gap"></output></span></div>
 <figcaption>${tx(cap[id])} <a href="#hw/II.11">II.11</a></figcaption></figure>`
}
function mountBracket(){
 let slider=$('#twist');
 const update=()=>{
   let t=Number(slider.value),u=98-80*t,v=98+80*t;
   $('#liftPaths').innerHTML=`<path d="M37 122L218 155 358 ${u}" fill="none" stroke="#214f87" stroke-width="2.6"/>
   <path d="M37 122L177 65 358 ${v}" fill="none" stroke="#a23f20" stroke-width="2.6"/>
   <circle cx="358" cy="${u}" r="5" fill="#214f87"/><circle cx="358" cy="${v}" r="5" fill="#a23f20"/><circle cx="37" cy="122" r="4" fill="#16293f"/>`;
   $('#lambda').textContent=t.toFixed(2);$('#gap').textContent=(2*t).toFixed(2);
   $('#xy').textContent='(1, 1, '+t.toFixed(2)+')';
   $('#yx').textContent='(1, 1, '+(t?'−':'')+t.toFixed(2)+')';
 };
 slider.oninput=update;update();
}
