// The normal Jacobi scalar solves j'' + K j = 0, j(0) = 0, j'(0) = 1.
function circleFigure(id) {
  const focus = {
    H1: 'Each curve solves j″ + Kj = 0 with j(0) = 0 and j′(0) = 1. Their slopes agree at the origin.',
    H2: 'Move towards zero. The first difference from the flat circumference is cubic in the radius.',
    G1: 'In these models the curvature term in the radial Jacobi equation is K times the transverse field. Its sign determines whether the graph bends up or down.',
    G2: 'Compare the three heights at one radius. Higher sectional curvature brings the radial geodesics closer together.',
    G3: 'In these constant-curvature models, both of do Carmo’s normalized averages equal the indicated sectional curvature.'
  }[id] || '';
  const models = [
    ['#214f87','Hyperbolic', 'sinh', Math.sinh, ''],
    ['#287065','Plane', '', x => x, '7 4'],
    ['#ac492c','Sphere', 'sin', Math.sin, '']
  ];
  const X = r => 38 + 173.6 * r, Y = j => 188 - 27.1 * j;
  const lines = models.map(([color,name,fn,f,dash],i) => {
    const path = Array.from({length:126},(_,n) =>
      (n ? 'L' : 'M') + X(n/50).toFixed(2) + ' ' + Y(f(n/50)).toFixed(2)).join('');
    const y = Y(f(2.5));
    return '<g fill="'+color+'">'+
      '<path d="'+path+'" stroke="'+color+'" stroke-width="2.6" stroke-dasharray="'+(dash || 'none')+'" fill="none"/>'+
      '<g transform="translate(486 '+y+')" dominant-baseline="central">'+
        '<text>'+name+'</text><text x="103">'+fn+(fn?' ':'')+'<tspan font-style="italic">r</tspan></text>'+
        '<text x="207" text-anchor="end" data-j="'+i+'">'+f(1).toFixed(3)+'</text>'+
      '</g></g>';
  }).join('');
  const dots = models.map(([color,,,f],i) =>
    '<circle data-point="'+i+'" cx="'+X(1)+'" cy="'+Y(f(1))+'" r="4.8" fill="'+color+'" stroke="white" stroke-width="1.7"/>').join('');
  const ticks = [0,.5,1,1.5,2,2.5].map(r =>
    '<path d="M'+X(r)+' 188v5" stroke="currentColor"/><text x="'+X(r)+'" y="214" text-anchor="middle">'+r+'</text>').join('');
  const guides = [2,4,6].map(j =>
    '<path d="M38 '+Y(j)+'h434" stroke="currentColor" opacity=".16"/><text x="24" y="'+(Y(j)+6)+'" text-anchor="end">'+j+'</text>').join('');
  return `<div id="curves">
    <style>
      #curves{font-family:var(--serif);color:#1c2837;margin:1.2em 0;line-height:1.45;container-type:inline-size}
      #curves .c-note{font-size:.94em;margin:.45em 0}
      #curves .c-scale{display:flex;align-items:center;gap:1em;font:500 14px/1.5 var(--ui);margin:.65em 0;color:#214f87}
      #curves .c-scale label{flex:none}
      #curves .c-scale input{flex:1;min-width:0;width:100%;padding:0;margin:0;height:26px;accent-color:#214f87;cursor:pointer}
      #curves output{display:inline-block;width:3.3em;font-variant-numeric:tabular-nums}
      #curves svg{width:100%;height:auto;display:block;font:18px var(--serif);font-variant-numeric:tabular-nums;overflow:visible}
      #curves .c-result{font-family:var(--ui);font-size:14px;line-height:1.5;font-variant-numeric:tabular-nums}
      #curves .c-result b{font-weight:600}
      @container (max-width:480px){#curves svg{font-size:21px}#curves .c-scale{gap:.3em}#curves .c-result{font-size:13px}}
    </style>
    <div class="c-note">For unit-speed radial geodesics on these model surfaces, the angular Jacobi field has length <i>j</i>(<i>r</i>). The circle has circumference 2π<i>j</i>(<i>r</i>).</div>
    <svg viewBox="0 0 700 225" role="img" aria-labelledby="c-title c-description">
      <title id="c-title">Angular separation against geodesic radius</title>
      <desc id="c-description">For curvature minus one the height is sinh r. On the flat plane it is r. On the unit sphere of curvature plus one it is sin r. Move the radius slider for numerical values.</desc>
      <g fill="currentColor">${guides}${ticks}
        <path d="M38 9V188H477" fill="none" stroke="currentColor" stroke-width="1.2"/>
        <text x="494" y="214" font-style="italic">r</text>
        <text x="51" y="24"><tspan font-style="italic">j</tspan>(<tspan font-style="italic">r</tspan>)</text>
      </g>
      <line data-rule x1="${X(1)}" x2="${X(1)}" y1="10" y2="188" stroke="#1c2837" stroke-width="1.25" opacity=".55" stroke-dasharray="3 4"/>
      ${lines}${dots}
    </svg>
    <div class="c-scale"><label for="c-radius">Radius <i>r</i> = <output id="c-value" for="c-radius">1.00</output></label>
      <input id="c-radius" type="range" min="0.05" max="2.5" step="0.05" value="1" aria-describedby="c-comparison"></div>
    <div class="c-result" aria-live="polite" aria-atomic="true" id="c-comparison"></div>
    <div class="c-note">${focus}</div>
  </div>`;
}

function mountCircle() {
  const root = document.getElementById('curves');
  if (!root) return;
  const slider = root.querySelector('#c-radius');
  const update = () => {
    const r = Number(slider.value), x = 38 + 173.6 * r;
    const j = [Math.sinh(r), r, Math.sin(r)];
    root.querySelector('#c-value').textContent = r.toFixed(2);
    const rule = root.querySelector('[data-rule]');
    rule.setAttribute('x1',x);
    rule.setAttribute('x2',x);
    j.forEach((v,i) => {
      const dot = root.querySelector('[data-point="'+i+'"]');
      dot.setAttribute('cx',x);
      dot.setAttribute('cy',188 - 27.1*v);
      root.querySelector('[data-j="'+i+'"]').textContent = v.toFixed(3);
    });
    const relative = a => (100*Math.abs(a/r-1)).toFixed(2)+'%';
    root.querySelector('#c-comparison').innerHTML =
      'The flat circle has length <b style="color:#287065">'+(2*Math.PI*r).toFixed(3)+
      '</b>. The hyperbolic circle (<i>K</i> = −1) is <b style="color:#214f87">'+relative(j[0])+
      ' longer</b>. The spherical circle (<i>K</i> = +1) is <b style="color:#ac492c">'+relative(j[2])+' shorter</b>.';
  };
  slider.oninput = update;
  update();
}
