const parallel3 = {
  "III.1": {
    "title": "The Killing equation after a conformal change",
    "body": "Let $g=e^{2u}g_0$ on a domain in $\\R^2$, with $g_0=dx^2+dy^2$ and $u$ smooth. Write $\\nabla$ for the Levi-Civita connection of $g$ and $D$ for ordinary differentiation. Prove that a smooth field $X$ generates local isometries of $g$ if and only if $g(\\nabla_YX,Y)=0$ for every tangent vector $Y$. Identify the roles of symmetry and compatibility. Express the criterion using $D$ and apply it to $u=-\\log y$ and $X=(x^2-y^2,2xy)$ on $y>0$. Find the flow and verify the metric directly.",
    "hint": "Track both the Euclidean length of a pushed-forward vector and the value of the conformal factor at its moving base point. In complex coordinates the example satisfies $\\dot z=z^2$.",
    "steps": [
      [
        "Compare nearby flow curves",
        "Let $\\varphi_t$ denote the local flow. Fix $p$ and a tangent vector $Y$ there. On a sufficiently small parameter rectangle define $F(t,s)=\\varphi_t(p+sY)$. Write $T=F_t$ and $V=F_s$. The flow equation and chain rule give",
        "$$\\begin{aligned}\n T(t,s)&=X(F(t,s)),\\\\\n V(t,0)&=(d\\varphi_t)_pY,\\\\\n V(0,0)&=Y.\n\\end{aligned}$$",
        "Write $\\nabla_t$ and $\\nabla_s$ for covariant derivatives along $F$. The ordinary mixed partial derivatives commute. The remaining terms cancel because the connection is torsion-free.",
        "$$\\begin{aligned}\n &(\\nabla_t V-\\nabla_s T)^k\\\\\n &=\\sum_{i,j}(\\Gamma^k_{ij}-\\Gamma^k_{ji})T^iV^j\\\\\n &=0.\n\\end{aligned}$$",
        "Along $s=0$ we obtain $\\nabla_tV=\\nabla_s(X\\circ F)=\\nabla_VX$. This is where symmetry enters."
      ],
      [
        "Prove both directions for the moving metric",
        "Put $p_t=\\varphi_t(p)$ and $V_t=V(t,0)$. Metric compatibility means $\\nabla g=0$. It eliminates the derivative of the metric in the covariant product rule.",
        "$$\\begin{aligned}\n &\\frac{d}{dt}g_{p_t}(V_t,V_t)\\\\\n &=(\\nabla_Tg)(V_t,V_t)+2g(\\nabla_t V_t,V_t)\\\\\n &=2g(\\nabla_{V_t}X,V_t).\n\\end{aligned}$$",
        "If the flow is isometric, the derivative is zero. At $t=0$ this gives $g_p(\\nabla_YX,Y)=0$. Conversely, if the condition holds for every tangent vector, the derivative vanishes for all $t$. Integrating gives $g_{p_t}(V_t,V_t)=g_p(Y,Y)$.",
        "For $A=(d\\varphi_t)_p$ and a second vector $Z$, apply the squared-norm equality to $Y+Z$, $Y$ and $Z$.",
        "$$\\begin{aligned}\n &2g_{p_t}(AY,AZ)\\\\\n &=|A(Y+Z)|_g^2-|AY|_g^2-|AZ|_g^2\\\\\n &=|Y+Z|_g^2-|Y|_g^2-|Z|_g^2\\\\\n &=2g_p(Y,Z).\n\\end{aligned}$$",
        "Thus $\\varphi_t^*g=g$, and $\\varphi_{-t}$ is the local inverse. This proves the equivalence."
      ],
      [
        "Differentiate the conformal factor",
        "In Cartesian coordinates $V_t$ has ordinary derivative $\\dot V_t=D_{V_t}X$ by differentiating $F_t=X(F)$ in $s$. Also $\\frac{d}{dt}u(p_t)=X(u)(p_t)$. Write $\\langle\\, ,\\,\\rangle_0$ for the Euclidean inner product. Differentiate the following identity at $t=0$.",
        "$$\\begin{aligned}\n g_{p_t}(V_t,V_t)&=e^{2u(p_t)}|V_t|_0^2,\\\\\n &\\left.\\frac{d}{dt}\\right|_0g_{p_t}(V_t,V_t)\\\\\n &=2e^{2u(p)}X(u)(p)|Y|_0^2\\\\\n &\\quad+2e^{2u(p)}\\ip{D_YX}{Y}_0.\n\\end{aligned}$$",
        "Compare this with the covariant derivative from the preceding step. The positive factor $2e^{2u(p)}$ can be cancelled. The Killing criterion becomes",
        "$$\\begin{aligned}\n \\ip{D_YX}{Y}_0&=-X(u)(p)|Y|_0^2.\n\\end{aligned}$$"
      ],
      [
        "Check the field at every point",
        "With $Y=(a,b)$, the Jacobian of $X$ and its quadratic form are",
        "$$\\begin{aligned}\n DX&=\\begin{pmatrix}2x&-2y\\\\2y&2x\\end{pmatrix},\\\\\n D_YX&=(2xa-2yb,2ya+2xb),\\\\\n \\ip{D_YX}{Y}_0&=2xa^2-2yab+2yab+2xb^2\\\\\n &=2x(a^2+b^2).\n\\end{aligned}$$",
        "For $u=-\\log y$ the directional derivative is",
        "$$\\begin{aligned}\n X(u)&=(x^2-y^2)\\cdot0+2xy(-1/y)\\\\\n &=-2x.\n\\end{aligned}$$",
        "The right side of the criterion is $2x(a^2+b^2)$ as well. Hence $X$ is Killing for $g=y^{-2}g_0$."
      ],
      [
        "Solve for the flow and check the pullback",
        "Write $z=x+iy$. The complex velocity is $x^2-y^2+2ixy=z^2$. A trajectory $w(t)$ with $w(0)=z$ satisfies",
        "$$\\begin{aligned}\n \\frac{d}{dt}\\frac1{w(t)}&=-\\frac{w'(t)}{w(t)^2}=-1,\\\\\n \\frac1{w(t)}&=\\frac1z-t,\\\\\n \\varphi_t(z)&=\\frac{z}{1-tz}.\n\\end{aligned}$$",
        "For real $t$ and $y>0$, $1-tz$ cannot vanish. Multiply by $1-t\\bar z$ in numerator and denominator to find the image height. Differentiate in $z$ with $t$ fixed.",
        "$$\\begin{aligned}\n \\varphi_t(z)&=\\frac{z-t|z|^2}{|1-tz|^2},\\\\\n \\operatorname{Im}\\varphi_t(z)&=\\frac{y}{|1-tz|^2}>0,\\\\\n \\varphi'_t(z)&=\\frac{1-tz+tz}{(1-tz)^2}\\\\\n &=\\frac{1}{(1-tz)^2}.\n\\end{aligned}$$",
        "A holomorphic differential multiplies Euclidean lengths by the modulus of its complex derivative. Since $|dz|^2=dx^2+dy^2$,",
        "$$\\begin{aligned}\n \\varphi_t^*g&=\\frac{|\\varphi'_t(z)|^2|dz|^2}{(\\operatorname{Im}\\varphi_t(z))^2}\\\\\n &=\\frac{|1-tz|^{-4}|dz|^2}{y^2|1-tz|^{-4}}\\\\\n &=\\frac{|dz|^2}{y^2}=g.\n\\end{aligned}$$"
      ]
    ],
    "check": "The factor $e^{2u}$ contributes $2X(u)$ to the logarithmic derivative of squared length. Ignoring the moving height would incorrectly rule out this Killing field."
  },
  "III.2": {
    "title": "Two motions through a shifted point",
    "body": "In $\\mathbb H=\\{x+iy:y>0\\}$ with $g=y^{-2}(dx^2+dy^2)$, find two one-parameter subgroups of real Möbius transformations whose Killing fields at $p=1+2i$ are $3\\partial_x+2\\partial_y$ and $-4\\partial_y$, respectively. Give their determinant-one matrices, verify the subgroup laws and prove that both motions preserve $g$.",
    "hint": "A dilation about a real centre $c$ has velocity $z-c$. For the second motion, translate the coordinate $1/(z+1)$ by a real multiple of time.",
    "steps": [
      [
        "Determine the dilation centre",
        "Identify $a\\partial_x+b\\partial_y$ with $a+ib$. A dilation about $c\\in\\R$ at rate $\\lambda$ has the form $F_t(z)=c+e^{\\lambda t}(z-c)$. Its infinitesimal field is $\\lambda(z-c)$. At $p$ the prescribed velocity requires",
        "$$\\begin{aligned}\n \\lambda(1-c)+2\\lambda i&=3+2i,\\\\\n 2\\lambda&=2,\\qquad \\lambda=1,\\\\\n 1-c&=3,\\qquad c=-2.\n\\end{aligned}$$",
        "Consequently $F_t(z)=-2+e^t(z+2)$. Differentiation gives",
        "$$\\begin{aligned}\n X(z)&=\\left.\\partial_t\\right|_0 F_t(z)=z+2,\\\\\n X&=(x+2)\\partial_x+y\\partial_y,\\\\\n X(p)&=3\\partial_x+2\\partial_y.\n\\end{aligned}$$"
      ],
      [
        "Write the first subgroup in matrix form",
        "Let $P_b=\\left(\\begin{smallmatrix}1&b\\\\0&1\\end{smallmatrix}\\right)$ denote translation by $b$ and $D_t=\\operatorname{diag}(e^{t/2},e^{-t/2})$ the matrix acting by $z\\mapsto e^tz$. Apply $P_2$, then $D_t$, then $P_{-2}$. With $a=e^{t/2}$ the product is",
        "$$\\begin{aligned}\n A_t&=P_{-2}D_tP_2\\\\\n &=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}\\\\\n &\\quad\\cdot\\begin{pmatrix}a&2a\\\\0&a^{-1}\\end{pmatrix}\\\\\n &=\\begin{pmatrix}a&2a-2a^{-1}\\\\0&a^{-1}\\end{pmatrix}.\n\\end{aligned}$$",
        "Its determinant is $aa^{-1}=1$. Dividing the numerator by $a^{-1}$ gives $a^2z+2a^2-2=F_t(z)$. Since $P_2P_{-2}=I$ and $D_tD_s=D_{t+s}$,",
        "$$\\begin{aligned}\n A_0&=I,\\\\\n A_tA_s&=P_{-2}D_tP_2P_{-2}D_sP_2\\\\\n &=P_{-2}D_{t+s}P_2=A_{t+s}.\n\\end{aligned}$$"
      ],
      [
        "Find a second motion with vertical velocity",
        "Introduce the reciprocal coordinate $w=1/(z+1)$ and impose $1/(G_t(z)+1)=w+\\mu t$ for a real constant $\\mu$. Solving gives",
        "$$\\begin{aligned}\n G_t(z)&=-1+\\frac{z+1}{1+\\mu t(z+1)},\\\\\n \\partial_tG_t(z)&=-\\frac{\\mu(z+1)^2}{(1+\\mu t(z+1))^2},\\\\\n Y(z)&=\\left.\\partial_t\\right|_0G_t(z)=-\\mu(z+1)^2.\n\\end{aligned}$$",
        "At $p$, $(p+1)^2=(2+2i)^2=4+8i-4=8i$. We require $-8\\mu i=-4i$, hence $\\mu=1/2$. In real coordinates,",
        "$$\\begin{aligned}\n Y&=\\tfrac12\\big(y^2-(x+1)^2\\big)\\partial_x\\\\\n &\\quad-(x+1)y\\partial_y,\\\\\n Y(p)&=\\tfrac12(4-4)\\partial_x-4\\partial_y\\\\\n &=-4\\partial_y.\n\\end{aligned}$$"
      ],
      [
        "Check the second subgroup",
        "Put $h=t/2$. Combine the two fractions defining $G_t$ and read off its matrix.",
        "$$\\begin{aligned}\n G_t(z)&=\\frac{-(1+h(z+1))+(z+1)}{1+h(z+1)}\\\\\n &=\\frac{(1-h)z-h}{hz+1+h},\\\\\n B_t&=\\begin{pmatrix}1-h&-h\\\\h&1+h\\end{pmatrix},\\\\\n \\det B_t&=(1-h)(1+h)+h^2=1.\n\\end{aligned}$$",
        "Write $B_t=I+(t/2)N$ with $N=\\left(\\begin{smallmatrix}-1&-1\\\\1&1\\end{smallmatrix}\\right)$. Its square vanishes, so",
        "$$\\begin{aligned}\n N^2&=\\begin{pmatrix}1-1&1-1\\\\-1+1&-1+1\\end{pmatrix}=0,\\\\\n B_0&=I,\\\\\n B_tB_s&=I+\\frac{t+s}{2}N+\\frac{ts}{4}N^2\\\\\n &=B_{t+s}.\n\\end{aligned}$$"
      ],
      [
        "Verify the metric for both families",
        "For real $a,b,c,d$ with $ad-bc=1$, the denominator $cz+d$ is nonzero on $\\mathbb H$. Let $H(z)=(az+b)/(cz+d)$. Multiply by the conjugate denominator to find the height.",
        "$$\\begin{aligned}\n &\\operatorname{Im}H(z)\\\\\n &=\\frac{\\operatorname{Im}((az+b)(c\\bar z+d))}{|cz+d|^2}\\\\\n &=\\frac{(ad-bc)y}{|cz+d|^2}\\\\\n &=\\frac{y}{|cz+d|^2}>0.\n\\end{aligned}$$",
        "The complex derivative gives the Euclidean scaling, and the height supplies exactly its reciprocal in the metric.",
        "$$\\begin{aligned}\n H'(z)&=\\frac{a(cz+d)-c(az+b)}{(cz+d)^2}\\\\\n &=\\frac1{(cz+d)^2},\\\\\n H^*g&=\\frac{|cz+d|^{-4}(dx^2+dy^2)}{y^2|cz+d|^{-4}}\\\\\n &=g.\n\\end{aligned}$$",
        "Both families have real determinant-one matrices and inverses at time $-t$. The subgroup law gives $\\partial_tF_t(z)=X(F_t(z))$ by differentiating $F_{s+t}=F_s\\circ F_t$ in $s$ at zero. The same argument applies to $G_t,Y$. Thus the two prescribed fields are Killing."
      ]
    ],
    "check": "Check the velocity at the specified point only after differentiating the entire map. The second field is vertical at $1+2i$ even though it has a horizontal component elsewhere."
  },
  "III.3": {
    "title": "Torsion in a noncommuting frame",
    "body": "On $U=\\{(x,y):x>-1\\}$ let $E_1=\\partial_x$ and $E_2=(1+x)\\partial_y$. An affine connection is prescribed by $\\nabla_{E_1}E_2=yE_1+2E_2$, $\\nabla_{E_2}E_1=-E_2$ and $\\nabla_{E_i}E_i=0$ for $i=1,2$. Prove directly that $T(X,Y)=\\nabla_XY-\\nabla_YX-[X,Y]$ is linear over smooth functions in each slot and depends at a point only on the tangent vectors there. Compute $T_p(2\\partial_x-2\\partial_y,\\partial_x+6\\partial_y)$ at $p=(1,3)$.",
    "hint": "Compute $[E_1,E_2]$ on a test function before using the connection coefficients. Convert the two given coordinate vectors to the moving frame at $p$.",
    "steps": [
      [
        "Establish the two bracket rules",
        "For arbitrary smooth fields $X,Y$ and functions $f,h$, apply the definition of the bracket to the test function $h$.",
        "$$\\begin{aligned}\n [fX,Y]h&=fX(Yh)-Y(fXh)\\\\\n &=fX(Yh)-(Yf)Xh-fY(Xh)\\\\\n &=f[X,Y]h-(Yf)Xh.\n\\end{aligned}$$",
        "In the second slot the product occurs in the first term.",
        "$$\\begin{aligned}\n [X,fY]h&=X(fYh)-fY(Xh)\\\\\n &=(Xf)Yh+fX(Yh)-fY(Xh)\\\\\n &=f[X,Y]h+(Xf)Yh.\n\\end{aligned}$$",
        "Since these equalities hold for all $h$, they identify the brackets as vector fields."
      ],
      [
        "Cancel derivatives of the multipliers",
        "Insert the first bracket into the definition and apply the Leibniz rule only in the argument being differentiated.",
        "$$\\begin{aligned}\n &T(fX,Y)\\\\\n &=f\\nabla_XY-\\big((Yf)X+f\\nabla_YX\\big)\\\\\n &\\quad-f[X,Y]+(Yf)X\\\\\n &=f(\\nabla_XY-\\nabla_YX-[X,Y])\\\\\n &=fT(X,Y).\n\\end{aligned}$$",
        "For the second argument the two terms containing $Xf$ cancel instead.",
        "$$\\begin{aligned}\n &T(X,fY)\\\\\n &=(Xf)Y+f\\nabla_XY-f\\nabla_YX\\\\\n &\\quad-f[X,Y]-(Xf)Y\\\\\n &=fT(X,Y).\n\\end{aligned}$$",
        "The connection and bracket are additive in each argument. Together with these two identities this proves bilinearity over smooth functions."
      ],
      [
        "Compute the bracket of the frame",
        "Because $1+x>0$, the fields form a basis throughout $U$. For any smooth $h$,",
        "$$\\begin{aligned}\n &[E_1,E_2]h\\\\\n &=\\partial_x\\big((1+x)\\partial_yh\\big)\\\\\n &\\quad-(1+x)\\partial_y\\partial_xh\\\\\n &=\\partial_yh+(1+x)(\\partial_x\\partial_yh\\\\\n &\\qquad-\\partial_y\\partial_xh)=\\partial_yh.\n\\end{aligned}$$",
        "Thus $[E_1,E_2]=(1+x)^{-1}E_2$. The frame has a nonzero bracket even though the coordinate fields commute. Now",
        "$$\\begin{aligned}\n &T(E_1,E_2)\\\\\n &=yE_1+2E_2-(-E_2)-\\frac{E_2}{1+x}\\\\\n &=yE_1+\\left(3-\\frac{1}{1+x}\\right)E_2.\n\\end{aligned}$$"
      ],
      [
        "Prove independence of the extensions",
        "Write $X=aE_1+bE_2$ and $Y=cE_1+dE_2$. The definition gives $T(E_i,E_i)=0$ and $T(E_2,E_1)=-T(E_1,E_2)$. The preceding linearity then gives",
        "$$\\begin{aligned}\n T(X,Y)&=acT(E_1,E_1)+adT(E_1,E_2)\\\\\n &\\quad+bcT(E_2,E_1)+bdT(E_2,E_2)\\\\\n &=(ad-bc)T(E_1,E_2).\n\\end{aligned}$$",
        "Evaluating at any point uses only the four coefficients there. They are uniquely determined by the two tangent vectors in the frame, proving the claimed pointwise dependence."
      ],
      [
        "Evaluate at the prescribed point",
        "At $p=(1,3)$ the frame satisfies $E_1=\\partial_x$ and $E_2=2\\partial_y$. Therefore",
        "$$\\begin{aligned}\n T_p(E_1,E_2)&=3E_1+(3-1/2)E_2\\\\\n &=3\\partial_x+5\\partial_y,\\\\\n 2\\partial_x-2\\partial_y&=2E_1-E_2,\\\\\n \\partial_x+6\\partial_y&=E_1+3E_2.\n\\end{aligned}$$",
        "The determinant of the frame coefficients is $2\\cdot3-(-1)\\cdot1=7$. Consequently the required torsion vector is",
        "$$\\begin{aligned}\n &7T_p(E_1,E_2)\\\\\n &=7(3\\partial_x+5\\partial_y)\\\\\n &=21\\partial_x+35\\partial_y.\n\\end{aligned}$$"
      ]
    ],
    "check": "The coefficient difference alone would give $3\\partial_x+6\\partial_y$ for the frame pair at $p$. Subtracting $[E_1,E_2]=\\partial_y$ gives the correct $3\\partial_x+5\\partial_y$."
  },
  "III.4": {
    "title": "A curvature model with different sectional values",
    "body": "On $\\R^3$ use the Euclidean metric $\\langle\\, ,\\,\\rangle$ and the auxiliary symmetric form $h(U,V)=u_1v_1+2u_2v_2-u_3v_3$. Define $A(X,Y,Z,W)=\\ip{R(X,Y)Z}{W}$ by $\\begin{aligned}A(X,Y,Z,W)&=2h(X,W)h(Y,Z)\\\\&\\quad-2h(Y,W)h(X,Z)\\end{aligned}$. Verify both skew symmetries, the cyclic identity and pair interchange. Derive the sectional curvature formula in do Carmo’s order and evaluate it on $\\operatorname{span}(e_1,e_2)$ and $\\operatorname{span}(e_1+e_3,e_2+e_3)$. Is the curvature constant?",
    "hint": "For the symmetries use only $h(U,V)=h(V,U)$. For the area in the denominator use the Euclidean metric, since $h$ is indefinite.",
    "steps": [
      [
        "Identify the curvature operator",
        "Let $S=\\operatorname{diag}(1,2,-1)$ in the standard basis. Since $S^t=S$, we have $h(U,V)=\\ip{SU}{V}=\\ip{U}{SV}$. Write $h_{UV}=h(U,V)$. Group the terms containing $W$.",
        "$$\\begin{aligned}\n &A(X,Y,Z,W)\\\\\n &=2(h_{YZ}\\ip{SX}{W}-h_{XZ}\\ip{SY}{W})\\\\\n &=\\ip{2(h_{YZ}SX-h_{XZ}SY)}{W}.\n\\end{aligned}$$",
        "Nondegeneracy of the Euclidean metric implies $R(X,Y)Z=2(h_{YZ}SX-h_{XZ}SY)$. Each summand is linear in each separate argument, so $A$ is a four-linear form."
      ],
      [
        "Reverse the arguments within each pair",
        "Swapping $X,Y$ reverses the order of subtraction.",
        "$$\\begin{aligned}\n &A(Y,X,Z,W)\\\\\n &=2(h_{YW}h_{XZ}-h_{XW}h_{YZ})\\\\\n &=-2(h_{XW}h_{YZ}-h_{YW}h_{XZ})\\\\\n &=-A(X,Y,Z,W).\n\\end{aligned}$$",
        "For the last two arguments first swap $Z,W$, then commute the scalar factors in each product.",
        "$$\\begin{aligned}\n &A(X,Y,W,Z)\\\\\n &=2(h_{XZ}h_{YW}-h_{YZ}h_{XW})\\\\\n &=2(h_{YW}h_{XZ}-h_{XW}h_{YZ})\\\\\n &=-A(X,Y,Z,W).\n\\end{aligned}$$"
      ],
      [
        "Exchange pairs and verify the cyclic identity",
        "Swapping the ordered pairs preserves the form by symmetry of $h$.",
        "$$\\begin{aligned}\n &A(Z,W,X,Y)\\\\\n &=2(h_{ZY}h_{WX}-h_{WY}h_{ZX})\\\\\n &=2(h_{YZ}h_{XW}-h_{YW}h_{XZ})\\\\\n &=A(X,Y,Z,W).\n\\end{aligned}$$",
        "For the cyclic identity, use the operator expression and list the coefficients of $SX,SY,SZ$.",
        "$$\\begin{aligned}\n \\tfrac12 R(X,Y)Z&=h_{YZ}SX-h_{XZ}SY,\\\\\n \\tfrac12 R(Y,Z)X&=h_{ZX}SY-h_{YX}SZ,\\\\\n \\tfrac12 R(Z,X)Y&=h_{XY}SZ-h_{ZY}SX.\n\\end{aligned}$$",
        "Write $B=R(X,Y)Z+R(Y,Z)X+R(Z,X)Y$. Collecting equal vectors gives",
        "$$\\begin{aligned}\n \\tfrac12 B&=(h_{YZ}-h_{ZY})SX\\\\\n &\\quad+(h_{ZX}-h_{XZ})SY\\\\\n &\\quad+(h_{XY}-h_{YX})SZ\\\\\n &=0.\n\\end{aligned}$$",
        "Pairing the zero vector with an arbitrary $W$ also proves the four-slot cyclic identity."
      ],
      [
        "Calculate the quotient for an arbitrary plane",
        "For any independent $X,Y$, do Carmo’s numerator uses the order $X,Y,X,Y$. The area comes from the original Euclidean metric.",
        "$$\\begin{aligned}\n A(X,Y,X,Y)&=2(h_{XY}h_{YX}-h_{YY}h_{XX})\\\\\n &=2(h_{XY}^2-h_{XX}h_{YY}),\\\\\n D&=|X|^2|Y|^2-\\ip{X}{Y}^2>0,\\\\\n K(\\sigma)&=\\frac{2(h_{XY}^2-h_{XX}h_{YY})}{D}.\n\\end{aligned}$$",
        "For $X=e_1$ and $Y=e_2$ we have $D=1$, $h_{XX}=1$, $h_{YY}=2$ and $h_{XY}=0$. Thus",
        "$$\\begin{aligned}\n &K(\\operatorname{span}(e_1,e_2))\\\\\n &=2(0^2-1\\cdot2)=-4.\n\\end{aligned}$$"
      ],
      [
        "Evaluate the tilted plane",
        "Take $X=(1,0,1)$ and $Y=(0,1,1)$. Their Euclidean Gram determinant is",
        "$$\\begin{aligned}\n |X|^2&=1+0+1=2,\\\\\n |Y|^2&=0+1+1=2,\\\\\n \\ip{X}{Y}&=0+0+1=1,\\\\\n D&=2\\cdot2-1^2=3.\n\\end{aligned}$$",
        "The auxiliary form gives a different triple of values.",
        "$$\\begin{aligned}\n h_{XX}&=1+0-1=0,\\\\\n h_{YY}&=0+2-1=1,\\\\\n h_{XY}&=0+0-1=-1.\n\\end{aligned}$$",
        "Substitution yields",
        "$$\\begin{aligned}\n &K(\\operatorname{span}(X,Y))\\\\\n &=\\frac{2\\big((-1)^2-0\\cdot1\\big)}{3}\\\\\n &=\\frac23.\n\\end{aligned}$$",
        "The two planes have different sectional curvatures, $-4$ and $2/3$. Thus the algebraic curvature identities alone do not force constant sectional curvature."
      ]
    ],
    "check": "The vector $e_1+e_3$ has $h(X,X)=0$ but Euclidean squared length $2$. The positive area in the denominator always comes from the Riemannian metric."
  },
  "III.5": {
    "title": "An Einstein constant after scaling the metric",
    "body": "On a Riemannian manifold define $Q(X,Y)=\\tr(Z\\mapsto R(X,Z)Y)$. Prove $Q(X,Y)=Q(Y,X)$. Now take the real Grassmannian $G_{3,7}$ with its homogeneous metric $g=2g_0$, where $g_0(X,Y)=\\tr(XY^t)$ in adapted orthonormal frames and tangent vectors are real $3\\times4$ matrices. For $g_0$ use $R_0(X,Z)Y=-(XZ^t-ZX^t)Y+Y(X^tZ-Z^tX)$. Prove $Q=cg$ on the whole Grassmannian and determine $c$. Also give do Carmo’s normalized directional Ricci curvature for a $g$-unit vector.",
    "hint": "A constant metric rescaling leaves the connection unchanged. In the scaled metric use $E_{ij}/\\sqrt2$ as the orthonormal basis. Trace the four terms with $X$ and $Y$ distinct.",
    "steps": [
      [
        "Prove symmetry on any Riemannian manifold",
        "Let $Z_1,\\ldots,Z_d$ be orthonormal at the point. In this basis the diagonal entries of the map $L(Z)=R(X,Z)Y$ are $\\ip{L(Z_\\alpha)}{Z_\\alpha}$. By pair interchange,",
        "$$\\begin{aligned}\n Q(X,Y)&=\\sum_{\\alpha=1}^d\\ip{R(X,Z_\\alpha)Y}{Z_\\alpha}\\\\\n &=\\sum_{\\alpha=1}^d(X,Z_\\alpha,Y,Z_\\alpha)\\\\\n &=\\sum_{\\alpha=1}^d(Y,Z_\\alpha,X,Z_\\alpha)\\\\\n &=Q(Y,X).\n\\end{aligned}$$",
        "The trace is basis independent, and curvature is multilinear. In particular $Q$ is a symmetric bilinear form."
      ],
      [
        "Track the change of scale",
        "Suppose $\\nabla^0$ is the Levi-Civita connection for $g_0$. Multiplication by the constant $2$ preserves metric compatibility, since",
        "$$\\begin{aligned}\n &(\\nabla^0_Xg)(Y,Z)\\\\\n &=X(2g_0(Y,Z))-2g_0(\\nabla^0_XY,Z)\\\\\n &\\quad-2g_0(Y,\\nabla^0_XZ)\\\\\n &=2(\\nabla^0_Xg_0)(Y,Z)=0.\n\\end{aligned}$$",
        "The torsion of $\\nabla^0$ is still zero, so Levi-Civita uniqueness gives $\\nabla=\\nabla^0$. The curvature operator is therefore $R=R_0$. Its four-slot form uses the rescaled metric, so $g(R(X,Z)Y,W)=2g_0(R_0(X,Z)Y,W)$."
      ],
      [
        "Choose an orthonormal basis for the new metric",
        "For $1\\le i\\le3$ and $1\\le j\\le4$ let $E_{ij}$ have entry one in position $(i,j)$ and zero elsewhere. Since $g_0(A,E_{ij})=A_{ij}$, the twelve vectors $F_{ij}=E_{ij}/\\sqrt2$ satisfy",
        "$$\\begin{aligned}\n &g(F_{ij},F_{kl})\\\\\n &=2\\cdot\\frac1{\\sqrt2}\\cdot\\frac1{\\sqrt2}\\\\\n &\\quad\\cdot g_0(E_{ij},E_{kl})\\\\\n &=\\delta_{ik}\\delta_{jl}.\n\\end{aligned}$$",
        "In each term of the trace, the metric factor and the two basis factors cancel. For $E=E_{ij}$ and $F=F_{ij}$,",
        "$$\\begin{aligned}\n &g(R(X,F)Y,F)\\\\\n &=2\\cdot \\tfrac12 g_0(R_0(X,E)Y,E)\\\\\n &=(R_0(X,E)Y)_{ij}.\n\\end{aligned}$$",
        "Thus it suffices to add the $(i,j)$ entries of the operators evaluated on the matrix units."
      ],
      [
        "Compute a single trace summand",
        "Expand the given curvature formula at $Z=E$.",
        "$$\\begin{aligned}\n &R_0(X,E)Y\\\\\n &=-(XE^t-EX^t)Y+Y(X^tE-E^tX)\\\\\n &=EX^tY+YX^tE-XE^tY-YE^tX.\n\\end{aligned}$$",
        "Left multiplication by $E$ selects a row and right multiplication selects a column. For the first two terms,",
        "$$\\begin{aligned}\n &(EX^tY)_{ij}\\\\\n &=\\sum_{b=1}^4\\delta_{bj}(X^tY)_{bj}\\\\\n &=(X^tY)_{jj}=\\sum_{a=1}^3X_{aj}Y_{aj}.\n\\end{aligned}$$",
        "For the second product the diagonal entry comes from a $3\\times3$ matrix.",
        "$$\\begin{aligned}\n &(YX^tE)_{ij}\\\\\n &=\\sum_{a=1}^3(YX^t)_{ia}\\delta_{ai}\\\\\n &=(YX^t)_{ii}=\\sum_{b=1}^4Y_{ib}X_{ib}.\n\\end{aligned}$$",
        "The two mixed products use $(E^t)_{ba}=\\delta_{bj}\\delta_{ai}$.",
        "$$\\begin{aligned}\n &(XE^tY)_{ij}\\\\\n &=\\sum_{b,a}X_{ib}\\delta_{bj}\\delta_{ai}Y_{aj}\\\\\n &=X_{ij}Y_{ij},\\\\\n &(YE^tX)_{ij}\\\\\n &=\\sum_{b,a}Y_{ib}\\delta_{bj}\\delta_{ai}X_{aj}\\\\\n &=Y_{ij}X_{ij}.\n\\end{aligned}$$"
      ],
      [
        "Count row and column multiplicities",
        "Let $S=\\sum_{i,j}X_{ij}Y_{ij}=g_0(X,Y)$. The first diagonal entry does not depend on $i$ and the second does not depend on $j$. Their sums are",
        "$$\\begin{aligned}\n &\\sum_{i,j}(X^tY)_{jj}\\\\\n &=3\\sum_{j=1}^4\\sum_{a=1}^3 X_{aj}Y_{aj}=3S,\\\\\n &\\sum_{i,j}(YX^t)_{ii}\\\\\n &=4\\sum_{i=1}^3\\sum_{b=1}^4Y_{ib}X_{ib}=4S.\n\\end{aligned}$$",
        "Each of the two mixed products contributes $-S$. Consequently",
        "$$\\begin{aligned}\n Q(X,Y)&=3S+4S-S-S=5S\\\\\n &=5g_0(X,Y)=\\tfrac52 g(X,Y).\n\\end{aligned}$$"
      ],
      [
        "Extend the calculation and normalize",
        "Any three-plane admits an orthonormal basis extending to one of $\\R^7$. Sending one adapted basis to another defines an orthogonal transformation mapping the first plane to the second. The homogeneous metric is invariant under this action. Its isometries preserve curvature and the trace, so the calculation holds at every point.",
        "The Einstein constant for the scaled metric is $c=5/2$. For a $g$-unit vector $x$, the dimension is $d=3(7-3)=12$. Dividing by $d-1$ gives",
        "$$\\begin{aligned}\n Q(x,x)&=\\tfrac52 g(x,x)=\\tfrac52,\\\\\n \\Ric_p(x)&=\\frac{Q(x,x)}{12-1}\\\\\n &=\\frac{5/2}{11}=\\frac5{22}.\n\\end{aligned}$$"
      ]
    ],
    "check": "Scaling the metric by two leaves the bilinear trace $Q$ unchanged. Its coefficient relative to the new metric is halved. A $g$-unit vector has $g_0$-length $1/\\sqrt2$."
  },
  "III.6": {
    "title": "Geodesics on a torus with an oblique lattice",
    "body": "Let $\\Lambda=\\mathbb Z(2,0)+\\mathbb Z(1,\\sqrt2)$ and let $M=\\R^2/\\Lambda$ carry the induced Euclidean metric. For an affinely parametrized geodesic $\\gamma$ on an interval and a smooth real function $f$, determine when $f\\gamma'$ is parallel. Classify complete flat geodesics by direction, including least periods and the behavior of nonperiodic ones. Compare the directions $(1,\\sqrt2)$, $(1,1)$ and $(0,1)$. Finally construct a smooth conformal deformation of the metric for which a geodesic starting at the origin with velocity $(0,2)$ has a curved lift.",
    "hint": "Write the velocity in the lattice basis and test rationality of the ratio of those coefficients. Choose a $1$-periodic function of the first lattice coordinate alone. It is unchanged by both lattice generators.",
    "steps": [
      [
        "Test the rescaled velocity",
        "The identity $D_t\\gamma'=0$ holds for any affinely parametrized geodesic. By the product rule and compatibility,",
        "$$\\begin{aligned}\n D_t(f\\gamma')&=f'\\gamma'+fD_t\\gamma'=f'\\gamma',\\\\\n \\frac{d}{dt}|\\gamma'|^2&=2\\ip{D_t\\gamma'}{\\gamma'}=0.\n\\end{aligned}$$",
        "Let $\\nu$ be the constant speed. If $\\nu=0$ the curve is constant and $f\\gamma'=0$ for every $f$. If $\\nu>0$ then",
        "$$\\begin{aligned}\n |D_t(f\\gamma')|^2&=(f')^2\\nu^2,\\\\\n D_t(f\\gamma')=0&\\iff f'=0\\\\\n &\\iff f\\text{ is constant}.\n\\end{aligned}$$",
        "The last equivalence uses connectedness of the parameter interval."
      ],
      [
        "Change from Euclidean to lattice coordinates",
        "The projection $\\pi:\\R^2\\to M$ is a local isometry. A lifted flat geodesic has $x''=y''=0$, so $x'=a$ and $y'=b$. Integrating gives $\\gamma(t)=\\pi(p+t(a,b))$. A complete nonconstant geodesic has $t\\in\\R$ and $(a,b)\\ne(0,0)$.",
        "Let $L(u,v)=u(2,0)+v(1,\\sqrt2)$. Invert this linear map explicitly.",
        "$$\\begin{aligned}\n x&=2u+v,\\qquad y=\\sqrt2\\,v,\\\\\n v&=y/\\sqrt2,\\qquad u=(x-y/\\sqrt2)/2.\n\\end{aligned}$$",
        "The velocity is $\\alpha(2,0)+\\beta(1,\\sqrt2)$ with",
        "$$\\begin{aligned}\n \\alpha&=\\tfrac12(a-b/\\sqrt2),\\\\\n \\beta&=b/\\sqrt2.\n\\end{aligned}$$",
        "In these coordinates the quotient identifies $(u,v)$ modulo $\\mathbb Z^2$. If $(u_0,v_0)=L^{-1}p$, the geodesic is represented by $(u_0+t\\alpha,v_0+t\\beta)$ modulo one in each coordinate."
      ],
      [
        "Determine the periods",
        "Two lifted points represent the same point precisely when their difference belongs to $\\Lambda$. Thus",
        "$$\\begin{aligned}\n &\\gamma(t+T)=\\gamma(t)\\\\\n &\\iff T(a,b)\\in\\Lambda\\\\\n &\\iff T\\alpha\\in\\mathbb Z,\\quad T\\beta\\in\\mathbb Z.\n\\end{aligned}$$",
        "If $\\alpha=0$, then $\\beta\\ne0$, and the least positive period is $1/|\\beta|$. Otherwise a period implies $\\beta/\\alpha=(T\\beta)/(T\\alpha)\\in\\mathbb Q$. Conversely suppose $\\beta/\\alpha=k/\\ell$ in lowest terms, $\\ell>0$. For $T_*=\\ell/|\\alpha|$,",
        "$$\\begin{aligned}\n T_*\\alpha&=\\operatorname{sgn}(\\alpha)\\ell,\\\\\n T_*\\beta&=\\operatorname{sgn}(\\alpha)k.\n\\end{aligned}$$",
        "Both are integers. Any other period $T>0$ satisfies $T\\beta=(T\\alpha)k/\\ell\\in\\mathbb Z$. Coprimality forces $\\ell\\mid T\\alpha$, hence $T$ is an integer multiple of $T_*$. In either periodic case the curve modulo its least period is an injective immersion of a compact circle, hence an embedded circle."
      ],
      [
        "Prove density for irrational lattice slope",
        "Assume $\\alpha\\ne0$ and $\\rho=\\beta/\\alpha$ is irrational. A repeated point would give a period, so the geodesic is injective. For a prescribed first coordinate $u_*$ all times",
        "$$\\begin{aligned}\n t_j&=\\frac{u_*-u_0+j}{\\alpha},\\qquad j\\in\\mathbb Z,\\\\\n v(t_j)&=v_0+\\rho(u_*-u_0)+j\\rho\n\\end{aligned}$$",
        "give that first coordinate modulo one. We show that the heights approximate every second coordinate.",
        "Divide $[0,1)$ into $N$ equal subintervals. Among the $N+1$ distinct fractional parts of $0,\\rho,\\ldots,N\\rho$, two lie in the same interval. Subtract the smaller fractional part from the larger. This gives integers $q\\ne0,h$ with $0<\\delta=q\\rho-h<1/N$.",
        "For any target $\\eta\\in[0,1)$, choose $m=\\lfloor\\eta/\\delta\\rfloor$. Then",
        "$$\\begin{aligned}\n 0&\\le\\eta-m\\delta<\\delta<1/N,\\\\\n m\\delta&=(mq)\\rho-mh\\equiv(mq)\\rho\\pmod1.\n\\end{aligned}$$",
        "Apply this to the fractional part of the desired height minus $v_0+\\rho(u_*-u_0)$ and choose $j=mq$. As $N$ is arbitrary, the geodesic is dense in the quotient.",
        "The small returns also prevent the immersed line from being embedded. The choices above have $|q_N|\\to\\infty$ because a finite set of nonzero integer multiples of an irrational number stays a positive distance from $\\mathbb Z$. At $s_N=q_N/\\alpha$,",
        "$$\\begin{aligned}\n (\\alpha s_N,\\beta s_N)&=(q_N,q_N\\rho)\\\\\n &\\equiv(0,q_N\\rho-h_N)\\\\\n &\\longrightarrow(0,0)\\pmod{\\mathbb Z^2}.\n\\end{aligned}$$",
        "Thus $\\gamma(s_N)\\to\\gamma(0)$ while $|s_N|\\to\\infty$. The inverse parametrization on the image is discontinuous."
      ],
      [
        "Compare the three directions",
        "For $(a,b)=(1,\\sqrt2)$ the lattice coefficients are $(0,1)$. This is a lattice generator, so the least period is $1$ despite the irrational Euclidean slope.",
        "For $(a,b)=(1,1)$ the lattice slope is",
        "$$\\begin{aligned}\n \\rho&=\\frac{1/\\sqrt2}{(1-1/\\sqrt2)/2}\\\\\n &=\\frac{2}{\\sqrt2-1}=2(\\sqrt2+1).\n\\end{aligned}$$",
        "This number is irrational. The geodesic of Euclidean slope one is therefore dense. Finally, for $(a,b)=(0,1)$,",
        "$$\\begin{aligned}\n \\alpha&=-\\frac1{2\\sqrt2},\\qquad \\beta=\\frac1{\\sqrt2},\\\\\n \\rho&=-2,\\qquad T_*=\\frac{1}{|\\alpha|}=2\\sqrt2.\n\\end{aligned}$$",
        "Indeed $T_*(0,1)=-(2,0)+2(1,\\sqrt2)$ belongs to $\\Lambda$."
      ],
      [
        "Bend an initially vertical geodesic",
        "Use the first lattice coordinate $u=(x-y/\\sqrt2)/2$ and set $w=\\sin(2\\pi u)$. Translation by $m(2,0)+n(1,\\sqrt2)$ sends $u$ to $u+m$. Hence $w$ is lattice-periodic and $\\widetilde g=e^{2w}(dx^2+dy^2)$ descends to $M$.",
        "For $\\widetilde g_{ij}=e^{2w}\\delta_{ij}$ the inverse has $\\widetilde g^{ij}=e^{-2w}\\delta_{ij}$. The mixed entry $\\widetilde g_{xy}$ vanishes. The Christoffel formula for the transverse component gives",
        "$$\\begin{aligned}\n &\\widetilde\\Gamma^x_{yy}\\\\\n &=-\\tfrac12e^{-2w}\\partial_x(e^{2w})\\\\\n &=-w_x=-\\pi\\cos\\big(\\pi(x-y/\\sqrt2)\\big).\n\\end{aligned}$$",
        "The initial values $x'(0)=0$ and $y'(0)=2$ eliminate every term involving $x'$ from the first geodesic equation. For the unique local geodesic with these data at the origin,",
        "$$\\begin{aligned}\n x''(0)&=-\\widetilde\\Gamma^x_{yy}(0,0)(2)^2\\\\\n &=-(-\\pi)\\cdot4=4\\pi,\\\\\n x(t)&=0+0t+\\tfrac12(4\\pi)t^2+O(t^3)\\\\\n &=2\\pi t^2+O(t^3).\n\\end{aligned}$$",
        "The initial tangent is vertical, yet the lift has positive $x$ coordinate for all small nonzero $t$. Its image cannot be a straight line."
      ]
    ],
    "check": "The lattice coefficients determine periodicity. In this example a direction of ordinary slope $\\sqrt2$ closes after one unit of time, while the direction of ordinary slope one is dense."
  },
  "III.7": {
    "title": "Small circles on a scaled hyperbolic plane",
    "body": "On $\\mathbb H=\\{(x,y):y>0\\}$ take $g=4y^{-2}(dx^2+dy^2)$ and $p=(0,2)$. Determine the Gaussian curvature from the metric using do Carmo’s sign convention. Vary the radial direction at $p$ and use the Jacobi equation to compute the circumference $L_r$ of a sufficiently small geodesic circle. Find $C$ in $L_r=2\\pi r+Cr^3+o(r^3)$ and recover $K(p)$ from this expansion.",
    "hint": "Constant rescaling leaves the Christoffel symbols unchanged. Keep the factor four when you compute the numerator and squared area of the sectional quotient. A negative curvature gives a scalar equation with exponential solutions.",
    "steps": [
      [
        "Compute the connection",
        "Set $X=\\partial_x$, $Y=\\partial_y$ and $h=4/y^2$. We have $g_{ij}=h\\delta_{ij}$ and $g^{ij}=h^{-1}\\delta_{ij}$. Write $h_i=\\partial_i h$. The Christoffel formula reduces to",
        "$$\\begin{aligned}\n 2h\\Gamma^k_{ij}&=\\delta_{jk}h_i+\\delta_{ik}h_j\\\\\n &\\quad-\\delta_{ij}h_k,\\\\\n h_x&=0,\\qquad h_y=-8y^{-3},\\\\\n \\frac{h_y}{2h}&=\\frac{-8y^{-3}}{8y^{-2}}=-\\frac1y.\n\\end{aligned}$$",
        "For $xx$ the surviving coefficient is $-h_y/(2h)$. For $xy$ and $yy$ it is $h_y/(2h)$. Thus",
        "$$\\begin{aligned}\n \\nabla_XX&=Y/y,\\\\\n \\nabla_XY&=\\nabla_YX=-X/y,\\\\\n \\nabla_YY&=-Y/y.\n\\end{aligned}$$"
      ],
      [
        "Evaluate the sectional curvature",
        "The coordinate fields commute. Use $Y(1/y)=-1/y^2$ and $X(1/y)=0$ in the two iterated derivatives.",
        "$$\\begin{aligned}\n &\\nabla_Y\\nabla_XX\\\\\n &=Y(1/y)Y+y^{-1}\\nabla_YY\\\\\n &=-Y/y^2-Y/y^2=-2Y/y^2,\\\\\n &\\nabla_X\\nabla_YX\\\\\n &=-X(1/y)X-y^{-1}\\nabla_XX\\\\\n &=-Y/y^2.\n\\end{aligned}$$",
        "In do Carmo’s convention $R(X,Y)X=\\nabla_Y\\nabla_XX-\\nabla_X\\nabla_YX$ here, so $R(X,Y)X=-Y/y^2$. Evaluate the numerator and denominator with the scaled metric.",
        "$$\\begin{aligned}\n g(R(X,Y)X,Y)&=-y^{-2}g(Y,Y)=-4y^{-4},\\\\\n |X\\wedge Y|_g^2&=g(X,X)g(Y,Y)-g(X,Y)^2\\\\\n &=(4y^{-2})^2=16y^{-4},\\\\\n K&=\\frac{-4y^{-4}}{16y^{-4}}=-\\tfrac14.\n\\end{aligned}$$",
        "The value is constant throughout the half-plane, including along each radial geodesic from $p$."
      ],
      [
        "Vary the radial direction",
        "At $p=(0,2)$ we have $h=1$, so $e_1=X_p$ and $e_2=Y_p$ are orthonormal. Define",
        "$$\\begin{aligned}\n u_\\theta&=\\cos\\theta\\,e_1+\\sin\\theta\\,e_2,\\\\\n v_\\theta&=-\\sin\\theta\\,e_1+\\cos\\theta\\,e_2,\\\\\n F(t,\\theta)&=\\exp_p(tu_\\theta).\n\\end{aligned}$$",
        "Since $|u_\\theta|=|v_\\theta|=1$ and $\\ip{u_\\theta}{v_\\theta}=0$, each $t$-curve is a unit-speed geodesic with a unit angular derivative of its initial direction. Write $T=\\partial_tF$, $J=\\partial_\\theta F$. Torsion freedom gives $D_tJ=D_\\theta T$. The base curve at $t=0$ is constant, so",
        "$$\\begin{aligned}\n J(0)&=\\partial_\\theta p=0,\\\\\n D_tJ(0)&=D_\\theta T(0)\\\\\n &=\\partial_\\theta u_\\theta=v_\\theta.\n\\end{aligned}$$",
        "The commutator formula for this variation and $D_tT=0$ give",
        "$$\\begin{aligned}\n R(T,J)T&=D_\\theta D_tT-D_tD_\\theta T\\\\\n &=-D_t^2J.\n\\end{aligned}$$"
      ],
      [
        "Solve the Jacobi equation exactly",
        "Let $E$ be the parallel translate of $v_\\theta$ along the radial geodesic. The frame $T,E$ remains orthonormal by compatibility. Skew symmetry in the last pair gives $g(R(T,E)T,T)=0$. Its other component is $g(R(T,E)T,E)=K=-1/4$. Thus $R(T,E)T=-E/4$.",
        "Write $J=aT+jE$. Since the frame is parallel and $R(T,T)=0$,",
        "$$\\begin{aligned}\n D_t^2J&=a''T+j''E,\\\\\n R(T,J)T&=-\\tfrac14 jE,\\\\\n 0&=a''T+(j''-\\tfrac14j)E.\n\\end{aligned}$$",
        "The equation $a''=0$ and the data $a(0)=a'(0)=0$ yield $a=0$. For $j$ the characteristic equation $\\lambda^2-1/4=0$ has roots $\\pm1/2$. Apply the initial values $j(0)=0$ and $j'(0)=1$.",
        "$$\\begin{aligned}\n j(t)&=Ae^{t/2}+Be^{-t/2},\\\\\n j(0)&=A+B=0,\\\\\n j'(0)&=\\tfrac12(A-B)=1,\\\\\n A&=1,\\qquad B=-1.\n\\end{aligned}$$",
        "We obtain $J(t)=2\\sinh(t/2)E(t)$. For $t>0$ its norm is $2\\sinh(t/2)$, independent of direction."
      ],
      [
        "Integrate the speed and expand",
        "Take $r>0$ in a normal ball about $p$. Radial minimality gives $d(p,F(r,\\theta))=r$, and the exponential map is injective there. Hence the angular curve traverses the circle once as $\\theta$ runs from $0$ to $2\\pi$. Its speed is $|J(r)|$.",
        "$$\\begin{aligned}\n L_r&=\\int_0^{2\\pi}|J(r)|\\,d\\theta\\\\\n &=\\int_0^{2\\pi}2\\sinh(r/2)\\,d\\theta\\\\\n &=4\\pi\\sinh(r/2).\n\\end{aligned}$$",
        "The hyperbolic sine has the series $\\sinh z=z+z^3/6+O(z^5)$. Substituting $z=r/2$ gives",
        "$$\\begin{aligned}\n L_r&=4\\pi\\left(\\frac r2+\\frac{r^3}{48}+O(r^5)\\right)\\\\\n &=2\\pi r+\\frac{\\pi}{12}r^3+O(r^5).\n\\end{aligned}$$",
        "Thus $C=\\pi/12$, with a positive sign because these circles are longer than Euclidean circles of the same radius."
      ],
      [
        "Recover the curvature from the cubic term",
        "To see why the coefficient determines curvature, differentiate the scalar equation $j''=-Kj$ at zero. Here $K$ is constant and $j'(0)=1$.",
        "$$\\begin{aligned}\n j''(0)&=-Kj(0)=0,\\\\\n j'''(0)&=-Kj'(0)=-K,\\\\\n j(r)&=r-\\frac{K}{6}r^3+o(r^3).\n\\end{aligned}$$",
        "Since $L_r=2\\pi j(r)$, comparison yields $C=-\\pi K/3$. Solving for $K$ from the circumference alone,",
        "$$\\begin{aligned}\n K(p)&=\\frac3\\pi\\lim_{r\\downarrow0}\\frac{2\\pi r-L_r}{r^3}\\\\\n &=\\frac3\\pi\\lim_{r\\downarrow0}\\left(-\\frac{\\pi}{12}+O(r^2)\\right)\\\\\n &=-\\frac14.\n\\end{aligned}$$",
        "This agrees with the independent curvature calculation from the metric."
      ]
    ],
    "check": "The radius in the argument of $\\sinh$ is $r/2$. The factor two outside ensures $j'(0)=1$, so the leading circumference is precisely $2\\pi r$."
  }
};
