// Orthographic view of a unit sphere, tilted to show the equator.
function greatFigure(id) {
  const caption = {
    F1: 'On the unit sphere this great circle has speed one. Its ordinary acceleration points into the sphere, so the tangential acceleration vanishes.',
    F2: 'Fix a unit tangent <i>v</i> at <i>p</i>. The moving point is exp<sub><i>p</i></sub>(<i>tv</i>). At <i>t</i> = 2π it returns to p even though the input vector is nonzero.',
    F3: 'Imagine rotating the great circle about the axis through p and its antipode. Before the antipode, this sweeps out a geodesic sphere at fixed t, perpendicular to every radial path.',
    F4: 'At the antipode every great semicircle from p minimizes. Beyond it the original geodesic continues, but the opposite arc is shorter.'
  }[id] || '';
  return `<div id="great">
    <style>
      #great{margin:1.2em 0;line-height:1.45;color:#1c2837;font-family:var(--serif);container-type:inline-size}
      #great .g-grid{display:grid;grid-template-columns:48% 1fr;align-items:center;gap:3%}
      #great svg{display:block;width:100%;height:auto;font:italic 17px var(--serif)}
      #great .g-side{font:14px/1.48 var(--ui)}
      #great .g-side b{font:500 1.23em var(--serif);font-variant-numeric:tabular-nums}
      #great .g-read{display:flex;align-items:baseline;justify-content:space-between;gap:5px;margin-bottom:7px}
      #great .g-scale{display:flex;gap:.8em;align-items:center;font:500 14px/1.5 var(--ui);color:#214f87;margin:.65em 0}
      #great .g-scale label{flex:none}
      #great .g-scale input{flex:1;min-width:0;width:100%;height:26px;margin:0;padding:0;accent-color:#214f87;cursor:pointer}
      #great output{display:inline-block;width:3.3em;font-variant-numeric:tabular-nums}
      #great .g-caption{font-size:.94em;margin:.45em 0}
      @container(max-width:480px){#great .g-grid{display:block}#great svg{max-width:275px;margin:auto}#great .g-side{font-size:13px}#great .g-scale{gap:.3em}}
    </style>
    <div class="g-grid">
      <svg viewBox="0 0 292 211" role="img" aria-labelledby="great-title great-desc">
        <title id="great-title">Unit-speed geodesic around the unit sphere</title>
        <desc id="great-desc">The blue equatorial arc begins at p. The orange point moves around the sphere. The hidden half is dashed. After passing the antipode, the green arc shows the shorter way back.</desc>
        <g fill="none" stroke="#1c2837">
          <circle cx="146" cy="106" r="90" stroke-width="1.25"/>
          <g opacity=".18">
            <ellipse cx="146" cy="106" rx="33" ry="90"/>
            <ellipse cx="146" cy="106" rx="68" ry="90"/>
            <path d="M56 106H236M146 16V196" stroke-dasharray="3 4"/>
          </g>
          <path d="M56 106A90 47 0 0 1 236 106" stroke="#8c9aaa" stroke-width="1.65"/>
          <path d="M236 106A90 47 0 0 1 56 106" stroke="#8c9aaa" stroke-width="1.65" stroke-dasharray="4 4"/>
          <g stroke-width="3.5" stroke-linecap="round">
            <path data-front stroke="#214f87"/>
            <path data-rear stroke="#214f87" stroke-dasharray="4 4"/>
            <path data-short stroke="#287065" stroke-dasharray="4 4"/>
          </g>
        </g>
        <g fill="#1c2837">
          <circle cx="56" cy="106" r="3.4"/><text x="43" y="111" text-anchor="end">p</text>
          <circle cx="236" cy="106" r="3.4"/><text x="248" y="111">−p</text>
        </g>
        <circle data-mark cx="56" cy="106" r="5.6" fill="#ac492c" stroke="white" stroke-width="1.7"/>
      </svg>
      <div class="g-side" aria-live="polite" aria-atomic="true">
        <div class="g-read" style="color:#214f87">Length travelled <b data-length></b></div>
        <div class="g-read" style="color:#287065"><span>Distance from <i>p</i></span><b data-distance></b></div>
        <div data-verdict></div>
      </div>
    </div>
    <div class="g-scale"><label for="g-time">Time <i>t</i> = <output id="g-value" for="g-time"></output></label>
      <input id="g-time" type="range" min="0" max="200" value="${id==='F4'?135:70}" step="1" aria-label="Time along the great circle"></div>
    <div class="g-caption">${caption}</div>
  </div>`;
}

function mountGreat() {
  const root = document.getElementById('great');
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const input = get('#g-time');
  const label = n => n===0 ? '0' : n===100 ? 'π' : n===200 ? '2π' : (n/100).toFixed(2)+'π';
  const point = n => [146-90*Math.cos(n*Math.PI/100),106-47*Math.sin(n*Math.PI/100)];
  const arc = (selector,a,b) => get(selector).setAttribute('d',b>a ?
    'M'+point(a).join(' ')+'A90 47 0 0 1 '+point(b).join(' ') : '');
  function update() {
    const n = Number(input.value);
    const [x,y] = point(n);
    arc('[data-front]',0,Math.min(n,100));
    arc('[data-rear]',100,n);
    arc('[data-short]',n>100?n:200,200);
    get('[data-mark]').setAttribute('cx',x);
    get('[data-mark]').setAttribute('cy',y);
    get('#g-value').textContent = label(n);
    input.setAttribute('aria-valuetext',label(n)+' radians');
    get('[data-length]').textContent = label(n);
    get('[data-distance]').textContent = label(Math.min(n,200-n));
    get('[data-verdict]').textContent = n===0 ? 'Start at p on the unit sphere.' :
      n<100 ? 'The blue arc is the unique shortest route. Its length equals the elapsed time.' :
      n===100 ? 'At the antipode, both semicircles have length π. Neither is shorter.' :
      n<200 ? 'The green arc goes the other way. Its length is 2π − t, the distance between the endpoints.' :
      'One complete lap ends at the starting point. The distance is zero.';
  }
  input.oninput = update;
  update();
}
