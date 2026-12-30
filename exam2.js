const exam2 = {
  "II.1": {
    "steps": [
      [
        "Choose the length coordinate",
        "Let $g$ be smooth and strictly positive on $\\R$. We want the length element $\\sqrt{g(x)}\\,dx$ to become $du$. Integrate from a fixed base point and differentiate back.",
        "$$u(x)=\\int_0^x\\sqrt{g(s)}\\,ds,\\qquad u'(x)=\\sqrt{g(x)}>0.$$",
        "The inverse function theorem gives smooth local inverses. Strict increase makes $u$ injective, so these inverses agree wherever they overlap."
      ],
      [
        "Check the metric and the distance",
        "For tangent vectors $v\\partial_x,w\\partial_x$, the images have components $u'v,u'w$. Their Euclidean product is",
        "$$(u'v)(u'w)=(u')^2vw=g(x)vw.$$",
        "Thus $u$ is an isometry onto its image. A straight segment lies inside that interval, so $d_g(x_1,x_2)=|u(x_2)-u(x_1)|$."
      ],
      [
        "Determine both endpoints",
        "Set $A=\\int_{-\\infty}^0\\sqrt{g(s)}\\,ds$ and $B=\\int_0^\\infty\\sqrt{g(s)}\\,ds$. Since $\\int_0^x=-\\int_x^0$ for $x<0$, the left limit of $u$ is $-A$ and the right limit is $B$.",
        "$$u(\\R)=(-A,B)=\\R\\quad\\Longleftrightarrow\\quad A=B=+\\infty.$$",
        "If an endpoint is finite, points tending to it form a Cauchy sequence with no limit in the interval. This also rules out any other isometry onto the complete Euclidean line."
      ],
      [
        "Evaluate the proposed example",
        "Here $\\sqrt{g(x)}=1/(1+x^2)$, so $u(x)=[\\arctan s]_0^x=\\arctan x$. On $-\\pi/2<t<\\pi/2$ its inverse is $x(t)=\\tan t$.",
        "$$u(x(t))=t,\\qquad \\frac{d^2}{dt^2}u(x(t))=0.$$",
        "This is the Euclidean geodesic equation in the coordinate $u$. Its speed in the original metric satisfies",
        "$$g(x(t))\\,x'(t)^2=\\frac{\\sec^4 t}{(1+\\tan^2 t)^2}=1.$$",
        "The geodesic is maximal because $x(t)$ tends to infinity in absolute value at both finite endpoints."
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
        "Since $\\varphi_{-t}(c(t))=p$, we have $V(t)=W_t(c(t))$ and $W_0=Y$."
      ],
      [
        "Differentiate at fixed q",
        "For a smooth test function $f$, the definition of the differential gives $W_t f(q)=Y(f\\circ\\varphi_t)(\\varphi_{-t}(q))$. The inner function has time derivative $Xf$ at zero. The evaluation point has velocity $-X_q$. The two terms are therefore",
        "$$\\begin{aligned}\n\\left.\\frac{d}{dt}\\right|_0 W_t f(q)\n &=Y(Xf)(q)-X(Yf)(q)\\\\\n &=[Y,X]f(q).\n\\end{aligned}$$",
        "The equality holds on every $f$, hence $\\left.\\partial_tW_t\\right|_0=[Y,X]$."
      ],
      [
        "Restore the moving base point",
        "In coordinates, write $V^k(t)=W_t^k(c(t))$ and sum repeated indices. Apply the ordinary chain rule first, then add the connection term.",
        "$$\\begin{aligned}\n\\frac{dV^k}{dt}(0)&=\\left.\\partial_t W_t^k\\right|_0(p)+X^i\\partial_iY^k(p),\\\\\n\\left(\\frac{DV}{dt}\\right)^k_{\\!0}\n &=[Y,X]^k+X^i\\partial_iY^k+\\Gamma^k_{ij}X^iY^j\\\\\n &=[Y,X]^k+(\\nabla_XY)^k .\n\\end{aligned}$$",
        "All components in the last two lines are evaluated at $p$."
      ],
      [
        "Use metric compatibility",
        "Differentiate $h(t)=\\ip{V(t)}{V(t)}$. The two product-rule terms agree by symmetry of the inner product.",
        "$$\\begin{aligned}\nh'(0)&=2\\left\\langle \\frac{DV}{dt}(0),V(0)\\right\\rangle_p\\\\\n &=2\\ip{[Y,X]+\\nabla_XY}{Y}_p .\n\\end{aligned}$$"
      ],
      [
        "Use symmetry of the connection",
        "Only now do we need zero torsion. It gives $[Y,X]=\\nabla_Y X-\\nabla_X Y$. The two copies of $\\nabla_XY$ cancel, leaving",
        "$$h'(0)=2\\ip{\\nabla_Y X}{Y}_p.$$",
        "Because a connection is linear over functions in its first argument, this depends only on the given vector $Y_p$."
      ]
    ],
    "check": "The inverse flow in the evaluation point contributes a minus sign. Differentiating the pushed field at fixed $q$ yields $[Y,X]$."
  },
  "II.3": {
    "steps": [
      [
        "Fix an arbitrary initial vector",
        "Let $v\\in T_pM$, write $c(t)=\\varphi_t(p)$ and define $h(t)=\\|(d\\varphi_t)_pv\\|^2$. The hypothesis applies to every vector $w\\in T_qM$ because it has a local extension $Y$ and $(\\nabla_YX)_q$ depends only on $Y_q=w$."
      ],
      [
        "Restart the flow at time t",
        "Fix any $t$ in the interval of definition and set $q=c(t)$ and $w=(d\\varphi_t)_pv$. For small $s$, the flow law and chain rule give",
        "$$\\begin{aligned}\n\\varphi_{t+s}&=\\varphi_s\\circ\\varphi_t,\\\\\n(d\\varphi_{t+s})_pv&=(d\\varphi_s)_qw,\\\\\nh(t+s)&=\\|(d\\varphi_s)_qw\\|^2 .\n\\end{aligned}$$"
      ],
      [
        "Prove constancy on the whole interval",
        "Apply the moving-vector formula of II.2 at $q$, with initial vector $w$.",
        "$$h'(t)=\\left.\\frac{d}{ds}\\right|_0 h(t+s)=2\\ip{\\nabla_wX}{w}_q=0.$$",
        "Since $t$ was arbitrary, $h(t)=h(0)=\\|v\\|^2$ throughout the interval. Here $(d\\varphi_0)_p$ is the identity."
      ],
      [
        "Recover the inner product",
        "For $u,v\\in T_pM$ put $L=(d\\varphi_t)_p$. Linearity gives $Lu+Lv=L(u+v)$, so polarization yields",
        "$$\\begin{aligned}\n2\\ip{Lu}{Lv}_q\n &=\\|L(u+v)\\|^2-\\|Lu\\|^2-\\|Lv\\|^2\\\\\n &=\\|u+v\\|^2-\\|u\\|^2-\\|v\\|^2\\\\\n &=2\\ip{u}{v}_p .\n\\end{aligned}$$",
        "The flow has local inverse $\\varphi_{-t}$. Each $\\varphi_t$ is therefore a local diffeomorphism preserving the metric, as required."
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
        "The differential gives $F_*(fX)=\\widetilde f\\,\\widetilde X$. The chain rule gives $\\widetilde X(\\widetilde f)=(Xf)\\circ F^{-1}$. Applying these identities before pushing back,",
        "$$\\begin{aligned}\nF_*(D_{fX}Y)&=\\widetilde f\\,\\nabla^{(2)}_{\\widetilde X}\\widetilde Y,\\\\\nF_*(D_X(fY))&=\\widetilde X(\\widetilde f)\\widetilde Y\n  +\\widetilde f\\,\\nabla^{(2)}_{\\widetilde X}\\widetilde Y .\n\\end{aligned}$$",
        "Hence $D_{fX}Y=fD_XY$ and $D_X(fY)=(Xf)Y+fD_XY$. Real bilinearity follows from that of the three operations in the definition."
      ],
      [
        "Verify zero torsion",
        "For a test function $h$ on $M_2$, use $(\\widetilde Xh)\\circ F=X(h\\circ F)$ twice.",
        "$$\\begin{aligned}\n([\\widetilde X,\\widetilde Y]h)\\circ F\n &=X(Y(h\\circ F))-Y(X(h\\circ F))\\\\\n &=[X,Y](h\\circ F).\n\\end{aligned}$$",
        "Thus $[\\widetilde X,\\widetilde Y]=F_*[X,Y]$. Symmetry of $\\nabla^{(2)}$ gives",
        "$$F_*(D_XY-D_YX)=[\\widetilde X,\\widetilde Y]=F_*[X,Y].$$",
        "Apply the inverse pushforward to obtain $D_XY-D_YX=[X,Y]$."
      ],
      [
        "Verify metric compatibility",
        "The isometry gives $g_1(Y,Z)=g_2(\\widetilde Y,\\widetilde Z)\\circ F$. Differentiate and use compatibility of $\\nabla^{(2)}$.",
        "$$\\begin{aligned}\nXg_1(Y,Z)\n &=\\big(\\widetilde Xg_2(\\widetilde Y,\\widetilde Z)\\big)\\circ F\\\\\n &=g_2(\\nabla^{(2)}_{\\widetilde X}\\widetilde Y,\\widetilde Z)\\circ F\\\\\n &\\quad+g_2(\\widetilde Y,\\nabla^{(2)}_{\\widetilde X}\\widetilde Z)\\circ F\\\\\n &=g_1(D_XY,Z)+g_1(Y,D_XZ).\n\\end{aligned}$$"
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
        "$$F_A(F_B(z))=\\frac{(ae+bh)z+(af+bk)}{(ce+dh)z+(cf+dk)}=F_{AB}(z).$$",
        "Also $F_I(z)=z$. We still need to check that the image stays in the half-plane."
      ],
      [
        "Track the change of height",
        "Multiply numerator and denominator by $c\\bar z+d$. Only the terms $ad z$ and $bc\\bar z$ in the numerator have imaginary parts.",
        "$$\\begin{aligned}\nF_A(z)&=\\frac{ac|z|^2+ad z+bc\\bar z+bd}{|cz+d|^2},\\\\\n\\operatorname{Im}F_A(z)&=\\frac{(ad-bc)y}{|cz+d|^2}=\\frac{y}{|cz+d|^2}>0 .\n\\end{aligned}$$",
        "Now $F_{A^{-1}}$ is a smooth inverse on this same domain."
      ],
      [
        "Compare lengths",
        "Using the quotient rule,",
        "$$F_A'(z)=\\frac{a(cz+d)-c(az+b)}{(cz+d)^2}=\\frac{1}{(cz+d)^2}.$$",
        "Identify a tangent vector $v$ with a complex number. Its image is $F_A'(z)v$, so its squared hyperbolic norm is",
        "$$\\frac{|F_A'(z)v|^2}{(\\operatorname{Im} F_A(z))^2}\n=\\frac{|v|^2/|cz+d|^4}{y^2/|cz+d|^4}\n=\\frac{|v|^2}{y^2}.$$",
        "Polarization gives preservation of inner products. Thus the group acts by isometries."
      ],
      [
        "Insert the metric derivatives",
        "Use $i,j,k\\in\\{x,y\\}$. The coefficients are $g_{ij}=y^{-2}\\delta_{ij}$ and $g^{ij}=y^2\\delta_{ij}$. Hence $\\partial_i g_{jk}=-2y^{-3}\\delta_{iy}\\delta_{jk}$. Contract the inverse metric in the Christoffel formula.",
        "$$\\begin{aligned}\n\\Gamma^k_{ij}\n &=\\tfrac12 y^2(\\partial_i g_{jk}+\\partial_j g_{ik}-\\partial_k g_{ij})\\\\\n &=-\\frac{\\delta_{iy}\\delta_{jk}+\\delta_{jy}\\delta_{ik}-\\delta_{ky}\\delta_{ij}}{y}.\n\\end{aligned}$$"
      ],
      [
        "Read off both coefficient matrices",
        "In row and column order $x,y$, substitute the indices in the preceding formula. For example $\\Gamma^y_{xx}=-(0+0-1)/y$ and $\\Gamma^y_{yy}=-(1+1-1)/y$.",
        "$$(\\Gamma^x_{ij})=\\frac1y\\begin{pmatrix}0&-1\\\\-1&0\\end{pmatrix},\\qquad\n(\\Gamma^y_{ij})=\\frac1y\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}.$$"
      ]
    ],
    "check": "The factors in the Euclidean speed and the height are both $|cz+d|^{-2}$. The ratio of speed to height is preserved."
  },
  "II.6": {
    "steps": [
      [
        "Write down the connection",
        "For the metric $g=y^{-2}(dx^2+dy^2)$ put $X=\\partial_x$ and $Y=\\partial_y$. From the Christoffel symbols of II.5,",
        "$$\\begin{aligned}\\nabla_XX&=\\frac{Y}{y},& \\nabla_YY&=-\\frac{Y}{y},\\\\ \\nabla_XY&=\\nabla_YX=-\\frac{X}{y}.\\end{aligned}$$"
      ],
      [
        "Expand the geodesic equation",
        "Along $\\gamma(t)=(x(t),y(t))$ we have $\\dot\\gamma=x'X+y'Y$. Differentiate the two scalar coefficients and then the basis fields.",
        "$$\\begin{aligned}\n\\frac{D\\dot\\gamma}{dt}\n &=x''X+y''Y\\\\&\\quad+(x')^2\\nabla_XX+(y')^2\\nabla_YY\\\\\n &\\quad+x'y'(\\nabla_XY+\\nabla_YX)\\\\\n &=\\left(x''-\\frac{2x'y'}{y}\\right)X\\\\\n &\\quad+\\left(y''+\\frac{(x')^2-(y')^2}{y}\\right)Y .\n\\end{aligned}$$",
        "Both components must vanish because $X,Y$ are independent."
      ],
      [
        "Test the two kinds of curve",
        "For $\\gamma(t)=(0,e^t)$ we have $x'=x''=0$ and $y'=y''=e^t$. The first component vanishes, and the second is $e^t-e^{2t}/e^t=0$. Moreover $\\|\\dot\\gamma\\|^2=e^{2t}/e^{2t}=1$.",
        "For any horizontal curve, $y=y_0>0$ gives $y'=y''=0$. The second equation forces $(x')^2/y_0=0$ and hence $x'=0$. Such a geodesic must be constant."
      ],
      [
        "Keep the order of the curvature terms",
        "Since $[X,Y]=0$, do Carmo’s convention gives $R(X,Y)X=\\nabla_Y\\nabla_XX-\\nabla_X\\nabla_YX$. Use $Y(1/y)=-1/y^2$ and $X(1/y)=0$.",
        "$$\\begin{aligned}\n\\nabla_Y(Y/y)&=-\\frac{Y}{y^2}+\\frac1y\\left(-\\frac{Y}{y}\\right)=-\\frac{2Y}{y^2},\\\\\n\\nabla_X(-X/y)&=0-\\frac1y\\frac{Y}{y}=-\\frac{Y}{y^2},\\\\\nR(X,Y)X&=-\\frac{2Y}{y^2}+\\frac{Y}{y^2}=-\\frac{Y}{y^2}.\n\\end{aligned}$$"
      ],
      [
        "Normalize the coordinate plane",
        "The coordinate fields are orthogonal with squared lengths $y^{-2}$. The numerator is $\\ip{-Y/y^2}{Y}=-y^{-4}$. Divide by the Gram determinant.",
        "$$K=\\frac{\\ip{R(X,Y)X}{Y}}{\\|X\\|^2\\|Y\\|^2-\\ip{X}{Y}^2}\n=\\frac{-y^{-4}}{y^{-4}}=-1.$$",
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
        "$$D=\\{(x,y):\\cos\\beta\\le x\\le\\cos\\alpha,\\quad y\\ge\\sqrt{1-x^2}\\}.$$",
        "The third vertex is at infinity, so we will take an improper integral."
      ],
      [
        "Obtain the Riemannian area element",
        "In the coordinates $x,y$ the metric matrix is $\\operatorname{diag}(y^{-2},y^{-2})$. Its determinant is $y^{-4}$, giving $dA=\\sqrt{y^{-4}}\\,dx\\,dy=y^{-2}\\,dx\\,dy$."
      ],
      [
        "Integrate a vertical strip",
        "For $L>1$ let $D_L$ be the part of $D$ below height $L$. At fixed $x$, the inner integral is",
        "$$\\begin{aligned}\n\\int_{\\sqrt{1-x^2}}^L \\frac{dy}{y^2}\n &=\\left[-\\frac1y\\right]_{\\sqrt{1-x^2}}^L\\\\\n &=\\frac1{\\sqrt{1-x^2}}-\\frac1L .\n\\end{aligned}$$",
        "The second term integrates to $-(\\cos\\alpha-\\cos\\beta)/L$, which tends to zero. Letting $L\\to\\infty$ leaves",
        "$$\\operatorname{Area}(D)=\\int_{\\cos\\beta}^{\\cos\\alpha}\\frac{dx}{\\sqrt{1-x^2}}.$$"
      ],
      [
        "Change from position to angle",
        "Put $x=\\cos\\theta$. Then $dx=-\\sin\\theta\\,d\\theta$ and $\\sqrt{1-x^2}=|\\sin\\theta|=\\sin\\theta$ because $\\alpha\\le\\theta\\le\\beta$ lies in $(0,\\pi)$. The old lower endpoint corresponds to $\\beta$.",
        "$$\\operatorname{Area}(D)=\\int_\\beta^\\alpha\\frac{-\\sin\\theta}{\\sin\\theta}\\,d\\theta\n=\\int_\\alpha^\\beta d\\theta=\\beta-\\alpha.$$"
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
        "Thus $\\Gamma^y_{xx}=-a$, $\\Gamma^x_{xy}=\\Gamma^x_{yx}=a$ and $\\Gamma^y_{yy}=a$. All other coefficients vanish."
      ],
      [
        "Calculate the curvature vector",
        "We have $\\nabla_XX=-aY$, $\\nabla_XY=\\nabla_YX=aX$ and $\\nabla_YY=aY$. Since $X(a)=0$, $Y(a)=a'$ and the fields commute,",
        "$$\\begin{aligned}\n\\nabla_Y\\nabla_XX&=\\nabla_Y(-aY)=(-a'-a^2)Y,\\\\\n\\nabla_X\\nabla_YX&=\\nabla_X(aX)=-a^2Y,\\\\\nR(X,Y)X&=(-a'-a^2+a^2)Y=\\frac{\\alpha}{2y^2}Y .\n\\end{aligned}$$"
      ],
      [
        "Divide by the squared area",
        "Since $\\ip{X}{Y}=0$ and $\\|X\\|^2=\\|Y\\|^2=y^\\alpha$, the Gram determinant is $y^{2\\alpha}$. In particular,",
        "$$K(0,y)=\\frac{(\\alpha/2y^2)y^\\alpha}{y^{2\\alpha}}\n=\\frac{\\alpha}{2y^{\\alpha+2}}.$$",
        "The answer is independent of $x$. Substitution gives $K=0$ for $\\alpha=0$ and $K=-1$ for $\\alpha=-2$."
      ],
      [
        "Test both vertical ends",
        "Along $x=0$ we have $ds=y^{\\alpha/2}|dy|$. Put $b=1+\\alpha/2$. For $0<r<1<R$ and $b\\ne0$, the lengths are",
        "$$\\int_r^1 y^{\\alpha/2}\\,dy=\\frac{1-r^b}{b},\\qquad\n\\int_1^R y^{\\alpha/2}\\,dy=\\frac{R^b-1}{b}.$$",
        "If $b>0$, the length down to zero is finite. If $b<0$, the length up to infinity is finite. Points tending to either finite-length end are Cauchy because their distances are bounded above by the remaining path lengths. They have no limit in the half-plane, whose metric topology agrees with its manifold topology.",
        "When $b=0$ the two integrals are $-\\log r$ and $\\log R$, both divergent at their respective ends. We must still exclude all other ways of escaping."
      ],
      [
        "Control the height of any Cauchy sequence",
        "For $\\alpha=-2$, every piecewise smooth path $c=(x,y)$ satisfies",
        "$$\\|\\dot c\\|=\\frac{\\sqrt{(x')^2+(y')^2}}{y}\n\\ge \\frac{|y'|}{y}=|(\\log y)'|.$$",
        "Integrate and take the infimum over paths. For $p_n=(x_n,y_n)$ this gives $|\\log y_n-\\log y_m|\\le d(p_n,p_m)$. If $(p_n)$ is Cauchy then $\\log y_n$ has a finite limit, so $y_n\\to y_*>0$ and $y_n\\le B$ for some $B$."
      ],
      [
        "Control horizontal motion and conclude",
        "Choose $0<\\varepsilon<1$. For late $n,m$, we have $d(p_n,p_m)<\\varepsilon/2$, so a joining path of length $L<\\varepsilon$ exists. The height estimate on every initial part gives $\\log y\\le\\log B+L$, hence $y\\le eB$ along the path.",
        "$$|x_n-x_m|\\le\\int |x'|\\,dt\\le eB\\int\\|\\dot c\\|\\,dt<eB\\varepsilon.$$",
        "Thus $x_n\\to x_*$ in $\\R$. For large $n$ the Euclidean segment to $p_*=(x_*,y_*)$ lies above $y_*/2$, giving $d(p_n,p_*)\\le(2/y_*)|p_n-p_*|_{\\mathrm{Eucl}}\\to0$. This proves completeness exactly when $\\alpha=-2$."
      ]
    ],
    "check": "A finite escape path proves incompleteness. Two infinite vertical lengths alone do not prove completeness."
  },
  "II.9": {
    "steps": [
      [
        "Expand the first Bianchi identity",
        "Work in the space of $2\\times m$ real matrices, $m=n-2$, with $\\ip{X}{Y}=\\tr(XY^t)$. Expand the given curvature formula in all three cyclic orders.",
        "$$\\begin{aligned}\nR(X,Y)Z&=-XY^tZ+YX^tZ+ZX^tY-ZY^tX,\\\\\nR(Y,Z)X&=-YZ^tX+ZY^tX+XY^tZ-XZ^tY,\\\\\nR(Z,X)Y&=-ZX^tY+XZ^tY+YZ^tX-YX^tZ .\n\\end{aligned}$$",
        "Each ordered product appears once with each sign, so their sum is zero."
      ],
      [
        "Choose coordinates for the plane",
        "Let $X,Y$ be orthonormal. Substitution of $Z=X$ gives the operator",
        "$$L_X(Y)=R(X,Y)X=YX^tX+XX^tY-2XY^tX.$$",
        "Then $K=\\ip{L_X(Y)}{Y}$. For orthogonal $U,V$ the map $X\\mapsto UXV^t$ preserves the inner product by cyclicity of trace. Each triple product transforms by the same rule because $U^tU=I$ and $V^tV=I$.",
        "If $m\\ge2$, singular value decomposition therefore lets us take $X=aE_{11}+bE_{22}$ with $a,b\\ge0$ and $a^2+b^2=1$. Here $E_{ij}$ denotes a matrix unit."
      ],
      [
        "Compute each term in the inner product",
        "Write $Y=(y_{ij})$. Right multiplication by $X^tX$ scales the first two columns by $a^2,b^2$ and kills the others. Left multiplication by $XX^t$ scales the two rows.",
        "$$\\begin{aligned}\n\\ip{YX^tX}{Y}&=a^2\\sum_i y_{i1}^2+b^2\\sum_i y_{i2}^2,\\\\\n\\ip{XX^tY}{Y}&=a^2\\sum_j y_{1j}^2+b^2\\sum_j y_{2j}^2 .\n\\end{aligned}$$",
        "The only potentially nonzero block of $XY^tX$ is its first two columns, with entries $a^2y_{11},ab y_{21}$ in row one and $ab y_{12},b^2 y_{22}$ in row two. Hence",
        "$$\\ip{XY^tX}{Y}=a^2y_{11}^2+2ab\\,y_{12}y_{21}+b^2y_{22}^2.$$"
      ],
      [
        "Bound the resulting quadratic form",
        "Subtract twice the last expression. The diagonal squares cancel. With $u=y_{12}$ and $v=y_{21}$ we obtain",
        "$$K=u^2+v^2-4abuv+\\sum_{j>2}(a^2y_{1j}^2+b^2y_{2j}^2).$$",
        "Diagonalize the first three terms by completing squares.",
        "$$u^2+v^2-4abuv\n=\\frac{(a-b)^2}{2}(u+v)^2+\\frac{(a+b)^2}{2}(u-v)^2.$$",
        "All terms are nonnegative. Since $(a\\pm b)^2\\le2(a^2+b^2)=2$ and $a^2,b^2\\le1$, we obtain $K\\le2\\sum_{ij}y_{ij}^2=2$."
      ],
      [
        "Exhibit both extrema and treat the narrow case",
        "Take $X=E_{11}$, $Y=E_{22}$. These are orthonormal and all the surviving squares vanish, so $K=0$. For the maximum take",
        "$$X=\\frac{E_{11}+E_{22}}{\\sqrt2},\\qquad Y=\\frac{E_{12}-E_{21}}{\\sqrt2}.$$",
        "Here $a=b=1/\\sqrt2$, $u=1/\\sqrt2$ and $v=-1/\\sqrt2$, so $K=1-4(1/2)(-1/2)=2$.",
        "For $m=1$ the tangent space is two-dimensional. Its only plane has basis $X=E_{11},Y=E_{21}$. Then $X^tX=1$, $XX^tY=0$ and $Y^tX=0$, so $L_X(Y)=Y$ and $K=1$."
      ],
      [
        "Trace on the matrix units",
        "For any unit $X=(x_{ij})$, use $\\ip{A}{E_{ij}}=A_{ij}$. The three summands in $L_X(E_{ij})$ have $(i,j)$ entries $(X^tX)_{jj}$, $(XX^t)_{ii}$ and $-2x_{ij}^2$. The last follows from $XE_{ij}^tX=(Xe_j)(e_i^tX)$.",
        "$$\\begin{aligned}\nQ(X,X)&=\\sum_{i=1}^{2}\\sum_{j=1}^{m}\\ip{L_X(E_{ij})}{E_{ij}}\\\\\n &=2\\tr(X^tX)+m\\tr(XX^t)-2\\sum_{ij}x_{ij}^2\\\\\n &=2+m-2=m .\n\\end{aligned}$$"
      ],
      [
        "Apply the Ricci normalization",
        "The dimension is $2m$ and $L_X(X)=0$. Taking an orthonormal basis starting with $X$ shows that the trace sums $2m-1$ sectional curvatures through $X$. Do Carmo takes their average.",
        "$$\\Ric_p(X)=\\frac{Q(X,X)}{2m-1}=\\frac{m}{2m-1}=\\frac{n-2}{2n-5}.$$",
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
        "Compare the smooth Taylor polynomial of $g_{ij}$ with $(1+C\\sum_k x_k^2)\\delta_{ij}$. The remainder has zero Taylor coefficients through degree two, giving",
        "$$\\partial_a g_{ij}(0)=0,\\qquad\n\\partial_a\\partial_b g_{ij}(0)=2C\\delta_{ab}\\delta_{ij}.$$"
      ],
      [
        "Differentiate the connection before setting x to zero",
        "Start with the full formula in a neighbourhood of $0$.",
        "$$\\Gamma^\\ell_{ij}=\\frac12\\sum_k g^{\\ell k}\n(\\partial_i g_{jk}+\\partial_j g_{ik}-\\partial_k g_{ij}).$$",
        "At zero the parenthesis vanishes, so every $\\Gamma^\\ell_{ij}(0)=0$. When we differentiate, the terms with $\\partial_a g^{\\ell k}$ vanish there for the same reason. Since $g^{\\ell k}(0)=\\delta_{\\ell k}$, the remaining terms are",
        "$$\\begin{aligned}\n\\partial_a\\Gamma^\\ell_{ij}(0)\n &=\\tfrac12(\\partial_a\\partial_i g_{j\\ell}+\\partial_a\\partial_j g_{i\\ell}\n -\\partial_a\\partial_\\ell g_{ij})(0)\\\\\n &=C(\\delta_{ai}\\delta_{j\\ell}+\\delta_{aj}\\delta_{i\\ell}\n -\\delta_{a\\ell}\\delta_{ij}).\n\\end{aligned}$$"
      ],
      [
        "Expand both second derivatives",
        "Write $X_i=\\partial_i$. The coefficient of $X_\\ell$ in $\\nabla_{X_a}\\nabla_{X_i}X_j$ is",
        "$$\\partial_a\\Gamma^\\ell_{ij}+\\sum_k\\Gamma^k_{ij}\\Gamma^\\ell_{ak}.$$",
        "At zero the products vanish. Also $[X_1,X_2]=0$. With do Carmo’s order and the orthonormal basis at zero this gives",
        "$$K(\\sigma)=\\ip{R(X_1,X_2)X_1}{X_2}_0\n=\\partial_2\\Gamma^2_{11}(0)-\\partial_1\\Gamma^2_{21}(0).$$"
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
        "$$\\begin{aligned}\n[X,Y]x&=X(0)-Y(1)=0,\\\\\n[X,Y]y&=X(1)-Y(0)=0,\\\\\n[X,Y]t&=X(x)-Y(-y)=1-(-1)=2 .\n\\end{aligned}$$",
        "Therefore $[X,Y]=2\\partial_t$ everywhere."
      ],
      [
        "Check whether the bracket belongs to the plane",
        "At any point a vector in $\\Delta$ has the form",
        "$$aX+bY=a\\partial_x+b\\partial_y+(-ay+bx)\\partial_t.$$",
        "Equality with $2\\partial_t$ would force $a=b=0$ by the first two components, and then the last component would be zero. Thus $\\Delta$ fails involutivity at every point."
      ],
      [
        "Solve the two annihilation equations",
        "Since $\\partial_t$ is transverse, normalize the desired form by $\\omega(\\partial_t)=1$. Set $\\omega=dt+A\\,dx+B\\,dy$. We require",
        "$$0=\\omega(X)=-y+A,\\qquad 0=\\omega(Y)=x+B.$$",
        "Thus $\\omega=dt+y\\,dx-x\\,dy$. Its kernel has dimension two because it is nonzero. The independent fields $X,Y$ lie in that kernel, so $\\ker\\omega=\\Delta$."
      ],
      [
        "Calculate the exterior derivative",
        "Use $d^2=0$ and the product rule.",
        "$$\\begin{aligned}\nd\\omega&=d(dt)+d(y\\,dx)-d(x\\,dy)\\\\\n &=dy\\wedge dx-dx\\wedge dy\\\\\n &=-2\\,dx\\wedge dy.\n\\end{aligned}$$",
        "In particular $d\\omega(X,Y)=-2(1\\cdot1-0\\cdot0)=-2$."
      ],
      [
        "Rule out every other defining form",
        "If $\\ker\\eta=\\Delta$, then $\\eta(X)=\\eta(Y)=0$ identically and $\\eta(\\partial_t)\\ne0$ everywhere. The defining formula for the exterior derivative gives",
        "$$\\begin{aligned}\nd\\eta(X,Y)\n &=X(\\eta(Y))-Y(\\eta(X))-\\eta([X,Y])\\\\\n &=-2\\eta(\\partial_t)\\ne0 .\n\\end{aligned}$$",
        "Hence no defining form can be closed, even locally. Frobenius also excludes an integral surface tangent everywhere to these planes."
      ]
    ],
    "check": "Showing $d\\omega\\ne0$ tests one choice. The bracket identity rules out all defining forms at once."
  }
};
