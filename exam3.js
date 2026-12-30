const exam3 = {
  "III.1": {
    "steps": [
      [
        "Turn a vector into a variation",
        "Let $\\varphi_t$ be the local flow of $X$. Choose any $p\\in M$ and $Y\\in T_pM$. To see what the differential does to $Y$, first represent it by the velocity of a curve.",
        "Let $x:U\\subset\\R^n\\to M$ be a parametrization with $x(q)=p$. The map $dx_q$ is invertible onto $T_pM$. Choose $w=(dx_q)^{-1}Y$. Since $U$ is open, the following curve is defined for small $s$.",
        "$$\\begin{aligned}\n c(s)&=x(q+sw),\\\\\n c(0)&=x(q)=p,\\\\\n c'(0)&=dx_q(w)=Y.\n\\end{aligned}$$",
        "For small $s,t$ use this curve to form the two-parameter map",
        "$$F(t,s)=\\varphi_t(c(s)),\\qquad \\gamma(t)=F(t,0).$$",
        "The chain rule gives the velocity in each parameter direction.",
        "$$\\begin{aligned}\n F_t(t,s)&=X(F(t,s)),\\\\\n V(t):=F_s(t,0)&=(d\\varphi_t)_pY,\\qquad V(0)=Y.\n\\end{aligned}$$",
        "Thus the norm to monitor is the norm of $V(t)$ at the moving point $\\gamma(t)$.",
        "In particular $\\varphi_0=\\id_M$ gives the initial value directly. In coordinates the pushforward is the derivative with respect to the starting point.",
        "$$\\begin{aligned}\n V^k(t)&=\\left.\\frac{d}{ds}\\right|_0\\varphi_t^k(c(s))\\\\\n &=\\sum_j \\partial_j\\varphi_t^k(p)\\,Y^j,\\\\\n V^k(0)&=\\sum_j \\delta^k_j Y^j=Y^k.\n\\end{aligned}$$"
      ],
      [
        "Use symmetry to exchange derivatives",
        "For coordinates $F^k$, covariant differentiation along the two parameter curves gives",
        "$$\\begin{aligned}\n(D_tF_s)^k&=\\partial_t\\partial_sF^k+\\sum_{i,j}\\Gamma^k_{ij}(F)F_t^iF_s^j,\\\\\n(D_sF_t)^k&=\\partial_s\\partial_tF^k+\\sum_{i,j}\\Gamma^k_{ij}(F)F_s^iF_t^j.\n\\end{aligned}$$",
        "Mixed partials agree. Exchange $i$ and $j$ in the second sum and use $\\Gamma^k_{ij}=\\Gamma^k_{ji}$, the torsion-free condition in coordinates. This gives",
        "$$\\begin{aligned}\n &(D_tF_s-D_sF_t)^k\\\\\n &=\\sum_{i,j}(\\Gamma^k_{ij}-\\Gamma^k_{ji})F_t^iF_s^j\\\\\n &=0.\n\\end{aligned}$$",
        "Since $F_t^k=X^k(F)$, the remaining derivative follows from the chain rule, here evaluated along $s=0$.",
        "$$\\begin{aligned}\n (D_tV)^k&=(D_sF_t)^k(t,0)\\\\\n &=\\sum_i V^i\\partial_i X^k\\\\\n &\\quad+\\sum_{i,j}\\Gamma^k_{ij}V^i X^j\\\\\n &=(\\nabla_{V(t)}X)^k.\n\\end{aligned}$$"
      ],
      [
        "Differentiate the squared length",
        "Metric compatibility is exactly the product rule for this inner product. Consequently",
        "$$\\begin{aligned}\n &\\frac{d}{dt}g(V,V)\\\\\n &=(\\nabla_{\\gamma'}g)(V,V)\\\\\n &\\quad+g(D_tV,V)+g(V,D_tV).\n\\end{aligned}$$",
        "The first summand vanishes because $\\nabla g=0$. Insert the formula just proved for $D_tV$.",
        "$$\\begin{aligned}\n\\frac{d}{dt}|V|^2\n &=\\ip{D_tV}{V}+\\ip{V}{D_tV}\\\\\n &=2\\ip{\\nabla_VX}{V}.\n\\end{aligned}$$",
        "If the flow consists of local isometries, $|V(t)|^2=|Y|^2$. Evaluating its zero derivative at $t=0$ gives $\\ip{\\nabla_YX}{Y}=0$. The choice of $p,Y$ was arbitrary.",
        "Equivalently, set $B_p(Y,Z)=\\ip{\\nabla_Y X}{Z}$. Applying the condition to $Y+Z$ isolates its mixed terms.",
        "$$\\begin{aligned}\n 0&=B_p(Y+Z,Y+Z)\\\\\n &\\quad-B_p(Y,Y)-B_p(Z,Z)\\\\\n &=\\ip{\\nabla_Y X}{Z}+\\ip{\\nabla_Z X}{Y}.\n\\end{aligned}$$",
        "This is the bilinear Killing equation. Conversely, setting $Z=Y$ in it gives twice the original quadratic expression."
      ],
      [
        "Recover the metric from the lengths",
        "Conversely, assume the condition for every tangent vector at every point. It applies to $V(\\tau)$ based at $\\gamma(\\tau)$ for each time $\\tau$ in the flow interval. Integrate along this interval.",
        "$$\\begin{aligned}\n &|V(t)|^2-|Y|^2\\\\\n &=\\int_0^t\\frac{d}{d\\tau}|V(\\tau)|^2\\,d\\tau\\\\\n &=2\\int_0^t\\ip{\\nabla_{V(\\tau)}X}{V(\\tau)}\\,d\\tau\\\\\n &=0.\n\\end{aligned}$$",
        "Thus $|(d\\varphi_t)_pY|^2=|Y|^2$. Write $A=(d\\varphi_t)_p$. By linearity and polarization,",
        "$$\\begin{aligned}\n2\\ip{AY}{AZ}\n &=|A(Y+Z)|^2-|AY|^2-|AZ|^2\\\\\n &=|Y+Z|^2-|Y|^2-|Z|^2\\\\\n &=2\\ip{Y}{Z}.\n\\end{aligned}$$",
        "In terms of the pullback this calculation reads",
        "$$\\begin{aligned}\n &(\\varphi_t^*g)_p(Y,Z)\\\\\n &=g_{\\varphi_t(p)}(AY,AZ)=g_p(Y,Z).\n\\end{aligned}$$",
        "On each common domain of definition the group law gives",
        "$$\\begin{aligned}\n &\\varphi_{-t}\\circ\\varphi_t\\\\\n &=\\varphi_{-t+t}=\\varphi_0=\\id.\n\\end{aligned}$$",
        "The flow law gives $\\varphi_{-t}$ as the local inverse. Therefore each $\\varphi_t$ is a local isometry and $X$ is Killing."
      ]
    ],
    "check": "Symmetry exchanges the two derivatives. Metric compatibility differentiates the squared length. The converse needs the hypothesis along the entire flow curve."
  },
  "III.2": {
    "steps": [
      [
        "Identify the two motions",
        "In $\\mathbb H=\\{x+iy:y>0\\}$ the metric is $g=y^{-2}(dx^2+dy^2)$. The point $i$ has coordinates $(0,1)$. Two natural motions of this point are $i+t$ and $e^ti$. To prove their velocity fields are Killing, construct the motions on all of $\\mathbb H$.",
        "To derive the matrix choices, consider a differentiable family $M_t$ in $\\operatorname{SL}(2,\\R)$ through the identity. Write its entries as $a_t,b_t,c_t,d_t$ in row order. Differentiating $a_td_t-b_tc_t=1$ at $0$ gives $a'_0+d'_0=0$. Thus for some real numbers $\\alpha,\\beta,\\eta$ we have",
        "$$\\begin{aligned}\n M'_0&=\\begin{pmatrix}\\alpha&\\beta\\\\\\eta&-\\alpha\\end{pmatrix},\\\\\n H_t(z)&=\\frac{a_t z+b_t}{c_t z+d_t}.\n\\end{aligned}$$",
        "In the quotient rule the denominator at $t=0$ is one. The infinitesimal motion at $i$ is therefore",
        "$$\\begin{aligned}\n \\dot H_0(z)&=(\\alpha z+\\beta)-z(\\eta z-\\alpha)\\\\\n &=\\beta+2\\alpha z-\\eta z^2,\\\\\n \\dot H_0(i)&=\\beta+\\eta+2\\alpha i.\n\\end{aligned}$$",
        "A complex velocity $u+iv$ means $u\\partial_x+v\\partial_y$. Set $\\eta=0$ for simplicity. The choices $(\\alpha,\\beta)=(0,1)$ and $(1/2,0)$ give the two required velocities. It remains to realize them by one-parameter subgroups."
      ],
      [
        "Translate horizontally",
        "Under the action $z\\mapsto(az+b)/(cz+d)$, take",
        "$$A_t=\\begin{pmatrix}1&t\\\\0&1\\end{pmatrix},\\qquad F_t(z)=z+t.$$",
        "Here $\\det A_t=1$, $A_0=I$, and",
        "$$A_tA_s=\\begin{pmatrix}1&s+t\\\\0&1\\end{pmatrix}=A_{t+s}.$$",
        "Since $(x',y')=(x+t,y)$, the differentials at fixed $t$ are $dx'=dx$, $dy'=dy$. Hence",
        "$$F_t^*g=\\frac{[d(x+t)]^2+dy^2}{y^2}=g.$$",
        "At each $(x,y)$ differentiate in the group parameter while fixing the starting point.",
        "$$\\begin{aligned}\n X(x,y)&=\\left.\\partial_t\\right|_0(x+t,y)\\\\\n &=(1,0)=\\partial_x,\\\\\n X(i)&=\\partial_x|_i.\n\\end{aligned}$$",
        "This subgroup also follows by exponentiating its infinitesimal matrix $N=A'_0$. Since $N^2=0$, the exponential series stops at the linear term.",
        "$$\\begin{aligned}\n N&=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix},\\\\\n e^{tN}&=I+tN=A_t.\n\\end{aligned}$$"
      ],
      [
        "Dilate about the origin",
        "Use the second infinitesimal generator.",
        "Set $D=\\operatorname{diag}(1/2,-1/2)$. Its powers and its exponential can be read one entry at a time.",
        "$$\\begin{aligned}\n D^k&=\\operatorname{diag}(2^{-k},(-1/2)^k),\\\\\n e^{tD}&=\\sum_{k=0}^\\infty\\frac{t^kD^k}{k!}\\\\\n &=\\operatorname{diag}(e^{t/2},e^{-t/2}).\n\\end{aligned}$$",
        "This gives the diagonal matrix",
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
        "To check the flow equations at arbitrary time, compute",
        "$$\\begin{aligned}\n \\partial_t F_t(x,y)&=(1,0)=X(F_t(x,y)),\\\\\n \\partial_t G_t(x,y)&=(e^t x,e^t y)\\\\\n &=Y(G_t(x,y)).\n\\end{aligned}$$",
        "In particular $\\partial_tG_t(i)=(0,e^t)$, whose hyperbolic speed is $\\sqrt{(e^t)^2/(e^t)^2}=1$.",
        "Both families have inverses at parameter $-t$. Their flows preserve $g$, proving that both generators are Killing."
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
        "$$\\begin{aligned}\n [fX,Y]h&=(fX)(Yh)-Y((fX)h)\\\\\n &=fX(Yh)-(Yf)Xh-fY(Xh)\\\\\n &=f\\big(X(Yh)-Y(Xh)\\big)\\\\\n &\\quad-(Yf)Xh\\\\\n &=f[X,Y]h-(Yf)Xh.\n\\end{aligned}$$",
        "For the second argument, the product lies inside the derivation $X$.",
        "$$\\begin{aligned}\n [X,fY]h&=X(fYh)-fY(Xh)\\\\\n &=(Xf)Yh+fX(Yh)-fY(Xh)\\\\\n &=f[X,Y]h+(Xf)Yh.\n\\end{aligned}$$",
        "These equations hold for every $h$, so they identify the vector fields in both brackets."
      ],
      [
        "Cancel the derivative in the first slot",
        "The connection is linear over functions in the direction and satisfies the Leibniz rule in the field being differentiated. Thus",
        "$$\\begin{aligned}\nT(fX,Y)\n &=\\nabla_{fX}Y-\\nabla_Y(fX)-[fX,Y]\\\\\n &=f\\nabla_XY-(Yf)X-f\\nabla_YX\\\\\n &\\quad-f[X,Y]+(Yf)X\\\\\n &=fT(X,Y).\n\\end{aligned}$$",
        "The minus sign in front of the bracket produces the positive $(Yf)X$.",
        "For additivity the same expansion has no derivative terms. For instance, for a third field $Z$,",
        "$$\\begin{aligned}\n &T(X+Z,Y)\\\\\n &=\\nabla_XY+\\nabla_ZY\\\\\n &\\quad-\\nabla_YX-\\nabla_YZ\\\\\n &\\quad-[X,Y]-[Z,Y]\\\\\n &=T(X,Y)+T(Z,Y).\n\\end{aligned}$$"
      ],
      [
        "Cancel the derivative in the second slot",
        "The other bracket carries the opposite derivative term.",
        "$$\\begin{aligned}\nT(X,fY)\n &=\\nabla_X(fY)-\\nabla_{fY}X-[X,fY]\\\\\n &=(Xf)Y+f\\nabla_XY-f\\nabla_YX\\\\\n &\\quad-f[X,Y]-(Xf)Y\\\\\n &=fT(X,Y).\n\\end{aligned}$$",
        "Additivity follows from the additivity of the connection and bracket, so $T$ is bilinear over smooth functions.",
        "Indeed $[Y,X]=-[X,Y]$ gives $T(Y,X)=-T(X,Y)$, so additivity in the second argument also follows from the first. Combining the two scaling laws, for functions $f,g$ we have",
        "$$\\begin{aligned}\n T(fX,gY)&=fT(X,gY)\\\\\n &=fgT(X,Y).\n\\end{aligned}$$"
      ],
      [
        "Pass from vector fields to vectors",
        "Choose a local frame $E_1,\\ldots,E_n$ and write $X=\\sum_i a_iE_i$, $Y=\\sum_j b_jE_j$. Apply the two identities before evaluating at $p$.",
        "$$\\begin{aligned}\n T(X,Y)&=T\\left(\\sum_i a_iE_i,Y\\right)\\\\\n &=\\sum_i a_iT\\left(E_i,\\sum_j b_jE_j\\right)\\\\\n &=\\sum_{i,j}a_i b_j\\,T(E_i,E_j).\n\\end{aligned}$$",
        "The value of the tensor at $p$ is therefore",
        "$$\\begin{aligned}\n &T(X,Y)(p)\\\\\n &=\\sum_{i,j}a_i(p)b_j(p)\\,T(E_i,E_j)(p).\n\\end{aligned}$$",
        "The coefficients at $p$ are determined uniquely by $X(p)$ and $Y(p)$. Any two extensions of the same tangent vectors therefore give the same answer. The coefficients of $T(E_i,E_j)$ are smooth, proving that $T$ is a smooth tensor of type $(1,2)$."
      ],
      [
        "Check the cancellation in components",
        "Let $X=X^i\\partial_i$, $Y=Y^j\\partial_j$, using summation over repeated indices. Since $[\\partial_i,\\partial_j]=0$, the three terms have components",
        "$$\\begin{aligned}\n (\\nabla_XY)^k&=X^i\\partial_iY^k+\\Gamma^k_{ij}X^iY^j,\\\\\n (\\nabla_YX)^k&=Y^i\\partial_iX^k+\\Gamma^k_{ij}Y^iX^j,\\\\\n [X,Y]^k&=X^i\\partial_iY^k-Y^i\\partial_iX^k.\n\\end{aligned}$$",
        "Subtract the second and third lines from the first. Both derivatives cancel. In the remaining term involving $Y^iX^j$, rename the two summation indices.",
        "$$\\begin{aligned}\n T(X,Y)^k&=\\Gamma^k_{ij}X^iY^j-\\Gamma^k_{ij}Y^iX^j\\\\\n &=(\\Gamma^k_{ij}-\\Gamma^k_{ji})X^iY^j,\\\\\n T^k{}_{ij}&=\\Gamma^k_{ij}-\\Gamma^k_{ji}.\n\\end{aligned}$$",
        "In a general frame $[E_i,E_j]=\\sum_k c^k{}_{ij}E_k$, the bracket contributes the additional term $-c^k{}_{ij}$. The coordinate formula works because the coordinate fields commute."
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
        "Each vector occurs once in each product, so the expression is multilinear. All identities below use $g_{UV}=g_{VU}$.",
        "To recover the vector formula, collect the factors containing $W$ into a single inner product.",
        "$$\\begin{aligned}\n &A(X,Y,Z,W)\\\\\n &=\\ip{c(g_{YZ}X-g_{XZ}Y)}{W}.\n\\end{aligned}$$",
        "If two vectors pair equally with every $W$, their difference pairs to zero with itself. Positive definiteness then forces equality, so",
        "$$\\begin{aligned}\n R(X,Y)Z&=c(g_{YZ}X-g_{XZ}Y).\n\\end{aligned}$$"
      ],
      [
        "Reverse each pair separately",
        "Exchanging the first two slots reverses the order of the products.",
        "$$\\begin{aligned}\nA(Y,X,Z,W)&=c(g_{YW}g_{XZ}-g_{XW}g_{YZ})\\\\\n&=-A(X,Y,Z,W).\n\\end{aligned}$$",
        "Exchanging the last two slots reverses them after reordering scalar factors.",
        "$$\\begin{aligned}\nA(X,Y,W,Z)&=c(g_{XZ}g_{YW}-g_{YZ}g_{XW})\\\\\n&=-A(X,Y,Z,W).\n\\end{aligned}$$",
        "In operator language, the second calculation means that $R(X,Y)$ is skew-adjoint for the given inner product.",
        "$$\\begin{aligned}\n &\\ip{R(X,Y)Z}{W}\\\\\n &=-\\ip{R(X,Y)W}{Z}\\\\\n &=-\\ip{Z}{R(X,Y)W}.\n\\end{aligned}$$",
        "For instance, choosing $W=Z$ gives $\\ip{R(X,Y)Z}{Z}=0$. This explains why the repeated arguments of the sectional numerator must lie in different pairs."
      ],
      [
        "Exchange the two pairs",
        "This operation keeps the order inside each pair.",
        "$$\\begin{aligned}\nA(Z,W,X,Y)&=c(g_{ZY}g_{WX}-g_{WY}g_{ZX})\\\\\n &=c(g_{YZ}g_{XW}-g_{YW}g_{XZ})\\\\\n &=A(X,Y,Z,W).\n\\end{aligned}$$",
        "Pair interchange also follows from the inner product on exterior two-vectors. Recall its determinant formula.",
        "$$\\begin{aligned}\n &\\ip{X\\wedge Y}{Z\\wedge W}\\\\\n &=\\det\\begin{pmatrix}g_{XZ}&g_{XW}\\\\g_{YZ}&g_{YW}\\end{pmatrix}\\\\\n &=g_{XZ}g_{YW}-g_{XW}g_{YZ}.\n\\end{aligned}$$",
        "Consequently $A(X,Y,Z,W)=-c\\ip{X\\wedge Y}{Z\\wedge W}$. Swapping the two pairs transposes the matrix and leaves its determinant unchanged."
      ],
      [
        "Prove the cyclic identity",
        "Keep $W$ fixed and cycle $X,Y,Z$. Write each summand on its own line.",
        "$$\\begin{aligned}\nA(X,Y,Z,W)&=c(g_{XW}g_{YZ}-g_{YW}g_{XZ}),\\\\\nA(Y,Z,X,W)&=c(g_{YW}g_{ZX}-g_{ZW}g_{YX}),\\\\\nA(Z,X,Y,W)&=c(g_{ZW}g_{XY}-g_{XW}g_{ZY}).\n\\end{aligned}$$",
        "Group the summands according to which vector pairs with $W$. Write $S$ for the sum of these three values.",
        "$$\\begin{aligned}\n S&=cg_{XW}(g_{YZ}-g_{ZY})\\\\\n &\\quad+cg_{YW}(g_{ZX}-g_{XZ})\\\\\n &\\quad+cg_{ZW}(g_{XY}-g_{YX})\\\\\n &=0.\n\\end{aligned}$$",
        "This is the inner product of the cyclic vector sum with an arbitrary $W$. Taking $W$ equal to that sum gives a squared norm of zero. Therefore",
        "$$\\begin{aligned}\n R(X,Y)Z+R(Y,Z)X+R(Z,X)Y&=0.\n\\end{aligned}$$"
      ],
      [
        "Compute the sectional curvature",
        "For independent $X,Y$, remove the component of $Y$ along $X$ by setting $Y_\\perp=Y-\\ip{X}{Y}X/|X|^2$. Then $Y_\\perp\\ne0$, and the squared area is",
        "$$\\begin{aligned}\n D&=|X|^2|Y_\\perp|^2\\\\\n &=|X|^2\\left(|Y|^2-\\frac{\\ip{X}{Y}^2}{|X|^2}\\right)\\\\\n &=|X|^2|Y|^2-\\ip{X}{Y}^2>0.\n\\end{aligned}$$",
        "In do Carmo’s order the third slot is $X$. Substitute into the given tensor before dividing by $D$.",
        "$$\\begin{aligned}\nA(X,Y,X,Y)&=c(g_{XY}g_{YX}-g_{YY}g_{XX})\\\\\n&=-cD,\\\\\nK(\\operatorname{span}\\{X,Y\\})&=\\frac{-cD}{D}=-c.\n\\end{aligned}$$"
      ]
    ],
    "check": "For orthonormal $X,Y$, the check is $c(0-1)=-c$. Reversing just the last pair changes the sign."
  },
  "III.5": {
    "steps": [
      [
        "Prove symmetry of the trace",
        "For fixed $p$, the trace of $Z\\mapsto R(X,Z)Y$ can be computed in any orthonormal basis $Z_1,\\ldots,Z_d$ of $T_pM$.",
        "To spell out why the basis can be chosen freely, let $LZ=R(X,Z)Y$ and $U_i=\\sum_a O_{ia}Z_a$ with $O$ orthogonal. Then $\\sum_iO_{ia}O_{ib}=\\delta_{ab}$, so",
        "$$\\begin{aligned}\n &\\sum_i\\ip{LU_i}{U_i}\\\\\n &=\\sum_{a,b}\\left(\\sum_i O_{ia} O_{ib}\\right)\\ip{LZ_a}{Z_b}\\\\\n &=\\sum_{a,b}\\delta_{ab}\\ip{LZ_a}{Z_b}\\\\\n &=\\sum_a\\ip{LZ_a}{Z_a}.\n\\end{aligned}$$",
        "Now apply pair interchange term by term, with $(X,Z,Y,W)=\\ip{R(X,Z)Y}{W}$.",
        "$$\\begin{aligned}\nQ(X,Y)&=\\sum_{\\alpha=1}^d(X,Z_\\alpha,Y,Z_\\alpha)\\\\\n &=\\sum_{\\alpha=1}^d(Y,Z_\\alpha,X,Z_\\alpha)=Q(Y,X).\n\\end{aligned}$$",
        "Multilinearity of curvature also makes $Q$ bilinear. Thus a computation on $X=Y$ will suffice by polarization."
      ],
      [
        "Insert the Grassmannian formula",
        "Put $m=n-2$. At the standard plane, tangent vectors are real $2\\times m$ matrices with $\\ip{X}{Z}=\\tr(XZ^t)=\\sum_{i,j}X_{ij}Z_{ij}$. By II.9,",
        "$$\\begin{aligned}\n R(X,Z)X&=-(XZ^t-ZX^t)X\\\\\n &\\quad+X(X^tZ-Z^tX)\\\\\n &=-XZ^tX+ZX^tX\\\\\n &\\quad+XX^tZ-XZ^tX\\\\\n &=ZX^tX+XX^tZ-2XZ^tX.\n\\end{aligned}$$",
        "The $2m$ matrix units $E_{ij}$ form an orthonormal basis. Pairing any $A$ with $E_{ij}$ returns the entry $A_{ij}$.",
        "Indeed $(E_{ij})_{ab}=\\delta_{ai}\\delta_{bj}$, and the metric is the sum of products of entries. Therefore",
        "$$\\begin{aligned}\n \\ip{A}{E_{ij}}&=\\sum_{a,b} A_{ab}\\delta_{ai}\\delta_{bj}\\\\\n &=A_{ij},\\\\\n \\ip{E_{kl}}{E_{ij}}&=(E_{kl})_{ij}=\\delta_{ik}\\delta_{jl}.\n\\end{aligned}$$",
        "The number of these mutually orthogonal unit vectors is the full dimension $2m$."
      ],
      [
        "Calculate one diagonal entry of the operator",
        "Fix $1\\le i\\le2$, $1\\le j\\le m$. The first two products give",
        "$$\\begin{aligned}\n &(E_{ij}X^tX)_{ij}\\\\\n &=\\sum_{b=1}^m(E_{ij})_{ib}(X^tX)_{bj}\\\\\n &=\\sum_{b=1}^m\\delta_{bj}(X^tX)_{bj}\\\\\n &=(X^tX)_{jj}=\\sum_{a=1}^2 X_{aj}^2.\n\\end{aligned}$$",
        "In the next term the matrix unit is on the right, so the surviving index fixes a row instead of a column.",
        "$$\\begin{aligned}\n &(XX^tE_{ij})_{ij}\\\\\n &=\\sum_{a=1}^2 (XX^t)_{ia}(E_{ij})_{aj}\\\\\n &=\\sum_{a=1}^2(XX^t)_{ia}\\delta_{ai}\\\\\n &=(XX^t)_{ii}=\\sum_{b=1}^m X_{ib}^2.\n\\end{aligned}$$",
        "For the mixed product $(E_{ij}^t)_{ba}=\\delta_{bj}\\delta_{ai}$. Consequently",
        "$$\\begin{aligned}\n(XE_{ij}^tX)_{ij}\n &=\\sum_{b=1}^m\\sum_{a=1}^2 X_{ib}\\delta_{bj}\\delta_{ai}X_{aj}\\\\\n &=X_{ij}X_{ij}=X_{ij}^2.\n\\end{aligned}$$"
      ],
      [
        "Sum over the orthonormal basis",
        "Write $\\|X\\|^2=\\sum_{i,j}X_{ij}^2$. Each column norm occurs for two choices of $i$, and each row norm for $m$ choices of $j$. Thus",
        "$$\\begin{aligned}\n &\\sum_{i,j}(X^tX)_{jj}\\\\\n &=\\sum_{j=1}^m\\sum_{a=1}^2 X_{aj}^2\\sum_{i=1}^{2}1\\\\\n &=2\\|X\\|^2.\n\\end{aligned}$$",
        "The other contribution has the complementary multiplicity.",
        "$$\\begin{aligned}\n &\\sum_{i,j}(XX^t)_{ii}\\\\\n &=\\sum_{i=1}^2\\sum_{b=1}^m X_{ib}^2\\sum_{j=1}^{m}1\\\\\n &=m\\|X\\|^2.\n\\end{aligned}$$",
        "Combining these terms with the mixed product gives",
        "$$\\begin{aligned}\n Q(X,X)&=\\sum_{i,j}\\ip{R(X,E_{ij})X}{E_{ij}}\\\\\n &=2\\|X\\|^2+m\\|X\\|^2-2\\|X\\|^2\\\\\n &=(2+m-2)\\|X\\|^2=m\\|X\\|^2.\n\\end{aligned}$$"
      ],
      [
        "Polarize and extend to every plane",
        "Since $Q$ is symmetric and bilinear, its diagonal values determine its mixed terms.",
        "$$\\begin{aligned}\n &Q(X+Y,X+Y)\\\\\n &=Q(X,X)+Q(X,Y)+Q(Y,X)+Q(Y,Y)\\\\\n &=Q(X,X)+2Q(X,Y)+Q(Y,Y).\n\\end{aligned}$$",
        "Substitute the diagonal result and expand the squared norm.",
        "$$\\begin{aligned}\n 2Q(X,Y)&=m\\big(\\|X+Y\\|^2-\\|X\\|^2-\\|Y\\|^2\\big)\\\\\n &=m\\sum_{i,j}\\big((X_{ij}+Y_{ij})^2\\\\\n &\\qquad-X_{ij}^2-Y_{ij}^2\\big)\\\\\n &=2m\\sum_{i,j}X_{ij}Y_{ij}=2m\\ip{X}{Y}.\n\\end{aligned}$$",
        "Every two-plane has an orthonormal basis that extends to one of $\\R^n$. An orthogonal change of basis therefore carries the standard plane to any chosen plane. It preserves the trace metric, which measures maps between the plane and its orthogonal complement in orthonormal frames.",
        "To check invariance explicitly, two adapted orthonormal frames change the matrix of a tangent vector by $X\\mapsto UXV^t$, where $U\\in O(2)$ and $V\\in O(m)$. Then",
        "$$\\begin{aligned}\n &\\ip{UXV^t}{UYV^t}\\\\\n &=\\tr(UXV^tVY^tU^t)\\\\\n &=\\tr(U^tUXY^t)=\\tr(XY^t).\n\\end{aligned}$$",
        "An orthogonal map carrying the standard plane to another plane carries the adapted frames with it. The displayed equality shows that the induced map $\\Phi$ is an isometry. As isometries preserve the Levi-Civita connection and curvature, $d\\Phi$ takes the orthonormal trace at $p$ to the one at $\\Phi(p)$.",
        "$$\\begin{aligned}\n &Q_{\\Phi(p)}(d\\Phi X,d\\Phi Y)\\\\\n &=Q_p(X,Y)=m g_p(X,Y)\\\\\n &=m g_{\\Phi(p)}(d\\Phi X,d\\Phi Y).\n\\end{aligned}$$",
        "Thus $Q=(n-2)g$ everywhere and $c=n-2$."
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
        "If $v_0=|\\gamma'(t_0)|$, then $|\\gamma'(t)|=v_0$ for every $t$. Taking the inner product of the parallelism equation with the velocity yields",
        "$$\\begin{aligned}\n 0&=\\ip{D_t(f\\gamma')}{\\gamma'}\\\\\n &=f'(t)|\\gamma'(t)|^2=f'(t)v_0^2.\n\\end{aligned}$$",
        "For $v_0>0$ division gives $f'=0$, and $f(t)-f(t_0)=\\int_{t_0}^t f'(s)\\,ds=0$. For $v_0=0$ the velocity vanishes throughout the interval, which is exactly the constant case. Conversely, constant $f$ always gives $D_t(f\\gamma')=0$. Along a constant geodesic the field vanishes for every differentiable $f$."
      ],
      [
        "Lift the flat geodesic",
        "The projection $\\pi:\\R^2\\to\\R^2/\\mathbb Z^2$ is a local isometry for the flat metric. The lifted geodesic has $x''=y''=0$, so integrating twice gives",
        "$$\\begin{aligned}\n x'(t)&=a+\\int_0^t x''(s)\\,ds=a,\\\\\n y'(t)&=b+\\int_0^t y''(s)\\,ds=b,\\\\\n x(t)&=p_1+\\int_0^t a\\,ds=p_1+at,\\\\\n y(t)&=p_2+\\int_0^t b\\,ds=p_2+bt.\n\\end{aligned}$$",
        "Conversely, each such affine line projects to a geodesic because the projection is locally isometric. Writing $p=(p_1,p_2)$, we obtain the full family",
        "$$\\begin{aligned}\n \\gamma(t)&=\\pi(p+t(a,b)).\n\\end{aligned}$$",
        "Assume $(a,b)\\ne(0,0)$. Translating the parameter by $T>0$ adds $T(a,b)$ to the lift. The two projections agree precisely when the lifts differ by an integer vector.",
        "$$\\begin{aligned}\n &\\gamma(t+T)=\\gamma(t)\\\\\n &\\iff (t+T)(a,b)-t(a,b)\\in\\mathbb Z^2\\\\\n &\\iff T(a,b)\\in\\mathbb Z^2\\\\\n &\\iff Ta\\in\\mathbb Z,\\quad Tb\\in\\mathbb Z.\n\\end{aligned}$$",
        "The criterion is independent of $t$. Even a single repeated point gives a period, and all velocities agree after the same time shift."
      ],
      [
        "Identify closed geodesics and their periods",
        "If $a=0$, the least period is $1/|b|$. If $a\\ne0$ and $T$ is a period, then $b/a=(Tb)/(Ta)$ is rational. Conversely write $b/a=k/\\ell$ in lowest terms with $\\ell>0$. Then",
        "$$\\begin{aligned}\n T_0&=\\frac{\\ell}{|a|},\\\\\n T_0a&=\\operatorname{sgn}(a)\\ell,\\\\\n T_0b&=\\frac{\\ell a}{|a|}\\frac{k}{\\ell}\\\\\n &=\\operatorname{sgn}(a)k.\n\\end{aligned}$$",
        "Both displacements are integers. To prove minimality, suppose $T>0$ is any period and put $N=Ta\\in\\mathbb Z$. Then",
        "$$\\begin{aligned}\n Tb&=N\\frac{k}{\\ell}\\in\\mathbb Z\\\\\n \\Longrightarrow\\quad &\\ell\\mid Nk\\\\\n \\Longrightarrow\\quad &\\ell\\mid N\\\\\n \\Longrightarrow\\quad &T=\\frac{|N|}{|a|}\\ge T_0.\n\\end{aligned}$$",
        "The middle implication uses $\\gcd(k,\\ell)=1$. In fact $T/T_0=|N|/\\ell$ is a positive integer. Thus $\\gamma(s)=\\gamma(t)$ exactly when $s-t\\in T_0\\mathbb Z$. This also holds for the vertical case with $T_0=1/|b|$. The induced map from $\\R/T_0\\mathbb Z$ is an injective immersion of a compact circle, hence an embedding."
      ],
      [
        "Prove density for irrational slope",
        "Let $\\alpha=b/a$ be irrational. An equality $\\gamma(s)=\\gamma(t)$ with $s\\ne t$ would give period $|s-t|$, so the curve is injective. For a chosen horizontal coordinate $x_0$ the lift crosses $x=x_0+j$ at times",
        "$$t_j=\\frac{x_0-p_1+j}{a},\\qquad j\\in\\mathbb Z.$$",
        "Substitute these times in the second coordinate.",
        "$$\\begin{aligned}\n p_2+bt_j&=p_2+\\frac{b}{a}(x_0-p_1+j)\\\\\n &=p_2+\\alpha(x_0-p_1)+j\\alpha.\n\\end{aligned}$$",
        "It suffices to show that the numbers $j\\alpha$ modulo one are dense. For $N\\ge2$ divide $[0,1)$ into $N$ equal intervals. Two of the $N+1$ fractional parts of $0,\\alpha,\\ldots,N\\alpha$ lie in the same interval. Call their indices $i,k$ with $\\{i\\alpha\\}>\\{k\\alpha\\}$, possible because irrationality excludes equality. Subtract the fractional parts.",
        "$$\\begin{aligned}\n \\delta&=\\{i\\alpha\\}-\\{k\\alpha\\}\\\\\n &=(i-k)\\alpha-(\\lfloor i\\alpha\\rfloor-\\lfloor k\\alpha\\rfloor).\n\\end{aligned}$$",
        "Put $q=i-k$ and $h=\\lfloor i\\alpha\\rfloor-\\lfloor k\\alpha\\rfloor$. We have shown",
        "$$0<\\delta=q\\alpha-h<1/N,\\qquad q,h\\in\\mathbb Z.$$",
        "The points $0,\\delta,\\ldots,\\lfloor1/\\delta\\rfloor\\delta$ leave gaps of size at most $\\delta$ on the circle. Explicitly, given a target $\\beta\\in[0,1)$ take $m=\\lfloor\\beta/\\delta\\rfloor$. Then",
        "$$\\begin{aligned}\n m\\delta&\\le\\beta<(m+1)\\delta,\\\\\n 0&\\le\\beta-m\\delta<\\delta<1/N,\\\\\n m\\delta&=(mq)\\alpha-mh\\equiv(mq)\\alpha\\pmod1.\n\\end{aligned}$$",
        "The choice $j=mq$ approximates this target. Subtract the fixed offset $p_2+\\alpha(x_0-p_1)$ from any prescribed height before applying this argument. Since $N$ is arbitrary, the heights are dense on every vertical circle. Thus the geodesic is dense on the torus."
      ],
      [
        "Distinguish the immersed line from an embedding",
        "As $N\\to\\infty$ the nonzero steps $q_N\\alpha-h_N$ above tend to zero. A bounded set of nonzero integers $q_N$ would leave a positive minimum distance to an integer, by irrationality. Hence $|q_N|\\to\\infty$. At times $s_N=q_N/a$,",
        "$$\\begin{aligned}\n \\gamma(s_N)&=\\pi\\big(p+(q_N,q_N\\alpha)\\big)\\\\\n &=\\pi\\big(p+(0,q_N\\alpha-h_N)\\big)\\\\\n &\\longrightarrow\\pi(p)=\\gamma(0).\n\\end{aligned}$$",
        "Yet $s_N$ does not tend to $0$. The inverse from the image with its subspace topology to $\\R$ is discontinuous. This is a dense immersed line."
      ],
      [
        "Produce a geodesic whose lift bends",
        "Choose $u(x,y)=\\sin(2\\pi y)$. For any integers $m,n$ the identity $\\sin(2\\pi y+2\\pi n)=\\sin(2\\pi y)$ gives $u(x+m,y+n)=u(x,y)$. Hence the metric $\\widetilde g=e^{2u}(dx^2+dy^2)$ descends to the torus. Its entries and the entries of its inverse satisfy",
        "$$\\begin{aligned}\n \\widetilde g_{ij}&=e^{2u}\\delta_{ij},\\\\\n \\widetilde g^{ij}&=e^{-2u}\\delta_{ij},\\\\\n \\partial_k\\widetilde g_{ij}&=2e^{2u}u_k\\delta_{ij}.\n\\end{aligned}$$",
        "In the formula for $\\widetilde\\Gamma^y_{xx}$ only the $y$ component of the inverse metric survives, and $\\widetilde g_{xy}=0$. Thus",
        "$$\\begin{aligned}\n\\widetilde\\Gamma^y_{xx}\n &=-\\tfrac12\\widetilde g^{yy}\\partial_y\\widetilde g_{xx}\\\\\n &=-\\tfrac12 e^{-2u}(2e^{2u}u_y)\\\\\n &=-2\\pi\\cos(2\\pi y).\n\\end{aligned}$$",
        "Start a geodesic at $(0,0)$ with velocity $(1,0)$. Terms containing $y'(0)$ vanish in the second geodesic equation. Hence",
        "$$\\begin{aligned}\n y''(0)&=-\\widetilde\\Gamma^y_{xx}(0,0)x'(0)^2\\\\\n &\\quad-2\\widetilde\\Gamma^y_{xy}(0,0)x'(0)y'(0)\\\\\n &\\quad-\\widetilde\\Gamma^y_{yy}(0,0)y'(0)^2\\\\\n &=2\\pi\\cos(0)\\cdot1^2=2\\pi.\n\\end{aligned}$$",
        "Also $\\widetilde\\Gamma^x_{xx}=u_x=0$, so $x''(0)=0$. The local Taylor expansions are",
        "$$\\begin{aligned}\n x(t)&=t+O(t^3),\\\\\n y(t)&=\\tfrac12(2\\pi)t^2+O(t^3)\\\\\n &=\\pi t^2+O(t^3).\n\\end{aligned}$$",
        "The acceleration has a nonzero component transverse to the initial velocity. The lift bends away from the horizontal tangent line, a property that reparametrizing a straight line cannot produce."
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
        "Check the initial frame by taking inner products in the basis $e_1,e_2$.",
        "$$\\begin{aligned}\n |u_\\theta|^2&=\\cos^2\\theta+\\sin^2\\theta=1,\\\\\n |v_\\theta|^2&=\\sin^2\\theta+\\cos^2\\theta=1,\\\\\n &\\ip{u_\\theta}{v_\\theta}\\\\\n &=-\\cos\\theta\\sin\\theta+\\sin\\theta\\cos\\theta=0.\n\\end{aligned}$$",
        "The chain rule also gives the tangent to the circle as the differential of the exponential map applied to its angular input.",
        "$$\\begin{aligned}\n &\\partial_\\theta F(r,\\theta)\\\\\n &=(d\\exp_p)_{ru_\\theta}(r v_\\theta).\n\\end{aligned}$$",
        "Each $\\gamma_\\theta(t)=F(t,\\theta)$ is a unit-speed geodesic. Radial minimality gives $d(p,F(r,\\theta))=r$. As $\\theta$ runs from $0$ to $2\\pi$, the image goes once around the circle. Its length is",
        "$$L_r=\\int_0^{2\\pi}|\\partial_\\theta F(r,\\theta)|\\,d\\theta.$$"
      ],
      [
        "Derive the Jacobi equation and initial data",
        "Set $T=\\partial_tF$ and $J=\\partial_\\theta F$. The coordinate parameters commute. With do Carmo’s sign convention and the torsion-free connection,",
        "$$\\begin{aligned}\nR(T,J)T&=D_\\theta D_tT-D_tD_\\theta T\\\\\n&=0-D_tD_tJ=-D_t^2J.\n\\end{aligned}$$",
        "Here $D_tT=0$ because the curves are geodesics, and $D_\\theta T=D_tJ$ by symmetry. Along $t=0$ the base point is fixed, so",
        "$$\\begin{aligned}\n J(0)&=\\partial_\\theta F(0,\\theta)\\\\\n &=\\partial_\\theta p=0,\\\\\n T(0,\\theta)&=\\left.\\partial_t\\right|_0\\exp_p(tu_\\theta)\\\\\n &=u_\\theta.\n\\end{aligned}$$",
        "To differentiate $T$ in the angular direction, the connection term vanishes along the constant base curve because $J(0)=0$. In components at $t=0$,",
        "$$\\begin{aligned}\n &(D_\\theta T)^k\\\\\n &=\\partial_\\theta T^k+\\sum_{a,b}\\Gamma^k_{ab}J^aT^b\\\\\n &=\\partial_\\theta u_\\theta^k.\n\\end{aligned}$$",
        "Consequently $D_tJ(0)=D_\\theta T(0)=v_\\theta$. Together with $J(0)=0$ this gives both initial conditions for the second-order equation."
      ],
      [
        "Reduce to one scalar unknown",
        "Let $E$ be the parallel translate of $v_\\theta$ along $\\gamma_\\theta$. Since $T,E$ are parallel and start orthonormal, they remain orthonormal. In dimension two the components of $R(T,E)T$ in this frame are",
        "$$\\begin{aligned}\n &\\ip{R(T,E)T}{T}\\\\\n &=-\\ip{R(T,E)T}{T}=0,\\\\\n &\\ip{R(T,E)T}{E}\\\\\n &=K(\\gamma_\\theta(t))\\,|T\\wedge E|^2\\\\\n &=K(\\gamma_\\theta(t)).\n\\end{aligned}$$",
        "The first equality uses skew symmetry in the last pair. Thus $R(T,E)T=K(\\gamma_\\theta(t))E$. Write $J=aT+jE$ and $k(t)=K(\\gamma_\\theta(t))$. Substitution gives",
        "$$\\begin{aligned}\n D_tJ&=a'T+j'E,\\\\\n D_t^2J&=a''T+j''E,\\\\\n R(T,J)T&=aR(T,T)T+jR(T,E)T\\\\\n &=jkE.\n\\end{aligned}$$",
        "Here $R(T,T)=0$ by skew symmetry in the first two arguments. The Jacobi equation therefore becomes",
        "$$\\begin{aligned}\n 0&=a''T+(j''+kj)E,\\\\\n a''&=0,\\qquad j''=-kj.\n\\end{aligned}$$",
        "At $t=0$, $J=0$ gives $a(0)=j(0)=0$, while $D_tJ=v_\\theta=E(0)$ gives $a'(0)=0$ and $j'(0)=1$. Integrating $a''=0$ gives $a(t)=a(0)+ta'(0)=0$. Thus $J=jE$ and the remaining equation is",
        "$$j''=-kj,\\qquad j(0)=0,\\qquad j'(0)=1.$$"
      ],
      [
        "Compute the first curvature term",
        "Evaluate the equation and its derivative at $0$.",
        "$$\\begin{aligned}\nj''(0)&=-k(0)j(0)=0,\\\\\nj'''(0)&=-k'(0)j(0)-k(0)j'(0)\\\\\n&=-K(p).\n\\end{aligned}$$",
        "Taylor’s formula now reads",
        "$$\\begin{aligned}\n j(r)&=j(0)+rj'(0)+\\frac{r^2}{2}j''(0)\\\\\n &\\quad+\\frac{r^3}{6}j'''(0)+\\mathcal E(r,\\theta)\\\\\n &=r-\\frac{K(p)}6r^3+\\mathcal E(r,\\theta).\n\\end{aligned}$$",
        "The family of solutions depends smoothly on $t$ and $\\theta$. Choose $r_0$ inside the normal ball. On the compact set $[0,r_0]\\times S^1$ we have $|j^{(4)}|\\le M$ for some $M$ independent of direction. Taylor’s integral remainder gives",
        "$$\\begin{aligned}\n &|\\mathcal E(r,\\theta)|\\\\\n &\\le\\frac{M}{3!}\\int_0^r(r-s)^3\\,ds\\\\\n &=\\frac{Mr^4}{24}.\n\\end{aligned}$$",
        "This also justifies removing the absolute value from the angular speed. For small $r>0$,",
        "$$\\begin{aligned}\n &\\left|\\frac{j(r)}r-1\\right|\\\\\n &\\le \\frac{|K(p)|}{6}r^2+\\frac{M}{24}r^3\\\\\n &<\\frac12.\n\\end{aligned}$$",
        "Hence $j(r)>r/2$ uniformly in direction, so $|J(r)|=|j(r)|=j(r)$."
      ],
      [
        "Integrate and solve for curvature",
        "Uniformity allows the remainder to be integrated term by term.",
        "$$\\begin{aligned}\n &\\left|\\int_0^{2\\pi}\\mathcal E(r,\\theta)\\,d\\theta\\right|\\\\\n &\\le\\int_0^{2\\pi}\\frac{Mr^4}{24}\\,d\\theta\\\\\n &=\\frac{\\pi M}{12}r^4.\n\\end{aligned}$$",
        "The two leading terms are independent of $\\theta$. Their integrals give",
        "$$\\begin{aligned}\n L_r&=\\int_0^{2\\pi}\\left(r-\\frac{K(p)}6r^3\\right)d\\theta\\\\\n &\\quad+O(r^4)\\\\\n &=2\\pi r-\\frac{2\\pi}{6}K(p)r^3+O(r^4)\\\\\n &=2\\pi r-\\frac{\\pi}{3}K(p)r^3+o(r^3).\n\\end{aligned}$$",
        "The last step uses $r^4/r^3=r\\to0$.",
        "Comparing coefficients yields $C=-\\pi K(p)/3$. Subtract the circumference from $2\\pi r$, divide by $r^3$ and take the limit to obtain",
        "$$\\begin{aligned}\n &\\frac{2\\pi r-L_r}{r^3}\\\\\n &=\\frac{(\\pi/3)K(p)r^3+O(r^4)}{r^3}\\\\\n &=\\frac{\\pi}{3}K(p)+O(r).\n\\end{aligned}$$",
        "Letting $r$ decrease to zero gives the intrinsic formula",
        "$$\\begin{aligned}\n K(p)&=\\frac{3}{\\pi}\\lim_{r\\to0^+}\\frac{2\\pi r-L_r}{r^3}.\n\\end{aligned}$$"
      ]
    ],
    "check": "On the unit sphere $L_r=2\\pi\\sin r=2\\pi r-\\pi r^3/3+O(r^5)$, which recovers $K=1$ and checks the sign."
  }
};
