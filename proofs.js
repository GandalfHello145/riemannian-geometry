const proofs = {
  "A1": [
    "Let $W$ be the intersection of the images of $x_\\alpha,x_\\beta,x_\\gamma$. Take $u\\in x_\\alpha^{-1}(W)$ and put $p=x_\\alpha(u)$. Since $p$ belongs to the middle patch, $x_\\beta^{-1}(p)$ exists and lies in the domain of $T_{\\gamma\\beta}$.",
    "$$\\begin{aligned}(T_{\\gamma\\beta}\\circ T_{\\beta\\alpha})(u)&=x_\\gamma^{-1}\\big(x_\\beta(x_\\beta^{-1}(p))\\big)\\\\&=x_\\gamma^{-1}(p)\\\\&=T_{\\gamma\\alpha}(u).\\end{aligned}$$",
    "Thus the two routes agree on $x_\\alpha^{-1}(W)$. The direct route may have a larger domain. If $W$ is empty, the restricted equality holds vacuously."
  ],
  "A2": [
    "Let $x,y$ be the new parametrizations, and take $p$ in both images. Choose an original parametrization $z$ whose image contains $p$. In $z$-coordinates the common region is",
    "$$D=z^{-1}(\\operatorname{im}x)\\cap z^{-1}(\\operatorname{im}y).$$",
    "Both sets are open by compatibility with $z$. The map $x^{-1}\\circ z$ on the $x,z$ overlap is a diffeomorphism of open sets, so $(x^{-1}\\circ z)(D)$ is open around $x^{-1}(p)$. The corresponding $y$-region is open as well.",
    "$$y^{-1}\\circ x=(y^{-1}\\circ z)\\circ(z^{-1}\\circ x)$$",
    "Both factors are smooth there. Interchanging $x,y$ proves the same for the inverse. The original atlas covers all common points, so these neighborhoods establish compatibility on the entire overlap."
  ],
  "A3": [
    "Let $\\alpha(0)=\\beta(0)=p$. In the first parametrization $x$, set $u=x^{-1}\\circ\\alpha$ and $v=x^{-1}\\circ\\beta$. Then $u(0)=v(0)=a$ and by hypothesis $u'(0)=v'(0)$.",
    "For a second parametrization $y$ around $p$, the transition $T=y^{-1}\\circ x$ is smooth near $a$. Restrict both curves to small times in the overlap.",
    "$$\\begin{aligned}(y^{-1}\\circ\\alpha)'(0)&=DT(a)u'(0)\\\\&=DT(a)v'(0)\\\\&=(y^{-1}\\circ\\beta)'(0).\\end{aligned}$$",
    "The base point matters because it determines the Jacobian. Every other parametrization at $p$ gives the same equality."
  ],
  "A4": [
    "Let $\\varphi:M\\to N$ and $\\psi:N\\to P$ be smooth. Given $v\\in T_pM$, choose a curve $\\alpha$ with $\\alpha(0)=p$, $\\alpha'(0)=v$. Such a curve can be obtained from a straight line in local coordinates.",
    "Put $\\beta=\\varphi\\circ\\alpha$. The definition of the differential gives $\\beta(0)=\\varphi(p)$ and $\\beta'(0)=d\\varphi_pv$. Apply the definition once more.",
    "$$\\begin{aligned}d\\psi_{\\varphi(p)}(d\\varphi_pv)&=d\\psi_{\\varphi(p)}\\beta'(0)\\\\&=(\\psi\\circ\\beta)'(0)\\\\&=(\\psi\\circ\\varphi\\circ\\alpha)'(0)\\\\&=d(\\psi\\circ\\varphi)_p v.\\end{aligned}$$",
    "The equality holds for all $v$, so $d(\\psi\\circ\\varphi)_p=d\\psi_{\\varphi(p)}\\circ d\\varphi_p$."
  ],
  "A5": [
    "Write $F:M\\to N$ for the injective immersion and give $F(M)$ the subspace topology. The corestriction $M\\to F(M)$ is bijective. Denote its inverse by $G$.",
    "Take a closed set $C\\subset M$. Compactness of $M$ makes $C$ compact. Continuity of $F$ makes $F(C)$ compact, and the Hausdorff property of $N$ makes $F(C)$ closed in $N$. Therefore",
    "$$G^{-1}(C)=F(C)=F(M)\\cap F(C)$$",
    "is closed in $F(M)$. This proves continuity of $G$. Thus $F$ is a homeomorphism onto its image, and its immersion property makes it a smooth embedding."
  ],
  "A6": [
    "Let $N$ be the continuous unit normal and $x(u,v)$ a connected regular patch. The continuous function $\\langle x_u\\times x_v,N\\circ x\\rangle$ equals $\\pm\\|x_u\\times x_v\\|$, so it never vanishes. Its sign is constant. Swap $u,v$ if necessary to make it positive.",
    "Do this on each patch. For $y(s,t)=x(u(s,t),v(s,t))$ let $T=(u,v)$. The chain rule and the alternating cross product give",
    "$$\\begin{aligned}y_s\\times y_t&=(u_s x_u+v_s x_v)\\times(u_t x_u+v_t x_v)\\\\&=(u_s v_t-v_s u_t)\\,x_u\\times x_v\\\\&=(\\det DT)\\,x_u\\times x_v.\\end{aligned}$$",
    "At the common point both cross products have positive inner product with $N$. Taking that inner product in the last equality forces $\\det DT>0$. Hence the chosen patches form an oriented atlas."
  ],
  "B1": [
    "On the overlap write $X=\\sum_i a_i\\partial_{x_i}=\\sum_k b_k\\partial_{y_k}$. The function $y_j$ returns the $j$th coordinate, so $\\partial_{y_k}y_j=\\delta_{kj}$. Applying $X$ to $y_j$ in both bases gives",
    "$$\\begin{aligned}Xy_j&=\\sum_k b_k\\delta_{kj}=b_j,\\\\ Xy_j&=\\sum_i a_i\\frac{\\partial y_j}{\\partial x_i}.\\end{aligned}$$",
    "Equating the results gives the transformation rule. In column notation $b=(\\partial y/\\partial x)a$, with both columns evaluated at the same point."
  ],
  "B2": [
    "Suppose $X(p)=0$. The curve $\\beta(t)=p$ satisfies $\\beta'(t)=0=X(\\beta(t))$ for every $t$. Let $\\alpha:I\\to M$ be an integral curve with $\\alpha(t_0)=p$.",
    "$$S=\\{t\\in I:\\alpha(t)=p\\}.$$",
    "This set contains $t_0$ and is closed in $I$ by continuity. If $s\\in S$, then $\\alpha$ and $\\beta$ solve the same coordinate ODE with the same initial value at $s$. Smooth coefficients are locally Lipschitz, so uniqueness gives equality on a neighborhood of $s$ in $I$.",
    "Thus $S$ is also open in the connected interval $I$. It follows that $S=I$, so the curve stays at $p$."
  ],
  "B3": [
    "Fix $p,t$ with $\\varphi_t(p)$ defined. On the common interval of definition containing $s=0$, consider",
    "$$\\alpha(s)=\\varphi_{t+s}(p),\\qquad \\beta(s)=\\varphi_s(\\varphi_t(p)).$$",
    "The time shift $s\\mapsto t+s$ has derivative one. The defining equation of the flow therefore gives",
    "$$\\begin{aligned}\\alpha'(s)&=X(\\varphi_{t+s}(p))=X(\\alpha(s)),\\\\\\beta'(s)&=X(\\varphi_s(\\varphi_t(p)))=X(\\beta(s)).\\end{aligned}$$",
    "At zero, $\\alpha(0)=\\varphi_t(p)=\\beta(0)$ since $\\varphi_0=\\mathrm{id}$. Uniqueness of integral curves gives $\\varphi_{t+s}(p)=\\varphi_s(\\varphi_t(p))$ on that interval."
  ],
  "B4": [
    "Let $D=XY-YX$ act on smooth functions. It is real-linear. Apply the product rule twice, keeping the terms with one derivative on each factor.",
    "$$\\begin{aligned}X(Y(fh))&=X(Yf)h+(Yf)(Xh)\\\\&\\quad +(Xf)(Yh)+fX(Yh),\\\\Y(X(fh))&=Y(Xf)h+(Xf)(Yh)\\\\&\\quad +(Yf)(Xh)+fY(Xh).\\end{aligned}$$",
    "The mixed products agree and cancel on subtraction, giving $D(fh)=(Df)h+f(Dh)$. Hence $f\\mapsto(Df)(p)$ is a derivation at each $p$.",
    "Its components in local coordinates are $Dx_i=X(Yx_i)-Y(Xx_i)$. These are smooth, so the resulting tangent vectors form a smooth vector field."
  ],
  "C1": [
    "Fix coordinates $(x_1,\\ldots,x_n)$ at $p$. Let $\\alpha_j$ be the curve whose coordinate tuple is $x(p)+te_j$. Its velocity at zero is $\\partial_{x_j}|_p$.",
    "$$\\begin{aligned}(dx_i)_p(\\partial_{x_j}|_p)&=(x_i\\circ\\alpha_j)'(0)\\\\&=\\left.\\frac{d}{dt}\\right|_{0}(x_i(p)+t\\delta_{ij})\\\\&=\\delta_{ij}.\\end{aligned}$$",
    "By linearity, $(dx_i)_p(\\sum_j v_j\\partial_{x_j}|_p)=v_i$. These are precisely the covectors of the dual basis."
  ],
  "C2": [
    "If $\\omega$ is exact, there is a globally defined smooth form $\\eta$ with $\\omega=d\\eta$. In a coordinate patch write $\\eta=\\sum_I a_I\\,dx_I$, where $dx_I$ is a wedge of coordinate differentials.",
    "$$\\begin{aligned}d\\eta&=\\sum_{i,I}\\partial_i a_I\\,dx_i\\wedge dx_I,\\\\d(d\\eta)&=\\sum_{j,i,I}\\partial_j\\partial_i a_I\\,dx_j\\wedge dx_i\\wedge dx_I.\\end{aligned}$$",
    "Terms with $i=j$ vanish. The terms indexed by $(i,j)$ and $(j,i)$ cancel because the mixed partial derivatives agree while swapping the first two covectors reverses the sign.",
    "Thus $d\\omega=d(d\\eta)=0$ on every coordinate patch, hence everywhere. This proves closedness."
  ],
  "C3": [
    "Parametrize the plane $S_c$ by $F(u,v)=(u,v,c)$. At $p=F(u,v)$, the vectors $F_u=(1,0,0)$ and $F_v=(0,1,0)$ span $T_pS_c$.",
    "For $V=a\\partial_x+b\\partial_y+d\\partial_z$ at $p$,",
    "$$\\begin{aligned}dz_p(V)&=V(z)=d,\\\\\\ker dz_p&=\\operatorname{span}\\{\\partial_x,\\partial_y\\}=T_pS_c.\\end{aligned}$$",
    "This equality at every point makes $S_c$ integral. Conversely, along any curve tangent to $\\ker dz$, the height derivative is zero. Hence connected integral surfaces stay at one height."
  ],
  "C4": [
    "Let $X_1,\\ldots,X_k$ be a local frame for $\\Delta$ and suppose each $[X_i,X_j]$ is a section of $\\Delta$. For a test function $h$, apply the product rule.",
    "$$\\begin{aligned}[fX_i,gX_j]h&=fX_i(gX_jh)-gX_j(fX_ih)\\\\&=fg[X_i,X_j]h\\\\&\\quad+f(X_i g)X_jh-g(X_j f)X_ih.\\end{aligned}$$",
    "Since this holds for every $h$, the bracket is a sum of smooth multiples of $[X_i,X_j]$, $X_i$ and $X_j$. All lie in $\\Delta$.",
    "Write arbitrary sections as $U=\\sum_i f_iX_i$ and $V=\\sum_j g_jX_j$. Real bilinearity expands $[U,V]$ into the sum over all such pairs. Hence $[U,V]$ is a section of $\\Delta$ on each frame neighborhood, proving involutivity."
  ],
  "C5": [
    "On a small ball write $X=(P,Q,R)$ and set $\\omega=P\\,dx+Q\\,dy+R\\,dz$. Expanding gives",
    "$$\\begin{aligned}d\\omega&=(R_y-Q_z)\\,dy\\wedge dz\\\\&\\quad+(P_z-R_x)\\,dz\\wedge dx\\\\&\\quad+(Q_x-P_y)\\,dx\\wedge dy.\\end{aligned}$$",
    "Zero curl makes all coefficients vanish. By the Poincaré lemma on the ball, $\\omega=df$ for some smooth $f$. Since $df(X)=\\|X\\|^2>0$, the differential is nowhere zero.",
    "For each $p$, the regular level surface $S=f^{-1}(f(p))$ satisfies",
    "$$T_pS=\\ker df_p=\\{v:\\langle X(p),v\\rangle=0\\}=X(p)^\\perp.$$",
    "The same equality holds along the whole level surface. Thus each point lies on a local integral surface, establishing integrability."
  ],
  "D1": [
    "Let $F:M\\to(N,h)$ be an immersion. Define $g=F^*h$ by $g_p(v,w)=h_{F(p)}(dF_pv,dF_pw)$. Linearity of $dF_p$ gives bilinearity, and symmetry follows from that of $h$. In coordinates,",
    "$$g_{ij}=\\sum_{\\alpha,\\beta}(h_{\\alpha\\beta}\\circ F)\\,\\partial_i F^\\alpha\\,\\partial_j F^\\beta,$$",
    "so $g$ is smooth. Since $F$ is an immersion, $dF_p$ has zero kernel. For every $v\\ne0$ this gives",
    "$$g_p(v,v)=\\|dF_pv\\|_h^2>0.$$",
    "Hence $g$ is a Riemannian metric even when distinct points have the same image."
  ],
  "D2": [
    "Fix $p$ and abbreviate $A=d\\varphi_p$. Assume $\\|Au\\|=\\|u\\|$ for every $u\\in T_pM$, using the respective target and source norms. Bilinearity and symmetry give $\\|v+w\\|^2=\\|v\\|^2+2\\langle v,w\\rangle+\\|w\\|^2$.",
    "$$\\begin{aligned}2\\langle Av,Aw\\rangle&=\\|Av+Aw\\|^2-\\|Av\\|^2-\\|Aw\\|^2\\\\&=\\|A(v+w)\\|^2-\\|Av\\|^2-\\|Aw\\|^2\\\\&=\\|v+w\\|^2-\\|v\\|^2-\\|w\\|^2\\\\&=2\\langle v,w\\rangle.\\end{aligned}$$",
    "Linearity permits the second equality. Dividing by two proves preservation of inner products at every point."
  ],
  "D3": [
    "Let $c:[a,b]\\to M$ be piecewise smooth and $h:[u,v]\\to[a,b]$ an increasing diffeomorphism. The endpoints satisfy $h(u)=a$, $h(v)=b$. For $\\widetilde c=c\\circ h$, the chain rule gives",
    "$$\\widetilde c'(s)=c'(h(s))h'(s).$$",
    "Since $h'(s)>0$ in the interior, its absolute value equals $h'(s)$. On each smooth piece substitute $t=h(s)$.",
    "$$\\begin{aligned}\\ell_u^v(\\widetilde c)&=\\int_u^v\\|c'(h(s))\\|h'(s)\\,ds\\\\&=\\int_a^b\\|c'(t)\\|\\,dt=\\ell_a^b(c).\\end{aligned}$$",
    "The speed may vary with the parameter, but the change in speed is exactly the factor in the substitution."
  ],
  "D4": [
    "On $M=\\R^2\\setminus\\{0\\}$, every piecewise smooth curve $c$ from $p$ to $q$ has length at least the Euclidean chord length because",
    "$$\\|q-p\\|=\\left\\|\\int_a^b c'(t)\\,dt\\right\\|\\le\\int_a^b\\|c'(t)\\|\\,dt.$$",
    "Taking the infimum gives $\\|q-p\\|\\le d(p,q)$. For $p_n=(1/n,0)$ the segment joining any two terms stays on the positive axis, so it achieves this lower bound.",
    "$$d(p_n,p_m)=|1/n-1/m|\\le 1/N\\qquad (n,m\\ge N).$$",
    "Hence the sequence is Cauchy. Any intrinsic limit in $M$ would also be its Euclidean limit by the first inequality. Its unique Euclidean limit is the removed origin, so there is no limit in $M$. The metric is incomplete."
  ],
  "E1": [
    "Let $A(X,Y)=\\nabla_XY-\\widetilde\\nabla_XY$ for two connections. Function linearity in the first argument gives $A(fX,Y)=fA(X,Y)$. In the second argument compute",
    "$$\\begin{aligned}A(X,fY)&=(Xf)Y+f\\nabla_XY\\\\&\\quad-(Xf)Y-f\\widetilde\\nabla_XY\\\\&=fA(X,Y).\\end{aligned}$$",
    "In a local frame $E_i$, write $X=\\sum_i a_iE_i$ and $Y=\\sum_j b_jE_j$. Thus",
    "$$A(X,Y)(p)=\\sum_{i,j}a_i(p)b_j(p)A(E_i,E_j)(p).$$",
    "Only the two vector values at $p$ enter. The coefficients $A(E_i,E_j)$ are smooth, proving that $A$ is a tensor of type $(1,2)$."
  ],
  "E2": [
    "For a smooth function $h$, expand the bracket on $h$.",
    "$$\\begin{aligned}[fX,Y]h&=fX(Yh)-Y(fXh)\\\\&=f[X,Y]h-(Yf)Xh.\\end{aligned}$$",
    "Hence $[fX,Y]=f[X,Y]-(Yf)X$. Substitution in the torsion formula gives",
    "$$\\begin{aligned}T(fX,Y)&=\\nabla_{fX}Y-\\nabla_Y(fX)-[fX,Y]\\\\&=f\\nabla_XY-(Yf)X-f\\nabla_YX\\\\&\\quad-f[X,Y]+(Yf)X\\\\&=fT(X,Y).\\end{aligned}$$",
    "The defining expression is skew-symmetric, so $T(X,fY)=-T(fY,X)=-fT(Y,X)=fT(X,Y)$. This proves function linearity in both arguments."
  ],
  "E3": [
    "At a fixed point define $B(Y,Z)=\\langle\\nabla_YX,Z\\rangle$. This is bilinear because the connection is function-linear in its first slot. Put $q(Y)=B(Y,Y)$.",
    "$$\\begin{aligned}q(Y+Z)&=B(Y,Y)+B(Y,Z)\\\\&\\quad+B(Z,Y)+B(Z,Z),\\\\q(Y+Z)-q(Y)-q(Z)&=B(Y,Z)+B(Z,Y).\\end{aligned}$$",
    "By hypothesis the three diagonal terms on the left of the second identity vanish. Hence",
    "$$\\langle\\nabla_YX,Z\\rangle+\\langle\\nabla_ZX,Y\\rangle=0.$$",
    "This is the Killing equation. The diagonal test determines the symmetric part of $B$ and allows its skew part to remain nonzero."
  ],
  "E4": [
    "Let $F:(M,g)\\to(N,h)$ be an isometry. Write $\\bar X=F_*X$ and similarly for $Y,Z$. Define $D_XY=F_*^{-1}(\\nabla^N_{\\bar X}\\bar Y)$. For a function $f$ on $M$, $F_*(fY)=(f\\circ F^{-1})\\bar Y$ and $\\bar X(f\\circ F^{-1})=(Xf)\\circ F^{-1}$. These identities give $D_{fX}Y=fD_XY$ and $D_X(fY)=(Xf)Y+fD_XY$, so $D$ is a connection.",
    "The target connection is torsion-free and pushforward preserves brackets. Therefore",
    "$$\\begin{aligned}F_*(D_XY-D_YX)&=\\nabla^N_{\\bar X}\\bar Y-\\nabla^N_{\\bar Y}\\bar X\\\\&=[\\bar X,\\bar Y]=F_*[X,Y].\\end{aligned}$$",
    "Injectivity of $F_*$ gives zero torsion for $D$. For compatibility, use $g(Y,Z)=h(\\bar Y,\\bar Z)\\circ F$.",
    "$$\\begin{aligned}Xg(Y,Z)&=\\big(\\bar Xh(\\bar Y,\\bar Z)\\big)\\circ F\\\\&=h(\\nabla^N_{\\bar X}\\bar Y,\\bar Z)\\circ F\\\\&\\quad+h(\\bar Y,\\nabla^N_{\\bar X}\\bar Z)\\circ F\\\\&=g(D_XY,Z)+g(Y,D_XZ).\\end{aligned}$$",
    "Uniqueness of the Levi-Civita connection yields $D=\\nabla^M$. Thus $F_*(\\nabla^M_XY)=\\nabla^N_{\\bar X}\\bar Y$. For a local isometry the same proof applies on a neighborhood where $F$ is a diffeomorphism."
  ],
  "E5": [
    "Along $\\gamma$ let $V,W$ be parallel fields with nonzero initial values. Metric compatibility along the curve gives",
    "$$\\frac{d}{dt}\\langle V,W\\rangle=\\left\\langle\\frac{DV}{dt},W\\right\\rangle+\\left\\langle V,\\frac{DW}{dt}\\right\\rangle=0.$$",
    "Taking $V$ twice and $W$ twice proves that $\\|V\\|^2$ and $\\|W\\|^2$ are constant. They stay positive, so",
    "$$\\cos\\theta(t)=\\frac{\\langle V(t),W(t)\\rangle}{\\|V(t)\\|\\|W(t)\\|}=\\cos\\theta(0).$$",
    "Cosine is injective on $[0,\\pi]$. Thus the angle is preserved throughout the curve."
  ],
  "F1": [
    "Let $V=\\gamma'$ along the geodesic. The geodesic equation is $DV/dt=0$. Apply metric compatibility to the pair $V,V$.",
    "$$\\begin{aligned}\\frac{d}{dt}\\|\\gamma'\\|^2&=\\left\\langle\\frac{DV}{dt},V\\right\\rangle+\\left\\langle V,\\frac{DV}{dt}\\right\\rangle\\\\&=2\\left\\langle\\frac{DV}{dt},V\\right\\rangle=0.\\end{aligned}$$",
    "Thus the squared speed is constant on the parameter interval. Taking its nonnegative square root gives $\\|\\gamma'(t)\\|=\\|\\gamma'(0)\\|$. No division by speed was needed, so zero initial velocity is covered."
  ],
  "F2": [
    "For $v\\in T_pM$ let $\\gamma_v$ be the geodesic with initial data $(p,v)$. For small $t$, the curve $s\\mapsto\\gamma_v(ts)$ starts at $p$ with velocity $tv$. Its covariant acceleration is $t^2$ times that of $\\gamma_v$, hence zero. Uniqueness gives $\\gamma_{tv}(s)=\\gamma_v(ts)$.",
    "At $s=1$ this becomes $\\exp_p(tv)=\\gamma_v(t)$. Under $T_0(T_pM)\\simeq T_pM$, the line $t\\mapsto tv$ has velocity $v$. Therefore",
    "$$\\begin{aligned}(d\\exp_p)_0v&=\\left.\\frac{d}{dt}\\right|_{0}\\exp_p(tv)\\\\&=\\gamma_v'(0)=v.\\end{aligned}$$",
    "Since $v$ was arbitrary, $(d\\exp_p)_0$ is the identity. Smooth dependence of geodesics on initial data and the inverse function theorem yield a local diffeomorphism at zero."
  ],
  "F3": [
    "Identify $T_v(T_pM)$ with $T_pM$ by translation and set $A=(d\\exp_p)_v$. The Gauss lemma gives $\\langle Av,Aw\\rangle_{\\exp_p v}=\\langle v,w\\rangle_p$ for every $w$. Set $w=v$.",
    "$$\\begin{aligned}|Av|^2&=\\langle Av,Av\\rangle_{\\exp_p v}\\\\&=\\langle v,v\\rangle_p=|v|^2.\\end{aligned}$$",
    "Taking nonnegative square roots gives $|Av|=|v|$. By linearity, $|A(v/|v|)|=1$ when $v\\ne0$. This argument establishes length preservation in the radial direction."
  ],
  "F4": [
    "Away from the centre of a normal ball write $c(t)=\\exp_p(r(t)u(t))$, where $|u|=1$ and $r>0$. Differentiating $\\langle u,u\\rangle=1$ gives $2\\langle u,u'\\rangle=0$. With $A=(d\\exp_p)_{ru}$, differentiate the curve.",
    "$$c'=A(r'u+ru')=r'Au+rAu'.$$",
    "The Gauss lemma gives $\\langle A(ru),Aw\\rangle=\\langle ru,w\\rangle$. Dividing by $r$ and using $w=u,u'$ yields $|Au|=1$ and $\\langle Au,Au'\\rangle=0$.",
    "$$\\begin{aligned}|c'|^2&=(r')^2|Au|^2+2rr'\\langle Au,Au'\\rangle+r^2|Au'|^2\\\\&=(r')^2+r^2|Au'|^2\\ge(r')^2.\\end{aligned}$$",
    "Thus $|c'|\\ge |r'|$. At the centre the angle is undefined. For a curve leaving the centre, integrate on intervals with $r>0$ and take a limit back to $r=0$."
  ],
  "G1": [
    "Use do Carmo’s order $R(X,Y)=\\nabla_Y\\nabla_X-\\nabla_X\\nabla_Y+\\nabla_{[X,Y]}$. Apply the connection product rule twice.",
    "$$\\begin{aligned}\\nabla_Y\\nabla_X(fZ)&=Y(Xf)Z+(Xf)\\nabla_YZ\\\\&\\quad+(Yf)\\nabla_XZ+f\\nabla_Y\\nabla_XZ,\\\\\\nabla_X\\nabla_Y(fZ)&=X(Yf)Z+(Yf)\\nabla_XZ\\\\&\\quad+(Xf)\\nabla_YZ+f\\nabla_X\\nabla_YZ.\\end{aligned}$$",
    "When we subtract, both first-derivative terms cancel. The bracket term contributes $([X,Y]f)Z+f\\nabla_{[X,Y]}Z$. Hence",
    "$$\\begin{aligned}R(X,Y)(fZ)&=fR(X,Y)Z\\\\&\\quad+\\big(Y(Xf)-X(Yf)+[X,Y]f\\big)Z.\\end{aligned}$$",
    "Since $[X,Y]f=X(Yf)-Y(Xf)$, the scalar coefficient vanishes. This proves function linearity in $Z$."
  ],
  "G2": [
    "Write the new basis as $u=ax+by$ and $v=cx+dy$, with $D=ad-bc\\ne0$. By multilinearity and alternation in the first pair, for any $z,w$,",
    "$$\\begin{aligned}(u,v,z,w)&=ad(x,y,z,w)+bc(y,x,z,w)\\\\&=D(x,y,z,w).\\end{aligned}$$",
    "Apply the same calculation in the second pair to get $(u,v,u,v)=D^2(x,y,x,y)$. Also $u\\wedge v=D(x\\wedge y)$ by alternation of the wedge product.",
    "$$\\frac{(u,v,u,v)}{|u\\wedge v|^2}=\\frac{D^2(x,y,x,y)}{D^2|x\\wedge y|^2}=\\frac{(x,y,x,y)}{|x\\wedge y|^2}.$$",
    "Both bases are independent, so the denominators are nonzero. The quotient depends only on the plane."
  ],
  "G3": [
    "Choose an orthonormal basis $z_1,\\ldots,z_n$ of $T_pM$. In the notation $(a,b,c,d)=\\langle R(a,b)c,d\\rangle$, the Riemannian curvature tensor has pair symmetry $(a,b,c,d)=(c,d,a,b)$. Apply it to each summand of the trace.",
    "$$\\begin{aligned}Q(x,y)&=\\sum_{i=1}^n(x,z_i,y,z_i)\\\\&=\\sum_{i=1}^n(y,z_i,x,z_i)=Q(y,x).\\end{aligned}$$",
    "Exchanging the two complete pairs introduces no minus sign. Thus the bilinear form $Q$ is symmetric before any Ricci normalization."
  ],
  "H1": [
    "Let $f(t,s)$ be a variation with $f(0,s)=p$ for all small $s$. By definition, $J(t)$ is the velocity at $s=0$ of $s\\mapsto f(t,s)$. Test $J(0)$ on any smooth function $h$ near $p$.",
    "$$\\begin{aligned}J(0)h&=\\left.\\frac{d}{ds}\\right|_0 h(f(0,s))\\\\&=\\left.\\frac{d}{ds}\\right|_0h(p)=0.\\end{aligned}$$",
    "The zero derivation is the zero vector of $T_pM$, proving $J(0)=0$. Initial velocities of the varied curves may still differ, so this imposes no such vanishing on $DJ/dt$ at zero."
  ],
  "H2": [
    "Take unit initial directions $u(\\theta)=(\\cos\\theta,\\sin\\theta)$ in an orthonormal frame at $p$. Set $\\gamma_\\theta(t)=\\exp_p(tu(\\theta))$. The angular variation starts at $p$ with initial variation velocity $u'(\\theta)$ of norm one. In the parallel normal direction its Jacobi field has scalar coefficient $j$ with $j(0)=0$, $j'(0)=1$.",
    "Write $k(t)=K(\\gamma_\\theta(t))$. The scalar equation $j''=-kj$ gives",
    "$$\\begin{aligned}j''(0)&=-k(0)j(0)=0,\\\\j'''(0)&=-k'(0)j(0)-k(0)j'(0)=-K(p).\\end{aligned}$$",
    "Taylor expansion yields $j(r)=r-K(p)r^3/6+O(r^4)$. For small positive $r$ this is positive, so it equals the angular speed. Smooth dependence on the compact circle of directions makes the remainder uniform.",
    "$$\\begin{aligned}L_r&=\\int_0^{2\\pi}j(r,\\theta)\\,d\\theta\\\\&=2\\pi r-\\frac{2\\pi}{6}K(p)r^3+O(r^4)\\\\&=2\\pi r-\\frac{\\pi}{3}K(p)r^3+O(r^4).\\end{aligned}$$",
    "The quadratic term vanishes because $j(0)=0$ forces $j''(0)=0$. The cubic term is the first possible correction and also vanishes when $K(p)=0$."
  ]
};
