// X(x,y) = (y,x). Coordinates are in units of 46 pt, with positive y upwards.
function saddleFigure(id) {
  const x = a => (173 + 46*a).toFixed(2), y = b => (122.5 - 46*b).toFixed(2);
  const orbit = Array.from({length:121}, (_,i) => {
    const t = (i-60)/40;
    return (i ? 'L' : 'M') + x(Math.cosh(t)) + ' ' + y(Math.sinh(t));
  }).join('');
  let field = '';
  for (let i=-3; i<=3; i++) for (let j=-2; j<=2; j++) {
    if ((!i && !j) || (i===1 && !j)) continue;
    const a=.91*i, b=.91*j;
    field += '<path d="M'+x(a-.12*b)+' '+y(b-.12*a)+'L'+x(a+.12*b)+' '+y(b+.12*a)+'"/>';
  }
  const caption = {
    B1:'Each green arrow gives the field at its midpoint. Swap the coordinates to get the vector. At the origin both components vanish.',
    B2:'Move through time zero. At (1, 0) the tangent points straight up. All along the blue curve, the red velocity agrees with the field.',
    B3:'Move the slider across zero. The same flow carries (1, 0) along the blue curve and fixes the origin. Every position on this curve satisfies <i>x</i>² − <i>y</i>² = 1.',
    B4:'At the origin, the flow pushes (1, 0) to (cosh <i>t</i>, sinh <i>t</i>). Subtract this from (1, 0) and divide by <i>t</i>. The limit gives [<i>X</i>, ∂<sub><i>x</i></sub>](0) = (0, −1).',
    E5:'The origin stays fixed. Parallel transport there leaves (1, 1) unchanged. The differential of the flow sends it to <i>e</i><sup><i>t</i></sup>(1, 1). The current scale factor is <span data-stretch></span>.'
  }[id] || 'The origin stays fixed. The blue curve follows the point (1, 0) as time varies.';
  return `<div id="saddle">
    <style>
      #saddle{font-family:var(--serif);color:#1c2837;margin:1.2em 0;line-height:1.45;container-type:inline-size}
      #saddle svg{display:block;width:100%;height:auto;max-width:none;aspect-ratio:700/245;font:19px var(--serif);font-variant-numeric:tabular-nums}
      #saddle .s-controls{display:flex;align-items:center;gap:1em;font:500 14px/1.5 var(--ui);color:#214f87;margin:.65em 0}
      #saddle .s-controls label{flex:none}
      #saddle .s-controls input{flex:1;min-width:0;width:100%;height:26px;margin:0;padding:0;cursor:pointer;accent-color:#214f87}
      #saddle output{display:inline-block;width:3.3em;font-variant-numeric:tabular-nums}
      #saddle .s-back{font:inherit;color:inherit;background:none;border:0;border-bottom:1px solid currentColor;border-radius:0;padding:0 0 1px;cursor:pointer;flex:none}
      #saddle .s-note{font-size:.94em;margin:.45em 0}
      #saddle .s-note a{color:#214f87}
      @container (max-width:510px){
        #saddle svg{aspect-ratio:700/880}
        #saddle .s-plane{transform:translate(24px,0) scale(1.9)}
        #saddle .s-key{transform:translate(50px,450px) scale(1.9)}
        #saddle .s-controls{gap:.4em}
      }
    </style>
    <svg viewBox="0 0 700 245" preserveAspectRatio="xMinYMin meet" role="img" aria-labelledby="s-name s-desc">
      <title id="s-name">The saddle flow through (1, 0)</title>
      <desc id="s-desc">A point follows the right branch of the hyperbola x squared minus y squared equals one. Its velocity is tangent to the curve. The origin remains fixed.</desc>
      <defs>
        <marker id="s-field-tip" markerWidth="5" markerHeight="5" refX="4.6" refY="2.5" orient="auto"><path fill="#287065" d="M0 0L5 2.5L0 5L1.3 2.5Z"/></marker>
        <marker id="s-v-tip" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" refX="7.5" refY="4" orient="auto"><path fill="#ac492c" d="M0 0L8 4L0 8L1.8 4Z"/></marker>
      </defs>
      <g class="s-plane" fill="currentColor">
        <path d="M64 13.5L282 231.5M64 231.5L282 13.5" stroke="currentColor" opacity=".22" stroke-dasharray="4 4"/>
        <path d="M16 122.5H332m-6 -3l6 3l-6 3M173 235V7m-3 6l3 -6l3 6M219 119v7M170 76.5h6" fill="none" stroke="currentColor" stroke-width="1" opacity=".75"/>
        <g fill="none" stroke="#287065" stroke-width="1.45" marker-end="url(#s-field-tip)" opacity=".72">${field}</g>
        <path d="${orbit}" fill="none" stroke="#214f87" stroke-width="2.4"/>
        <g fill="white" stroke="white" stroke-width="3.5" paint-order="stroke">
          <text x="329" y="115" font-style="italic" fill="currentColor">x</text>
          <text x="182" y="17" font-style="italic" fill="currentColor">y</text>
          <text x="153" y="141" fill="currentColor" font-size="16">0</text>
          <text x="155" y="82" fill="currentColor" font-size="16">1</text>
          <text x="209" y="143" fill="currentColor" font-size="16">1</text>
        </g>
        <circle cx="173" cy="122.5" r="3.9"/>
        <circle cx="219" cy="122.5" r="3.8" fill="white" stroke="#214f87" stroke-width="1.7"/>
        <line data-velocity stroke="#ac492c" stroke-width="2.6" marker-end="url(#s-v-tip)"/>
        <circle data-location r="5.4" fill="#214f87" stroke="white" stroke-width="1.6"/>
      </g>
      <g class="s-key" transform="translate(365 0)" fill="currentColor">
        <g fill="#287065">
          <path d="M2 25h27" stroke="#287065" stroke-width="1.7" marker-end="url(#s-field-tip)"/>
          <text x="44" y="31"><tspan font-style="italic">X</tspan>(<tspan font-style="italic">x, y</tspan>) = (<tspan font-style="italic">y, x</tspan>)</text>
        </g>
        <g fill="#214f87">
          <path d="M2 78h27" stroke="#214f87" stroke-width="2.4"/><circle cx="15.5" cy="78" r="4.5"/>
          <text x="44" y="84">α(<tspan font-style="italic">t</tspan>) = (cosh <tspan font-style="italic">t</tspan>, sinh <tspan font-style="italic">t</tspan>)</text>
          <text x="88" y="112" data-xy></text>
        </g>
        <g fill="#ac492c">
          <path d="M2 152h27" stroke="#ac492c" stroke-width="2.6" marker-end="url(#s-v-tip)"/>
          <text x="44" y="158">α′(<tspan font-style="italic">t</tspan>) = (sinh <tspan font-style="italic">t</tspan>, cosh <tspan font-style="italic">t</tspan>)</text>
          <text x="93" y="186" data-vxy></text>
        </g>
        <circle cx="15.5" cy="220" r="3.9"/><text x="44" y="226">Fixed point (0, 0)</text>
      </g>
    </svg>
    <div class="s-controls">
      <label for="s-time">Time <i>t</i> = <output id="s-read" for="s-time"></output></label>
      <input id="s-time" type="range" min="-1.30" max="1.30" step="0.01" value="0.65" aria-label="Flow time">
      <button class="s-back" type="button">Reset to 0</button>
    </div>
    <div class="s-note"><a href="#hw/I.5">Homework I.5</a> &nbsp; ${caption}</div>
  </div>`;
}

