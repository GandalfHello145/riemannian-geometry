const topics = {
  "A1": {
    "t": "Parametrizations",
    "f": "x_\\beta^{-1}\\circ x_\\alpha:x_\\alpha^{-1}(W)\\longrightarrow x_\\beta^{-1}(W)",
    "hw": [
      "I.1",
      "I.2",
      "I.3"
    ],
    "body": "Let $U_\\alpha\\subset\\R^n$ be open. A parametrization $x_\\alpha:U_\\alpha\\to M$ is an injective map in a differentiable structure. On an overlap $W=x_\\alpha(U_\\alpha)\\cap x_\\beta(U_\\beta)$, the sets $x_\\alpha^{-1}(W)$ and $x_\\beta^{-1}(W)$ must be open. The change of coordinates between them must be differentiable in both directions.",
    "oral": "Which parametrization do you apply first?",
    "answer": "Start with $u\\in x_\\alpha^{-1}(W)$. First form the point $p=x_\\alpha(u)$. Only then can $x_\\beta^{-1}$ recover its coordinates in the second system. The point has not moved."
  },
  "A2": {
    "t": "Differentiable manifolds",
    "f": "M=\\bigcup_\\alpha x_\\alpha(U_\\alpha)",
    "hw": [
      "I.1",
      "I.2",
      "I.4",
      "II.9",
      "III.5"
    ],
    "body": "A family as in A1 covering $M$ is an atlas. A maximal atlas defines its differentiable structure. Here differentiable means $C^\\infty$. A set $A\\subset M$ is open exactly when every $x_\\alpha^{-1}(A)$ is open. We assume $M$ is Hausdorff and second countable.",
    "oral": "Why does a compatible atlas have a unique maximal extension?",
    "answer": "Take all parametrizations compatible with the original atlas. Near any common point insert an original parametrization between two new ones. The resulting transition is a composition of differentiable maps. This family is maximal and must contain every compatible extension."
  },
  "A3": {
    "t": "Tangent spaces",
    "f": "\\alpha'(0)f=\\left.\\frac{d}{dt}(f\\circ\\alpha)\\right|_{t=0}",
    "hw": [
      "I.2",
      "I.5",
      "I.6"
    ],
    "body": "Let $\\alpha$ be a differentiable curve with $\\alpha(0)=p$. For a function $f$ differentiable near $p$, set $\\alpha'(0)f=(f\\circ\\alpha)'(0)$. These linear maps form $T_pM$. They satisfy the derivation rule $v(fh)=(vf)h(p)+f(p)(vh)$. In a parametrization $x(0)=p$, the $n$ coordinate velocities $(\\pa/\\pa x_i)_0$ form a basis.",
    "oral": "Why do two curves with equal coordinate velocities give the same derivation?",
    "answer": "In coordinates, $(f\\circ\\alpha)'(0)$ is the differential of $f\\circ x$ applied to $(x^{-1}\\circ\\alpha)'(0)$. Equal coordinate velocities thus give equal answers on every test function $f$."
  },
  "A4": {
    "t": "The differential",
    "f": "d\\varphi_p:T_pM\\to T_{\\varphi(p)}N",
    "hw": [
      "I.1",
      "I.6",
      "I.10",
      "II.2",
      "II.4"
    ],
    "body": "A map $\\varphi:M\\to N$ is differentiable if $y^{-1}\\circ\\varphi\\circ x$ is differentiable in local coordinates. For $v=\\alpha'(0)$ put $d\\varphi_p(v)=(\\varphi\\circ\\alpha)'(0)$. Thus $(d\\varphi_p v)f=v(f\\circ\\varphi)$. The same map is denoted by $\\varphi_{*p}$ in Week 4. Its matrix is the Jacobian of $y^{-1}\\circ\\varphi\\circ x$.",
    "oral": "Why is this independent of the curve representing $v$?",
    "answer": "If $\\alpha'(0)=\\beta'(0)$, they agree on every differentiable function near $p$. Apply this to $f\\circ\\varphi$ for each differentiable $f$ near $\\varphi(p)$. The image velocities agree on every such $f$."
  },
  "A5": {
    "t": "Embeddings",
    "f": "\\varphi:M\\hookrightarrow N",
    "hw": [
      "I.3",
      "I.9",
      "I.10"
    ],
    "body": "An immersion has injective differential at every point. It is an embedding if it is also a homeomorphism onto its image with the topology induced by $N$. The image is then a submanifold.",
    "oral": "Why does an injective immersion of a compact manifold suffice?",
    "answer": "The continuous bijection from a compact space onto its image in a Hausdorff space is a homeomorphism. The immersion assumption supplies injectivity of the differential."
  },
  "A6": {
    "t": "Orientation",
    "f": "\\det D(x_\\beta^{-1}\\circ x_\\alpha)>0",
    "hw": [
      "I.3",
      "I.4"
    ],
    "body": "An orientation is a consistent choice of positive bases in the tangent spaces. It is given by a covering family of parametrizations whose changes of coordinates have positive Jacobian determinant. On a regular surface in $\\R^3$ this is equivalent to a differentiable unit normal.",
    "oral": "What happens to the normal around a Möbius band?",
    "answer": "A continuous normal transported once around the middle circle returns with the opposite sign. A global unit normal would have to take both values at the same point."
  },
  "B1": {
    "t": "Vector fields",
    "f": "X(p)=\\sum_i a_i(p)\\,\\frac{\\pa}{\\pa x_i}",
    "hw": [
      "I.5",
      "I.6",
      "I.7",
      "II.11",
      "III.2"
    ],
    "body": "A field assigns $X(p)\\in T_pM$ with $X(p)=\\sum_i a_i(p)(\\pa/\\pa x_i)_p$ and differentiable $a_i$. It is a section of the tangent bundle $TM=\\coprod_{p\\in M} T_pM$ and acts by $(Xf)(p)=X(p)f$.",
    "oral": "How do the $a_i$ change under a change of coordinates?",
    "answer": "If $y_j$ are the new coordinate functions, the new coefficients are $Xy_j=\\sum_i a_i\\,\\pa y_j/\\pa x_i$. Thus the Jacobian of the coordinate change multiplies the coefficient column."
  },
  "B2": {
    "t": "Integral curves",
    "f": "\\alpha'(t)=X(\\alpha(t))",
    "hw": [
      "I.5",
      "I.7"
    ],
    "body": "The integral curve through $p$ solves $\\alpha'=X\\circ\\alpha$ with $\\alpha(0)=p$. Local existence and uniqueness give a maximal interval $I(p)$. The field is complete if every $I(p)=\\R$.",
    "oral": "What happens on the punctured plane for $X=\\pa/\\pa x$?",
    "answer": "The trajectory is $(x_0+t,y_0)$. For $y_0=0$ it meets the missing origin at $t=-x_0$. Its maximal interval is the component of $\\R\\setminus\\{-x_0\\}$ containing zero, so the field is incomplete."
  },
  "B3": {
    "t": "Local flows",
    "f": "\\varphi_{s+t}=\\varphi_s\\circ\\varphi_t",
    "hw": [
      "I.5",
      "I.6",
      "II.2",
      "II.3",
      "III.1",
      "III.2"
    ],
    "body": "The local flow $\\varphi_t(p)=\\varphi(t,p)$ of $X$ gives the value at time $t$ of the integral curve starting at $p$. Uniqueness gives $\\varphi_0=\\id$ and the flow law wherever defined. If $X(p)\\ne0$, one can choose coordinates in which $X=\\pa/\\pa x_1$ near $p$.",
    "oral": "How do you choose a slice transverse to $X(p)$?",
    "answer": "Choose a coordinate hyperplane through $p$ complementary to $X(p)$. Flow its points for time $t$. At $(0,p)$ the time derivative and slice directions form a basis, so the inverse function theorem applies."
  },
  "B4": {
    "t": "Lie brackets",
    "f": "[X,Y]f=X(Yf)-Y(Xf)",
    "hw": [
      "I.6",
      "I.7",
      "II.11",
      "III.3"
    ],
    "body": "The commutator $XY-YX$ is a vector field. It is the Lie derivative $\\Lie_XY$. It vanishes exactly when the local flows commute for small times.",
    "oral": "Why do second derivatives of $f$ cancel?",
    "answer": "In $X(Yf)-Y(Xf)$ the second-order terms are $\\sum_{i,j}a_i b_j(\\pa_i\\pa_j f-\\pa_j\\pa_i f)$. They vanish by equality of mixed partials. Only derivatives of the coefficients remain."
  },
  "C1": {
    "t": "Differential forms",
    "f": "\\omega\\in\\bigwedge^k(M)",
    "hw": [
      "I.8",
      "II.11"
    ],
    "body": "A $k$-form is a differentiable family of alternating $k$-linear forms on $T_pM$. The pullback $\\delta\\varphi(\\omega)$ inserts $d\\varphi_p v_i$ into $\\omega_{\\varphi(p)}$.",
    "oral": "Why are $dx_i$ dual to $\\pa/\\pa x_i$?",
    "answer": "By definition $dx_i(\\pa/\\pa x_j)=\\pa x_i/\\pa x_j=\\delta_{ij}$. This is precisely the dual basis relation."
  },
  "C2": {
    "t": "Exterior derivative",
    "f": "d:\\bigwedge^k(M)\\to\\bigwedge^{k+1}(M)",
    "hw": [
      "I.8",
      "II.11"
    ],
    "body": "The linear operator $d$ satisfies $df_p(v)=vf$, $d^2=0$ and $d(\\omega\\wedge\\eta)=d\\omega\\wedge\\eta+(-1)^k\\omega\\wedge d\\eta$ for a $k$-form $\\omega$. A form is closed if $d\\omega=0$ and exact if $\\omega=d\\eta$.",
    "oral": "Why is every exact form closed?",
    "answer": "If $\\omega=d\\eta$, applying $d$ again gives $d\\omega=d^2\\eta=0$."
  },
  "C3": {
    "t": "Distributions",
    "f": "\\Delta_p\\subset T_pM",
    "hw": [
      "I.7",
      "I.8",
      "II.11"
    ],
    "body": "A distribution $\\Delta$ of rank $k$ assigns a subspace $\\Delta_p\\subset T_pM$ to each point. Locally it has a basis of $k$ differentiable vector fields. An immersed submanifold $i:S\\to M$ is integral if $di_q(T_qS)=\\Delta_{i(q)}$ at every $q$.",
    "oral": "Where does the rank change in I.7?",
    "answer": "For I.7, $X$ vanishes on the $z$-axis and $Y$ vanishes on the unit circle in the plane $z=0$. Elsewhere they are nonzero and orthogonal, so the rank is two."
  },
  "C4": {
    "t": "Involutivity",
    "f": "X,Y\\in\\Delta\\implies[X,Y]\\in\\Delta",
    "hw": [
      "I.7",
      "I.8",
      "II.11"
    ],
    "body": "A distribution $\\Delta$ is involutive if the bracket of every pair of local fields taking values in $\\Delta$ also takes values in $\\Delta$. Equivalently, the ideal $J(\\Delta)$ of forms annihilating the distribution is closed under $d$. For a one-form $\\omega$ and fields $X,Y$ in its kernel, $d\\omega(X,Y)=-\\omega([X,Y])$.",
    "oral": "Why is testing brackets of a local basis enough?",
    "answer": "Expand in the local basis and use $[fX,gY]=fg[X,Y]+fX(g)Y-gY(f)X$. The last two terms already lie in the distribution."
  },
  "C5": {
    "t": "Frobenius theorem",
    "f": "\\text{involutive}\\iff\\text{completely integrable}",
    "hw": [
      "I.7",
      "I.8",
      "II.11"
    ],
    "body": "A rank-$k$ distribution is involutive if and only if it locally has a basis $\\pa/\\pa x_1,\\ldots,\\pa/\\pa x_k$ in suitable coordinates. Fix the remaining coordinates to obtain the local leaves.",
    "oral": "For $\\Delta=\\ker\\omega$ with $\\omega$ nowhere zero, why test $\\omega\\wedge d\\omega$?",
    "answer": "For $X,Y\\in\\ker\\omega$, choose $Z$ with $\\omega(Z)=1$. Then $(\\omega\\wedge d\\omega)(Z,X,Y)=d\\omega(X,Y)=-\\omega([X,Y])$. The vanishing test is exactly involutivity."
  },
  "D1": {
    "t": "Riemannian metrics",
    "f": "\\langle\\cdot,\\cdot\\rangle_p:T_pM\\times T_pM\\to\\R",
    "hw": [
      "I.9",
      "I.10",
      "II.1",
      "II.5",
      "II.8",
      "III.6"
    ],
    "body": "An inner product on each $T_pM$ defines a metric if $\\ip{X}{Y}$ is differentiable for differentiable fields. With $X_i=\\pa/\\pa x_i$ write $g_{ij}=\\ip{X_i}{X_j}$. An immersion induces a metric by pullback.",
    "oral": "Why is the induced metric positive definite?",
    "answer": "An immersion sends a nonzero vector to a nonzero vector. Its squared length in the target is positive, hence the pullback is positive definite."
  },
  "D2": {
    "t": "Isometries",
    "f": "\\ip{d\\varphi_p v}{d\\varphi_p w}=\\ip{v}{w}",
    "hw": [
      "I.9",
      "I.10",
      "II.3",
      "II.4",
      "II.5",
      "III.1",
      "III.2"
    ],
    "body": "A diffeomorphism $\\varphi:M\\to N$ is an isometry if $\\ip{d\\varphi_p v}{d\\varphi_p w}=\\ip{v}{w}$ for all $p,v,w$. A local isometry has this property on open neighbourhoods. An isometric embedding induces the given metric.",
    "oral": "Why is the catenoid locally isometric to the helicoid?",
    "answer": "Use $c(u,v)=(\\cosh v\\cos u,\\cosh v\\sin u,v)$ and $h(u,v)=(\\sinh v\\cos u,\\sinh v\\sin u,u)$. Both induce $\\cosh^2 v\\,(du^2+dv^2)$. Restrict to coordinate patches for an isometry."
  },
  "D3": {
    "t": "Length and volume",
    "f": "\\ell_a^b(c)=\\int_a^b \\lvert c'(t)\\rvert\\,dt",
    "hw": [
      "II.1",
      "II.7",
      "II.8",
      "III.7"
    ],
    "body": "A piecewise differentiable curve has length equal to the integral of its speed $\\lvert c'\\rvert=\\sqrt{\\ip{c'}{c'}}$. In positive coordinates the Riemannian volume form is $\\sqrt{\\det(g_{ij})}\\,dx_1\\wedge\\cdots\\wedge dx_n$.",
    "oral": "Why does the hyperbolic plane have $dS=y^{-2}dx\\,dy$?",
    "answer": "In the upper half-plane $(g_{ij})=y^{-2}I_2$. Thus $\\det(g_{ij})=y^{-4}$ and its positive square root is $y^{-2}$."
  },
  "D4": {
    "t": "Distance and completeness",
    "f": "d(p,q)=\\inf_{c:p\\to q}\\ell(c)",
    "hw": [
      "II.1",
      "II.8"
    ],
    "body": "For connected $M$, $d(p,q)$ is the infimum of lengths of piecewise differentiable curves from $p$ to $q$. Completeness means every Cauchy sequence converges in $M$. By Hopf–Rinow this is equivalent to all maximal geodesics being defined on $\\R$.",
    "oral": "Can a curve reach a missing boundary in finite length?",
    "answer": "Yes. On $(0,1)$ with metric $dx^2$ the curve $c(t)=1/2-t$ approaches zero in length $1/2$. Points along this curve give a Cauchy sequence with no limit in the manifold."
  },
  "E1": {
    "t": "Affine connections",
    "f": "\\nabla:\\X(M)\\times\\X(M)\\to\\X(M)",
    "hw": [
      "II.2",
      "II.4",
      "II.5",
      "II.8",
      "III.3"
    ],
    "body": "On vector fields, $\\nabla_XY$ is $\\R$-bilinear, linear over functions in $X$, with $\\nabla_X(fY)=(Xf)Y+f\\nabla_XY$. The Christoffel symbols are defined by $\\nabla_{X_i}X_j=\\sum_k\\Gamma^k_{ij}X_k$.",
    "oral": "What is $\\nabla_{fX}Y$?",
    "answer": "$\\nabla_{fX}Y=f\\nabla_XY$ because the first slot is linear over functions. The term $X(f)Y$ arises only when differentiating $fY$ in the second slot."
  },
  "E2": {
    "t": "Torsion",
    "f": "T(X,Y)=\\nabla_XY-\\nabla_YX-[X,Y]",
    "hw": [
      "II.2",
      "II.4",
      "III.3"
    ],
    "body": "Torsion is tensorial in both arguments. A connection is symmetric if $T=0$, that is, $\\nabla_XY-\\nabla_YX=[X,Y]$. In a coordinate basis this says $\\Gamma^k_{ij}=\\Gamma^k_{ji}$.",
    "oral": "Which terms cancel in $T(fX,Y)$?",
    "answer": "Both $\\nabla_Y(fX)$ and $[fX,Y]$ contribute derivatives of $f$. In the torsion their terms are $-Y(f)X$ and $+Y(f)X$, leaving $fT(X,Y)$."
  },
  "E3": {
    "t": "Killing fields",
    "f": "\\ip{\\nabla_Y X}{Y}=0\\quad\\text{for all }Y",
    "hw": [
      "II.2",
      "II.3",
      "III.1",
      "III.2"
    ],
    "body": "A Killing field $X$ generates local isometries $\\varphi_t$. For the Levi-Civita connection this is equivalent to $\\ip{\\nabla_Y X}{Z}+\\ip{\\nabla_Z X}{Y}=0$ for all $Y,Z$.",
    "oral": "How does the case $Z=Y$ imply the identity?",
    "answer": "Put $B(Y,Z)=\\ip{\\nabla_YX}{Z}$. Expanding $B(Y+Z,Y+Z)=0$ and subtracting the two diagonal identities gives $B(Y,Z)+B(Z,Y)=0$."
  },
  "E4": {
    "t": "Levi-Civita connection",
    "f": "T=0,\\qquad\\nabla\\langle\\cdot,\\cdot\\rangle=0",
    "hw": [
      "II.2",
      "II.4",
      "II.5",
      "II.10",
      "III.1",
      "III.3"
    ],
    "body": "The Riemannian connection is the unique symmetric connection compatible with the metric. Compatibility means $X\\ip{Y}{Z}=\\ip{\\nabla_XY}{Z}+\\ip{Y}{\\nabla_X Z}$. Cyclic permutations and symmetry determine $\\nabla$ uniquely.",
    "oral": "Why does an isometry preserve this connection?",
    "answer": "Transport the connection by the isometry. The transported connection is still symmetric since brackets are natural and still compatible because the metric is preserved. Uniqueness identifies it with the original one."
  },
  "E5": {
    "t": "Parallel transport",
    "f": "\\frac{DV}{dt}=\\nabla_{\\gamma'}V=0",
    "hw": [
      "III.6",
      "III.7"
    ],
    "body": "Along $\\gamma$, solve $DV/dt=\\nabla_{\\gamma'}V=0$ with $V(a)=v$. This parallel field defines transport $v\\mapsto V(b)$ from $T_{\\gamma(a)}M$ to $T_{\\gamma(b)}M$. Compatibility preserves inner products.",
    "oral": "What happens on a constant curve?",
    "answer": "The base point is fixed and $DV/dt$ is ordinary differentiation in $T_pM$. The unique parallel field with initial value $v$ is the constant field $v$."
  },
  "F1": {
    "t": "Geodesics",
    "f": "\\frac{D}{dt}\\gamma'(t)=0",
    "hw": [
      "II.1",
      "II.6",
      "II.7",
      "II.8",
      "III.6",
      "III.7"
    ],
    "body": "A geodesic has parallel velocity. In coordinates, $x_k''+\\sum_{i,j}\\Gamma^k_{ij}x_i'x_j'=0$. The initial data $(p,v)$ determine a unique maximal geodesic $\\gamma(t,p,v)$. Its speed is constant for the Riemannian connection.",
    "oral": "Why does $\\gamma(t)=(0,e^t)$ have hyperbolic speed one?",
    "answer": "Here $\\gamma'=(0,e^t)$ and $y=e^t$. Thus $\\lvert\\gamma'\\rvert^2=e^{-2t}(0+e^{2t})=1$. Constant speed alone does not prove the geodesic equation."
  },
  "F2": {
    "t": "Exponential map",
    "f": "\\exp_p v=\\gamma(1,p,v)",
    "hw": [
      "III.7"
    ],
    "body": "For $v$ whose geodesic exists up to time $1$, set $\\exp_p v=\\gamma(1,p,v)$. Rescaling time gives $\\exp_p(tv)=\\gamma(t,p,v)$, so $(d\\exp_p)_0v=v$. The local inverse gives normal coordinates after choosing an orthonormal basis.",
    "oral": "Where is the inverse function theorem used?",
    "answer": "The velocity at $0$ of $t\\mapsto\\exp_p(tv)$ is $v$, so $(d\\exp_p)_0$ is the identity. The inverse function theorem gives a diffeomorphism of neighbourhoods of $0$ and $p$."
  },
  "F3": {
    "t": "Gauss lemma",
    "f": "\\ip{(d\\exp_p)_v v}{(d\\exp_p)_v w}=\\ip{v}{w}",
    "hw": [
      "III.7"
    ],
    "body": "Identify $T_v(T_pM)$ with $T_pM$. Then $\\ip{(d\\exp_p)_v v}{(d\\exp_p)_v w}=\\ip{v}{w}$. Thus radial geodesics meet geodesic spheres orthogonally in a normal ball.",
    "oral": "Why must one vector be radial?",
    "answer": "The Gauss lemma concerns the radial direction. On a unit sphere a transverse unit vector at radius $0<r<\\pi$ in $T_pM$ is scaled by $\\sin r/r$ under $d\\exp_p$, so arbitrary inner products need not be preserved."
  },
  "F4": {
    "t": "Local minimality",
    "f": "d(p,\\exp_p v)=\\lvert v\\rvert\\quad\\text{locally}",
    "hw": [
      "II.1",
      "III.7"
    ],
    "body": "For $v$ sufficiently small we have $d(p,\\exp_p v)=\\lvert v\\rvert$. Radial geodesics minimize because the Gauss lemma gives $\\lvert c'\\rvert\\ge\\lvert r'\\rvert$ for a competing curve with radial coordinate $r$ inside the ball.",
    "oral": "When does a great circle stop minimizing?",
    "answer": "On a unit sphere a great-circle arc of length $\\pi$ still minimizes, with many choices to the antipode. Any longer arc from that starting point has a shorter competitor."
  },
  "G1": {
    "t": "Curvature tensor",
    "f": "R(X,Y)Z=\\nabla_Y\\nabla_XZ-\\nabla_X\\nabla_YZ+\\nabla_{[X,Y]}Z",
    "hw": [
      "II.6",
      "II.9",
      "II.10",
      "III.4",
      "III.5"
    ],
    "body": "Use do Carmo’s convention below. For the Riemannian connection, the tensor $(X,Y,Z,W)=\\ip{R(X,Y)Z}{W}$ is skew in each pair and symmetric under pair interchange. The cyclic sum of $R(X,Y)Z$ over $X,Y,Z$ vanishes by the first Bianchi identity.",
    "oral": "How is the cyclic identity used in III.4?",
    "answer": "Expand $R(X,Y)Z+R(Y,Z)X+R(Z,X)Y$. In the model from III.4, symmetry of the inner product makes the coefficients of $X$, $Y$ and $Z$ cancel separately."
  },
  "G2": {
    "t": "Sectional curvature",
    "f": "K(\\sigma)=\\frac{(x,y,x,y)}{\\lvert x\\wedge y\\rvert^2}",
    "hw": [
      "II.6",
      "II.8",
      "II.9",
      "II.10",
      "III.4",
      "III.7"
    ],
    "body": "For a basis $x,y$ of the plane $\\sigma$, divide $\\ip{R(x,y)x}{y}$ by $\\lvert x\\wedge y\\rvert^2=\\lvert x\\rvert^2\\lvert y\\rvert^2-\\ip{x}{y}^2$. The quotient is independent of the basis. On a surface $K(p)$ is the Gaussian curvature.",
    "oral": "What value follows for an orthonormal pair in III.4?",
    "answer": "Take $Z=X$ and $W=Y$ for orthonormal $X,Y$. The numerator is $c(0-1)=-c$ and the denominator is one. The order of the four slots matters."
  },
  "G3": {
    "t": "Ricci and scalar curvature",
    "f": "\\Ric_p(x)=\\frac{Q(x,x)}{n-1},\\quad K(p)=\\frac{\\tr Q}{n(n-1)}",
    "hw": [
      "II.9",
      "III.5"
    ],
    "body": "For an orthonormal basis $z_i$, put $Q(x,y)=\\sum_i(x,z_i,y,z_i)$. This is the trace in III.5. For $n\\ge2$ and $\\lvert x\\rvert=1$, do Carmo uses $\\Ric_p(x)=Q(x,x)/(n-1)$ and $K(p)=\\sum_i\\Ric_p(z_i)/n$. The Einstein condition is $Q=c\\langle\\cdot,\\cdot\\rangle$.",
    "oral": "What do both averages give in constant curvature?",
    "answer": "If all sectional curvatures are $\\kappa$, the trace for a unit vector has $n-1$ contributions of $\\kappa$ and one zero. Thus both $\\Ric_p(x)$ and the normalized scalar $K(p)$ are $\\kappa$."
  },
  "H1": {
    "t": "Jacobi fields",
    "f": "\\frac{D^2J}{dt^2}+R(\\gamma',J)\\gamma'=0",
    "hw": [
      "III.7"
    ],
    "body": "A Jacobi field $J$ along a geodesic $\\gamma$ satisfies the equation below. For a variation $f(t,s)$ through geodesics with $f(t,0)=\\gamma(t)$, the field $J(t)=(\\pa f/\\pa s)(t,0)$ measures first-order separation.",
    "oral": "Why is $J(0)=0$ when all geodesics start at $p$?",
    "answer": "If $f(0,s)=p$ for all $s$, differentiating this constant map in $s$ gives $J(0)=0$."
  },
  "H2": {
    "t": "Geodesic circles",
    "f": "L_r=2\\pi r-\\frac{\\pi}{3}K(p)r^3+o(r^3)",
    "hw": [
      "III.7"
    ],
    "body": "On a surface, $\\exp_p(S_r(0))$ is a geodesic circle for sufficiently small $r>0$. Its length $L_r$ is the integral of the norm of the angular Jacobi field. The first correction to the Euclidean circumference measures Gaussian curvature.",
    "oral": "How does the coefficient of $r^3$ determine $K(p)$?",
    "answer": "Compare $L_r=2\\pi r+Cr^3+o(r^3)$ with the Jacobi expansion. Then $K(p)=-3C/\\pi$. A negative cubic coefficient means positive curvature."
  }
};
