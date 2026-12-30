'use strict';
const board = {...board1,...board2,...board3,
 A3:[
  'First check that the question makes sense. On $I=(-1/\\sqrt5,1/\\sqrt5)$ the square root is smooth, $\\alpha(0)=p$, and',
  '$$\\|\\alpha(t)\\|^2=4t^2+t^2+1-5t^2=1.$$',
  '1. Read the velocity in coordinates. Use $x(u,v)=(u,v,\\sqrt{1-u^2-v^2})$ on the open unit disk. The inverse takes the first two components, so',
  '$$\\begin{aligned}c(t)&=(x^{-1}\\circ\\alpha)(t)=(2t,-t),\\\\ c(0)&=(0,0),\\qquad c^{\\prime}(0)=(2,-1).\\end{aligned}$$',
  '2. Pass to the tangent space. The coordinate basis at $p$ consists of $\\partial_u=dx_0(e_1)$ and $\\partial_v=dx_0(e_2)$. Since $\\alpha=x\\circ c$, the chain rule gives',
  "$$\\begin{aligned}\\alpha'(0)&=dx_0(c'(0))\\\\&=dx_0(2e_1-e_2)\\\\&=2\\partial_u-\\partial_v.\\end{aligned}$$",
  '3. Check what that vector does to a function. Take any smooth germ $f$ at $p$ and write $F=f\\circ x$. Differentiate the two routes through the diagram.',
  "$$\\begin{aligned}\\alpha'(0)f&=\\left.\\frac{d}{dt}\\right|_0 F(2t,-t)\\\\ &=F_u(0,0)\\cdot 2+F_v(0,0)\\cdot(-1)\\\\&=2\\partial_u f-\\partial_v f\\\\&=(2\\partial_u-\\partial_v)f.\\end{aligned}$$",
  "The equality holds for every $f$, so these derivations are equal. For example, $f(X,Y,Z)=XY+3Y$ restricted to the sphere gives $F_u(0,0)=0$ and $F_v(0,0)=3$. Both routes give $-3$ because $f(\\alpha(t))=-2t^2-3t$.",
  '4. Check the ambient velocity. Write $\\iota:S^2\\hookrightarrow\\R^3$ for inclusion. The third component requires one more application of the chain rule.',
  '$$\\begin{aligned}\\frac{d}{dt}(1-5t^2)^{1/2}&=\\tfrac12(1-5t^2)^{-1/2}(-10t)\\\\&=\\frac{-5t}{\\sqrt{1-5t^2}}.\\end{aligned}$$',
  "$$\\begin{aligned}d\\iota_p(\\alpha'(0))&=(\\iota\\circ\\alpha)'(0)\\\\&=(2,-1,0),\\\\ \\langle p,(2,-1,0)\\rangle&=0.\\end{aligned}$$",
  'Why do all three descriptions agree? The pair $(2,-1)$ gives coefficients. Applying $dx_0$ produces the intrinsic vector, whose action on germs was just checked. Applying the injective map $d\\iota_p$ represents it by the triple $(2,-1,0)$. State the identifications explicitly.',
  '$$\\begin{array}{ccccc}T_0\\R^2&\\xrightarrow{\\ dx_0\\ }&T_p S^2&\\xrightarrow{\\ d\\iota_p\\ }&T_p\\R^3\\\\[4pt](2,-1)&\\longmapsto&2\\partial_u-\\partial_v&\\longmapsto&(2,-1,0)\\end{array}$$'
 ],
 A4:[
  'The vector must have the right base point. We have $\\varphi(1,2)=(1,2)$. Take $\\alpha(t)=p+tv$, so $\\alpha(0)=p$ and $\\alpha^{\\prime}(0)=v$.',
  '$$\\begin{aligned}(1+3t)^2&=1+2(3t)+9t^2,\\\\ (1+3t)(2-t)&=2-t+6t-3t^2\\\\&=2+5t-3t^2.\\end{aligned}$$',
  "$$\\begin{aligned}d\\varphi_p(v)&=(\\varphi\\circ\\alpha)'(0)\\\\&=(6+18t,5-6t)\\big|_{t=0}\\\\&=(6,5).\\end{aligned}$$",
  'Independently, take the component functions as rows of the Jacobian. Each column differentiates with respect to one input variable.',
  '$$\\begin{aligned}J_{\\varphi}(x,y)&=\\begin{pmatrix}2x&0\\\\y&x\\end{pmatrix},\\\\J_{\\varphi}(1,2)\\binom{3}{-1}&=\\begin{pmatrix}2&0\\\\2&1\\end{pmatrix}\\binom{3}{-1}\\\\&=\\binom{6+0}{6-1}=\\binom65.\\end{aligned}$$',
  'To see the chain rule numerically, choose $f(u,w)=u-w$. The upper route takes the derivative of $f$ last. The lower route differentiates the composite directly.',
  '$$\\begin{aligned}df_{\\varphi(p)}(6,5)&=6-5=1,\\\\f\\circ\\varphi&=x^2-xy,\\\\ d(f\\circ\\varphi)_p(v)&=(2x-y,-x)|_p\\cdot(3,-1)\\\\&=0\\cdot3+(-1)(-1)=1.\\end{aligned}$$'
 ],
 C5:[
  'Seek a function that is constant in the allowed directions. With $F(x,y,z)=z-xy$ the product rule gives',
  '$$\\begin{aligned}dF&=F_x\\,dx+F_y\\,dy+F_z\\,dz\\\\&=-y\\,dx-x\\,dy+dz=\\omega.\\end{aligned}$$',
  'At any point, $dF(\\partial_z)=1$, so $F$ is a submersion. Each level $F^{-1}(c)$ is a smooth surface. To check equality of tangent planes directly, parametrize it by $r(u,v)=(u,v,uv+c)$.',
  '$$\\begin{aligned}r_u&=(1,0,v),& r_v&=(0,1,u),\\\\ \\omega(r_u)&=v-v-0=0,\\\\ \\omega(r_v)&=u-0-u=0.\\end{aligned}$$',
  'The first two components show linear independence. Both vectors lie in the two-dimensional kernel, so they span it. One can also test involutivity with $X=\\partial_x+y\\partial_z$ and $Y=\\partial_y+x\\partial_z$.',
  '$$\\begin{aligned} [X,Y]&=(X(x)-Y(y))\\partial_z\\\\&=(1-1)\\partial_z=0.\\end{aligned}$$',
  'Finally, let $\\iota:L\\to\\R^3$ be any connected integral surface. For $w\\in T_qL$,',
  '$$d(F\\circ\\iota)_q(w)=\\omega_{\\iota(q)}(d\\iota_q w)=0.$$',
  'Thus $F\\circ\\iota$ is locally constant and hence constant by connectedness. Every connected integral surface lies in one level. Each level is itself connected, being a graph over $\\R^2$. The maximal leaves are exactly $z=xy+c$ for $c\\in\\R$.'
 ]
};
