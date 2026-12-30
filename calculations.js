const calculations = {
  "A1": [
    "The transition $T_{\\beta\\alpha}=x_\\beta^{-1}\\circ x_\\alpha$ first reconstructs a point of the sphere. Put $u=2/7$, $v=3/7$. Since $x_3>0$, take the positive square root.",
    "$$\\begin{aligned}x_3^2&=1-u^2-v^2\\\\&=1-\\frac{4+9}{49}=\\frac{36}{49},\\\\x_\\alpha(u,v)&=(2/7,3/7,6/7).\\end{aligned}$$",
    "The inverse $x_\\beta^{-1}$ reads off coordinates two and three. Therefore $T_{\\beta\\alpha}(2/7,3/7)=(3/7,6/7)$. Both the first and third entries of the point are positive, so it lies in the required overlap."
  ],
  "A2": [
    "A set $U$ is open exactly when $x_\\alpha^{-1}(U)$ is open in the parameter line. The cubic is strictly increasing, so $-8<t^3<1$ is equivalent to $-2<t<1$. Apply the same test to each candidate.",
    "$$\\begin{aligned}x_\\alpha^{-1}((-8,1))&=(-2,1),\\\\x_\\alpha^{-1}([-8,1))&=[-2,1),\\\\x_\\alpha^{-1}(\\{0\\})&=\\{0\\}.\\end{aligned}$$",
    "Only $(-8,1)$ has open inverse image. In the second case every interval around $-2$ extends outside the inverse image. In the third case the same happens at $0$."
  ],
  "A3": [
    "A velocity acts on a function by differentiating its restriction to the curve. Substitute all three components into $f(x,y,z)=xz+3y$.",
    "$$\\begin{aligned}(f\\circ\\alpha)(t)&=2t\\sqrt{1-5t^2}-3t,\\\\\\frac{d}{dt}\\sqrt{1-5t^2}&=\\frac{-10t}{2\\sqrt{1-5t^2}},\\\\(f\\circ\\alpha)'(t)&=2\\sqrt{1-5t^2}-\\frac{10t^2}{\\sqrt{1-5t^2}}-3.\\end{aligned}$$",
    "At zero this gives $\\alpha'(0)f=2-0-3=-1$. As a check, the ambient velocity is $(2,-1,0)$ and the gradient at $(0,0,1)$ is $(1,3,0)$. Their dot product is also $-1$."
  ],
  "A4": [
    "Differentiate each component first and evaluate the Jacobian at the specified point.",
    "$$\\begin{aligned}D\\varphi(x,y)&=\\begin{pmatrix}2x&0\\\\y&x\\end{pmatrix},\\\\D\\varphi(0,2)\\begin{pmatrix}a\\\\b\\end{pmatrix}&=\\begin{pmatrix}0&0\\\\2&0\\end{pmatrix}\\begin{pmatrix}a\\\\b\\end{pmatrix}\\\\&=\\begin{pmatrix}0\\\\2a\\end{pmatrix}.\\end{aligned}$$",
    "A vector lies in the kernel precisely when $2a=0$. The variable $b$ is free, so every solution is $b(0,1)$. The kernel is $\\operatorname{span}\\{(0,1)\\}$."
  ],
  "A5": [
    "The differential of $F\\times F$ acts separately on the two parameter directions. First note how the factor $2\\pi$ cancels.",
    "$$\\begin{aligned}F'(t)&=\\frac{2\\pi}{2\\pi}(-\\sin(2\\pi t),\\cos(2\\pi t)),\\\\|F'(t)|^2&=\\sin^2(2\\pi t)+\\cos^2(2\\pi t)=1.\\end{aligned}$$",
    "At any parameter pair $(s,t)$, the two image velocities occupy orthogonal coordinate planes in $\\R^4$.",
    "$$\\begin{aligned}d(F\\times F)_{(s,t)}(3,4)&=(3F'(s),4F'(t)),\\\\|d(F\\times F)_{(s,t)}(3,4)|^2&=9|F'(s)|^2+16|F'(t)|^2\\\\&=9+16=25.\\end{aligned}$$",
    "Taking the positive square root gives length $5$."
  ],
  "A6": [
    "For a linear coordinate change on the oriented plane, put the two image basis vectors in the columns of the Jacobian. The sign of its determinant tells whether the ordered basis keeps its orientation.",
    "$$\\begin{aligned}(-v,2u)&:\\quad\\det\\begin{pmatrix}0&-1\\\\2&0\\end{pmatrix}=0-(-1)2=2,\\\\(v,2u)&:\\quad\\det\\begin{pmatrix}0&1\\\\2&0\\end{pmatrix}=0-2=-2,\\\\(-2u,v)&:\\quad\\det\\begin{pmatrix}-2&0\\\\0&1\\end{pmatrix}=-2.\\end{aligned}$$",
    "Only $(u,v)\\mapsto(-v,2u)$ has positive determinant. Swapping the coordinates reverses orientation once, and changing one sign reverses it again."
  ],
  "B1": [
    "Write the vector field as the differential operator $X=-y\\partial_x+x\\partial_y$. Treat the other coordinates as fixed in each partial derivative.",
    "$$\\begin{aligned}\\partial_x(xy)&=y,\\qquad \\partial_y(xy)=x,\\\\Xf&=(-y)y+x(x)+0\\cdot0\\\\&=x^2-y^2.\\end{aligned}$$",
    "The minus sign comes from the first component of $X$. For example, at $(0,1,0)$ the field points in the negative $x$ direction and $Xf=-1$."
  ],
  "B2": [
    "An integral curve satisfies $\\gamma'(t)=X(\\gamma(t))$ and $\\gamma(0)=(1,0)$. In coordinates,",
    "$$\\begin{aligned}x'(t)&=1,\\qquad y'(t)=0,\\\\x(t)&=1+\\int_0^t1\\,ds=1+t,\\\\y(t)&=0+\\int_0^t0\\,ds=0.\\end{aligned}$$",
    "The formula reaches the excluded point exactly when $1+t=0$, so $t=-1$ cannot lie in the domain. The maximal interval containing $0$ is $I(p)=(-1,\\infty)$. Values below $-1$ belong to a separate interval and cannot extend this solution through the missing point."
  ],
  "B3": [
    "The flow solves $x'=y$, $y'=x$. Add and subtract to decouple these equations. Set $u=x+y$ and $v=x-y$.",
    "$$\\begin{aligned}u'&=y+x=u,\\qquad u(0)=0,\\\\v'&=y-x=-v,\\qquad v(0)=2,\\\\u(t)&=0,\\qquad v(t)=2e^{-t}.\\end{aligned}$$",
    "Recover the original coordinates and substitute $t=\\log 2$.",
    "$$\\begin{aligned}x(t)&=(u+v)/2=e^{-t},\\\\y(t)&=(u-v)/2=-e^{-t},\\\\\\varphi_{\\log 2}(1,-1)&=(1/2,-1/2).\\end{aligned}$$",
    "The data lie on the contracting line $y=-x$, which explains why both absolute values decrease."
  ],
  "B4": [
    "For a coordinate function $h$ the corresponding coefficient is ${[X,Y]}h=X(Yh)-Y(Xh)$. Here $Xt=-y$ and $Yt=x$. Compute all three coefficients.",
    "$$\\begin{aligned}{[X,Y]}x&=X(0)-Y(1)=0,\\\\{[X,Y]}y&=X(1)-Y(0)=0,\\\\{[X,Y]}t&=X(x)-Y(-y)\\\\&=1-(-1)=2.\\end{aligned}$$",
    "Reassemble the vector field to obtain ${[X,Y]}=2\\partial_t$. Reversing the bracket order would change its sign."
  ],
  "C1": [
    "Evaluate the pullback on $\\partial_t$. The differential sends this vector to $\\partial_x+2t\\partial_y$ at $\\varphi(t)=(t,t^2)$. The coefficient $x$ is evaluated at that same point.",
    "$$\\begin{aligned}\\big(\\delta\\varphi(x\\,dy)\\big)_t(\\partial_t)&=x(\\varphi(t))\\,dy_{\\varphi(t)}(d\\varphi_t\\partial_t)\\\\&=t\\big(dy(\\partial_x)+2t\\,dy(\\partial_y)\\big)\\\\&=t(0+2t)=2t^2.\\end{aligned}$$",
    "Since $dt(\\partial_t)=1$ and the domain is one-dimensional, the pulled-back form is $2t^2\\,dt$."
  ],
  "C2": [
    "Use $d(f\\,\\eta)=df\\wedge\\eta+f\\,d\\eta$ and $d(dx)=d(dy)=0$. Differentiate the two coefficient functions before collecting terms.",
    "$$\\begin{aligned}d\\beta&=d(y^2)\\wedge dx+d(xy)\\wedge dy\\\\&=2y\\,dy\\wedge dx+(y\\,dx+x\\,dy)\\wedge dy\\\\&=-2y\\,dx\\wedge dy+y\\,dx\\wedge dy\\\\&=-y\\,dx\\wedge dy.\\end{aligned}$$",
    "The sign changes when $dy\\wedge dx$ is reordered, and $dy\\wedge dy=0$ by alternation."
  ],
  "C3": [
    "Apply the defining form to an arbitrary velocity $V=a\\partial_x+b\\partial_y+c\\partial_z$ at a point with $x=2$.",
    "$$\\begin{aligned}(dz-x\\,dy)(V)&=c-2b,\\\\V\\in\\Delta&\\iff c=2b,\\\\(a,b,2b)&=a(1,0,0)+b(0,1,2).\\end{aligned}$$",
    "The two generating vectors are independent because their first two coordinates form the standard basis of $\\R^2$. The alternative pair $(1,1,2),(2,2,4)$ lies in the kernel but spans only a line."
  ],
  "C4": [
    "The identities $\\omega(X)=\\omega(Y)=0$ hold as functions on a neighborhood. Their directional derivatives therefore vanish. Use the formula for the exterior derivative of a one-form.",
    "$$\\begin{aligned}d\\omega(X,Y)&=X(\\omega(Y))-Y(\\omega(X))\\\\&\\quad-\\omega({[X,Y]}),\\\\-2&=0-0-\\omega({[X,Y]}),\\\\\\omega({[X,Y]})&=2.\\end{aligned}$$",
    "Thus the bracket has a component outside $\\ker\\omega$. Vanishing at just one point would give no control over the two derivative terms."
  ],
  "C5": [
    "Use the product rule and $d^2z=0$. Then test the resulting two-form on coordinate fields.",
    "$$\\begin{aligned}d\\omega&=d(e^x)\\wedge dz+e^x d(dz)\\\\&=e^x\\,dx\\wedge dz,\\\\d\\omega(\\partial_x,\\partial_z)&=e^x\\ne0.\\end{aligned}$$",
    "A vector $(a,b,c)$ lies in the kernel exactly when $e^xc=0$, hence $c=0$. These planes are precisely the tangent planes of the level surfaces $z=\\text{constant}$. Thus $\\ker\\omega$ is integrable. Equivalently $\\omega\\wedge d\\omega=e^{2x}dz\\wedge dx\\wedge dz=0$."
  ],
  "D1": [
    "Use the matrix $G=(g_{ij})$ of the metric in the given basis. Multiplying by the column of $v$ first keeps both off-diagonal entries visible.",
    "$$\\begin{aligned}Gv&=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\begin{pmatrix}1\\\\-1\\end{pmatrix}\\\\&=\\begin{pmatrix}2-1\\\\1-3\\end{pmatrix}=\\begin{pmatrix}1\\\\-2\\end{pmatrix},\\\\\\ip{v}{v}&=v^tGv=1\\cdot1+(-1)(-2)=3.\\end{aligned}$$",
    "The requested inner product equals the squared norm. The norm itself would be $\\sqrt3$."
  ],
  "D2": [
    "Consider the whole family $F(x,y)=(ax,by)$ for $a,b>0$. At the image point the height is $by$, and $dF(u,v)=(au,bv)$.",
    "$$\\begin{aligned}(F^*g)_{(x,y)}((u,v),(u,v))&=\\frac{a^2u^2+b^2v^2}{b^2 y^2}\\\\&=\\frac{(a/b)^2u^2+v^2}{y^2}.\\end{aligned}$$",
    "This equals $(u^2+v^2)/y^2$ for all $(u,v)$ exactly when $a=b$. Polarization then gives equality of the full metrics. Among the choices only $(x,y)\\mapsto(2x,2y)$ works, and its inverse halves both coordinates."
  ],
  "D3": [
    "At time $t$ the point has height $t>0$. The velocity is $(0,1)$, so take the square root of the metric evaluated on that velocity.",
    "$$\\begin{aligned}g_{c(t)}(c',c')&=\\frac{0^2+1^2}{t^2}=\\frac1{t^2},\\\\|c'(t)|_g&=\\sqrt{1/t^2}=1/t,\\\\L(c)&=\\int_1^{e^2}\\frac{dt}{t}\\\\&=\\log(e^2)-\\log1=2.\\end{aligned}$$",
    "The Euclidean speed is constant, while the hyperbolic speed decreases with height."
  ],
  "D4": [
    "Truncate the segment at height $\\varepsilon>0$. Its length is independent of direction, so integrate from $\\varepsilon$ up to $1$. Set $q=1+\\alpha/2$.",
    "$$\\begin{aligned}L_\\varepsilon&=\\int_\\varepsilon^1\\sqrt{y^\\alpha}\\,dy\\\\&=\\int_\\varepsilon^1y^{q-1}\\,dy\\\\&=\\begin{cases}(1-\\varepsilon^q)/q,&q\\ne0,\\\\-\\log\\varepsilon,&q=0.\\end{cases}\\end{aligned}$$",
    "If $q>0$ the limit is $1/q$. If $q<0$ the power $\\varepsilon^q$ diverges, and for $q=0$ the logarithm diverges. Thus the length is finite exactly when $1+\\alpha/2>0$, or $\\alpha>-2$."
  ],
  "E1": [
    "A connection is linear over functions in the direction argument. In the second argument apply the product rule. The Euclidean coordinate field satisfies $\\nabla_{\\partial_x}\\partial_x=0$.",
    "$$\\begin{aligned}\\nabla_{x\\partial_x}(x^2\\partial_x)&=x\\nabla_{\\partial_x}(x^2\\partial_x)\\\\&=x\\big(2x\\partial_x+x^2\\nabla_{\\partial_x}\\partial_x\\big)\\\\&=2x^2\\partial_x.\\end{aligned}$$",
    "The coefficient $x$ specifying the direction comes outside the derivative. Differentiating $x^3$ instead would add an extra term."
  ],
  "E2": [
    "Insert the coordinate fields into $T(X,Y)=\\nabla_XY-\\nabla_YX-{[X,Y]}$. Since mixed coordinate derivatives commute, $[\\partial_1,\\partial_2]=0$.",
    "$$\\begin{aligned}T(\\partial_1,\\partial_2)&=\\sum_k(\\Gamma^k_{12}-\\Gamma^k_{21})\\partial_k,\\\\T^2{}_{12}&=\\Gamma^2_{12}-\\Gamma^2_{21}\\\\&=4-(-1)=5.\\end{aligned}$$",
    "A Levi-Civita connection would be symmetric in these two lower indices. These coefficients describe a connection with nonzero torsion."
  ],
  "E3": [
    "In Euclidean Cartesian coordinates differentiate the component functions of $X$ along $Y=a\\partial_x+b\\partial_y$. At the point in question,",
    "$$\\begin{aligned}\\partial_x X&=(0,1),\\qquad \\partial_y X=(-1,0),\\\\\\nabla_YX&=a(0,1)+b(-1,0)=(-b,a),\\\\\\ip{\\nabla_YX}{Y}&=(-b)a+ab=0.\\end{aligned}$$",
    "The derivative rotates the vector $Y$ through a right angle, so the cancellation holds in every direction. This is the infinitesimal isometry criterion."
  ],
  "E4": [
    "The metric and inverse metric have $g_{xx}=g_{yy}=y^{-2}$, $g^{xx}=g^{yy}=y^2$ and zero mixed entries. In the Christoffel formula only the index $\\ell=y$ contributes.",
    "$$\\begin{aligned}\\Gamma^y_{xx}&=\\tfrac12\\sum_\\ell g^{y\\ell}(2\\partial_xg_{x\\ell}-\\partial_\\ell g_{xx})\\\\&=\\tfrac12 y^2(0-\\partial_y y^{-2})\\\\&=-\\tfrac12 y^2(-2y^{-3})=\\frac1y.\\end{aligned}$$",
    "The two minus signs cancel. The inverse metric contributes $y^2$, which changes the final power of $y$."
  ],
  "E5": [
    "Write the polar parametrization as $P(r,\\theta)=(r\\cos\\theta,r\\sin\\theta)$. Along the given ray $\\theta=0$ and $r=1+t>0$.",
    "$$\\begin{aligned}\\partial_\\theta P&=(-r\\sin\\theta,r\\cos\\theta),\\\\\\partial_\\theta P(1+t,0)&=(0,1+t),\\\\V(0)&=(0,1).\\end{aligned}$$",
    "A parallel field in the Euclidean plane has constant Cartesian components. Thus the unique solution is the fixed arrow $(0,1)$. Rewriting it in the moving polar basis gives",
    "$$\\begin{aligned}V(t)&=b(t)\\partial_\\theta,\\qquad b(t)(1+t)=1,\\\\b(t)&=\\frac1{1+t},\\qquad V(t)=\\frac{\\partial_\\theta}{1+t}.\\end{aligned}$$",
    "The angular coordinate vector lengthens as the radius increases. Its coefficient must decrease by the reciprocal factor."
  ],
  "F1": [
    "For $\\gamma(t)=(h(t),0)$ the Euclidean geodesic equation is $\\gamma''(t)=(h''(t),0)=0$. Compute the accelerations of the proposed parametrizations for $t>0$.",
    "$$\\begin{aligned}h(t)=3t&\\ \\Longrightarrow\\ h'=3,\\quad h''=0,\\\\h(t)=t^2&\\ \\Longrightarrow\\ h'=2t,\\quad h''=2,\\\\h(t)=\\sqrt{t}&\\ \\Longrightarrow\\ h'=\\tfrac12t^{-1/2},\\quad h''=-\\tfrac14t^{-3/2}.\\end{aligned}$$",
    "Only $(3t,0)$ has zero acceleration. All three curves trace the same ray, so the deciding feature is the parameter."
  ],
  "F2": [
    "For initial position $p$ and initial velocity $w$, integrate the Euclidean geodesic equation $\\gamma''=0$. The first integration gives $\\gamma'(t)=w$ and the second gives $\\gamma(t)=p+tw$.",
    "$$\\begin{aligned}w&=2v=(6,8),\\\\\\gamma_w(t)&=(2+6t,-1+8t),\\\\\\exp_p(2v)&=\\gamma_w(1)=(8,7).\\end{aligned}$$",
    "Equivalently run the geodesic with initial velocity $v$ for time $2$. Both descriptions include the initial point $p$."
  ],
  "F3": [
    "The radial vector in the domain of $A=(d\\exp_p)_v$ is $v$ itself. Gauss’s lemma says $\\ip{Av}{Az}=\\ip{v}{z}$ for every $z$. Use $z=w$ and then $z=v$.",
    "$$\\begin{aligned}\\ip{Av}{Aw}&=2\\cdot3+0\\cdot4=6,\\\\|Av|^2&=2^2+0^2=4,\\qquad |Av|=2,\\\\\\left\\langle Aw,\\frac{Av}{|Av|}\\right\\rangle&=\\frac{6}{2}=3.\\end{aligned}$$",
    "Only the radial inner product is needed. Gauss’s lemma alone does not determine the full length of $Aw$."
  ],
  "F4": [
    "Let $p$ be the first endpoint and $u$ the unit initial tangent. The unit-speed great circle is $\\gamma(t)=\\cos t\\,p+\\sin t\\,u$. For $q=\\gamma(5\\pi/4)$ we get",
    "$$\\begin{aligned}\\ip{p}{q}&=\\cos(5\\pi/4)=-\\frac{\\sqrt2}{2},\\\\d(p,q)&=\\arccos\\ip{p}{q}\\\\&=\\arccos(-\\sqrt2/2)=3\\pi/4.\\end{aligned}$$",
    "The spherical distance formula takes the angle in $[0,\\pi]$. Indeed the complementary arc has length $2\\pi-5\\pi/4=3\\pi/4$, shorter than the given arc."
  ],
  "G1": [
    "For the Levi-Civita connection the first Bianchi identity applies. Cycle all three letters in the same direction, keeping the order of the curvature slots fixed.",
    "$$\\begin{aligned}0&=R(X,Y)Z+R(Y,Z)X+R(Z,X)Y\\\\&=U+V+R(Z,X)Y,\\\\R(Z,X)Y&=-(U+V)=-U-V.\\end{aligned}$$",
    "As a sign check, skew symmetry in the first two slots gives $R(X,Z)Y=U+V$. That expression reverses the requested pair."
  ],
  "G2": [
    "The given vectors are not orthonormal. Compute the squared area of their parallelogram from the Gram determinant.",
    "$$\\begin{aligned}|x\\wedge y|^2&=\\det\\begin{pmatrix}4&2\\\\2&5\\end{pmatrix}\\\\&=4\\cdot5-2\\cdot2=16,\\\\K(\\sigma)&=\\frac{\\ip{R(x,y)x}{y}}{|x\\wedge y|^2}\\\\&=\\frac{-8}{16}=-\\frac12.\\end{aligned}$$",
    "The denominator uses squared area. Replacing it by the area $4$ would give an incorrect scale."
  ],
  "G3": [
    "Complete the unit vector $x$ to an orthonormal basis $e_1=x,e_2,e_3,e_4$. Skew symmetry gives $R(x,x)=0$. The remaining three terms are sectional curvatures because $(x,e_j)$ is orthonormal for $j>1$.",
    "$$\\begin{aligned}Q(x,x)&=\\sum_{j=1}^4\\ip{R(x,e_j)x}{e_j}\\\\&=0+(-2)+(-2)+(-2)=-6,\\\\\\Ric_p(x)&=\\frac{Q(x,x)}{4-1}=\\frac{-6}{3}=-2.\\end{aligned}$$",
    "Thus the ordered pair is $(-6,-2)$. The homework trace is the sum, and do Carmo’s normalization gives the average over perpendicular directions."
  ],
  "H1": [
    "Flatness makes the curvature term vanish in $D_t^2J+R(\\gamma',J)\\gamma'=0$. In a Cartesian parallel frame this reduces to $J''=0$. Integrate twice using both initial conditions.",
    "$$\\begin{aligned}J'(t)&=J'(0)+\\int_0^t0\\,ds=(0,2),\\\\J(t)&=J(0)+\\int_0^t(0,2)\\,ds\\\\&=(1,0)+(0,2t)=(1,2t),\\\\J(3)&=(1,6).\\end{aligned}$$",
    "The first component stays at its initial value because its derivative is zero."
  ],
  "H2": [
    "The Jacobi-field expansion on a smooth surface gives $L_r=2\\pi r-(\\pi/3)K(p)r^3+o(r^3)$. In both expansions subtract $2\\pi r$ and divide by $r^3$. By definition of the little-oh term, the remainder after division tends to zero.",
    "$$\\begin{aligned}\\lim_{r\\to0^+}\\frac{L_r-2\\pi r}{r^3}&=\\frac{2\\pi}{3},\\\\-\\frac{\\pi}{3}K(p)&=\\frac{2\\pi}{3},\\\\K(p)&=-\\frac3\\pi\\cdot\\frac{2\\pi}{3}=-2.\\end{aligned}$$",
    "The first equality uses the measured circumference. The second uses the Jacobi-field expansion for a smooth surface. The circle is longer than its Euclidean counterpart for small radii, which agrees with negative curvature."
  ]
};
