const exam2 = {
  "II.1": {
    "steps": [
      [
        "Choose the length coordinate",
        "Let $g$ be smooth and strictly positive on $\\R$. We want the length element $\\sqrt{g(x)}\\,dx$ to become $du$. Integrate from a fixed base point and differentiate back.",
        "$$\\begin{aligned}\nu(x)&=\\int_0^x\\sqrt{g(s)}\\,ds,\\\\\nu'(x)&=\\sqrt{g(x)}>0.\n\\end{aligned}$$",
        "To see strict increase, take $x_1<x_2$.",
        "$$u(x_2)-u(x_1)=\\int_{x_1}^{x_2}\\sqrt{g(s)}\\,ds>0.$$",
        "The inverse function theorem gives smooth local inverses. Strict increase makes $u$ injective, so these inverses agree wherever they overlap."
      ],
      [
        "Check the metric and the distance",
        "For tangent vectors $v\\partial_x,w\\partial_x$, the images have components $u'v,u'w$. Their Euclidean product is",
        "$$(u'v)(u'w)=(u')^2vw=g(x)vw.$$",
        "Thus $u$ preserves the metric. For a piecewise smooth path $c$ from $x_1$ to $x_2$ put $v=u\\circ c$. Its length satisfies",
        "$$\\begin{aligned}\nL_g(c)&=\\int_0^1\\sqrt{g(c)}\\,|c'|\\,dt\\\\\n&=\\int_0^1|v'|\\,dt\\\\\n&\\ge\\left|\\int_0^1 v'\\,dt\\right|\\\\\n&=|u(x_2)-u(x_1)|.\n\\end{aligned}$$",
        "The interval $u(\\R)$ contains the straight segment $v(t)=(1-t)u(x_1)+tu(x_2)$. Its derivative has constant sign, so $c=u^{-1}\\circ v$ attains equality. This proves the distance formula."
      ],
      [
        "Determine both endpoints",
        "Set $A=\\int_{-\\infty}^0\\sqrt{g(s)}\\,ds$ and $B=\\int_0^\\infty\\sqrt{g(s)}\\,ds$. Since $\\int_0^x=-\\int_x^0$ for $x<0$, the left limit of $u$ is $-A$ and the right limit is $B$.",
        "$$u(\\R)=(-A,B)=\\R\\quad\\Longleftrightarrow\\quad A=B=+\\infty.$$",
        "If an endpoint is finite, points tending to it form a Cauchy sequence with no limit in the interval. This also rules out any other isometry onto the complete Euclidean line.",
        "For instance, if $B<\\infty$, choose $x_n=u^{-1}(B-1/n)$ for all sufficiently large $n$. Then",
        "$$\\begin{aligned}\nd_g(x_n,x_m)&=|1/n-1/m|\\longrightarrow0,\\\\\nx_n\\to x&\\ \\Longrightarrow\\ u(x)=B.\n\\end{aligned}$$",
        "The latter is impossible since $B$ is excluded. The left endpoint works in the same way with $-A+1/n$."
      ],
      [
        "Evaluate the proposed example",
        "Here $\\sqrt{g(x)}=1/(1+x^2)$, so $u(x)=[\\arctan s]_0^x=\\arctan x$. On $-\\pi/2<t<\\pi/2$ its inverse is $x(t)=\\tan t$.",
        "$$\\begin{aligned}\nA&=\\arctan 0-\\lim_{s\\to-\\infty}\\arctan s=\\pi/2,\\\\\nB&=\\lim_{s\\to\\infty}\\arctan s-\\arctan 0=\\pi/2.\n\\end{aligned}$$",
        "$$u(x(t))=t,\\qquad \\frac{d^2}{dt^2}u(x(t))=0.$$",
        "This is the Euclidean geodesic equation in the coordinate $u$. Its speed in the original metric satisfies",
        "$$g(x(t))\\,x'(t)^2=\\frac{\\sec^4 t}{(1+\\tan^2 t)^2}=1.$$",
        "The geodesic is maximal because $x(t)$ tends to infinity in absolute value at both finite endpoints."
      ],
      [
        "Check in the original coordinate",
        "The coordinate geodesic equation is $x''+\\Gamma^x_{xx}(x)(x')^2=0$. In dimension one the connection formula reduces to",
        "$$\\begin{aligned}\ng'(x)&=-4x(1+x^2)^{-3},\\\\\n\\Gamma^x_{xx}&=\\tfrac12g^{-1}g'\\\\\n&=-\\frac{2x}{1+x^2}.\n\\end{aligned}$$",
        "For $x=\\tan t$ we have $x'=\\sec^2 t$ and $x''=2\\tan t\\sec^2t$. Consequently",
        "$$\\begin{aligned}\n&x''+\\Gamma^x_{xx}(x)(x')^2\\\\\n&=2\\tan t\\sec^2t\\\\\n&\\quad-\\frac{2\\tan t}{1+\\tan^2t}\\sec^4t\\\\\n&=2\\tan t\\sec^2t-2\\tan t\\sec^2t=0.\n\\end{aligned}$$"
      ]
    ],
    "check": "A positive derivative gives a smooth local inverse. Surjectivity onto the full line requires both improper integrals to diverge."
  },
  "II.2": {
    "steps": [
      [
        "Separate the field from its base point",
        "Let $c(t)=\\varphi_t(p)$ and $V(t)=(d\\varphi_t)_pY_p$. Extend $Y_p$ to a local field $Y$. To differentiate at a fixed point $q$, introduce the time-dependent field",
        "$$W_t(q)=(d\\varphi_t)_{\\varphi_{-t}(q)}Y_{\\varphi_{-t}(q)}.$$",
        "Since $\\varphi_{-t}(c(t))=p$, we have $V(t)=W_t(c(t))$ and $W_0=Y$.",
        "To see why the inverse flow is needed, track the two spaces in the differential at $r=\\varphi_{-t}(q)$.",
        "$$\\begin{aligned}\n(d\\varphi_t)_r&:T_rM\\longrightarrow T_qM,\\\\\nW_t(q)&=(d\\varphi_t)_rY_r\\in T_qM.\n\\end{aligned}$$",
        "For fixed $q$ we can therefore differentiate $W_t(q)$ in a single vector space."
      ],
      [
        "Differentiate at fixed q",
        "For a smooth test function $f$, the definition of the differential gives $W_t f(q)=Y(f\\circ\\varphi_t)(\\varphi_{-t}(q))$. The inner function has time derivative $Xf$ at zero. The evaluation point has velocity $-X_q$.",
        "More explicitly, set $H(t,r)=Y_r(f\\circ\\varphi_t)$ and $r(t)=\\varphi_{-t}(q)$. Smoothness lets us commute the $t$ derivative with $Y$.",
        "$$\\begin{aligned}\n\\partial_t(f\\circ\\varphi_t)|_0&=df(X)=Xf,\\\\\n\\partial_t H(0,q)&=Y_q(Xf),\\\\\nH(0,\\cdot)&=Yf,\\\\\n\\dot r(0)&=-X_q,\\\\\nd_rH(0,q)\\dot r(0)&=-X_q(Yf).\n\\end{aligned}$$",
        "The derivative of $H(t,r(t))$ is the sum of the time and space contributions.",
        "$$\\begin{aligned}\n\\left.\\frac{d}{dt}\\right|_0 W_t f(q)\n &=Y(Xf)(q)-X(Yf)(q)\\\\\n &=[Y,X]f(q).\n\\end{aligned}$$",
        "The equality holds on every $f$, hence $\\left.\\partial_tW_t\\right|_0=[Y,X]$."
      ],
      [
        "Restore the moving base point",
        "In coordinates, write $V^k(t)=W_t^k(c(t))$ and sum repeated indices. Apply the ordinary chain rule first, then add the connection term.",
        "$$\\begin{aligned}\n\\dot V^k(0)&=\\partial_t W_t^k|_0(p)+X^i\\partial_iY^k(p),\\\\\n&\\left(\\frac{DV}{dt}\\right)^k_0\\\\\n&\\quad=\\dot V^k(0)+\\Gamma^k_{ij}X^iY^j\\\\\n&=[Y,X]^k+X^i\\partial_iY^k\\\\\n&\\quad+\\Gamma^k_{ij}X^iY^j\\\\\n&=[Y,X]^k+(\\nabla_XY)^k.\n\\end{aligned}$$",
        "All components in the last two lines are evaluated at $p$.",
        "One can see the derivatives of the extension cancel before using symmetry. In local coordinates,",
        "$$\\begin{aligned}\n[Y,X]^k&=Y^i\\partial_i X^k-X^i\\partial_iY^k,\\\\\n\\dot V^k(0)&=Y^i\\partial_iX^k.\n\\end{aligned}$$"
      ],
      [
        "Use metric compatibility",
        "Differentiate $h(t)=\\ip{V(t)}{V(t)}$. The two product-rule terms agree by symmetry of the inner product.",
        "$$\\begin{aligned}\nh'(t)&=\\left\\langle \\frac{DV}{dt},V\\right\\rangle\\\\\n&\\quad+\\left\\langle V,\\frac{DV}{dt}\\right\\rangle\\\\\n&=2\\left\\langle\\frac{DV}{dt},V\\right\\rangle.\n\\end{aligned}$$",
        "$$\\begin{aligned}\nh'(0)&=2\\left\\langle \\frac{DV}{dt}(0),V(0)\\right\\rangle_p\\\\\n &=2\\ip{[Y,X]+\\nabla_XY}{Y}_p .\n\\end{aligned}$$"
      ],
      [
        "Use symmetry of the connection",
        "Only now do we need zero torsion. It gives $[Y,X]=\\nabla_Y X-\\nabla_X Y$. The two copies of $\\nabla_XY$ cancel, leaving",
        "$$h'(0)=2\\ip{\\nabla_Y X}{Y}_p.$$",
        "Because a connection is linear over functions in its first argument, this depends only on the given vector $Y_p$.",
        "To locate the precise use of symmetry, retain a possible torsion tensor $T$. Its definition gives",
        "$$\\begin{aligned}\nT(X,Y)&=\\nabla_XY-\\nabla_YX-[X,Y],\\\\\n[Y,X]+\\nabla_XY&=\\nabla_YX+T(X,Y).\n\\end{aligned}$$",
        "For a metric connection with torsion the extra term in $h'(0)$ would be $2\\ip{T(X,Y)}{Y}_p$. For the Levi-Civita connection $T=0$."
      ]
    ],
    "check": "The inverse flow in the evaluation point contributes a minus sign. Differentiating the pushed field at fixed $q$ yields $[Y,X]$."
  },
  "II.3": {
    "steps": [
      [
        "Fix an arbitrary initial vector",
        "Let $v\\in T_pM$, write $c(t)=\\varphi_t(p)$ and define $h(t)=\\|(d\\varphi_t)_pv\\|^2$. The hypothesis applies to every vector $w\\in T_qM$ because it has a local extension $Y$ and $(\\nabla_YX)_q$ depends only on $Y_q=w$.",
        "In coordinates this independence follows from",
        "$$\\begin{aligned}\n(\\nabla_wX)^k&=w^i\\partial_i X^k(q)\\\\\n&\\quad+\\Gamma^k_{ij}(q)w^iX^j(q).\n\\end{aligned}$$",
        "To see the infinitesimal inner-product condition explicitly, let $B(u,w)=\\ip{\\nabla_uX}{w}_q$ for $u,w\\in T_qM$. By bilinearity and the hypothesis,",
        "$$\\begin{aligned}\n0&=B(u+w,u+w)\\\\\n&=B(u,u)+B(u,w)\\\\\n&\\quad+B(w,u)+B(w,w)\\\\\n&=B(u,w)+B(w,u).\n\\end{aligned}$$",
        "Thus the map $w\\mapsto\\nabla_wX$ is skew-adjoint at each point."
      ],
      [
        "Restart the flow at time t",
        "Fix any $t$ in the interval of definition and set $q=c(t)$ and $w=(d\\varphi_t)_pv$. For small $s$, the flow law and chain rule give",
        "$$\\begin{aligned}\n\\varphi_{t+s}&=\\varphi_s\\circ\\varphi_t,\\\\\n(d\\varphi_{t+s})_pv&=(d\\varphi_s)_qw,\\\\\nh(t+s)&=\\|(d\\varphi_s)_qw\\|^2 .\n\\end{aligned}$$"
      ],
      [
        "Prove constancy on the whole interval",
        "Apply the moving-vector formula of II.2 at $q$, with initial vector $w$.",
        "$$\\begin{aligned}\nh'(t)&=\\left.\\frac{d}{ds}\\right|_0h(t+s)\\\\\n&=2\\ip{\\nabla_wX}{w}_q=0,\\\\\nh(t)-h(0)&=\\int_0^t h'(s)\\,ds=0.\n\\end{aligned}$$",
        "Since $t$ was arbitrary, $h(t)=h(0)=\\|v\\|^2$ throughout the interval. Here $(d\\varphi_0)_p$ is the identity."
      ],
      [
        "Recover the inner product",
        "For $u,v\\in T_pM$ put $L=(d\\varphi_t)_p$. Linearity gives $Lu+Lv=L(u+v)$, so polarization yields",
        "$$\\begin{aligned}\n&2\\ip{Lu}{Lv}_q\\\\\n&=\\|Lu+Lv\\|_q^2-\\|Lu\\|_q^2-\\|Lv\\|_q^2\\\\\n&=\\|L(u+v)\\|_q^2-\\|Lu\\|_q^2-\\|Lv\\|_q^2\\\\\n&=\\|u+v\\|_p^2-\\|u\\|_p^2-\\|v\\|_p^2\\\\\n&=2\\ip{u}{v}_p.\n\\end{aligned}$$",
        "Equivalently, on the domain of $\\varphi_t$ the pullback of the metric is",
        "$$\\begin{aligned}\n(\\varphi_t^*g)_p(u,v)&=g_{\\varphi_t(p)}(Lu,Lv)\\\\\n&=g_p(u,v).\n\\end{aligned}$$",
        "The inverse flow exists on the image. Differentiating $\\varphi_{-t}\\circ\\varphi_t=\\id$ gives",
        "$$(d\\varphi_{-t})_q\\circ(d\\varphi_t)_p=\\id_{T_pM}.$$",
        "Each flow map is thus a local diffeomorphism preserving $g$, and $X$ is Killing. This argument only uses times for which the flow exists."
      ]
    ],
    "check": "A single value $h'(0)=0$ allows a turning point. Restarting at each time proves $h'(t)=0$ everywhere."
  },
  "II.4": {
    "steps": [
      [
        "Bring the target connection back to the source",
        "Let $F:(M_1,g_1)\\to(M_2,g_2)$ be an isometry. Write $\\widetilde X=F_*X=dF\\circ X\\circ F^{-1}$ and $\\widetilde f=f\\circ F^{-1}$. Define $D$ by",
        "$$D_XY=(F^{-1})_*\\big(\\nabla^{(2)}_{\\widetilde X}\\widetilde Y\\big).$$",
        "For a local isometry the same argument works on a neighbourhood where the inverse exists."
      ],
      [
        "Verify the connection rules",
        "At $q=F(p)$ use linearity of $dF_p$ and the definition of a derivative on functions.",
        "$$\\begin{aligned}\nF_*(fX)_q&=dF_p(f(p)X_p)\\\\\n&=\\widetilde f(q)\\widetilde X_q,\\\\\n\\widetilde X_q(\\widetilde f)&=X_p(\\widetilde f\\circ F)\\\\\n&=X_p(f).\n\\end{aligned}$$",
        "Apply these identities and the two connection rules on the target.",
        "$$\\begin{aligned}\nF_*(D_{fX}Y)&=\\widetilde f\\,\\nabla^{(2)}_{\\widetilde X}\\widetilde Y,\\\\\nF_*(D_X(fY))&=\\widetilde X(\\widetilde f)\\widetilde Y\\\\\n&\\quad+\\widetilde f\\,\\nabla^{(2)}_{\\widetilde X}\\widetilde Y.\n\\end{aligned}$$",
        "Hence $D_{fX}Y=fD_XY$ and $D_X(fY)=(Xf)Y+fD_XY$. Real bilinearity follows from that of the three operations in the definition."
      ],
      [
        "Verify zero torsion",
        "For a test function $h$ on $M_2$, use $(\\widetilde Xh)\\circ F=X(h\\circ F)$ twice.",
        "$$\\begin{aligned}\n([\\widetilde X,\\widetilde Y]h)\\circ F\n &=X(Y(h\\circ F))-Y(X(h\\circ F))\\\\\n &=[X,Y](h\\circ F).\n\\end{aligned}$$",
        "Thus $[\\widetilde X,\\widetilde Y]=F_*[X,Y]$. Symmetry of $\\nabla^{(2)}$ gives",
        "$$\\begin{aligned}\n&F_*(D_XY-D_YX)\\\\\n&=\\nabla^{(2)}_{\\widetilde X}\\widetilde Y-\\nabla^{(2)}_{\\widetilde Y}\\widetilde X\\\\\n&=[\\widetilde X,\\widetilde Y]\\\\\n&=F_*[X,Y].\n\\end{aligned}$$",
        "Apply the inverse pushforward to obtain $D_XY-D_YX=[X,Y]$."
      ],
      [
        "Verify metric compatibility",
        "The isometry gives $g_1(Y,Z)=g_2(\\widetilde Y,\\widetilde Z)\\circ F$. Differentiate and use compatibility of $\\nabla^{(2)}$.",
        "$$\\begin{aligned}\nXg_1(Y,Z)\n &=\\big(\\widetilde Xg_2(\\widetilde Y,\\widetilde Z)\\big)\\circ F\\\\\n &=g_2(\\nabla^{(2)}_{\\widetilde X}\\widetilde Y,\\widetilde Z)\\circ F\\\\\n &\\quad+g_2(\\widetilde Y,\\nabla^{(2)}_{\\widetilde X}\\widetilde Z)\\circ F\\\\\n &=g_1(D_XY,Z)+g_1(Y,D_XZ).\n\\end{aligned}$$",
        "For instance, in the first term after differentiation we used exactly the definition of $D$ and the isometry equation.",
        "$$\\begin{aligned}\n&g_2(\\nabla^{(2)}_{\\widetilde X}\\widetilde Y,\\widetilde Z)\\circ F\\\\\n&=g_2(F_*D_XY,F_*Z)\\circ F\\\\\n&=g_1(D_XY,Z).\n\\end{aligned}$$"
      ],
      [
        "See why the two properties suffice",
        "Write $A(X,Y)=D_XY-\\nabla^{(1)}_XY$. Subtracting the torsion equations gives $A(X,Y)=A(Y,X)$. Subtracting the two metric identities gives",
        "$$g_1(A(X,Y),Z)+g_1(Y,A(X,Z))=0.$$",
        "Thus $a(X,Y,Z)=g_1(A(X,Y),Z)$ is symmetric in its first two arguments and skew in its last two. Alternating these exchanges,",
        "$$\\begin{aligned}\na(X,Y,Z)&=a(Y,X,Z)\\\\\n&=-a(Y,Z,X)\\\\\n&=-a(Z,Y,X)\\\\\n&=a(Z,X,Y)\\\\\n&=a(X,Z,Y)\\\\\n&=-a(X,Y,Z).\n\\end{aligned}$$",
        "Consequently $a=0$. Nondegeneracy of $g_1$ forces $A(X,Y)=0$ for every $X,Y$."
      ],
      [
        "Invoke uniqueness",
        "The Levi-Civita connection is the unique torsion-free metric connection on $M_1$. Thus $D=\\nabla^{(1)}$. Applying $F_*$ gives the desired identity.",
        "$$F_*(\\nabla^{(1)}_XY)=\\nabla^{(2)}_{F_*X}(F_*Y).$$"
      ]
    ],
    "check": "Uniqueness compares connections on the same manifold. Pull the target connection back before invoking it."
  },
  "II.5": {
    "steps": [
      [
        "Check the group law",
        "Write $A=\\bigl(\\begin{smallmatrix}a&b\\\\ c&d\\end{smallmatrix}\\bigr)$ with real entries and $ad-bc=1$. For $z=x+iy$, $y>0$, put $F_A(z)=(az+b)/(cz+d)$. A zero denominator would force $z=-d/c$ real if $c\\ne0$, while $c=0$ forces $d\\ne0$.",
        "For $B=\\bigl(\\begin{smallmatrix}e&f\\\\ h&k\\end{smallmatrix}\\bigr)$, clearing the inner denominator gives",
        "$$\\begin{aligned}\nw&=F_B(z)=\\frac{ez+f}{hz+k},\\\\\n(aw+b)(hz+k)&=a(ez+f)+b(hz+k),\\\\\n(cw+d)(hz+k)&=c(ez+f)+d(hz+k).\n\\end{aligned}$$",
        "These are precisely the two linear polynomials given by the rows of the product matrix.",
        "$$\\begin{aligned}\nAB&=\\begin{pmatrix}ae+bh&af+bk\\\\ce+dh&cf+dk\\end{pmatrix},\\\\\nF_A(w)&=\\frac{(ae+bh)z+af+bk}{(ce+dh)z+cf+dk}\\\\\n&=F_{AB}(z).\n\\end{aligned}$$",
        "Also $F_I(z)=z$. We still need to check that the image stays in the half-plane."
      ],
      [
        "Track the change of height",
        "Multiply numerator and denominator by $c\\bar z+d$. Only the terms $ad z$ and $bc\\bar z$ in the numerator have imaginary parts.",
        "$$\\begin{aligned}\n|cz+d|^2&=(cx+d)^2+c^2y^2,\\\\\n(az+b)(c\\bar z+d)&=ac|z|^2+ad z\\\\\n&\\quad+bc\\bar z+bd,\\\\\n\\operatorname{Im} F_A(z)&=\\frac{ad y-bc y}{|cz+d|^2}\\\\\n&=\\frac{y}{|cz+d|^2}>0.\n\\end{aligned}$$",
        "Now $F_{A^{-1}}$ is a smooth inverse on this same domain.",
        "$$\\begin{aligned}\nA^{-1}&=\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\\\\nF_{A^{-1}}\\circ F_A&=F_I=F_A\\circ F_{A^{-1}}.\n\\end{aligned}$$"
      ],
      [
        "Compare lengths",
        "Using the quotient rule,",
        "$$\\begin{aligned}\nF_A'(z)&=\\frac{a(cz+d)-c(az+b)}{(cz+d)^2}\\\\\n&=\\frac{acz+ad-acz-bc}{(cz+d)^2}\\\\\n&=\\frac{1}{(cz+d)^2}.\n\\end{aligned}$$",
        "Identify a tangent vector $v$ with a complex number. Its image is $F_A'(z)v$, so its squared hyperbolic norm is",
        "$$\\begin{aligned}\n&\\|dF_A(v)\\|_{F_A(z)}^2\\\\\n&=\\frac{|F_A'(z)v|^2}{(\\operatorname{Im}F_A(z))^2}\\\\\n&=\\frac{|v|^2/|cz+d|^4}{y^2/|cz+d|^4}\\\\\n&=\\frac{|v|^2}{y^2}=\\|v\\|_z^2.\n\\end{aligned}$$",
        "Polarization gives preservation of inner products. Thus the group acts by isometries."
      ],
      [
        "Insert the metric derivatives",
        "Use $i,j,k\\in\\{x,y\\}$. The coefficients are $g_{ij}=y^{-2}\\delta_{ij}$ and $g^{ij}=y^2\\delta_{ij}$. Hence $\\partial_i g_{jk}=-2y^{-3}\\delta_{iy}\\delta_{jk}$. Contract the inverse metric in the Christoffel formula.",
        "$$\\begin{aligned}\nC_{ij\\ell}&=\\partial_i g_{j\\ell}+\\partial_j g_{i\\ell}-\\partial_\\ell g_{ij},\\\\\n2\\Gamma^k_{ij}&=\\sum_\\ell g^{k\\ell}C_{ij\\ell}\\\\\n&=y^2\\sum_\\ell\\delta_{k\\ell}C_{ij\\ell}\\\\\n&=y^2 C_{ijk}.\n\\end{aligned}$$",
        "$$\\begin{aligned}\n\\Gamma^k_{ij}\n &=\\tfrac12 y^2(\\partial_i g_{jk}+\\partial_j g_{ik}-\\partial_k g_{ij})\\\\\n &=-\\frac{\\delta_{iy}\\delta_{jk}+\\delta_{jy}\\delta_{ik}-\\delta_{ky}\\delta_{ij}}{y}.\n\\end{aligned}$$"
      ],
      [
        "Read off both coefficient matrices",
        "Since $g_{xy}=0$, all its derivatives vanish. For upper index $x$ the independent entries reduce to",
        "$$\\begin{aligned}\n\\Gamma^x_{xx}&=\\tfrac12 y^2\\partial_xg_{xx}=0,\\\\\n\\Gamma^x_{xy}&=\\tfrac12 y^2\\partial_yg_{xx}\\\\\n&=\\tfrac12 y^2(-2y^{-3})=-1/y,\\\\\n\\Gamma^x_{yy}&=-\\tfrac12 y^2\\partial_xg_{yy}=0.\n\\end{aligned}$$",
        "For upper index $y$ the same formula gives",
        "$$\\begin{aligned}\n\\Gamma^y_{xx}&=-\\tfrac12 y^2\\partial_yg_{xx}=1/y,\\\\\n\\Gamma^y_{xy}&=\\tfrac12 y^2\\partial_xg_{yy}=0,\\\\\n\\Gamma^y_{yy}&=\\tfrac12 y^2\\partial_yg_{yy}=-1/y.\n\\end{aligned}$$",
        "Complete the matrices by $\\Gamma^k_{yx}=\\Gamma^k_{xy}$, with rows and columns in the order $x,y$.",
        "$$\\begin{aligned}\n(\\Gamma^x_{ij})&=\\frac1y\\begin{pmatrix}0&-1\\\\-1&0\\end{pmatrix},\\\\\n(\\Gamma^y_{ij})&=\\frac1y\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}.\n\\end{aligned}$$"
      ]
    ],
    "check": "The factors in the Euclidean speed and the height are both $|cz+d|^{-2}$. The ratio of speed to height is preserved."
  },
  "II.6": {
    "steps": [
      [
        "Write down the connection",
        "For the metric $g=y^{-2}(dx^2+dy^2)$ put $X=\\partial_x$ and $Y=\\partial_y$. From the Christoffel symbols of II.5,",
        "$$\\begin{aligned}\\nabla_XX&=\\frac{Y}{y},& \\nabla_YY&=-\\frac{Y}{y},\\\\ \\nabla_XY&=\\nabla_YX=-\\frac{X}{y}.\\end{aligned}$$",
        "Along a curve with velocity $x'X+y'Y$, linearity of the first argument gives",
        "$$\\begin{aligned}\n\\frac{DX}{dt}&=x'\\nabla_XX+y'\\nabla_YX\\\\\n&=-\\frac{y'}yX+\\frac{x'}yY,\\\\\n\\frac{DY}{dt}&=x'\\nabla_XY+y'\\nabla_YY\\\\\n&=-\\frac{x'}yX-\\frac{y'}yY.\n\\end{aligned}$$"
      ],
      [
        "Expand the geodesic equation",
        "Along $\\gamma(t)=(x(t),y(t))$ we have $\\dot\\gamma=x'X+y'Y$. Differentiate the two scalar coefficients and then the basis fields.",
        "$$\\begin{aligned}\n\\frac{D\\dot\\gamma}{dt}\n &=x''X+y''Y\\\\&\\quad+(x')^2\\nabla_XX+(y')^2\\nabla_YY\\\\\n &\\quad+x'y'(\\nabla_XY+\\nabla_YX)\\\\\n &=\\left(x''-\\frac{2x'y'}{y}\\right)X\\\\\n &\\quad+\\left(y''+\\frac{(x')^2-(y')^2}{y}\\right)Y .\n\\end{aligned}$$",
        "Both components must vanish because $X,Y$ are independent.",
        "$$\\begin{aligned}\nx''-\\frac{2x'y'}{y}&=0,\\\\\ny''+\\frac{(x')^2-(y')^2}{y}&=0.\n\\end{aligned}$$",
        "The first equation also gives a useful conserved quantity.",
        "$$\\begin{aligned}\n&\\frac{d}{dt}\\left(\\frac{x'}{y^2}\\right)\\\\\n&=\\frac{x''}{y^2}-\\frac{2x'y'}{y^3}\\\\\n&=\\frac1{y^2}\\left(x''-\\frac{2x'y'}y\\right)=0.\n\\end{aligned}$$"
      ],
      [
        "Test the two kinds of curve",
        "For a vertical curve, $x'=0$ so the first equation is automatic. Since $y>0$, divide the second by $y$.",
        "$$\\begin{aligned}\n0&=\\frac{y''}y-\\frac{(y')^2}{y^2}=(\\log y)'',\\\\\n\\log y&=at+b,\\qquad y=e^be^{at}.\n\\end{aligned}$$",
        "For $\\gamma(t)=(0,e^t)$ take $a=1$, $b=0$. Direct substitution checks both acceleration and speed.",
        "$$\\begin{aligned}\ny''-\\frac{(y')^2}y&=e^t-\\frac{e^{2t}}{e^t}=0,\\\\\n\\|\\dot\\gamma\\|^2&=\\frac{0^2+e^{2t}}{e^{2t}}=1.\n\\end{aligned}$$",
        "For a horizontal curve, $y=y_0>0$ gives $y'=y''=0$. The two equations reduce to",
        "$$\\begin{aligned}\nx''&=0\\quad\\Longrightarrow\\quad x(t)=at+b,\\\\\n0&=\\frac{(x')^2}{y_0}=\\frac{a^2}{y_0}\\\\\n\\Longrightarrow a&=0.\n\\end{aligned}$$",
        "The curve must be constant, even if its parametrization was left unspecified."
      ],
      [
        "Keep the order of the curvature terms",
        "Since $[X,Y]=0$, do Carmo’s convention gives $R(X,Y)X=\\nabla_Y\\nabla_XX-\\nabla_X\\nabla_YX$. Use $Y(1/y)=-1/y^2$ and $X(1/y)=0$.",
        "$$\\begin{aligned}\n\\nabla_Y(Y/y)&=Y(1/y)Y+\\tfrac1y\\nabla_YY\\\\\n&=-\\frac Y{y^2}-\\frac Y{y^2}=-\\frac{2Y}{y^2},\\\\\n\\nabla_X(-X/y)&=-X(1/y)X-\\tfrac1y\\nabla_XX\\\\\n&=0-\\tfrac1y\\frac Yy=-\\frac{Y}{y^2},\\\\\nR(X,Y)X&=-\\frac{2Y}{y^2}+\\frac{Y}{y^2}=-\\frac Y{y^2}.\n\\end{aligned}$$"
      ],
      [
        "Normalize the coordinate plane",
        "The coordinate fields are orthogonal with squared lengths $y^{-2}$. The numerator and the Gram determinant are",
        "$$\\begin{aligned}\nN&=\\ip{R(X,Y)X}{Y}\\\\\n&=-y^{-2}\\ip{Y}{Y}=-y^{-4},\\\\\nD&=\\|X\\|^2\\|Y\\|^2-\\ip{X}{Y}^2\\\\\n&=y^{-2}y^{-2}-0=y^{-4},\\\\\nK&=N/D=-1.\n\\end{aligned}$$",
        "This holds at every point, and the tangent plane is the only two-plane on this surface."
      ]
    ],
    "check": "The coordinate fields vary in length. Omitting the Gram determinant would produce a spurious dependence on $y$."
  },
  "II.7": {
    "steps": [
      [
        "Set up the region",
        "The semicircle satisfies $x^2+y^2=1$ with $y>0$. Cosine decreases on $(0,\\pi)$, so $\\cos\\beta<\\cos\\alpha$. The region is",
        "$$\\begin{aligned}\n\\cos\\beta&\\le x\\le\\cos\\alpha,\\\\\n\\sqrt{1-x^2}&\\le y<\\infty.\n\\end{aligned}$$",
        "The lower vertices are $(\\cos\\alpha,\\sin\\alpha)$ and $(\\cos\\beta,\\sin\\beta)$. Both heights are positive, so the lower edge stays away from $y=0$. Its lowest height is $\\min(\\sin\\alpha,\\sin\\beta)$.",
        "The third vertex is at infinity, so we will take an improper integral."
      ],
      [
        "Obtain the Riemannian area element",
        "The Gram matrix of the coordinate fields is $G=y^{-2}I_2$. A coordinate rectangle of side lengths $dx,dy$ acquires the area factor",
        "$$\\begin{aligned}\n\\det G&=g_{xx}g_{yy}-g_{xy}^2\\\\\n&=y^{-2}y^{-2}-0=y^{-4},\\\\\ndA&=\\sqrt{\\det G}\\,dx\\,dy\\\\\n&=y^{-2}\\,dx\\,dy.\n\\end{aligned}$$"
      ],
      [
        "Integrate a vertical strip",
        "For $L>1$ let $D_L$ be the part of $D$ below height $L$. At fixed $x$, the inner integral is",
        "$$\\begin{aligned}\n\\int_{\\sqrt{1-x^2}}^L \\frac{dy}{y^2}\n &=\\left[-\\frac1y\\right]_{\\sqrt{1-x^2}}^L\\\\\n &=\\frac1{\\sqrt{1-x^2}}-\\frac1L .\n\\end{aligned}$$",
        "Write $a=\\cos\\beta$, $b=\\cos\\alpha$. After the inner integration the area below the cutoff is",
        "$$\\begin{aligned}\nA_L&=\\int_a^b\\left(\\frac1{\\sqrt{1-x^2}}-\\frac1L\\right)\\,dx\\\\\n&=\\int_a^b\\frac{dx}{\\sqrt{1-x^2}}-\\frac{b-a}{L}.\n\\end{aligned}$$",
        "The truncated regions increase to $D$ and the density is positive. Since $0<b-a\\le 2$, the last term tends to zero as $L\\to\\infty$.",
        "$$\\begin{aligned}\n\\operatorname{Area}(D)&=\\lim_{L\\to\\infty}A_L\\\\\n&=\\int_{\\cos\\beta}^{\\cos\\alpha}\\frac{dx}{\\sqrt{1-x^2}}.\n\\end{aligned}$$"
      ],
      [
        "Change from position to angle",
        "Put $x=\\cos\\theta$. Then $dx=-\\sin\\theta\\,d\\theta$ and $\\sqrt{1-x^2}=|\\sin\\theta|=\\sin\\theta$ because $\\alpha\\le\\theta\\le\\beta$ lies in $(0,\\pi)$. The old lower endpoint corresponds to $\\beta$.",
        "$$\\begin{aligned}\n\\operatorname{Area}(D)&=\\int_\\beta^\\alpha\\frac{-\\sin\\theta}{\\sin\\theta}\\,d\\theta\\\\\n&=\\int_\\alpha^\\beta d\\theta\\\\\n&=[\\theta]_\\alpha^\\beta=\\beta-\\alpha.\n\\end{aligned}$$"
      ],
      [
        "Check the angle interpretation",
        "At the right vertex the tangent pointing along the arc into the triangle is $u=(-\\sin\\alpha,\\cos\\alpha)$. At the left vertex it is $v=(\\sin\\beta,-\\cos\\beta)$. The upward vertical direction is $e=(0,1)$.",
        "The factor $y^{-2}$ cancels in the cosine of the angle, so these Euclidean unit vectors give",
        "$$\\begin{aligned}\n\\cos A&=u\\cdot e=\\cos\\alpha,\\\\\n\\cos B&=v\\cdot e=-\\cos\\beta,\\\\\nA&=\\alpha,\\qquad B=\\pi-\\beta.\n\\end{aligned}$$",
        "With angle zero at the ideal vertex, the angle defect is $\\pi-(A+B)=\\beta-\\alpha$, the value found by integration."
      ]
    ],
    "check": "Both the sign of the differential and the order of the bounds change. The final area must be positive."
  },
  "II.8": {
    "steps": [
      [
        "Calculate the connection coefficients",
        "On $y>0$ put $X=\\partial_x$, $Y=\\partial_y$ and $a=\\alpha/(2y)$. For $g_{ij}=y^\\alpha\\delta_{ij}$ the inverse is $g^{ij}=y^{-\\alpha}\\delta_{ij}$. The $x$ derivatives vanish and $\\partial_y g_{ij}=\\alpha y^{\\alpha-1}\\delta_{ij}$.",
        "$$\\begin{aligned}\n\\Gamma^k_{ij}&=\\tfrac12 y^{-\\alpha}(\\partial_i g_{jk}+\\partial_j g_{ik}-\\partial_k g_{ij})\\\\\n &=a(\\delta_{iy}\\delta_{jk}+\\delta_{jy}\\delta_{ik}-\\delta_{ky}\\delta_{ij}).\n\\end{aligned}$$",
        "The lower indices are symmetric. For the six independent coefficients the diagonal form reduces the calculation to",
        "$$\\begin{aligned}\n\\Gamma^x_{xx}&=\\tfrac12y^{-\\alpha}\\partial_xg_{xx}=0,\\\\\n\\Gamma^x_{xy}&=\\tfrac12y^{-\\alpha}\\partial_yg_{xx}\\\\\n&=\\tfrac12y^{-\\alpha}\\alpha y^{\\alpha-1}=a,\\\\\n\\Gamma^x_{yy}&=-\\tfrac12y^{-\\alpha}\\partial_xg_{yy}=0.\n\\end{aligned}$$",
        "$$\\begin{aligned}\n\\Gamma^y_{xx}&=-\\tfrac12y^{-\\alpha}\\partial_yg_{xx}=-a,\\\\\n\\Gamma^y_{xy}&=\\tfrac12y^{-\\alpha}\\partial_xg_{yy}=0,\\\\\n\\Gamma^y_{yy}&=\\tfrac12y^{-\\alpha}\\partial_yg_{yy}=a.\n\\end{aligned}$$"
      ],
      [
        "Calculate the curvature vector",
        "We have $\\nabla_XX=-aY$, $\\nabla_XY=\\nabla_YX=aX$ and $\\nabla_YY=aY$. Using $X(a)=0$ and $Y(a)=a'$,",
        "$$\\begin{aligned}\n\\nabla_Y\\nabla_XX&=\\nabla_Y(-aY)\\\\\n&=-Y(a)Y-a\\nabla_YY\\\\\n&=(-a'-a^2)Y,\\\\\n\\nabla_X\\nabla_YX&=\\nabla_X(aX)\\\\\n&=X(a)X+a\\nabla_XX=-a^2Y.\n\\end{aligned}$$",
        "The fields commute. In do Carmo’s order the quadratic terms cancel.",
        "$$\\begin{aligned}\nR(X,Y)X&=(-a'-a^2+a^2)Y=-a'Y,\\\\\na'&=\\tfrac\\alpha2\\frac{d}{dy}(y^{-1})=-\\frac{\\alpha}{2y^2},\\\\\nR(X,Y)X&=\\frac{\\alpha}{2y^2}Y.\n\\end{aligned}$$"
      ],
      [
        "Divide by the squared area",
        "Since $\\ip{X}{Y}=0$ and $\\|X\\|^2=\\|Y\\|^2=y^\\alpha$, the Gram determinant is $y^{2\\alpha}$. In particular,",
        "$$\\begin{aligned}\nK(0,y)&=\\frac{\\ip{R(X,Y)X}{Y}}{y^{2\\alpha}}\\\\\n&=\\frac{\\alpha}{2y^2}\\frac{y^\\alpha}{y^{2\\alpha}}\\\\\n&=\\frac{\\alpha}{2y^{\\alpha+2}}.\n\\end{aligned}$$",
        "The answer is independent of $x$. Substitution gives $K=0$ for $\\alpha=0$ and $K=-1$ for $\\alpha=-2$."
      ],
      [
        "Test both vertical ends",
        "First compare every path with a vertical one. For any exponent put $\\lambda(y)=y^{\\alpha/2}$ and $H(y)=\\int_1^y\\lambda(s)\\,ds$. For a piecewise smooth path $c(t)=(x(t),y(t))$ on $[a,b]$,",
        "$$\\begin{aligned}\n L(c)&=\\int_a^b\\lambda(y)\\sqrt{x'^{\\,2}+y'^{\\,2}}\\,dt\\\\\n &\\ge\\int_a^b\\lambda(y)|y'|\\,dt\\\\\n &\\ge\\left|\\int_a^b(H\\circ y)'(t)\\,dt\\right|\\\\\n &=|H(y(b))-H(y(a))|.\n \\end{aligned}$$",
        "A monotone vertical segment gives equality. At an end where the vertical integral diverges, applying the bound to successive initial segments proves that every path to that end has infinite length. A finite vertical integral supplies a path escaping in finite length.",
        "Along $x=0$ we have $ds=y^{\\alpha/2}|dy|$. Put $b=1+\\alpha/2$. For $0<r<1<R$ and $b\\ne0$, the lengths are",
        "$$\\begin{aligned}\nL(r,1)&=\\int_r^1 y^{b-1}\\,dy\\\\\n&=\\left[\\frac{y^b}{b}\\right]_r^1=\\frac{1-r^b}{b},\\\\\nL(1,R)&=\\int_1^R y^{b-1}\\,dy\\\\\n&=\\left[\\frac{y^b}{b}\\right]_1^R=\\frac{R^b-1}{b}.\n\\end{aligned}$$",
        "If $b>0$, the length down to zero is finite. If $b<0$, the length up to infinity is finite. Points tending to either finite-length end are Cauchy because their distances are bounded above by the remaining path lengths. They have no limit in the half-plane, whose metric topology agrees with its manifold topology.",
        "More explicitly, $L(0,1)=1/b$ when $b>0$, and $L(1,\\infty)=-1/b$ when $b<0$. Choose $y_n=1/n$ in the first case and $y_n=n$ in the second. For $p_n=(0,y_n)$ we have",
        "$$\\begin{aligned}\nd(p_n,p_m)&\\le\\left|\\int_{y_n}^{y_m} y^{b-1}\\,dy\\right|\\\\\n&=\\frac{|y_m^b-y_n^b|}{|b|}\\\\\n&\\longrightarrow 0,\n\\end{aligned}$$",
        "because both powers tend to zero in either case.",
        "When $b=0$ the two integrals are $-\\log r$ and $\\log R$, both divergent at their respective ends. We must still exclude all other ways of escaping."
      ],
      [
        "Control the height of any Cauchy sequence",
        "For $\\alpha=-2$, every piecewise smooth path $c=(x,y)$ satisfies",
        "$$\\|\\dot c\\|=\\frac{\\sqrt{(x')^2+(y')^2}}{y}\n\\ge \\frac{|y'|}{y}=|(\\log y)'|.$$",
        "$$\\begin{aligned}\n&|\\log y_n-\\log y_m|\\\\\n&=\\left|\\int_0^1\\frac{y'}y\\,dt\\right|\\\\\n&\\le\\int_0^1\\frac{|y'|}y\\,dt\\le L(c).\n\\end{aligned}$$",
        "Integrate and take the infimum over paths. For $p_n=(x_n,y_n)$ this gives $|\\log y_n-\\log y_m|\\le d(p_n,p_m)$. If $(p_n)$ is Cauchy then $\\log y_n$ has a finite limit, so $y_n\\to y_*>0$ and $y_n\\le B$ for some $B$."
      ],
      [
        "Control horizontal motion and conclude",
        "Choose $0<\\varepsilon<1$. For late $n,m$, we have $d(p_n,p_m)<\\varepsilon/2$, so a joining path of length $L<\\varepsilon$ exists. The height estimate on every initial part gives $\\log y\\le\\log B+L$, hence $y\\le eB$ along the path.",
        "$$\\begin{aligned}\n|x'|&\\le y\\|\\dot c\\|\\le eB\\|\\dot c\\|,\\\\\n|x_n-x_m|&\\le\\int_0^1|x'|\\,dt\\\\\n&\\le eB L(c)<eB\\varepsilon.\n\\end{aligned}$$",
        "Thus $x_n\\to x_*$ in $\\R$. Set $p_*=(x_*,y_*)$. For large $n$ we have $y_n\\ge y_*/2$, and the segment $c_n(t)=(1-t)p_n+tp_*$ stays above $y_*/2$. Therefore",
        "$$\\begin{aligned}\nd(p_n,p_*)&\\le L(c_n)\\\\\n&=\\int_0^1\\frac{|p_n-p_*|_{\\rm Eucl}}{(1-t)y_n+ty_*}\\,dt\\\\\n&\\le\\frac{2}{y_*}|p_n-p_*|_{\\rm Eucl}\\to0.\n\\end{aligned}$$",
        "Every Cauchy sequence then converges in the half-plane. Completeness holds exactly when $\\alpha=-2$."
      ]
    ],
    "check": "A finite escape path proves incompleteness. Two infinite vertical lengths alone do not prove completeness."
  },
  "II.9": {
    "steps": [
      [
        "Expand the first Bianchi identity",
        "Work in the space of $2\\times m$ real matrices, $m=n-2$, with $\\ip{X}{Y}=\\tr(XY^t)$. Expand the given curvature formula in all three cyclic orders.",
        "$$\\begin{aligned}\nR(X,Y)Z&=-XY^tZ+YX^tZ\\\\\n&\\quad+ZX^tY-ZY^tX,\\\\\nR(Y,Z)X&=-YZ^tX+ZY^tX\\\\\n&\\quad+XY^tZ-XZ^tY,\\\\\nR(Z,X)Y&=-ZX^tY+XZ^tY\\\\\n&\\quad+YZ^tX-YX^tZ.\n\\end{aligned}$$",
        "Each ordered product appears once with each sign, so their sum is zero."
      ],
      [
        "Choose coordinates for the plane",
        "Let $X,Y$ be orthonormal. Substitution of $Z=X$ gives the operator",
        "$$\\begin{aligned}\nL_X(Y)&=R(X,Y)X\\\\\n&=-XY^tX+YX^tX\\\\\n&\\quad+XX^tY-XY^tX\\\\\n&=YX^tX+XX^tY-2XY^tX.\n\\end{aligned}$$",
        "Then $K=\\ip{L_X(Y)}{Y}$. For orthogonal $U,V$ the map $X\\mapsto UXV^t$ preserves the inner product by cyclicity of trace. Each triple product transforms by the same rule because $U^tU=I$ and $V^tV=I$.",
        "For clarity set $P(X)=UXV^t$. One trace and one triple product suffice to check both assertions.",
        "$$\\begin{aligned}\n&\\ip{P(X)}{P(Y)}\\\\\n&=\\tr(UXV^tVY^tU^t)\\\\\n&=\\tr(XY^tU^tU)=\\tr(XY^t),\\\\\n&P(X)P(Y)^tP(Z)\\\\\n&=UXV^tVY^tU^tUZV^t\\\\\n&=U(XY^tZ)V^t=P(XY^tZ).\n\\end{aligned}$$",
        "Thus $R(P(X),P(Y))P(X)=P(L_X(Y))$, so a simultaneous transformation of both spanning vectors leaves $K$ unchanged.",
        "If $m\\ge2$, singular value decomposition therefore lets us take $X=aE_{11}+bE_{22}$ with $a,b\\ge0$ and $a^2+b^2=1$. Here $E_{ij}$ denotes a matrix unit.",
        "$$\\begin{aligned}\n1&=\\tr(XX^t)=a^2+b^2,\\\\\n0&=\\tr(XY^t)=a y_{11}+b y_{22},\\\\\n1&=\\tr(YY^t)=\\sum_{ij}y_{ij}^2.\n\\end{aligned}$$"
      ],
      [
        "Compute each term in the inner product",
        "Write $Y=(y_{ij})$. Right multiplication by $X^tX$ scales the first two columns by $a^2,b^2$ and kills the others. Left multiplication by $XX^t$ scales the two rows.",
        "$$\\begin{aligned}\nX^tX&=\\operatorname{diag}(a^2,b^2,0,\\ldots,0),\\\\\nXX^t&=\\operatorname{diag}(a^2,b^2).\n\\end{aligned}$$",
        "$$\\begin{aligned}\n\\ip{YX^tX}{Y}&=a^2\\sum_i y_{i1}^2+b^2\\sum_i y_{i2}^2,\\\\\n\\ip{XX^tY}{Y}&=a^2\\sum_j y_{1j}^2+b^2\\sum_j y_{2j}^2 .\n\\end{aligned}$$",
        "The only potentially nonzero block of $XY^tX$ is its first two columns, with entries $a^2y_{11},ab y_{21}$ in row one and $ab y_{12},b^2 y_{22}$ in row two. Hence",
        "$$\\begin{aligned}\n(XY^tX)_{ij}&=\\sum_{k=1}^{m}\\sum_{\\ell=1}^2 x_{ik}y_{\\ell k}x_{\\ell j},\\\\\n&(XY^tX)_{1:2,1:2}\\\\\n&\\quad=\\begin{pmatrix}a^2 y_{11}&ab y_{21}\\\\ab y_{12}&b^2 y_{22}\\end{pmatrix}.\n\\end{aligned}$$",
        "$$\\begin{aligned}\n&\\ip{XY^tX}{Y}\\\\\n&=a^2y_{11}^2+ab y_{21}y_{12}\\\\\n&\\quad+ab y_{12}y_{21}+b^2y_{22}^2\\\\\n&=a^2y_{11}^2+2ab y_{12}y_{21}+b^2y_{22}^2.\n\\end{aligned}$$"
      ],
      [
        "Bound the resulting quadratic form",
        "Subtract twice the last expression from the sum of the first two. Write $u=y_{12}$ and $v=y_{21}$.",
        "Put $S=\\sum_{j>2}(a^2 y_{1j}^2+b^2 y_{2j}^2)$. In the first two columns the coefficient of $y_{11}^2$ is $a^2+a^2-2a^2=0$, and the analogous coefficient for $y_{22}^2$ is zero. Hence",
        "$$\\begin{aligned}\nK-S&=(a^2+b^2)(u^2+v^2)-4abuv\\\\\n&=u^2+v^2-4abuv.\n\\end{aligned}$$",
        "Put $s=(u+v)/\\sqrt2$ and $t=(u-v)/\\sqrt2$. Then $s^2+t^2=u^2+v^2$ and $s^2-t^2=2uv$. Consequently",
        "$$\\begin{aligned}\nK-S&=s^2+t^2-2ab(s^2-t^2)\\\\\n&=(1-2ab)s^2+(1+2ab)t^2\\\\\n&=(a-b)^2s^2+(a+b)^2t^2.\n\\end{aligned}$$",
        "Since $(a\\pm b)^2\\le2(a^2+b^2)=2$ and $a^2,b^2\\le1$, we obtain",
        "$$\\begin{aligned}\n0\\le K&\\le2(s^2+t^2)+S\\\\\n&\\le2(u^2+v^2)+\\sum_{j>2}\\sum_{i=1}^{2}y_{ij}^2\\\\\n&\\le2\\sum_{ij}y_{ij}^2=2.\n\\end{aligned}$$"
      ],
      [
        "Exhibit both extrema and treat the narrow case",
        "Take $X=E_{11}$, $Y=E_{22}$. These are orthonormal and all the surviving squares vanish, so $K=0$. For the maximum take",
        "$$\\begin{aligned}\nX&=(E_{11}+E_{22})/\\sqrt2,\\\\\nY&=(E_{12}-E_{21})/\\sqrt2.\n\\end{aligned}$$",
        "Their nonzero entries are disjoint, and the sum of squares in each matrix is $1$. Thus the pair is orthonormal. Here $a=b=1/\\sqrt2$, $s=0$, $t=1$ and $S=0$, so",
        "$$K=(a+b)^2t^2=(2/\\sqrt2)^2=2.$$",
        "For $m=1$ the tangent space is two-dimensional. Its only plane has basis $X=E_{11},Y=E_{21}$. Then $X^tX=1$, $XX^tY=0$ and $Y^tX=0$, so $L_X(Y)=Y$ and $K=1$."
      ],
      [
        "Trace on the matrix units",
        "For any unit $X=(x_{ij})$, use $\\ip{A}{E_{ij}}=A_{ij}$. The three summands in $L_X(E_{ij})$ have $(i,j)$ entries $(X^tX)_{jj}$, $(XX^t)_{ii}$ and $-2x_{ij}^2$. The last follows from $XE_{ij}^tX=(Xe_j)(e_i^tX)$.",
        "For the first term we sum the same diagonal of $X^tX$ for each of the two rows. For the second we sum the diagonal of $XX^t$ once per column.",
        "$$\\begin{aligned}\n&\\sum_{ij}(E_{ij}X^tX)_{ij}\\\\\n&=\\sum_{i=1}^2\\sum_{j=1}^m(X^tX)_{jj}\\\\\n&=2\\tr(X^tX)=2,\\\\\n&\\sum_{ij}(XX^tE_{ij})_{ij}\\\\\n&=\\sum_{j=1}^m\\sum_{i=1}^2(XX^t)_{ii}\\\\\n&=m\\tr(XX^t)=m.\n\\end{aligned}$$",
        "The remaining term uses $(XE_{ij}^tX)_{ij}=x_{ij}x_{ij}$.",
        "$$\\begin{aligned}\n&\\sum_{ij}(-2XE_{ij}^tX)_{ij}\\\\\n&\\quad=-2\\sum_{ij}x_{ij}^2=-2,\\\\\nQ(X,X)&=\\sum_{ij}\\ip{L_X(E_{ij})}{E_{ij}}\\\\\n&=2+m-2=m.\n\\end{aligned}$$"
      ],
      [
        "Apply the Ricci normalization",
        "The dimension is $2m$ and $L_X(X)=0$. Taking an orthonormal basis starting with $X$ shows that the trace sums $2m-1$ sectional curvatures through $X$. Do Carmo takes their average.",
        "$$\\begin{aligned}\nQ(X,X)&=\\sum_{j=2}^{2m}K(X,e_j),\\\\\n\\Ric_p(X)&=\\frac{Q(X,X)}{2m-1}\\\\\n&=\\frac{m}{2m-1}=\\frac{n-2}{2n-5}.\n\\end{aligned}$$",
        "For $m=1$ this gives $1$, in agreement with the only sectional curvature."
      ]
    ],
    "check": "The tangent dimension is $2m$. The trace $m$ and its normalized value $m/(2m-1)$ answer different questions."
  },
  "II.10": {
    "steps": [
      [
        "Choose the plane and read the Taylor coefficients",
        "At $0$ we have $g_{ij}(0)=\\delta_{ij}$. An orthogonal coordinate change preserves $|x|^2$ and the Euclidean metric, so it leaves the given expansion unchanged. Choose the first two coordinate fields $X_1,X_2$ to span $\\sigma$.",
        "Indeed, for $x=Ou$ with $O^tO=I$ the new matrix is $O^tg(Ou)O$. Since $|Ou|=|u|$,",
        "$$\\begin{aligned}\nO^tg(Ou)O&=(1+C|u|^2)O^tO\\\\\n&\\quad+O^t o(|u|^2)O\\\\\n&=(1+C|u|^2)I+o(|u|^2).\n\\end{aligned}$$",
        "For a fixed vector $v$, restrict the metric coefficient to the line $x=tv$. Its one-variable expansion is",
        "$$g_{ij}(tv)=\\delta_{ij}+Ct^2|v|^2\\delta_{ij}+o(t^2).$$",
        "Comparison with the ordinary Taylor formula gives $D_vg_{ij}(0)=0$ and $H(v,v)=2C|v|^2\\delta_{ij}$ for $H=D^2g_{ij}(0)$. Polarize to recover mixed derivatives.",
        "$$\\begin{aligned}\n2H(v,w)&=H(v+w,v+w)\\\\\n&\\quad-H(v,v)-H(w,w)\\\\\n&=4C(v\\cdot w)\\delta_{ij}.\n\\end{aligned}$$",
        "Taking $v=e_a$, $w=e_b$ yields",
        "$$\\begin{aligned}\n\\partial_a g_{ij}(0)&=0,\\\\\n\\partial_a\\partial_b g_{ij}(0)&=2C\\delta_{ab}\\delta_{ij}.\n\\end{aligned}$$"
      ],
      [
        "Differentiate the connection before setting x to zero",
        "Start with the full formula in a neighbourhood of $0$.",
        "$$\\begin{aligned}\nP_{ijk}&=\\partial_i g_{jk}+\\partial_j g_{ik}-\\partial_k g_{ij},\\\\\n\\Gamma^\\ell_{ij}&=\\frac12\\sum_k g^{\\ell k}P_{ijk},\\\\\n&2\\partial_a\\Gamma^\\ell_{ij}\\\\\n&\\quad=\\sum_k(\\partial_a g^{\\ell k})P_{ijk}\\\\\n&\\quad+\\sum_k g^{\\ell k}\\partial_aP_{ijk}.\n\\end{aligned}$$",
        "At zero $P_{ijk}(0)=0$, so every $\\Gamma^\\ell_{ij}(0)=0$. When we differentiate, the terms with $\\partial_a g^{\\ell k}$ vanish there for the same reason. Since $g^{\\ell k}(0)=\\delta_{\\ell k}$, the remaining terms are",
        "$$\\begin{aligned}\n&2\\partial_a\\Gamma^\\ell_{ij}(0)\\\\\n&=\\partial_aP_{ij\\ell}(0)\\\\\n&=\\partial_a\\partial_i g_{j\\ell}(0)+\\partial_a\\partial_j g_{i\\ell}(0)\\\\\n&\\quad-\\partial_a\\partial_\\ell g_{ij}(0),\\\\\n&\\partial_a\\Gamma^\\ell_{ij}(0)\\\\\n&=C(\\delta_{ai}\\delta_{j\\ell}+\\delta_{aj}\\delta_{i\\ell}\\\\\n&\\qquad-\\delta_{a\\ell}\\delta_{ij}).\n\\end{aligned}$$"
      ],
      [
        "Expand both second derivatives",
        "Write $X_i=\\partial_i$. Apply the product rule to each coefficient of the inner derivative.",
        "$$\\begin{aligned}\n&\\nabla_{X_a}\\nabla_{X_i}X_j\\\\\n&=\\sum_k\\nabla_{X_a}(\\Gamma^k_{ij}X_k)\\\\\n&=\\sum_k(\\partial_a\\Gamma^k_{ij})X_k\\\\\n&\\quad+\\sum_{k,\\ell}\\Gamma^k_{ij}\\Gamma^\\ell_{ak}X_\\ell.\n\\end{aligned}$$",
        "At zero the products vanish. Also $[X_1,X_2]=0$. With do Carmo’s order and the orthonormal basis at zero this gives",
        "$$\\begin{aligned}\nK(\\sigma)&=\\ip{R(X_1,X_2)X_1}{X_2}_0\\\\\n&=\\ip{\\nabla_{X_2}\\nabla_{X_1}X_1}{X_2}_0\\\\\n&\\quad-\\ip{\\nabla_{X_1}\\nabla_{X_2}X_1}{X_2}_0\\\\\n&=\\partial_2\\Gamma^2_{11}(0)-\\partial_1\\Gamma^2_{21}(0).\n\\end{aligned}$$"
      ],
      [
        "Evaluate the surviving indices",
        "In the first term $(a,i,j,\\ell)=(2,1,1,2)$ and in the second $(1,2,1,2)$. Substitution gives",
        "$$\\begin{aligned}\n\\partial_2\\Gamma^2_{11}(0)&=C(0+0-1)=-C,\\\\\n\\partial_1\\Gamma^2_{21}(0)&=C(0+1-0)=C,\\\\\nK(\\sigma)&=-C-C=-2C .\n\\end{aligned}$$",
        "We began with an arbitrary two-plane, so this value holds for every plane at the origin."
      ]
    ],
    "check": "A Christoffel symbol can vanish at the origin and still have nonzero derivative there. Read the second derivatives from Taylor’s theorem."
  },
  "II.11": {
    "steps": [
      [
        "Compute the bracket on the coordinates",
        "On $\\R^3$ let $X=\\partial_x-y\\partial_t$ and $Y=\\partial_y+x\\partial_t$. Write $\\Delta=\\operatorname{span}\\{X,Y\\}$. Use $[X,Y]f=X(Yf)-Y(Xf)$ on the three coordinate functions.",
        "For any smooth $f$, let subscripts denote coordinate derivatives. Expanding the differential operators gives",
        "$$\\begin{aligned}\nX(Yf)&=(\\partial_x-y\\partial_t)(f_y+x f_t)\\\\\n&=f_{xy}+f_t+x f_{xt}\\\\\n&\\quad-y f_{ty}-xy f_{tt},\\\\\nY(Xf)&=(\\partial_y+x\\partial_t)(f_x-y f_t)\\\\\n&=f_{yx}-f_t-y f_{yt}\\\\\n&\\quad+x f_{tx}-xy f_{tt}.\n\\end{aligned}$$",
        "Mixed derivatives commute, so subtracting cancels every second derivative and leaves $2f_t$. The same result follows more quickly from the three coordinates.",
        "$$\\begin{aligned}\n[X,Y]x&=X(0)-Y(1)=0,\\\\\n[X,Y]y&=X(1)-Y(0)=0,\\\\\n[X,Y]t&=X(x)-Y(-y)=1-(-1)=2 .\n\\end{aligned}$$",
        "Therefore $[X,Y]=2\\partial_t$ everywhere."
      ],
      [
        "Check whether the bracket belongs to the plane",
        "At any point a vector in $\\Delta$ has the form",
        "$$\\begin{aligned}\naX+bY&=a\\partial_x+b\\partial_y\\\\\n&\\quad+(-ay+bx)\\partial_t.\n\\end{aligned}$$",
        "Equality with $2\\partial_t$ would force $a=b=0$ by the first two components, and then the last component would be zero. Thus $\\Delta$ fails involutivity at every point.",
        "Equivalently, the matrix whose columns are $X,Y,[X,Y]$ has determinant",
        "$$\\det\\begin{pmatrix}1&0&0\\\\0&1&0\\\\-y&x&2\\end{pmatrix}=2.$$",
        "Thus the two original fields and their bracket span the full tangent space at every point."
      ],
      [
        "Solve the two annihilation equations",
        "Since $\\partial_t$ is transverse, normalize the desired form by $\\omega(\\partial_t)=1$. Set $\\omega=dt+A\\,dx+B\\,dy$. We require",
        "$$\\begin{aligned}\n0&=dt(X)+A\\,dx(X)+B\\,dy(X)\\\\\n&=-y+A,\\\\\n0&=dt(Y)+A\\,dx(Y)+B\\,dy(Y)\\\\\n&=x+B.\n\\end{aligned}$$",
        "Thus $\\omega=dt+y\\,dx-x\\,dy$. Its kernel has dimension two because it is nonzero. The independent fields $X,Y$ lie in that kernel, so $\\ker\\omega=\\Delta$."
      ],
      [
        "Calculate the exterior derivative",
        "Use $d^2=0$ and the product rule.",
        "$$\\begin{aligned}\nd\\omega&=d(dt)+d(y\\,dx)-d(x\\,dy)\\\\\n &=dy\\wedge dx-dx\\wedge dy\\\\\n &=-2\\,dx\\wedge dy.\n\\end{aligned}$$",
        "In particular $d\\omega(X,Y)=-2(1\\cdot1-0\\cdot0)=-2$.",
        "The same obstruction appears in the three-form. Both terms containing a repeated coordinate differential vanish.",
        "$$\\begin{aligned}\n&\\omega\\wedge d\\omega\\\\\n&=-2(dt+y\\,dx-x\\,dy)\\wedge dx\\wedge dy\\\\\n&=-2\\,dt\\wedge dx\\wedge dy\\ne0.\n\\end{aligned}$$"
      ],
      [
        "Rule out every other defining form",
        "If $\\ker\\eta=\\Delta$, then $\\eta(X)=\\eta(Y)=0$ identically and $\\eta(\\partial_t)\\ne0$ everywhere. The defining formula for the exterior derivative gives",
        "$$\\begin{aligned}\n&d\\eta(X,Y)\\\\\n&=X(\\eta(Y))-Y(\\eta(X))\\\\\n&\\quad-\\eta([X,Y])\\\\\n&=-2\\eta(\\partial_t)\\ne0.\n\\end{aligned}$$",
        "Hence no defining form can be closed, even locally. Frobenius also excludes an integral surface tangent everywhere to these planes.",
        "In particular, an integrating factor cannot help. A form with this kernel is $\\eta=f\\omega$ for the nowhere-zero function $f=\\eta(\\partial_t)$, because both sides agree on the basis $X,Y,\\partial_t$. Then",
        "$$\\begin{aligned}\n&d(f\\omega)(X,Y)\\\\\n&=(df\\wedge\\omega)(X,Y)+f\\,d\\omega(X,Y)\\\\\n&=X(f)\\omega(Y)-Y(f)\\omega(X)-2f\\\\\n&=-2f\\ne0.\n\\end{aligned}$$"
      ]
    ],
    "check": "Showing $d\\omega\\ne0$ tests one choice. The bracket identity rules out all defining forms at once."
  }
};
