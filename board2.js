const board2 = {
  "D1": [
    "Let $r>0$ and identify the plane with $\\mathbb C$. Then $F(t)=r e^{2\\pi i t}$. We first check that the map is well defined and one-to-one on the quotient.",
    "$$\\begin{aligned}\nF(t)=F(s)&\\iff e^{2\\pi i(t-s)}=1\\\\\n&\\iff t-s\\in\\mathbb Z\\\\\n&\\iff [t]=[s].\n\\end{aligned}$$",
    "In a local lift to the parameter line set $\\theta=2\\pi t$. The chain rule gives the velocity and the metric coefficient.",
    "$$\\begin{aligned}\nF'(t)&=2\\pi r(-\\sin\\theta,\\cos\\theta),\\\\\n\\|F'(t)\\|^2&=(2\\pi r)^2\\sin^2\\theta\\\\\n&\\quad+(2\\pi r)^2\\cos^2\\theta\\\\\n&=4\\pi^2r^2.\n\\end{aligned}$$",
    "For tangent vectors $a\\partial_t,b\\partial_t$, the differential gives $aF'(t),bF'(t)$. Their inner product must be $ab$ for every $a,b$.",
    "$$\\begin{aligned}\nab\\|F'(t)\\|^2&=ab,\\\\\n4\\pi^2r^2&=1,\\qquad r=\\frac{1}{2\\pi}.\n\\end{aligned}$$",
    "This map covers the circle, and its derivative is nonzero. Its local inverses agree by injectivity, so it is an isometry onto the circle. As a length check, its circumference is $2\\pi r=1$, the length of one period.",
    "For the product map $\\Phi=(F(t_1),\\ldots,F(t_n))$, the velocity in direction $\\partial_{t_j}$ occupies only coordinate pair $j$. For $i\\ne j$ the two image velocities are orthogonal. Thus the metric is",
    "$$\\begin{aligned}\ng_{ij}&=\\ip{d\\Phi(\\partial_{t_i})}{d\\Phi(\\partial_{t_j})}\\\\\n&=\\delta_{ij},\\\\\nds^2&=dt_1^2+\\cdots+dt_n^2.\n\\end{aligned}$$"
  ],
  "D2": [
    "Set $e_r=(\\cos u,\\sin u,0)$, $e_\\theta=(-\\sin u,\\cos u,0)$ and $e_z=(0,0,1)$. These form an orthonormal frame. Indeed, $e_r\\cdot e_\\theta=-\\cos u\\sin u+\\sin u\\cos u=0$. Use $\\partial_u e_r=e_\\theta$ and $\\partial_v e_r=0$ to differentiate the catenoid.",
    "$$\\begin{aligned}\nC&=\\cosh v\\,e_r+v e_z,\\\\\nC_u&=\\cosh v\\,e_\\theta,\\\\\nC_v&=\\sinh v\\,e_r+e_z.\n\\end{aligned}$$",
    "For the catenoid, use the three dot products and $\\cosh^2 v-\\sinh^2 v=1$.",
    "$$\\begin{aligned}\nC_u\\cdot C_u&=\\cosh^2 v,\\\\\nC_u\\cdot C_v&=\\cosh v(\\sinh v\\cdot 0+0)=0,\\\\\nC_v\\cdot C_v&=\\sinh^2 v+1=\\cosh^2 v.\n\\end{aligned}$$",
    "On the helicoid the vertical coordinate is $u$. Its contribution now appears in the first derivative.",
    "$$\\begin{aligned}\nH&=\\sinh v\\,e_r+u e_z,\\\\\nH_u&=\\sinh v\\,e_\\theta+e_z,\\\\\nH_v&=\\cosh v\\,e_r,\\\\\nH_u\\cdot H_u&=\\sinh^2 v+1=\\cosh^2 v,\\\\\nH_u\\cdot H_v&=0,\\\\\nH_v\\cdot H_v&=\\cosh^2 v .\n\\end{aligned}$$",
    "Both metric matrices equal $\\cosh^2 v\\,I_2$. Their positive determinant $\\cosh^4 v$ gives rank two. Restrict to a common small parameter patch where $C,H$ are embeddings. Define $\\Phi=H\\circ C^{-1}$ there. Differentiating $\\Phi\\circ C=H$ gives",
    "$$\\begin{aligned}\nd\\Phi(C_u)&=H_u,\\\\\nd\\Phi(C_v)&=H_v .\n\\end{aligned}$$",
    "The dot products agree on a basis, so bilinearity gives equality for every pair of tangent vectors. This proves local isometry. The formula needs a patch because $C(u+2\\pi,v)=C(u,v)$ while $H(u+2\\pi,v)=H(u,v)+2\\pi e_z$."
  ],
  "D3": [
    "For $g=y^{-2}(dx^2+dy^2)$, compute the area density from the matrix of the metric.",
    "$$\\begin{aligned}\n\\det(g_{ij})&=y^{-2}y^{-2}-0=y^{-4},\\\\\ndA&=\\sqrt{y^{-4}}\\,dx\\,dy\\\\\n&=y^{-2}\\,dx\\,dy .\n\\end{aligned}$$",
    "Write $a=\\cos\\beta$ and $b=\\cos\\alpha$. Since cosine decreases on $(0,\\pi)$, $a<b$. The circle $x^2+y^2=1$ has upper edge $y_0(x)=\\sqrt{1-x^2}$. The triangle in II.7 extends upward from this edge for $a\\le x\\le b$.",
    "Truncate the region at height $L>1$. Integrate first in $y$, holding $x$ fixed.",
    "$$\\begin{aligned}\n\\int_{y_0(x)}^L y^{-2}\\,dy\n &=\\left[-\\frac1y\\right]_{y_0(x)}^L\\\\\n &=\\frac1{\\sqrt{1-x^2}}-\\frac1L,\\\\\nA_L&=\\int_a^b\\frac{dx}{\\sqrt{1-x^2}}-\\frac{b-a}{L}.\n\\end{aligned}$$",
    "The truncated regions increase to the whole triangle. The last term tends to zero as $L\\to\\infty$. Substitute $x=\\cos\\theta$ in the remaining integral. Since $\\sin\\theta>0$ throughout the interval, $\\sqrt{1-\\cos^2\\theta}=\\sin\\theta$.",
    "$$\\begin{aligned}\nA&=\\int_{\\beta}^{\\alpha}\n\\frac{-\\sin\\theta}{\\sin\\theta}\\,d\\theta\\\\\n &=\\int_\\alpha^\\beta 1\\,d\\theta\\\\\n &=\\beta-\\alpha .\n\\end{aligned}$$",
    "The triangle has infinite vertical extent. Its finite area comes from the integrable factor $y^{-2}$."
  ],
  "D4": [
    "For a piecewise smooth path $c$ with $c(a)=p$ and $c(b)=q$, put $u=\\arctan x$. Then $u'(x)=1/(1+x^2)$ and the chain rule gives",
    "$$\\begin{aligned}\n\\ell(c)&=\\int_a^b\\frac{|c'(t)|}{1+c(t)^2}\\,dt\\\\\n &=\\int_a^b|(u\\circ c)'(t)|\\,dt\\\\\n &\\ge\\left|\\int_a^b (u\\circ c)'(t)\\,dt\\right|\\\\\n &=|\\arctan q-\\arctan p|.\n\\end{aligned}$$",
    "Take the straight path $c(t)=p+t(q-p)$ on $[0,1]$. Its derivative has constant sign, as does $(u\\circ c)'$, so equality holds. Taking the infimum over all paths proves",
    "$$d(p,q)=|\\arctan q-\\arctan p|.$$",
    "Choose $x_n=\\tan(\\pi/2-1/n)$ for $n\\ge1$. The argument lies in $(-\\pi/2,\\pi/2)$, so $\\arctan x_n=\\pi/2-1/n$. For $m,n\\ge N$,",
    "$$\\begin{aligned}\nd(x_n,x_m)&=\\left|\\frac1m-\\frac1n\\right|\\\\\n&\\le\\frac1N.\n\\end{aligned}$$",
    "For any $\\varepsilon>0$ take $N>1/\\varepsilon$. Thus $(x_n)$ is Cauchy. If $x_n$ converged to a real $x$ in this metric, the distance formula would imply",
    "$$\\begin{aligned}\n0&=\\lim_{n\\to\\infty}d(x_n,x)\\\\\n &=|\\pi/2-\\arctan x|.\n\\end{aligned}$$",
    "Every finite $x$ satisfies $\\arctan x<\\pi/2$. This contradiction proves that the metric is incomplete."
  ],
  "E1": [
    "On the upper half-plane let $X=\\partial_x$, $Y=\\partial_y$ and $A=\\nabla_XX$. For either coordinate field $Z$, we have $[X,Z]=0$, so zero torsion gives $\\nabla_XZ=\\nabla_ZX$. Apply metric compatibility twice.",
    "$$\\begin{aligned}\nX\\ip{X}{Z}&=\\ip{A}{Z}+\\ip{X}{\\nabla_X Z},\\\\\nZ\\ip{X}{X}&=2\\ip{X}{\\nabla_ZX}\\\\\n&=2\\ip{X}{\\nabla_XZ}.\n\\end{aligned}$$",
    "Eliminate the common inner product. This yields the coordinate Koszul formula for two copies of $X$.",
    "$$2\\ip{A}{Z}=2X\\ip{X}{Z}-Z\\ip{X}{X}.$$",
    "Here $\\ip{X}{X}=\\ip{Y}{Y}=y^{-2}$ and $\\ip{X}{Y}=0$. Substitute $Z=X$ and $Z=Y$ in turn.",
    "$$\\begin{aligned}\n2\\ip{A}{X}&=\\partial_x(y^{-2})=0,\\\\\n2\\ip{A}{Y}&=2\\partial_x(0)-\\partial_y(y^{-2})\\\\\n &=0-(-2y^{-3})=2y^{-3}.\n\\end{aligned}$$",
    "To read off the coefficients, write $A=aX+bY$. Each basis vector has squared length $y^{-2}$, so",
    "$$\\begin{aligned}\na y^{-2}&=0 &\\Rightarrow\\quad a&=0,\\\\\nb y^{-2}&=y^{-3} &\\Rightarrow\\quad b&=y^{-1}.\n\\end{aligned}$$",
    "Therefore $\\nabla_{\\partial_x}\\partial_x=y^{-1}\\partial_y$. The curve $t\\mapsto(t,y_0)$ has this nonzero covariant acceleration despite its constant coordinate velocity."
  ],
  "E2": [
    "Let $U=\\partial_x$ and $W=\\partial_y$. For the Euclidean connection in Cartesian coordinates, $\\nabla_UW=\\nabla_WU=0$. Put $X=U$, $Y=e^xW$. Derivatives of the scalar coefficient appear in the second argument of the connection.",
    "$$\\begin{aligned}\n\\nabla_XY&=\\nabla_U(e^xW)\\\\\n &=U(e^x)W+e^x\\nabla_UW\\\\\n &=e^xW=Y,\\\\\n\\nabla_YX&=\\nabla_{e^xW}U\\\\\n &=e^x\\nabla_WU=0 .\n\\end{aligned}$$",
    "To compute the bracket independently, test it on an arbitrary smooth function $f$. Write $f_x=\\partial_x f$ and $f_y=\\partial_y f$.",
    "$$\\begin{aligned}\n[X,Y]f&=\\partial_x(e^x f_y)-e^x\\partial_y f_x\\\\\n &=e^x f_y+e^x\\partial_x f_y\\\\\n &\\quad-e^x\\partial_y f_x\\\\\n &=e^x f_y=Yf .\n\\end{aligned}$$",
    "Equality of mixed partials cancels the last two derivative terms. Thus $[X,Y]=Y$. Substitute into the definition of torsion.",
    "$$\\begin{aligned}\nT(X,Y)&=\\nabla_XY-\\nabla_YX-[X,Y]\\\\\n &=Y-0-Y=0.\n\\end{aligned}$$",
    "Since $e^x>0$, $X,Y$ form a basis everywhere. An alternating bilinear tensor in dimension two is determined by its value on this pair, so the entire torsion tensor vanishes."
  ],
  "E3": [
    "The point $i$ is $(0,1)$ in the upper half-plane. Write $g=(dx^2+dy^2)/y^2$. To construct Killing fields, find one-parameter groups that preserve $g$ and differentiate them in the time variable.",
    "Take $T_t(x,y)=(x+t,y)$. For fixed $t$, the new coordinates have differentials $d(x+t)=dx$ and $d(y)=dy$.",
    "$$\\begin{aligned}\nT_t^*g&=\\frac{[d(x+t)]^2+dy^2}{y^2}=g,\\\\\n\\left.\\frac{d}{dt}\\right|_0T_t(x,y)&=(1,0).\n\\end{aligned}$$",
    "The translation generator is therefore $X=\\partial_x$. To produce vertical motion at $i$, scale both coordinates by the same positive factor. Put $S_t(x,y)=(e^t x,e^t y)$.",
    "$$\\begin{aligned}\nS_t^*g&=\\frac{(e^t dx)^2+(e^t dy)^2}{(e^t y)^2}\\\\\n &=\\frac{e^{2t}(dx^2+dy^2)}{e^{2t}y^2}=g,\\\\\n\\frac{d}{dt}S_t(x,y)&=(e^t x,e^t y),\\\\\n\\left.\\frac{d}{dt}\\right|_0 S_t(x,y)&=(x,y).\n\\end{aligned}$$",
    "Thus the second generator is $Y=x\\partial_x+y\\partial_y$. Indeed $T_sT_t=T_{s+t}$ and $S_sS_t=S_{s+t}$ because translations add and $e^s e^t=e^{s+t}$. Both maps start at the identity, stay in the half-plane and have inverse at time $-t$. They are flows of isometries, so both generators are Killing.",
    "$$\\begin{aligned}\nX_i&=\\partial_x|_i,\\\\\nY_i&=0\\cdot\\partial_x|_i+1\\cdot\\partial_y|_i\\\\\n &=\\partial_y|_i .\n\\end{aligned}$$",
    "Vertical translation would change the denominator to $(y+t)^2$ while leaving the numerator fixed. This explains the choice of a dilation."
  ],
  "E4": [
    "Let $P(r,\\theta)=(r\\cos\\theta,r\\sin\\theta)$ with $r>0$. Write $U=\\partial_r$, $V=\\partial_\\theta$. Their images in the Euclidean plane are",
    "$$\\begin{aligned}\nP_r&=(\\cos\\theta,\\sin\\theta),\\\\\nP_\\theta&=(-r\\sin\\theta,r\\cos\\theta).\n\\end{aligned}$$",
    "Taking dot products gives $\\ip{U}{U}=1$, $\\ip{V}{V}=r^2$ and $\\ip{U}{V}=0$. Let $A=\\nabla_VV$. Since $[U,V]=0$, zero torsion implies $\\nabla_VU=\\nabla_UV$. Metric compatibility then gives",
    "$$\\begin{aligned}\n0&=V\\ip{V}{U}\\\\\n &=\\ip{A}{U}+\\ip{V}{\\nabla_VU}\\\\\n &=\\ip{A}{U}+\\tfrac12 U\\ip{V}{V}\\\\\n &=\\ip{A}{U}+\\tfrac12\\partial_r(r^2)\\\\\n &=\\ip{A}{U}+r.\n\\end{aligned}$$",
    "Thus $\\ip{A}{U}=-r$. For the angular component, the coordinate $r$ stays fixed as $\\theta$ changes.",
    "$$2\\ip{A}{V}=V\\ip{V}{V}=\\partial_\\theta(r^2)=0.$$",
    "Writing $A=aU+bV$ gives $a=-r$ and $br^2=0$. Since $r>0$, $b=0$ and $\\nabla_{\\partial_\\theta}\\partial_\\theta=-r\\partial_r$.",
    "For a direct check, differentiate the circle again at fixed radius. Its acceleration is $P_{\\theta\\theta}=(-r\\cos\\theta,-r\\sin\\theta)=-rP_r$, pointing toward the centre."
  ],
  "E5": [
    "Suppose $\\gamma$ is a geodesic on an interval and $f$ is differentiable. First justify why the velocity of a nonconstant geodesic never vanishes. Metric compatibility and the geodesic equation give",
    "$$\\begin{aligned}\n\\frac{d}{dt}\\|\\gamma'\\|^2\n &=2\\left\\langle\\frac{D\\gamma'}{dt},\\gamma'\\right\\rangle\\\\\n &=2\\ip{0}{\\gamma'}=0.\n\\end{aligned}$$",
    "Thus $\\|\\gamma'(t)\\|^2=c^2$ is constant. If $c=0$ then $\\gamma'$ vanishes everywhere, which makes the curve constant. A nonconstant geodesic must have $c>0$.",
    "Apply the product rule along the curve to $V=f\\gamma'$.",
    "$$\\begin{aligned}\n\\frac{DV}{dt}\n &=f'\\gamma'+f\\frac{D\\gamma'}{dt}\\\\\n &=f'\\gamma',\\\\\n\\left\\langle\\frac{DV}{dt},\\gamma'\\right\\rangle\n &=f'\\ip{\\gamma'}{\\gamma'}=c^2 f'.\n\\end{aligned}$$",
    "If $V$ is parallel and $c>0$, then $0=c^2 f'$ forces $f'=0$ everywhere. Integrating between any two times yields",
    "$$f(t)-f(t_0)=\\int_{t_0}^t f'(s)\\,ds=0.$$",
    "Conversely a constant $f$ gives $DV/dt=0$ directly. Therefore the parallel multiples of a nonconstant geodesic velocity are exactly its constant multiples.",
    "If $\\gamma$ is constant then $V=f\\cdot 0=0$ is parallel for every $f$. This is precisely the case in which division by $c^2$ would fail."
  ],
  "F1": [
    "For $\\gamma(t)=(0,e^t)$ we have $x'=x''=0$ and $y'=y''=e^t$. In the geodesic equations every term containing $x'$ vanishes, so we need only $\\Gamma^x_{yy}$ and $\\Gamma^y_{yy}$.",
    "The inverse of $g_{ij}=y^{-2}\\delta_{ij}$ is $g^{ij}=y^2\\delta_{ij}$. Contract the inverse metric in the Christoffel formula for fixed $k=x$ or $y$.",
    "$$\\Gamma^k_{yy}=\\tfrac12 y^2(2\\partial_y g_{yk}-\\partial_k g_{yy}).$$",
    "Use $g_{yx}=0$ and $g_{yy}=y^{-2}$ to compute the two coefficients separately.",
    "$$\\begin{aligned}\n\\Gamma^x_{yy}\n &=\\tfrac12 y^2\\big(2\\partial_y 0-\\partial_x y^{-2}\\big)\\\\\n &=0,\\\\\n\\Gamma^y_{yy}\n &=\\tfrac12 y^2\\partial_y(y^{-2})\\\\\n &=\\tfrac12 y^2(-2y^{-3})=-\\frac1y .\n\\end{aligned}$$",
    "Now evaluate the two components of the covariant acceleration on the proposed curve.",
    "$$\\begin{aligned}\nx''+\\Gamma^x_{yy}(y')^2&=0+0=0,\\\\\ny''+\\Gamma^y_{yy}(y')^2&=e^t-\\frac{(e^t)^2}{e^t}\\\\\n &=e^t-e^t=0 .\n\\end{aligned}$$",
    "This proves the geodesic equation. To verify the speed, measure the velocity using the given metric at the current height.",
    "$$\\begin{aligned}\n\\|\\gamma'(t)\\|^2\n &=\\frac{(x')^2+(y')^2}{y^2}\\\\\n &=\\frac{0+e^{2t}}{e^{2t}}=1 .\n\\end{aligned}$$",
    "Hence $\\gamma$ is a unit-speed geodesic for all real $t$. As a check, the length from $s$ to $t>s$ is $\\int_s^t1\\,du=t-s$."
  ]
};
