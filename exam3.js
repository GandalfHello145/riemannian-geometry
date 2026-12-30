const exam3 = {
  "III.1": {
    "steps": [
      [
        "Turn a vector into a variation",
        "Let $\\varphi_t$ be the local flow of $X$. Choose any $p\\in M$ and $Y\\in T_pM$. In a chart, take a curve $c(s)$ with $c(0)=p$ and $c'(0)=Y$. For small $s,t$ put",
        "$$F(t,s)=\\varphi_t(c(s)),\\qquad \\gamma(t)=F(t,0).$$",
        "The chain rule gives the velocity in each parameter direction.",
        "$$\\begin{aligned}\n F_t(t,s)&=X(F(t,s)),\\\\\n V(t):=F_s(t,0)&=(d\\varphi_t)_pY,\\qquad V(0)=Y.\n\\end{aligned}$$",
        "Thus the norm to monitor is the norm of $V(t)$ at the moving point $\\gamma(t)$."
      ],
      [
        "Use symmetry to exchange derivatives",
        "For coordinates $F^k$, covariant differentiation along the two parameter curves gives",
        "$$\\begin{aligned}\n(D_tF_s)^k&=\\partial_t\\partial_sF^k+\\sum_{i,j}\\Gamma^k_{ij}(F)F_t^iF_s^j,\\\\\n(D_sF_t)^k&=\\partial_s\\partial_tF^k+\\sum_{i,j}\\Gamma^k_{ij}(F)F_s^iF_t^j.\n\\end{aligned}$$",
        "Mixed partials agree. Exchange $i$ and $j$ in the second sum and use $\\Gamma^k_{ij}=\\Gamma^k_{ji}$, the torsion-free condition in coordinates. At $s=0$ we obtain",
        "$$D_tV=(D_sF_t)(t,0)=D_s(X\\circ F)(t,0)=\\nabla_{V(t)}X.$$"
      ],
      [
        "Differentiate the squared length",
        "Metric compatibility is exactly the product rule for this inner product. Consequently",
        "$$\\begin{aligned}\n\\frac{d}{dt}|V|^2\n &=\\ip{D_tV}{V}+\\ip{V}{D_tV}\\\\\n &=2\\ip{\\nabla_VX}{V}.\n\\end{aligned}$$",
        "If the flow consists of local isometries, $|V(t)|^2=|Y|^2$. Evaluating its zero derivative at $t=0$ gives $\\ip{\\nabla_YX}{Y}=0$. The choice of $p,Y$ was arbitrary."
      ],
      [
        "Recover the metric from the lengths",
        "Conversely, assume the condition for every tangent vector at every point. It applies to $V(t)$ for each $t$. Integrating the previous identity gives $|(d\\varphi_t)_pY|^2=|Y|^2$. Write $A=(d\\varphi_t)_p$. By linearity and polarization,",
        "$$\\begin{aligned}\n2\\ip{AY}{AZ}\n &=|A(Y+Z)|^2-|AY|^2-|AZ|^2\\\\\n &=|Y+Z|^2-|Y|^2-|Z|^2\\\\\n &=2\\ip{Y}{Z}.\n\\end{aligned}$$",
        "The flow law gives $\\varphi_{-t}$ as the local inverse. Therefore each $\\varphi_t$ is a local isometry and $X$ is Killing."
      ]
    ],
    "check": "Symmetry exchanges the two derivatives. Metric compatibility differentiates the squared length. The converse needs the hypothesis along the entire flow curve."
  },
  "III.2": {
    "steps": [
      [
        "Identify the two motions",
        "In $\\mathbb H=\\{x+iy:y>0\\}$ the metric is $g=y^{-2}(dx^2+dy^2)$. The point $i$ has coordinates $(0,1)$. Two natural motions of this point are $i+t$ and $e^ti$. To prove their velocity fields are Killing, construct the motions on all of $\\mathbb H$."
      ],
      [
        "Translate horizontally",
        "Under the action $z\\mapsto(az+b)/(cz+d)$, take",
        "$$A_t=\\begin{pmatrix}1&t\\\\0&1\\end{pmatrix},\\qquad F_t(z)=z+t.$$",
        "Here $\\det A_t=1$, $A_0=I$, and",
        "$$A_tA_s=\\begin{pmatrix}1&s+t\\\\0&1\\end{pmatrix}=A_{t+s}.$$",
        "Since $(x',y')=(x+t,y)$, the differentials at fixed $t$ are $dx'=dx$, $dy'=dy$. Hence",
        "$$F_t^*g=\\frac{[d(x+t)]^2+dy^2}{y^2}=g.$$",
        "Differentiating $F_t(x,y)=(x+t,y)$ in $t$ at zero gives $X=\\partial_x$. In particular $X(i)=\\partial_x|_i$."
      ],
      [
        "Dilate about the origin",
        "Choose the diagonal matrix",
        "$$B_t=\\begin{pmatrix}e^{t/2}&0\\\\0&e^{-t/2}\\end{pmatrix}.$$",
        "The determinant is $e^{t/2}e^{-t/2}=1$, $B_0=I$, and multiplication adds the exponents, so $B_tB_s=B_{t+s}$. Its action is",
        "$$G_t(z)=\\frac{e^{t/2}z}{e^{-t/2}}=e^tz.$$",
        "The new height $e^ty$ stays positive. For fixed $t$ both coordinate differentials scale by $e^t$, giving",
        "$$G_t^*g=\\frac{e^{2t}dx^2+e^{2t}dy^2}{e^{2t}y^2}=g.$$"
      ],
      [
        "Read off the second generator",
        "Differentiate both components before substituting the point.",
        "$$\\begin{aligned}\nY(x,y)&=\\left.\\frac{d}{dt}\\right|_{0}(e^tx,e^ty)\\\\\n&=x\\partial_x+y\\partial_y,\\\\\nY(i)&=0\\partial_x|_i+1\\partial_y|_i=\\partial_y|_i.\n\\end{aligned}$$",
        "Both families have inverses at parameter $-t$. The group law implies $\\partial_tG_t(z)=Y(G_t(z))$ and likewise for $F_t,X$. Their flows preserve $g$, proving that both generators are Killing."
      ]
    ],
    "check": "Vertical translation changes the denominator of the metric. Dilation moves $i$ vertically while scaling the numerator and denominator by the same factor."
  },
  "III.3": {
    "steps": [
      [
        "Expand the bracket on a test function",
        "Let $\\nabla$ be an arbitrary affine connection. For smooth vector fields define",
        "$$T(X,Y)=\\nabla_XY-\\nabla_YX-[X,Y].$$",
        "For $f,h\\in C^\\infty(M)$ use the commutator of derivations and the product rule.",
        "$$\\begin{aligned}\n[fX,Y]h&=fX(Yh)-Y(fXh)\\\\\n&=f[X,Y]h-(Yf)Xh,\\\\\n[X,fY]h&=X(fYh)-fY(Xh)\\\\\n&=f[X,Y]h+(Xf)Yh.\n\\end{aligned}$$",
        "These equations hold for every $h$, so they identify the vector fields in both brackets."
      ],
      [
        "Cancel the derivative in the first slot",
        "The connection is linear over functions in the direction and satisfies the Leibniz rule in the field being differentiated. Thus",
        "$$\\begin{aligned}\nT(fX,Y)\n &=\\nabla_{fX}Y-\\nabla_Y(fX)-[fX,Y]\\\\\n &=f\\nabla_XY-(Yf)X-f\\nabla_YX\\\\\n &\\quad-f[X,Y]+(Yf)X\\\\\n &=fT(X,Y).\n\\end{aligned}$$",
        "The minus sign in front of the bracket produces the positive $(Yf)X$."
      ],
      [
        "Cancel the derivative in the second slot",
        "The other bracket carries the opposite derivative term.",
        "$$\\begin{aligned}\nT(X,fY)\n &=\\nabla_X(fY)-\\nabla_{fY}X-[X,fY]\\\\\n &=(Xf)Y+f\\nabla_XY-f\\nabla_YX\\\\\n &\\quad-f[X,Y]-(Xf)Y\\\\\n &=fT(X,Y).\n\\end{aligned}$$",
        "Additivity follows from the additivity of the connection and bracket, so $T$ is bilinear over smooth functions."
      ],
      [
        "Pass from vector fields to vectors",
        "Choose a local frame $E_1,\\ldots,E_n$ and write $X=\\sum_i a_iE_i$, $Y=\\sum_j b_jE_j$. Apply the two identities before evaluating at $p$.",
        "$$T(X,Y)(p)=\\sum_{i,j}a_i(p)b_j(p)\\,T(E_i,E_j)(p).$$",
        "The coefficients at $p$ are determined uniquely by $X(p)$ and $Y(p)$. Any two extensions of the same tangent vectors therefore give the same answer. The coefficients of $T(E_i,E_j)$ are smooth, proving that $T$ is a smooth tensor of type $(1,2)$. In a coordinate frame $[\\partial_i,\\partial_j]=0$, so $T^k{}_{ij}=\\Gamma^k_{ij}-\\Gamma^k_{ji}$."
      ]
    ],
    "check": "Only the complete combination is linear over functions in both slots. Assuming a Levi-Civita connection at the start would prove only the special case $T=0$."
  },
  "III.4": {
    "steps": [
      [
        "Fix the four slots",
        "At a fixed point write $g_{UV}=\\ip{U}{V}$ and",
        "$$\\begin{aligned}\nA(X,Y,Z,W)&=\\ip{R(X,Y)Z}{W}\\\\\n&=c(g_{XW}g_{YZ}-g_{YW}g_{XZ}).\n\\end{aligned}$$",
        "Each vector occurs once in each product, so the expression is multilinear. All identities below use $g_{UV}=g_{VU}$."
      ],
      [
        "Reverse each pair separately",
        "Exchanging the first two slots reverses the order of the products.",
        "$$\\begin{aligned}\nA(Y,X,Z,W)&=c(g_{YW}g_{XZ}-g_{XW}g_{YZ})\\\\\n&=-A(X,Y,Z,W).\n\\end{aligned}$$",
        "Exchanging the last two slots reverses them after reordering scalar factors.",
        "$$\\begin{aligned}\nA(X,Y,W,Z)&=c(g_{XZ}g_{YW}-g_{YZ}g_{XW})\\\\\n&=-A(X,Y,Z,W).\n\\end{aligned}$$"
      ],
      [
        "Exchange the two pairs",
        "This operation keeps the order inside each pair.",
        "$$\\begin{aligned}\nA(Z,W,X,Y)&=c(g_{ZY}g_{WX}-g_{WY}g_{ZX})\\\\\n &=c(g_{YZ}g_{XW}-g_{YW}g_{XZ})\\\\\n &=A(X,Y,Z,W).\n\\end{aligned}$$"
      ],
      [
        "Prove the cyclic identity",
        "Keep $W$ fixed and cycle $X,Y,Z$. Write each summand on its own line.",
        "$$\\begin{aligned}\nA(X,Y,Z,W)&=c(g_{XW}g_{YZ}-g_{YW}g_{XZ}),\\\\\nA(Y,Z,X,W)&=c(g_{YW}g_{ZX}-g_{ZW}g_{YX}),\\\\\nA(Z,X,Y,W)&=c(g_{ZW}g_{XY}-g_{XW}g_{ZY}).\n\\end{aligned}$$",
        "The coefficients of $cg_{XW}$, $cg_{YW}$ and $cg_{ZW}$ in their sum are $g_{YZ}-g_{ZY}$, $g_{ZX}-g_{XZ}$ and $g_{XY}-g_{YX}$. All vanish. Since $W$ is arbitrary and the metric is nondegenerate, the resulting vector identity is",
        "$$R(X,Y)Z+R(Y,Z)X+R(Z,X)Y=0.$$"
      ],
      [
        "Compute the sectional curvature",
        "For independent $X,Y$, the squared area $D=|X|^2|Y|^2-\\ip{X}{Y}^2$ is positive. In do Carmo’s order the third slot is $X$.",
        "$$\\begin{aligned}\nA(X,Y,X,Y)&=c(g_{XY}g_{YX}-g_{YY}g_{XX})\\\\\n&=-cD,\\\\\nK(\\operatorname{span}\\{X,Y\\})&=\\frac{-cD}{D}=-c.\n\\end{aligned}$$"
      ]
    ],
    "check": "For orthonormal $X,Y$, the check is $c(0-1)=-c$. Reversing just the last pair changes the sign."
  },
  "III.5": {
    "steps": [
      [
        "Prove symmetry of the trace",
        "For fixed $p$, the trace of $Z\\mapsto R(X,Z)Y$ can be computed in any orthonormal basis $Z_1,\\ldots,Z_d$ of $T_pM$. Use pair interchange on each term.",
        "$$\\begin{aligned}\nQ(X,Y)&=\\sum_{\\alpha=1}^d(X,Z_\\alpha,Y,Z_\\alpha)\\\\\n &=\\sum_{\\alpha=1}^d(Y,Z_\\alpha,X,Z_\\alpha)=Q(Y,X).\n\\end{aligned}$$",
        "Multilinearity of curvature also makes $Q$ bilinear. Thus a computation on $X=Y$ will suffice by polarization."
      ],
      [
        "Insert the Grassmannian formula",
        "Put $m=n-2$. At the standard plane, tangent vectors are real $2\\times m$ matrices with $\\ip{X}{Z}=\\tr(XZ^t)=\\sum_{i,j}X_{ij}Z_{ij}$. By II.9,",
        "$$\\begin{aligned}\nR(X,Z)X&=-(XZ^t-ZX^t)X+X(X^tZ-Z^tX)\\\\\n&=ZX^tX+XX^tZ-2XZ^tX.\n\\end{aligned}$$",
        "The $2m$ matrix units $E_{ij}$ form an orthonormal basis. Pairing any $A$ with $E_{ij}$ returns the entry $A_{ij}$."
      ],
      [
        "Calculate one diagonal entry of the operator",
        "Fix $1\\le i\\le2$, $1\\le j\\le m$. The first two products give",
        "$$\\begin{aligned}\n(E_{ij}X^tX)_{ij}&=(X^tX)_{jj}=\\sum_{a=1}^2X_{aj}^2,\\\\\n(XX^tE_{ij})_{ij}&=(XX^t)_{ii}=\\sum_{b=1}^m X_{ib}^2.\n\\end{aligned}$$",
        "For the mixed product $(E_{ij}^t)_{ba}=\\delta_{bj}\\delta_{ai}$. Consequently",
        "$$\\begin{aligned}\n(XE_{ij}^tX)_{ij}\n &=\\sum_{b=1}^m\\sum_{a=1}^2 X_{ib}\\delta_{bj}\\delta_{ai}X_{aj}\\\\\n &=X_{ij}X_{ij}=X_{ij}^2.\n\\end{aligned}$$"
      ],
      [
        "Sum over the orthonormal basis",
        "Write $\\|X\\|^2=\\sum_{i,j}X_{ij}^2$. Each column norm occurs for two choices of $i$, and each row norm for $m$ choices of $j$. Thus",
        "$$\\begin{aligned}\nQ(X,X)&=\\sum_{i=1}^2\\sum_{j=1}^m\\ip{R(X,E_{ij})X}{E_{ij}}\\\\\n &=2\\sum_j(X^tX)_{jj}+m\\sum_i(XX^t)_{ii}-2\\sum_{i,j}X_{ij}^2\\\\\n &=(2+m-2)\\|X\\|^2=m\\|X\\|^2.\n\\end{aligned}$$"
      ],
      [
        "Polarize and extend to every plane",
        "Use symmetry in the first equality.",
        "$$\\begin{aligned}\n2Q(X,Y)&=Q(X+Y,X+Y)-Q(X,X)-Q(Y,Y)\\\\\n &=m\\big(\\|X+Y\\|^2-\\|X\\|^2-\\|Y\\|^2\\big)\\\\\n &=2m\\ip{X}{Y}.\n\\end{aligned}$$",
        "Every two-plane has an orthonormal basis that extends to one of $\\R^n$. An orthogonal change of basis therefore carries the standard plane to any chosen plane. It preserves the trace metric, which measures maps between the plane and its orthogonal complement in orthonormal frames. Isometries preserve curvature and the orthonormal trace. This proves $Q=(n-2)g$ everywhere, so $c=n-2$."
      ]
    ],
    "check": "The exercise asks for the unnormalized trace. Since $d=2m$, do Carmo’s directional Ricci curvature for a unit vector is $m/(2m-1)=(n-2)/(2n-5)$."
  },
  "III.6": {
    "steps": [
      [
        "Differentiate the rescaled velocity",
        "Let $\\gamma$ be an affinely parametrized geodesic on an interval. The geodesic equation and the product rule give",
        "$$\\begin{aligned}\nD_t(f\\gamma')&=f'\\gamma'+fD_t\\gamma'=f'\\gamma',\\\\\n\\frac{d}{dt}|\\gamma'|^2&=2\\ip{D_t\\gamma'}{\\gamma'}=0.\n\\end{aligned}$$",
        "A nonconstant geodesic therefore has positive speed everywhere. The field is parallel exactly when $f'=0$, equivalently when $f$ is constant. Along a constant geodesic the field vanishes for every differentiable $f$."
      ],
      [
        "Lift the flat geodesic",
        "The projection $\\pi:\\R^2\\to\\R^2/\\mathbb Z^2$ is a local isometry for the flat metric. The lifted geodesic has $x''=y''=0$, so integrating twice gives",
        "$$\\gamma(t)=\\pi(p+t(a,b)).$$",
        "Assume $(a,b)\\ne(0,0)$. Translating the parameter by $T>0$ adds $T(a,b)$ to the lift. The two projections agree precisely when",
        "$$Ta\\in\\mathbb Z,\\qquad Tb\\in\\mathbb Z.$$"
      ],
      [
        "Identify closed geodesics and their periods",
        "If $a=0$, the least period is $1/|b|$. If $a\\ne0$ and $T$ is a period, then $b/a=(Tb)/(Ta)$ is rational. Conversely write $b/a=k/\\ell$ in lowest terms with $\\ell>0$. Then",
        "$$T=\\frac{\\ell}{|a|},\\qquad T(a,b)=\\operatorname{sgn}(a)(\\ell,k).$$",
        "Indeed, any possible integer $Ta$ must satisfy $(Ta)k/\\ell\\in\\mathbb Z$. Coprimality forces $\\ell$ to divide $Ta$, proving minimality. The induced map from $\\R/T\\mathbb Z$ is an injective immersion of a compact circle, hence an embedding."
      ],
      [
        "Prove density for irrational slope",
        "Let $\\alpha=b/a$ be irrational. An equality $\\gamma(s)=\\gamma(t)$ with $s\\ne t$ would give period $|s-t|$, so the curve is injective. For a chosen horizontal coordinate $x_0$ the lift crosses $x=x_0+j$ at times",
        "$$t_j=\\frac{x_0-p_1+j}{a},\\qquad j\\in\\mathbb Z.$$",
        "The corresponding heights modulo one are $p_2+\\alpha(x_0-p_1)+j\\alpha$. To prove density, divide $[0,1)$ into $N$ equal intervals. Two of the $N+1$ fractional parts of $0,\\alpha,\\ldots,N\\alpha$ lie in the same interval. Subtract them in increasing order of fractional part to obtain",
        "$$0<\\delta=q\\alpha-h<1/N,\\qquad q,h\\in\\mathbb Z.$$",
        "The points $0,\\delta,\\ldots,\\lfloor1/\\delta\\rfloor\\delta$ leave gaps of size at most $\\delta$ on the circle. Each is an integer multiple of $\\alpha$ modulo one. Since $N$ is arbitrary, the heights are dense on every vertical circle. Thus the geodesic is dense on the torus."
      ],
      [
        "Distinguish the immersed line from an embedding",
        "As $N\\to\\infty$ the nonzero steps $q_N\\alpha-h_N$ above tend to zero. A bounded set of nonzero integers $q_N$ would leave a positive minimum distance to an integer, by irrationality. Hence $|q_N|\\to\\infty$. At times $s_N=q_N/a$,",
        "$$\\gamma(s_N)=\\pi\\big(p+(q_N,q_N\\alpha)\\big)\\longrightarrow\\pi(p).$$",
        "Yet $s_N$ does not tend to $0$. The inverse from the image with its subspace topology to $\\R$ is discontinuous. This is a dense immersed line."
      ],
      [
        "Produce a geodesic whose lift bends",
        "Choose the periodic function $u(x,y)=\\sin(2\\pi y)$. The metric $\\widetilde g=e^{2u}(dx^2+dy^2)$ descends to the torus. It has $\\widetilde g_{xy}=0$, so the Christoffel formula yields",
        "$$\\begin{aligned}\n\\widetilde\\Gamma^y_{xx}\n &=-\\tfrac12\\widetilde g^{yy}\\partial_y\\widetilde g_{xx}\\\\\n &=-\\tfrac12 e^{-2u}(2e^{2u}u_y)\\\\\n &=-2\\pi\\cos(2\\pi y).\n\\end{aligned}$$",
        "Start a geodesic at $(0,0)$ with velocity $(1,0)$. Terms containing $y'(0)$ vanish in the second geodesic equation. Hence",
        "$$y''(0)=-\\widetilde\\Gamma^y_{xx}(0,0)\\,x'(0)^2=2\\pi.$$",
        "The acceleration has a nonzero component transverse to the initial velocity. The lift bends away from the horizontal tangent line."
      ]
    ],
    "check": "The flat periodicity test is $T(a,b)\\in\\mathbb Z^2$. A vertical direction is closed even though its slope is undefined."
  },
  "III.7": {
    "steps": [
      [
        "Parametrize the small circle",
        "Fix $p$ on a smooth Riemannian surface and an orthonormal basis $e_1,e_2$ of $T_pM$. Take $r>0$ small enough to stay inside a normal ball. Put",
        "$$\\begin{aligned}\nu_\\theta&=\\cos\\theta\\,e_1+\\sin\\theta\\,e_2,\\\\\nv_\\theta&=\\partial_\\theta u_\\theta=-\\sin\\theta\\,e_1+\\cos\\theta\\,e_2,\\\\\nF(t,\\theta)&=\\exp_p(tu_\\theta).\n\\end{aligned}$$",
        "Each $\\gamma_\\theta(t)=F(t,\\theta)$ is a unit-speed geodesic. Radial minimality gives $d(p,F(r,\\theta))=r$. As $\\theta$ runs from $0$ to $2\\pi$, the image goes once around the circle. Its length is",
        "$$L_r=\\int_0^{2\\pi}|\\partial_\\theta F(r,\\theta)|\\,d\\theta.$$"
      ],
      [
        "Derive the Jacobi equation and initial data",
        "Set $T=\\partial_tF$ and $J=\\partial_\\theta F$. The coordinate parameters commute. With do Carmo’s sign convention and the torsion-free connection,",
        "$$\\begin{aligned}\nR(T,J)T&=D_\\theta D_tT-D_tD_\\theta T\\\\\n&=0-D_tD_tJ=-D_t^2J.\n\\end{aligned}$$",
        "Here $D_tT=0$ because the curves are geodesics, and $D_\\theta T=D_tJ$ by symmetry. Along $t=0$ the base point is fixed, so",
        "$$J(0)=0,\\qquad D_tJ(0)=\\partial_\\theta u_\\theta=v_\\theta.$$"
      ],
      [
        "Reduce to one scalar unknown",
        "Let $E$ be the parallel translate of $v_\\theta$ along $\\gamma_\\theta$. Since $T,E$ are parallel and start orthonormal, they remain orthonormal. In dimension two the components of $R(T,E)T$ in this frame are",
        "$$\\ip{R(T,E)T}{T}=0,\\qquad \\ip{R(T,E)T}{E}=K(\\gamma_\\theta(t)).$$",
        "The first equality uses skew symmetry in the last pair. Thus $R(T,E)T=K(\\gamma_\\theta(t))E$. Write $J=aT+jE$ and $k(t)=K(\\gamma_\\theta(t))$. Substitution gives",
        "$$a''T+(j''+kj)E=0.$$",
        "Since $a(0)=a'(0)=0$, we have $a=0$. The remaining equation is",
        "$$j''=-kj,\\qquad j(0)=0,\\qquad j'(0)=1.$$"
      ],
      [
        "Compute the first curvature term",
        "Evaluate the equation and its derivative at $0$.",
        "$$\\begin{aligned}\nj''(0)&=-k(0)j(0)=0,\\\\\nj'''(0)&=-k'(0)j(0)-k(0)j'(0)\\\\\n&=-K(p).\n\\end{aligned}$$",
        "Taylor’s formula now reads",
        "$$\\begin{aligned}\nj(r)&=j(0)+rj'(0)+\\frac{r^2}{2}j''(0)+\\frac{r^3}{6}j'''(0)+O(r^4)\\\\\n&=r-\\frac{K(p)}{6}r^3+O(r^4).\n\\end{aligned}$$",
        "The fourth derivative is uniformly bounded for small $t$ and all directions by smoothness and compactness of the direction circle. Hence $j(r)/r\\to1$ uniformly, so $|J(r)|=|j(r)|=j(r)$ for all sufficiently small $r>0$."
      ],
      [
        "Integrate and solve for curvature",
        "Uniformity allows the remainder to be integrated term by term.",
        "$$\\begin{aligned}\nL_r&=\\int_0^{2\\pi}\\left(r-\\frac{K(p)}6r^3+O(r^4)\\right)\\,d\\theta\\\\\n&=2\\pi r-\\frac{2\\pi}{6}K(p)r^3+O(r^4)\\\\\n&=2\\pi r-\\frac{\\pi}{3}K(p)r^3+o(r^3).\n\\end{aligned}$$",
        "Comparing coefficients yields $C=-\\pi K(p)/3$. Subtract the circumference from $2\\pi r$, divide by $r^3$ and take the limit to obtain",
        "$$K(p)=\\frac{3}{\\pi}\\lim_{r\\to0^+}\\frac{2\\pi r-L_r}{r^3}.$$"
      ]
    ],
    "check": "On the unit sphere $L_r=2\\pi\\sin r=2\\pi r-\\pi r^3/3+O(r^5)$, which recovers $K=1$ and checks the sign."
  }
};
