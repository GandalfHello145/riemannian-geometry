function lengthFigure(id) {
  const focus = {
    D1: 'The coefficient of dx² is 1/y². Take its square root to measure a horizontal velocity. Doubling the height halves its length.',
    D2: 'Raising a segment changes its length. A dilation also stretches its width by the same factor as its height, preserving hyperbolic length.',
    D3: 'Along the segment the speed for one unit of horizontal motion is 1/y. Its integral over a unit interval is 1/y. The area density uses the factor twice.',
    D4: 'Distance is the length of the shortest route here. The green arc rises to heights where horizontal motion costs less. Its length is 2 arsinh(1/(2y)).',
    E4: 'Metric compatibility and symmetry determine the Christoffel symbols. Here Γʸₓₓ = 1/y. A horizontal line has nonzero vertical covariant acceleration, so the geodesic bends away from it.',
    E3: 'The flow of ∂<sub><i>x</i></sub> translates the segment horizontally at fixed height. The flow of ∂<sub><i>y</i></sub> moves it as this slider does and changes its length. Only the first field is Killing.'
  }[id] || '';
  const ticks = [0.5,1,1.5,2].map(h => '<path d="M37 '+(222-90*h)+'h279" stroke="#1c2837" opacity=".14"/><text x="29" y="'+(228-90*h)+'" text-anchor="end">'+h+'</text>').join('');
  return `<div id="lengths">
    <style>
      #lengths{color:#1c2837;margin:1.2em 0;line-height:1.45;font-family:var(--serif);container-type:inline-size}
      #lengths svg{width:100%;height:auto;max-width:none;display:block;aspect-ratio:700/245;font:18px var(--serif);font-variant-numeric:tabular-nums}
      #lengths .l-controls{display:flex;align-items:center;gap:1em;font:500 14px/1.5 var(--ui);margin:.65em 0;color:#214f87}
      #lengths .l-controls label{flex:none}
      #lengths .l-controls input{height:26px;margin:0;flex:1;min-width:0;padding:0;width:100%;accent-color:#214f87;cursor:pointer}
      #lengths output{display:inline-block;width:2.6em;font-variant-numeric:tabular-nums}
      #lengths .l-reset{font:inherit;background:none;border:0;border-bottom:1px solid currentColor;padding:0;cursor:pointer;color:inherit;flex:none;border-radius:0}
      #lengths .l-note{font-size:.94em;margin:.45em 0}
      #lengths a{color:#214f87}
      @container (max-width:510px){
        #lengths svg{aspect-ratio:700/902}
        #lengths .l-plot{transform:translate(5px,0) scale(1.95)}
        #lengths .l-legend{transform:translate(46px,468px) scale(1.89)}
        #lengths .l-controls{gap:.4em}
      }
    </style>
    <svg viewBox="0 0 700 245" preserveAspectRatio="xMinYMin meet" role="img" aria-labelledby="l-title l-desc">
      <title id="l-title">A horizontal segment in the hyperbolic upper half-plane</title>
      <desc id="l-desc">The endpoints are one Euclidean unit apart. Move the height slider to compare the horizontal length with the length of the shortest path along a circular arc.</desc>
      <g class="l-plot" fill="currentColor">
        ${ticks}
        <path d="M37 222H329m-6 -3l6 3l-6 3M37 222V8m-3 6l3 -6l3 6" fill="none" stroke="currentColor" opacity=".77"/>
        <text x="46" y="21" font-style="italic">y</text><text x="325" y="214" font-style="italic">x</text>
        <text x="177" y="241" text-anchor="middle" font-size="15">boundary  y = 0</text>
        <g transform="translate(177 222)">
          <path data-guides stroke="#287065" stroke-dasharray="4 4" opacity=".5" fill="none"/>
          <path data-arc stroke="#287065" fill="none" stroke-width="2.8"/>
          <g data-horizontal>
            <path d="M-139 0H-78" stroke="#214f87" stroke-dasharray="3 4" opacity=".5"/>
            <path d="M-45 0H45" stroke="#214f87" stroke-width="2.8"/>
            <circle cx="-45" r="3.9" fill="#214f87"/><circle cx="45" r="3.9" fill="#214f87"/>
            <text x="-58" y="6" fill="#214f87" text-anchor="end" font-style="italic">A</text>
            <text x="58" y="6" fill="#214f87" font-style="italic">B</text>
          </g>
          <circle r="2.6" fill="#287065"/>
        </g>
      </g>
      <g class="l-legend" transform="translate(359 0)">
        <g fill="#1c2837">
          <text x="0" y="30" font-size="21">ds² = (dx² + dy²) / y²</text>
          <text x="0" y="64">Euclidean width</text><text x="305" y="64" text-anchor="end">1</text>
        </g>
        <g fill="#214f87">
          <path d="M0 102h35" stroke="#214f87" stroke-width="2.8"/>
          <text x="47" y="108">Horizontal segment</text>
          <text x="47" y="135">Length = 1/<tspan font-style="italic">y</tspan></text>
          <text x="305" y="135" text-anchor="end" data-length></text>
        </g>
        <g fill="#287065">
          <path d="M0 179q17.5 -13 35 0" fill="none" stroke="#287065" stroke-width="2.8"/>
          <text x="47" y="181">Geodesic arc</text>
          <text x="47" y="208">Distance <tspan font-style="italic">d</tspan>(A, B)</text>
          <text x="305" y="208" text-anchor="end" data-dist></text>
        </g>
      </g>
    </svg>
    <div class="l-controls">
      <label for="l-height">Height <i>y</i> = <output id="l-read" for="l-height"></output></label>
      <input type="range" min="0.25" max="2" step="0.01" value="0.50" id="l-height" aria-label="Height in upper half-plane">
      <button class="l-reset" type="button">Reset to ½</button>
    </div>
    <div class="l-note"><a href="#hw/II.6">Homework II.6</a> &nbsp; A horizontal segment is never a geodesic in this metric. ${focus}</div>
  </div>`;
}

function mountLength() {
  const root = document.getElementById('lengths');
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const slider = get('#l-height');
  const update = () => {
    const y = Number(slider.value), h = -90*y, radius = Math.hypot(45,h);
    const length = (1/y).toFixed(3), distance = (2*Math.asinh(.5/y)).toFixed(3);
    get('[data-horizontal]').setAttribute('transform','translate(0 '+h+')');
    get('[data-arc]').setAttribute('d','M-45 '+h+' A'+radius+' '+radius+' 0 0 1 45 '+h);
    get('[data-guides]').setAttribute('d','M-45 '+h+'L0 0L45 '+h);
    get('[data-length]').textContent = length;
    get('[data-dist]').textContent = distance;
    get('#l-read').textContent = y.toFixed(2);
    slider.setAttribute('aria-valuetext','Height '+y.toFixed(2)+', segment length '+length+', geodesic distance '+distance);
  };
  slider.oninput = update;
  get('.l-reset').onclick = () => { slider.value='0.5'; update(); };
  update();
}
