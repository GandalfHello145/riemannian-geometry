const tasks = {
  "I.1": {
    "t": "Two differentiable structures",
    "topics": [
      "A1",
      "A2",
      "A4"
    ],
    "body": "Compare $x_\\alpha(t)=t^3$ and $x_\\beta(t)=t$ on $\\R$. Why are they incompatible? Exhibit a diffeomorphism between the two structures.",
    "solution": [
      "Distinguish a coordinate change for the same point from a map that moves the point.",
      "Let $M_\\alpha$ use $x_\\alpha(t)=t^3$ and $M_\\beta$ use $x_\\beta(t)=t$. Their images cover the line. The transition $x_\\beta^{-1}\\circ x_\\alpha(t)=t^3$ is smooth.",
      "The reverse transition is $t\\mapsto\\sqrt[3]{t}$. At zero its difference quotient is $1/|t|^{2/3}$, which diverges. Thus the parametrizations are incompatible.",
      "Define $F:M_\\alpha\\to M_\\beta$ by $F(p)=\\sqrt[3]{p}$. Its inverse is $q\\mapsto q^3$. Both $x_\\beta^{-1}\\circ F\\circ x_\\alpha$ and $x_\\alpha^{-1}\\circ F^{-1}\\circ x_\\beta$ are the identity. Hence $F$ is a diffeomorphism."
    ]
  },
  "I.2": {
    "t": "The Grassmannian",
    "topics": [
      "A1",
      "A2",
      "A3"
    ],
    "body": "Let $V$ be the space of real $2\\times n$ matrices of full row rank, with $n\\ge2$. Identify its quotient by changes of row basis with $G_{2,n}(\\R)$. Prove compactness, construct charts by normalizing a minor, and check their transition maps. Deduce $\\dim G_{k,n}(\\R)$.",
    "solution": [
      "Represent a plane by the rows of a matrix. Changing its ordered basis multiplies the matrix on the left.",
      "A $2\\times n$ matrix has rank two exactly when some $2\\times2$ minor is nonzero. These open conditions cover the full-rank set. Matrices span the same row space exactly when they differ by left multiplication by an element of $\\mathrm{GL}_2(\\mathbb R)$, giving the quotient $G_{2,n}(\\mathbb R)$.",
      "Every plane has an orthonormal basis. Thus the compact set $\\{A:AA^{\\mathsf T}=I_2\\}$, closed and bounded in $\\mathbb R^{2n}$, maps continuously onto the quotient. The quotient is compact.",
      "Choose columns $I$ so $A_I$ is invertible. This condition is invariant under basis change, so it defines an open set in the quotient. Normalize to $A_I^{-1}A$. The chosen columns form $I_2$, and the remaining block $B$ is free.",
      "The block is continuous on the quotient because normalization is continuous and basis invariant. Its inverse inserts the identity columns and passes to the quotient. On another patch $J$, normalize the representative $A(B)$ by $A_J(B)^{-1}A(B)$ and read off the remaining columns. These are smooth wherever $\\det A_J(B)\\ne0$.",
      "There are $2(n-2)$ free entries. For $k$ rows the identical construction leaves a $k\\times(n-k)$ block, hence $\\dim G_{k,n}(\\mathbb R)=k(n-k)$."
    ]
  },
  "I.3": {
    "t": "Unit normals",
    "topics": [
      "A1",
      "A5",
      "A6"
    ],
    "body": "Show that a regular surface in $\\R^3$ is orientable exactly when it has a smooth unit normal. Apply this criterion to the Möbius band.",
    "solution": [
      "Compare two cross products under a change of parameters. Their ratio is a signed Jacobian.",
      "On an oriented surface use positive parametrizations $x(u,v)$ and define $N=(x_u\\times x_v)/\\|x_u\\times x_v\\|$. Regularity keeps the denominator positive.",
      "If $y=x\\circ T$, bilinearity and skew symmetry give $y_s\\times y_t=(\\det DT)(x_u\\times x_v)\\circ T$. Positive determinants make the normalized fields agree, so they define a smooth global unit normal.",
      "Conversely, given a smooth unit normal $N$, the sign of $\\langle x_u\\times x_v,N\\rangle$ is constant on each connected patch. Swap parameters where necessary to make it positive. The cross product formula forces every resulting transition determinant to be positive.",
      "For the Möbius band, identify $(0,v)$ with $(2\\pi,-v)$ on a strip. Across the seam the longitudinal direction stays fixed and the transverse direction reverses. A continuous choice of normal along the centre would return with opposite sign, impossible at the same point."
    ]
  },
  "I.4": {
    "t": "Quotient orientation",
    "topics": [
      "A2",
      "A6"
    ],
    "body": "Let a group $G$ act freely and properly discontinuously by diffeomorphisms on $M$. Show that $M/G$ is orientable exactly when $M$ admits a $G$-invariant orientation. Apply this criterion to the antipodal quotient of $S^n$. Compare $P^2(\\R)$ and $P^3(\\R)$.",
    "solution": [
      "Use the quotient projection as a local diffeomorphism and ask whether an orientation depends on the chosen lift.",
      "For the covering action let $\\pi:M\\to M/G$ denote the projection. Pull back an orientation of $M/G$ by declaring a basis positive when $d\\pi$ sends it to a positive basis. Since $\\pi\\circ g=\\pi$, every $g\\in G$ preserves the pulled-back orientation.",
      "Conversely, push a $G$-invariant orientation down by $d\\pi_p$. Another lift is $g(p)$, and $d\\pi_{g(p)}\\circ dg_p=d\\pi_p$. Invariance gives the same positive bases downstairs. Local inverses of $\\pi$ ensure continuity.",
      "Every line through the origin meets $S^n$ at an antipodal pair, so $P^n(\\mathbb R)=S^n/\\{\\pm1\\}$. Orient $S^n$ by putting the outward normal $p$ before a tangent basis.",
      "The antipodal map negates all $n+1$ entries of this ambient frame, with sign $(-1)^{n+1}$. On connected $S^n$ reversing the chosen orientation everywhere leaves this sign unchanged. Thus $P^2(\\mathbb R)$ is nonorientable and $P^3(\\mathbb R)$ orientable."
    ]
  },
  "I.5": {
    "t": "The saddle flow",
    "topics": [
      "A3",
      "B1",
      "B2",
      "B3"
    ],
    "body": "On $\\R^2$, start the integral curve of $X=y\\partial_x+x\\partial_y$ at $(a,b)$. Compute the flow, describe its trajectories near the origin and construct coordinates straightening $X$ near $(1,0)$.",
    "solution": [
      "For $X=y\\partial_x+x\\partial_y$, add and subtract the two differential equations to isolate growth and decay.",
      "For $(x(0),y(0))=(a,b)$ the equations $x'=y$, $y'=x$ give $(x+y)'=x+y$ and $(x-y)'=-(x-y)$. Thus $x+y=(a+b)e^t$ and $x-y=(a-b)e^{-t}$.",
      "Recover $x=a\\cosh t+b\\sinh t$ and $y=a\\sinh t+b\\cosh t$. This gives $\\varphi_t(a,b)=(x,y)$ for all real $t$.",
      "The product $(x+y)(x-y)=a^2-b^2$ is constant. The origin is stationary. Along $y=x$ arrows point away from the origin, along $y=-x$ toward it. Other trajectories follow hyperbola branches from the contracting asymptote toward the expanding one.",
      "Use the transverse segment $(r,0)$ near $r=1$. The parametrization $F(t,r)=\\varphi_t(r,0)=(r\\cosh t,r\\sinh t)$ has Jacobian determinant $r(\\sinh^2 t-\\cosh^2 t)=-r$. It is locally invertible at $(0,1)$, and $dF(\\partial_t)=X(F(t,r))$ straightens the field."
    ]
  },
  "I.6": {
    "t": "The bracket from a flow",
    "topics": [
      "A3",
      "A4",
      "B1",
      "B3",
      "B4"
    ],
    "body": "Let $\\varphi_t$ be the flow of $X$ and put $q_t=\\varphi_{-t}(p)$. Prove $[X,Y](p)=\\lim_{t\\to0}\\frac{Y(p)-(d\\varphi_t)_{q_t}Y(q_t)}{t}$. Why is the differential necessary?",
    "solution": [
      "Test both vectors on a smooth function $f$ near $p$. Differentiate the time dependence and the moving base point separately.",
      "Let $\\varphi_t$ be the flow of $X$ and $q_t=\\varphi_{-t}(p)$. Then $\\varphi_t(q_t)=p$. Therefore $(d\\varphi_t)_{q_t}Y(q_t)$ and $Y(p)$ both belong to $T_pM$.",
      "Write $h(t,q)=Y(f\\circ\\varphi_t)(q)$. By definition of the differential, the transported vector applied to $f$ equals $h(t,q_t)$, and $h(0,p)=Yf(p)$.",
      "Smoothness lets $Y$ differentiate the time derivative of $f\\circ\\varphi_t$. Hence $\\partial_t h(0,p)=Y(Xf)(p)$. The curve $q_t$ has velocity $-X(p)$ at zero, so its contribution is $-X(Yf)(p)$.",
      "The quotient $(h(0,p)-h(t,q_t))/t$ therefore tends to $X(Yf)(p)-Y(Xf)(p)=[X,Y](p)f$. Testing on local coordinate functions gives convergence of every vector component.",
      "Consequently $[X,Y](p)=\\lim_{t\\to0}\\frac{Y(p)-(d\\varphi_t)_{q_t}Y(q_t)}{t}$. The sign comes from subtracting the transported field."
    ]
  },
  "I.7": {
    "t": "Commuting fields",
    "topics": [
      "B1",
      "B2",
      "B4",
      "C3",
      "C4",
      "C5"
    ],
    "body": "On $\\R^3$ set $X=-y\\pa_x+x\\pa_y$ and $Y=2xz\\pa_x+2yz\\pa_y+(z^2+1-x^2-y^2)\\pa_z$. Check $[X,Y]=0$. Where does the rank change? Identify both exceptional leaves and the regular tori.",
    "solution": [
      "Use cylindrical coordinates $r=\\sqrt{x^2+y^2}$ and $\\theta$ off the axis. Check the axis separately because the angle is undefined there.",
      "The fields are $X=-y\\partial_x+x\\partial_y$ and $Y=2xz\\partial_x+2yz\\partial_y+(z^2+1-x^2-y^2)\\partial_z$. For $r>0$ these become $X=\\partial_\\theta$ and $Y=2rz\\partial_r+(z^2+1-r^2)\\partial_z$.",
      "The coefficients of $Y$ are independent of $\\theta$, so $[X,Y]=0$ off the axis and by continuity everywhere. On the axis $X=0$, $Y=(z^2+1)\\partial_z$, giving one one-dimensional leaf.",
      "For $r>0$, dependence requires $Y=0$. Solving $2rz=0$ and $z^2+1-r^2=0$ gives $z=0$, $r=1$. This circle is the other one-dimensional leaf.",
      "Put $f=(x^2+y^2+z^2+1)/r=r+(z^2+1)/r$. Then $Xf=0$ and $Yf=2rz(1-(z^2+1)/r^2)+(z^2+1-r^2)2z/r=0$. Outside the exceptional circle $df\\ne0$, so $X,Y$ span $\\ker df$.",
      "Since $f-2=((r-1)^2+z^2)/r$, all remaining levels have $c>2$. Rewrite $f=c$ as $(r-c/2)^2+z^2=c^2/4-1$. This circle lies entirely in $r>0$. Rotating it around the axis gives a connected torus, hence the whole maximal leaf."
    ]
  },
  "I.8": {
    "t": "Orthogonal planes",
    "topics": [
      "C1",
      "C2",
      "C3",
      "C4",
      "C5"
    ],
    "body": "Let $X$ be smooth and nowhere zero on an open subset of $\\R^3$, with $\\operatorname{curl}X=0$. Prove that $X^\\perp$ is involutive. Construct a local potential and identify the integral surfaces in terms of its levels.",
    "solution": [
      "Convert orthogonality to the kernel of a one-form. In three dimensions curl records the coefficients of its exterior derivative.",
      "For $X=(P,Q,R)$ put $\\omega=P\\,dx+Q\\,dy+R\\,dz$. Then $\\omega(V)=\\langle X,V\\rangle$ and $\\Delta=\\ker\\omega$ has rank two because $X$ never vanishes.",
      "The coefficients of $d\\omega$ in the order $dy\\wedge dz,dz\\wedge dx,dx\\wedge dy$ are $R_y-Q_z,P_z-R_x,Q_x-P_y$. These vanish by $\\operatorname{curl}X=0$.",
      "If $U,V$ take values in $\\Delta$, then $0=d\\omega(U,V)=U(\\omega(V))-V(\\omega(U))-\\omega([U,V])=-\\omega([U,V])$. Thus $\\Delta$ is involutive.",
      "On a small ball choose $f$ with $\\omega=df$ by the local Poincaré lemma. Then $X=\\operatorname{grad}f$ and $df\\ne0$. The regular level surfaces $f=c$ have tangent planes $\\ker df=\\Delta$, so their local connected pieces are the leaves."
    ]
  },
  "I.9": {
    "t": "Catenoid and helicoid",
    "topics": [
      "A5",
      "D1",
      "D2"
    ],
    "body": "Consider the catenoid $x^2+y^2=\\cosh^2 z$ and the helicoid swept out by the horizontal line at height $\\theta$ making angle $\\theta$ with the $x$-axis. Parametrize both surfaces, compute the induced metrics and exhibit a local isometry. Can they be globally isometric?",
    "solution": [
      "Use the catenoid height as a parameter and set the helicoid’s signed radius equal to its hyperbolic sine.",
      "Parametrize the catenoid by $C(\\theta,s)=(\\cosh s\\cos\\theta,\\cosh s\\sin\\theta,s)$ and the helicoid by $H(\\theta,r)=(r\\cos\\theta,r\\sin\\theta,\\theta)$.",
      "For $C$, the angular derivative is orthogonal to the meridian derivative. Their squared lengths are $\\cosh^2s$ and $\\sinh^2s+1=\\cosh^2s$. Thus the metric is $\\cosh^2s\\,(d\\theta^2+ds^2)$.",
      "For $H$, the angular derivative has squared length $1+r^2$, the radial derivative has squared length one, and their inner product vanishes. The metric is $(1+r^2)d\\theta^2+dr^2$.",
      "Put $r=\\sinh s$, so $dr=\\cosh s\\,ds$. The two metrics now coincide. On any patch with a single angle branch the map $C(\\theta,s)\\mapsto H(\\theta,\\sinh s)$ is a local isometry.",
      "The helicoid is diffeomorphic to $\\mathbb R^2$ because the height recovers $\\theta$ and projection onto $(\\cos\\theta,\\sin\\theta)$ recovers $r$. The catenoid is $S^1\\times\\mathbb R$, with fundamental group $\\mathbb Z$. They cannot be globally isometric."
    ]
  },
  "I.10": {
    "t": "The flat torus",
    "topics": [
      "A4",
      "A5",
      "D1",
      "D2"
    ],
    "body": "Construct an isometric embedding $\\R^n/\\mathbb Z^n\\hookrightarrow\\R^{2n}$. Check that the map descends, is injective and induces the Euclidean metric.",
    "solution": [
      "Use a different coordinate plane for each circle. Choose the radius so that one full turn has length one.",
      "Let $h(t)=(\\cos(2\\pi t),\\sin(2\\pi t))/(2\\pi)$ and define $F([x])=(h(x_1),\\ldots,h(x_n))$ on $\\mathbb R^n/\\mathbb Z^n$. Integer translations preserve each pair. The quotient projection is locally a diffeomorphism, so $F$ is smooth.",
      "If $F([x])=F([y])$, corresponding angles differ by integer multiples of $2\\pi$. Thus $x_i-y_i\\in\\mathbb Z$ for every $i$, giving $[x]=[y]$.",
      "Differentiate to get $h'(t)=(-\\sin(2\\pi t),\\cos(2\\pi t))$ with norm one. The $i$th coordinate derivative of $F$ occupies only the $i$th pair, so the derivatives are orthonormal. Therefore $\\langle dF(v),dF(w)\\rangle=\\sum_i v_iw_i$.",
      "The differential is injective and preserves the quotient metric. The torus is compact as the image of $[0,1]^n$, and $\\mathbb R^{2n}$ is Hausdorff. The continuous injection is a homeomorphism onto its image, completing the embedding proof."
    ]
  },
  "II.1": {
    "t": "Arc length on the line",
    "topics": [
      "D1",
      "D3",
      "D4",
      "F1",
      "F4"
    ],
    "body": "On $\\R$ let $ds^2=g(x)\\,dx^2$ with $g>0$ smooth. Use $u(x)=\\int_0^x\\sqrt{g(s)}\\,ds$ to flatten the metric. When is the image all of $\\R$? Check whether $x(t)=\\tan t$ is a unit-speed geodesic for $g(x)=(1+x^2)^{-2}$ and determine its maximal interval through $0$.",
    "solution": [
      "Start with the arc length coordinate. Check its image before claiming a global isometry onto the whole real line.",
      "For $ds^2=g(x)\\,dx^2$ with $g>0$ smooth, set $u(x)=\\int_0^x\\sqrt{g(s)}\\,ds$. Since $u'=\\sqrt g>0$, $u$ is a diffeomorphism onto its image, with $du^2=g(x)\\,dx^2$.",
      "The image is $(-A,B)$ where $A=\\int_{-\\infty}^0\\sqrt{g(s)}\\,ds$ and $B=\\int_0^\\infty\\sqrt{g(s)}\\,ds$. It is all of $\\mathbb{R}$ exactly when both diverge. A finite endpoint gives an incomplete interval.",
      "For $g(x)=(1+x^2)^{-2}$ we obtain $u=\\arctan x$ and the image $(-\\pi/2,\\pi/2)$. This also explains why positivity alone cannot guarantee an isometry onto the whole line.",
      "On that interval $x(t)=\\tan t$ gives $u(x(t))=t$, a unit-speed Euclidean geodesic. The isometry therefore makes $x(t)$ a unit-speed geodesic."
    ]
  },
  "II.2": {
    "t": "A moving vector",
    "topics": [
      "A4",
      "B3",
      "E1",
      "E2",
      "E3",
      "E4"
    ],
    "body": "For the flow $\\varphi_t$ of $X$, put $h(t)=\\|(d\\varphi_t)_pY(p)\\|^2$. Prove $h'(0)=2\\ip{[Y,X]+\\nabla_XY}{Y}=2\\ip{\\nabla_Y X}{Y}$. Where do you use symmetry?",
    "solution": [
      "Keep the base point fixed when differentiating the pushed vector field. Then account for the movement of the point separately.",
      "Let $\\varphi_t$ be the flow of $X$. Extend $Y_p$ locally to $Y$ and set $W_t(q)=(d\\varphi_t)_{\\varphi_{-t}(q)}Y(\\varphi_{-t}(q))$. Along $c(t)=\\varphi_t(p)$ we get $V(t)=W_t(c(t))=(d\\varphi_t)_pY_p$.",
      "At fixed $q$ we have $W_t f(q)=Y(f\\circ\\varphi_t)(\\varphi_{-t}(q))$. Differentiation at zero gives $Y(Xf)-X(Yf)=[Y,X]f$. Thus $\\partial_t W_t|_0=[Y,X]$.",
      "Along $c$, the covariant chain rule adds variation in space to variation in time. Since $W_0=Y$ and $c'(0)=X(p)$, we get $\\frac{DV}{dt}(0)=[Y,X](p)+(\\nabla_XY)(p)$.",
      "Metric compatibility applied to $h(t)=\\langle V(t),V(t)\\rangle$ yields $h'(0)=2\\langle [Y,X]+\\nabla_XY,Y\\rangle_p$.",
      "Symmetry gives $[Y,X]=\\nabla_YX-\\nabla_XY$. Hence $h'(0)=2\\langle\\nabla_YX,Y\\rangle_p$, which depends on the initial vector alone."
    ]
  },
  "II.3": {
    "t": "Killing criterion",
    "topics": [
      "B3",
      "D2",
      "E3"
    ],
    "body": "Let $X$ be a vector field on a Riemannian manifold with Levi-Civita connection $\\nabla$. Assume $\\ip{\\nabla_Y X}{Y}=0$ at every point for every tangent vector $Y$. Apply the length derivative from II.2 at each time to prove that the local flow acts by isometries on its domains.",
    "solution": [
      "For the flow of $X$, restart the length calculation at an arbitrary time $t$. A zero derivative at the initial time alone would not prove constancy.",
      "Fix $v\\in T_pM$, put $q=\\varphi_t(p)$ and $w=(d\\varphi_t)_pv$. Write $h(t)=\\lvert w\\rvert^2$. The flow law gives $h(t+s)=\\lvert(d\\varphi_s)_qw\\rvert^2$ for small $s$.",
      "Differentiate in $s$ at zero. By II.2, $h'(t)=2\\langle\\nabla_w X,w\\rangle_q=0$ under the stated hypothesis at every point.",
      "Thus $h(t)=h(0)=\\lvert v\\rvert^2$. Applying this to $u+v$, $u$ and $v$, then subtracting, shows that $d\\varphi_t$ preserves inner products by polarization.",
      "The local inverse is $\\varphi_{-t}$, so each local flow map is a local isometry and $X$ is Killing."
    ]
  },
  "II.4": {
    "t": "Invariance of the connection",
    "topics": [
      "A4",
      "D2",
      "E1",
      "E2",
      "E4"
    ],
    "body": "Let $F:(M_1,g_1)\\to(M_2,g_2)$ be an isometry, and let $\\nabla^{(i)}$ be the respective Levi-Civita connections. Prove $F_*(\\nabla^{(1)}_XY)=\\nabla^{(2)}_{F_*X}(F_*Y)$. Which two properties let you invoke uniqueness?",
    "solution": [
      "Bring the connection on the target back to the source by the isometry. Check the two properties that determine the Riemannian connection.",
      "For $F:M_1\\to M_2$ an isometry, write $F_*X=dF\\circ X\\circ F^{-1}$ and define $D_XY=(F^{-1})_*(\\nabla^{(2)}_{F_*X}F_*Y)$. This is a connection since $F_*(fY)=(f\\circ F^{-1})F_*Y$ and $(F_*X)(f\\circ F^{-1})=(Xf)\\circ F^{-1}$.",
      "The pushforward respects brackets by the commutator formula on functions. Hence $F_*(D_XY-D_YX)=[F_*X,F_*Y]=F_*[X,Y]$, so $D$ is symmetric.",
      "Differentiate $\\langle Y,Z\\rangle_1=\\langle F_*Y,F_*Z\\rangle_2\\circ F$ along $X$. Compatibility on $M_2$ yields $X\\langle Y,Z\\rangle_1=\\langle D_XY,Z\\rangle_1+\\langle Y,D_XZ\\rangle_1$.",
      "Uniqueness gives $D=\\nabla^{(1)}$. Pushing forward proves $F_*(\\nabla^{(1)}_XY)=\\nabla^{(2)}_{F_*X}F_*Y$."
    ]
  },
  "II.5": {
    "t": "Möbius isometries",
    "topics": [
      "D1",
      "D2",
      "E1",
      "E4"
    ],
    "body": "Prove that $\\mathrm{SL}_2(\\R)$ acts by isometries on the upper half-plane with metric $y^{-2}(dx^2+dy^2)$. Find the Christoffel symbols.",
    "solution": [
      "Compare the scaling of Euclidean lengths with the change in height. Then use that the metric coefficients depend only on $y$.",
      "Let $z=x+iy$, $y>0$, and $F_A(z)=(az+b)/(cz+d)$ with real entries and $ad-bc=1$. The denominator cannot vanish in the upper half-plane. Substitution gives $F_A\\circ F_B=F_{AB}$ and $F_I=\\mathrm{id}$.",
      "Multiplying by the conjugate denominator gives $\\operatorname{Im}F_A(z)=y/\\lvert cz+d\\rvert^2>0$. Thus $F_{A^{-1}}$ is the inverse on the upper half-plane.",
      "The quotient rule gives $F_A'(z)=1/(cz+d)^2$. Therefore $\\lvert dF_A\\rvert^2/(\\operatorname{Im}F_A)^2=\\lvert dz\\rvert^2/y^2$. This proves isometry.",
      "For $g_{ij}=y^{-2}\\delta_{ij}$ we have $g^{ij}=y^2\\delta_{ij}$, $\\partial_x g_{ij}=0$ and $\\partial_y g_{ij}=-2y^{-3}\\delta_{ij}$. Insert these into $2\\Gamma^k_{ij}=\\sum_l g^{kl}(\\partial_i g_{jl}+\\partial_j g_{il}-\\partial_l g_{ij})$.",
      "The only nonzero coefficients are $\\Gamma^x_{xy}=\\Gamma^x_{yx}=-1/y$, $\\Gamma^y_{xx}=1/y$, and $\\Gamma^y_{yy}=-1/y$."
    ]
  },
  "II.6": {
    "t": "Hyperbolic geodesics",
    "topics": [
      "F1",
      "G1",
      "G2"
    ],
    "body": "In the upper half-plane with metric $y^{-2}(dx^2+dy^2)$, derive the geodesic equations. Check $\\gamma(t)=(0,e^t)$, rule out nonconstant horizontal geodesics and compute $R(\\pa_x,\\pa_y)\\pa_x$. Deduce the sectional curvature in do Carmo’s convention.",
    "solution": [
      "Use the coefficients of $y^{-2}(dx^2+dy^2)$ in II.5. For curvature keep do Carmo’s order of the two covariant derivatives.",
      "Write $X=\\partial_x$, $Y=\\partial_y$. Then $\\nabla_XX=Y/y$, $\\nabla_XY=\\nabla_YX=-X/y$, and $\\nabla_YY=-Y/y$. The geodesic equations are $x''-2x'y'/y=0$ and $y''+((x')^2-(y')^2)/y=0$.",
      "For $(0,e^t)$ the first equation vanishes and the second gives $e^t-e^{2t}/e^t=0$. If instead $y$ is constant, the second forces $(x')^2=0$, so no nonconstant horizontal curve is a geodesic.",
      "Since $[X,Y]=0$, $R(X,Y)X=\\nabla_Y\\nabla_XX-\\nabla_X\\nabla_YX$. The first term is $\\nabla_Y(Y/y)=-2Y/y^2$ and the second is $\\nabla_X(-X/y)=-Y/y^2$.",
      "Thus $R(X,Y)X=-Y/y^2$ and $\\langle R(X,Y)X,Y\\rangle=-y^{-4}$. Divide by $\\lvert X\\wedge Y\\rvert^2=y^{-4}$ to get $K=-1$ everywhere."
    ]
  },
  "II.7": {
    "t": "Hyperbolic area",
    "topics": [
      "D3",
      "F1"
    ],
    "body": "For $0<\\alpha<\\beta<\\pi$, integrate $y^{-2}\\,dx\\,dy$ over the triangle above the unit semicircle between $x=\\cos\\beta$ and $x=\\cos\\alpha$. Why is its area $\\beta-\\alpha$?",
    "solution": [
      "Use vertical strips over the unit semicircle and track the order of the limits when you substitute $x=\\cos\\theta$.",
      "For $0<\\alpha<\\beta<\\pi$ the left and right boundaries are $x=\\cos\\beta$ and $x=\\cos\\alpha$. The lower edge is $y=\\sqrt{1-x^2}$. The hyperbolic area density is $\\sqrt{\\det(y^{-2}I_2)}=y^{-2}$.",
      "For fixed $x$, integrate $\\int_{\\sqrt{1-x^2}}^\\infty y^{-2}\\,dy$ to get $1/\\sqrt{1-x^2}$. Thus the area is $\\int_{\\cos\\beta}^{\\cos\\alpha}dx/\\sqrt{1-x^2}$.",
      "Here $dx=-\\sin\\theta\\,d\\theta$ and $\\sqrt{1-x^2}=\\sin\\theta>0$. The integral becomes $\\int_\\beta^\\alpha -d\\theta=\\beta-\\alpha$."
    ]
  },
  "II.8": {
    "t": "Conformal metrics",
    "topics": [
      "D1",
      "D3",
      "D4",
      "E1",
      "F1",
      "G2"
    ],
    "body": "On the upper half-plane let $ds^2=y^\\alpha(dx^2+dy^2)$ for $\\alpha\\in\\R$. Compute $\\Gamma^k_{ij}$ and $K(0,y)$. Test completeness at $y=0$ and as $y\\to\\infty$, and prove completeness for every exponent that survives both tests.",
    "solution": [
      "For $ds^2=y^\\alpha(dx^2+dy^2)$ put $a=\\alpha/(2y)$. Check both ends of a vertical line, then prove sufficiency for the surviving exponent.",
      "With $X=\\partial_x$, $Y=\\partial_y$, the only nonzero metric derivatives for $\\alpha\\ne0$ are $\\partial_y g_{xx}=\\partial_y g_{yy}=2a y^\\alpha$. The Christoffel formula gives $\\nabla_XX=-aY$, $\\nabla_XY=\\nabla_YX=aX$, $\\nabla_YY=aY$.",
      "Since the fields commute, $R(X,Y)X=\\nabla_Y(-aY)-\\nabla_X(aX)=(-a'-a^2)Y+a^2Y=-a'Y$. Dividing $-a'y^\\alpha$ by $y^{2\\alpha}$ gives $K(0,y)=\\alpha/(2y^{\\alpha+2})$.",
      "Vertical lengths are integrals of $y^{\\alpha/2}$. The integral down to $0$ is finite for $\\alpha>-2$, and the integral up to infinity is finite for $\\alpha<-2$. Either finite end gives a Cauchy sequence escaping the manifold.",
      "For $\\alpha=-2$, every curve has speed at least $\\lvert(\\log y)'\\rvert$. For a Cauchy sequence, $\\log y_n$ is therefore Cauchy, so $y_n\\to y_*>0$ and $y_n\\le B$ for some $B$.",
      "Joining late terms by paths of arbitrarily small length $L<1$ keeps their height below $eB$. Hence $\\lvert x_n-x_m\\rvert\\le eB L$. Thus $x_n$ converges too. The limit lies in the half-plane, where the metric induces the usual topology. Exactly $\\alpha=-2$ gives completeness."
    ]
  },
  "II.9": {
    "t": "Grassmannian curvature",
    "topics": [
      "A2",
      "G1",
      "G2",
      "G3"
    ],
    "body": "For $n\\ge3$ on $G_{2,n}(\\R)$ put $m=n-2$. Tangent vectors are $2\\times m$ matrices with $\\ip{X}{Y}=\\tr(XY^t)$. Use $R(X,Y)Z=-(XY^t-YX^t)Z+Z(X^tY-Y^tX)$ to verify Bianchi, find the sectional extrema and compute $\\Ric_p(x)$.",
    "solution": [
      "Use orthogonal changes of basis on the left and right. They preserve the trace metric and the matrix expression for $R$. For the sectional calculation take $X,Y$ orthonormal.",
      "Expansion gives $R(X,Y)Z=-XY^tZ+YX^tZ+ZX^tY-ZY^tX$. Summing over the three cyclic permutations cancels each term with its negative, which proves Bianchi.",
      "Set $Z=X$. Then $R(X,Y)X=YX^tX+XX^tY-2XY^tX$. For $m\\ge2$ take $X$ in singular value form, with diagonal entries $a,b$ and $a^2+b^2=1$.",
      "Taking the inner product with $Y$ gives $(ay_{21}-by_{12})^2+(ay_{12}-by_{21})^2+\\sum_{j>2}(a^2y_{1j}^2+b^2y_{2j}^2)$. The first two terms form a quadratic form in $y_{12},y_{21}$ with eigenvalues $(a+b)^2,(a-b)^2$. Hence $0\\le K\\le2$.",
      "For zero use $X=E_{11}$, $Y=E_{22}$. For two take $X=(E_{11}+E_{22})/\\sqrt2$ and $Y=(E_{12}-E_{21})/\\sqrt2$. When $m=1$ the only plane has $K=1$ by direct substitution.",
      "Trace the operator $Y\\mapsto R(X,Y)X$ on the $2m$ matrix units. The three terms contribute $2,m,-2$ respectively for a unit $X$. Thus $Q(X,X)=m$ and $\\Ric_p(X)=m/(2m-1)$. See III.5 for the trace calculation."
    ]
  },
  "II.10": {
    "t": "A metric expansion",
    "topics": [
      "E4",
      "G1",
      "G2"
    ],
    "body": "If $g_{jk}=(1+C\\lvert x\\rvert^2)\\delta_{jk}+o(\\lvert x\\rvert^2)$ near $0$, show that $K(\\sigma)=-2C$ for every plane at $0$.",
    "solution": [
      "Choose orthonormal coordinate axes spanning the desired plane at zero. Differentiate the Christoffel symbols before evaluating at zero.",
      "By an orthogonal coordinate change we may take the plane spanned by $X_1=\\partial_1$ and $X_2=\\partial_2$, preserving the given expansion. Smoothness and $g_{ij}=(1+C\\lvert x\\rvert^2)\\delta_{ij}+o(\\lvert x\\rvert^2)$ determine the Taylor coefficients.",
      "At zero, $g_{ij}=\\delta_{ij}$, $\\partial_a g_{ij}=0$ and $\\partial_a\\partial_b g_{ij}=2C\\delta_{ab}\\delta_{ij}$. Hence $\\Gamma^l_{ij}(0)=0$.",
      "In differentiating the Christoffel formula, terms involving derivatives of $g^{lk}$ multiply first derivatives of $g$ and vanish. The remaining terms give $\\partial_a\\Gamma^l_{ij}(0)=C(\\delta_{ai}\\delta_{jl}+\\delta_{aj}\\delta_{il}-\\delta_{al}\\delta_{ij})$.",
      "The fields commute and the quadratic connection terms vanish at zero. With do Carmo’s sign, $K=\\langle R(X_1,X_2)X_1,X_2\\rangle=\\partial_2\\Gamma^2_{11}-\\partial_1\\Gamma^2_{21}=-C-C=-2C$."
    ]
  },
  "II.11": {
    "t": "Heisenberg planes",
    "topics": [
      "B1",
      "B4",
      "C1",
      "C2",
      "C3",
      "C4",
      "C5"
    ],
    "body": "On $\\R^3$ with coordinates $(x,y,t)$ let $X=\\pa_x-y\\pa_t$ and $Y=\\pa_y+x\\pa_t$. Test the distribution $\\Delta=\\operatorname{span}(X,Y)$ for involutivity. Find a nowhere-zero one-form with kernel $\\Delta$. Can any such form be closed?",
    "solution": [
      "A one-form annihilating the two given fields can be found by setting its $dt$ coefficient equal to one. Compare its exterior derivative with the bracket.",
      "For $X=\\partial_x-y\\partial_t$ and $Y=\\partial_y+x\\partial_t$, the bracket has only a $t$ component, $X(x)-Y(-y)=2$. Thus $[X,Y]=2\\partial_t$. No nonzero combination of $X,Y$ has both $x$ and $y$ components zero, so their span fails involutivity.",
      "Write $\\omega=dt+A\\,dx+B\\,dy$. Vanishing on $X,Y$ gives $A=y$ and $B=-x$. Since $\\omega(\\partial_t)=1$ and $X,Y$ are independent, $\\ker\\omega$ equals their span.",
      "Compute $d\\omega=dy\\wedge dx-dx\\wedge dy=-2\\,dx\\wedge dy$.",
      "For any other defining one-form $\\eta$, the identity $d\\eta(X,Y)=-\\eta([X,Y])=-2\\eta(\\partial_t)$ is nonzero because $\\partial_t$ is transverse to its kernel. Thus no defining one-form can be closed."
    ]
  },
  "III.1": {
    "t": "The Killing equation",
    "topics": [
      "B3",
      "D2",
      "E3",
      "E4"
    ],
    "body": "Show that $X$ generates local isometries if and only if $\\ip{\\nabla_Y X}{Y}=0$ for all $Y$. Where do compatibility and symmetry enter?",
    "solution": [
      "Follow the squared length of a pushed-forward vector under the local flow $\\varphi_t$ of $X$.",
      "For $Y\\in T_pM$, choose $c(0)=p$, $c'(0)=Y$. On $f(t,s)=\\varphi_t(c(s))$ write $V(t)=\\partial_s f(t,0)=(d\\varphi_t)_pY$.",
      "Since $\\partial_t f=X(f)$, zero torsion gives $D_t\\partial_s f=D_s\\partial_t f$. At $s=0$ this says $D_tV=\\nabla_V X$.",
      "Metric compatibility yields $\\frac{d}{dt}|V|^2=2\\langle\\nabla_V X,V\\rangle$. For local isometries the left side vanishes. At $t=0$ this gives the condition for every $p,Y$.",
      "Conversely, if $\\langle\\nabla_Y X,Y\\rangle=0$ for every tangent vector at every point, the derivative vanishes for all $t$. Thus $d\\varphi_t$ preserves norms. Polarization recovers inner products, and $\\varphi_{-t}$ is the local inverse."
    ]
  },
  "III.2": {
    "t": "Hyperbolic Killing fields",
    "topics": [
      "B1",
      "B3",
      "D2",
      "E3"
    ],
    "body": "On the hyperbolic upper half-plane, find two one-parameter subgroups of Möbius transformations whose Killing fields take the values $\\pa/\\pa x$ and $\\pa/\\pa y$ at $i$, respectively.",
    "solution": [
      "On $\\mathbb H=\\{x+iy:y>0\\}$ use $ds^2=y^{-2}(dx^2+dy^2)$. Move $i$ horizontally by translation and vertically by dilation.",
      "For $z\\mapsto z+t$ the matrix is $\\left(\\begin{smallmatrix}1&t\\\\0&1\\end{smallmatrix}\\right)$. Neither $y$ nor the differentials change, so the flow is isometric.",
      "Differentiating at $t=0$ gives $X=\\partial_x$ everywhere. In particular $X(i)=\\partial_x$.",
      "For $z\\mapsto e^t z$ the matrix is $\\operatorname{diag}(e^{t/2},e^{-t/2})$. The factors $e^{2t}$ in the numerator and denominator cancel.",
      "Differentiating gives $Y=x\\partial_x+y\\partial_y$, hence $Y(i)=\\partial_y$. Both matrix families have determinant one and obey the additive flow law."
    ]
  },
  "III.3": {
    "t": "Torsion as a tensor",
    "topics": [
      "B4",
      "E1",
      "E2",
      "E4"
    ],
    "body": "For an affine connection $\\nabla$, define its torsion by $T(X,Y)=\\nabla_XY-\\nabla_YX-[X,Y]$. Prove linearity over smooth functions in each slot and deduce that the value at a point depends only on the two tangent vectors there.",
    "solution": [
      "Expand $T(X,Y)=\\nabla_XY-\\nabla_YX-[X,Y]$ after multiplying one field by a smooth function $f$.",
      "Using $[fX,Y]=f[X,Y]-(Yf)X$ gives $T(fX,Y)=f\\nabla_XY-(Yf)X-f\\nabla_YX-f[X,Y]+(Yf)X=fT(X,Y)$.",
      "For the other slot, $[X,fY]=(Xf)Y+f[X,Y]$. Thus $T(X,fY)=(Xf)Y+f\\nabla_XY-f\\nabla_YX-(Xf)Y-f[X,Y]=fT(X,Y)$.",
      "In a local frame $E_i$ write $X=\\sum_i a_iE_i$, $Y=\\sum_j b_jE_j$. Then $T(X,Y)(p)=\\sum_{i,j}a_i(p)b_j(p)T(E_i,E_j)(p)$. Only the values at $p$ matter, so $T$ is a tensor."
    ]
  },
  "III.4": {
    "t": "Algebraic curvature",
    "topics": [
      "G1",
      "G2"
    ],
    "body": "Suppose the tensor satisfies $\\ip{R(X,Y)Z}{W}=c(\\ip{X}{W}\\ip{Y}{Z}-\\ip{Y}{W}\\ip{X}{Z})$. Verify both skew symmetries, the cyclic identity and pair interchange. Which sectional curvature does this give in do Carmo’s convention?",
    "solution": [
      "Abbreviate $\\langle X,Y\\rangle$ by $g_{XY}$. Write $A(X,Y,Z,W)=c(g_{XW}g_{YZ}-g_{YW}g_{XZ})$.",
      "Bilinearity of the inner product makes $A$ multilinear. Interchanging $X,Y$ reverses the two products. Interchanging $Z,W$ also reverses them, by symmetry of $g$ and commutativity of multiplication.",
      "Pair interchange gives $A(Z,W,X,Y)=c(g_{ZY}g_{WX}-g_{WY}g_{ZX})=A(X,Y,Z,W)$.",
      "For the cyclic identity keep $W$ fixed. The two remaining terms are $c(g_{YW}g_{ZX}-g_{ZW}g_{YX})$ and $c(g_{ZW}g_{XY}-g_{XW}g_{ZY})$. Adding these to $A(X,Y,Z,W)$ cancels each positive product with its negative.",
      "For orthonormal $X,Y$, do Carmo’s order gives $K=A(X,Y,X,Y)=c(0-1)=-c$. The sign follows from the order on the homework sheet."
    ]
  },
  "III.5": {
    "t": "Einstein manifolds",
    "topics": [
      "A2",
      "G1",
      "G3"
    ],
    "body": "Prove symmetry of $Q(X,Y)=\\tr(Z\\mapsto R(X,Z)Y)$. For $n\\ge3$, use the Grassmannian model from II.9 on real $2\\times(n-2)$ matrices with metric $\\ip{X}{Y}=\\tr(XY^t)$ and curvature $R(X,Z)Y=-(XZ^t-ZX^t)Y+Y(X^tZ-Z^tX)$. Prove $Q(X,Y)=c\\ip{X}{Y}$ and determine $c$.",
    "solution": [
      "Use the pair interchange symmetry first. Then compute the trace in the matrix-unit basis of II.9, with $m=n-2$.",
      "For each orthonormal $Z_i$, $(X,Z_i,Y,Z_i)=(Y,Z_i,X,Z_i)$. Summing gives $Q(X,Y)=Q(Y,X)$.",
      "At the standard plane, $R(X,Z)X=ZX^tX+XX^tZ-2XZ^tX$. For $Z=E_{ij}$, pairing with $E_{ij}$ picks out the $(i,j)$ entry. The three entries are $(X^tX)_{jj}$, $(XX^t)_{ii}$ and $-2X_{ij}^2$.",
      "Summing over $i,j$ gives $Q(X,X)=(2+m-2)\\lVert X\\rVert^2=m\\lVert X\\rVert^2$. Polarization yields $Q(X,Y)=m\\ip{X}{Y}$, and the orthogonal group carries the result to every plane by isometries.",
      "The constant for the trace in the exercise is $c=n-2$. Dividing by $\\dim G_{2,n}-1=2n-5$ gives do Carmo’s normalized directional Ricci curvature for unit vectors."
    ]
  },
  "III.6": {
    "t": "Geodesics on a torus",
    "topics": [
      "D1",
      "E5",
      "F1"
    ],
    "body": "Along a geodesic, when is $f(t)\\gamma'(t)$ parallel? Classify straight geodesics on $\\R^2/\\mathbb{Z}^2$ by slope and periodicity. Give a conformal deformation with curved geodesics.",
    "solution": [
      "Separate parallel velocity, periodicity modulo the lattice, and the change of connection under a conformal deformation.",
      "Along a geodesic, $D_t(f\\gamma')=f'\\gamma'$. A nonconstant geodesic has constant positive speed, so parallelism forces $f$ constant. On a constant geodesic every $f$ works.",
      "Lift a nonconstant flat torus geodesic to $p+t(a,b)$ in $\\mathbb R^2$. A period $T>0$ exists exactly when $T(a,b)\\in\\mathbb Z^2$. Thus vertical directions and rational slopes give closed circles.",
      "An irrational slope gives an injective immersed line. It is dense because at any fixed horizontal coordinate the successive heights differ modulo one by the irrational number $b/a$. Such multiples are dense since partitioning the circle into arbitrarily small intervals gives two multiples arbitrarily close, hence a nonzero step as small as desired.",
      "The irrational image has recurrent points, so the inverse parametrization is discontinuous in the subspace topology. The line description uses its immersed manifold topology.",
      "For a curved path take $g=e^{2u}(dx^2+dy^2)$ with $u=\\sin(2\\pi y)$. Then $\\Gamma^y_{xx}=-\\partial_yu$. A geodesic starting at $(0,0)$ with velocity $(1,0)$ has $y''(0)=2\\pi$, so its image bends away from the horizontal line."
    ]
  },
  "III.7": {
    "t": "Small circles",
    "topics": [
      "D3",
      "E5",
      "F1",
      "F2",
      "F3",
      "F4",
      "G2",
      "H1",
      "H2"
    ],
    "body": "On a smooth Riemannian surface, let $L_r$ denote the circumference of a small geodesic circle of radius $r$ centred at $p$. Vary the radial direction and use the Jacobi equation to find $C$ in $L_r=2\\pi r+Cr^3+o(r^3)$. Recover the Gaussian curvature $K(p)$ from this limit.",
    "solution": [
      "On a surface, sweep unit-speed radial geodesics through an angle $\\theta$. The speed of the resulting circle is the norm of the angular Jacobi field.",
      "Choose an orthonormal basis $e_1,e_2$ at $p$. Set $u_\\theta=\\cos\\theta\\,e_1+\\sin\\theta\\,e_2$ and $\\gamma_\\theta(t)=\\exp_p(tu_\\theta)$. Then $J=\\partial_\\theta\\gamma_\\theta$ has $J(0)=0$ and $D_tJ(0)=\\partial_\\theta u_\\theta$ by symmetry of the connection.",
      "Parallel translate $\\partial_\\theta u_\\theta$ to a unit normal $E$ along $\\gamma_\\theta$ in the surface. Since $R(\\gamma_\\theta',E)\\gamma_\\theta'=K(\\gamma_\\theta)E$, uniqueness gives $J=jE$ with $j''=-K(\\gamma_\\theta)j$, $j(0)=0$, $j'(0)=1$.",
      "At zero, $j''(0)=0$ and $j'''(0)=-K(p)$. Taylor expansion gives $j(r)=r-K(p)r^3/6+o(r^3)$ uniformly in $\\theta$ by smoothness and compactness of the direction circle.",
      "For small positive $r$, $j(r)>0$. Integrate the speed to obtain $L_r=\\int_0^{2\\pi}|J(r)|\\,d\\theta=2\\pi r-\\pi K(p)r^3/3+o(r^3)$.",
      "Thus $C=-\\pi K(p)/3$ and $K(p)=\\frac{3}{\\pi}\\lim_{r\\to0^+}(2\\pi r-L_r)/r^3$."
    ]
  }
};
