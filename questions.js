const bank = {
  "A1": {
    "analogy": "A seat has a row and number in the theatre and a grid reference on the fire plan. Locate the seat using the ticket, then read its coordinates on the plan.",
    "takeaway": "Follow the point. First $x_\\alpha$ takes you into $M$, then $x_\\beta^{-1}$ reads off the new coordinates.",
    "worked": "Find the change of coordinates from the upper hemisphere to the right hemisphere of $S^2$.",
    "steps": [
      "On the open unit disk use $x_\\alpha(u,v)=(u,v,\\sqrt{1-u^2-v^2})$ and $x_\\beta(s,t)=(\\sqrt{1-s^2-t^2},s,t)$.",
      "Both descriptions apply when the first and third components are positive. In the first disk this requires $u>0$.",
      "The inverse $x_\\beta^{-1}$ keeps components two and three. Hence $x_\\beta^{-1}\\circ x_\\alpha(u,v)=(v,\\sqrt{1-u^2-v^2})$.",
      "The inverse change is $(s,t)\\mapsto(\\sqrt{1-s^2-t^2},s)$ for $t>0$. Both square roots have positive arguments."
    ],
    "definition": {
      "q": "What is the transition from $\\alpha$ to $\\beta$ on their overlap $W$?",
      "options": [
        "$x_\\beta^{-1}\\circ x_\\alpha$ on $x_\\alpha^{-1}(W)$.",
        "$x_\\alpha^{-1}\\circ x_\\beta$ on $x_\\beta^{-1}(W)$.",
        "$x_\\alpha\\circ x_\\beta^{-1}$ on $W$."
      ],
      "reasons": [
        "Inputs are $\\alpha$ coordinates and outputs are $\\beta$ coordinates.",
        "This is the reverse transition.",
        "This starts at a point of $M$ and may even be undefined if the parameter domains differ."
      ]
    },
    "exercise": {
      "q": "On $S^2$, $x_\\alpha$ keeps the first two coordinates as parameters and $x_\\beta$ keeps the last two. On their overlap $x_1,x_3>0$, where does $T_{\\beta\\alpha}$ send $(2/7,3/7)$?",
      "options": [
        "$(3/7,6/7)$",
        "$(2/7,6/7)$",
        "$(6/7,3/7)$"
      ],
      "reasons": [
        "The missing component is $\\sqrt{1-13/49}=6/7$. Keep the last two components.",
        "The first coordinate is discarded by $x_\\beta^{-1}$.",
        "The new coordinates record the second component before the third."
      ]
    },
    "proof": {
      "q": "Which argument proves the cocycle identity $T_{\\gamma\\beta}\\circ T_{\\beta\\alpha}=T_{\\gamma\\alpha}$?",
      "options": [
        "Restrict to the triple overlap and cancel $x_\\beta\\circ x_\\beta^{-1}$.",
        "Cancel on the entire $\\alpha,\\gamma$ overlap since every chart covers it.",
        "Use injectivity of $x_\\gamma$ to identify all three coordinate tuples."
      ],
      "reasons": [
        "For $p=x_\\alpha(u)$ in all three images, the middle maps return $p$, leaving $x_\\gamma^{-1}(p)$.",
        "A point in two images may lie outside the third.",
        "Injectivity compares inputs of the same map. Different parametrizations can give different tuples."
      ]
    }
  },
  "A2": {
    "analogy": "A street atlas can accept a new page if it agrees smoothly with every old page on overlaps.",
    "takeaway": "Compatibility fixes each point. A diffeomorphism may move it.",
    "worked": "In Homework I.1, how can the cubic and identity parametrizations be incompatible yet define diffeomorphic manifolds?",
    "steps": [
      "Call the two copies of the line $M_\\alpha$ and $M_\\beta$, with $x_\\alpha(t)=t^3$ and $x_\\beta(t)=t$.",
      "For the same point, $x_\\alpha^{-1}\\circ x_\\beta(t)=\\sqrt[3]{t}$. The difference quotient at zero is $t^{-2/3}$, unbounded as $t\\to0$.",
      "Instead define $F(x_\\alpha(t))=x_\\beta(t)$. In underlying point labels this says $F(p)=\\sqrt[3]{p}$.",
      "In the chosen coordinates $x_\\beta^{-1}\\circ F\\circ x_\\alpha(t)=t$. The inverse also has identity coordinate expression. Thus $F$ is a diffeomorphism."
    ],
    "definition": {
      "q": "What makes a differentiable atlas maximal?",
      "options": [
        "It contains every parametrization compatible with its members.",
        "Its coordinate neighbourhoods have maximal size.",
        "It covers each point exactly once."
      ],
      "reasons": [
        "Adding any missing compatible parametrization would contradict maximality.",
        "Even restrictions to smaller open domains belong to a maximal atlas.",
        "A point may have several descriptions."
      ]
    },
    "exercise": {
      "q": "For $x_\\alpha(t)=t^3$, which set is open in the induced topology on the line?",
      "options": [
        "$(-8,1)$",
        "$[-8,1)$",
        "$\\{0\\}$"
      ],
      "reasons": [
        "The inverse image $(-2,1)$ is open.",
        "Its inverse image contains its left endpoint $-2$.",
        "Its inverse image is the singleton $\\{0\\}$, which contains no interval about zero."
      ]
    },
    "proof": {
      "q": "Why are two parametrizations compatible if both are compatible with an entire atlas?",
      "options": [
        "At each common point choose an atlas page through it. Factor the transition through that page locally.",
        "Choose one atlas page meeting both images. Its transition formulas hold on the entire overlap.",
        "The two maps are injective, so each transition has an invertible derivative."
      ],
      "reasons": [
        "Compatibility gives open parameter neighbourhoods and smooth maps in both directions. These neighbourhoods cover the overlap.",
        "A page meeting both images need not cover every common point.",
        "A bijective smooth map such as $t\\mapsto t^3$ can have zero derivative."
      ]
    }
  },
  "A3": {
    "analogy": "Cyclists passing the same spot with equal velocity measure the same instantaneous temperature change, even if their routes then diverge.",
    "takeaway": "Two velocities at $p$ agree if they differentiate every local smooth function in the same way.",
    "worked": "At the north pole $p=(0,0,1)$ of $S^2$, identify the velocity of $\\alpha(t)=(2t,-t,\\sqrt{1-5t^2})$ in three ways.",
    "steps": [
      "Use the upper parametrization $x(u,v)=(u,v,\\sqrt{1-u^2-v^2})$. Then $x^{-1}\\circ\\alpha(t)=(2t,-t)$, with derivative $(2,-1)$.",
      "Apply $dx_0$ to that pair. The coordinate basis gives $\\alpha'(0)=2\\partial_u-\\partial_v$ at $p$.",
      "For every smooth $f$, the chain rule gives $(f\\circ\\alpha)'(0)=2\\partial_u(f\\circ x)(0)-\\partial_v(f\\circ x)(0)$. This is precisely the action of that basis combination.",
      "In ambient coordinates the third derivative component at zero is $-5t/\\sqrt{1-5t^2}$ evaluated at $0$. Thus the inclusion sends the velocity to $(2,-1,0)$."
    ],
    "definition": {
      "q": "Which rule must a linear derivation $v$ at $p$ satisfy?",
      "options": [
        "$v(fh)=(vf)h(p)+f(p)(vh)$",
        "$v(fh)=(vf)(vh)$",
        "$v(fh)=(vf)h(p)-f(p)(vh)$"
      ],
      "reasons": [
        "Differentiate the product $(f\\circ\\alpha)(h\\circ\\alpha)$ at zero.",
        "Set $h=1$. The right side vanishes for a derivation, whereas $v(f)$ may be nonzero.",
        "Exchanging the factors changes the sign, although $fh=hf$."
      ]
    },
    "exercise": {
      "q": "For $\\alpha(t)=(2t,-t,\\sqrt{1-5t^2})$ and $f(x,y,z)=xz+3y$, find $\\alpha'(0)f$.",
      "options": [
        "$-1$",
        "$2$",
        "$0$"
      ],
      "reasons": [
        "Along the curve $f=2t\\sqrt{1-5t^2}-3t$. Its derivative at zero is $2-3$.",
        "This accounts for $xz$ alone. The term $3y$ contributes $-3$.",
        "The function value at the pole vanishes, but its rate of change need not."
      ]
    },
    "proof": {
      "q": "Why does equality of coordinate velocities in one parametrization imply equality in every other one?",
      "options": [
        "Apply the derivative of the transition at the common base point to both velocities.",
        "All transitions have identity derivative at the common base point.",
        "Any curves through one point coincide locally by uniqueness."
      ],
      "reasons": [
        "The chain rule multiplies both equal vectors by the same Jacobian, giving equal new components.",
        "The coordinate change $u\\mapsto 2u$ already has derivative $2$.",
        "Uniqueness requires an equation. Curves through one point can have different directions."
      ]
    }
  },
  "A4": {
    "analogy": "A moving hand casts a moving shadow. The projection of the hand determines how its velocity appears on the wall. Motion directly toward the light can disappear from the shadow.",
    "takeaway": "To push a velocity forward, map its curve and differentiate. To test it on a function, compose the function with the map first.",
    "worked": "Compute the differential of $\\varphi(x,y)=(x^2,xy)$ at $p=(1,2)$ on $v=(3,-1)$.",
    "steps": [
      "Take $\\alpha(t)=(1+3t,2-t)$. It starts at $p$ with velocity $v$.",
      "Compose to obtain $\\varphi(\\alpha(t))=(1+6t+9t^2,2+5t-3t^2)$.",
      "The linear terms give $d\\varphi_p(v)=(6,5)$ based at $\\varphi(p)=(1,2)$.",
      "For $f(u,w)=u-w$, this vector gives $6-5=1$. Equivalently, $v(f\\circ\\varphi)=v(x^2-xy)=1$."
    ],
    "definition": {
      "q": "For $\\varphi:M\\to N$ and $v\\in T_pM$, what is $(d\\varphi_p v)f$ for a local function $f$ on $N$?",
      "options": [
        "$v(f\\circ\\varphi)$",
        "$v(\\varphi\\circ f)$",
        "$(vf)\\circ\\varphi$"
      ],
      "reasons": [
        "The composite is defined near $p$, exactly where $v$ acts.",
        "The real output of $f$ generally cannot be fed to $\\varphi$.",
        "The function $f$ lives on the target. Moreover $v$ at a point produces a number."
      ]
    },
    "exercise": {
      "q": "For $\\varphi(x,y)=(x^2,xy)$, what is the kernel of $d\\varphi_{(0,2)}$?",
      "options": [
        "$\\operatorname{span}\\{(0,1)\\}$",
        "$\\operatorname{span}\\{(1,0)\\}$",
        "$\\mathbb{R}^2$"
      ],
      "reasons": [
        "At $(0,2)$ the differential sends $(a,b)$ to $(0,2a)$. Exactly $a=0$ gives zero.",
        "The image of $(1,0)$ is $(0,2)$.",
        "Although $\\varphi(0,2)=0$, varying $x$ changes the second component to first order."
      ]
    },
    "proof": {
      "q": "Which argument proves the chain rule for $\\psi\\circ\\varphi$?",
      "options": [
        "Apply $d\\psi_{\\varphi(p)}$ to the velocity of $\\varphi\\circ\\alpha$, where $\\alpha'(0)=v$.",
        "Multiply $d\\varphi_p$ by $d\\psi_p$ in the order $d\\varphi_p\\circ d\\psi_p$.",
        "Differentiate both curves separately and add the velocities."
      ],
      "reasons": [
        "This gives $(\\psi\\circ\\varphi\\circ\\alpha)'(0)$, exactly $d(\\psi\\circ\\varphi)_p v$.",
        "The output of $d\\varphi_p$ must enter $d\\psi_{\\varphi(p)}$. Reversing them usually fails even at the level of domains.",
        "Addition would require a common tangent space. Composition feeds the first velocity into the second differential."
      ]
    }
  },
  "A5": {
    "analogy": "Trace a wire shaped like a figure eight. You can pass smoothly through the crossing twice at nonzero speed.",
    "takeaway": "Check rank, injectivity, then continuity of the inverse on the image.",
    "worked": "Embed the flat circle of circumference one for Homework I.10.",
    "steps": [
      "Set $F([t])=(\\cos(2\\pi t),\\sin(2\\pi t))/(2\\pi)$ on $\\mathbb{R}/\\mathbb{Z}$. Adding an integer leaves both components unchanged.",
      "If $F([s])=F([t])$, the angles differ by an integer multiple of $2\\pi$. Thus $s-t\\in\\mathbb{Z}$ and $[s]=[t]$.",
      "Differentiate to get $F'(t)=(-\\sin(2\\pi t),\\cos(2\\pi t))$. Its norm is one, so the differential is injective and preserves lengths.",
      "The domain is compact and the plane Hausdorff. The continuous injection is a homeomorphism onto its image, hence an isometric embedding."
    ],
    "definition": {
      "q": "What is an embedding $\\varphi:M\\to N$?",
      "options": [
        "An immersion that is a homeomorphism onto its image.",
        "A differentiable injection with a continuous inverse on its image.",
        "An immersion whose image is a closed subset."
      ],
      "reasons": [
        "The inverse must be continuous in the subspace topology.",
        "The map $t\\mapsto t^3$ has these properties but fails immersion at zero.",
        "A circle traced twice has closed image and nonzero speed, but fails injectivity."
      ]
    },
    "exercise": {
      "q": "Let $F(t)=(\\cos(2\\pi t),\\sin(2\\pi t))/(2\\pi)$. What is the length of the image of $(3,4)$ under $d(F\\times F)$?",
      "options": [
        "$5$",
        "$7$",
        "$10\\pi$"
      ],
      "reasons": [
        "The unit tangents occupy disjoint coordinate pairs. Squared length is $9+16=25$.",
        "Adding lengths ignores the orthogonality of the two factors.",
        "Each radius $1/(2\\pi)$ cancels the angular factor $2\\pi$."
      ]
    },
    "proof": {
      "q": "Why does an injective immersion of compact $M$ have a continuous inverse on its image?",
      "options": [
        "Closed subsets are compact. Their images are compact, thus closed in Hausdorff $N$.",
        "Continuity sends open sets to open sets in $N$.",
        "Compactness makes every injective differential surjective."
      ],
      "reasons": [
        "These images are the inverse map’s preimages of closed sets.",
        "The inclusion of a circle into the plane fails this test.",
        "The circle inclusion has rank one in a two-dimensional target."
      ]
    }
  },
  "A6": {
    "analogy": "Draw a clockwise arrow on transparent film. Rotating the film preserves the arrow’s sense. Flipping the film reverses it.",
    "takeaway": "Ask whether a choice of positive basis can return consistently after every loop.",
    "worked": "How does swapping the coordinates of a surface affect its normal?",
    "steps": [
      "For a regular parametrization $x(u,v)$ the tangent vectors $x_u,x_v$ are independent. Hence $N=(x_u\\times x_v)/\\|x_u\\times x_v\\|$ is defined.",
      "Put $y(s,t)=x(t,s)$. Then $y_s=x_v$ and $y_t=x_u$ at the corresponding point.",
      "The cross product becomes $x_v\\times x_u=-x_u\\times x_v$. The new normal is $-N$.",
      "The transition $(u,v)\\mapsto(v,u)$ has determinant $0\\cdot0-1\\cdot1=-1$. The Jacobian sign records the same reversal."
    ],
    "definition": {
      "q": "Which condition is necessary and sufficient for a covering family of compatible parametrizations to be an oriented atlas?",
      "options": [
        "Every transition has positive Jacobian determinant throughout its domain.",
        "Every transition has a nonzero Jacobian determinant throughout its domain.",
        "Every transition has Jacobian determinant exactly one."
      ],
      "reasons": [
        "This keeps ordered coordinate bases in the same orientation class on overlaps.",
        "Every smooth change of coordinates already has this property. Negative signs remain possible.",
        "Positive rescaling preserves orientation even when it changes volume."
      ]
    },
    "exercise": {
      "q": "Which change of plane coordinates preserves orientation?",
      "options": [
        "$(u,v)\\mapsto(-v,2u)$",
        "$(u,v)\\mapsto(v,2u)$",
        "$(u,v)\\mapsto(-2u,v)$"
      ],
      "reasons": [
        "The determinant is $0-(-1)2=2>0$.",
        "The determinant is $0-2=-2$.",
        "The diagonal entries multiply to $-2$."
      ]
    },
    "proof": {
      "q": "Why does a continuous unit normal on a regular surface in $\\mathbb{R}^3$ imply orientability?",
      "options": [
        "Choose each local basis so its cross product points along the given normal. Overlap determinants must then be positive.",
        "A normal determines a unique ordered orthonormal basis of each tangent plane.",
        "Unit length forces the determinants of all transitions to equal one."
      ],
      "reasons": [
        "On a connected patch the alignment sign is continuous and never zero. Swapping coordinates corrects a negative sign. Cross products transform by the transition determinant.",
        "Rotating a positive orthonormal basis within its plane leaves the same normal.",
        "Normalizing a cross product discards its magnitude. Coordinate scales can still vary."
      ]
    }
  },
  "B1": {
    "analogy": "On a wind map each arrow belongs to one location. For a drifting balloon, combine the wind with the temperature gradient to estimate temperature change.",
    "takeaway": "A vector field picks one vector in each tangent space. Acting on a function gives a new function.",
    "worked": "Show that $X(x,y,z)=(-y,x,0)$ defines a differentiable field on $S^2$ and find its zeros.",
    "steps": [
      "Write $F(x,y,z)=x^2+y^2+z^2$. The sphere is the regular level $F=1$, so $T_pS^2=\\ker dF_p$.",
      "Compute $dF_p(X(p))=2x(-y)+2yx+2z\\cdot0=0$. Each vector lies in the correct tangent plane.",
      "The components are polynomial, hence smooth. Vanishing requires $x=y=0$, leaving the poles $z=\\pm1$."
    ],
    "definition": {
      "q": "Which map is a differentiable vector field on $M$?",
      "options": [
        "A smooth $X:M\\to TM$ satisfying $\\pi\\circ X=\\mathrm{id}_M$.",
        "Any smooth map $X:M\\to TM$, regardless of its projection.",
        "A smooth curve $\\alpha:I\\to M$ with specified velocity at each time."
      ],
      "reasons": [
        "The bundle projection $\\pi$ returns the base point, so $X(p)\\in T_pM$.",
        "A constant map to one vector over $q$ assigns the wrong base point at every $p\\ne q$.",
        "Its velocities are defined along one curve. A field on $M$ specifies vectors everywhere."
      ]
    },
    "exercise": {
      "q": "For $X(x,y,z)=(-y,x,0)$ and $f(x,y,z)=xy$, what is $Xf$?",
      "options": [
        "$x^2-y^2$",
        "$x^2+y^2$",
        "$-xy$"
      ],
      "reasons": [
        "Apply the product rule. $(Xx)y+x(Xy)=(-y)y+x(x)$.",
        "The first component of $X$ is $-y$, so the first contribution is negative.",
        "Multiplying $Xx$ and $Xy$ omits the product rule."
      ]
    },
    "proof": {
      "q": "Which argument gives the components $b_j$ of $X$ in coordinates $y_j$ from its components $a_i$ in coordinates $x_i$?",
      "options": [
        "Apply $X$ to $y_j$. Then $b_j=Xy_j=\\sum_i a_i\\,\\partial y_j/\\partial x_i$.",
        "Apply the inverse transition Jacobian to the column of old components.",
        "Keep all components fixed because the geometric vector stays fixed."
      ],
      "reasons": [
        "In the new basis $(\\partial/\\partial y_k)y_j=\\delta_{kj}$, so evaluating on $y_j$ recovers precisely $b_j$.",
        "If $y=2x$, a unit change in $x$ doubles the change in $y$. The inverse would halve it.",
        "Its basis changes. Keeping the same numerical components in a scaled basis changes the vector."
      ]
    }
  },
  "B2": {
    "analogy": "A drifting leaf follows the current wherever it arrives. A missing stretch of river can end its journey.",
    "takeaway": "An integral curve matches both direction and speed. Completeness asks for every starting point and every real time.",
    "worked": "Find the maximal integral curve of $X=x^2\\partial_x$ on $\\mathbb{R}$ through $x(0)=1$.",
    "steps": [
      "Near zero in time, $x(t)>0$ by continuity. The equation $x'=x^2$ gives $(1/x)'=-x'/x^2=-1$.",
      "Integrating gives $1/x(t)-1=-t$, hence $x(t)=1/(1-t)$.",
      "This solution works on $(-\\infty,1)$ and tends to infinity as $t\\to1^-$. No finite value extends it through time one, so the field is incomplete."
    ],
    "definition": {
      "q": "Which condition is necessary and sufficient for $\\alpha$ to be an integral curve of $X$ through $p$ at time zero?",
      "options": [
        "$\\alpha(0)=p$ and $\\alpha'(t)=X(\\alpha(t))$ throughout its interval.",
        "$\\alpha(0)=p$ and $\\alpha'(0)=X(p)$ at the initial instant.",
        "$\\alpha(0)=p$ and $\\alpha'(t)$ is a positive multiple of $X(\\alpha(t))$."
      ],
      "reasons": [
        "The derivative matches the prescribed vector at the current point.",
        "Many curves have the same initial tangent but bend away later.",
        "Running twice as fast generally violates the given differential equation."
      ]
    },
    "exercise": {
      "q": "On $\\mathbb{R}^2\\setminus\\{0\\}$ take $X=\\partial_x$ and $p=(1,0)$. What is $I(p)$?",
      "options": [
        "$(-1,\\infty)$",
        "$\\mathbb{R}\\setminus\\{-1\\}$",
        "$(-\\infty,1)$"
      ],
      "reasons": [
        "The curve $(1+t,0)$ hits the missing origin at $t=-1$. Keep the maximal interval containing zero.",
        "This domain is disconnected. A maximal integral curve through time zero lives on one interval.",
        "The origin lies behind the starting point in the direction of increasing time."
      ]
    },
    "proof": {
      "q": "Why must an integral curve starting at a zero of a smooth field stay there?",
      "options": [
        "The constant curve solves the equation. Uniqueness forces agreement on the common interval.",
        "A zero initial derivative forces any differentiable curve to be constant.",
        "Continuity forces a field vanishing at a point to vanish nearby."
      ],
      "reasons": [
        "In local coordinates smooth coefficients are locally Lipschitz. Local uniqueness extends along the interval.",
        "The curve $t\\mapsto t^2$ starts with zero derivative and moves immediately.",
        "The smooth field $x\\partial_x$ vanishes only at zero."
      ]
    }
  },
  "B3": {
    "analogy": "In a film of drifting leaves, one leaf traces an integral curve. Matching all starting positions to frame $t$ gives the flow map.",
    "takeaway": "Fix a point to obtain a trajectory. Fix a time to obtain a map. Running the flow backward gives its local inverse.",
    "worked": "Derive the saddle flow of $X=y\\partial_x+x\\partial_y$ in Homework I.5.",
    "steps": [
      "The equations are $x'=y$, $y'=x$. Add and subtract to get $(x+y)'=x+y$ and $(x-y)'=-(x-y)$.",
      "Starting at $(a,b)$ gives $x+y=(a+b)e^t$ and $x-y=(a-b)e^{-t}$.",
      "Adding these identities and dividing by two yields $x=a\\cosh t+b\\sinh t$. Subtracting gives $y=a\\sinh t+b\\cosh t$.",
      "Near $(1,0)$ set $(a,b)=(r,0)$. The map $(t,r)\\mapsto(r\\cosh t,r\\sinh t)$ has determinant $-r\\ne0$. Its $t$ derivative is $X$, so these coordinates straighten the field."
    ],
    "definition": {
      "q": "Which law holds for the local flow of an autonomous field wherever defined?",
      "options": [
        "$\\varphi_0=\\mathrm{id}$ and $\\varphi_s\\circ\\varphi_t=\\varphi_{s+t}$.",
        "$\\varphi_0=\\mathrm{id}$ and $\\varphi_s\\circ\\varphi_t=\\varphi_{st}$.",
        "$\\varphi_0=\\mathrm{id}$ and $\\varphi_s\\circ\\varphi_t=\\varphi_{s-t}$."
      ],
      "reasons": [
        "Elapsed times add.",
        "Taking $s=0$ would make every flow map the identity.",
        "Taking $s=t$ would make every map its own inverse."
      ]
    },
    "exercise": {
      "q": "Where does the flow of $X=y\\partial_x+x\\partial_y$ send $(1,-1)$ at $t=\\log 2$?",
      "options": [
        "$(1/2,-1/2)$",
        "$(2,-2)$",
        "$(1,-1)$"
      ],
      "reasons": [
        "On $y=-x$ the equation becomes $x'=-x$, so $x=e^{-t}$ and $y=-e^{-t}$.",
        "This uses the expanding rate from the line $y=x$.",
        "Here $X(1,-1)=(-1,1)$, and the trajectory moves toward the origin."
      ]
    },
    "proof": {
      "q": "Which proof establishes the local flow law?",
      "options": [
        "Fix $t,p$. As functions of $s$, both sides solve the same equation and start at $\\varphi_t(p)$. Invoke uniqueness.",
        "Both sides have the same derivative and value at $s=0$, which determines any smooth curve.",
        "Each $\\varphi_t$ is a local diffeomorphism, so the parameter must add under composition."
      ],
      "reasons": [
        "Differentiating either curve in $s$ gives the field at its current point. Their common value at $s=0$ fixes the solution.",
        "One derivative alone cannot determine a curve.",
        "A family of local diffeomorphisms such as $x\\mapsto x+t^2$ need not obey the flow law."
      ]
    }
  },
  "B4": {
    "analogy": "Move a paint roller sideways, then roll upward on a wall where the upward speed depends on horizontal position. Reversing the moves changes the final height. The bracket measures the leading discrepancy for tiny moves.",
    "takeaway": "The bracket differentiates the fields’ coefficients. When comparing vectors from a flow, first bring them into the same tangent space.",
    "worked": "Recover $[X,Y]$ for $X=\\partial_x$, $Y=x\\partial_y$ using the fixed-point limit of Homework I.6.",
    "steps": [
      "At $p=(a,b)$ the flow of $X$ is $\\varphi_t(a,b)=(a+t,b)$. Set $q_t=\\varphi_{-t}(p)=(a-t,b)$.",
      "At $q_t$ the vector $Y(q_t)$ has components $(0,a-t)$. The differential of a translation has identity matrix, so its pushforward has those components at $p$.",
      "Subtract in $T_p\\mathbb{R}^2$. The quotient is $(a\\partial_y-(a-t)\\partial_y)/t=\\partial_y$, hence $[X,Y](p)=\\partial_y$."
    ],
    "definition": {
      "q": "Which expression defines $[X,Y]$ on a function $f$?",
      "options": [
        "$X(Yf)-Y(Xf)$",
        "$Y(Xf)-X(Yf)$",
        "$X(Yf)+Y(Xf)$"
      ],
      "reasons": [
        "This commutator is a first-order derivation.",
        "This equals $[Y,X]=-[X,Y]$.",
        "Addition retains second derivatives. For $X=Y=\\partial_x$ it gives $2f_{xx}$."
      ]
    },
    "exercise": {
      "q": "For $X=\\partial_x-y\\partial_t$ and $Y=\\partial_y+x\\partial_t$, find $[X,Y]$.",
      "options": [
        "$2\\partial_t$",
        "$0$",
        "$-2\\partial_t$"
      ],
      "reasons": [
        "The horizontal coefficients are constant. The vertical component is $X(x)-Y(-y)=1-(-1)=2$.",
        "The coordinate fields commute, but the varying coefficients also contribute.",
        "This reverses the order of the two differentiations."
      ]
    },
    "proof": {
      "q": "Which argument proves that $[X,Y]$ is a vector field?",
      "options": [
        "Expand $[X,Y](fh)$ by the product rule. The mixed products cancel, leaving the Leibniz rule.",
        "Each composition $XY$ and $YX$ separately satisfies the Leibniz rule, so their difference does too.",
        "Mixed partials commute, hence the entire bracket always vanishes."
      ],
      "reasons": [
        "Both orders contribute $(Xf)(Yh)+(Yf)(Xh)$. Subtracting leaves $([X,Y]f)h+f([X,Y]h)$. The operator is linear and preserves smoothness.",
        "Composing two derivations can give a second derivative. Mixed products remain until subtraction.",
        "Commutation cancels second derivatives of $f$. Derivatives of the coefficients can survive."
      ]
    }
  },
  "C1": {
    "analogy": "Imagine crossing contour lines on a hiking map. A step uphill counts positively, a step downhill negatively, and a step along a contour counts zero. The one-form measuring the change in height works this way.",
    "takeaway": "A one-form reads one velocity. A two-form reads an oriented parallelogram.",
    "worked": "In the plane let $\\omega=dx\\wedge dy$. Evaluate $\\omega(u,v)$ for $u=(2,1)$ and $v=(1,3)$.",
    "steps": [
      "Read off $dx(u)=2$, $dy(u)=1$, $dx(v)=1$ and $dy(v)=3$.",
      "Expand $\\omega(u,v)=dx(u)dy(v)-dx(v)dy(u)$.",
      "Thus $\\omega(u,v)=2\\cdot3-1\\cdot1=5$. Reversing the inputs gives $-5$."
    ],
    "definition": {
      "q": "What data specify an ordinary differential $k$-form for $k\\ge2$?",
      "options": [
        "A smoothly varying alternating $k$-linear functional on each $T_pM$.",
        "A smoothly varying symmetric $k$-linear functional on each $T_pM$.",
        "A smoothly varying alternating map from $k$ tangent vectors to a tangent vector."
      ],
      "reasons": [
        "Its value is a scalar, and exchanging two arguments reverses the sign.",
        "A metric is symmetric. For $k=2$ a nonzero symmetric form cannot be alternating.",
        "This gives a vector-valued form. Ordinary differential forms have real values."
      ]
    },
    "exercise": {
      "q": "For $\\varphi(t)=(t,t^2)$, what is the pullback $\\delta\\varphi(x\\,dy)$?",
      "options": [
        "$2t^2\\,dt$",
        "$t^3\\,dt$",
        "$2t\\,dt$"
      ],
      "reasons": [
        "Substitute $x=t$ and $dy=d(t^2)=2t\\,dt$, then multiply.",
        "The coefficient uses the value of $x$ and the derivative of $y$.",
        "This pulls back $dy$ alone. The extra factor $x$ contributes $t$."
      ]
    },
    "proof": {
      "q": "Which argument proves that $dx_i$ is dual to the coordinate basis?",
      "options": [
        "Apply $\\partial/\\partial x_j$ to the function $x_i$ to get $\\delta_{ij}$.",
        "Use the orthogonality of all coordinate directions to identify their duals.",
        "Count the $n$ coordinate differentials in the $n$-dimensional cotangent space."
      ],
      "reasons": [
        "By definition $dx_i(v)=v(x_i)$. Evaluating on every basis vector proves duality.",
        "Coordinates can be oblique. Duality requires no metric.",
        "Counting alone proves neither independence nor the required values on the given basis."
      ]
    }
  },
  "C2": {
    "analogy": "Walk around a tiny city block in a wind. Add tailwinds and subtract headwinds along your route. For the one-form measuring wind along each step, the net contribution per unit area approaches its exterior derivative on the oriented plane.",
    "takeaway": "Differentiate the coefficients, wedge on the left, and watch the order of the factors.",
    "worked": "In Homework II.11 take $\\omega=dt+y\\,dx-x\\,dy$. Compute $d\\omega$.",
    "steps": [
      "Since $d^2=0$, the coordinate differentials $dt,dx,dy$ all have zero exterior derivative.",
      "The product rule gives $d(y\\,dx)=dy\\wedge dx$ and $d(x\\,dy)=dx\\wedge dy$.",
      "Using $dy\\wedge dx=-dx\\wedge dy$ gives $d\\omega=-2\\,dx\\wedge dy$."
    ],
    "definition": {
      "q": "For a $k$-form $\\omega$, which product rule for $d(\\omega\\wedge\\eta)$ works in every degree $k$?",
      "options": [
        "$d\\omega\\wedge\\eta+(-1)^k\\omega\\wedge d\\eta$",
        "$d\\omega\\wedge\\eta+(-1)^{k+1}\\omega\\wedge d\\eta$",
        "$d\\omega\\wedge\\eta+\\omega\\wedge d\\eta$"
      ],
      "reasons": [
        "Moving the derivative past the first factor contributes its degree $k$ to the sign.",
        "For $k=0$ this would give a minus sign in the ordinary product rule.",
        "The second term must change sign when $k$ is odd."
      ]
    },
    "exercise": {
      "q": "Let $\\beta=y^2\\,dx+xy\\,dy$. What is $d\\beta$?",
      "options": [
        "$-y\\,dx\\wedge dy$",
        "$3y\\,dx\\wedge dy$",
        "$y\\,dx\\wedge dy$"
      ],
      "reasons": [
        "Expand $2y\\,dy\\wedge dx+(y\\,dx+x\\,dy)\\wedge dy$. The coefficient is $-2y+y=-y$.",
        "The first term changes sign when you place $dx$ first.",
        "This reverses the order of subtraction. For $P\\,dx+Q\\,dy$ use $Q_x-P_y$."
      ]
    },
    "proof": {
      "q": "Which argument proves every exact form is closed?",
      "options": [
        "Write $\\omega=d\\eta$ globally and apply $d$ again.",
        "Choose a local primitive of every closed form on a small ball.",
        "Commute the first two arguments of an alternating form and cancel the two values."
      ],
      "reasons": [
        "Then $d\\omega=d(d\\eta)=0$ by the defining identity $d^2=0$.",
        "This proves a local statement in the reverse direction.",
        "Alternation concerns inputs at a point. It gives no control over changes between points."
      ]
    }
  },
  "C3": {
    "analogy": "A train can travel along a rail in either direction. That gives a line distribution. If a second independent track suddenly appears, the rank changes.",
    "takeaway": "Rank counts independent directions at a point. An integral manifold must realize every allowed direction there.",
    "worked": "In Homework I.7 write $X=(-y,x,0)$ and $Y=(2xz,2yz,z^2+1-x^2-y^2)$. Where is their span one-dimensional?",
    "steps": [
      "On the $z$-axis, $X=0$ and $Y=(0,0,z^2+1)\\ne0$.",
      "Off that axis, $X\\ne0$ and $X\\cdot Y=-2xyz+2xyz=0$. Dependence therefore requires $Y=0$.",
      "Since $x$ or $y$ is nonzero, the first two equations force $z=0$. The last becomes $x^2+y^2=1$.",
      "The axis and this circle are precisely the rank-one sets. Elsewhere the rank is two."
    ],
    "definition": {
      "q": "Which condition is necessary and sufficient for the subspaces $\\Delta_p\\subset T_pM$ to form a smooth rank-$k$ distribution?",
      "options": [
        "Locally, $k$ smooth independent fields span every $\\Delta_p$.",
        "At each point, $\\Delta_p$ has dimension $k$, with no further condition.",
        "A single global family of $k$ independent smooth fields must span it."
      ],
      "reasons": [
        "Such fields form a local frame and ensure both smoothness and constant rank.",
        "The planes could jump discontinuously while retaining their dimension.",
        "That would require a global frame. The tangent planes of the sphere already show why local frames matter."
      ]
    },
    "exercise": {
      "q": "For $\\Delta=\\ker(dz-x\\,dy)$ on $\\mathbb{R}^3$, which pair spans $\\Delta$ at $x=2$?",
      "options": [
        "$(1,0,0),(0,1,2)$",
        "$(1,0,2),(0,1,0)$",
        "$(1,1,2),(2,2,4)$"
      ],
      "reasons": [
        "An allowed velocity $(a,b,c)$ satisfies $c=2b$. These two independent vectors generate all solutions.",
        "The first vector has $c=2$ but $b=0$.",
        "Both satisfy the equation but the second is twice the first."
      ]
    },
    "proof": {
      "q": "Why is a horizontal plane $z=c$ integral for $\\ker dz$?",
      "options": [
        "Its coordinate velocities $\\partial_x,\\partial_y$ span exactly the kernel.",
        "Its normal $\\partial_z$ lies in the kernel of $dz$.",
        "One nonzero tangent vector lies in the kernel at each point."
      ],
      "reasons": [
        "Both tangent spaces have the same displayed basis at every point.",
        "In fact $dz(\\partial_z)=1$.",
        "A shared line cannot establish equality of two planes."
      ]
    }
  },
  "C4": {
    "analogy": "When parallel parking, drive forward, steer, reverse, then undo the steering. The car can shift sideways although its wheels never roll sideways. A small sequence of moves like this detects directions generated by brackets.",
    "takeaway": "Test whether bracketing allowed fields produces a forbidden direction.",
    "worked": "For Homework II.11 take $X=\\partial_x-y\\partial_t$ and $Y=\\partial_y+x\\partial_t$. Is their span involutive?",
    "steps": [
      "The $x$ and $y$ coefficients are constant, so the bracket has only a $t$ component.",
      "That component is $X(x)-Y(-y)=1-(-1)=2$. Thus $[X,Y]=2\\partial_t$.",
      "For $aX+bY=2\\partial_t$, the first two components force $a=b=0$. The last component then fails, proving non-involutivity."
    ],
    "definition": {
      "q": "Which condition defines involutivity of $\\Delta$?",
      "options": [
        "The bracket of any two local fields in $\\Delta$ takes values in $\\Delta$.",
        "The bracket of any two local fields in $\\Delta$ vanishes.",
        "The bracket of one chosen pair stays in $\\Delta$ at a chosen point."
      ],
      "reasons": [
        "The bracket may be nonzero provided it stays in the distribution.",
        "Even in a line distribution, $[\\partial_x,x\\partial_x]=\\partial_x$.",
        "A single pointwise check leaves neighbouring points and other directions untested."
      ]
    },
    "exercise": {
      "q": "If $\\omega(X)=\\omega(Y)=0$ identically and $d\\omega(X,Y)=-2$, what is $\\omega([X,Y])$?",
      "options": [
        "$2$",
        "$-2$",
        "$0$"
      ],
      "reasons": [
        "Expand $d\\omega(X,Y)=X(\\omega(Y))-Y(\\omega(X))-\\omega([X,Y])$. Both derivatives vanish, leaving the minus sign.",
        "The bracket term enters the formula for $d\\omega$ negatively.",
        "This assumes the very closure property being tested."
      ]
    },
    "proof": {
      "q": "Why can one test only brackets of a local frame?",
      "options": [
        "Expand $[fX,gY]$ into $fg[X,Y]+fX(g)Y-gY(f)X$ and sum over frame pairs.",
        "Use $[fX,gY]=fg[X,Y]$ for all smooth coefficients and sum over frame pairs.",
        "Choose any frame and use the fact that independent fields commute."
      ],
      "reasons": [
        "The derivative terms are multiples of frame fields. The remaining terms stay inside by the bracket test.",
        "The Lie bracket differentiates the coefficients.",
        "The fields in II.11 are independent and have a nonzero bracket."
      ]
    }
  },
  "C5": {
    "analogy": "Can you stack paper sheets to match a prescribed tilt at every point? Frobenius tests whether such sheets fit together locally.",
    "takeaway": "At constant rank, involutivity gives coordinates with leaves as slices.",
    "worked": "Find the leaves of $\\ker(dz-y\\,dx-x\\,dy)$ on $\\mathbb{R}^3$.",
    "steps": [
      "Recognize $d(xy)=y\\,dx+x\\,dy$. Hence the defining form is $dF$ for $F=z-xy$.",
      "Since $\\partial_zF=1$, the level sets are regular surfaces.",
      "Each graph $z=xy+c$ is tangent to $\\ker dF$. On connected integral surfaces, vanishing tangent derivatives force $F$ constant.",
      "The connected graphs are therefore the maximal leaves."
    ],
    "definition": {
      "q": "What does Frobenius guarantee for smooth involutive $\\Delta$ of rank $k$?",
      "options": [
        "Coordinates locally with the first $k$ coordinate fields spanning $\\Delta$.",
        "Global coordinates making every leaf a coordinate plane.",
        "Every local frame of $\\Delta$ consists of commuting fields."
      ],
      "reasons": [
        "Fixing the remaining coordinates produces local leaves.",
        "A sphere admits no global chart.",
        "Changing the special frame can introduce nonzero brackets."
      ]
    },
    "exercise": {
      "q": "Let $\\omega=e^x dz$ on $\\mathbb{R}^3$. Which statement holds?",
      "options": [
        "$d\\omega\\ne0$ and $\\ker\\omega$ is integrable.",
        "$d\\omega=0$ and $\\ker\\omega$ is integrable.",
        "$d\\omega\\ne0$ and $\\ker\\omega$ fails involutivity."
      ],
      "reasons": [
        "We have $d\\omega=e^x dx\\wedge dz$. The nonzero factor leaves $\\ker dz$ unchanged, with leaves $z=c$.",
        "Differentiating $e^x$ contributes a nonzero term.",
        "The test is $\\omega\\wedge d\\omega=0$, which holds because $dz$ occurs twice."
      ]
    },
    "proof": {
      "q": "In I.8, why does a nonvanishing curl-free field $X$ have integrable orthogonal planes?",
      "options": [
        "Locally write $X=\\operatorname{grad} f$. The regular levels of $f$ have tangent planes $X^\\perp$.",
        "Curl zero gives a single global potential on every open domain. Use its levels.",
        "Follow the integral curves of $X$ and use them as leaves."
      ],
      "reasons": [
        "Curl zero gives a potential on a ball. Since $df(v)=\\langle X,v\\rangle$ and $X\\ne0$, its levels have the required tangent spaces.",
        "A domain with holes can have nonzero periods around loops. Local potentials suffice.",
        "Those curves are orthogonal to the desired two-dimensional leaves."
      ]
    }
  },
  "D1": {
    "analogy": "On a map one centimetre east and one north can represent different distances. A metric gives this conversion, including the angle between directions.",
    "takeaway": "Compute inner products of coordinate velocities. Their Gram matrix records the metric.",
    "worked": "In Homework I.10, what radius makes $F(t)=(r\\cos(2\\pi t),r\\sin(2\\pi t))$ isometric on $\\mathbb{R}/\\mathbb{Z}$ with metric $dt^2$?",
    "steps": [
      "The map has period one, so it descends to the quotient. Equal images imply parameters differ by an integer when $r>0$.",
      "Differentiate to get $F'(t)=2\\pi r(-\\sin(2\\pi t),\\cos(2\\pi t))$.",
      "The induced coefficient is $\\langle F',F'\\rangle=4\\pi^2r^2$. Setting it equal to one gives $r=1/(2\\pi)$.",
      "Taking this circle in each of $n$ mutually orthogonal coordinate planes gives the flat torus construction."
    ],
    "definition": {
      "q": "Which family of bilinear forms is a Riemannian metric?",
      "options": [
        "Smooth, symmetric and positive definite at every point.",
        "Smooth, symmetric and nondegenerate at every point.",
        "Smooth, symmetric and positive semidefinite at every point."
      ],
      "reasons": [
        "Each nonzero velocity has strictly positive squared length.",
        "The matrix $\\operatorname{diag}(1,-1)$ is nondegenerate but allows negative squared lengths.",
        "A nonzero vector could then have zero length."
      ]
    },
    "exercise": {
      "q": "For $g_{11}=2$, $g_{12}=g_{21}=1$, $g_{22}=3$, find $\\langle v,v\\rangle$ for $v=(1,-1)$.",
      "options": [
        "$3$",
        "$5$",
        "$4$"
      ],
      "reasons": [
        "The two mixed terms both contribute $-1$. The sum is $2-1-1+3=3$.",
        "This omits the mixed terms, effectively assuming orthogonal coordinates.",
        "This counts only one of the two mixed terms."
      ]
    },
    "proof": {
      "q": "Why does an immersion $F$ into a Riemannian manifold induce a positive definite metric?",
      "options": [
        "Injectivity of $dF_p$ sends $v\\ne0$ to a nonzero vector of positive squared length.",
        "Global injectivity of $F$ forces all its derivatives to be injective.",
        "Continuity of $dF$ ensures its kernel is zero at each point."
      ],
      "reasons": [
        "The induced value on $(v,v)$ is precisely $\\langle dF_pv,dF_pv\\rangle$.",
        "The map $t\\mapsto t^3$ is injective with zero derivative at zero.",
        "The differential of a constant map is continuous and annihilates every tangent vector."
      ]
    }
  },
  "D2": {
    "analogy": "Roll paper into a cylinder without stretching it. Tiny rulers still give the same readings. With two wraps, distinct points coincide despite local agreement.",
    "takeaway": "Pull the target metric back and compare it with the source metric. Check global bijectivity separately.",
    "worked": "Show why the catenoid and helicoid in I.9 are locally isometric.",
    "steps": [
      "Write $C(u,v)=(\\cosh v\\cos u,\\cosh v\\sin u,v)$ and $H(u,v)=(\\sinh v\\cos u,\\sinh v\\sin u,u)$.",
      "Use $e_r=(\\cos u,\\sin u,0)$, $e_\\theta=(-\\sin u,\\cos u,0)$ and $e_z=(0,0,1)$. Then $C_u=\\cosh v\\,e_\\theta$ and $C_v=\\sinh v\\,e_r+e_z$.",
      "Likewise $H_u=\\sinh v\\,e_\\theta+e_z$ and $H_v=\\cosh v\\,e_r$. Each pair is orthogonal with squared lengths $\\cosh^2 v$.",
      "Both metrics equal $\\cosh^2 v(du^2+dv^2)$. On coordinate patches, $H\\circ C^{-1}$ is an isometry."
    ],
    "definition": {
      "q": "Which requirement defines a global Riemannian isometry?",
      "options": [
        "A diffeomorphism preserving every tangent inner product.",
        "A local diffeomorphism preserving every tangent inner product.",
        "A diffeomorphism preserving every tangent angle."
      ],
      "reasons": [
        "Smooth invertibility gives the global identification. The differential gives the metric comparison.",
        "A covering can satisfy this condition and identify distinct points.",
        "A Euclidean dilation by two preserves angles and doubles lengths."
      ]
    },
    "exercise": {
      "q": "In the upper half-plane with $ds^2=y^{-2}(dx^2+dy^2)$, which map is an isometry?",
      "options": [
        "$(x,y)\\mapsto(2x,2y)$",
        "$(x,y)\\mapsto(2x,y)$",
        "$(x,y)\\mapsto(x,2y)$"
      ],
      "reasons": [
        "The squared differentials gain a factor four, exactly cancelled by $(2y)^{-2}$.",
        "A horizontal velocity doubles in length while its height stays fixed.",
        "A horizontal velocity keeps its coordinate components at twice the height, halving its length."
      ]
    },
    "proof": {
      "q": "Why does preservation of all tangent lengths imply preservation of inner products?",
      "options": [
        "Expand $\\lvert v+w\\rvert^2$ and use linearity of the differential.",
        "Compare lengths of basis vectors alone and infer the mixed terms.",
        "Observe that every linear map carries perpendicular vectors to perpendicular vectors."
      ],
      "reasons": [
        "Subtract $\\lvert v\\rvert^2+\\lvert w\\rvert^2$ to recover $2\\langle v,w\\rangle$ on both sides.",
        "Two unit vectors may meet at many angles.",
        "A shear sends an orthonormal pair to a nonorthogonal pair."
      ]
    }
  },
  "D3": {
    "analogy": "An odometer adds tiny distances along a route. A surveyor measures land by adding tiny parallelogram areas. Both calculations use the same local ruler, once along a curve and twice across a surface.",
    "takeaway": "Integrate speed for length. Integrate the square root of the metric determinant for volume.",
    "worked": "Recover the hyperbolic triangle area in II.7 for $0<\\alpha<\\beta<\\pi$.",
    "steps": [
      "The upper half-plane metric has matrix $y^{-2}I_2$. Thus $\\sqrt{\\det(g_{ij})}=y^{-2}$.",
      "Over $\\cos\\beta\\le x\\le\\cos\\alpha$, the region runs from the unit semicircle to infinity. Integrate vertically to get $\\int_{\\sqrt{1-x^2}}^\\infty y^{-2}\\,dy=1/\\sqrt{1-x^2}$.",
      "Put $x=\\cos\\theta$. Since $\\sin\\theta>0$, $dx/\\sqrt{1-x^2}=-d\\theta$.",
      "The area is $\\int_\\beta^\\alpha -d\\theta=\\beta-\\alpha$."
    ],
    "definition": {
      "q": "In positively oriented coordinates, what multiplies $dx_1\\wedge\\cdots\\wedge dx_n$ in the Riemannian volume form?",
      "options": [
        "$\\sqrt{\\det(g_{ij})}$",
        "$\\det(g_{ij})$",
        "$\\prod_i\\sqrt{g_{ii}}$"
      ],
      "reasons": [
        "The Gram determinant equals the squared volume of the coordinate parallelepiped.",
        "This gives the square of the required density.",
        "Multiplying edge lengths neglects the angles between nonorthogonal edges."
      ]
    },
    "exercise": {
      "q": "For $ds^2=(dx^2+dy^2)/y^2$ on the upper half-plane, what is the length of $c(t)=(0,t)$ from $t=1$ to $t=e^2$?",
      "options": [
        "$2$",
        "$e^2-1$",
        "$1-e^{-2}$"
      ],
      "reasons": [
        "The velocity $(0,1)$ has norm $1/t$. Integrate to obtain $\\log(e^2)-\\log 1=2$.",
        "That is the Euclidean coordinate displacement.",
        "This integrates squared speed $1/t^2$ instead of speed."
      ]
    },
    "proof": {
      "q": "Which proof shows length is unchanged by an increasing smooth reparametrization $t=h(s)$ with smooth inverse?",
      "options": [
        "Apply the chain rule, then substitute $dt=h'(s)\\,ds$ in the speed integral.",
        "The curve passes through the same points, so its speed is unchanged everywhere.",
        "Integrate the squared speed and substitute $t=h(s)$ to remove both derivative factors."
      ],
      "reasons": [
        "The new speed is $\\lvert c'(h(s))\\rvert h'(s)$. The substitution accounts for the changed time interval.",
        "Doubling the rate of traversal doubles the speed.",
        "Substitution absorbs only one power of $h'$. Energy generally changes."
      ]
    }
  },
  "D4": {
    "analogy": "Keep halving your distance to a locked gate. Your positions form a Cauchy sequence. If the gate is excluded, its limit is missing.",
    "takeaway": "A missing endpoint matters if it lies at finite metric distance.",
    "worked": "In II.1 test completeness of $\\mathbb{R}$ with $ds^2=(1+x^2)^{-2}dx^2$.",
    "steps": [
      "The positive length element is $\\lvert dx\\rvert/(1+x^2)$. Set $u=\\arctan x$, so $du=dx/(1+x^2)$.",
      "The metric becomes $du^2$ on $(-\\pi/2,\\pi/2)$. Monotone paths attain the lower bound $\\lvert\\Delta u\\rvert$ for length.",
      "The points $x_n=\\tan(\\pi/2-1/n)$ have $u$-coordinates converging to the excluded endpoint $\\pi/2$.",
      "This Cauchy sequence has no limit in the manifold."
    ],
    "definition": {
      "q": "What is the Riemannian distance on a connected manifold?",
      "options": [
        "The infimum of lengths of piecewise smooth joining curves.",
        "The length of any geodesic between the two points.",
        "The minimum of lengths of joining curves, always attained."
      ],
      "reasons": [
        "A shortest curve need not exist.",
        "A long arc of a great circle can be longer than the complementary arc.",
        "A puncture may obstruct the straight segment, with detours approaching its length."
      ]
    },
    "exercise": {
      "q": "In II.8, for $ds^2=y^\\alpha(dx^2+dy^2)$, when does the vertical segment approaching $y=0$ from $1$ have finite length?",
      "options": [
        "$\\alpha>-2$",
        "$\\alpha\\ge-2$",
        "$\\alpha<-2$"
      ],
      "reasons": [
        "Its length is $\\int_0^1 y^{\\alpha/2}dy$, finite precisely when $\\alpha/2>-1$.",
        "At equality the integral of $1/y$ diverges logarithmically.",
        "This is the convergence range at infinity."
      ]
    },
    "proof": {
      "q": "Which proof establishes incompleteness of the Euclidean punctured plane?",
      "options": [
        "Take $p_n=(1/n,0)$. Straight segments give $d(p_n,p_m)=|1/n-1/m|$, and the only possible limit is missing.",
        "The unbounded plane admits sequences escaping to infinity.",
        "A path near the hole can have arbitrarily large length by winding."
      ],
      "reasons": [
        "The positive axis avoids the hole. Intrinsic distance dominates Euclidean distance, forcing any limit to be the origin.",
        "Euclidean space itself is unbounded and complete.",
        "Long detours tell us nothing about Cauchy limits."
      ]
    }
  },
  "E1": {
    "analogy": "On a rotating merry-go-round, a child can point straight ahead while the direction of their arm keeps changing relative to the park. A connection accounts for how the reference directions themselves change along a path.",
    "takeaway": "The first slot chooses the direction. The second slot contains the field whose coefficients and basis vectors you differentiate.",
    "worked": "On the upper half-plane of II.5, find $\\nabla_{\\partial_x}\\partial_x$ for the Riemannian connection.",
    "steps": [
      "Here $g_{xx}=g_{yy}=y^{-2}$ and $g_{xy}=0$. The coordinate formula gives $2\\langle\\nabla_{\\partial_x}\\partial_x,\\partial_j\\rangle=2\\partial_xg_{xj}-\\partial_jg_{xx}$.",
      "For $j=x$ both derivatives vanish. For $j=y$ the right side is $-\\partial_y(y^{-2})=2y^{-3}$.",
      "Write the result as $a\\partial_x+b\\partial_y$. Pairing with the basis gives $ay^{-2}=0$ and $by^{-2}=y^{-3}$.",
      "Thus $\\nabla_{\\partial_x}\\partial_x=y^{-1}\\partial_y$. The horizontal coordinate lines have nonzero covariant acceleration."
    ],
    "definition": {
      "q": "Beyond real bilinearity, which rules define an affine connection?",
      "options": [
        "$\\nabla_{fX}Y=f\\nabla_XY$ and $\\nabla_X(fY)=(Xf)Y+f\\nabla_XY$.",
        "$\\nabla_{fX}Y=f\\nabla_XY$ and $\\nabla_X(fY)=f\\nabla_XY$.",
        "$\\nabla_{fX}Y=(Yf)X+f\\nabla_XY$ and $\\nabla_X(fY)=f\\nabla_XY$."
      ],
      "reasons": [
        "Scaling the direction is pointwise. Differentiating a scaled field requires the product rule.",
        "Linearity over functions in both slots would remove the derivative of the coefficient.",
        "These rules reverse the roles of the slots."
      ]
    },
    "exercise": {
      "q": "For the Euclidean connection on the line, find $\\nabla_{x\\partial_x}(x^2\\partial_x)$.",
      "options": [
        "$2x^2\\partial_x$",
        "$2x\\partial_x$",
        "$3x^2\\partial_x$"
      ],
      "reasons": [
        "The basis field is parallel. The remaining coefficient is $x\\partial_x(x^2)=2x^2$.",
        "This omits the factor $x$ in the differentiating direction.",
        "Differentiating $x^3$ would incorrectly differentiate the first slot as well."
      ]
    },
    "proof": {
      "q": "Why is the difference $A(X,Y)=\\nabla_XY-\\widetilde\\nabla_XY$ tensorial?",
      "options": [
        "Both product rules contain $(Xf)Y$, which cancels on subtraction. The first slots already have function linearity.",
        "Each connection is itself linear over functions in both slots.",
        "Every difference of two real-bilinear operators is a tensor."
      ],
      "reasons": [
        "Thus $A(X,fY)=fA(X,Y)$ and $A(fX,Y)=fA(X,Y)$, proving pointwise dependence.",
        "The second slot differentiates functions.",
        "Real bilinearity permits derivatives. Linearity over smooth functions is needed."
      ]
    }
  },
  "E2": {
    "analogy": "Two hikers follow directions given by local signposts. Swapping the order of the walks may change the endpoint because the signs turn along the trail. The bracket records this effect. Torsion measures the discrepancy left after accounting for it in the connection.",
    "takeaway": "Subtract the Lie bracket before testing symmetry. Only in a commuting frame does the bracket term disappear.",
    "worked": "On the Euclidean plane use $X=\\partial_x$ and $Y=e^x\\partial_y$. Compute the torsion of its usual connection.",
    "steps": [
      "The Cartesian basis is parallel. Hence $\\nabla_XY=\\partial_x(e^x)\\partial_y=Y$.",
      "The coefficients of $X$ are constant, so $\\nabla_Y X=0$.",
      "The bracket is $[X,Y]=\\partial_x(e^x)\\partial_y=Y$. Consequently $T(X,Y)=Y-0-Y=0$ even though the fields do not commute."
    ],
    "definition": {
      "q": "Which identity characterizes a symmetric connection for arbitrary fields?",
      "options": [
        "$\\nabla_XY-\\nabla_YX=[X,Y]$",
        "$\\nabla_XY-\\nabla_YX=0$",
        "$\\nabla_XY+\\nabla_YX=[X,Y]$"
      ],
      "reasons": [
        "By definition torsion is the left side minus the bracket, so this identity means $T=0$.",
        "This works for commuting fields under a symmetric connection. General fields contribute their bracket.",
        "The left side is symmetric in the inputs, whereas the bracket is skew."
      ]
    },
    "exercise": {
      "q": "If $\\Gamma^2_{12}=4$ and $\\Gamma^2_{21}=-1$ in a coordinate basis, find the second component of $T(\\partial_1,\\partial_2)$.",
      "options": [
        "$5$",
        "$3$",
        "$-5$"
      ],
      "reasons": [
        "Coordinate fields commute, so the component is $\\Gamma^2_{12}-\\Gamma^2_{21}=4-(-1)=5$.",
        "Adding the coefficients misses the antisymmetry of torsion.",
        "This is the component for the reversed input order."
      ]
    },
    "proof": {
      "q": "In III.3, which argument proves $T(fX,Y)=fT(X,Y)$?",
      "options": [
        "Expand $[fX,Y]=f[X,Y]-(Yf)X$. Subtracting the bracket cancels the derivative from $-\\nabla_Y(fX)$.",
        "Expand $[fX,Y]=f[X,Y]+(Yf)X$. The two derivative terms cancel.",
        "Factor $f$ out of each term separately using pointwise linearity."
      ],
      "reasons": [
        "The terms $+(Yf)X$ and $-(Yf)X$ cancel. Skew symmetry then gives function linearity in the other slot.",
        "This sign would give two negative terms after subtracting the bracket.",
        "Neither $[fX,Y]$ nor $\\nabla_Y(fX)$ allows this step individually."
      ]
    }
  },
  "E3": {
    "analogy": "On a turning record, the outer grooves move faster than the inner ones. Yet the distance between two specks of dust stays fixed. A Killing field describes this instantaneous motion.",
    "takeaway": "Test whether the flow stretches a tangent vector. Its velocity field can vary from point to point.",
    "worked": "Find two Killing fields on the hyperbolic half-plane with values $\\partial_x$ and $\\partial_y$ at $i$ (III.2).",
    "steps": [
      "Use $z=x+iy$ and $ds^2=(dx^2+dy^2)/y^2$. A translation $z\\mapsto z+t$ preserves every term.",
      "Differentiate at $t=0$. The generator is $\\partial_x$.",
      "For $z\\mapsto e^t z$, numerator and denominator both acquire the factor $e^{2t}$. This flow also preserves the metric.",
      "Its generator is $x\\partial_x+y\\partial_y$, which equals $\\partial_y$ at $(0,1)$."
    ],
    "definition": {
      "q": "Which property characterizes a Killing field $X$?",
      "options": [
        "Its local flow preserves the metric.",
        "Its local flow preserves volume.",
        "Its length is constant on the manifold."
      ],
      "reasons": [
        "Each differential $(d\\varphi_t)_p$ preserves inner products, so $\\varphi_t$ is a local isometry.",
        "A shear preserves area but changes lengths.",
        "A rotation field vanishes at its centre and grows with radius."
      ]
    },
    "exercise": {
      "q": "In the Euclidean plane let $X=(-y,x)$. For $Y=(a,b)$, find $\\langle\\nabla_Y X,Y\\rangle$.",
      "options": [
        "$0$",
        "$a^2+b^2$",
        "$2ab$"
      ],
      "reasons": [
        "Differentiate to obtain $(-b,a)$. Its dot product with $(a,b)$ is $-ab+ab=0$.",
        "This is the squared length of $\\nabla_Y X$, not its pairing with $Y$.",
        "Differentiating $-y$ contributes $-b$, so the cross terms cancel."
      ]
    },
    "proof": {
      "q": "Suppose $q(Y)=\\langle\\nabla_Y X,Y\\rangle=0$ for every $Y$. Which argument recovers the full Killing equation?",
      "options": [
        "Expand $q(Y+Z)-q(Y)-q(Z)$ by bilinearity.",
        "Check $q$ only on a basis and invoke linearity.",
        "Use orthogonality to infer $\\nabla_Y X=0$ for every $Y$."
      ],
      "reasons": [
        "What remains is $\\langle\\nabla_Y X,Z\\rangle+\\langle\\nabla_Z X,Y\\rangle=0$.",
        "The function $q$ is quadratic. Basis values miss the mixed terms.",
        "A nonzero perpendicular derivative occurs for rotations."
      ]
    }
  },
  "E4": {
    "analogy": "Draw a grid on a flexible sheet. The metric gives the ruler. The Levi-Civita connection compares arrows while preserving that ruler and treating the two coordinate directions symmetrically.",
    "takeaway": "Metric compatibility and zero torsion determine the connection together.",
    "worked": "In Euclidean polar coordinates, why is $\\nabla_{\\partial_\\theta}\\partial_\\theta=-r\\partial_r$ for $r>0$?",
    "steps": [
      "Write $g_{rr}=1$, $g_{\\theta\\theta}=r^2$, $g_{r\\theta}=0$. The coordinate fields commute.",
      "The coordinate Koszul formula gives $2\\langle\\nabla_{\\partial_\\theta}\\partial_\\theta,\\partial_r\\rangle=2\\partial_\\theta g_{\\theta r}-\\partial_r g_{\\theta\\theta}=-2r$.",
      "Pairing the same derivative with $\\partial_\\theta$ gives $\\tfrac12\\partial_\\theta g_{\\theta\\theta}=0$.",
      "Since $\\partial_r$ has unit length and the basis is orthogonal, only the radial component $-r$ remains."
    ],
    "definition": {
      "q": "Which pair uniquely determines the Levi-Civita connection?",
      "options": [
        "Metric compatibility and vanishing torsion",
        "Metric compatibility and vanishing curvature",
        "Vanishing torsion and constant metric coefficients in every chart"
      ],
      "reasons": [
        "Compatibility differentiates inner products. Symmetry supplies the bracket terms in the Koszul formula.",
        "The round sphere has a Levi-Civita connection and nonzero curvature.",
        "Polar coordinates on the flat plane already give varying metric coefficients."
      ]
    },
    "exercise": {
      "q": "For $g=y^{-2}(dx^2+dy^2)$, what is $\\Gamma^y_{xx}$?",
      "options": [
        "$1/y$",
        "$-1/y$",
        "$1/y^3$"
      ],
      "reasons": [
        "The formula gives $-\\tfrac12 g^{yy}\\partial_y g_{xx}=-\\tfrac12 y^2(-2y^{-3})=1/y$.",
        "The derivative of $g_{xx}$ carries a minus sign which cancels the leading minus.",
        "This omits the inverse metric coefficient $g^{yy}=y^2$."
      ]
    },
    "proof": {
      "q": "Why does an isometry intertwine the Levi-Civita connections (II.4)?",
      "options": [
        "Pull back the target connection and check compatibility and symmetry.",
        "Transfer only the metric and appeal to uniqueness of compatible connections.",
        "Set the Christoffel symbols to zero throughout a normal chart on each manifold."
      ],
      "reasons": [
        "The isometry preserves inner products and its differential preserves brackets of related fields. Uniqueness identifies the pullback.",
        "Compatibility alone permits connections with torsion.",
        "Normal coordinates guarantee this at the centre only."
      ]
    }
  },
  "E5": {
    "analogy": "Carry a pencil tangent to a globe. As you move, tilt it just enough to stay tangent and avoid twisting it within the tangent plane. This models parallel transport on the sphere.",
    "takeaway": "Specify the path and the initial arrow. The equation $DV/dt=0$ determines the rest.",
    "worked": "When is $V(t)=f(t)\\gamma'(t)$ parallel along a geodesic (III.6)?",
    "steps": [
      "Apply the product rule to obtain $DV/dt=f'\\gamma'+fD\\gamma'/dt$.",
      "The geodesic equation kills the second term. For a nonconstant geodesic, the speed is a positive constant.",
      "Thus $DV/dt=0$ exactly when $f'=0$, so $f$ is constant on the interval.",
      "If $\\gamma$ is constant, then $V=0$ for every $f$."
    ],
    "definition": {
      "q": "What defines the parallel transport of $v$ along $\\gamma$ from $a$ to $b$?",
      "options": [
        "Solve $DV/dt=0$ with $V(a)=v$ and evaluate $V(b)$.",
        "Hold the coordinate components of $v$ fixed in every chart.",
        "Choose any endpoint arrow of the same length as $v$."
      ],
      "reasons": [
        "The linear differential equation has a unique solution along the prescribed path.",
        "Changes of basis add derivatives of the transition matrix.",
        "The length condition leaves the direction undetermined."
      ]
    },
    "exercise": {
      "q": "In the Euclidean plane use polar coordinates along $r=1+t,\\theta=0$. At $t=0$, $V=\\partial_\\theta$. What is its parallel continuation?",
      "options": [
        "$(1+t)^{-1}\\partial_\\theta$",
        "$\\partial_\\theta$",
        "$(1+t)\\partial_\\theta$"
      ],
      "reasons": [
        "Along this ray $\\partial_\\theta=(0,r)$ in Cartesian coordinates. Dividing by $r$ keeps the arrow $(0,1)$ fixed.",
        "This coordinate field grows in length like $r$.",
        "Multiplication by $r$ makes the length grow like $r^2$."
      ]
    },
    "proof": {
      "q": "Why does Levi-Civita transport preserve angles between nonzero vectors?",
      "options": [
        "Differentiate the inner product of two parallel fields using compatibility.",
        "Show first that any two parallel fields have zero inner product.",
        "Use torsion freeness alone to make the inner product constant."
      ],
      "reasons": [
        "Both derivative terms vanish. Applying the same argument to each field with itself fixes the norms.",
        "Parallel fields can have arbitrary initial angle.",
        "Torsion controls commutators. Differentiating the metric requires compatibility."
      ]
    }
  },
  "F1": {
    "analogy": "Imagine driving on a curved surface at steady speed with no steering. The surface may bend your path in space while your velocity has zero acceleration within the surface.",
    "takeaway": "A geodesic carries its own velocity parallel. The parametrization matters.",
    "worked": "Check that $\\gamma(t)=(0,e^t)$ is a unit-speed geodesic for $ds^2=y^{-2}(dx^2+dy^2)$ (II.6).",
    "steps": [
      "Since $x'=0$, only the symbols with lower indices $yy$ can contribute. We get $\\Gamma^x_{yy}=0$ and $\\Gamma^y_{yy}=\\tfrac12 y^2\\partial_y(y^{-2})=-1/y$.",
      "The horizontal equation gives zero. The vertical equation becomes $y''-(y')^2/y=0$.",
      "Here $y'=y''=e^t$, so $e^t-e^{2t}/e^t=0$.",
      "The squared speed is $(y')^2/y^2=1$."
    ],
    "definition": {
      "q": "Which condition defines an affinely parametrized geodesic?",
      "options": [
        "$D\\gamma'/dt=0$",
        "$\\langle\\gamma',\\gamma'\\rangle=1$",
        "$D\\gamma'/dt$ is a multiple of $\\gamma'$"
      ],
      "reasons": [
        "The covariant acceleration vanishes along the curve.",
        "A unit-speed circle in the plane has nonzero acceleration.",
        "A nonlinear change of time can add a nonzero tangential acceleration."
      ]
    },
    "exercise": {
      "q": "Which parametrization of the positive Euclidean $x$-axis is geodesic for $t>0$?",
      "options": [
        "$(3t,0)$",
        "$(t^2,0)$",
        "$(\\sqrt t,0)$"
      ],
      "reasons": [
        "The ordinary second derivative vanishes. Constant speed three is allowed.",
        "The acceleration is $(2,0)$.",
        "The acceleration is $(-1/(4t^{3/2}),0)$."
      ]
    },
    "proof": {
      "q": "Why is the speed constant on every Riemannian geodesic?",
      "options": [
        "Differentiate the squared speed using metric compatibility.",
        "Apply the definition of arc length to the original parameter.",
        "Choose one coordinate system in which the metric is constant on an open neighbourhood."
      ],
      "reasons": [
        "The derivative is $2\\langle D\\gamma'/dt,\\gamma'\\rangle=0$. Hence even zero speed is covered.",
        "A parameter need not measure arc length.",
        "That would require local flatness, which is unnecessary."
      ]
    }
  },
  "F2": {
    "analogy": "Choose a starting point, aim a ball and let it travel freely for one second on a surface. The launch velocity supplies direction and speed. The exponential map records the landing point at that time.",
    "takeaway": "The input is one tangent vector at $p$. Rescaling that vector changes how far along its geodesic you travel.",
    "worked": "Find $\\exp_p(v)$ on the unit sphere for $p=(0,0,1)$ and $v=(a,0,0)$.",
    "steps": [
      "The great circle $\\gamma(t)=(\\sin(at),0,\\cos(at))$ starts at $p$ with derivative $v$.",
      "Its ordinary acceleration is $-a^2\\gamma(t)$, entirely normal to the sphere. The tangential acceleration vanishes.",
      "Uniqueness gives $\\gamma(t)=\\gamma(t,p,v)$. At time one, $\\exp_p(v)=(\\sin a,0,\\cos a)$.",
      "Both $a=\\pi$ and $a=-\\pi$ reach the south pole, so global injectivity fails."
    ],
    "definition": {
      "q": "When is $\\exp_p(v)$ defined?",
      "options": [
        "When $\\gamma(t,p,v)$ exists up to time $1$",
        "Only when the geodesic minimizes up to time $1$",
        "Only when $v$ has unit length"
      ],
      "reasons": [
        "Its value at time one defines the exponential.",
        "On a sphere a geodesic continues after it stops minimizing.",
        "The definition accepts every sufficiently small velocity, including zero."
      ]
    },
    "exercise": {
      "q": "In the Euclidean plane let $p=(2,-1)$ and $v=(3,4)$. Where is $\\exp_p(2v)$?",
      "options": [
        "$(8,7)$",
        "$(6,8)$",
        "$(5,3)$"
      ],
      "reasons": [
        "The geodesic is $p+t(2v)$. At $t=1$ add $(6,8)$ to $p$.",
        "This gives the displacement alone.",
        "This uses $v$ instead of $2v$."
      ]
    },
    "proof": {
      "q": "Which proof shows $(d\\exp_p)_0$ is the identity?",
      "options": [
        "Differentiate $\\exp_p(tv)=\\gamma(t,p,v)$ at $t=0$ for arbitrary $v$.",
        "Observe that $\\exp_p(0)=p$, so its derivative fixes all velocities.",
        "Show that $\\exp_p$ is globally one-to-one and differentiable."
      ],
      "reasons": [
        "The left derivative is $(d\\exp_p)_0v$ and the right derivative is $v$. The inverse function theorem now applies.",
        "A map's value at one point does not determine its derivative.",
        "Global injectivity can fail. Even an injective smooth function such as $t^3$ can have singular derivative."
      ]
    }
  },
  "F3": {
    "analogy": "Walk outwards along a spoke of a wheel. To follow the rim you turn through a right angle. In a normal ball the spokes are radial geodesics and the rims are geodesic spheres.",
    "takeaway": "The differential of $\\exp_p$ preserves inner products whenever one input is radial.",
    "worked": "Why does a geodesic sphere meet each radial geodesic orthogonally?",
    "steps": [
      "Choose a curve $v(s)$ in $T_pM$ with $|v(s)|=r$ constant. Set $v=v(0)$ and $w=v'(0)$.",
      "Differentiating $|v(s)|^2=r^2$ yields $2\\langle v,w\\rangle=0$.",
      "The image curve has tangent $(d\\exp_p)_v w$. The radial curve $t\\mapsto\\exp_p(tv)$ has velocity $(d\\exp_p)_v v$ at $t=1$.",
      "The Gauss lemma gives inner product $\\langle v,w\\rangle=0$ for these two velocities."
    ],
    "definition": {
      "q": "Write $A=(d\\exp_p)_v$ with $v\\ne0$. Which identity does the Gauss lemma guarantee for every $w$?",
      "options": [
        "$\\langle Av,Aw\\rangle=\\langle v,w\\rangle$",
        "$\\langle Aw,Aw\\rangle=\\langle w,w\\rangle$",
        "$\\langle Av,Aw\\rangle=0$"
      ],
      "reasons": [
        "One argument is the radial vector at $v$.",
        "Transverse lengths can shrink or expand.",
        "Orthogonality requires $\\langle v,w\\rangle=0$ first."
      ]
    },
    "exercise": {
      "q": "Let $A=(d\\exp_p)_v$. In an orthonormal basis let $v=(2,0)$ and $w=(3,4)$. What is the component of $Aw$ along the unit vector $Av/|Av|$?",
      "options": [
        "$3$",
        "$6$",
        "$5$"
      ],
      "reasons": [
        "The lemma gives $\\langle Av,Aw\\rangle=6$ and $|Av|=|v|=2$. Divide six by two.",
        "This pairs with the unnormalized radial vector.",
        "This is the original length of $w$, which includes its transverse component."
      ]
    },
    "proof": {
      "q": "For $A=(d\\exp_p)_v$ with $v\\ne0$, which argument justifies $|Av|=|v|$?",
      "options": [
        "Substitute $w=v$ into the Gauss lemma and take square roots.",
        "Use $(d\\exp_p)_0=\\mathrm{id}$ at the point $v$.",
        "Use orthogonality to every image of a transverse vector."
      ],
      "reasons": [
        "The equality of squared norms yields equality of the nonnegative lengths.",
        "The differentials at $0$ and at $v$ are distinct maps.",
        "Orthogonality alone cannot determine a vector's length."
      ]
    }
  },
  "F4": {
    "analogy": "Two towns on the equator can be joined by a short arc and a long arc. Both follow the equator without steering. The long arc still loses the distance contest.",
    "takeaway": "Geodesics minimize over sufficiently short segments. Long segments require a separate check.",
    "worked": "How does the Gauss lemma yield a length bound for a curve $c$ from $p$ to $\\exp_p v$ inside a normal ball?",
    "steps": [
      "Away from $p$ write $c(t)=\\exp_p(r(t)u(t))$ with $|u|=1$. Then $\\langle u,u'\\rangle=0$.",
      "The radial and angular velocities are orthogonal. The radial part has length $|r'|$, hence $|c'|^2\\ge (r')^2$.",
      "Integrate to obtain $\\ell(c)\\ge\\int |r'|\\,dt\\ge |r(b)-r(a)|=|v|$. At the centre use continuity, starting after the last visit to $p$.",
      "The radial geodesic attains the bound. A curve leaving the ball must first traverse every smaller radius, including one larger than $|v|$."
    ],
    "definition": {
      "q": "Which statement expresses local minimality at $p$?",
      "options": [
        "For all sufficiently small $v$, $d(p,\\exp_p v)=|v|$.",
        "For every $v$ where $\\exp_p v$ exists, $d(p,\\exp_p v)=|v|$.",
        "Every geodesic between two nearby points realizes their distance."
      ],
      "reasons": [
        "Short radial geodesics realize distance.",
        "A full great circle returns to its starting point.",
        "A long geodesic can still connect nearby points."
      ]
    },
    "exercise": {
      "q": "On the unit sphere a great-circle arc has length $5\\pi/4$. What is the distance between its endpoints?",
      "options": [
        "$3\\pi/4$",
        "$5\\pi/4$",
        "$\\pi/4$"
      ],
      "reasons": [
        "Spherical distance is the smaller central angle. Subtract $5\\pi/4$ from $2\\pi$.",
        "The chosen arc exceeds a semicircle.",
        "This measures the excess past the antipode."
      ]
    },
    "proof": {
      "q": "Why can angular motion never reduce speed below $|r'|$ inside a normal ball?",
      "options": [
        "Orthogonality makes the squared angular speed a nonnegative summand.",
        "The triangle inequality bounds the norm of a sum below by either summand.",
        "All curves through the ball have constant speed."
      ],
      "reasons": [
        "Pythagoras gives $|c'|^2=(r')^2+|V_{\\mathrm{ang}}|^2$.",
        "Opposite vectors can cancel.",
        "Even radial motion can have variable speed under reparametrization."
      ]
    }
  },
  "G1": {
    "analogy": "Carry a pencil along two short routes around opposite sides of a tiny rectangle on a globe. Compare the arrows at the same corner. Curvature measures the leading discrepancy per unit area.",
    "takeaway": "In do Carmo’s order the $Y$ derivative is outermost in the first term. The bracket corrects for noncommuting directions.",
    "worked": "Compute $R(\\partial_x,\\partial_y)\\partial_x$ in the hyperbolic half-plane (II.6).",
    "steps": [
      "Set $X=\\partial_x$, $Y=\\partial_y$. For $g=y^{-2}(dx^2+dy^2)$ we have $\\nabla_X X=Y/y$, $\\nabla_Y X=\\nabla_X Y=-X/y$ and $\\nabla_Y Y=-Y/y$.",
      "The product rule gives $\\nabla_Y(Y/y)=-Y/y^2-Y/y^2=-2Y/y^2$.",
      "Since $X(y)=0$, $\\nabla_X(-X/y)=-Y/y^2$.",
      "The bracket vanishes. Subtracting the second result from the first gives $R(X,Y)X=-Y/y^2$."
    ],
    "definition": {
      "q": "Which formula uses do Carmo’s sign?",
      "options": [
        "$\\nabla_Y\\nabla_XZ-\\nabla_X\\nabla_YZ+\\nabla_{[X,Y]}Z$",
        "$\\nabla_X\\nabla_YZ-\\nabla_Y\\nabla_XZ-\\nabla_{[X,Y]}Z$",
        "$\\nabla_Y\\nabla_XZ-\\nabla_X\\nabla_YZ-\\nabla_{[X,Y]}Z$"
      ],
      "reasons": [
        "The reversed commutator and the positive bracket term belong together.",
        "This common convention gives the negative of do Carmo’s tensor.",
        "The bracket sign here prevents cancellation of derivatives of scalar factors."
      ]
    },
    "exercise": {
      "q": "Suppose $R(X,Y)Z=U$ and $R(Y,Z)X=V$. What is $R(Z,X)Y$ for the Levi-Civita connection?",
      "options": [
        "$-U-V$",
        "$U+V$",
        "$-U+V$"
      ],
      "reasons": [
        "The first Bianchi identity makes the three cyclic terms sum to zero.",
        "Moving two terms across the equality reverses both signs.",
        "A cyclic permutation introduces no alternating signs in Bianchi’s sum."
      ]
    },
    "proof": {
      "q": "Why is $R(X,Y)(fZ)=fR(X,Y)Z$?",
      "options": [
        "Expand both derivatives. The remaining scalar term is $Y(Xf)-X(Yf)+[X,Y]f$.",
        "Pull $f$ through each covariant derivative separately by linearity.",
        "Set $[X,Y]=0$ because any two smooth fields commute at a point."
      ],
      "reasons": [
        "The mixed first derivatives cancel in pairs. The displayed coefficient vanishes by the bracket definition.",
        "The second slot satisfies the product rule and contributes extra terms.",
        "For $X=\\partial_x$ and $Y=x\\partial_y$ the bracket is $\\partial_y$ everywhere."
      ]
    }
  },
  "G2": {
    "analogy": "Draw two arrows across a sheet of paper. Stretching one arrow changes their parallelogram’s area, but the sheet still spans the same plane. The denominator removes this choice of scale and skew.",
    "takeaway": "Pair $R(x,y)x$ with $y$ in do Carmo’s order. Divide by the squared parallelogram area.",
    "worked": "Evaluate the algebraic curvature model from III.4 on a plane with orthonormal basis $x,y$.",
    "steps": [
      "The sheet gives $\\langle R(X,Y)Z,W\\rangle=c(\\langle X,W\\rangle\\langle Y,Z\\rangle-\\langle Y,W\\rangle\\langle X,Z\\rangle)$.",
      "Set $X=Z=x$ and $Y=W=y$. Orthogonality makes the first product zero. The second product is one.",
      "Thus $\\langle R(x,y)x,y\\rangle=-c$. Since $|x\\wedge y|^2=1$, the sectional curvature is $-c$."
    ],
    "definition": {
      "q": "For independent $x,y$ which quotient defines $K(\\sigma)$ in the course convention?",
      "options": [
        "$\\langle R(x,y)x,y\\rangle/|x\\wedge y|^2$",
        "$\\langle R(x,y)y,x\\rangle/|x\\wedge y|^2$",
        "$\\langle R(x,y)x,y\\rangle/(|x|^2|y|^2)$"
      ],
      "reasons": [
        "The same pair appears in the same order twice.",
        "Exchanging the last two arguments changes the sign.",
        "This misses the correction for nonorthogonal vectors."
      ]
    },
    "exercise": {
      "q": "If $|x|^2=4$, $|y|^2=5$, $\\langle x,y\\rangle=2$ and $\\langle R(x,y)x,y\\rangle=-8$, what is $K(\\sigma)$?",
      "options": [
        "$-1/2$",
        "$-2/5$",
        "$-2$"
      ],
      "reasons": [
        "The squared area is $4\\cdot5-2^2=16$. The quotient is $-8/16$.",
        "Dividing by $20$ would assume orthogonality.",
        "Dividing by $4$ uses the area rather than its square."
      ]
    },
    "proof": {
      "q": "Why is the quotient independent of the basis?",
      "options": [
        "An invertible basis change multiplies both quantities by the squared determinant.",
        "Every basis change is orthogonal and hence preserves both quantities.",
        "Multilinearity alone makes the numerator invariant under rescaling."
      ],
      "reasons": [
        "Alternation in each pair contributes one determinant. The wedge also scales by the determinant before squaring.",
        "Scaling one basis vector gives a nonorthogonal change.",
        "Doubling $x$ multiplies the numerator by four."
      ]
    }
  },
  "G3": {
    "analogy": "Imagine a table of travel times between towns. Average the other entries in one row, then average the row means. Here each pair of orthogonal directions contributes its sectional curvature.",
    "takeaway": "Homework III.5 uses the sum $Q$. Do Carmo divides by $n-1$ for directional Ricci and averages once more for scalar curvature.",
    "worked": "In an orthonormal frame in dimension three let $K_{12}=2$, $K_{13}=4$, $K_{23}=6$. Compute both averages.",
    "steps": [
      "For $x=z_1$, only $z_2,z_3$ contribute. Thus $Q(z_1,z_1)=2+4=6$.",
      "Divide by two to get $\\operatorname{Ric}_p(z_1)=3$. The other two means are $(2+6)/2=4$ and $(4+6)/2=5$.",
      "The normalized scalar curvature is $K(p)=(3+4+5)/3=4$. The unnormalized trace is $6+8+10=24$."
    ],
    "definition": {
      "q": "Which formula for do Carmo’s scalar curvature is valid in every dimension $n\\ge 2$?",
      "options": [
        "$\\operatorname{tr}Q/[n(n-1)]$",
        "$\\operatorname{tr}Q/n$",
        "$\\operatorname{tr}Q$"
      ],
      "reasons": [
        "Average the $n-1$ transverse contributions, then average over the $n$ basis vectors.",
        "This averages the sums but omits their normalization.",
        "This is the unnormalized double contraction."
      ]
    },
    "exercise": {
      "q": "A four-dimensional manifold has constant sectional curvature $-2$. For unit $x$, find $(Q(x,x),\\operatorname{Ric}_p(x))$.",
      "options": [
        "$(-6,-2)$",
        "$(-2,-6)$",
        "$(-8,-2)$"
      ],
      "reasons": [
        "Complete $x$ to an orthonormal basis. Three perpendicular directions each contribute $-2$. Divide their sum by three.",
        "The sum and the average are interchanged.",
        "The plane containing $x$ twice contributes zero by skew symmetry."
      ]
    },
    "proof": {
      "q": "Which proof shows $Q$ is symmetric as required in III.5?",
      "options": [
        "Exchange the two argument pairs in every $(x,z_i,y,z_i)$.",
        "Exchange $x$ and $y$ using skew symmetry of the first pair.",
        "Choose a single orthonormal basis containing arbitrary $x$ and $y$."
      ],
      "reasons": [
        "Pair symmetry gives $(y,z_i,x,z_i)$ term by term. Summing yields $Q(y,x)$.",
        "They occupy the first and third slots, so this skew symmetry does not apply.",
        "Two arbitrary vectors need not be orthogonal or normalized."
      ]
    }
  },
  "H1": {
    "analogy": "Two hikers leave the same spot in slightly different directions, each walking straight ahead. A Jacobi field gives their first-order separation per unit change in the starting direction.",
    "takeaway": "Curvature controls the second covariant derivative of separation. Initial separation and its derivative fix the entire field.",
    "worked": "Find the angular Jacobi field along a unit-speed great circle on the unit sphere.",
    "steps": [
      "Write $T=\\gamma'$ and choose a unit parallel normal $E$ within the tangent planes. Vary the initial velocity by an angle, keeping the base point fixed.",
      "The variation gives $J(0)=0$ and $DJ/dt(0)=E(0)$. Try $J=jE$. Since $E$ is parallel, $D^2J/dt^2=j''E$.",
      "The unit sphere has $R(T,E)T=E$. Hence $j''+j=0$ with $j(0)=0$ and $j'(0)=1$.",
      "Thus $J(t)=\\sin(t)E(t)$. At $t=\\pi$ the geodesics meet at the antipode."
    ],
    "definition": {
      "q": "Which equation defines a Jacobi field in do Carmo’s convention?",
      "options": [
        "$D^2J/dt^2+R(\\gamma',J)\\gamma'=0$",
        "$D^2J/dt^2+R(J,\\gamma')\\gamma'=0$",
        "$D^2J/dt^2+R(\\gamma',\\gamma')J=0$"
      ],
      "reasons": [
        "The velocity occupies the first and third slots.",
        "Swapping the first two slots reverses the curvature term.",
        "The curvature term vanishes by skew symmetry, even on a sphere."
      ]
    },
    "exercise": {
      "q": "Let $J$ be a Jacobi field along a Euclidean geodesic in the plane, with $J(0)=(1,0)$ and $J'(0)=(0,2)$. Find $J(3)$.",
      "options": [
        "$(1,6)$",
        "$(0,6)$",
        "$(1,9)$"
      ],
      "reasons": [
        "Flatness gives $J''=0$. Integration yields $J(t)=(1,2t)$.",
        "The initial offset is missing.",
        "A quadratic displacement would require nonzero acceleration."
      ]
    },
    "proof": {
      "q": "For $J(t)=\\partial_s f(t,0)$, why does $f(0,s)=p$ imply $J(0)=0$?",
      "options": [
        "Differentiate the constant curve $s\\mapsto f(0,s)$.",
        "Differentiate $t\\mapsto f(t,0)$ at the starting point.",
        "Apply uniqueness because all geodesics through $p$ coincide."
      ],
      "reasons": [
        "Its derivative is zero in $T_pM$, exactly the initial variation field.",
        "This gives the geodesic velocity, which can be nonzero.",
        "Uniqueness requires the same initial velocity too."
      ]
    }
  },
  "H2": {
    "analogy": "Stretch a string from the north pole across a globe. Keep the surface distance fixed and sweep the free end around a latitude. The traced circle is shorter than its flat counterpart.",
    "takeaway": "For small circles the linear term is universal. The cubic deficit records Gaussian curvature at the centre.",
    "worked": "Compute the circumference expansion on the unit sphere and check its sign (III.7).",
    "steps": [
      "A point at geodesic distance $r$ from the north pole has height $\\cos r$. Its horizontal radius is $\\sqrt{1-\\cos^2r}=\\sin r$ for $0<r<\\pi$.",
      "Hence $L_r=2\\pi\\sin r$. Substitute $\\sin r=r-r^3/6+O(r^5)$.",
      "This gives $L_r=2\\pi r-(\\pi/3)r^3+O(r^5)$, consistent with $K(p)=1$."
    ],
    "definition": {
      "q": "Inside a normal ball on a surface, how is the geodesic circle of radius $r$ about $p$ constructed?",
      "options": [
        "Map the tangent circle $\\{v\\in T_pM:|v|=r\\}$ by $\\exp_p$.",
        "Take all points at ambient Euclidean distance $r$ from $p$.",
        "Take all points with coordinate distance $r$ in any chart."
      ],
      "reasons": [
        "Every radial geodesic segment of length $r$ minimizes there.",
        "Chord length and intrinsic distance differ on a sphere.",
        "Arbitrary changes of coordinates can stretch the coordinate circle."
      ]
    },
    "exercise": {
      "q": "If $L_r=2\\pi r+(2\\pi/3)r^3+o(r^3)$, what is $K(p)$?",
      "options": [
        "$-2$",
        "$2$",
        "$-2/3$"
      ],
      "reasons": [
        "Equate cubic coefficients to obtain $-\\pi K(p)/3=2\\pi/3$.",
        "A positive cubic correction signals negative curvature.",
        "The conversion multiplies the coefficient by $-3/\\pi$."
      ]
    },
    "proof": {
      "q": "Why is the first possible curvature correction to circumference cubic on a smooth surface?",
      "options": [
        "Differentiate $j''=-K(\\gamma(t))j$ using $j(0)=0$ and $j'(0)=1$.",
        "Assume curvature is constant along all sufficiently short radii.",
        "Use $L_0=0$ and $L'_0=2\\pi$ to conclude $L''_0=0$."
      ],
      "reasons": [
        "Then $j''(0)=0$ and $j'''(0)=-K(p)$. Taylor expansion followed by angular integration gives the cubic term.",
        "Smooth curvature may vary arbitrarily close to $p$.",
        "The value and slope alone allow an arbitrary quadratic term."
      ]
    }
  }
};
