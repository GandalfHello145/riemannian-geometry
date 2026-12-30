const board3 = {
  "F2": [
    "At the north pole $p=(0,0,1)$, a vector $w$ is tangent precisely when $\\ip{p}{w}=0$. This holds for $v=(a,0,0)$ for every real $a$. Set $e=(1,0,0)$ and use the plane spanned by $p$ and $e$.",
    "$$\\begin{aligned}\\gamma(t)&=\\cos(at)p+\\sin(at)e,\\\\|\\gamma(t)|^2&=\\cos^2(at)+\\sin^2(at)=1,\\\\\\gamma'(t)&=-a\\sin(at)p+a\\cos(at)e,\\\\\\gamma(0)&=p,\\qquad \\gamma'(0)=ae=v.\\end{aligned}$$",
    "For the induced metric, the covariant acceleration is the tangential projection of the ordinary acceleration. The unit normal at $\\gamma(t)$ is $\\gamma(t)$ itself.",
    "$$\\begin{aligned}\\gamma''(t)&=-a^2\\cos(at)p-a^2\\sin(at)e\\\\&=-a^2\\gamma(t),\\\\\\ip{\\gamma''}{\\gamma}&=-a^2|\\gamma|^2=-a^2,\\\\D_t\\gamma'&=\\gamma''-\\ip{\\gamma''}{\\gamma}\\gamma\\\\&=-a^2\\gamma+a^2\\gamma=0.\\end{aligned}$$",
    "Thus $\\gamma$ is the unique geodesic with the prescribed data, including the constant solution for $a=0$. The exponential map evaluates it at time one.",
    "$$\\begin{aligned}\\exp_p(v)&=\\gamma(1)=(\\sin a,0,\\cos a),\\\\\\exp_p(\\pi e)&=(0,0,-1)=\\exp_p(-\\pi e).\\end{aligned}$$",
    "The last equality gives two distinct initial velocities with the same endpoint. Local invertibility near $0$ therefore does not imply global injectivity."
  ],
  "F3": [
    "Work in a normal ball where $\\exp_p$ is a diffeomorphism. For $r>0$ in this ball, write $q=\\exp_p(v)$ with $|v|=r$. Every tangent vector $W$ to the geodesic sphere at $q$ comes from a curve on the sphere. Lift the curve by $\\exp_p^{-1}$ to $v(s)$, where $v(0)=v$ and $w=v'(0)$.",
    "$$\\begin{aligned}|v(s)|^2&=r^2,\\\\0&=\\left.\\frac{d}{ds}\\right|_{0}|v(s)|^2\\\\&=2\\ip{v}{w},\\\\W&=(d\\exp_p)_v w.\\end{aligned}$$",
    "To see the Gauss lemma in this case, vary the whole radial geodesic by $F(t,s)=\\exp_p(tv(s))$. Write $T=\\partial_tF$ and $S=\\partial_sF$. For each $s$ the curve starts at $p$ with speed $r$ and satisfies $D_tT=0$. Its speed stays $r$ because $\\partial_t|T|^2=2\\ip{D_tT}{T}=0$.",
    "$$\\begin{aligned}&\\partial_t\\ip{T}{S}\\\\&=\\ip{D_tT}{S}+\\ip{T}{D_tS}\\\\&=\\ip{T}{D_sT}\\\\&=\\tfrac12\\partial_s|T|^2\\\\&=\\tfrac12\\partial_s(r^2)=0.\\end{aligned}$$",
    "Here metric compatibility gives the product rule and zero torsion gives $D_tS=D_sT$. Since $F(0,s)=p$, we have $S(0,s)=0$. Hence the inner product stays zero up to $t=1$.",
    "$$\\begin{aligned}T(1,0)&=(d\\exp_p)_v v,\\\\S(1,0)&=(d\\exp_p)_v w=W,\\\\\\ip{T(1,0)}{W}&=0=\\ip{v}{w}.\\end{aligned}$$",
    "The radial velocity is nonzero and perpendicular to every tangent vector of the sphere. Dividing by $r$ gives its outward unit normal."
  ],
  "F4": [
    "Choose $R>0$ so that $\\exp_p$ is a diffeomorphism on $B_R(0)$. Let $0<|v|<R$ and let $c:[a,b]\\to\\exp_p(B_R(0))$ be piecewise smooth from $p$ to $\\exp_p(v)$. The case $v=0$ follows from nonnegativity of length.",
    "After the last time $t_0$ when $c(t_0)=p$, write $\\xi=\\exp_p^{-1}(c)$, $r=|\\xi|$ and $u=\\xi/r$. At smooth points with $t>t_0$, use $A=(d\\exp_p)_{\\xi(t)}$.",
    "$$\\begin{aligned}\\ip{u}{u}&=1\\ \\Longrightarrow\\ \\ip{u}{u'}=0,\\\\\\xi'&=r'u+ru',\\\\c'&=A\\xi'=r'Au+rAu'.\\end{aligned}$$",
    "The Gauss lemma gives $\\ip{A\\xi}{Aw}=\\ip{\\xi}{w}$ for every $w$. Substitute $\\xi=ru$ and divide by $r>0$. First choose $w=u$, then choose $w=u'$.",
    "$$\\begin{aligned}|Au|^2&=\\ip{u}{u}=1,\\\\\\ip{Au}{Au'}&=\\ip{u}{u'}=0,\\\\|c'|^2&=(r')^2|Au|^2+2rr'\\ip{Au}{Au'}\\\\&\\quad +r^2|Au'|^2\\\\&=(r')^2+r^2|Au'|^2\\ge (r')^2.\\end{aligned}$$",
    "For $t_0<s<b$ the radius is piecewise smooth on $[s,b]$. Integrate the speed bound there, avoiding division by zero at the centre.",
    "$$\\begin{aligned}\\ell(c)&\\ge\\int_s^b |c'(t)|\\,dt\\\\&\\ge\\int_s^b |r'(t)|\\,dt\\\\&\\ge\\left|\\int_s^b r'(t)\\,dt\\right|\\\\&=\\big|r(b)-r(s)\\big|.\\end{aligned}$$",
    "As $s\\downarrow t_0$, continuity gives $r(s)\\to0$ and $r(b)=|v|$. Thus $\\ell(c)\\ge |v|$. The radial geodesic $\\gamma(t)=\\exp_p(tv)$ has constant speed $|v|$, so $\\ell(\\gamma)=\\int_0^1|v|\\,dt=|v|$.",
    "A curve leaving the normal ball must first cross the image of the sphere of radius $\\rho$ for any $|v|<\\rho<R$. Applying the bound to that first segment gives length at least $\\rho>|v|$. Taking the infimum over all curves therefore gives $d(p,\\exp_p v)=|v|$."
  ],
  "G1": [
    "Take $X=\\partial_x$, $Y=\\partial_y$ on $y>0$ and write $h=y^{-2}$. Then $g_{ij}=h\\delta_{ij}$ and $g^{ij}=h^{-1}\\delta_{ij}$. Substituting into the Levi-Civita formula and writing $h_i=\\partial_i h$ gives",
    "$$\\begin{aligned}2h\\Gamma^k_{ij}&=\\delta_{jk}h_i+\\delta_{ik}h_j\\\\&\\quad-\\delta_{ij}h_k,\\\\h_x&=0,\\qquad h_y=-2y^{-3},\\\\\\frac{h_y}{2h}&=\\frac{-2y^{-3}}{2y^{-2}}=-\\frac1y.\\end{aligned}$$",
    "For the $xx$ pair only the last term can contribute. For $xy$ the second term survives. For $yy$ the three terms combine to $h_y$ when $k=y$. Thus",
    "$$\\begin{aligned}\\Gamma^y_{xx}&=-\\frac{h_y}{2h}=\\frac1y,\\\\\\Gamma^x_{xy}&=\\Gamma^x_{yx}=\\frac{h_y}{2h}=-\\frac1y,\\\\\\Gamma^y_{yy}&=\\frac{2h_y-h_y}{2h}=-\\frac1y.\\end{aligned}$$",
    "All other coefficients vanish. In the first iterated derivative both the factor $y^{-1}$ and the vector field $Y$ vary in the $Y$ direction.",
    "$$\\begin{aligned}\\nabla_Y\\nabla_XX&=\\nabla_Y(y^{-1}Y)\\\\&=Y(y^{-1})Y+y^{-1}\\nabla_YY\\\\&=-y^{-2}Y+y^{-1}(-y^{-1}Y)\\\\&=-2y^{-2}Y.\\end{aligned}$$",
    "For the second derivative $X(y^{-1})=0$.",
    "$$\\begin{aligned}\\nabla_X\\nabla_YX&=\\nabla_X(-y^{-1}X)\\\\&=-X(y^{-1})X-y^{-1}\\nabla_XX\\\\&=0-y^{-1}(y^{-1}Y)=-y^{-2}Y.\\end{aligned}$$",
    "Coordinate fields commute, so $[X,Y]=0$. Subtract in the order specified by do Carmo.",
    "$$\\begin{aligned}R(X,Y)X&=\\nabla_Y\\nabla_XX-\\nabla_X\\nabla_YX\\\\&\\quad+\\nabla_{[X,Y]}X\\\\&=-2y^{-2}Y-(-y^{-2}Y)\\\\&=-y^{-2}\\partial_y.\\end{aligned}$$",
    "As a sign check, the numerator $\\ip{R(X,Y)X}{Y}$ is $-y^{-4}$ and the squared area $|X\\wedge Y|^2$ is $y^{-4}$. Their quotient is $-1$."
  ],
  "G2": [
    "In III.4 the model acts by $R(X,Y)Z=c(\\ip{Y}{Z}X-\\ip{X}{Z}Y)$. To compute the numerator in do Carmo’s convention, insert $x$ in the third slot and take the inner product with $y$ in the fourth.",
    "$$\\begin{aligned}R(x,y)x&=c(\\ip{y}{x}x-\\ip{x}{x}y)\\\\&=c(0\\cdot x-1\\cdot y)=-cy,\\\\\\ip{R(x,y)x}{y}&=\\ip{-cy}{y}\\\\&=-c|y|^2=-c.\\end{aligned}$$",
    "The denominator is the squared area of the parallelogram of the basis. Orthonormality gives",
    "$$\\begin{aligned}|x\\wedge y|^2&=|x|^2|y|^2-\\ip{x}{y}^2\\\\&=1\\cdot1-0^2=1,\\\\K(\\sigma)&=\\frac{\\ip{R(x,y)x}{y}}{|x\\wedge y|^2}\\\\&=\\frac{-c}{1}=-c.\\end{aligned}$$",
    "One can also check this without orthonormality. For any independent $u,v$ in the plane the same substitution produces",
    "$$\\begin{aligned}&\\ip{R(u,v)u}{v}\\\\&=c\\big(\\ip{u}{v}^2-|u|^2|v|^2\\big)\\\\&=-c|u\\wedge v|^2.\\end{aligned}$$",
    "The squared area is positive, so it cancels. Interchanging the last two slots would reverse the sign of the numerator."
  ],
  "G3": [
    "Write $Q_{ii}=Q(z_i,z_i)$ in the orthonormal frame. The trace defining $Q_{ii}$ is a sum over $j$. When $j=i$, the term vanishes by $R(z_i,z_i)=0$. When $j\\ne i$, the denominator for sectional curvature equals one, so the summand is $K_{ij}=K_{ji}$.",
    "$$\\begin{aligned}Q_{ii}&=\\sum_{j=1}^3\\ip{R(z_i,z_j)z_i}{z_j},\\\\Q_{11}&=0+K_{12}+K_{13}=2+4=6,\\\\Q_{22}&=K_{12}+0+K_{23}=2+6=8,\\\\Q_{33}&=K_{13}+K_{23}+0=4+6=10.\\end{aligned}$$",
    "For each fixed direction there are two perpendicular frame directions. Divide by $n-1=2$ for do Carmo’s Ricci average.",
    "$$\\begin{aligned}\\Ric_p(z_1)&=Q_{11}/2=6/2=3,\\\\\\Ric_p(z_2)&=Q_{22}/2=8/2=4,\\\\\\Ric_p(z_3)&=Q_{33}/2=10/2=5.\\end{aligned}$$",
    "The normalized scalar curvature averages these three values. The unnormalized trace counts each coordinate plane twice, once from each of its two basis vectors.",
    "$$\\begin{aligned}K(p)&=\\frac{3+4+5}{3}=4,\\\\\\tr Q&=6+8+10=24\\\\&=2(K_{12}+K_{13}+K_{23}),\\\\\\frac{\\tr Q}{n(n-1)}&=\\frac{24}{3\\cdot2}=4.\\end{aligned}$$",
    "Only the diagonal of $Q$ is needed for this trace. The three given sectional curvatures do not specify the off-diagonal entries."
  ],
  "H1": [
    "Let $p$ be the initial point of the great circle, $u=\\gamma'(0)$ its unit tangent, and $e$ a unit tangent at $p$ perpendicular to $u$. The vectors $p,u,e$ are orthonormal in $\\R^3$. Rotate the initial velocity by an angle $s$.",
    "$$\\begin{aligned}u(s)&=\\cos s\\,u+\\sin s\\,e,\\\\|u(s)|^2&=\\cos^2s+\\sin^2s=1,\\\\F(t,s)&=\\cos t\\,p+\\sin t\\,u(s),\\\\F(0,s)&=p,\\qquad F_t(0,s)=u(s).\\end{aligned}$$",
    "Since $p\\perp u(s)$, each curve lies on the sphere and $F_{tt}=-F$ is normal to it. This is a variation through geodesics. Its angular derivative at $s=0$ is therefore a Jacobi field.",
    "$$\\begin{aligned}F_s(t,s)&=\\sin t\\,(-\\sin s\\,u+\\cos s\\,e),\\\\J(t)&=F_s(t,0)=\\sin t\\,e.\\end{aligned}$$",
    "Put $E(t)=e$ along $\\gamma(t)=F(t,0)$. Both $\\gamma$ and $T=\\gamma'$ lie in the plane spanned by $p,u$. Thus $E$ is tangent to the sphere and perpendicular to $T$. Since its ambient derivative vanishes, $D_tE=0$.",
    "For a second derivation, the initial values are $J(0)=0$ and $D_tJ(0)=E(0)$ since $u'(0)=e$. On the unit sphere $R(T,E)T=E$. Substitution of $J=jE$ in the Jacobi equation gives",
    "$$\\begin{aligned}D_tJ&=j'E,\\qquad D_t^2J=j''E,\\\\0&=D_t^2J+R(T,J)T=(j''+j)E,\\\\j(t)&=A\\cos t+B\\sin t,\\\\j(0)&=A=0,\\qquad j'(0)=B=1.\\end{aligned}$$",
    "Hence $J(t)=\\sin t\\,E(t)$ solves the full initial value problem and is unique. The next zero after $0$ occurs at $\\pi$, exactly when $F(\\pi,s)=-p$ for every angle $s$."
  ],
  "H2": [
    "By rotational symmetry take $p=(0,0,1)$. For $0<r<\\pi$ each unit-speed meridian minimizes up to distance $r$. Its endpoint has height $\\cos r$. The horizontal radius is $\\sqrt{1-\\cos^2r}=\\sin r>0$. Parametrize the circle by longitude $0\\le\\theta\\le2\\pi$.",
    "$$\\begin{aligned}c_r(\\theta)&=(\\sin r\\cos\\theta,\\sin r\\sin\\theta,\\cos r),\\\\c_r'(\\theta)&=\\sin r\\,(-\\sin\\theta,\\cos\\theta,0),\\\\|c_r'|^2&=\\sin^2r\\,(\\sin^2\\theta+\\cos^2\\theta)\\\\&=\\sin^2r.\\end{aligned}$$",
    "The sphere has the induced metric, so this ambient norm is the intrinsic speed. It is also the length of the angular Jacobi field at time $r$.",
    "$$\\begin{aligned}L_r&=\\int_0^{2\\pi}|c_r'(\\theta)|\\,d\\theta\\\\&=\\int_0^{2\\pi}\\sin r\\,d\\theta=2\\pi\\sin r\\\\&=2\\pi\\left(r-\\frac{r^3}{3!}+O(r^5)\\right)\\\\&=2\\pi r-\\frac{\\pi}{3}r^3+O(r^5).\\end{aligned}$$",
    "To compare with III.7, isolate the cubic coefficient. Dividing the remainder by $r^3$ leaves $O(r^2)$, which tends to zero.",
    "$$\\begin{aligned}-\\frac{\\pi}{3}K(p)&=\\lim_{r\\downarrow0}\\frac{L_r-2\\pi r}{r^3}\\\\&=\\lim_{r\\downarrow0}\\left(-\\frac{\\pi}{3}+O(r^2)\\right)\\\\&=-\\frac{\\pi}{3}.\\end{aligned}$$",
    "Thus $K(p)=1$. The negative correction means that a small spherical circle is shorter than a Euclidean circle of equal geodesic radius, in agreement with $\\sin r<r$."
  ]
};
