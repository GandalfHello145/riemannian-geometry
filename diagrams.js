const diagrams = {
  "A1": {
    "name": "Coordinate change",
    "arrows": [
      "U_{\\alpha\\beta}",
      "T_{\\beta\\alpha}",
      "U_{\\beta\\alpha}",
      "x_\\alpha",
      "x_\\beta",
      "W"
    ],
    "prompt": "Let $W$ be the overlap of the two chart images and $U_{\\alpha\\beta}=x_\\alpha^{-1}(W)$. Which inverse goes on the left?",
    "eq": "T_{\\beta\\alpha}=x_\\beta^{-1}\\circ x_\\alpha",
    "answer": "Take $u$ to the point $p=x_\\alpha(u)$. Along the other route the same point is $x_\\beta(T_{\\beta\\alpha}(u))$. Applying $x_\\beta^{-1}$ to both sides gives the order. The point stays fixed."
  },
  "A2": {
    "name": "Maps between charts",
    "arrows": [
      "U_\\alpha",
      "\\widehat F",
      "V_\\beta",
      "x_\\alpha",
      "y_\\beta",
      "M",
      "F",
      "N"
    ],
    "prompt": "Restrict to the overlap where $F(x_\\alpha(u))$ lies in the image of $y_\\beta$. Which map do we differentiate in Euclidean space?",
    "eq": "\\widehat F=y_\\beta^{-1}\\circ F\\circ x_\\alpha",
    "answer": "Both paths are $F\\circ x_\\alpha=y_\\beta\\circ\\widehat F$. Smoothness is tested on the open coordinate domains. The identity map on point labels can have a nonsmooth coordinate expression."
  },
  "A3": {
    "name": "A velocity acting on a function",
    "arrows": [
      "I",
      "u",
      "U",
      "\\alpha",
      "f\\circ x",
      "M",
      "f",
      "\\mathbb R"
    ],
    "prompt": "Write $\\alpha=x\\circ u$ and $\\alpha(0)=p$. How do the coordinates of the curve determine its action on $f$?",
    "eq": "(\\alpha'(0))f=d(f\\circ x)_{u(0)}\\big(u'(0)\\big)",
    "answer": "Start with $\\alpha(t)=x(u(t))$ and apply the same test function along either path. Differentiate the resulting equality of real functions. Agreement for every smooth germ at $p$ is equality as derivations."
  },
  "A4": {
    "name": "The chain rule",
    "arrows": [
      "T_pM",
      "d\\varphi_p",
      "T_qN",
      "d(\\psi\\circ\\varphi)_p",
      "d\\psi_q",
      "T_rP"
    ],
    "prompt": "Let $q=\\varphi(p)$ and $r=\\psi(q)$. Where is the second differential evaluated?",
    "eq": "d(\\psi\\circ\\varphi)_p=d\\psi_{\\varphi(p)}\\circ d\\varphi_p",
    "answer": "Represent $v$ by $\\alpha'(0)$. Both paths differentiate $\\psi(\\varphi(\\alpha(t)))$ at zero. The first arrow ends in $T_qN$, so $d\\psi_p$ would generally have the wrong domain."
  },
  "A5": {
    "name": "Descent to the quotient",
    "arrows": [
      "\\R^n",
      "\\pi",
      "\\R^n/\\mathbb Z^n",
      "\\widetilde F",
      "F",
      "\\R^{2n}"
    ],
    "prompt": "Why must the unwrapped map $\\widetilde F$ be periodic in every coordinate?",
    "eq": "F\\circ\\pi=\\widetilde F",
    "answer": "Since $\\pi(x+k)=\\pi(x)$, the lower value must be independent of $k\\in\\mathbb Z^n$. This gives well-definedness. To prove injectivity, prove the converse implication as well."
  },
  "A6": {
    "name": "Changing a tangent basis",
    "arrows": [
      "\\R^n",
      "DT_{\\beta\\alpha}(u)",
      "\\R^n",
      "d(x_\\alpha)_u",
      "d(x_\\beta)_v",
      "T_pM"
    ],
    "prompt": "Set $v=T_{\\beta\\alpha}(u)$ and $p=x_\\alpha(u)$. Which determinant tests orientation?",
    "eq": "d(x_\\alpha)_u=d(x_\\beta)_v\\circ DT_{\\beta\\alpha}(u)",
    "answer": "The columns of $DT_{\\beta\\alpha}$ express the first ordered basis in the second. Its determinant is positive exactly when these bases give the same orientation."
  },
  "B1": {
    "name": "A vector field is a section",
    "arrows": [
      "M",
      "X",
      "TM",
      "\\mathrm{id}_M",
      "\\pi",
      "M"
    ],
    "prompt": "The bundle projection forgets the vector. What does it leave behind?",
    "eq": "\\pi\\circ X=\\mathrm{id}_M",
    "answer": "Write $X(p)=(p,v_p)$ in local bundle coordinates. Applying $\\pi$ gives $p$. A smooth map into $TM$ can be a vector field on $M$ only when its base point is correct."
  },
  "B2": {
    "name": "Integral curves",
    "arrows": [
      "I",
      "\\alpha",
      "M",
      "\\alpha'",
      "X",
      "TM"
    ],
    "prompt": "Starting from $t$, how can you obtain the same vector in $T_{\\alpha(t)}M$ twice?",
    "eq": "\\alpha'=X\\circ\\alpha",
    "answer": "One path gives the curve’s actual velocity. The other reads the prescribed field at its current position. Their equality for all $t$ is precisely the differential equation."
  },
  "B3": {
    "name": "The flow law",
    "arrows": [
      "M",
      "\\varphi_t",
      "M",
      "\\varphi_{s+t}",
      "\\varphi_s",
      "M"
    ],
    "prompt": "Restrict all arrows to their common domains. What justifies combining the two times?",
    "eq": "\\varphi_s(\\varphi_t(p))=\\varphi_{s+t}(p)",
    "answer": "For fixed $t,p$, both sides solve the same autonomous equation in $s$. At $s=0$ both start at $\\varphi_t(p)$. Use uniqueness, including for a local flow."
  },
  "B4": {
    "name": "Moving a vector to the same point",
    "arrows": [
      "TU",
      "d\\varphi_t",
      "TV",
      "\\pi",
      "\\pi",
      "U",
      "\\varphi_t",
      "V"
    ],
    "prompt": "For the local flow of $X$, put $V=\\varphi_t(U)$ and $q_t=\\varphi_{-t}(p)$ for $p\\in V$. Why can we subtract $(d\\varphi_t)_{q_t}Y(q_t)$ from $Y(p)$?",
    "eq": "\\pi\\big((d\\varphi_t)_{q_t}Y(q_t)\\big)=p",
    "answer": "The lower path sends $q_t$ to $p$. Commutativity puts the transported vector over that same point. Differentiate $Y(p)-(d\\varphi_t)_{q_t}Y(q_t)$ at zero to obtain $[X,Y](p)$. Reversing the difference reverses the sign."
  },
  "C1": {
    "name": "Pulling back a form",
    "arrows": [
      "(T_pM)^k",
      "(dF_p)^{\\times k}",
      "(T_qN)^k",
      "(F^*\\omega)_p",
      "\\omega_q",
      "\\R"
    ],
    "prompt": "Let $q=F(p)$. In which direction do the vectors move, and in which direction does the form move?",
    "eq": "(F^*\\omega)_p(v_1,\\ldots,v_k)=\\omega_q(dF_pv_1,\\ldots,dF_pv_k)",
    "answer": "The top arrow applies $dF_p$ to each argument. The resulting number defines a form back at $p$. The notes write $\\delta F(\\omega)$ for $F^*\\omega$. No inverse of $F$ is required."
  },
  "C2": {
    "name": "Naturality of the exterior derivative",
    "arrows": [
      "\\Omega^k(N)",
      "d",
      "\\Omega^{k+1}(N)",
      "F^*",
      "F^*",
      "\\Omega^k(M)",
      "d",
      "\\Omega^{k+1}(M)"
    ],
    "prompt": "For $F:M\\to N$ and a form on $N$, which two operations commute?",
    "eq": "d(F^*\\omega)=F^*(d\\omega)",
    "answer": "For $f$ this is the chain rule. Write a form locally as a sum of $f\\,dy^{i_1}\\wedge\\cdots\\wedge dy^{i_k}$. Apply the product rule and $d^2=0$ to extend the identity to each term."
  },
  "C3": {
    "name": "Tangent spaces of a leaf",
    "arrows": [
      "T_qL",
      "A_q",
      "\\Delta_p",
      "d\\iota_q",
      "j_p",
      "T_pM"
    ],
    "prompt": "Let $\\iota:L\\to M$ be an integral immersion, $p=\\iota(q)$, and $j_p$ the inclusion. When is $A_q$ an isomorphism?",
    "eq": "d\\iota_q=j_p\\circ A_q,\\qquad d\\iota_q(T_qL)=\\Delta_p",
    "answer": "The factorization gives containment in the prescribed plane. Immersion gives injectivity. Equality of dimensions makes the factor map onto. A single tangent curve need not span the whole plane."
  },
  "C4": {
    "name": "The obstruction to involutivity",
    "arrows": [
      "\\Gamma(\\Delta)^2",
      "[\\,\\cdot,\\cdot\\,]",
      "\\X(M)",
      "0",
      "q",
      "\\Gamma(TM/\\Delta)"
    ],
    "prompt": "For a smooth constant-rank distribution, let $q$ take a field modulo $\\Delta$. Does the triangle always commute?",
    "eq": "q([X,Y])=0\\quad\\Longleftrightarrow\\quad [X,Y]\\in\\Gamma(\\Delta)",
    "answer": "It commutes for every pair precisely when the distribution is involutive. In II.11 the class of $2\\partial_t$ is nonzero, so the two paths disagree. These are maps of sets, not necessarily linear maps of the product."
  },
  "C5": {
    "name": "Level sets and leaves",
    "arrows": [
      "L",
      "\\iota",
      "U",
      "!",
      "F",
      "\\{*\\}",
      "c",
      "\\R^{n-k}"
    ],
    "prompt": "In a Frobenius chart a rank-$k$ distribution is $\\ker dF$ for a submersion $F$. What stays constant along a leaf?",
    "eq": "F\\circ\\iota=c\\circ !,\\qquad dF_{\\iota(q)}\\circ d\\iota_q=0",
    "answer": "The map $!$ forgets the point and $c$ selects one level. Differentiate the constant composite. Equality of dimensions gives the full kernel. Conversely $d(F\\circ\\iota)=0$ forces constancy on a connected leaf patch."
  },
  "D1": {
    "name": "The induced metric",
    "arrows": [
      "(T_pM)^2",
      "(dF_p)^{\\times 2}",
      "(T_qN)^2",
      "(F^*h)_p",
      "h_q",
      "\\R"
    ],
    "prompt": "Let $F:M\\to(N,h)$ be an immersion and $q=F(p)$. How do you measure a pair of tangent vectors on the source?",
    "eq": "(F^*h)_p(v,w)=h_q(dF_pv,dF_pw)",
    "answer": "The top arrow applies the differential to both entries. For $v=w\\ne0$, injectivity gives $dF_pv\\ne0$, so the induced form is positive definite."
  },
  "D2": {
    "name": "Two surfaces, one parameter domain",
    "arrows": [
      "U",
      "C",
      "C(U)",
      "H",
      "F",
      "H(U)"
    ],
    "prompt": "Use patches on which $C$ and $H$ are embeddings. Which correspondence matches equal parameters?",
    "eq": "F=H\\circ C^{-1},\\qquad C^*(F^*g_H)=H^*g_H",
    "answer": "Both paths take $(u,v)$ to $H(u,v)$. If $C^*g_C=H^*g_H$, invertibility on the patch implies $F^*g_H=g_C$. Global injectivity needs a separate argument."
  },
  "D3": {
    "name": "Changing the parameter",
    "arrows": [
      "J",
      "\\rho",
      "I",
      "c\\circ\\rho",
      "c",
      "M"
    ],
    "prompt": "Take an increasing diffeomorphism of parameter intervals. Why does speed change while length stays fixed?",
    "eq": "\\lVert(c\\circ\\rho)'(s)\\rVert=\\lVert c'(\\rho(s))\\rVert\\,\\rho'(s)",
    "answer": "Differentiate the two paths by the chain rule, then integrate and set $t=\\rho(s)$. For a decreasing reparametrization use the absolute value of the derivative and reverse the limits."
  },
  "D4": {
    "name": "Preserving distance",
    "arrows": [
      "M\\times M",
      "F\\times F",
      "N\\times N",
      "d_M",
      "d_N",
      "\\R"
    ],
    "prompt": "Suppose $F$ is a global Riemannian isometry between connected manifolds. Where is the inverse needed?",
    "eq": "d_N(Fp,Fq)=d_M(p,q)",
    "answer": "Push a joining curve forward and take the infimum to get $\\le$. Apply the same reasoning to $F^{-1}$ for $\\ge$. A local isometry may create shorter routes through the target."
  },
  "E1": {
    "name": "Derivative along a curve",
    "arrows": [
      "\\X(M)",
      "\\nabla_X",
      "\\X(M)",
      "\\rho",
      "\\rho",
      "\\Gamma(\\gamma^*TM)",
      "D/dt",
      "\\Gamma(\\gamma^*TM)"
    ],
    "prompt": "Let $\\gamma$ be an integral curve of $X$ and $\\rho(Y)=Y\\circ\\gamma$. What happens if you differentiate before restricting?",
    "eq": "\\frac{D}{dt}(Y\\circ\\gamma)=(\\nabla_XY)\\circ\\gamma",
    "answer": "Use $\\gamma'(t)=X(\\gamma(t))$ in the definition of the covariant derivative along a curve. This square concerns restricted fields. A general field along a curve may not extend to one global field."
  },
  "E2": {
    "name": "Tensoriality of torsion",
    "arrows": [
      "\\X(M)^2",
      "T",
      "\\X(M)",
      "\\mathrm{ev}_p^{\\times2}",
      "\\mathrm{ev}_p",
      "(T_pM)^2",
      "T_p",
      "T_pM"
    ],
    "prompt": "When can we evaluate the fields first and compute torsion using just the point values?",
    "eq": "T(X,Y)(p)=T_p\\big(X(p),Y(p)\\big)",
    "answer": "The derivatives of function coefficients in the two covariant derivatives cancel those in the bracket. Linearity over smooth functions in each slot lets the map factor through point evaluation."
  },
  "E3": {
    "name": "A Killing flow",
    "arrows": [
      "(T_pM)^2",
      "(d\\varphi_t)_p^{\\times 2}",
      "(T_qM)^2",
      "g_p",
      "g_q",
      "\\R"
    ],
    "prompt": "Set $q=\\varphi_t(p)$. What equality should hold at each time if $X$ generates local isometries?",
    "eq": "g_q(d\\varphi_t v,d\\varphi_t w)=g_p(v,w)",
    "answer": "On the diagonal $v=w$, differentiate at zero to obtain $2\\langle\\nabla_vX,v\\rangle=0$. Conversely use this condition at every point along the flow and polarize the preserved squared norm."
  },
  "E4": {
    "name": "Isometry and connection",
    "arrows": [
      "\\X(M)^2",
      "\\nabla^M",
      "\\X(M)",
      "F_*^{\\times2}",
      "F_*",
      "\\X(N)^2",
      "\\nabla^N",
      "\\X(N)"
    ],
    "prompt": "Let $F:M\\to N$ be an isometry. Why can you push the fields across before differentiating?",
    "eq": "F_*(\\nabla^M_XY)=\\nabla^N_{F_*X}(F_*Y)",
    "answer": "Transport the connection on $N$ back to $M$. The bracket is natural and $F$ preserves the metric. The transported connection is torsion-free and metric-compatible, so uniqueness applies."
  },
  "E5": {
    "name": "Transport in two stages",
    "arrows": [
      "T_{\\gamma(a)}M",
      "P_{a,b}",
      "T_{\\gamma(b)}M",
      "P_{a,c}",
      "P_{b,c}",
      "T_{\\gamma(c)}M"
    ],
    "prompt": "Take $a<b<c$ on the same curve. What makes transport over the two subintervals agree with transport over the whole interval?",
    "eq": "P_{b,c}\\circ P_{a,b}=P_{a,c}",
    "answer": "Both fields solve the parallel equation with the same value at $b$ on the second interval. Uniqueness gives equality. Choosing a different path between the endpoints may change the result."
  },
  "F1": {
    "name": "Lifting a geodesic",
    "arrows": [
      "I",
      "\\widetilde\\gamma",
      "\\widetilde M",
      "\\gamma",
      "\\pi",
      "M"
    ],
    "prompt": "Let $\\pi$ be a local isometry and $\\widetilde\\gamma$ a geodesic. What does the projected path satisfy?",
    "eq": "\\frac{D}{dt}\\gamma'=d\\pi\\left(\\frac{D}{dt}\\widetilde\\gamma'\\right)=0",
    "answer": "Use $\\gamma=\\pi\\circ\\widetilde\\gamma$ and invariance of the Levi-Civita connection on each patch. In particular, a straight line in the plane projects to a geodesic on the flat torus."
  },
  "F2": {
    "name": "Radial lines and geodesics",
    "arrows": [
      "I",
      "t\\mapsto tv",
      "\\mathcal D_p",
      "\\gamma_v",
      "\\exp_p",
      "M"
    ],
    "prompt": "Let $\\mathcal D_p\\subseteq T_pM$ be the domain of $\\exp_p$ and take $I$ with $tv\\in\\mathcal D_p$. What is the image of this radial line?",
    "eq": "\\exp_p(tv)=\\gamma_v(t)",
    "answer": "The curve $s\\mapsto\\gamma_v(ts)$ starts at $p$ with velocity $tv$ and solves the geodesic equation. By uniqueness it equals $\\gamma_{tv}(s)$. Evaluate at $s=1$."
  },
  "F3": {
    "name": "Restricting the exponential",
    "arrows": [
      "S_r(0)",
      "\\exp_p\\vert_{S_r}",
      "S_r(p)",
      "i",
      "j",
      "B_\\rho(0)",
      "\\exp_p",
      "M"
    ],
    "prompt": "Choose $0<r<\\rho$ below the injectivity radius, with $i$ and $j$ the inclusions. What does differentiating this square tell us about the angular direction?",
    "eq": "(d\\exp_p)_v\\circ di_v=dj_{\\exp_pv}\\circ d(\\exp_p\\vert_{S_r})_v",
    "answer": "The image of a sphere tangent vector stays tangent to the geodesic sphere. Gauss’s lemma then proves orthogonality to the radial velocity. The square alone does not establish a metric identity."
  },
  "F4": {
    "name": "Recovering the radius",
    "arrows": [
      "B_\\rho(0)",
      "\\exp_p",
      "B_\\rho(p)",
      "\\lVert\\cdot\\rVert",
      "d(p,\\cdot)",
      "\\R"
    ],
    "prompt": "Choose a sufficiently small normal ball. When does reading a norm before applying $\\exp_p$ give the true distance?",
    "eq": "d(p,\\exp_p v)=\\lVert v\\rVert",
    "answer": "The radial geodesic has length $\\lVert v\\rVert$. Gauss’s lemma gives the reverse inequality for every competitor. Beyond the minimizing interval, the radial path can be longer than the distance."
  },
  "G1": {
    "name": "Curvature under an isometry",
    "arrows": [
      "(T_pM)^3",
      "R^M_p",
      "T_pM",
      "(dF_p)^{\\times 3}",
      "dF_p",
      "(T_qN)^3",
      "R^N_q",
      "T_qN"
    ],
    "prompt": "Let $F:M\\to N$ be an isometry. Here $q=F(p)$, and $R_p$ sends $(v,w,z)$ to $R(v,w)z$. Where must $dF_p$ be applied?",
    "eq": "dF_p(R^M(v,w)z)=R^N(dF_pv,dF_pw)dF_pz",
    "answer": "Push each of the two second covariant derivatives and the bracket term across the isometry. The connection and the bracket are preserved. The left arrow acts separately on all three inputs."
  },
  "G2": {
    "name": "From a basis to a plane",
    "arrows": [
      "\\mathcal B_2(V)",
      "\\mathrm{span}",
      "G_2(V)",
      "\\kappa",
      "K",
      "\\R"
    ],
    "prompt": "For $V=T_pM$, let $\\mathcal B_2(V)$ consist of independent ordered pairs. Why does the curvature ratio $\\kappa$ descend to the Grassmannian?",
    "eq": "\\kappa(x,y)=\\frac{\\langle R(x,y)x,y\\rangle}{\\lVert x\\wedge y\\rVert^2}=K(\\operatorname{span}(x,y))",
    "answer": "Under a change of basis by $A\\in\\mathrm{GL}_2$, skew symmetry in each pair multiplies the numerator by $(\\det A)^2$. The squared wedge norm has the same factor. Cancel it."
  },
  "G3": {
    "name": "Tracing curvature",
    "arrows": [
      "\\mathcal R(V)",
      "\\mathrm{contr}_{24}",
      "S^2V^*",
      "\\mathrm{Scal}",
      "\\mathrm{tr}_g",
      "\\R"
    ],
    "prompt": "Take $V=T_pM$ with $n\\ge2$ and let $\\mathcal R(V)$ be the algebraic curvature tensors. Which scalar is obtained before normalization?",
    "eq": "\\mathrm{Scal}=\\mathrm{tr}_g Q=\\sum_{i,j}R_{ijij}=n(n-1)K(p)",
    "answer": "First contract the second and fourth slots in an orthonormal frame. Then trace the remaining pair. The direct arrow gives the same double sum. Divide by $n(n-1)$ for do Carmo’s average."
  },
  "H1": {
    "name": "Differentiating a variation",
    "arrows": [
      "I",
      "s\\mapsto tv(s)",
      "\\mathcal D_p",
      "s\\mapsto F(t,s)",
      "\\exp_p",
      "M"
    ],
    "prompt": "Fix $t$ and vary $s$ near zero with $tv(s)$ in the domain $\\mathcal D_p$ of $\\exp_p$. If $v(0)=v$ and $v^{\\prime}(0)=w$, which tangent vector does the upper path produce?",
    "eq": "J(t)=\\partial_s F(t,0)=(d\\exp_p)_{tv}(tw)",
    "answer": "The base point is fixed and the initial velocity varies. The derivative of $tv(s)$ is $tw$. Retaining $t$ gives $J(0)=0$ and $DJ/dt(0)=w$."
  },
  "H2": {
    "name": "Parametrizing a small circle",
    "arrows": [
      "S^1",
      "u\\mapsto ru",
      "B_\\rho(0)",
      "c_r",
      "\\exp_p",
      "M"
    ],
    "prompt": "For $0<r<\\rho$ in a normal ball, take $S^1$ to be the unit circle in $T_pM$. What quantity must you integrate to measure the image?",
    "eq": "L_r=\\int_0^{2\\pi}\\lVert(d\\exp_p)_{ru(\\theta)}(ru'(\\theta))\\rVert\\,d\\theta",
    "answer": "Differentiate $c_r(u(\\theta))=\\exp_p(ru(\\theta))$ in the angle. The resulting angular Jacobi field has length $r-K(p)r^3/6+o(r^3)$. Integration gives the factor $\\pi/3$."
  }
};
