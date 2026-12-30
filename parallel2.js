const parallel2 = {
  "II.1": {
    "title": "Arc length with one finite end",
    "body": "Let $g>0$ be smooth on $\\R$. Use $u(x)=\\int_0^x\\sqrt{g(s)}\\,ds$ to flatten $g(x)\\,dx^2$ and give a criterion for the image to be all of $\\R$. For $g(x)=e^{2x}/(1+e^{2x})$ find that image. Set $c=\\operatorname{arsinh}1$. Is $x(t)=\\log(\\sinh(t+c))$ a unit-speed geodesic? Determine its maximal interval.",
    "hint": "Put $r=e^s$ in the length integral. Remember that $r$ tends to zero at the left end of the line.",
    "steps": [
      [
        "Pass to arc length",
        "By the fundamental theorem of calculus $u'(x)=\\sqrt{g(x)}>0$, so $u$ is strictly increasing with a smooth inverse on its image. For $v,w\\in\\R$ we have",
        "$$\\begin{aligned}\ndu_x(v\\partial_x)&=\\sqrt{g(x)}\\,v,\\\\\ndu_x(v\\partial_x)\\,du_x(w\\partial_x)&=g(x)vw.\n\\end{aligned}$$",
        "Thus $du^2=g(x)\\,dx^2$. The image is the open interval between the two limits",
        "$$\\begin{aligned}\n\\lim_{x\\to-\\infty}u(x)&=-\\int_{-\\infty}^0\\sqrt{g(s)}\\,ds,\\\\\n\\lim_{x\\to+\\infty}u(x)&=\\int_0^\\infty\\sqrt{g(s)}\\,ds.\n\\end{aligned}$$",
        "It equals $\\R$ exactly when both integrals diverge to $+\\infty$."
      ],
      [
        "Compute the coordinate and both limits",
        "Here $\\sqrt{g(s)}=e^s/\\sqrt{1+e^{2s}}$. Set $r=e^s$, so $dr=e^s\\,ds$. Since $\\operatorname{arsinh}r=\\log(r+\\sqrt{1+r^2})$ has derivative $1/\\sqrt{1+r^2}$,",
        "$$\\begin{aligned}\nu(x)&=\\int_1^{e^x}\\frac{dr}{\\sqrt{1+r^2}}\\\\\n&=\\operatorname{arsinh}(e^x)-c,\\\\\nu(-\\infty)&=\\operatorname{arsinh}(0)-c=-c,\\\\\nu(+\\infty)&=+\\infty.\n\\end{aligned}$$",
        "The image is $(-c,\\infty)$. Only the left end is at finite distance."
      ],
      [
        "Invert and verify the curve",
        "The equation $u(x)=t$ gives $\\operatorname{arsinh}(e^x)=t+c$. Since $e^x>0$, this is equivalent to",
        "$$\\begin{aligned}\ne^x&=\\sinh(t+c),\\qquad t>-c,\\\\\nx(t)&=\\log(\\sinh(t+c)).\n\\end{aligned}$$",
        "In the Euclidean coordinate $u(x(t))=t$, the velocity is $1$ and the acceleration is $0$. Thus the curve is a unit-speed geodesic. At $t=0$ it passes through $x=0$ because $\\sinh c=1$."
      ],
      [
        "Check directly in the original metric",
        "Put $s=t+c>0$. Differentiating twice gives $x'=\\cosh s/\\sinh s$ and $x''=-1/\\sinh^2s$. Also",
        "$$\\begin{aligned}\ng(x(t))&=\\frac{\\sinh^2s}{1+\\sinh^2s}\\\\\n&=\\frac{\\sinh^2s}{\\cosh^2s},\\\\\ng(x(t))(x')^2&=1.\n\\end{aligned}$$",
        "The connection coefficient is half the derivative of $\\log g$.",
        "$$\\begin{aligned}\n\\Gamma^x_{xx}&=\\tfrac12\\left(2-\\frac{2e^{2x}}{1+e^{2x}}\\right)\\\\\n&=\\frac1{1+e^{2x}},\\\\\n&\\Gamma^x_{xx}(x')^2\\\\\n&\\quad=\\frac1{\\cosh^2s}\\frac{\\cosh^2s}{\\sinh^2s}\\\\\n&=\\frac1{\\sinh^2s}=-x''.\n\\end{aligned}$$",
        "As $t\\downarrow-c$, $\\sinh(t+c)\\downarrow0$ and $x(t)\\to-\\infty$. No continuous extension in $\\R$ exists there. The maximal interval is $(-c,\\infty)$."
      ]
    ],
    "check": "A strictly positive metric can give an infinite line in one direction and a finite distance in the other."
  },
  "II.2": {
    "title": "A horizontal dilation in the half-plane",
    "body": "Let $g=y^{-2}(dx^2+dy^2)$ on $y>0$, with Levi-Civita connection $\\nabla$. Take $X=x\\partial_x$, $Y=y\\partial_x+x\\partial_y$, $p=(a,b)$ with $b>0$. For the flow $\\varphi_t$ of $X$, put $h(t)=\\|(d\\varphi_t)_pY_p\\|^2$. Compute $h'(0)$ directly, then derive and check $h'(0)=2\\ip{[Y,X]+\\nabla_XY}{Y}_p=2\\ip{\\nabla_YX}{Y}_p$. Where does symmetry enter?",
    "hint": "The flow stretches only the horizontal component. Differentiate the pushed field at a fixed point before following the moving point.",
    "steps": [
      [
        "Find the flow and the squared norm",
        "The flow equations are $\\dot x=x$, $\\dot y=0$. Enforcing the initial values gives",
        "$$\\begin{aligned}\n\\varphi_t(a,b)&=(ae^t,b),\\\\\n(d\\varphi_t)_p&=\\begin{pmatrix}e^t&0\\\\0&1\\end{pmatrix},\\\\\nY_p&=(b,a),\\\\\nV(t)=(d\\varphi_t)_pY_p&=(be^t,a).\n\\end{aligned}$$",
        "The metric is evaluated at height $b$, so",
        "$$\\begin{aligned}\nh(t)&=\\frac{b^2e^{2t}+a^2}{b^2}\\\\\n&=e^{2t}+a^2/b^2,\\\\\nh'(0)&=2.\n\\end{aligned}$$"
      ],
      [
        "Identify the fixed-point derivative",
        "For $q=(x,y)$ the preimage is $(xe^{-t},y)$. Evaluate $Y$ there and then push it forward.",
        "$$\\begin{aligned}\nW_t(q)&=(d\\varphi_t)_{\\varphi_{-t}q}Y_{\\varphi_{-t}q}\\\\\n&=(ye^t,xe^{-t}),\\\\\n\\partial_t W_t|_0&=(y,-x).\n\\end{aligned}$$",
        "Evaluate the bracket on the two coordinate functions.",
        "$$\\begin{aligned}\n[Y,X]x&=Y(x)-X(y)=y,\\\\\n[Y,X]y&=Y(0)-X(x)=-x.\n\\end{aligned}$$",
        "Thus $\\partial_tW_t|_0=[Y,X]$."
      ],
      [
        "Include the moving point",
        "Since $V(t)=W_t(c(t))$ for $c(t)=\\varphi_t(p)$, the covariant derivative has a time part and a space part.",
        "$$\\begin{aligned}\n&\\left.\\frac{DV}{dt}\\right|_0\\\\\n&=(\\partial_tW_t|_0)_p+(\\nabla_{\\dot c(0)}W_0)_p\\\\\n&=[Y,X]_p+(\\nabla_XY)_p.\n\\end{aligned}$$",
        "Use $W_0=Y$ and $\\dot c(0)=X_p$. Metric compatibility then gives",
        "$$\\begin{aligned}\nh'(0)&=2\\left\\langle \\frac{DV}{dt}(0),Y_p\\right\\rangle\\\\\n&=2\\ip{[Y,X]+\\nabla_XY}{Y}_p.\n\\end{aligned}$$"
      ],
      [
        "Evaluate the connection terms",
        "Since $g^{ii}=y^2$ and $\\partial_y g_{ii}=-2y^{-3}$, the only nonzero coefficients are $\\Gamma^y_{xx}=1/y$, $\\Gamma^x_{xy}=\\Gamma^x_{yx}=\\Gamma^y_{yy}=-1/y$. Hence",
        "$$\\begin{aligned}\n\\nabla_XY&=x\\nabla_{\\partial_x}(y\\partial_x+x\\partial_y)\\\\\n&=x\\left(y\\frac{\\partial_y}{y}+\\partial_y-x\\frac{\\partial_x}{y}\\right)\\\\\n&=-\\frac{x^2}{y}\\partial_x+2x\\partial_y,\\\\\n&[Y,X]+\\nabla_XY\\\\\n&\\quad=\\left(y-\\frac{x^2}{y}\\right)\\partial_x+x\\partial_y.\n\\end{aligned}$$",
        "Zero torsion is used in the equality $[Y,X]=\\nabla_YX-\\nabla_XY$. The resulting vector also follows by direct differentiation.",
        "$$\\begin{aligned}\n\\nabla_Y X&=Y(x)\\partial_x+x\\nabla_Y\\partial_x\\\\\n&=y\\partial_x+x\\left(\\partial_y-\\frac xy\\partial_x\\right)\\\\\n&=\\left(y-\\frac{x^2}{y}\\right)\\partial_x+x\\partial_y.\n\\end{aligned}$$"
      ],
      [
        "Take the inner product at the initial point",
        "At $p=(a,b)$ use $Y_p=(b,a)$ and the factor $b^{-2}$.",
        "$$\\begin{aligned}\n&2\\ip{\\nabla_YX}{Y}_p\\\\\n&=\\frac{2}{b^2}\\left[\\left(b-\\frac{a^2}b\\right)b+a^2\\right]\\\\\n&=\\frac{2}{b^2}(b^2-a^2+a^2)=2.\n\\end{aligned}$$",
        "This agrees with the derivative obtained from the explicit flow."
      ]
    ],
    "check": "Metric compatibility differentiates the squared norm. Symmetry identifies the bracket plus the moving-point term with $\\nabla_YX$."
  },
  "II.3": {
    "title": "A quadratic Killing field",
    "body": "On the half-plane $y>0$ with $g=y^{-2}(dx^2+dy^2)$ take $X=(x^2-y^2)\\partial_x+2xy\\partial_y$. Verify $\\ip{\\nabla_wX}{w}=0$ at every point for every tangent vector $w$. Use the moving-vector formula at arbitrary times to prove that the local flow preserves $g$. Determine the flow and its time domain.",
    "hint": "Compute $\\nabla_{\\partial_x}X$ and $\\nabla_{\\partial_y}X$ separately. For the flow equation set $z=x+iy$.",
    "steps": [
      [
        "Differentiate the field",
        "Write $U=\\partial_x$, $V=\\partial_y$, $A=x^2-y^2$ and $B=2xy$. The metric has $\\partial_y g_{xx}=\\partial_y g_{yy}=-2/y^3$ and vanishing $x$ derivatives. Substitution in the Christoffel formula yields",
        "$$\\begin{aligned}\n\\nabla_UU&=V/y,\\qquad \\nabla_VV=-V/y,\\\\\n\\nabla_UV&=\\nabla_VU=-U/y.\n\\end{aligned}$$",
        "Now apply the product rule to $X=AU+BV$.",
        "$$\\begin{aligned}\n\\nabla_UX&=(A_x-B/y)U+(B_x+A/y)V\\\\\n&=(2x-2x)U\\\\\n&\\quad+\\left(2y+\\frac{x^2-y^2}{y}\\right)V\\\\\n&=\\frac{x^2+y^2}{y}V.\n\\end{aligned}$$",
        "$$\\begin{aligned}\n\\nabla_VX&=(A_y-A/y)U+(B_y-B/y)V\\\\\n&=\\left(-2y-\\frac{x^2-y^2}{y}\\right)U\\\\\n&\\quad+(2x-2x)V\\\\\n&=-\\frac{x^2+y^2}{y}U.\n\\end{aligned}$$"
      ],
      [
        "Check every direction",
        "Let $\\lambda=(x^2+y^2)/y$. For $w=aU+bV$ the two derivatives combine as",
        "$$\\begin{aligned}\n\\nabla_wX&=\\lambda(-bU+aV),\\\\\n&\\ip{\\nabla_wX}{w}\\\\\n&\\quad=\\lambda y^{-2}(-ba+ab)=0.\n\\end{aligned}$$",
        "The result holds for arbitrary components $a,b$ and every height $y>0$."
      ],
      [
        "Restart at a variable time",
        "Fix $p$ and $v\\in T_pM$, and write $h(t)=\\|(d\\varphi_t)_pv\\|^2$. At time $t$ let $q=\\varphi_t(p)$ and $w=(d\\varphi_t)_pv$. Then",
        "$$\\begin{aligned}\n\\varphi_{t+s}&=\\varphi_s\\circ\\varphi_t,\\\\\nh(t+s)&=\\|(d\\varphi_s)_qw\\|^2,\\\\\nh'(t)&=\\left.\\frac{d}{ds}\\right|_0h(t+s)\\\\\n&=2\\ip{\\nabla_wX}{w}_q=0.\n\\end{aligned}$$",
        "The last equality uses the moving-vector formula at $q$. Integration shows that $h(t)=h(0)=\\|v\\|^2$ on the flow interval."
      ],
      [
        "Recover the entire metric",
        "For $L=(d\\varphi_t)_p$, apply the preceding equality to $u+v$, $u$ and $v$.",
        "$$\\begin{aligned}\n&2\\ip{Lu}{Lv}_q\\\\\n&=\\|L(u+v)\\|^2-\\|Lu\\|^2-\\|Lv\\|^2\\\\\n&=\\|u+v\\|^2-\\|u\\|^2-\\|v\\|^2\\\\\n&=2\\ip{u}{v}_p.\n\\end{aligned}$$",
        "The local inverse is $\\varphi_{-t}$, so the flow maps are local isometries."
      ],
      [
        "Solve the flow equation",
        "Put $z=x+iy$. Since $z^2=x^2-y^2+2ixy$, the two flow equations combine into $\\dot z=z^2$. The half-plane excludes zero, so",
        "$$\\begin{aligned}\n\\frac{d}{dt}\\left(\\frac1z\\right)&=-\\frac{\\dot z}{z^2}=-1,\\\\\n\\frac1{z(t)}&=\\frac1{z_0}-t,\\\\\n\\varphi_t(z_0)&=\\frac{z_0}{1-tz_0}.\n\\end{aligned}$$",
        "For real $t$ the denominator cannot vanish at $z_0=x_0+iy_0$ with $y_0>0$. Multiplying by its conjugate gives",
        "$$\\begin{aligned}\n&\\operatorname{Im}\\varphi_t(z_0)\\\\\n&=\\frac{\\operatorname{Im}(z_0-t|z_0|^2)}{|1-tz_0|^2}\\\\\n&=\\frac{y_0}{|1-tz_0|^2}>0.\n\\end{aligned}$$",
        "Thus the flow exists for every $t\\in\\R$ and gives global isometries here."
      ]
    ],
    "check": "Skew-adjointness implies local isometries. The explicit solution proves that this particular field is complete."
  },
  "II.4": {
    "title": "Logarithmic polar coordinates",
    "body": "Let $M=\\R\\times(-\\pi,\\pi)$ have metric $g=e^{2u}(du^2+dv^2)$. Give the slit plane $N=\\R^2\\setminus\\{(x,0):x\\le0\\}$ its Euclidean metric. Show that $F(u,v)=e^u(\\cos v,\\sin v)$ is an isometry and prove $F_*(\\nabla^M_XY)=\\nabla^N_{F_*X}(F_*Y)$ for arbitrary fields. Which two properties give uniqueness? Check the formula on the coordinate fields.",
    "hint": "The columns of $dF$ are orthogonal with equal length. Bring the Euclidean connection back to $M$ and check its two defining properties.",
    "steps": [
      [
        "Check the map and its metric",
        "Every point of $N$ has a unique polar angle $v\\in(-\\pi,\\pi)$ and radius $r>0$, so $u=\\log r$ and $v=\\arg(x+iy)$ determine a unique preimage. Writing $U=\\partial_u$, $V=\\partial_v$, the columns of the differential are",
        "$$\\begin{aligned}\nA=dF(U)&=e^u(\\cos v,\\sin v),\\\\\nB=dF(V)&=e^u(-\\sin v,\\cos v),\\\\\n\\det dF&=e^{2u}(\\cos^2v+\\sin^2v)=e^{2u}.\n\\end{aligned}$$",
        "The determinant never vanishes, so the bijection has smooth inverse. Moreover",
        "$$\\begin{aligned}\nA\\cdot A&=B\\cdot B=e^{2u},\\\\\nA\\cdot B&=e^{2u}(-\\cos v\\sin v+\\sin v\\cos v)\\\\\n&=0.\n\\end{aligned}$$",
        "Thus $F^*g_N=e^{2u}(du^2+dv^2)=g$."
      ],
      [
        "Transfer the connection",
        "Put $\\widetilde X=F_*X$ and $\\widetilde f=f\\circ F^{-1}$. Define $D_XY=(F^{-1})_*(\\nabla^N_{\\widetilde X}\\widetilde Y)$. For $q=F(p)$ we have",
        "$$\\begin{aligned}\nF_*(fX)&=\\widetilde f\\,\\widetilde X,\\\\\n\\widetilde X_q(\\widetilde f)&=X_p(\\widetilde f\\circ F)=X_p f.\n\\end{aligned}$$",
        "By linearity and the Leibniz rule on the target,",
        "$$\\begin{aligned}\nF_*(D_{fX}Y)&=\\widetilde f\\,F_*D_XY,\\\\\nF_*(D_X(fY))&=\\widetilde X(\\widetilde f)\\widetilde Y\\\\\n&\\quad+\\widetilde f\\,F_*D_XY.\n\\end{aligned}$$",
        "Pushing back gives $D_{fX}Y=fD_XY$ and $D_X(fY)=(Xf)Y+fD_XY$. Real bilinearity is inherited from $\\nabla^N$, so $D$ is a connection."
      ],
      [
        "Check torsion and compatibility",
        "For every test function $h$ on $N$, the chain rule gives",
        "$$\\begin{aligned}\n&([\\widetilde X,\\widetilde Y]h)\\circ F\\\\\n&=X(Y(h\\circ F))-Y(X(h\\circ F))\\\\\n&=[X,Y](h\\circ F).\n\\end{aligned}$$",
        "Therefore $F_*[X,Y]=[\\widetilde X,\\widetilde Y]$. Since $\\nabla^N$ is torsion-free,",
        "$$\\begin{aligned}\n&F_*(D_XY-D_YX)\\\\\n&=\\nabla^N_{\\widetilde X}\\widetilde Y-\\nabla^N_{\\widetilde Y}\\widetilde X\\\\\n&=[\\widetilde X,\\widetilde Y]=F_*[X,Y].\n\\end{aligned}$$",
        "The injective pushforward gives zero torsion for $D$. Next differentiate $g(Y,Z)=(\\widetilde Y\\cdot\\widetilde Z)\\circ F$.",
        "$$\\begin{aligned}\n&Xg(Y,Z)\\\\\n&=(\\widetilde X(\\widetilde Y\\cdot\\widetilde Z))\\circ F\\\\\n&=(\\nabla^N_{\\widetilde X}\\widetilde Y\\cdot\\widetilde Z)\\circ F\\\\\n&\\quad+(\\widetilde Y\\cdot\\nabla^N_{\\widetilde X}\\widetilde Z)\\circ F\\\\\n&=g(D_XY,Z)+g(Y,D_XZ).\n\\end{aligned}$$",
        "Zero torsion and metric compatibility determine the Levi-Civita connection uniquely. Thus $D=\\nabla^M$, and applying $F_*$ gives the asserted identity."
      ],
      [
        "Check all four coordinate derivatives",
        "Since $\\partial_u g_{uu}=\\partial_u g_{vv}=2e^{2u}$ and $\\partial_vg_{ij}=0$, the nonzero Christoffel symbols are",
        "$$\\begin{aligned}\n\\Gamma^u_{uu}&=\\tfrac12e^{-2u}(2e^{2u})=1,\\\\\n\\Gamma^u_{vv}&=-\\tfrac12e^{-2u}(2e^{2u})=-1,\\\\\n\\Gamma^v_{uv}&=\\Gamma^v_{vu}=\\tfrac12 e^{-2u}(2e^{2u})=1.\n\\end{aligned}$$",
        "Thus $\\nabla^M_UU=U$, $\\nabla^M_UV=\\nabla^M_VU=V$ and $\\nabla^M_VV=-U$. Viewed at $(x,y)=F(u,v)$ the target fields are $A=(x,y)$ and $B=(-y,x)$. Euclidean differentiation gives",
        "$$\\begin{aligned}\n\\nabla^N_A A&=(A x,A y)=(x,y)=A,\\\\\n\\nabla^N_A B&=(-A y,A x)=(-y,x)=B,\\\\\n\\nabla^N_B A&=(B x,B y)=(-y,x)=B,\\\\\n\\nabla^N_B B&=(-B y,B x)=(-x,-y)=-A.\n\\end{aligned}$$",
        "These are exactly the pushforwards of the four source derivatives."
      ]
    ],
    "check": "Zero Euclidean Christoffel symbols do not make a varying vector field constant. Differentiate its component functions."
  },
  "II.5": {
    "title": "Fractional linear isometries of the disk",
    "body": "On $D=\\{z=x+iy:|z|<1\\}$ take $g=4(dx^2+dy^2)/(1-|z|^2)^2$. Let $G$ consist of matrices $A=\\left(\\begin{smallmatrix}a&b\\\\\\bar b&\\bar a\\end{smallmatrix}\\right)$ with complex entries satisfying $|a|^2-|b|^2=1$. Prove that $F_A(z)=(az+b)/(\\bar b z+\\bar a)$ defines a group action by isometries. Find all Christoffel symbols in $x,y$.",
    "hint": "Subtract $|az+b|^2$ from $|\\bar b z+\\bar a|^2$. The mixed terms cancel. In the connection calculation both metric derivatives matter.",
    "steps": [
      [
        "Verify multiplication and inverses",
        "Write $A=A(a,b)$ and $B=A(c,d)$. Matrix multiplication gives",
        "$$\\begin{aligned}\nAB&=A(ac+b\\bar d,ad+b\\bar c),\\\\\n\\det(AB)&=(\\det A)(\\det B)=1,\\\\\nA^{-1}&=A(\\bar a,-b),\\qquad I=A(1,0).\n\\end{aligned}$$",
        "Thus these matrices form a group. Since $|a|>|b|$, the estimate $|\\bar b z+\\bar a|\\ge |a|-|b||z|>0$ rules out poles in $D$."
      ],
      [
        "Check that the disk is preserved",
        "Put $P=az+b$, $Q=\\bar b z+\\bar a$ and $C=2\\operatorname{Re}(a\\bar b z)$. Expansion gives",
        "$$\\begin{aligned}\n|Q|^2&=|b|^2|z|^2+|a|^2+C,\\\\\n|P|^2&=|a|^2|z|^2+|b|^2+C,\\\\\n|Q|^2-|P|^2&=(|a|^2-|b|^2)(1-|z|^2)\\\\\n&=1-|z|^2.\n\\end{aligned}$$",
        "Dividing by $|Q|^2$ yields",
        "$$1-|F_A(z)|^2=\\frac{1-|z|^2}{|Q|^2}>0.$$",
        "Hence $F_A(D)\\subseteq D$."
      ],
      [
        "Prove the action law",
        "Let $w=F_B(z)$ with denominator $Q_B=\\bar d z+\\bar c$. Clearing it from the outer numerator gives",
        "$$\\begin{aligned}\nQ_B(aw+b)&=a(cz+d)+b(\\bar d z+\\bar c)\\\\\n&=(ac+b\\bar d)z+(ad+b\\bar c).\n\\end{aligned}$$",
        "The outer denominator becomes",
        "$$\\begin{aligned}\n&Q_B(\\bar b w+\\bar a)\\\\\n&=\\bar b(cz+d)+\\bar a(\\bar d z+\\bar c)\\\\\n&=\\overline{(ad+b\\bar c)}\\,z+\\overline{(ac+b\\bar d)}.\n\\end{aligned}$$",
        "These are the two rows of $AB$ acting on $(z,1)^t$. Therefore $F_A\\circ F_B=F_{AB}$, $F_I=\\id$, and $F_{A^{-1}}$ is a smooth inverse."
      ],
      [
        "Compare the metric before and after the map",
        "The quotient rule and the determinant condition give",
        "$$\\begin{aligned}\nF_A'(z)&=\\frac{aQ-\\bar b P}{Q^2}\\\\\n&=\\frac{a\\bar a-\\bar b b}{Q^2}=\\frac1{Q^2}.\n\\end{aligned}$$",
        "Identify a tangent vector $v$ with a complex number. Its differential is $F_A'(z)v$. Substitute the disk identity from above.",
        "$$\\begin{aligned}\n&\\|dF_A(v)\\|_{F_A(z)}^2\\\\\n&=\\frac{4|F_A'(z)v|^2}{(1-|F_A(z)|^2)^2}\\\\\n&=\\frac{4|v|^2/|Q|^4}{(1-|z|^2)^2/|Q|^4}\\\\\n&=\\frac{4|v|^2}{(1-|z|^2)^2}=\\|v\\|_z^2.\n\\end{aligned}$$",
        "By polarization $dF_A$ also preserves inner products. Each $F_A$ is an isometry."
      ],
      [
        "Differentiate the disk metric",
        "Set $\\rho=1-x^2-y^2$ and $f=4\\rho^{-2}$. Then $g_{ij}=f\\delta_{ij}$ and $g^{ij}=f^{-1}\\delta_{ij}$.",
        "$$\\begin{aligned}\nf_x&=4(-2)\\rho^{-3}(-2x)=16x\\rho^{-3},\\\\\nf_y&=4(-2)\\rho^{-3}(-2y)=16y\\rho^{-3},\\\\\na_x&=\\frac{f_x}{2f}=\\frac{2x}{\\rho},\\\\\na_y&=\\frac{f_y}{2f}=\\frac{2y}{\\rho}.\n\\end{aligned}$$",
        "Here $a_i$ denotes the logarithmic derivative of the metric factor divided by two. Contracting the inverse metric yields",
        "$$\\begin{aligned}\n2f\\Gamma^k_{ij}&=f_i\\delta_{jk}+f_j\\delta_{ik}-f_k\\delta_{ij},\\\\\n\\Gamma^k_{ij}&=a_i\\delta_{jk}+a_j\\delta_{ik}-a_k\\delta_{ij}.\n\\end{aligned}$$"
      ],
      [
        "Read off the two matrices",
        "For the pair $xx$ the two upper components are $(a_x,-a_y)$. For $xy$ they are $(a_y,a_x)$ and for $yy$ they are $(-a_x,a_y)$. Using symmetry in the lower indices,",
        "$$\\begin{aligned}\n(\\Gamma^x_{ij})&=\\frac2\\rho\\begin{pmatrix}x&y\\\\y&-x\\end{pmatrix},\\\\\n(\\Gamma^y_{ij})&=\\frac2\\rho\\begin{pmatrix}-y&x\\\\x&y\\end{pmatrix}.\n\\end{aligned}$$"
      ]
    ],
    "check": "The same positive factor $|Q|^{-2}$ scales the Euclidean speed and the quantity $1-|z|^2$. Their quotient is invariant."
  },
  "II.6": {
    "title": "A half-plane with unequal coordinate scales",
    "body": "On $y>0$ take $g=y^{-2}(9\\,dx^2+4\\,dy^2)$. Verify that $\\gamma(t)=(1,3e^{-t/2})$ is a unit-speed geodesic. Can any nonconstant horizontal curve be a geodesic? Calculate $R(\\partial_x,\\partial_y)\\partial_x$ and deduce the sectional curvature using do Carmo’s sign convention.",
    "hint": "Write down the inverse diagonal metric first. The coefficient $\\Gamma^y_{xx}$ involves both scale factors.",
    "steps": [
      [
        "Calculate the connection",
        "Write $X=\\partial_x$, $Y=\\partial_y$. The inverse coefficients are $g^{xx}=y^2/9$ and $g^{yy}=y^2/4$. The only nonzero metric derivatives are $\\partial_y g_{xx}=-18/y^3$ and $\\partial_y g_{yy}=-8/y^3$. Thus",
        "$$\\begin{aligned}\n&\\Gamma^x_{xy}=\\Gamma^x_{yx}\\\\\n&\\quad=\\tfrac12\\frac{y^2}{9}(-18y^{-3})=-\\frac1y,\\\\\n\\Gamma^y_{xx}&=-\\tfrac12\\frac{y^2}{4}(-18y^{-3})=\\frac9{4y},\\\\\n\\Gamma^y_{yy}&=\\tfrac12\\frac{y^2}{4}(-8y^{-3})=-\\frac1y.\n\\end{aligned}$$",
        "All remaining symbols vanish since they contain only derivatives of $g_{xy}$ or derivatives with respect to $x$."
      ],
      [
        "Derive the two geodesic equations",
        "Let $T=x'X+y'Y$. Along the curve we have",
        "$$\\begin{aligned}\n\\nabla_TX&=-\\frac{y'}yX+\\frac{9x'}{4y}Y,\\\\\n\\nabla_TY&=-\\frac{x'}yX-\\frac{y'}yY.\n\\end{aligned}$$",
        "Use $DT/dt=x''X+y''Y+x'\\nabla_TX+y'\\nabla_TY$. Setting the two coefficients equal to zero gives",
        "$$\\begin{aligned}\nx''-\\frac{2x'y'}{y}&=0,\\\\\ny''+\\frac{9(x')^2}{4y}-\\frac{(y')^2}{y}&=0.\n\\end{aligned}$$"
      ],
      [
        "Test both curves",
        "For the given $\\gamma$, $x'=x''=0$, $y'=-y/2$, and $y''=y/4$. The first equation is immediate and the second becomes",
        "$$\\begin{aligned}\ny''-\\frac{(y')^2}{y}&=\\frac y4-\\frac{y^2/4}y=0,\\\\\n\\|\\dot\\gamma\\|^2&=\\frac{9\\cdot0^2+4(y^2/4)}{y^2}=1.\n\\end{aligned}$$",
        "For a horizontal curve, $y=y_0>0$ gives $y'=y''=0$. Hence $9(x')^2/(4y_0)=0$, which forces $x'=0$. Every horizontal geodesic is constant."
      ],
      [
        "Compute the curvature vector",
        "Since $[X,Y]=0$, use $R(X,Y)X=\\nabla_Y\\nabla_XX-\\nabla_X\\nabla_YX$. The two terms are",
        "$$\\begin{aligned}\n&\\nabla_Y\\nabla_XX\\\\\n&=\\nabla_Y\\left(\\frac9{4y}Y\\right)\\\\\n&=-\\frac9{4y^2}Y+\\frac9{4y}\\left(-\\frac Yy\\right)\\\\\n&=-\\frac9{2y^2}Y,\\\\\n&\\nabla_X\\nabla_YX\\\\\n&=\\nabla_X(-X/y)\\\\\n&=-X(1/y)X-\\frac1y\\frac9{4y}Y\\\\\n&=-\\frac9{4y^2}Y.\n\\end{aligned}$$",
        "Subtract in the indicated order.",
        "$$R(X,Y)X=\\left(-\\frac9{2y^2}+\\frac9{4y^2}\\right)Y=-\\frac9{4y^2}Y.$$"
      ],
      [
        "Normalize by the coordinate area",
        "The two coordinate vectors are orthogonal with different lengths. Compute numerator and denominator separately.",
        "$$\\begin{aligned}\n&\\ip{R(X,Y)X}{Y}\\\\\n&\\quad=-\\frac9{4y^2}\\frac4{y^2}=-\\frac9{y^4},\\\\\n&\\|X\\|^2\\|Y\\|^2-\\ip{X}{Y}^2\\\\\n&\\quad=\\frac9{y^2}\\frac4{y^2}-0=\\frac{36}{y^4},\\\\\nK&=\\frac{-9/y^4}{36/y^4}=-\\frac14.\n\\end{aligned}$$",
        "This gives the curvature at every point since each tangent space is two-dimensional."
      ]
    ],
    "check": "The horizontal factor changes the component of $R(X,Y)X$. It cancels when the plane is normalized."
  },
  "II.7": {
    "title": "Area over a translated semicircle",
    "body": "On $y>0$ take $g=4y^{-2}(dx^2+dy^2)$. Let $0<\\alpha<\\beta<\\pi$. Find by integration the area above $(x-2)^2+y^2=9$ between $x=2+3\\cos\\beta$ and $x=2+3\\cos\\alpha$. Evaluate it for $\\alpha=\\pi/6$, $\\beta=2\\pi/3$. Explain the roles of the radius, centre and metric scale.",
    "hint": "Use $x=2+3\\cos\\theta$ in the outer integral. Work with a finite height cutoff before passing to the limit.",
    "steps": [
      [
        "Identify the region and density",
        "Put $a=2+3\\cos\\beta$ and $b=2+3\\cos\\alpha$. Cosine decreases on $(0,\\pi)$, so $a<b$. The lower boundary is $y_0(x)=\\sqrt{9-(x-2)^2}$ for $a\\le x\\le b$. It stays strictly positive. The determinant and area element are",
        "$$\\begin{aligned}\n\\det G&=(4y^{-2})^2=16y^{-4},\\\\\ndA&=\\sqrt{\\det G}\\,dx\\,dy\\\\\n&=4y^{-2}\\,dx\\,dy.\n\\end{aligned}$$"
      ],
      [
        "Integrate to a finite height",
        "Let $L>3$. Each vertical strip below $L$ contributes",
        "$$\\begin{aligned}\n&\\int_{y_0(x)}^L\\frac4{y^2}\\,dy\\\\\n&=\\left[-\\frac4y\\right]_{y_0(x)}^L\\\\\n&=\\frac4{\\sqrt{9-(x-2)^2}}-\\frac4L.\n\\end{aligned}$$",
        "Integrating over $x$ gives",
        "$$\\begin{aligned}\nA_L&=4\\int_a^b\\frac{dx}{\\sqrt{9-(x-2)^2}}\\\\\n&\\quad-\\frac{4(b-a)}L.\n\\end{aligned}$$",
        "The regions increase to the whole triangle. Since $0<b-a\\le6$, the subtracted term tends to zero as $L\\to\\infty$."
      ],
      [
        "Switch to angular coordinates",
        "Set $x=2+3\\cos\\theta$. Then $x=a$ corresponds to $\\theta=\\beta$ and $x=b$ to $\\theta=\\alpha$. Since $\\sin\\theta>0$ on this interval,",
        "$$\\begin{aligned}\ndx&=-3\\sin\\theta\\,d\\theta,\\\\\n\\sqrt{9-(x-2)^2}&=\\sqrt{9-9\\cos^2\\theta}\\\\\n&=3\\sin\\theta.\n\\end{aligned}$$",
        "Substitution gives",
        "$$\\begin{aligned}\nA&=4\\int_\\beta^\\alpha\\frac{-3\\sin\\theta}{3\\sin\\theta}\\,d\\theta\\\\\n&=4\\int_\\alpha^\\beta d\\theta=4(\\beta-\\alpha).\n\\end{aligned}$$"
      ],
      [
        "Insert the angles and explain the scale",
        "$$\\begin{aligned}\nA&=4\\left(\\frac{2\\pi}{3}-\\frac{\\pi}{6}\\right)\\\\\n&=4\\frac{4\\pi-\\pi}{6}=2\\pi.\n\\end{aligned}$$",
        "The centre disappears in $x-2$ and the radius cancels between $dx$ and the boundary height. A constant factor $4$ in the two-dimensional metric multiplies each length by $2$, and the area by $2^2=4$."
      ]
    ],
    "check": "Reversing the bounds absorbs the minus sign from differentiating cosine. The scaled area stays positive."
  },
  "II.8": {
    "title": "A conformal factor with two different ends",
    "body": "For $\\alpha\\in\\R$ let $g=y^\\alpha(1+y)^2(dx^2+dy^2)$ on $y>0$. Determine all Christoffel symbols and the sectional curvature $K(0,y)$. Test completeness at $y=0$ and as $y\\to\\infty$, then prove precisely which exponents give a complete metric.",
    "hint": "Write $g=f(y)(dx^2+dy^2)$. Compare $\\sqrt f$ with a power at each end. For sufficiency, use $H(y)=\\int_1^y\\sqrt{f(s)}\\,ds$ to keep short curves inside a horizontal strip.",
    "steps": [
      [
        "Differentiate the conformal factor",
        "Set $f=y^\\alpha(1+y)^2$ and $a=f'/(2f)$. Since $f>0$, logarithmic differentiation gives",
        "$$\\begin{aligned}\n\\log f&=\\alpha\\log y+2\\log(1+y),\\\\\na&=\\tfrac12(\\log f)'=\\frac{\\alpha}{2y}+\\frac1{1+y},\\\\\na'&=-\\frac{\\alpha}{2y^2}-\\frac1{(1+y)^2}.\n\\end{aligned}$$",
        "In coordinates $g_{ij}=f\\delta_{ij}$ and $g^{ij}=f^{-1}\\delta_{ij}$. Thus $\\partial_x g_{ij}=0$ and $\\partial_y g_{ij}=2af\\delta_{ij}$."
      ],
      [
        "List the connection coefficients",
        "Contract the inverse metric in the Christoffel formula.",
        "$$\\begin{aligned}\n2f\\Gamma^k_{ij}&=\\partial_i g_{jk}+\\partial_j g_{ik}-\\partial_k g_{ij},\\\\\n\\Gamma^x_{xy}&=\\Gamma^x_{yx}=\\frac{f'}{2f}=a,\\\\\n\\Gamma^y_{xx}&=-\\frac{f'}{2f}=-a,\\\\\n\\Gamma^y_{yy}&=\\frac{f'}{2f}=a.\n\\end{aligned}$$",
        "The remaining entries vanish because $g_{xy}=0$ and $f_x=0$. With $X=\\partial_x$ and $Y=\\partial_y$,",
        "$$\\begin{aligned}\n\\nabla_XX&=-aY,\\qquad\\nabla_YY=aY,\\\\\n\\nabla_XY&=\\nabla_YX=aX.\n\\end{aligned}$$"
      ],
      [
        "Compute and normalize the curvature",
        "Use $[X,Y]=0$, $X(a)=0$ and $Y(a)=a'$. In do Carmo’s order we have",
        "$$\\begin{aligned}\n\\nabla_Y\\nabla_XX&=-Y(a)Y-a\\nabla_YY\\\\\n&=(-a'-a^2)Y,\\\\\n\\nabla_X\\nabla_YX&=X(a)X+a\\nabla_XX\\\\\n&=-a^2Y,\\\\\nR(X,Y)X&=(-a'-a^2+a^2)Y=-a'Y.\n\\end{aligned}$$",
        "Since the fields are orthogonal with squared norm $f$, the Gram determinant is $f^2$. Therefore",
        "$$\\begin{aligned}\nK(0,y)&=\\frac{\\ip{-a'Y}{Y}}{f^2}=-\\frac{a'}{f}\\\\\n&=\\frac{\\alpha}{2y^{\\alpha+2}(1+y)^2}\\\\\n&\\quad+\\frac1{y^\\alpha(1+y)^4}.\n\\end{aligned}$$",
        "The expression is independent of $x$."
      ],
      [
        "Test both vertical escape paths",
        "First compare every path with a vertical one. For any exponent put $\\lambda(y)=y^{\\alpha/2}(1+y)$ and $H(y)=\\int_1^y\\lambda(s)\\,ds$. For a piecewise smooth path $c(t)=(x(t),y(t))$ on $[a,b]$,",
        "$$\\begin{aligned}\n L(c)&=\\int_a^b\\lambda(y)\\sqrt{x'^{\\,2}+y'^{\\,2}}\\,dt\\\\\n &\\ge\\int_a^b\\lambda(y)|y'|\\,dt\\\\\n &\\ge\\left|\\int_a^b(H\\circ y)'(t)\\,dt\\right|\\\\\n &=|H(y(b))-H(y(a))|.\n \\end{aligned}$$",
        "A monotone vertical segment gives equality. At an end where the vertical integral diverges, applying the bound to successive initial segments proves that every path to that end has infinite length. A finite vertical integral supplies a path escaping in finite length.",
        "Put $p=\\alpha/2$, so $\\lambda(y)=y^p(1+y)$. Near zero and near infinity use different comparisons.",
        "$$\\begin{aligned}\n0<y\\le1&:\\quad y^p\\le\\lambda(y)\\le2y^p,\\\\\ny\\ge1&:\\quad y^{p+1}\\le\\lambda(y)\\le2y^{p+1}.\n\\end{aligned}$$",
        "For $r\\ne-1$ an antiderivative of $y^r$ is $y^{r+1}/(r+1)$, while for $r=-1$ it is $\\log y$. Applying the endpoint limits gives",
        "$$\\begin{aligned}\n&\\int_0^1\\lambda(y)\\,dy=\\infty\\\\\n&\\iff p\\le-1\\iff\\alpha\\le-2,\\\\\n&\\int_1^\\infty\\lambda(y)\\,dy=\\infty\\\\\n&\\iff p+1\\ge-1\\iff\\alpha\\ge-4.\n\\end{aligned}$$",
        "If $\\alpha>-2$ take $y_n=1/n$. If $\\alpha<-4$ take $y_n=n$. In either case the corresponding integral converges, so",
        "$$\\begin{aligned}\n&d((0,y_n),(0,y_m))\\\\\n&\\le\\left|\\int_{y_n}^{y_m}\\lambda(s)\\,ds\\right|\\to0.\n\\end{aligned}$$",
        "These sequences have no limit in the half-plane, since the metric induces the usual topology. Thus only $-4\\le\\alpha\\le-2$ can work."
      ],
      [
        "Bound height changes along arbitrary paths",
        "Assume now $-4\\le\\alpha\\le-2$. Then $H'=\\lambda>0$ and the two divergences give limits $-\\infty$ at zero and $+\\infty$ at infinity. Hence $H:(0,\\infty)\\to\\R$ has a smooth inverse.",
        "For any piecewise smooth path $c=(x,y)$,",
        "$$\\begin{aligned}\n\\|\\dot c\\|&=\\lambda(y)\\sqrt{(x')^2+(y')^2}\\\\\n&\\ge\\lambda(y)|y'|=|(H(y))'|.\n\\end{aligned}$$",
        "Integrating and taking the infimum over paths between $q_n=(x_n,y_n)$ and $q_m=(x_m,y_m)$ yields",
        "$$|H(y_n)-H(y_m)|\\le d(q_n,q_m).$$",
        "If $(q_n)$ is Cauchy, then $H(y_n)\\to h\\in\\R$, so $y_n\\to y_*=H^{-1}(h)>0$."
      ],
      [
        "Control horizontal movement and prove convergence",
        "Choose $B$ with $|H(y_n)|\\le B$ for all $n$. Given $0<\\varepsilon<1$, sufficiently late terms have $d(q_n,q_m)<\\varepsilon/2$, so a joining path of length $L<\\varepsilon$ exists. Applying the height bound to each initial subpath gives",
        "$$\\begin{aligned}\n|H(y(t))|&\\le |H(y_n)|+L\\le B+1,\\\\\nH^{-1}(-B-1)&\\le y(t)\\le H^{-1}(B+1).\n\\end{aligned}$$",
        "On this compact height interval $I$ let $m_0=\\min_I\\lambda>0$ and $M_0=\\max_I\\lambda<\\infty$. Then",
        "$$\\begin{aligned}\n|x_n-x_m|&\\le\\int |x'|\\,dt\\\\\n&\\le L/m_0<\\varepsilon/m_0.\n\\end{aligned}$$",
        "Hence $x_n\\to x_*$ for some real $x_*$. The segment to $q_*=(x_*,y_*)$ lies in the same strip, giving",
        "$$d(q_n,q_*)\\le M_0|q_n-q_*|_{\\rm Eucl}\\to0.$$",
        "Every Cauchy sequence converges. The metric is complete exactly for $-4\\le\\alpha\\le-2$."
      ]
    ],
    "check": "At infinity the extra factor $1+y$ raises the length exponent by one. Both endpoints of the allowed interval are included because the logarithmic integral diverges."
  },
  "II.9": {
    "title": "Curvature of a scaled Grassmannian",
    "body": "On $G_{2,5}(\\R)$ identify tangent vectors with real $2\\times3$ matrices and set $g(X,Y)=3\\tr(XY^t)$. Suppose $R(X,Y)Z=-(XY^t-YX^t)Z+Z(X^tY-Y^tX)$. Verify the first Bianchi identity. Find and attain the minimum and maximum sectional curvatures, and compute the normalized Ricci curvature $\\Ric_p(X)$ for every $g$-unit vector $X$.",
    "hint": "Use the auxiliary product $\\ip{A}{B}_0=\\tr(AB^t)$. Rescale an orthonormal pair before calculating the sectional curvature. The tangent dimension is six.",
    "steps": [
      [
        "Expand the cyclic sum",
        "The given operator is trilinear. Expand each cyclic term, keeping the order of the matrix factors.",
        "$$\\begin{aligned}\nR(X,Y)Z&=-XY^tZ+YX^tZ\\\\\n&\\quad+ZX^tY-ZY^tX,\\\\\nR(Y,Z)X&=-YZ^tX+ZY^tX\\\\\n&\\quad+XY^tZ-XZ^tY,\\\\\nR(Z,X)Y&=-ZX^tY+XZ^tY\\\\\n&\\quad+YZ^tX-YX^tZ.\n\\end{aligned}$$",
        "Each product occurs once with a plus sign and once with a minus sign. Thus $R(X,Y)Z+R(Y,Z)X+R(Z,X)Y=0$."
      ],
      [
        "Account for the scaled metric",
        "Write $\\ip{A}{B}_0=\\tr(AB^t)$. For a $g$-orthonormal pair $X,Y$, put $A=\\sqrt3X$, $B=\\sqrt3Y$. Then $\\|A\\|_0=\\|B\\|_0=1$ and $\\ip{A}{B}_0=0$. By trilinearity and the metric factor,",
        "$$\\begin{aligned}\nK_g(X,Y)&=g(R(X,Y)X,Y)\\\\\n&=\\frac3{(\\sqrt3)^4}\\ip{R(A,B)A}{B}_0\\\\\n&=\\tfrac13\\ip{R(A,B)A}{B}_0.\n\\end{aligned}$$",
        "Set $K_0=\\ip{R(A,B)A}{B}_0$. Substituting $Z=A$ gives",
        "$$R(A,B)A=BA^tA+AA^tB-2AB^tA.$$"
      ],
      [
        "Choose matrix coordinates",
        "For $U\\in O(2)$ and $V\\in O(3)$ define $P(A)=UAV^t$. Using $U^tU=I$, $V^tV=I$ and cyclicity of trace,",
        "$$\\begin{aligned}\n&\\ip{P(A)}{P(B)}_0\\\\\n&=\\tr(UAB^tU^t)=\\tr(AB^t),\\\\\n&P(A)P(B)^tP(C)\\\\\n&=UAB^tCV^t=P(AB^tC).\n\\end{aligned}$$",
        "Thus $K_0$ is unchanged by applying $P$ to both matrices. Singular value decomposition allows us to take",
        "$$\\begin{aligned}\nA&=\\begin{pmatrix}a&0&0\\\\0&b&0\\end{pmatrix},\\\\\nB&=\\begin{pmatrix}r&u&w\\\\v&s&z\\end{pmatrix}.\n\\end{aligned}$$",
        "Here $a,b\\ge0$, $a^2+b^2=1$, $ar+bs=0$ and $r^2+s^2+u^2+v^2+w^2+z^2=1$."
      ],
      [
        "Expand the three trace terms",
        "Right multiplication by $A^tA=\\operatorname{diag}(a^2,b^2,0)$ scales columns. Left multiplication by $AA^t=\\operatorname{diag}(a^2,b^2)$ scales rows. Hence",
        "$$\\begin{aligned}\n&\\ip{BA^tA}{B}_0\\\\\n&=a^2(r^2+v^2)+b^2(u^2+s^2),\\\\\n&\\ip{AA^tB}{B}_0\\\\\n&=a^2(r^2+u^2+w^2)\\\\\n&\\quad+b^2(v^2+s^2+z^2).\n\\end{aligned}$$",
        "The third product exchanges the two off-diagonal entries before scaling.",
        "$$\\begin{aligned}\nAB^tA&=\\begin{pmatrix}a^2r&abv&0\\\\abu&b^2s&0\\end{pmatrix},\\\\\n&\\ip{AB^tA}{B}_0\\\\\n&\\quad=a^2r^2+2abuv+b^2s^2.\n\\end{aligned}$$",
        "Adding the first two and subtracting twice the third cancels the squares of $r,s$. Since $a^2+b^2=1$,",
        "$$K_0=u^2+v^2-4abuv+a^2w^2+b^2z^2.$$"
      ],
      [
        "Establish sharp bounds",
        "Let $s_+=(u+v)/\\sqrt2$ and $s_-=(u-v)/\\sqrt2$. Then $s_+^2+s_-^2=u^2+v^2$ and $s_+^2-s_-^2=2uv$. It follows that",
        "$$\\begin{aligned}\nK_0&=(a-b)^2s_+^2+(a+b)^2s_-^2\\\\\n&\\quad+a^2w^2+b^2z^2.\n\\end{aligned}$$",
        "Every term is nonnegative. Since $(a\\pm b)^2\\le2(a^2+b^2)=2$ and $a^2,b^2\\le1$,",
        "$$\\begin{aligned}\n0\\le K_0&\\le2(s_+^2+s_-^2)+w^2+z^2\\\\\n&\\le2\\|B\\|_0^2=2,\\\\\n0\\le K_g&\\le2/3.\n\\end{aligned}$$",
        "For the minimum take the matrix units $A=E_{11}$ and $B=E_{22}$. All four surviving squares are zero. For the maximum take",
        "$$\\begin{aligned}\nA&=(E_{11}+E_{22})/\\sqrt2,\\\\\nB&=(E_{12}-E_{21})/\\sqrt2.\n\\end{aligned}$$",
        "These are orthonormal for the trace product. They give $a=b=1/\\sqrt2$, $s_-=1$, $s_+=w=z=0$, so $K_0=2$. In each example $X=A/\\sqrt3$, $Y=B/\\sqrt3$ are the required $g$-unit vectors."
      ],
      [
        "Trace the curvature operator",
        "Fix $A=\\sqrt3X$ and use the $g$-orthonormal basis $E_{ij}/\\sqrt3$ for $1\\le i\\le2$, $1\\le j\\le3$. The same factor $1/3$ as above applies to every trace summand, even when its basis vector is not orthogonal to $X$. Set $L_A(B)=R(A,B)A$.",
        "$$\\begin{aligned}\nQ_g(X,X)&=\\tfrac13\\sum_{ij}\\ip{L_A(E_{ij})}{E_{ij}}_0\\\\\n&=\\tfrac13\\sum_{ij}(L_A(E_{ij}))_{ij}.\n\\end{aligned}$$",
        "The three contributions follow from matrix multiplication.",
        "$$\\begin{aligned}\n(E_{ij}A^tA)_{ij}&=(A^tA)_{jj},\\\\\n(AA^tE_{ij})_{ij}&=(AA^t)_{ii},\\\\\n(AE_{ij}^tA)_{ij}&=a_{ij}^2.\n\\end{aligned}$$",
        "The first diagonal is counted twice and the second three times. Both traces are $\\|A\\|_0^2=1$. Therefore",
        "$$\\begin{aligned}\n3Q_g(X,X)&=2\\tr(A^tA)+3\\tr(AA^t)\\\\\n&\\quad-2\\sum_{ij}a_{ij}^2\\\\\n&=2+3-2=3,\\\\\nQ_g(X,X)&=1.\n\\end{aligned}$$"
      ],
      [
        "Apply do Carmo’s normalization",
        "The tangent dimension is $2\\cdot3=6$. In a $g$-orthonormal basis beginning with $X$ the first summand is zero because $R(X,X)X=0$. The trace is thus the sum of five sectional curvatures through $X$. Their mean is",
        "$$\\Ric_p(X)=\\frac{Q_g(X,X)}{6-1}=\\frac15.$$"
      ]
    ],
    "check": "Four vector arguments contribute $(1/\\sqrt3)^4$, while the metric contributes $3$. Together they give the factor $1/3$ before taking the Ricci average."
  },
  "II.10": {
    "title": "A radial expansion with mixed terms",
    "body": "Let $n\\ge2$ and let a smooth Riemannian metric near $0\\in\\R^n$ satisfy $g_{ij}(x)=(4+3|x|^2)\\delta_{ij}+2x_i x_j+o(|x|^2)$. Prove that $K(\\sigma)=-1/4$ at the origin for every two-plane $\\sigma$, using do Carmo’s sign convention.",
    "hint": "Rotate the selected plane into the first two coordinate directions. Keep the mixed derivative of $g_{12}$ and normalize the plane using $g(0)=4I$.",
    "steps": [
      [
        "Reduce to a coordinate plane",
        "Set $x=Ou$ with $O$ orthogonal for the Euclidean product. Since $|Ou|=|u|$ and $O^t(Ou)(Ou)^tO=uu^t$, the transformed matrix satisfies",
        "$$\\begin{aligned}\nO^tg(Ou)O&=(4+3|u|^2)I\\\\\n&\\quad+2uu^t+o(|u|^2).\n\\end{aligned}$$",
        "The expansion has the same form after rotation. We may therefore take $\\sigma$ spanned by $X_1=\\partial_1$ and $X_2=\\partial_2$. At zero $g_{ij}=4\\delta_{ij}$ and $g^{ij}=\\delta_{ij}/4$."
      ],
      [
        "Extract the relevant second derivatives",
        "The first derivatives vanish because the smooth Taylor polynomial has no linear part. The quadratic terms follow from",
        "$$\\begin{aligned}\n\\partial_a\\partial_b|x|^2&=2\\delta_{ab},\\\\\n&\\partial_a\\partial_b(x_i x_j)\\\\\n&\\quad=\\delta_{ai}\\delta_{bj}+\\delta_{aj}\\delta_{bi}.\n\\end{aligned}$$",
        "By uniqueness of the second-order Taylor polynomial, the remainder contributes no derivatives through order two at zero. Thus",
        "$$\\begin{aligned}\n&\\partial_a\\partial_b g_{ij}(0)\\\\\n&=6\\delta_{ab}\\delta_{ij}\\\\\n&\\quad+2(\\delta_{ai}\\delta_{bj}+\\delta_{aj}\\delta_{bi}).\n\\end{aligned}$$",
        "In particular both pure derivatives below are $6$ and the mixed term gives $2$.",
        "$$\\begin{aligned}\n\\partial_2^2g_{11}(0)&=\\partial_1^2g_{22}(0)=6,\\\\\n\\partial_1\\partial_2g_{12}(0)&=2.\n\\end{aligned}$$"
      ],
      [
        "Differentiate the connection coefficients",
        "Write $P_{ijk}=\\partial_i g_{jk}+\\partial_j g_{ik}-\\partial_k g_{ij}$. Since $P_{ijk}(0)=0$, every $\\Gamma^\\ell_{ij}(0)=0$. Differentiating first gives",
        "$$\\begin{aligned}\n&2\\partial_a\\Gamma^\\ell_{ij}\\\\\n&=\\sum_k(\\partial_a g^{\\ell k})P_{ijk}\\\\\n&\\quad+\\sum_k g^{\\ell k}\\partial_aP_{ijk},\\\\\n&\\partial_a\\Gamma^\\ell_{ij}(0)\\\\\n&=\\tfrac18\\partial_aP_{ij\\ell}(0).\n\\end{aligned}$$",
        "The factor $1/8$ comes from $1/2$ in the Christoffel formula and $1/4$ in the inverse metric. For the two relevant lower-index pairs,",
        "$$\\begin{aligned}\nP_{112}&=2\\partial_1g_{12}-\\partial_2g_{11},\\\\\nP_{212}&=\\partial_2g_{12}+\\partial_1g_{22}-\\partial_2g_{21}\\\\\n&=\\partial_1g_{22}.\n\\end{aligned}$$",
        "Substitute the second derivatives found earlier.",
        "$$\\begin{aligned}\n&\\partial_2\\Gamma^2_{11}(0)\\\\\n&=\\tfrac18(2\\cdot2-6)=-\\tfrac14,\\\\\n&\\partial_1\\Gamma^2_{21}(0)\\\\\n&=\\tfrac18\\cdot6=\\tfrac34.\n\\end{aligned}$$"
      ],
      [
        "Form the curvature component",
        "The fields commute. The coefficient of $X_2$ in $\\nabla_{X_a}\\nabla_{X_i}X_j$ is",
        "$$\\partial_a\\Gamma^2_{ij}+\\sum_k\\Gamma^k_{ij}\\Gamma^2_{ak}.$$",
        "The product terms vanish at zero. Subtracting the derivatives in do Carmo’s order yields the second component",
        "$$\\begin{aligned}\n&(R(X_1,X_2)X_1)^2_0\\\\\n&=\\partial_2\\Gamma^2_{11}(0)-\\partial_1\\Gamma^2_{21}(0)\\\\\n&=-\\tfrac14-\\tfrac34=-1.\n\\end{aligned}$$"
      ],
      [
        "Normalize the plane",
        "At the origin $X_1,X_2$ are orthogonal with squared norm $4$. Pairing a vector with $X_2$ therefore multiplies its second component by $4$.",
        "$$\\begin{aligned}\nN&=g_0(R(X_1,X_2)X_1,X_2)\\\\\n&=4(-1)=-4,\\\\\nD&=g_{11}g_{22}-g_{12}^2=4\\cdot4-0=16,\\\\\nK(\\sigma)&=N/D=-4/16=-1/4.\n\\end{aligned}$$",
        "Rotational invariance of the quadratic expansion makes the answer independent of $\\sigma$."
      ]
    ],
    "check": "The number $-1$ is a coordinate component of a vector. Pair with $X_2$ and divide by the Gram determinant to obtain the sectional curvature."
  },
  "II.11": {
    "title": "A plane field with an integrating factor",
    "body": "On $\\R^3$ with coordinates $(x,y,t)$ set $X=\\partial_x+t\\partial_t$ and $Y=e^x\\partial_y+e^{2x}\\partial_t$. Test whether $\\Delta=\\operatorname{span}\\{X,Y\\}$ is involutive. Find a one-form $\\omega$ with $\\ker\\omega=\\Delta$. Can one choose a closed defining form? If so, exhibit one.",
    "hint": "A nonzero bracket can still belong to the plane. Normalize the $dt$ coefficient first, then test whether multiplying the form by a function of $x$ makes it closed.",
    "steps": [
      [
        "Compute the bracket on coordinates",
        "The $x,y$ components of $X,Y$ are $(1,0)$ and $(0,e^x)$. They are independent since $e^x>0$. Compute the bracket using $[X,Y]f=X(Yf)-Y(Xf)$.",
        "$$\\begin{aligned}\n[X,Y]x&=X(0)-Y(1)=0,\\\\\n[X,Y]y&=X(e^x)-Y(0)=e^x,\\\\\n[X,Y]t&=X(e^{2x})-Y(t)\\\\\n&=2e^{2x}-e^{2x}=e^{2x}.\n\\end{aligned}$$",
        "Thus $[X,Y]=e^x\\partial_y+e^{2x}\\partial_t=Y\\in\\Delta$ at every point."
      ],
      [
        "Check arbitrary local sections",
        "For smooth functions $a,b,c,d$, put $U=aX+bY$ and $V=cX+dY$. The product rule for brackets gives",
        "$$\\begin{aligned}\n[U,V]&=(U(c)-V(a))X\\\\\n&\\quad+(U(d)-V(b))Y\\\\\n&\\quad+(ad-bc)[X,Y].\n\\end{aligned}$$",
        "Substituting $[X,Y]=Y$ shows that this is a linear combination of $X$ and $Y$. Every local section has such an expansion, so $\\Delta$ is involutive."
      ],
      [
        "Find the normalized defining form",
        "No nonzero multiple of $\\partial_t$ is in the plane because the first two components of a linear combination determine its coefficients. Put $\\omega=dt+A\\,dx+B\\,dy$. Then",
        "$$\\begin{aligned}\n0&=\\omega(X)=t+A,\\\\\n0&=\\omega(Y)=e^{2x}+Be^x,\\\\\nA&=-t,\\qquad B=-e^x.\n\\end{aligned}$$",
        "Consequently $\\omega=dt-t\\,dx-e^x\\,dy$. Since $\\omega(\\partial_t)=1$ it never vanishes. Its two-dimensional kernel contains the independent fields $X,Y$ and hence equals $\\Delta$."
      ],
      [
        "Test closedness and solve for a factor",
        "Apply the exterior derivative and use $d^2=0$.",
        "$$\\begin{aligned}\nd\\omega&=-dt\\wedge dx-e^x dx\\wedge dy\\\\\n&=dx\\wedge(dt-e^xdy)\\\\\n&=dx\\wedge\\omega.\n\\end{aligned}$$",
        "Thus $d\\omega(\\partial_x,\\partial_t)=1$, so $\\omega$ itself is not closed. For a function $f=f(x)$ the product rule gives",
        "$$\\begin{aligned}\nd(f\\omega)&=f'\\,dx\\wedge\\omega+f\\,d\\omega\\\\\n&=(f'+f)\\,dx\\wedge\\omega.\n\\end{aligned}$$",
        "We need $f'+f=0$. Since $(e^xf)'=e^x(f'+f)$, a nowhere-zero solution is $f=e^{-x}$."
      ],
      [
        "Exhibit a closed form and its leaves",
        "Multiplying by the positive factor leaves the kernel unchanged. In fact the resulting form is exact.",
        "$$\\begin{aligned}\n\\eta&=e^{-x}\\omega\\\\\n&=e^{-x}dt-te^{-x}dx-dy\\\\\n&=d(te^{-x}-y).\n\\end{aligned}$$",
        "Thus $d\\eta=0$ and $\\ker\\eta=\\Delta$. The function $F=te^{-x}-y$ has $\\partial_tF=e^{-x}>0$, so its level surfaces are regular. Their tangent spaces are $\\ker dF=\\Delta$, and the surfaces have equations $t=e^x(y+C)$."
      ]
    ],
    "check": "A single defining form with nonzero exterior derivative does not rule out a closed one. Multiplying by $e^{-x}$ here produces an exact form."
  }
};
