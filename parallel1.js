const parallel1 = {
  "I.1": {
    "title": "A fifth power with displaced origin",
    "body": "On the real line let $u(t)=3+(t-1)^5$ and $v(s)=2s-1$ be global parametrizations, each generating its own differentiable structure. Are the two parametrizations compatible? Construct a diffeomorphism from $M_u$ to $M_v$ and verify its inverse is smooth.",
    "hint": "Locate the point where $u'$ vanishes. Find its coordinate in each system before taking the difference quotient.",
    "steps": [
      [
        "Find the two coordinates",
        "Both maps are continuous, strictly increasing and onto $\\R$. Solving $p=u(t)$ and $p=v(s)$ gives continuous inverse maps.",
        "$$\\begin{aligned}p-3&=(t-1)^5,\\\\u^{-1}(p)&=1+\\sqrt[5]{p-3},\\\\v^{-1}(p)&=(p+1)/2.\\end{aligned}$$",
        "The fifth root is real, including for negative arguments. Each parametrization by itself defines a smooth atlas with the identity as its sole transition."
      ],
      [
        "Compare coordinates at a fixed point",
        "Compute the maps induced by the identity of the underlying line.",
        "$$\\begin{aligned}(v^{-1}\\circ u)(t)&=\\tfrac{3+(t-1)^5+1}{2}\\\\&=2+\\tfrac12(t-1)^5,\\\\(u^{-1}\\circ v)(s)&=1+\\sqrt[5]{2s-1-3}\\\\&=1+\\sqrt[5]{2(s-2)}.\\end{aligned}$$",
        "Write $T=u^{-1}\\circ v$. The first transition is polynomial. The second satisfies $T(2)=1$ and, for $h\\ne0$,",
        "$$\\begin{aligned}\\frac{T(2+h)-T(2)}h&=\\frac{\\sqrt[5]{2h}}h\\\\&=\\frac{2^{1/5}}{|h|^{4/5}}\\longrightarrow+\\infty.\\end{aligned}$$",
        "It is not differentiable at $2$. Hence the two parametrizations are incompatible."
      ],
      [
        "Match equal parameter values",
        "Require $F(u(t))=v(t)$. Since $u$ is bijective, this uniquely determines $F=v\\circ u^{-1}$. Its inverse is $u\\circ v^{-1}$.",
        "$$\\begin{aligned}F(p)&=2(1+\\sqrt[5]{p-3})-1\\\\&=1+2\\sqrt[5]{p-3},\\\\F^{-1}(q)&=3+\\left(\\tfrac{q+1}{2}-1\\right)^5\\\\&=3+\\left(\\tfrac{q-1}{2}\\right)^5.\\end{aligned}$$",
        "In particular $F(3)=1$, so this map moves the point where compatibility failed."
      ],
      [
        "Test smoothness in each direction",
        "For the forward map use the $u$-parameter at the source and the $v$-parameter at the target.",
        "$$\\begin{aligned}F(u(t))&=1+2\\sqrt[5]{(t-1)^5}\\\\&=2t-1=v(t),\\\\v^{-1}(F(u(t)))&=t.\\end{aligned}$$",
        "For the inverse reverse the roles of the parameters.",
        "$$\\begin{aligned}F^{-1}(v(s))&=3+\\left(\\tfrac{2s-2}{2}\\right)^5\\\\&=3+(s-1)^5=u(s),\\\\u^{-1}(F^{-1}(v(s)))&=s.\\end{aligned}$$",
        "Both coordinate expressions are smooth on all of $\\R$. Thus $F$ is the required diffeomorphism."
      ]
    ],
    "check": "The critical point has $u$-coordinate $1$, $v$-coordinate $2$ and underlying value $3$. Track which variable you differentiate."
  },
  "I.2": {
    "title": "Three-dimensional subspaces",
    "body": "Let $n\\ge5$. Realize $G_{3,n}(\\R)$ as a compact quotient of orthonormal row frames, starting from all full-rank $3\\times n$ matrices. Construct charts by normalizing minors and prove that the transitions are smooth. For $n=5$ calculate the transition from columns $(1,2,3)$ to $(1,3,5)$. Find the dimensions for $n=5$ and for general $G_{k,n}(\\R)$ with $1\\le k\\le n$.",
    "hint": "The new coordinate columns are the old columns $2$ and $4$ expressed in the ordered basis given by columns $1,3,5$.",
    "steps": [
      [
        "Pass to the quotient of frames",
        "Let $V$ consist of real $3\\times n$ matrices of rank three. This is open because it is the union of the sets $\\det A_I\\ne0$ over ordered triples of increasing indices. Denote the projection to the row space by $\\pi$.",
        "If $A,B$ span the same row space, expand the rows of $B$ in the basis given by the rows of $A$. The resulting matrix $S$ satisfies $B=SA$ and $3=\\operatorname{rank} B\\le\\operatorname{rank} S$, so $S$ is invertible. Conversely invertible row operations preserve the span.",
        "$$G_{3,n}(\\R)=\\mathrm{GL}_3(\\R)\\backslash V.$$",
        "Give this set the quotient topology induced by $\\pi$."
      ],
      [
        "Find compact representatives",
        "Put $K=\\{A:AA^{\\mathsf T}=I_3\\}$. This polynomial level set is closed and",
        "$$\\begin{aligned}\\|A\\|^2&=\\sum_{i=1}^3\\sum_{j=1}^n a_{ij}^2\\\\&=\\operatorname{tr}(AA^{\\mathsf T})=3.\\end{aligned}$$",
        "It is therefore compact. Gram–Schmidt on the three independent rows replaces them by an orthonormal basis of the same space. Hence $\\pi(K)$ is the entire quotient, which is compact. If $A,SA\\in K$, then",
        "$$I_3=(SA)(SA)^{\\mathsf T}=SS^{\\mathsf T}.$$",
        "Conversely each $S\\in\\mathrm O(3)$ preserves $K$. Thus the natural map $\\mathrm O(3)\\backslash K\\to G_{3,n}(\\R)$ is a continuous bijection."
      ],
      [
        "Verify the topology",
        "For $C=AA^{\\mathsf T}$ we have $u^{\\mathsf T}Cu=\\|A^{\\mathsf T}u\\|^2>0$ when $u\\ne0$ because the rows are independent. Define $P_A=A^{\\mathsf T}C^{-1}A$.",
        "$$\\begin{aligned}P_{SA}&=A^{\\mathsf T}S^{\\mathsf T}(SCS^{\\mathsf T})^{-1}SA\\\\&=A^{\\mathsf T}C^{-1}A=P_A,\\\\P_AA^{\\mathsf T}&=A^{\\mathsf T}C^{-1}C=A^{\\mathsf T}.\\end{aligned}$$",
        "It follows that $\\operatorname{im} P_A=\\operatorname{im} A^{\\mathsf T}$, so $[A]\\mapsto P_A$ distinguishes the planes. It is continuous by the quotient topology. This injection from a compact space into a Euclidean space is a homeomorphism onto its image. Thus the quotient is Hausdorff and second countable. The continuous bijection from the compact orthonormal quotient is now also a homeomorphism."
      ],
      [
        "Construct the charts",
        "For a triple $I$, let $U_I$ consist of classes with $\\det A_I\\ne0$. The set is well defined since $\\det(SA_I)=\\det S\\det A_I$ and is open since its preimage is open. Normalize by",
        "$$\\begin{aligned}N_I(A)&=A_I^{-1}A,\\quad (N_I(A))_I=I_3,\\\\N_I(SA)&=(SA_I)^{-1}SA\\\\&=A_I^{-1}S^{-1}SA=N_I(A).\\end{aligned}$$",
        "There is only one representative with this block because $SA_I=I_3$ forces $S=A_I^{-1}$. Delete its three pivot columns and read the others in increasing order. The resulting block $B$ is arbitrary in $\\R^{3\\times(n-3)}$.",
        "Inserting the three identity columns gives $A^I(B)$, and $x_I(B)=\\pi(A^I(B))$ is continuous. Its inverse is continuous since normalization and deletion are continuous on $\\pi^{-1}(U_I)$ and are constant on each orbit."
      ],
      [
        "Compute a change of basis",
        "On $U_I\\cap U_J$ let $D=A^I(B)_J$. The second chart requires the $J$ columns to become $I_3$. Thus",
        "$$\\begin{aligned}(x_J^{-1}\\circ x_I)(B)&=D^{-1}A^I(B)_{J^c},\\\\D^{-1}&=\\operatorname{adj}(D)/\\det D.\\end{aligned}$$",
        "These are smooth rational expressions on $\\det D\\ne0$. Exchanging the two triples gives the smooth inverse."
      ],
      [
        "Work out the five-column example",
        "For $I=(1,2,3)$ and $J=(1,3,5)$ use",
        "$$A^I(B)=\\begin{pmatrix}1&0&0&a&d\\\\0&1&0&b&e\\\\0&0&1&c&f\\end{pmatrix}.$$",
        "$$D=\\begin{pmatrix}1&0&d\\\\0&0&e\\\\0&1&f\\end{pmatrix},\\qquad \\det D=-e.$$",
        "On $e\\ne0$ solve $D(u,v,w)^{\\mathsf T}=(p,q,r)^{\\mathsf T}$ row by row.",
        "$$\\begin{aligned}ew=q&\\implies w=q/e,\\\\u+dw=p&\\implies u=p-dq/e,\\\\v+fw=r&\\implies v=r-fq/e.\\end{aligned}$$",
        "Set $(p,q,r)=(0,1,0)$ and then $(a,b,c)$ for columns two and four. The new free block is",
        "$$\\begin{pmatrix}-d/e&a-db/e\\\\-f/e&c-fb/e\\\\1/e&b/e\\end{pmatrix}.$$"
      ],
      [
        "Count free coordinates",
        "The five-column example gives $3(5-3)=6$ entries. In general normalizing $k$ columns fixes $k^2$ entries in the $k\\times n$ matrix and permits every value of the remaining entries. Hence",
        "$$\\dim G_{k,n}(\\R)=kn-k^2=k(n-k).$$"
      ]
    ],
    "check": "The selected columns must occur in their prescribed order. In this example interchanging the last two pivot directions gives the minus sign in $\\det D$."
  },
  "I.3": {
    "title": "Bands with three and four half twists",
    "body": "Prove that a regular surface in $\\R^3$ is orientable exactly when it admits a smooth unit normal. Apply this to two bands with $m=3$ and $m=4$ half twists. Write $e_r(\\theta)=(\\cos\\theta,\\sin\\theta,0)$ and $e_z=(0,0,1)$. For $\\theta\\in\\R$ and $|v|<1$ take $x_m(\\theta,v)=(2+v\\cos(m\\theta/2))e_r(\\theta)+v\\sin(m\\theta/2)e_z$. Determine the seam identification and decide orientability in each case.",
    "hint": "Compute the normal along the centre to detect a sign reversal. For a positive answer check that your formula descends everywhere on the strip.",
    "steps": [
      [
        "Prove the unit normal criterion",
        "For regular parametrizations $x(u,v)$ and $y(s,t)=x(u(s,t),v(s,t))$ of a common patch set $T=(u,v)$. Evaluate derivatives of $x$ at $T(s,t)$.",
        "$$\\begin{aligned}y_s&=u_s x_u+v_s x_v,\\\\y_t&=u_t x_u+v_t x_v,\\\\y_s\\times y_t&=u_sv_t(x_u\\times x_v)\\\\&\\quad+v_su_t(x_v\\times x_u)\\\\&=(\\det DT)(x_u\\times x_v).\\end{aligned}$$",
        "The same-vector cross products vanish. Taking norms multiplies the old length by $|\\det DT|$. In an oriented atlas every determinant is positive. Hence the smooth normalized cross products agree on overlaps and give a smooth unit normal.",
        "Conversely let $N$ be such a normal. On each connected parameter patch,",
        "$$\\langle x_u\\times x_v,N\\circ x\\rangle=\\pm\\|x_u\\times x_v\\|.$$",
        "The sign is constant by continuity and regularity. Swap the parameters on every negative patch to reverse the cross product. Then both scalar products on an overlap are positive. Their ratio is $\\det DT$ by the calculation above, so this is an oriented atlas."
      ],
      [
        "Find the seam",
        "Write $\\alpha=m\\theta/2$, $c=\\cos\\alpha$, $s=\\sin\\alpha$ and $\\varepsilon=(-1)^m$. On increasing $\\theta$ by $2\\pi$ the angle $\\alpha$ increases by $m\\pi$. The addition formulas give",
        "$$\\begin{aligned}\\cos(\\alpha+m\\pi)&=\\varepsilon c,\\\\\\sin(\\alpha+m\\pi)&=\\varepsilon s,\\\\x_m(\\theta+2\\pi,v)&=x_m(\\theta,\\varepsilon v).\\end{aligned}$$",
        "These are exactly the identifications and their iterates. Since $\\rho=2+vc>1$, the horizontal point determines $(\\cos\\theta,\\sin\\theta)=(x/\\rho,y/\\rho)$, hence $\\theta$ modulo $2\\pi$. Once an angle branch is chosen,",
        "$$v=(\\rho-2)c+zs=v(c^2+s^2).$$",
        "This gives a smooth local inverse to the parameters."
      ],
      [
        "Check regularity across the band",
        "Let $e_\\theta=(-\\sin\\theta,\\cos\\theta,0)$. Write $d=ce_r+se_z$ and $w=-se_r+ce_z$. Then $e_\\theta,d,w$ are pairwise orthogonal unit vectors. Differentiate using $e_r'=e_\\theta$.",
        "$$\\begin{aligned}(x_m)_v&=d,\\\\(x_m)_\\theta&=(2+vc)e_\\theta+\\tfrac{mv}{2}w,\\\\\\|(x_m)_\\theta\\times d\\|^2&=(2+vc)^2+\\tfrac{m^2v^2}{4}>0.\\end{aligned}$$",
        "The cross product can therefore be normalized smoothly on the parameter strip. Denote the resulting unit vector by $n_m$."
      ],
      [
        "Detect the obstruction for three half twists",
        "At $v=0$ the two derivatives are $2e_\\theta$ and $ce_r+se_z$. Since $e_\\theta\\times e_r=-e_z$ and $e_\\theta\\times e_z=e_r$,",
        "$$\\begin{aligned}n_m(\\theta,0)&=-ce_z+se_r,\\\\n_m(0,0)&=-e_z,\\\\n_m(2\\pi,0)&=-(-1)^m e_z.\\end{aligned}$$",
        "For $m=3$ the final normal is $e_z$. A continuous unit normal on the band restricted to the centre would have inner product $\\pm1$ with $n_3(\\theta,0)$. This continuous sign is constant on $[0,2\\pi]$. Its two endpoint normals would therefore be opposite at a single point. This band is nonorientable."
      ],
      [
        "Construct a global normal for four half twists",
        "For $m=4$ the seam identifies $(\\theta+2\\pi,v)$ with $(\\theta,v)$. Differentiate this identity in both variables.",
        "$$\\begin{aligned}(x_4)_\\theta(\\theta+2\\pi,v)&=(x_4)_\\theta(\\theta,v),\\\\(x_4)_v(\\theta+2\\pi,v)&=(x_4)_v(\\theta,v),\\\\n_4(\\theta+2\\pi,v)&=n_4(\\theta,v).\\end{aligned}$$",
        "The formula $N(x_4(\\theta,v))=n_4(\\theta,v)$ is single-valued and smooth in every local angle branch. By the criterion the four-half-twist band is orientable."
      ]
    ],
    "check": "A sign reversal along one closed curve obstructs orientability. A positive conclusion requires a consistent normal on the entire band."
  },
  "I.4": {
    "title": "Diagonal antipodal quotients",
    "body": "Prove that a free, properly discontinuous action of a group $G$ by diffeomorphisms on a smooth manifold $M$ gives an orientable quotient exactly when $M$ admits a $G$-invariant orientation. Apply this to $Q_k=(S^2\\times S^k)/\\langle a\\rangle$ for $k=2,3$, where $a(p,q)=(-p,-q)$. Check the action hypotheses and compare the two quotients.",
    "hint": "Orient each sphere by adjoining the outward unit normal to a tangent frame. The sign of a product map is the product of the two signs.",
    "steps": [
      [
        "Lift an orientation",
        "Let $\\pi:M\\to M/G$ denote the quotient map. Around $p$ one may choose an open set disjoint from its nonidentity translates. Its projection is a smooth coordinate neighborhood after shrinking, and $\\pi$ restricts to a diffeomorphism there. Hence $d\\pi_p$ is invertible.",
        "If the quotient is oriented, declare a basis $B$ of $T_pM$ positive exactly when $d\\pi_pB$ is positive. Local inverses of $\\pi$ lift positive frames smoothly. Differentiating $\\pi\\circ g=\\pi$ gives",
        "$$\\begin{aligned}d\\pi_{g(p)}\\circ dg_p&=d\\pi_p,\\\\d\\pi_{g(p)}(dg_pB)&=d\\pi_p B.\\end{aligned}$$",
        "The right side is positive whenever $B$ is positive, so each $dg_p$ preserves the lifted orientation."
      ],
      [
        "Show independence of the lift",
        "Suppose conversely that $M$ has a $G$-invariant orientation. For $b=\\pi(p)$ let $\\mathcal B_p^+$ be the set of positive bases at $p$ and declare the positive bases at $b$ to be $d\\pi_p\\mathcal B_p^+$. For a second lift $p'=g(p)$, invariance for both $g$ and $g^{-1}$ gives",
        "$$\\begin{aligned}\\mathcal B_{p'}^+&=dg_p\\mathcal B_p^+,\\\\d\\pi_{p'}\\mathcal B_{p'}^+&=d\\pi_{g(p)}\\,dg_p\\mathcal B_p^+\\\\&=d\\pi_p\\mathcal B_p^+.\\end{aligned}$$",
        "Pushing forward positive local frames on any sheet gives smooth positive frames downstairs. This proves the equivalence."
      ],
      [
        "Verify that the diagonal action is a covering action",
        "The generator $a$ is smooth and satisfies $a^2=\\id$, so it is a diffeomorphism. A fixed point would satisfy $p=-p$, impossible on $S^2$. The set",
        "$$U=\\{(p',q'):\\langle p,p'\\rangle>0\\}$$",
        "contains $(p,q)$, while $\\langle p,\\tilde p\\rangle<0$ for every $(\\tilde p,\\tilde q)\\in a(U)$. Thus $U\\cap a(U)=\\varnothing$. The order-two action is free and properly discontinuous."
      ],
      [
        "Compute the sign on each factor",
        "On $S^m$ fix the orientation specified by $\\det(x,v_1,\\ldots,v_m)>0$. The antipodal map $A_m$ sends $x$ to $-x$ and has differential $v\\mapsto-v$. Therefore",
        "$$\\begin{aligned}&\\det(-x,-v_1,\\ldots,-v_m)\\\\&\\quad=(-1)^{m+1}\\det(x,v_1,\\ldots,v_m).\\end{aligned}$$",
        "Write $\\sigma_m=(-1)^{m+1}$. In product frames the differential is block diagonal, with one antipodal differential on each block. Its orientation sign is $\\sigma_2\\sigma_k$."
      ],
      [
        "Decide orientability of the two quotients",
        "$$\\begin{aligned}k=2:\\quad \\sigma_2\\sigma_2&=(-1)^3(-1)^3=+1,\\\\k=3:\\quad \\sigma_2\\sigma_3&=(-1)^3(-1)^4=-1.\\end{aligned}$$",
        "For $k=2$ the product orientation is invariant and descends, so $Q_2$ is orientable. For $k=3$ the generator reverses orientation. The product of spheres is connected, so every orientation agrees everywhere with the product orientation or everywhere with its reverse. Reversing both the source and target orientation leaves the sign of $a$ unchanged. Thus no invariant orientation exists and $Q_3$ is nonorientable."
      ]
    ],
    "check": "An orientation-reversing map on each factor preserves the product orientation when both signs are negative."
  },
  "I.5": {
    "title": "A saddle with unequal coordinate scales",
    "body": "On $\\R^2$ let $X=4y\\,\\partial_x+x\\,\\partial_y$. Compute the flow through $(a,b)$ for all times. Sketch the trajectories near the origin with arrows on each branch. Construct coordinates straightening $X$ near $(0,1)$ and verify the coordinate expression.",
    "hint": "Look for $x+\\lambda y$ whose derivative is a constant multiple of itself. Use the line $x=0$ as a transverse section near the prescribed point.",
    "steps": [
      [
        "Find the expanding and contracting coordinates",
        "Along an integral curve $x'=4y$ and $y'=x$. If $u=x+\\lambda y$ is to satisfy $u'=\\lambda u$, then",
        "$$\\begin{aligned}u'&=4y+\\lambda x,\\\\\\lambda u&=\\lambda x+\\lambda^2 y,\\\\\\lambda^2&=4.\\end{aligned}$$",
        "Choose $u=x+2y$ and $v=x-2y$. Then",
        "$$\\begin{aligned}u'&=4y+2x=2u,\\\\v'&=4y-2x=-2v,\\\\(e^{-2t}u)'&=e^{-2t}(u'-2u)=0,\\\\(e^{2t}v)'&=e^{2t}(v'+2v)=0.\\end{aligned}$$",
        "The initial point gives $u=(a+2b)e^{2t}$ and $v=(a-2b)e^{-2t}$."
      ],
      [
        "Recover the flow",
        "Use $2x=u+v$ and $4y=u-v$.",
        "$$\\begin{aligned}x(t)&=\\tfrac12(a+2b)e^{2t}\\\\&\\quad+\\tfrac12(a-2b)e^{-2t}\\\\&=a\\cosh(2t)+2b\\sinh(2t),\\\\y(t)&=\\tfrac14(a+2b)e^{2t}\\\\&\\quad-\\tfrac14(a-2b)e^{-2t}\\\\&=\\tfrac a2\\sinh(2t)+b\\cosh(2t).\\end{aligned}$$",
        "Thus $\\varphi_t(a,b)=(x(t),y(t))$ exists for all $t\\in\\R$ and $\\varphi_0=\\id$. In $u,v$ coordinates two successive times multiply the first component by $e^{2s}e^{2t}=e^{2(s+t)}$ and the second by $e^{-2(s+t)}$. This proves the flow law."
      ],
      [
        "Draw the phase portrait",
        "The product of the two new coordinates is constant.",
        "$$\\begin{aligned}x^2-4y^2&=(x+2y)(x-2y)=uv\\\\&=(a+2b)(a-2b)=a^2-4b^2.\\end{aligned}$$",
        "The origin is fixed. On $x=2y$ we have $v=0$ and $u$ grows in absolute value, so arrows point outwards. On $x=-2y$ we have $u=0$ and $v$ contracts, so arrows point inwards.",
        "Positive levels open left and right, negative levels open up and down. For $r>0$ their vertex arrows follow from",
        "$$\\begin{aligned}X(\\pm r,0)&=(0,\\pm r),\\\\ X(0,\\pm r)&=(\\pm4r,0).\\end{aligned}$$",
        "On each remaining branch $u\\to0$ as $t\\to-\\infty$ and $v\\to0$ as $t\\to+\\infty$. Hence the direction runs from the asymptote $x=-2y$ towards $x=2y$."
      ],
      [
        "Flow from a transverse segment",
        "The segment $\\sigma(r)=(0,r)$ near $r=1$ has vertical tangent while $X(0,r)=(4r,0)$ is horizontal and nonzero. Put $C=\\cosh(2t)$ and $S=\\sinh(2t)$.",
        "$$\\begin{aligned}F(t,r)&=\\varphi_t(0,r)=(2rS,rC),\\\\DF&=\\begin{pmatrix}4rC&2S\\\\2rS&C\\end{pmatrix},\\\\\\det DF&=4r(C^2-S^2)=4r.\\end{aligned}$$",
        "Since $F(0,1)=(0,1)$ and the determinant is $4$ there, the inverse function theorem gives local coordinates."
      ],
      [
        "Solve for both coordinates and check the field",
        "On $2y>|x|$ both $2y+x$ and $2y-x$ are positive. Their product recovers the section parameter and their ratio recovers time.",
        "$$\\begin{aligned}2y\\pm x&=2r(C\\pm S)=2re^{\\pm2t},\\\\4y^2-x^2&=4r^2,\\\\\\frac{2y+x}{2y-x}&=e^{4t},\\\\ r&=\\tfrac12\\sqrt{4y^2-x^2},\\\\ t&=\\tfrac14\\log\\frac{2y+x}{2y-x}.\\end{aligned}$$",
        "Finally differentiate the parametrization along the first coordinate direction.",
        "$$\\begin{aligned}dF(\\partial_t)&=(4rC,2rS)\\\\&=(4y,x)=X(F(t,r)).\\end{aligned}$$",
        "Thus $X=\\partial_t$ in the coordinates $(t,r)$."
      ]
    ],
    "check": "The expanding eigenvalue is $2$. The new time coordinate must satisfy $Xt=1$, which fixes the factor in front of the logarithm."
  },
  "I.6": {
    "title": "Differentiating a field carried back by a flow",
    "body": "Let $X,Y$ be smooth fields on $M$, let $\\psi_t$ be the local flow of $X$ and set $p_t=\\psi_t(p)$. Prove $[X,Y](p)=\\lim_{t\\to0}\\frac{(d\\psi_{-t})_{p_t}Y(p_t)-Y(p)}{t}$ and explain the role of the differential. Verify the formula on $\\R^2$ for $X=x\\partial_x-2y\\partial_y$ and $Y=y^2\\partial_x+x\\partial_y$.",
    "hint": "The point now moves forwards and the differential acts backwards. First differentiate at a fixed point and then include the motion of the point.",
    "steps": [
      [
        "Identify the vector space of the quotient",
        "For small $t$, $\\psi_{-t}(p_t)=p$ by the flow law. Consequently",
        "$$\\begin{aligned}(d\\psi_{-t})_{p_t}&:T_{p_t}M\\to T_pM,\\\\W(t)&=(d\\psi_{-t})_{p_t}Y(p_t),\\\\W(0)&=Y(p).\\end{aligned}$$",
        "The vector $Y(p_t)$ starts in a possibly different tangent space. The differential carries it to $T_pM$, where the difference $W(t)-Y(p)$ is defined."
      ],
      [
        "Apply the vectors to a test function",
        "For smooth $f$ near $p$, put $F(t,q)=f(\\psi_{-t}(q))$ and $h(t,q)=Y_q(F(t,\\cdot))$. The chain rule gives",
        "$$\\begin{aligned}W(t)f&=d(f\\circ\\psi_{-t})_{p_t}Y(p_t)\\\\&=h(t,p_t),\\\\h(0,q)&=Yf(q).\\end{aligned}$$",
        "Holding $q$ fixed we obtain $\\partial_t F(0,q)=-df_q X(q)=-Xf(q)$. The coefficients of $Y$ are independent of time, so smoothness gives",
        "$$\\begin{aligned}\\partial_t h(0,q)&=\\sum_i Y^i(q)\\partial_i\\partial_t F(0,q)\\\\&=-\\sum_i Y^i(q)\\partial_i(Xf)(q)\\\\&=-Y(Xf)(q).\\end{aligned}$$"
      ],
      [
        "Differentiate the moving point",
        "The curve $p_t$ has velocity $X(p)$ at $0$. Thus",
        "$$\\begin{aligned}\\left.\\frac{d}{dt}\\right|_0 W(t)f&=\\partial_t h(0,p)\\\\&\\quad+d(h(0,\\cdot))_pX(p)\\\\&=-Y(Xf)(p)+d(Yf)_pX(p)\\\\&=X(Yf)(p)-Y(Xf)(p)\\\\&=[X,Y](p)f.\\end{aligned}$$",
        "For each coordinate function $x^i$, the value $W(t)x^i$ equals the $i$th component in the coordinate basis at $p$. Applying the calculation to all $x^i$ proves componentwise convergence, hence",
        "$$\\lim_{t\\to0}\\frac{W(t)-Y(p)}{t}=[X,Y](p).$$"
      ],
      [
        "Calculate the transported field in the plane",
        "Let $p=(a,b)$. The equations $x'=x$ and $y'=-2y$ give $x=ae^t$ and $y=be^{-2t}$. The inverse flow is linear, so its derivative at $p_t$ is the same diagonal matrix at every point.",
        "$$\\begin{aligned}Y(p_t)&=(b^2e^{-4t},ae^t),\\\\(d\\psi_{-t})_{p_t}&=\\begin{pmatrix}e^{-t}&0\\\\0&e^{2t}\\end{pmatrix},\\\\W(t)&=(b^2e^{-5t},ae^{3t}).\\end{aligned}$$",
        "Since $\\lim_{t\\to0}(e^{ct}-1)/t=c$,",
        "$$\\begin{aligned}\\frac{W(t)-Y(p)}t&=\\left(b^2\\frac{e^{-5t}-1}t,a\\frac{e^{3t}-1}t\\right)\\\\&\\longrightarrow(-5b^2,3a).\\end{aligned}$$"
      ],
      [
        "Verify the bracket independently",
        "Apply the commutator to $x$ and $y$, keeping the derivatives of both fields.",
        "$$\\begin{aligned}[X,Y]x&=X(y^2)-Y(x)\\\\&=2y(-2y)-y^2=-5y^2,\\\\{}[X,Y]y&=X(x)-Y(-2y)\\\\&=x+2x=3x.\\end{aligned}$$",
        "At $(a,b)$ the components agree with the limit. Differentiating $Y(p_t)$ alone would have given $(-4b^2,a)$ and missed the change due to the differential."
      ]
    ],
    "check": "For the first component the field coefficient contributes $e^{-4t}$ and the differential contributes $e^{-t}$. Their product explains the coefficient $-5$."
  },
  "I.7": {
    "title": "A translated family of invariant tori",
    "body": "On $\\R^3$ put $w=z-1$ and $r^2=x^2+y^2$. Let $X=-2y\\partial_x+2x\\partial_y$ and $Y=2xw\\partial_x+2yw\\partial_y+(w^2+9-r^2)\\partial_z$. Prove $[X,Y]=0$, find the rank of their span at every point, identify the two exceptional leaves and determine the major and minor radii of every regular torus.",
    "hint": "Look for a first integral of the form $(r^2+w^2+b)/r$ by computing its derivative for arbitrary constant $b$. Treat the axis separately.",
    "steps": [
      [
        "Compute the bracket in Cartesian coordinates",
        "We have $Xx=-2y$, $Xy=2x$, $Xw=Xz=0$. Thus $X(r^2)=2x(-2y)+2y(2x)=0$. Now compute",
        "$$\\begin{aligned}[X,Y]x&=X(2xw)-Y(-2y)\\\\&=-4yw+4yw=0,\\\\{}[X,Y]y&=X(2yw)-Y(2x)\\\\&=4xw-4xw=0,\\\\{}[X,Y]z&=X(w^2+9-r^2)-Y(0)\\\\&=2wXw-X(r^2)=0.\\end{aligned}$$",
        "All components vanish, including on the axis."
      ],
      [
        "Find the orbit on the axis",
        "If $r=0$, then $X=0$ and $Y=(w^2+9)\\partial_z\\ne0$. Both are tangent to the axis, so the rank there is one. Along $Y$ the variable $w=z-1$ satisfies",
        "$$\\begin{aligned}w'&=w^2+9,\\\\\\frac{d}{dt}\\arctan(w/3)&=\\frac{3w'}{9+w^2}=3,\\\\w(t)&=3\\tan(3t+\\alpha),\\\\\\alpha&=\\arctan(w(0)/3).\\end{aligned}$$",
        "As $3t+\\alpha$ ranges from $-\\pi/2$ to $\\pi/2$, the height $z=1+w$ ranges over $\\R$. The entire axis is one leaf."
      ],
      [
        "Find the rank away from the axis",
        "For $r>0$, write $x=r\\cos\\theta$ and $y=r\\sin\\theta$. Then $\\partial_\\theta=-y\\partial_x+x\\partial_y$ and $r\\partial_r=x\\partial_x+y\\partial_y$. Since $\\partial_z=\\partial_w$,",
        "$$\\begin{aligned}X&=2\\partial_\\theta,\\\\Y&=2rw\\partial_r+(w^2+9-r^2)\\partial_w.\\end{aligned}$$",
        "The first vector is nonzero and purely angular. Dependence is therefore equivalent to $Y=0$.",
        "$$\\begin{aligned}2rw=0,\\quad r>0&\\implies w=0,\\\\w^2+9-r^2=0&\\implies r=3.\\end{aligned}$$",
        "The second rank-one leaf is the circle $z=1$, $x^2+y^2=9$. It is a single orbit since $\\theta'=2$ under $X$ and $Y=0$ there. Everywhere else the rank is two."
      ],
      [
        "Derive the conserved quantity",
        "Set $N_b=r^2+w^2+b$. Differentiating along $Y$ gives",
        "$$\\begin{aligned}YN_b&=2r(2rw)+2w(w^2+9-r^2)\\\\&=2w(r^2+w^2+9),\\\\Y(N_b/r)&=\\frac{rYN_b-N_bYr}{r^2}\\\\&=\\frac{2w}{r}(9-b).\\end{aligned}$$",
        "Choose $b=9$ and put $f=N_9/r$. Then $Yf=0$ and $Xf=2\\partial_\\theta f=0$. Subtract the smallest possible value by completing a square.",
        "$$f-6=\\frac{(r-3)^2+w^2}{r}\\ge0.$$",
        "Equality holds precisely on the exceptional circle."
      ],
      [
        "Verify the regular level condition",
        "Differentiate $f=r+(w^2+9)/r$.",
        "$$\\begin{aligned}df&=\\left(1-\\frac{w^2+9}{r^2}\\right)dr+\\frac{2w}{r}\\,dw,\\\\df=0&\\iff w=0,\\quad r=3.\\end{aligned}$$",
        "Thus every level $f=c>6$ is regular. Its tangent plane $\\ker df$ contains the two independent fields and consequently equals their span."
      ],
      [
        "Read off the radii and prove maximality",
        "$$\\begin{aligned} f=c&\\iff r^2+w^2+9=cr\\\\&\\iff(r-c/2)^2+w^2=c^2/4-9.\\end{aligned}$$",
        "Let $R=c/2$ and $\\rho=\\sqrt{c^2/4-9}$. Since $R^2-\\rho^2=9$, we have $R>\\rho>0$. The meridian circle stays in $r>0$. Rotating it around the axis gives",
        "$$\\begin{aligned}r&=R+\\rho\\cos u,\\\\(x,y)&=(r\\cos\\theta,r\\sin\\theta),\\\\z&=1+\\rho\\sin u.\\end{aligned}$$",
        "The two circle parameters vary independently and can be recovered as $(x/r,y/r)$ and $((r-R)/\\rho,(z-1)/\\rho)$. Thus each level is a connected torus of major radius $R$ and minor radius $\\rho$.",
        "On a connected regular integral surface every tangent vector annihilates $f$, so $f$ is constant there. It lies in one of these levels. Since the entire level is already an integral surface, each torus is a maximal regular leaf."
      ]
    ],
    "check": "The exceptional circle has radius $3$ in the plane $z=1$. On every regular torus the squared major radius minus the squared minor radius is $9$."
  },
  "I.8": {
    "title": "Orthogonal planes around a missing axis",
    "body": "Let $U=\\{(x,y,z)\\in\\R^3:x^2+y^2>0\\}$, $s=x^2+y^2$ and $X=(2x-y/s,\\,2y+x/s,\\,2)$. Prove $X$ is nowhere zero and curl-free. Show that $X^\\perp$ is involutive, construct a local potential and identify its leaves. Decide whether the same field admits a single real-valued potential on all of $U$.",
    "hint": "The polar angle has local differential $(-y\\,dx+x\\,dy)/s$. Check what happens to its integral once around the omitted axis.",
    "steps": [
      [
        "Check the curl",
        "Write $X=(P,Q,R)$. Its third component $R=2$ ensures $X\\ne0$ and the first two components are independent of $z$. Therefore $R_y-Q_z=P_z-R_x=0$. Since $s_x=2x$ and $s_y=2y$,",
        "$$\\begin{aligned}Q_x&=\\frac{s-2x^2}{s^2}=\\frac{y^2-x^2}{s^2},\\\\P_y&=-\\frac{s-2y^2}{s^2}=\\frac{y^2-x^2}{s^2},\\\\Q_x-P_y&=0.\\end{aligned}$$",
        "All components of $\\operatorname{curl}X$ vanish."
      ],
      [
        "Check involutivity without choosing an angle",
        "Define $\\omega=P\\,dx+Q\\,dy+2\\,dz$. Then $\\omega(V)=\\langle X,V\\rangle$ and $\\omega(\\partial_z)=2$. Its kernel is a smooth plane field, spanned by $\\partial_x-(P/2)\\partial_z$ and $\\partial_y-(Q/2)\\partial_z$. The preceding derivatives give",
        "$$\\begin{aligned}d\\omega&=P_y\\,dy\\wedge dx+Q_x\\,dx\\wedge dy\\\\&=(Q_x-P_y)\\,dx\\wedge dy=0.\\end{aligned}$$",
        "If $A,B$ are arbitrary sections of $\\ker\\omega$, the two functions $\\omega(A)$ and $\\omega(B)$ vanish. Hence",
        "$$\\begin{aligned}0=d\\omega(A,B)&=A(\\omega(B))-B(\\omega(A))\\\\&\\quad-\\omega([A,B])=-\\omega([A,B]).\\end{aligned}$$",
        "Thus the bracket remains in $X^\\perp$."
      ],
      [
        "Integrate on an angle patch",
        "Choose a local branch of $\\theta$ with $x=r\\cos\\theta$, $y=r\\sin\\theta$ and $r=\\sqrt s>0$. Differentiating gives",
        "$$\\begin{aligned}dx&=\\cos\\theta\\,dr-r\\sin\\theta\\,d\\theta,\\\\dy&=\\sin\\theta\\,dr+r\\cos\\theta\\,d\\theta,\\\\x\\,dy-y\\,dx&=r^2(\\cos^2\\theta+\\sin^2\\theta)d\\theta\\\\&=s\\,d\\theta.\\end{aligned}$$",
        "Consequently",
        "$$\\begin{aligned}\\omega&=2x\\,dx+2y\\,dy+2\\,dz\\\\&\\quad+\\frac{x\\,dy-y\\,dx}{s}\\\\&=d(s+2z+\\theta).\\end{aligned}$$",
        "The local potential is $f=r^2+2z+\\theta$. Since $f_z=2$, each level is regular with tangent space $\\ker df=X^\\perp$. Its equation is $z=(c-r^2-\\theta)/2$."
      ],
      [
        "Describe the complete leaves",
        "Two angle branches differ by a multiple of $2\\pi$. Thus $e^{if}$ is single-valued on $U$ and constant along every connected integral surface, since its differential is locally $ie^{if}\\omega$. For fixed $c$ modulo $2\\pi$ set",
        "$$\\begin{aligned}\\Phi_c(r,t)&=(r\\cos t,r\\sin t,(c-r^2-t)/2),\\\\&\\qquad r>0,\\quad t\\in\\R.\\end{aligned}$$",
        "Every point in its image satisfies $e^{if}=e^{ic}$. Conversely at any point in that level choose $r=\\sqrt s$ and $t=c-s-2z$. The equation says $t\\equiv\\theta\\pmod{2\\pi}$, so $\\Phi_c(r,t)$ recovers the point.",
        "The image is connected because the parameter domain is connected. Locally it is a regular level of $f$. Hence it is a full leaf. The constants $c$ and $c+2\\pi$ label the same leaf."
      ],
      [
        "Test for a global real potential",
        "Travel once around $\\gamma(t)=(\\cos t,\\sin t,0)$ for $0\\le t\\le2\\pi$. Along this curve $s=1$, $ds=dz=0$ and",
        "$$\\begin{aligned}\\omega(\\dot\\gamma)&=\\cos^2t+\\sin^2t=1,\\\\\\int_\\gamma\\omega&=\\int_0^{2\\pi}1\\,dt=2\\pi.\\end{aligned}$$",
        "If $\\omega=dF$ with $F:U\\to\\R$ smooth, this integral would equal $F(\\gamma(2\\pi))-F(\\gamma(0))=0$. The contradiction rules out a global real potential."
      ]
    ],
    "check": "Local real potentials determine the tangent planes even when the global leaf parameter is an angle modulo $2\\pi$."
  },
  "I.9": {
    "title": "A wider catenoid and a descending helicoid",
    "body": "Let $C$ be the surface $x^2+y^2=4\\cosh^2(z/2)$ and let $H$ be the helicoid obtained by rotating a horizontal line through the origin by angle $\\theta$ while lowering it by $2\\theta$. Give both surfaces their induced Euclidean metrics. Parametrize them, compute their first fundamental forms and find an explicit local isometry. Can any global isometry exist?",
    "hint": "Use the actual height $z$ on the catenoid. If the signed helicoid radius is $h(z)$, match the angular coefficients and check the coefficient of $dz^2$ separately.",
    "steps": [
      [
        "Choose parameters and domains",
        "Write $c=\\cosh(z/2)$ and $s=\\sinh(z/2)$. The positive horizontal radius of the catenoid is $2c$. Let $\\theta$ range in a single open angle branch on $C$ and use a signed coordinate $r$ along the ruling of $H$.",
        "$$\\begin{aligned}C(\\theta,z)&=(2c\\cos\\theta,2c\\sin\\theta,z),\\\\H(\\theta,r)&=(r\\cos\\theta,r\\sin\\theta,-2\\theta).\\end{aligned}$$",
        "Here $z,r\\in\\R$ and the helicoid angle can run over $\\R$. We use the same letters for the surfaces and their parametrizations."
      ],
      [
        "Compute the catenoid metric",
        "The chain rule gives $\\frac{d}{dz}(2c)=2s/2=s$. Thus",
        "$$\\begin{aligned}C_\\theta&=(-2c\\sin\\theta,2c\\cos\\theta,0),\\\\C_z&=(s\\cos\\theta,s\\sin\\theta,1).\\end{aligned}$$",
        "Take the three Euclidean inner products and use $c^2-s^2=1$.",
        "$$\\begin{aligned}\\langle C_\\theta,C_\\theta\\rangle&=4c^2(\\sin^2\\theta+\\cos^2\\theta)=4c^2,\\\\\\langle C_\\theta,C_z\\rangle&=-2cs\\sin\\theta\\cos\\theta\\\\&\\quad+2cs\\cos\\theta\\sin\\theta=0,\\\\\\langle C_z,C_z\\rangle&=s^2(\\cos^2\\theta+\\sin^2\\theta)+1\\\\&=s^2+1=c^2.\\end{aligned}$$",
        "Hence $C^*g_C=4c^2\\,d\\theta^2+c^2\\,dz^2$. Its determinant is $4c^4>0$."
      ],
      [
        "Compute the helicoid metric",
        "Differentiate the descending height along with the two horizontal coordinates.",
        "$$\\begin{aligned}H_\\theta&=(-r\\sin\\theta,r\\cos\\theta,-2),\\\\H_r&=(\\cos\\theta,\\sin\\theta,0).\\end{aligned}$$",
        "$$\\begin{aligned}\\langle H_\\theta,H_\\theta\\rangle&=r^2(\\sin^2\\theta+\\cos^2\\theta)+4\\\\&=r^2+4,\\\\\\langle H_\\theta,H_r\\rangle&=-r\\sin\\theta\\cos\\theta\\\\&\\quad+r\\cos\\theta\\sin\\theta=0,\\\\\\langle H_r,H_r\\rangle&=\\cos^2\\theta+\\sin^2\\theta=1.\\end{aligned}$$",
        "Therefore $H^*g_H=(r^2+4)d\\theta^2+dr^2$. Its determinant $r^2+4$ stays positive even at $r=0$."
      ],
      [
        "Solve for the radial substitution",
        "For $T(\\theta,z)=(\\theta,h(z))$ equality of the angular coefficients gives",
        "$$\\begin{aligned}h(z)^2+4&=4c^2,\\\\h(z)^2&=4(c^2-1)=4s^2.\\end{aligned}$$",
        "Choose $h(z)=2\\sinh(z/2)$, which is smooth through $z=0$ and strictly increasing. Its derivative and inverse are",
        "$$h'(z)=c>0,\\qquad h^{-1}(r)=2\\operatorname{arsinh}(r/2).$$",
        "In particular $dr=c\\,dz$. Pull back the entire metric to check the second coefficient.",
        "$$\\begin{aligned}T^*(H^*g_H)&=(4s^2+4)d\\theta^2+c^2dz^2\\\\&=4c^2d\\theta^2+c^2dz^2=C^*g_C.\\end{aligned}$$",
        "On every angle patch $F=H\\circ T\\circ C^{-1}$ is a diffeomorphism onto its image. Since $C^*(F^*g_H)=C^*g_C$ there, $F$ preserves the metric."
      ],
      [
        "Check the obstruction to a global map",
        "The angle change $\\theta\\mapsto\\theta+2\\pi$ fixes $C(\\theta,z)$ while it changes the height on $H$ by $-4\\pi$. This particular formula therefore depends on the angle branch.",
        "To rule out all global isometries, let $(x,y,Z)$ be a point of the helicoid. Its parameters are recovered smoothly as",
        "$$\\begin{aligned}\\theta&=-Z/2,\\\\r&=x\\cos\\theta+y\\sin\\theta\\\\&=r(\\cos^2\\theta+\\sin^2\\theta).\\end{aligned}$$",
        "Thus the helicoid is diffeomorphic to $\\R^2$ and has trivial fundamental group. On the catenoid $(x,y,z)\\mapsto((x,y)/(2\\cosh(z/2)),z)$ is a diffeomorphism onto $S^1\\times\\R$, with inverse $(u,z)\\mapsto(2\\cosh(z/2)u,z)$. Contracting the second coordinate to zero gives a deformation retraction onto $S^1$.",
        "The fundamental group of the catenoid is consequently $\\mathbb Z$. A global isometry would induce an isomorphism between this group and the trivial group, which is impossible."
      ]
    ],
    "check": "The helicoid has twice the vertical speed, which contributes $4$ to its angular metric coefficient. The radius substitution must include a factor of $2$."
  },
  "I.10": {
    "title": "A flat torus with rotated periods",
    "body": "Let $\\Lambda$ be the lattice in $\\R^2$ generated by $a=(3,4)$ and $b=(-8,6)$. Give $T=\\R^2/\\Lambda$ the metric induced by the Euclidean metric on $\\R^2$. Construct an explicit isometric embedding $T\\hookrightarrow\\R^4$. Verify descent, smoothness, injectivity, the induced metric and the embedding property.",
    "hint": "First project onto the two unit vectors parallel to the lattice generators. Their periods are the lengths of those generators, which determine two different circle radii.",
    "steps": [
      [
        "Choose orthonormal coordinates",
        "The generator lengths and inner product are",
        "$$\\begin{aligned}\\|a\\|^2&=3^2+4^2=25,\\\\\\|b\\|^2&=(-8)^2+6^2=100,\\\\\\langle a,b\\rangle&=-24+24=0.\\end{aligned}$$",
        "Thus $e_1=a/5=(3/5,4/5)$ and $e_2=b/10=(-4/5,3/5)$ form an orthonormal basis. For $p=(x,y)=u e_1+v e_2$,",
        "$$u=\\frac{3x+4y}{5},\\qquad v=\\frac{-4x+3y}{5}.$$",
        "Writing $p'=p+ma+nb$ for integers $m,n$ gives",
        "$$p'=(u+5m)e_1+(v+10n)e_2.$$",
        "Hence the two coordinates have independent periods $5$ and $10$."
      ],
      [
        "Construct two unit-speed circles",
        "For period $L>0$, set $\\alpha_L(t)=2\\pi t/L$ and",
        "$$h_L(t)=\\frac{L}{2\\pi}(\\cos\\alpha_L(t),\\sin\\alpha_L(t)).$$",
        "Since $\\alpha_L'=2\\pi/L$, the radius cancels the angular speed.",
        "$$\\begin{aligned}h_L'(t)&=(-\\sin\\alpha_L(t),\\cos\\alpha_L(t)),\\\\\\|h_L'(t)\\|^2&=\\sin^2\\alpha_L(t)+\\cos^2\\alpha_L(t)=1.\\end{aligned}$$",
        "With $A=2\\pi u/5$ and $B=\\pi v/5$, define the lift $\\widetilde F(p)=(h_5(u),h_{10}(v))$. Explicitly its four components are",
        "$$\\widetilde F(p)=\\begin{pmatrix}\\tfrac5{2\\pi}\\cos A\\\\\\tfrac5{2\\pi}\\sin A\\\\\\tfrac5\\pi\\cos B\\\\\\tfrac5\\pi\\sin B\\end{pmatrix}.$$"
      ],
      [
        "Descend and prove smoothness",
        "Under a lattice translation the two angles become",
        "$$\\begin{aligned}\\frac{2\\pi(u+5m)}5&=A+2\\pi m,\\\\\\frac{\\pi(v+10n)}5&=B+2\\pi n.\\end{aligned}$$",
        "Both circle pairs stay unchanged. Thus $F([p])=\\widetilde F(p)$ is well defined. Every nonzero lattice vector satisfies",
        "$$\\|ma+nb\\|^2=25m^2+100n^2\\ge25.$$",
        "The quotient map $\\pi$ is therefore injective on any open ball $D$ of radius $2$, and the translates of that ball are disjoint. In the corresponding quotient coordinates $F=\\widetilde F\\circ(\\pi|_{D})^{-1}$ is smooth."
      ],
      [
        "Prove that equal images represent one class",
        "Suppose $F([p])=F([p'])$. For each pair the cosines and sines agree. For angles $A,A'$ this implies",
        "$$\\begin{aligned}\\cos(A'-A)&=\\cos A'\\cos A+\\sin A'\\sin A\\\\&=\\cos^2 A+\\sin^2 A=1.\\end{aligned}$$",
        "Thus $A'-A\\in2\\pi\\mathbb Z$, and the second pair similarly gives $B'-B\\in2\\pi\\mathbb Z$. Solving the two angle equations,",
        "$$\\begin{aligned}u'-u&=5m,\\quad v'-v=10n,\\\\p'-p&=5me_1+10ne_2\\\\&=ma+nb\\in\\Lambda.\\end{aligned}$$",
        "This is exactly $[p']=[p]$."
      ],
      [
        "Compute the first fundamental form",
        "The coordinate derivatives occupy orthogonal planes and each has unit length.",
        "$$\\begin{aligned}\\partial_u\\widetilde F&=(h_5'(u),0),\\\\\\partial_v\\widetilde F&=(0,h_{10}'(v)),\\\\\\widetilde F^*g_{\\R^4}&=du^2+dv^2.\\end{aligned}$$",
        "Expand this quadratic form in the original coordinates.",
        "$$\\begin{aligned}25(du^2+dv^2)&=(3\\,dx+4\\,dy)^2\\\\&\\quad+(-4\\,dx+3\\,dy)^2\\\\&=9\\,dx^2+24\\,dx\\,dy+16\\,dy^2\\\\&\\quad+16\\,dx^2-24\\,dx\\,dy+9\\,dy^2\\\\&=25(dx^2+dy^2).\\end{aligned}$$",
        "Dividing by $25$ recovers the Euclidean metric. Since $F\\circ\\pi=\\widetilde F$ and $\\pi$ is a local isometry,",
        "$$\\begin{aligned}\\pi^*(F^*g_{\\R^4})&=\\widetilde F^*g_{\\R^4}\\\\&=dx^2+dy^2=\\pi^*g_T.\\end{aligned}$$",
        "At each point $d\\pi$ is invertible, so $F^*g_{\\R^4}=g_T$. In particular $\\|dF(V)\\|^2=g_T(V,V)$ vanishes only for $V=0$. Hence $F$ is an immersion."
      ],
      [
        "Prove the embedding property",
        "Subtract $\\lfloor u/5\\rfloor a+\\lfloor v/10\\rfloor b$ from each representative. Its new coordinates lie in $[0,5)\\times[0,10)$. Thus the closed rectangle in the orthonormal coordinates maps onto $T$, proving compactness.",
        "A continuous injection from a compact space into $\\R^4$ is a homeomorphism onto its image because it takes closed sets to compact, hence closed, sets. Together with the metric calculation and injective differential, this proves that $F$ is an isometric embedding."
      ]
    ],
    "check": "The two periods are $5$ and $10$. Unit-speed circles with these periods have radii $5/(2\\pi)$ and $5/\\pi$, respectively."
  }
};
