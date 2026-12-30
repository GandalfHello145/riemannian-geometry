const board1 = {
  "A1": [
    "Let $D=\\{(a,b):a^2+b^2<1\\}$ and write $w(a,b)=\\sqrt{1-a^2-b^2}$. The maps $x_\\alpha(u,v)=(u,v,w(u,v))$ and $x_\\beta(s,t)=(w(s,t),s,t)$ both have domain $D$. For $p=(p_1,p_2,p_3)$ in their overlap $W$, we need $p_3>0$ and $p_1>0$. Thus the two parameter domains for the overlap are",
    "$$\\begin{aligned}x_\\alpha^{-1}(W)&=D\\cap\\{u>0\\},\\\\ x_\\beta^{-1}(W)&=D\\cap\\{t>0\\}.\\end{aligned}$$",
    "Solve $x_\\beta(s,t)=x_\\alpha(u,v)$ by comparing the second and third components. This gives",
    "$$\\begin{aligned}s&=v,\\qquad t=w(u,v),\\\\s^2+t^2&=v^2+1-u^2-v^2\\\\&=1-u^2<1.\\end{aligned}$$",
    "The pair lies in the second disk, and $t>0$. The first component agrees because $w(s,t)=\\sqrt{u^2}=u$ on $u>0$. Hence",
    "$$T_{\\beta\\alpha}(u,v)=(v,w(u,v)).$$",
    "To go back, read the first two components of $x_\\beta(s,t)$. This gives $T_{\\alpha\\beta}(s,t)=(w(s,t),s)$. Check both directions.",
    "$$\\begin{aligned}T_{\\alpha\\beta}(T_{\\beta\\alpha}(u,v))&=(|u|,v)=(u,v),\\\\ T_{\\beta\\alpha}(T_{\\alpha\\beta}(s,t))&=(s,|t|)=(s,t).\\end{aligned}$$",
    "Both square roots are evaluated at strictly positive numbers on their domains. The maps are smooth inverses, and the same point on the sphere has acquired new coordinates."
  ],
  "A2": [
    "Let $M_\\alpha$ carry $x_\\alpha(t)=t^3$ and $M_\\beta$ carry $x_\\beta(t)=t$. First test the identity $I:M_\\alpha\\to M_\\beta$, which keeps the underlying point fixed. Its two coordinate expressions are",
    "$$\\begin{aligned}x_\\beta^{-1}\\circ I\\circ x_\\alpha(t)&=t^3,\\\\x_\\alpha^{-1}\\circ I^{-1}\\circ x_\\beta(t)&=\\sqrt[3]{t}.\\end{aligned}$$",
    "The first is smooth. At zero the reverse map has difference quotient",
    "$$\\begin{aligned}\\frac{\\sqrt[3]{h}-0}{h}&=\\frac{\\sqrt[3]{h}}{(\\sqrt[3]{h})^3}\\\\&=\\frac{1}{|h|^{2/3}}\\to+\\infty.\\end{aligned}$$",
    "Thus the inverse fails to be differentiable, and these two parametrizations are incompatible.",
    "To construct a diffeomorphism, keep the coordinate number $t$ fixed. Require $F(x_\\alpha(t))=x_\\beta(t)$. With $p=t^3$ this gives",
    "$$F(p)=\\sqrt[3]{p},\\qquad F^{-1}(q)=q^3.$$",
    "Check the source and target parametrizations in each direction.",
    "$$\\begin{aligned}(x_\\beta^{-1}\\circ F\\circ x_\\alpha)(t)&=\\sqrt[3]{t^3}=t,\\\\ (x_\\alpha^{-1}\\circ F^{-1}\\circ x_\\beta)(s)&=\\sqrt[3]{s^3}=s.\\end{aligned}$$",
    "Both expressions have derivative one everywhere. The diffeomorphism $F$ sends the point labelled $8$ to the point labelled $2$, for example. It is a different map from $I$."
  ],
  "A5": [
    "Let $\\rho:\\R\\to\\R/\\mathbb Z$ be the quotient projection. Under the quotient metric, a lift $t$ is a local coordinate with metric $dt^2$. One full turn as $t$ increases by one requires angular speed $2\\pi$. For a circle of radius $R$, the speed is then $2\\pi R$. Choose $R=1/(2\\pi)$ to make this speed one.",
    "Set $h(t)=R(\\cos(2\\pi t),\\sin(2\\pi t))$. For each integer $m$, periodicity gives $h(t+m)=h(t)$. Hence $F([t])=h(t)$ is well defined. A local inverse $\\sigma$ of $\\rho$ gives the smooth expression $F=h\\circ\\sigma$.",
    "Suppose $F([s])=F([t])$. Put $a=2\\pi s$ and $b=2\\pi t$. Equality of the two pairs gives",
    "$$\\begin{aligned}\\cos(a-b)&=\\cos a\\cos b+\\sin a\\sin b\\\\&=\\cos^2 b+\\sin^2 b=1.\\end{aligned}$$",
    "Therefore $a-b\\in2\\pi\\mathbb Z$, so $s-t\\in\\mathbb Z$ and $[s]=[t]$. This proves injectivity.",
    "Differentiate the lift, retaining the factor from the chain rule.",
    "$$\\begin{aligned}h'(t)&=2\\pi R(-\\sin(2\\pi t),\\cos(2\\pi t)),\\\\\\|h'(t)\\|^2&=\\sin^2(2\\pi t)+\\cos^2(2\\pi t)\\\\&=1.\\end{aligned}$$",
    "For tangent vectors $v\\partial_t,w\\partial_t$ in the local coordinate, $dF$ gives $v h'(t),w h'(t)$. Their inner product is $vw\\|h'(t)\\|^2=vw$. Thus $F$ preserves the metric and is an immersion.",
    "Finally $\\rho([0,1])=\\R/\\mathbb Z$ is compact. A continuous injection from a compact space into the Hausdorff plane is a homeomorphism onto its image, since it sends closed sets to compact, hence closed, sets. Thus $F$ is an isometric embedding."
  ],
  "A6": [
    "Let $x(u,v)$ be regular. Its coordinate velocities are independent, so $n_x=x_u\\times x_v$ is nonzero and the induced unit normal is $N_x=n_x/\\|n_x\\|$.",
    "For the swap $T(s,t)=(t,s)$ put $y=x\\circ T$. Differentiate $u=t$, $v=s$. At corresponding points the chain rule gives",
    "$$\\begin{aligned}y_s&=x_u u_s+x_v v_s\\\\&=0x_u+1x_v=x_v,\\\\y_t&=x_u u_t+x_v v_t\\\\&=1x_u+0x_v=x_u.\\end{aligned}$$",
    "Reversing the cross product changes its sign. Its length stays fixed, so normalization preserves the minus sign.",
    "$$\\begin{aligned}n_y(s,t)&=x_v\\times x_u=-n_x(t,s),\\\\N_y(s,t)&=\\frac{-n_x(t,s)}{\\|n_x(t,s)\\|}\\\\&=-N_x(t,s).\\end{aligned}$$",
    "Indeed $DT=\\left(\\begin{smallmatrix}0&1\\\\1&0\\end{smallmatrix}\\right)$ has determinant $0\\cdot0-1\\cdot1=-1$. The tangent plane is unchanged, while its ordered basis and induced normal reverse orientation."
  ],
  "B1": [
    "Take $F:\\R^3\\to\\R$ given by $F(x,y,z)=x^2+y^2+z^2$. For $p=(x,y,z)\\in S^2$ and $v=(a,b,c)$, differentiating along the line through $p$ gives",
    "$$\\begin{aligned}F(p+tv)&=F(p)+2t(xa+yb+zc)\\\\&\\quad+t^2(a^2+b^2+c^2),\\\\ dF_p(v)&=2(xa+yb+zc).\\end{aligned}$$",
    "In particular $dF_p(p)=2F(p)=2$, so $1$ is a regular value. The regular level theorem identifies $T_pS^2=\\ker dF_p$.",
    "$$\\begin{aligned}dF_p(X(p))&=2\\big(x(-y)+yx+z\\cdot0\\big)\\\\&=2(-xy+xy)=0.\\end{aligned}$$",
    "This verifies tangency. For smoothness, near any point of the sphere project onto two coordinates by dropping a nonzero component of $p$. In these coordinates the field components are the corresponding two entries of $(-y,x,0)$ composed with the smooth local parametrization. They are smooth, including near the poles.",
    "Finally $X(p)=0$ forces $-y=0$ and $x=0$. Substituting in $x^2+y^2+z^2=1$ gives $z^2=1$. Both $(0,0,1)$ and $(0,0,-1)$ give zero, and there are no other zeros."
  ],
  "B2": [
    "The integral curve equation is $x'(t)=x(t)^2$ with $x(0)=1$. By continuity $x(t)>0$ for small $|t|$, so the reciprocal is initially defined. Differentiate and integrate.",
    "$$\\begin{aligned}\\frac{d}{dt}\\frac1{x(t)}&=-\\frac{x'(t)}{x(t)^2}=-1,\\\\\\frac1{x(t)}-\\frac1{x(0)}&=\\int_0^t(-1)\\,ds=-t,\\\\\\frac1{x(t)}&=1-t.\\end{aligned}$$",
    "Thus $x(t)=(1-t)^{-1}$ near zero. The same formula defines a solution on the whole interval $(-\\infty,1)$, as one verifies directly.",
    "$$\\begin{aligned}x'(t)&=-(1-t)^{-2}(-1)\\\\&=(1-t)^{-2}=x(t)^2,\\\\x(0)&=1.\\end{aligned}$$",
    "The smooth right-hand side gives local uniqueness. Hence every solution with these initial data agrees with this one on its common interval containing zero.",
    "As $t\\to1^-$ the solution tends to $+\\infty$. An extension through $1$ would have to be continuous with a finite real value there. The interval $(-\\infty,1)$ is therefore maximal. The formula for $t>1$ gives a separate branch, and the field is incomplete."
  ],
  "B3": [
    "The orbit from $(a,b)$ satisfies $x'=y$, $y'=x$, $x(0)=a$ and $y(0)=b$. Put $u=x+y$, $v=x-y$. Then",
    "$$\\begin{aligned}u'&=y+x=u,&u(0)&=a+b,\\\\v'&=y-x=-v,&v(0)&=a-b.\\end{aligned}$$",
    "Since $(e^{-t}u)'=e^{-t}(u'-u)=0$ and $(e^tv)'=e^t(v'+v)=0$, it follows that $u=(a+b)e^t$ and $v=(a-b)e^{-t}$. Invert the linear change.",
    "$$\\begin{aligned}2x&=u+v\\\\&=a(e^t+e^{-t})+b(e^t-e^{-t}),\\\\2y&=u-v\\\\&=a(e^t-e^{-t})+b(e^t+e^{-t}).\\end{aligned}$$",
    "Dividing by two gives the flow for every real $t$.",
    "$$\\varphi_t(a,b)=\\binom{a\\cosh t+b\\sinh t}{a\\sinh t+b\\cosh t}.$$",
    "In the $(u,v)$ variables, time $t$ multiplies the coordinates by $e^t,e^{-t}$. Composing two such maps adds the times, verifying the flow law. Their product $uv=x^2-y^2$ stays equal to $a^2-b^2$.",
    "To straighten $X$, flow from $(r,0)$ near $r=1$. Set $F(t,r)=\\varphi_t(r,0)$ and differentiate in this order.",
    "$$\\begin{aligned}DF&=\\begin{pmatrix}r\\sinh t&\\cosh t\\\\r\\cosh t&\\sinh t\\end{pmatrix},\\\\\\det DF&=r(\\sinh^2t-\\cosh^2t)=-r.\\end{aligned}$$",
    "At $(0,1)$ the determinant is $-1$, so $F$ is a local parametrization near $(1,0)$. Its first column is $(r\\sinh t,r\\cosh t)=(y,x)=X(F(t,r))$. Thus the field becomes $\\partial_t$ in these coordinates."
  ],
  "B4": [
    "The flow of $X=\\partial_x$ solves $x'=1$, $y'=0$. Therefore $\\varphi_t(x,y)=(x+t,y)$. For the fixed point $p=(a,b)$, the starting point that reaches $p$ at time $t$ is $q_t=(a-t,b)$.",
    "$$\\begin{aligned}Y(p)&=a\\,\\partial_y|_p,\\\\Y(q_t)&=(a-t)\\,\\partial_y|_{q_t}.\\end{aligned}$$",
    "Transport the second vector by the differential. To see the base point explicitly, represent $\\partial_y|_{q_t}$ by the curve $\\beta(s)=(a-t,b+s)$. Then",
    "$$\\begin{aligned}\\varphi_t(\\beta(s))&=(a,b+s),\\\\ (d\\varphi_t)_{q_t}\\partial_y|_{q_t}&=(\\varphi_t\\circ\\beta)'(0)\\\\&=\\partial_y|_p.\\end{aligned}$$",
    "Both vectors in the difference now belong to $T_p\\R^2$. For $t\\ne0$,",
    "$$\\begin{aligned}\\frac{Y(p)-(d\\varphi_t)_{q_t}Y(q_t)}{t}&=\\frac{a-(a-t)}{t}\\partial_y|_p\\\\&=\\partial_y|_p.\\end{aligned}$$",
    "Taking the limit yields $[X,Y](p)=\\partial_y|_p$. As a sign check, applying the bracket to $y$ gives $X(x)-Y(0)=1$."
  ],
  "C1": [
    "The covectors $dx,dy$ extract the first and second components respectively. For $u=2\\partial_x+\\partial_y$ and $v=\\partial_x+3\\partial_y$,",
    "$$\\begin{aligned}dx(u)&=2\\cdot1+1\\cdot0=2,\\\\dy(u)&=2\\cdot0+1\\cdot1=1,\\\\dx(v)&=1\\cdot1+3\\cdot0=1,\\\\dy(v)&=1\\cdot0+3\\cdot1=3.\\end{aligned}$$",
    "The alternating product subtracts the contribution with reversed inputs.",
    "$$\\begin{aligned}(dx\\wedge dy)(u,v)&=dx(u)dy(v)-dx(v)dy(u)\\\\&=2\\cdot3-1\\cdot1\\\\&=6-1=5.\\end{aligned}$$",
    "Equivalently, the matrix with columns $u,v$ has determinant $\\det\\left(\\begin{smallmatrix}2&1\\\\1&3\\end{smallmatrix}\\right)=5$. Its absolute value is the area of the parallelogram. Reversing the columns changes the signed area to $1\\cdot1-2\\cdot3=-5$."
  ],
  "C2": [
    "For a function $f$ and one-form $\\eta$, the exterior product rule gives $d(f\\eta)=df\\wedge\\eta+f\\,d\\eta$ because $f$ has degree zero. Also $d(dt)=d(dx)=d(dy)=0$ by $d^2=0$.",
    "Apply the rule separately to the two nonconstant coefficients.",
    "$$\\begin{aligned}d(y\\,dx)&=dy\\wedge dx+y\\,d(dx)\\\\&=dy\\wedge dx,\\\\d(-x\\,dy)&=-dx\\wedge dy-x\\,d(dy)\\\\&=-dx\\wedge dy.\\end{aligned}$$",
    "Add the three contributions and put both wedge products in the same order.",
    "$$\\begin{aligned}d\\omega&=0+dy\\wedge dx-dx\\wedge dy\\\\&=-dx\\wedge dy-dx\\wedge dy\\\\&=-2\\,dx\\wedge dy.\\end{aligned}$$",
    "A sign check comes from $\\omega(\\partial_y)=-x$ and $\\omega(\\partial_x)=y$. Since coordinate fields commute, $d\\omega(\\partial_x,\\partial_y)=\\partial_x(-x)-\\partial_y(y)=-1-1=-2$."
  ],
  "C3": [
    "Put $r^2=x^2+y^2$. The field $X=(-y,x,0)$ has $\\|X\\|^2=r^2$. On the axis $r=0$ we have $X=0$, whereas $Y=(0,0,1+z^2)$ is nonzero for every real $z$. The span there has dimension one.",
    "Suppose $r>0$. Then $X\\ne0$ and",
    "$$\\begin{aligned}\\langle X,Y\\rangle&=(-y)(2xz)+x(2yz)\\\\&=-2xyz+2xyz=0.\\end{aligned}$$",
    "If the span has dimension one, write $Y=\\lambda X$. Taking the inner product with $X$ gives $0=\\lambda r^2$, hence $\\lambda=0$. Conversely $Y=0$ suffices for rank one since $X\\ne0$.",
    "Solve all three equations for $Y=0$.",
    "$$\\begin{aligned}2xz=2yz=0&\\ \\Longrightarrow\\ 4r^2z^2=0\\\\&\\ \\Longrightarrow\\ z=0,\\\\ z^2+1-r^2=0&\\ \\Longrightarrow\\ r^2=1.\\end{aligned}$$",
    "The first implication follows by squaring and adding the two equations. Points on $z=0$, $x^2+y^2=1$ indeed have $Y=0$. Thus the rank-one set consists exactly of the axis and this circle. Everywhere else the two fields are nonzero and orthogonal, so the rank is two."
  ],
  "C4": [
    "Use coordinates $(x,y,t)$ and write $X=\\partial_x-y\\partial_t$, $Y=\\partial_y+x\\partial_t$. Their first two components are $(1,0)$ and $(0,1)$, so they form a frame for a rank-two distribution.",
    "A vector field is determined by its values on the three coordinate functions. Compute these values for the bracket using $[X,Y]f=X(Yf)-Y(Xf)$.",
    "$$\\begin{aligned}[X,Y]x&=X(0)-Y(1)=0,\\\\ [X,Y]y&=X(1)-Y(0)=0,\\\\ [X,Y]t&=X(x)-Y(-y)\\\\&=1-(-1)=2.\\end{aligned}$$",
    "Thus $[X,Y]=2\\partial_t$. To test membership at a point, compare coefficients in",
    "$$aX+bY=a\\partial_x+b\\partial_y+(bx-ay)\\partial_t.$$",
    "The first two components would require $a=b=0$. The last would then require $0=2$, a contradiction. This one pair of sections disproves involutivity at every point.",
    "For a second check, $\\omega=dt+y\\,dx-x\\,dy$ annihilates both $X,Y$. Therefore $d\\omega(X,Y)=-\\omega([X,Y])=-2$, in agreement with $d\\omega=-2\\,dx\\wedge dy$."
  ]
};