function mountSaddle() {
  const root = document.getElementById('saddle');
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const slider = get('#s-time'), dot = get('[data-location]'), arrow = get('[data-velocity]');
  const fmt = n => n.toFixed(2).replace('-', '−');
  const update = () => {
    const t = Number(slider.value), a = Math.cosh(t), b = Math.sinh(t);
    const x = 173 + 46*a, y = 122.5 - 46*b;
    dot.setAttribute('cx', x);
    dot.setAttribute('cy', y);
    arrow.setAttribute('x1', x);
    arrow.setAttribute('y1', y);
    arrow.setAttribute('x2', x + .40*46*b);
    arrow.setAttribute('y2', y - .40*46*a);
    get('[data-xy]').textContent = '≈ ('+fmt(a)+', '+fmt(b)+')';
    get('[data-vxy]').textContent = '≈ ('+fmt(b)+', '+fmt(a)+')';
    get('#s-read').textContent = fmt(t);
    slider.setAttribute('aria-valuetext','Time '+fmt(t)+', position '+fmt(a)+', '+fmt(b)+', velocity '+fmt(b)+', '+fmt(a));
    const stretch = get('[data-stretch]');
    if (stretch) stretch.textContent = Math.exp(t).toFixed(3);
  };
  slider.oninput = update;
  get('.s-back').onclick = () => { slider.value='0'; update(); };
  update();
}
