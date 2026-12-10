@@ complex-analytic
say: A complex function that has a derivative in the complex sense is so rigid that its integral around a loop depends only on a few special points inside, which turns many hard real integrals into short sums.
mixup: Complex differentiable is not the same as smooth in the real sense. Asking for a derivative that is the same from every direction in the plane is a far stronger demand, and it is why such functions behave so tidily.
real: Augustin-Louis Cauchy developed the integral theorem and the residue idea in the 1820s and 1830s, and in the 1890s Jacques Hadamard and Charles de la Vallee Poussin independently proved the prime number theorem, which says how thinly the primes are spread, by studying the Riemann zeta function as a complex function.

## 1
Picture a stretched rubber sheet pinned down at a few points. Wherever you leave it unpinned, the sheet is forced into one smooth shape, because every part is tied to its neighbours. Tweak it a little in one place and the whole sheet has to follow.

Functions of a complex variable can behave like that sheet. If such a function is well behaved over a patch of the plane, then knowing it on a small circle tells you its value everywhere inside. Trouble can only come from a handful of pinned points where the function misbehaves, and those few points control everything that happens around them.

Now suppose you want to add up the function's values along a closed loop. Instead of grinding through the loop, you only need to look at the pinned trouble spots inside it. The rest of the loop contributes nothing. That is why a hard integral along the real line can sometimes be solved by stepping into the plane, drawing a big loop, and counting a few special points.

The subject is called **complex analysis**, and the trouble spots are called poles.

?? Why can an integral round a loop be found from just a few points?
- Because the loop is always very short.
- *A well-behaved complex function is so rigid that only its trouble spots inside the loop affect the total.
- Because computers do the sum for you.
- Because complex numbers are always larger than real ones.
>> Rigidity means the smooth parts cancel out round a loop, leaving only the contribution of the points where the function breaks.

## 2
A complex number is $z = x + iy$, and a function $f(z)$ is **holomorphic** (complex differentiable) at a point when the limit

$$f'(z) = \lim_{h \to 0} \frac{f(z+h)-f(z)}{h}$$

exists, where $h$ is a complex number that may approach zero from any direction in the plane. Demanding the same answer from every direction is very strong. It forces $f$ to have derivatives of every order, and to equal its Taylor series near each point. A function with that property on a region is called **analytic**.

Two results carry most of the subject.

- **Cauchy's integral theorem.** If $f$ is holomorphic on and inside a simple closed loop, then $\oint f(z)\,dz = 0$.
- **The residue theorem.** If $f$ is holomorphic on and inside the loop except at finitely many isolated singular points, none on the loop, then, for a simple closed loop traversed anticlockwise, $\oint f(z)\,dz = 2\pi i \sum \text{Res}(f, z_k)$, summed over the singular points inside.

A **residue** is the coefficient of $1/(z-z_k)$ in the expansion of $f$ around the singular point. It is one number that captures what the point contributes.

**Where you meet it.** Fluid flow round wings, electronic filters and the analysis of waves in quantum physics all use contour integrals and residues. It is taught in advanced undergraduate maths, usually after you meet [[complex-numbers]] and [[eulers-formula]].

**What it is not.** It is not just "calculus with $i$ in it". The ordinary rules look the same, but the rigidity is a new phenomenon with no real counterpart: a real function can be smooth and still be changed in one place without affecting its neighbours.

**How to think about it.** The residue theorem is the [[ftc|main theorem of calculus]] in the plane. In one dimension an integral depends only on the endpoints. In two dimensions, because the function is holomorphic, an integral around a loop depends only on what is trapped inside, and that is a handful of residues. Real integrals on the whole line are then recovered by closing the path with a big arc that contributes nothing. Many [[fourier]] integrals are done this way.

?? What does the residue theorem need to hold?
- The function must be real everywhere.
- *The function must be holomorphic on and inside the loop except at finitely many isolated points, none on the loop.
- The loop must be a perfect circle.
- The function must have no singular points at all.
>> Those are the hypotheses; the singular points inside are exactly what the formula sums.

## 3
**Worked example: the integral of $1/(1+x^2)$ over the whole real line.** You can check this one by ordinary calculus, which makes it a safe place to see the machinery: the answer is $\arctan(\infty)-\arctan(-\infty) = \pi$.

Now do it with residues.

1. Replace $x$ by $z$. The function $f(z) = 1/(1+z^2) = 1/((z-i)(z+i))$ has two poles, at $z = i$ and $z=-i$.
2. Draw the loop: the real segment from $-R$ to $R$, then a half circle of radius $R$ through the upper half plane. For $R > 1$ it encloses only $z=i$.
3. The residue at $z=i$ is the value of the rest of the function there: $1/(z+i)$ at $z=i$ is $1/(2i)$.
4. The residue theorem gives loop integral $= 2\pi i \cdot \frac{1}{2i} = \pi$.
5. On the half circle, $|f(z)|\le 1/(R^2-1)$ and the arc length is $\pi R$, so that piece is at most $\pi R/(R^2-1)$, which goes to $0$ as $R\to\infty$.
6. So the real-line integral is $\pi$. It matches.

**A second case that calculus finds awkward.** $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{(1+x^2)^2}$. Now the pole at $i$ is double. For $1/((z-i)^2(z+i)^2)$ the residue is the derivative of $(z+i)^{-2}$ at $i$, which is $-2(z+i)^{-3} = -2/(2i)^3 = 1/(4i)$. So the integral is $2\pi i\cdot\frac{1}{4i} = \pi/2$.

**A case that really needs the plane.** $\displaystyle\int_{-\infty}^{\infty}\frac{\cos x}{1+x^2}\,dx$ has no elementary antiderivative. Use $e^{iz}$ in place of $\cos x$, which is allowed because the real part of the answer is what we want. The residue at $i$ is $e^{i\cdot i}/(2i)=e^{-1}/(2i)$, so the integral of $e^{ix}/(1+x^2)$ is $2\pi i\cdot e^{-1}/(2i)=\pi/e\approx 1.156$. The imaginary part (the integral of $\sin x/(1+x^2)$) is zero by symmetry, so the cosine integral is $\pi/e$. The big arc vanishes by a standard bound called Jordan's lemma, because $e^{iz}$ shrinks in the upper half plane.

?? In the example, why was only the pole at $z=i$ counted?
- The pole at $-i$ has a residue of zero.
- *Only $z=i$ lies inside the upper half circle loop.
- Poles with negative imaginary part do not exist.
- The residue theorem only counts one pole.
>> The loop runs through the upper half plane, so only the pole inside it, at $i$, contributes.

## 4
**Under the hood (specialist).** The deeper statements are these.

- **Cauchy's integral formula.** If $f$ is holomorphic on and inside a simple closed positively oriented loop $C$ and $a$ lies inside, then $f(a) = \frac{1}{2\pi i}\oint_C \frac{f(z)}{z-a}\,dz$. Differentiating under the integral shows $f$ has derivatives of all orders. This is the source of the rigidity.
- **Identity theorem.** If two holomorphic functions on a connected region agree on a set with a limit point inside the region, they agree everywhere. A function is pinned down by its values on a tiny arc.
- **Liouville's theorem.** A bounded entire function (holomorphic on the whole plane) is constant. This gives a short proof of the theorem that every non-constant polynomial has a complex root.
- **Laurent series.** Near an isolated singularity, $f(z)=\sum_{n=-\infty}^{\infty} a_n (z-z_0)^n$. The residue is $a_{-1}$. The singularity is removable (no negative powers), a pole of order $m$ (finitely many), or a worse kind with infinitely many negative powers. Near that worse kind of singularity the function comes arbitrarily close to every complex value (Casorati-Weierstrass), and in fact takes every value except at most one (Picard).
- **Residue at a pole of order $m$.** $\text{Res}=\frac{1}{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}\big[(z-z_0)^m f(z)\big]$.
- **Argument principle.** For $f$ meromorphic inside and on a loop with no zeros or poles on it, $\frac{1}{2\pi i}\oint f'/f\,dz = N - P$, the zeros minus poles, counted with multiplicity. Rouche's theorem and the Nyquist stability criterion in control engineering follow from it.
- **Analytic continuation.** A holomorphic function extends in at most one way along a path, which is how the Riemann zeta function is defined beyond the region where its series converges.
- **Conformal maps.** A holomorphic function with non-zero derivative preserves angles, and the Riemann mapping theorem says any simply connected proper open subset of the plane maps conformally onto the unit disc. Potential flow in two dimensions and electrostatics use this to turn awkward boundaries into circles.

**Limits.** The residue method needs a function that extends to the plane, and the closing arc must be controlled, by the estimate lemma for rational functions or by Jordan's lemma for oscillating ones. Many integrals resist it, and branch cuts for functions like the logarithm or square root need keyhole contours and care about which branch is in use.

**Where AI meets it.** The link is real but modest. The [[fourier]] transform that powers signal processing and some model layers is a complex-analytic object, and the residue and pole picture is how the stability of filters and recurrent systems is read off from a transfer function. Complex-valued networks and signal models use [[complex-numbers]] directly. But modern deep learning rarely uses holomorphic structure itself, and the analogy between "rigid" analytic functions and trained networks is loose: networks are built from non-holomorphic pieces such as absolute values and ReLU.

?? What does Liouville's theorem say?
- Every complex function has a residue.
- *A bounded function that is holomorphic on the whole plane must be constant.
- Every holomorphic function is bounded.
- Residues can only be found for rational functions.
>> Boundedness plus entire holomorphy leaves no room for variation, which is how rigid these functions are.

## 5
**Where it came from.** Cauchy's work in the 1820s and 1830s gave the integral theorem and the residue calculus. Bernhard Riemann's doctoral thesis of 1851 reorganised the subject around geometry, with conformal maps and what are now called Riemann surfaces, and Karl Weierstrass built it from power series. The two views are equivalent and each is still used.

**A landmark use.** Riemann's 1859 paper on the number of primes below a given size treated the zeta function as a complex function and tied the distribution of primes to its zeros. Hadamard and de la Vallee Poussin (both 1896) showed the zeta function has no zeros on the line where the real part is 1, and from that proved the prime number theorem, which says the count of primes up to $x$ is close to $x/\ln x$.

**Open problems.** The Riemann hypothesis, that every non-trivial zero of the zeta function has real part one half, is still unproved. Its truth is equivalent to a much tighter bound on the error in the prime number theorem, of roughly the size of the square root of $x$. In mathematical physics, contour methods and analytic continuation appear in the study of scattering amplitudes, where physicists look for structures that make calculations of particle collisions far shorter than the textbook route; how far that programme extends is still being worked out. In analysis, researchers continue to study when a function with partial information, such as values on an arc, can be recovered stably, because the identity theorem says recovery is possible in principle but small errors in the data can destroy it in practice.

**Where it meets AI.** Fast Fourier methods and their complex-valued relatives are used in signal models, and complex-analytic ideas guide the stability analysis of recurrent systems. Whether learned models can usefully exploit holomorphic constraints, as opposed to treating complex numbers as pairs of reals, is not established.

**What is still unknown.** Whether the Riemann hypothesis is true, and whether the physical programme of computing scattering by analytic structure can be pushed to all orders.

?? What did the prime number theorem proofs of 1896 use?
- Only integer arithmetic.
- *The Riemann zeta function studied as a complex function, including that it has no zeros on the line with real part 1.
- Computer search.
- The main theorem of calculus alone.
>> Hadamard and de la Vallee Poussin used complex analysis of the zeta function, which is why the subject links to number theory.

@@ radians
say: Measuring an angle by the length of arc it cuts off a circle of radius 1 turns sine and cosine into the horizontal and vertical position of a point going round the circle.
mixup: A radian is not a strange new kind of angle. It is the same angle in a different unit: 180 degrees equals pi radians, so one radian is about 57.3 degrees. The unit is chosen because it makes formulae simple, not because it is more exact.
real: When Roger Cotes wrote about angles in the early 1700s he already used the length of arc on a circle of radius 1 as the natural measure. The name radian dates from the 1870s, and credit is usually shared between Thomas Muir and James Thomson. It is now the standard unit of angle in the SI system and in every maths library.

## 1
Walk round the edge of a round pond with a one-metre piece of string held out as your guide. Every time you have walked one string-length along the edge, ask: how far have I turned, looking from the middle of the pond? That turn is **one radian**.

Degrees are a human choice. Someone decided to cut a full turn into 360 slices, perhaps because 360 divides by so many numbers. Radians are chosen by the circle itself. They ask only: how much edge have you travelled compared with the distance from the centre?

If the pond has a radius of 1, then the angle in radians is simply the length of edge you have walked. Go all the way round and you have walked the circumference, which is $2\pi$, about 6.28. So a full turn is $2\pi$ radians, a half turn is $\pi$, and a quarter turn is $\pi/2$.

Now imagine a point travelling round that circle of radius 1. Its position left or right of the centre is the **cosine** of the angle, and its height above or below is the **sine**. That picture is the unit circle.

?? On a circle of radius 1, what is the angle in radians for a walk of arc length 2?
- 2 degrees
- *2 radians
- $2\pi$ radians
- 1 radian
>> When the radius is 1, the angle in radians equals the arc length walked.

## 2
**Definition.** For any circle, the angle at the centre, in radians, is

$$\theta = \frac{s}{r}$$

where $s$ is the arc length cut off and $r$ is the radius. It is a ratio of two lengths, so it does not depend on the size of the circle.

Because the whole circumference is $2\pi r$, a full turn is $2\pi$ radians. So

$$180^\circ = \pi \text{ radians}, \qquad 1 \text{ radian} = \frac{180}{\pi}^\circ \approx 57.2958^\circ.$$

**The unit circle.** Take the circle of radius 1 centred at the origin. A point reached by turning an angle $\theta$ anticlockwise from the positive horizontal axis has coordinates $(\cos\theta, \sin\theta)$. This extends sine and cosine from triangles, as in school trigonometry, to every angle, including negative ones and ones bigger than a full turn.

**Why it matters.** Sine and cosine are [[function|functions]] of an angle, and radians make their calculus clean. In radians, $\frac{d}{d\theta}\sin\theta = \cos\theta$. In degrees there would be an annoying factor of $\pi/180$ in every formula. Arc length is $s=r\theta$, sector area is $\frac12 r^2\theta$, and the small-angle approximation $\sin\theta\approx\theta$ holds. All of these need radians.

**Where you meet it.** Anyone who programs graphics, sound or rotation uses radians; every common programming language's `sin` and `cos` take them. School trigonometry moves to radians so that formulae simplify, and the link with circles and pi is direct.

**How to think about it.** A radian is "how far round, measured in radius-lengths". That is why [[eulers-formula]], $e^{i\theta}=\cos\theta+i\sin\theta$, only works as written when $\theta$ is in radians, and why the waves in a [[fourier]] analysis are written with $\sin(\omega t)$ where $\omega$ is in radians per second.

?? Why do calculus formulae for sine and cosine look simplest in radians?
- Because radians are more accurate than degrees.
- *Because radian measure is arc length on a unit circle, so no conversion factor appears in the derivative.
- Because there are fewer radians than degrees in a circle.
- Because computers cannot use degrees.
>> In radians the derivative of sine is exactly cosine; in degrees a factor of pi over 180 appears.

## 3
**Converting.** Multiply degrees by $\pi/180$ to get radians; multiply radians by $180/\pi$ to get degrees.

| Degrees | Radians | Point $(\cos\theta,\sin\theta)$ |
|---|---|---|
| 0 | 0 | (1, 0) |
| 30 | $\pi/6\approx0.5236$ | $(\sqrt3/2, 1/2)\approx(0.866, 0.5)$ |
| 45 | $\pi/4\approx0.7854$ | $(0.7071, 0.7071)$ |
| 60 | $\pi/3\approx1.0472$ | $(0.5, 0.866)$ |
| 90 | $\pi/2\approx1.5708$ | (0, 1) |
| 180 | $\pi\approx3.1416$ | (-1, 0) |
| 270 | $3\pi/2\approx4.7124$ | (0, -1) |

**Arc length and sector area.** A wheel of radius 0.35 m turns through 2.4 radians. The arc length is $0.35\times2.4 = 0.84$ m. The area of the sector it sweeps is $\frac12\times0.35^2\times2.4 = 0.147$ square metres. In degrees you would first convert, and many mistakes happen right there.

**The small-angle check.** Take $\theta=0.1$ radians. Then $\sin 0.1 = 0.099833$, which is within 0.2 per cent of $0.1$. This is why a pendulum swinging through a small angle behaves simply. Now feed the number 0.1 to a sine function meant for degrees: the answer is about $0.001745$, a different thing entirely. Mixing the units is a classic bug.

**Why $\sin\theta/\theta\to1$.** On the unit circle, compare three areas for a small positive $\theta$: the triangle from the centre to the chord, the sector, and the larger triangle formed by the tangent. Their areas are $\frac12\sin\theta$, $\frac12\theta$ and $\frac12\tan\theta$, in that order, each smaller than the next. Dividing through by $\frac12\sin\theta$ gives $1 < \theta/\sin\theta < 1/\cos\theta$, which squeezes $\theta/\sin\theta$ to 1 as $\theta\to0$. The sector area being $\frac12\theta$ is exactly where radians matter. This limit is the key step in showing the derivative of sine is cosine.

?? A wheel of radius 2 m turns through 1.5 radians. How far does a point on its rim travel?
- 0.75 m
- 1.5 m
- *3 m
- 6 m
>> Arc length is radius times angle in radians, so 2 times 1.5 is 3 metres.

## 4
**Under the hood (specialist).** Because $\sin$ and $\cos$ are defined for real arguments by the power series

$$\sin x=\sum_{n\ge0}\frac{(-1)^n x^{2n+1}}{(2n+1)!},\qquad \cos x=\sum_{n\ge0}\frac{(-1)^n x^{2n}}{(2n)!},$$

the argument $x$ is a pure real number, and the series are the cleanest definition. Geometry then identifies $x$ with arc length on the unit circle. With this definition, $\sin' = \cos$ and $\cos'=-\sin$ follow term by term, and $\pi$ can be defined as twice the first positive zero of cosine.

**Why the unit is natural.** The functions $\sin$ and $\cos$ are the solutions of $y''=-y$. A different angle unit would make this $y''=-k^2y$ with $k=\pi/180$ for degrees. Radians are the unit in which the constant disappears. In the language of dimensional analysis, a radian is a ratio of two lengths, so it is dimensionless, and SI treats it as a derived unit equal to one. There is a continuing debate among metrologists about whether this is tidy, since it hides angle in equations such as torque equals moment of inertia times angular acceleration.

**Practical points.**

- **Range reduction.** Libraries reduce large arguments modulo $2\pi$ before evaluating. Doing this naively loses accuracy because $\pi$ is irrational and stored with finite precision; good implementations use extra-precision constants. See [[floating-point]].
- **Wrapping.** Angles are periodic: $\theta$ and $\theta+2\pi$ are the same direction. Code that compares angles must handle wrap-around, for instance with `atan2(sin(a-b), cos(a-b))`.
- **Two-argument arctangent.** `atan2(y, x)` returns an angle in $(-\pi,\pi]$ using both signs, which plain $\arctan(y/x)$ cannot do.
- **Rotation matrices.** In the plane, rotating by $\theta$ is multiplication by $\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}$, and by $e^{i\theta}$ in complex form.

**Limits of single angles.** In three dimensions, describing a rotation by three angles (Euler angles) runs into gimbal lock, where two axes line up and a degree of freedom is lost, and the angle values jump near the singular orientations. Unit quaternions, introduced by William Rowan Hamilton in 1843, represent a 3D rotation by four numbers with no such singularity, at the cost of a double cover: $q$ and $-q$ are the same rotation.

**Where AI meets it.** The link is concrete. Transformer models need to tell tokens apart by position, and rotary position embeddings (Su and colleagues, 2021) do it by rotating pairs of numbers in the query and key vectors by an angle that grows with position, so that the dot product depends on the distance between tokens. This is a rotation by radians in many two-dimensional planes at once; see [[embedding]]. The original sinusoidal position encodings also use sines and cosines at geometrically spaced frequencies. The picture of "a point going round a circle" is literal here, not an analogy. Angle-valued quantities such as joint angles or compass bearings are awkward to predict directly because of wrap-around, so practitioners often predict $(\cos\theta,\sin\theta)$ instead.

?? Why can a plain arctangent of $y/x$ not give a full-circle angle?
- Because tangent is not defined in radians.
- *Dividing loses the signs of $x$ and $y$, so opposite directions give the same ratio.
- Because arctangent only works for angles below 1 radian.
- Because $x$ can never be zero.
>> $y/x$ is the same for opposite points on a line through the origin, so `atan2` uses both signs to pick the right quadrant.

## 5
**Open and debated points.**

- **Is the radian a unit at all?** Metrologists continue to discuss whether angle should be treated as dimensionless, as a base quantity, or in some other way. A 2015 article in the journal Metrologia by Mohr and Phillips argued instead that the radian should be kept as a proper coherent unit of angle, rather than being replaced by the plain number one, and suggested how the SI could be adjusted to match. The matter is practical, because mistakes with hertz versus radians per second are real, and not settled by everyone.
- **Teaching.** Whether pupils should meet radians earlier, as the measure of "how far round" before any trigonometry, is discussed by maths educators; the evidence from controlled studies is thin. Some argue for a unit of a full turn (the tau convention, $\tau=2\pi$) because a quarter turn is then a quarter; this is a matter of taste rather than mathematics.
- **Rotation representation.** Which representation of 3D rotation suits learning best is an open research question. Zhou and colleagues (2019) argued that representations of rotation in fewer than five dimensions have discontinuities that make them harder for neural networks to regress, and that five- and six-number representations are continuous and easier to learn. Others have explored quaternions, rotation matrices projected onto the rotation group, and angle-axis forms; no one choice wins in every setting.
- **Periodic data in models.** Handling inputs and outputs that wrap round, such as phases, directions and times of day, is routinely done by sine and cosine features, but principled choices of frequencies and the effect on generalisation are studied rather than closed.

**Landmarks.** Hamilton's discovery of quaternions (1843) opened the algebra of 3D rotation. Su and colleagues (2021) turned rotation by angles into a working positional scheme in language models. Zhou and colleagues (2019) gave evidence for continuous rotation representations in learning.

**What is still unknown.** Whether a universally best parametrisation of rotation exists for learning, and whether the unit of angle will ever be treated uniformly across physics, engineering and software.

?? What problem do quaternions avoid that three Euler angles suffer from?
- Rounding error in the value of pi.
- *Gimbal lock, where two rotation axes line up and a degree of freedom is lost.
- The need for any rotation at all.
- Angles larger than 360 degrees.
>> Unit quaternions use four numbers and have no singular orientation, unlike three-angle descriptions.

@@ ode-basics
say: A differential equation links a quantity to its rate of change, and solving it recovers the whole pattern over time, such as decay, growth or a swinging spring.
mixup: Solving a differential equation does not give a number but a whole function, and usually many functions: a family with free constants. Extra information, such as the starting value, picks out the one that matches your situation.
real: Isaac Newton in the 1680s showed that an inverse-square pull gives elliptical orbits, which in modern notation is the solution of a differential equation, force equals mass times acceleration. Edmond Halley used Newton's methods in 1705 to predict that a comet would return, and it did, in 1758; comet paths are still predicted by solving differential equations numerically.

## 1
Fill a bath and pull the plug. The water drains fast at first, when the level is high and the pressure strong, then more slowly as it empties. You know one thing about the bath: the faster it is draining, the higher the level.

That sentence is a differential equation in disguise. It says "the rate of change of the water level depends on the water level". You are not told the level at each moment. You are told a rule linking the level to how fast it changes.

Now you want the full story: the level at every moment, from full to empty. Finding it is **solving the equation**. For the bath the answer is a smooth curve that falls steeply and then flattens, called exponential decay.

The same trick describes a hot cup of tea cooling, a medicine leaving the blood, a population growing and a weight bouncing on a spring. In each case you know a rule about change and want the whole pattern.

?? What is a differential equation?
- A list of measurements taken each second.
- *A rule linking a changing quantity to how fast it is changing.
- A way to subtract two equations.
- A graph with two lines.
>> It ties the quantity to its rate of change, and solving it recovers the quantity itself.

## 2
An **ordinary differential equation** (ODE) involves a function $y(t)$ of one variable and its derivatives. Its **order** is the highest derivative that appears. The simplest and most useful ones are:

- **Growth and decay:** $\dfrac{dy}{dt}=ky$, with solution $y=y_0e^{kt}$. Positive $k$ is growth, negative $k$ is decay.
- **The swinging spring:** $\dfrac{d^2x}{dt^2}=-\omega^2 x$, with solutions $x=A\cos\omega t+B\sin\omega t$. Oscillation appears because the pull always points back to the middle.

The solution is not a single curve. $dy/dt=ky$ is solved by $Ce^{kt}$ for any constant $C$. An **initial condition**, such as $y(0)=y_0$, fixes the constant. The pair is an **initial value problem**.

**Why it matters.** Engineers, epidemiologists and economists build models from differential equations, and weather and spacecraft software solve them numerically every day. Differential equations are the language in which the laws of physics are mostly written.

**What it is not.** It is not an algebraic equation for a number. And not every equation has a neat formula: most ODEs that arise in practice cannot be solved in closed form, so they are solved by computer ([[numerical-error]] then matters).

**How to think about it.** The equation says: standing at this value, here is the direction to move. Solving it means following those directions. The idea builds on the [[derivative]], and on [[exp-log|exponentials and logarithms]], which appear in many solutions. When the unknowns appear linearly, as in [[linear-systems]], solutions add up, which is why they can be solved by a standard recipe. The pictures of such solutions are drawn in [[phase-portraits]], and adding random noise to the equation leads to [[stochastic-calculus]].

?? What fixes the free constant in the general solution $Ce^{kt}$?
- The size of the computer.
- *An initial condition, such as the value at time zero.
- The value of $k$ only.
- Nothing, it can stay free.
>> The general solution is a family of curves; the starting value picks out the one that matches the situation.

## 3
**Example 1: solving by hand.** A cup of drink cools towards room temperature. Newton's law of cooling says the rate of change of the excess temperature $y = T-T_{\text{room}}$ is proportional to $y$: $dy/dt=-0.3y$ (time in minutes). The drink starts 80 degrees above the room, so $y(0)=80$.

Separate the variables: $\dfrac{dy}{y}=-0.3\,dt$. Integrate both sides: $\ln y=-0.3t+c$. So $y=Ce^{-0.3t}$, and $y(0)=80$ gives $C=80$.

After 5 minutes, $y=80e^{-1.5}\approx17.85$ degrees above room temperature. After 10 minutes, $80e^{-3}\approx3.98$.

**Half-life.** For $dy/dt=-ky$, the time to halve is $\ln 2/k$. For carbon-14, with a half-life of 5,730 years, $k=\ln2/5730\approx1.21\times10^{-4}$ per year. That is how radiocarbon dating turns a measured fraction into an age.

**Example 2: stepping by hand (Euler's method).** When there is no formula, march along the direction. For $y'=y$, $y(0)=1$, the true value at $t=1$ is $e\approx2.7183$. Euler's rule is $y_{n+1}=y_n+h\,f(y_n)$.

| Step size $h$ | Steps | Calculation | Estimate of $y(1)$ |
|---|---|---|---|
| 0.5 | 2 | $1.5^2$ | 2.25 |
| 0.25 | 4 | $1.25^4$ | 2.4414 |
| 0.125 | 8 | $1.125^8$ | 2.5658 |

Each halving of $h$ roughly halves the error. The method is first-order accurate: error proportional to $h$.

**A solution that blows up.** $y'=y^2$, $y(0)=1$ has solution $y=1/(1-t)$, which becomes infinite at $t=1$. A solution may exist only for a limited time.

?? In Euler's method on $y'=y$ with $h=0.5$, what is $y(1)$?
- 2
- *2.25
- 2.5
- 2.7183
>> Two steps of multiplying by $1+0.5=1.5$ give $1.5^2=2.25$.

## 4
**Under the hood (specialist).** The theory answers whether a solution exists and is unique.

**Picard-Lindelof theorem.** For $y'=f(t,y)$, $y(t_0)=y_0$, if $f$ is continuous and Lipschitz continuous in $y$ on a rectangle around $(t_0,y_0)$, then there is a unique solution on some interval around $t_0$. Without the Lipschitz condition uniqueness can fail: $y'=\sqrt{|y|}$, $y(0)=0$ is solved by $y=0$ and also by $y=t^2/4$ for $t\ge0$. The proof is a [[fixed-point-iteration|fixed point]] argument: the integral operator $y\mapsto y_0+\int f(s,y(s))ds$ is a contraction on short intervals.

**Linear systems.** For $\mathbf{y}'=A\mathbf{y}$, the solution is $\mathbf{y}(t)=e^{At}\mathbf{y}_0$. If $A$ has eigenvalue $\lambda$ with eigenvector $\mathbf v$, then $e^{\lambda t}\mathbf v$ is a solution, and the real parts of the eigenvalues decide growth or decay (see [[eigen]]). A higher-order ODE is rewritten as a first-order system, which is how software handles them.

**Numerical methods.**

| Method | Order | Cost per step | Note |
|---|---|---|---|
| Euler | 1 | 1 evaluation | Simple, rarely accurate enough |
| Classical Runge-Kutta (RK4) | 4 | 4 evaluations | Workhorse for smooth problems |
| Adaptive Runge-Kutta (such as Dormand-Prince) | 4 and 5 | about 6 | Chooses step size from an error estimate |
| Implicit methods (backward Euler, BDF) | 1 to 5 | Solves an equation each step | For stiff problems |

A problem is **stiff** when it has processes at very different speeds, so explicit methods need tiny steps for stability even when the solution is smooth. Implicit methods remain stable with large steps. Stability and rounding are the subject of [[numerical-error]].

```python
from scipy.integrate import solve_ivp
sol = solve_ivp(lambda t, y: -0.3 * y, (0, 10), [80.0], rtol=1e-8)
print(sol.y[0, -1])     # about 3.98
```

**Debugging habits.** Halve the tolerance and see whether the answer changes; check conserved quantities, such as energy in a frictionless spring; compare with the linearised problem; and watch for step sizes collapsing, which signals a blow-up or stiffness.

**Where AI meets it.** There are two real links. First, a [[residual]] network updates a hidden state by $h\mapsto h+f(h)$, which is one Euler step of $dh/dt=f(h)$. Chen, Rubanova, Bettencourt and Duvenaud (2018) took the limit and made the depth continuous, computing outputs with an ODE solver and gradients by solving a second ODE backwards, which they called neural ODEs. Second, [[gradient-descent]] with a small step is Euler's method on the gradient flow $d\theta/dt=-\nabla L(\theta)$. The analogy is exact in the limit of small steps and loose at the large steps used in practice, where behaviour differs from the continuous flow.

?? What condition on $f$ guarantees a unique local solution of $y'=f(t,y)$?
- That $f$ is positive.
- *That $f$ is continuous and Lipschitz continuous in $y$ near the starting point.
- That $y$ is an integer.
- That the equation is linear.
>> This is the Picard-Lindelof condition, and the example $y'=\sqrt{|y|}$ shows uniqueness failing without it.

## 5
**Landmarks.**

- **Runge (1895) and Kutta (1901)** developed the family of one-step methods that bear their names, which let accurate solutions be computed with a few function evaluations per step.
- **Dahlquist (1956 and 1963)** analysed the convergence and stability of multistep methods, showing that consistency plus stability gives convergence, and (the second barrier, 1963) that a multistep method that stays stable for every decaying linear problem cannot have order above 2.
- **Chen, Rubanova, Bettencourt and Duvenaud (2018)** introduced neural ODEs, with a memory cost that does not grow with depth.
- **Raissi, Perdikaris and Karniadakis (2019)** proposed physics-informed neural networks, which train a network so that it satisfies a differential equation as well as the data.

**Open problems in the mathematics.**

- **Navier-Stokes.** Whether the three-dimensional equations for a smooth fluid always have smooth solutions for all time, or can develop a singularity, is one of the Clay Millennium Problems. It is a partial differential equation rather than an ODE, but it is the best-known case of the question "does the solution stay well behaved?"
- **Chaos.** For some systems small differences grow exponentially, so long-term prediction is limited whatever the method; understanding statistics of such solutions is a live area ([[chaos]]).
- **Guaranteed error.** Producing a numerical solution with a rigorous bound on the error, not just an estimate, is possible with interval and validated methods but is costly and not routine for large systems.

**Open problems where learning meets ODEs.** Learned models for dynamics can be fast, but they may drift, break conservation laws or fail outside the data they were trained on. Whether networks that build in energy conservation, such as Hamiltonian or Lagrangian networks, generalise better is still being tested. Training neural ODEs can be slow and sensitive to the solver, and how to get speed without losing accuracy is unsettled. Solving ODEs and PDEs faster with guaranteed error remains an open goal.

?? What did the neural ODE paper of 2018 do?
- It proved the Navier-Stokes equations have smooth solutions.
- *It treated the depth of a network as continuous time and used an ODE solver to compute outputs.
- It replaced Euler's method with random guessing.
- It showed that ODEs cannot be solved by computer.
>> Chen and colleagues made the layers of a residual network the steps of a continuous ODE, solved with standard numerical solvers.

@@ phase-portraits
say: Plotting how a system's variables change together shows whether it settles to a steady state, spirals away or cycles for ever, without solving the equations.
mixup: A phase portrait is not a graph against time. Time is hidden along the curves, which are paths through the space of the system's variables, so you read off where things end up and how, not when.
real: Alfred Lotka (1925) and Vito Volterra (1926) wrote down the same pair of equations for predators and prey. When Volterra's model was compared with records of fish catches in the Adriatic after the First World War, in work prompted by the marine biologist Umberto D'Ancona, it explained why the share of predatory fish rose when fishing paused during the war.

## 1
Think of a marble in a bowl. Flick it and it rolls round and round, losing speed, and ends at the bottom. Put a marble on top of an upturned bowl and the slightest nudge sends it away for good. Balance a marble in a groove along a hill and it sits there until pushed.

You do not need to know the exact path of the marble to say what will happen. You only need the shape of the surface: where the low points are, where the tops are, and which way things roll between them.

A **phase portrait** is that kind of picture for any system that changes with time. Each point on the picture is a possible state: for a pair of animal populations, the number of rabbits and the number of foxes. At each point, a little arrow shows which way the state moves next. Follow the arrows and you see whether the state settles at one point, loops round and round, or runs off to infinity.

The gain is large. Solving the equations might be impossible, but the picture of the arrows often is not.

?? What does a phase portrait show?
- The value of one variable against time only.
- *The paths a system's variables trace through the space of possible states.
- A table of measurements.
- The size of the computer needed.
>> Each point is a state of the whole system, and curves show how that state moves, so long-run behaviour can be read at a glance.

## 2
Take a system of two first-order equations, $\dot x=f(x,y)$, $\dot y=g(x,y)$. At every point $(x,y)$ the right-hand sides give a velocity, so the plane is filled with arrows. A curve that follows the arrows is a **trajectory**, and a drawing of many trajectories is the **phase portrait**. This builds directly on [[ode-basics]].

**Key features.**

- **Equilibrium (fixed point):** where $f=g=0$, so nothing moves.
- **Stable** equilibrium: trajectories starting nearby stay nearby and, if asymptotically stable, tend to it. **Unstable**: some nearby trajectory leaves.
- **Limit cycle:** an isolated closed loop that nearby trajectories approach or leave.
- **Centre:** a family of closed loops around an equilibrium, as in a frictionless pendulum.

**What decides stability.** Near an equilibrium the system looks like a linear one, $\dot{\mathbf u}=J\mathbf u$, where $J$ is the matrix of slopes (the Jacobian). The [[eigen|eigenvalues]] of $J$ decide the pattern: both negative real parts means everything is drawn in; a positive real part means something is pushed away; a complex pair means spiralling.

**Where you meet it.** Ecologists draw these pictures to see whether predator and prey cycle, control engineers use them to check a controller will not run away, and physicists use them for pendulums and circuits. [[predator-prey]] models are the classic case.

**What it is not.** It is not a plot of the solution against time, and in more than three variables it cannot be drawn in full; one then looks at slices or projections.

**How to think about it.** The portrait turns "solve the equation" into "read the geometry of the flow". Equilibria, their stability and the loops between them form a skeleton, and the rest of the picture is filled in smoothly. The same stability idea reappears in [[gradient-descent]] and in [[chaos]] when the skeleton fails.

?? What do the eigenvalues of the linearised system at an equilibrium tell you?
- The exact time to reach the equilibrium.
- *Whether nearby trajectories are drawn in, pushed away or spiral, in the usual case.
- The number of variables.
- The colour of the plot.
>> Their real parts give attraction or repulsion and their imaginary parts give rotation.

## 3
**Example 1: a node.** Consider $\dot x = y$, $\dot y = -2x-3y$. The matrix is $A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$. Its characteristic equation is $\lambda^2+3\lambda+2=0$, so $\lambda=-1$ and $\lambda=-2$. Both are negative and real: every trajectory is drawn into the origin without spinning, a **stable node**. This is a heavily damped spring.

**Example 2: a centre.** $\dot x=y$, $\dot y=-x$ has $\lambda^2+1=0$, so $\lambda=\pm i$. Pure rotation: closed circles. This is an undamped spring: it swings for ever.

**Example 3: a saddle.** $\dot x=x$, $\dot y=-y$ has eigenvalues $+1$ and $-1$. Trajectories come in along the $y$ axis and leave along the $x$ axis. Only points exactly on the $y$ axis reach the origin, so it is unstable.

| Eigenvalues | Type | Picture |
|---|---|---|
| Both real, negative | Stable node | Straight-ish paths into the point |
| Both real, positive | Unstable node | Paths out |
| One positive, one negative | Saddle | Unstable, hyperbola-like |
| Complex, negative real part | Stable spiral | Spiral inwards |
| Complex, positive real part | Unstable spiral | Spiral outwards |
| Pure imaginary | Centre (in the linear system) | Closed loops |

**Example 4: predators and prey, worked by hand.** Take $\dot x = x - 0.1xy$ (prey) and $\dot y = -1.5y + 0.075xy$ (predators), with all parameters positive.

1. Find equilibria. One is $(0,0)$. For the other, set $1-0.1y=0$ and $-1.5+0.075x=0$: $y^*=10$ and $x^*=20$.
2. Compute the Jacobian $J=\begin{pmatrix}1-0.1y&-0.1x\\0.075y&-1.5+0.075x\end{pmatrix}$ at $(20,10)$: $J=\begin{pmatrix}0&-2\\0.75&0\end{pmatrix}$.
3. Characteristic equation: $\lambda^2+(2)(0.75)=\lambda^2+1.5=0$, so $\lambda=\pm i\sqrt{1.5}\approx\pm1.225i$.
4. The linearisation is a centre with period about $2\pi/1.225\approx5.13$ time units. Populations rise and fall in loops round $(20,10)$, with the predators lagging behind the prey.

At the origin, $J=\begin{pmatrix}1&0\\0&-1.5\end{pmatrix}$, a saddle: a few prey with no predators grow, a few predators with no prey die out.

?? A linearised system has eigenvalues $-1\pm2i$. What happens near the equilibrium?
- Closed loops forever.
- Trajectories run off to infinity.
- *Trajectories spiral inwards towards it.
- It is a saddle.
>> The negative real part pulls inwards and the imaginary part makes the path rotate.

## 4
**Under the hood (specialist).** The linear picture is trustworthy only under conditions.

**Hartman-Grobman theorem.** If $\mathbf f$ is continuously differentiable and the equilibrium is **hyperbolic** (no eigenvalue of the Jacobian has zero real part), then near the equilibrium the nonlinear flow is topologically conjugate to the linear flow: there is a continuous change of coordinates carrying one set of trajectories onto the other. So node, saddle and spiral types are inherited. For a centre (purely imaginary eigenvalues) the theorem says nothing, and the nonlinear terms decide. The predator-prey model above has a true centre because it has a conserved quantity, $H=0.075x-1.5\ln x+0.1y-\ln y$, which is constant along trajectories and makes every orbit closed. With a small realistic change, such as limited food for the prey, the centre becomes a spiral.

**Lyapunov's method.** If a function $V$ is positive away from an equilibrium and decreases along trajectories, the equilibrium is asymptotically stable. This proves stability without solving anything, and it extends to high dimensions, where finding a suitable $V$ is the hard part.

**Poincare-Bendixson theorem.** For a smooth system in the plane, if a trajectory stays in a closed bounded region containing finitely many equilibria, its long-run behaviour is an equilibrium, a periodic orbit, or a loop of orbits joining equilibria. The result is that **the plane has no chaos**. Chaos needs three or more dimensions, or a periodically forced system.

**Bifurcations.** As a parameter changes, the portrait can change character. In a Hopf bifurcation an equilibrium loses stability as a pair of eigenvalues crosses the imaginary axis, and a limit cycle is born. In a saddle-node bifurcation two equilibria merge and vanish. Such transitions describe sudden shifts, such as a lake flipping between clear and murky.

**Practical tools.** Plot the vector field on a grid, draw the nullclines (where $\dot x=0$ or $\dot y=0$), mark equilibria and classify them with the Jacobian. In Python, `matplotlib.pyplot.streamplot` draws trajectories, and `scipy.integrate.solve_ivp` integrates them. For systems of higher dimension, project onto two variables, or look at a Poincare section, the points where a trajectory repeatedly crosses a chosen surface.

**Where AI meets it.** The link is real. Training by [[gradient-descent]] is a dynamical system on the space of parameters. In the continuous limit its portrait has attractors at the minima, and saddles, which are common in high dimension, are exactly where slowdowns occur. Adversarial training of a [[gan|GANs]] is a game whose dynamics can rotate round an equilibrium instead of settling, as in the centre above, which is one explanation of oscillating training. The vocabulary of stability also appears when analysing recurrent networks. The analogy is loose in one respect: real training uses noisy, finite steps, so the continuous picture describes the average behaviour only.

?? What does the Poincare-Bendixson theorem imply about chaos in the plane?
- Chaos is common in two dimensions.
- *A smooth planar flow with bounded trajectories cannot be chaotic.
- Chaos only occurs with one variable.
- It proves chaos is impossible in any dimension.
>> In two dimensions the long-run options are an equilibrium, a closed orbit or a loop of connecting orbits, leaving no room for chaos.

## 5
**Landmarks.**

- **Henri Poincare** developed the qualitative theory of differential equations in the 1880s and 1890s, founding the study of trajectories as geometry, and his work on the three-body problem showed how complicated they can be.
- **Edward Lorenz (1963)**, in a paper on deterministic non-periodic flow, studied a three-variable model of convection and found that tiny differences in the start grow, producing the butterfly-shaped attractor now named after him.
- **Brunton, Proctor and Kutz (2016)** proposed SINDy, a method that looks for the fewest terms in a library of candidate functions that describe measured data, so that equations and their portraits can be found from data.
- **Koopman (1931)** showed that a nonlinear system can be described by a linear operator acting on functions of the state; modern data-driven methods try to approximate this operator.

**Open problems.**

- **Hilbert's sixteenth problem**, part of a list posed in 1900, asks for the maximum number and arrangement of limit cycles of a polynomial system in the plane. Even for quadratic systems it is not settled.
- **High dimensions and chaos.** Pictures stop working beyond three dimensions. Strange attractors have fine fractal structure and sensitive dependence, so even where we can compute a portrait we can say little about individual paths over long times.
- **From data.** Methods such as SINDy and Koopman approximations try to find stable and unstable behaviour from measurements alone. Noise, missing variables and sharp transitions make this hard, and when such learned models extrapolate reliably is not settled.
- **Learning dynamics.** Describing the portrait of training in deep networks, including the roles of saddles, edges of stability and cycles in games, is an active area where rigorous results are still partial.

**What is still unknown.** Whether general, trustworthy tools can map out long-run behaviour of large nonlinear systems from data, and how to bound the number of cycles in even simple planar systems.

?? What does Hilbert's sixteenth problem ask about in the plane?
- The number of equilibria of any system.
- *The number and arrangement of limit cycles of polynomial systems.
- The size of the Jacobian.
- Whether chaos exists.
>> It concerns how many limit cycles a polynomial planar system of given degree can have, and remains open.

@@ fixed-point-iteration
say: Applying a function again and again to its own output either settles on a value that stays put, a fixed point, or wanders without settling.
mixup: Settling is not guaranteed and is not the same as being correct. Some repeated steps run off, cycle or behave wildly, and a method that settles has only found a fixed point of its rule, which is the answer you wanted only if the rule was built so that it is.
real: Stefan Banach proved the contraction mapping theorem in his doctoral thesis, published in 1922. It says that a step that always brings points closer together has exactly one fixed point and that repeating the step reaches it, and it is the guarantee behind many methods that solve equations by repetition.

## 1
Take a scientific calculator, type any number and press the cosine button (in radians mode) over and over. The first answers jump about: 0.54, 0.86, 0.65, 0.79. But after forty presses or so the display stops changing: 0.739085. Press again and you get the same number back.

That number is special. Feed it into cosine and it comes out unchanged. It is a **fixed point** of the cosine function: a value the function leaves where it is.

The calculator did not solve any equation. It just kept applying one simple step, and the numbers were pulled in towards the one that stays put, like a ball rolling to the bottom of a bowl.

Not every repeated step behaves so politely. Press the square-root button repeatedly on any positive number and you slide to 1. Press the squaring button on 0.9 and you slide to 0, but on 1.1 you shoot off to infinity. Some steps cycle between two values, and some wander for ever.

?? When you repeat a step on a calculator, what is a fixed point?
- The last button you pressed.
- *A value the step leaves unchanged.
- The first number you typed.
- A value that never appears.
>> If putting the value in gives the same value out, repeating the step can go no further from it.

## 2
Given a function $g$, a **fixed point** is a number $x^*$ with $g(x^*)=x^*$. **Fixed-point iteration** is the recipe

$$x_{n+1}=g(x_n),\qquad x_0 \text{ chosen.}$$

If the sequence converges (see [[limit-sequence]]) and $g$ is continuous, the limit is a fixed point, because taking limits on both sides of the recipe gives $x^*=g(x^*)$.

The recipe needs a [[function]] that maps a set into itself, so the output can be fed back in. What can happen:

- **Converges** to a fixed point (cosine).
- **Diverges** to infinity (squaring a number bigger than 1).
- **Cycles** between several values.
- **Wanders** without pattern, which is chaos.

**Why it matters.** Calculators, solvers and many training methods repeat a step until the answer stops changing. When you see a stopping rule such as "stop when the change is smaller than a tolerance", the thing being sought is a fixed point.

**What it is not.** Convergence does not mean the answer is correct; it means it is a fixed point of that particular rule.

**How to think about it.** Many problems can be rewritten as "find $x$ such that $x=g(x)$". Solving an equation becomes repeating a step ([[root-finding]]), improving a plan becomes repeating a better-estimate step ([[value-iteration]]), and each step of [[gradient-descent]] is an iterated map. The central question is always: does the step pull points together or push them apart? That is decided by how steep $g$ is near the fixed point.

?? What happens if $g$ is very steep (slope above 1 in size) near a fixed point?
- Iteration always converges.
- *Nearby starting values are pushed away, so iteration does not settle there.
- The fixed point disappears.
- The function becomes linear.
>> A slope of size above 1 stretches distances, so errors grow instead of shrinking.

## 3
**Worked example: the cosine button.** Start at $x_0=1$ (radians).

| $n$ | $x_n$ |
|---|---|
| 1 | 0.5403 |
| 2 | 0.8576 |
| 3 | 0.6543 |
| 4 | 0.7935 |
| 5 | 0.7014 |
| 10 | 0.7442 |
| 20 | 0.739184 |
| 30 | 0.739087 |
| 40 | 0.7390852 |

The values alternate above and below the answer $0.7390851\ldots$, closing in. Why? Near the fixed point the error is multiplied by $g'(x^*)=-\sin(0.739)\approx-0.674$. A negative slope flips the side each step, and size 0.674 shrinks the error by about a third each time. That is why you gain about one digit every six presses ($0.674^6\approx0.094$).

**The rule of thumb.** Let $e_n=x_n-x^*$. Then $e_{n+1}\approx g'(x^*)\,e_n$.

- $|g'(x^*)|<1$: converges (attracting).
- $|g'(x^*)|>1$: diverges from it (repelling).
- $g'(x^*)=0$: converges very fast, which is how Newton's method works.

**A second example: the logistic rule** $g(x)=r\,x(1-x)$ on $[0,1]$. For $r=2.5$ start at $x_0=0.2$. The values settle at $0.6$, the fixed point $1-1/r$. Here $g'(0.6)=r(1-2\cdot0.6)=-0.5$, which is less than 1 in size, so it attracts.

For $r=3.2$ the fixed point $1-1/3.2=0.6875$ has $g'=3.2\times(1-1.375)=-1.2$. It repels, and the iteration instead settles into a **cycle** of period 2 (about 0.513 and 0.799). For $r=4$ the values wander chaotically over $[0,1]$.

?? For $g(x)=\cos x$, the slope at the fixed point is about $-0.674$. What does this predict?
- The sequence will diverge.
- The sequence will converge from one side only.
- *The sequence will converge, alternating above and below the fixed point.
- The sequence will cycle.
>> A slope between -1 and 0 shrinks the error each step and flips its sign.

## 4
**Under the hood (specialist).**

**Banach contraction mapping theorem.** Let $(X,d)$ be a **non-empty complete metric space** and $g:X\to X$ satisfy $d(g(x),g(y))\le q\,d(x,y)$ for all $x,y$, for some constant $q<1$. Then:

1. $g$ has exactly one fixed point $x^*$.
2. For every starting point $x_0$, $x_n\to x^*$.
3. The error satisfies $d(x_n,x^*)\le\dfrac{q^n}{1-q}\,d(x_1,x_0)$.

Each hypothesis matters. Completeness fails for the rationals under $x\mapsto(x+2/x)/2$, whose limit would be $\sqrt2$, which is not in the set. A factor $q=1$ is not enough: $x\mapsto x+1$ has no fixed point.

For the cosine example, take $X=[0,1]$. Cosine maps $[0,1]$ into $[\cos1,1]\subset[0,1]$, and $|\sin x|\le\sin1\approx0.841$ there, so by the mean value theorem $q=0.841$ works and convergence is guaranteed, though the true rate near the fixed point (0.674) is better.

**Rates.** Linear convergence has $|e_{n+1}|\approx\rho|e_n|$. If $g'(x^*)=0$ and $g''$ exists, the convergence is quadratic: the number of correct digits roughly doubles each step.

**Acceleration.** Aitken's delta-squared method estimates the limit from three successive terms, $x_n-\dfrac{(x_{n+1}-x_n)^2}{x_{n+2}-2x_{n+1}+x_n}$, and Steffensen's method applies it inside the iteration to get quadratic convergence without a derivative. Anderson acceleration mixes several recent iterates and is used in large solvers.

**Beyond contractions.**

- **Brouwer's fixed point theorem (1911):** a continuous map of a closed ball in $\mathbb{R}^n$ to itself has a fixed point. It guarantees existence but gives no method to find it.
- **Chaos.** The Sharkovskii theorem (1964) orders period lengths of continuous maps of an interval, and Li and Yorke (1975) showed that a period of three implies cycles of every period.
- **Power iteration.** Repeated multiplication by a matrix, normalised each time, converges to the dominant [[eigen|eigenvector]]; this is the heart of PageRank.

```python
import math
x = 1.0
for n in range(50):
    new = math.cos(x)
    if abs(new - x) < 1e-12:
        break
    x = new
print(n, x)       # about 0.7390851332
```

**Debugging.** Print successive differences and check they shrink geometrically. If they do not, suspect the slope at the fixed point is too large; damp the step ($x\leftarrow(1-\alpha)x+\alpha g(x)$) or switch to a method such as Newton. Rounding sets a floor on the achievable accuracy ([[numerical-error]]).

**Where AI meets it.** The match is specific. In reinforcement learning, [[value-iteration]] repeatedly applies the Bellman operator, which is a contraction with factor equal to the discount $\gamma<1$ in the maximum norm, so Banach's theorem guarantees convergence to the unique optimal value function. Each step of [[gradient-descent]] is an iterated map $\theta\mapsto\theta-\eta\nabla L(\theta)$, whose fixed points are where the gradient vanishes, and the step size must keep the slope below 1 in size for stability. Bai, Kolter and Koltun (2019) built deep equilibrium models, whose output is defined as the fixed point of a layer, found by iteration. The analogy is loose for modern deep learning in general, where training is stochastic and the maps are not contractions.

?? Which condition must hold for the Banach fixed-point theorem?
- The space must be finite.
- *The map must shrink distances by a factor $q<1$ on a non-empty complete metric space.
- The map must be linear.
- The starting point must be the fixed point.
>> Completeness and a contraction factor below 1 give existence, uniqueness and convergence from any start.

## 5
**Landmarks.**

- **Banach (1922)** proved the contraction principle, which became the standard tool for proving existence of solutions to differential and integral equations (for example in the Picard-Lindelof theorem).
- **Li and Yorke (1975)**, in a paper titled "Period three implies chaos", showed that simple maps of an interval can have wild behaviour, which brought chaos into wide attention.
- **Feigenbaum (1978)** found that the route from steady states to chaos by repeated period doubling, in the logistic and similar maps, has universal constants, the first about 4.669.
- **Bai, Kolter and Koltun (2019)** showed that networks defined implicitly as fixed points can match explicit networks on language and image tasks with much less memory for gradients.

**Open problems.**

- **Speed.** How to accelerate iterations in high dimensions without losing reliability. Anderson-type methods work well in practice, yet general guarantees are limited.
- **Non-contractive settings.** Many iterations used in optimisation and games are non-expansive rather than contractive. Averaged and Krasnoselskii-Mann style iterations converge under conditions, but the rates for the best methods and for non-convex problems are still being studied.
- **Stability of training.** When iterated updates in deep learning settle, cycle or diverge, and how step sizes affect this, is the subject of continuing research; the observation that large learning rates sit at an "edge of stability" (Cohen and colleagues, 2021) is one example of behaviour that classical theory does not predict.
- **Computing fixed points.** Brouwer's theorem is existence only. Finding a fixed point is, in general, believed hard: the problem belongs to a complexity class called PPAD, which relates to finding equilibria of games.

**What is still unknown.** Whether implicit and iterative models can be made both fast and reliable at scale, and how far the classical theory of convergence can explain the behaviour of stochastic training.

?? What does Brouwer's fixed point theorem give that Banach's does not?
- A method that always converges quickly.
- *Existence of a fixed point for any continuous map of a closed ball to itself, with no contraction needed.
- Uniqueness of the fixed point.
- A bound on the error.
>> Brouwer needs only continuity on a ball, but says nothing about uniqueness or how to find the point.

@@ numerical-error
say: Computers give approximate answers, and a good method keeps both the rounding of numbers and the cutting short of formulae from growing into a wrong result.
mixup: A computer is not wrong because it is broken. It stores numbers with limited digits, so small errors are normal; the danger is in methods that magnify them, such as subtracting nearly equal numbers or running a calculation unstably.
real: On 25 February 1991, a Patriot missile battery at Dhahran failed to intercept an incoming Scud missile, and 28 American soldiers died. A US government report found the cause was a clock error: time was counted in tenths of a second and stored in a register that could not hold 0.1 exactly, so after about 100 hours of running the clock was off by roughly a third of a second, enough to look in the wrong place.

## 1
Suppose you measure a table with a ruler marked in whole centimetres. You get 120 cm, but you know it could be a bit over or under. Now add up ten such tables end to end and each little guess adds to the total. If you also round your answers along the way, your final number can drift from the truth.

A computer is like that ruler. It stores each number with a fixed number of digits, so most numbers, such as one third or a tenth, are kept in a slightly wrong form. One tiny error is harmless. The trouble starts when a calculation repeats many times, or when it takes two nearly equal numbers and subtracts them, wiping out the correct digits and leaving mostly error.

There is a second kind of error that has nothing to do with the computer: a formula that goes on for ever, such as a long sum, must be stopped somewhere. Stopping early leaves a small gap from the true answer.

So answering a question with a machine is partly the craft of keeping both kinds of small error from growing into a big one.

?? Why can a computer get a simple sum slightly wrong?
- Its circuits are faulty.
- *It stores most numbers with limited digits, so they are kept in a slightly rounded form.
- It does not know how to add.
- It is always ten digits wide.
>> Limited-precision storage means many everyday numbers cannot be held exactly.

## 2
There are two separate sources of error.

- **Rounding error** comes from storing numbers with limited precision. Computers use binary [[floating-point]] numbers, so $0.1$ cannot be stored exactly, in the same way that one third cannot be written exactly in decimal.
- **Truncation error** comes from cutting an infinite or exact process short: using a few terms of a series, a finite step in place of a limit, or a finite number of iterations. This is about how close a finite approximation is to the limit, as in [[limit-sequence]].

**Absolute error** is $|\text{approximate}-\text{true}|$. **Relative error** divides that by $|\text{true}|$, and is usually the more useful measure.

**Stability.** A method is **stable** if small errors in the input, or made along the way, do not grow out of control. An **ill-conditioned problem** is one where tiny changes to the input change the true answer a lot, whatever method you use. A **stable method** on a well-conditioned problem gives good answers; an **unstable method** can give nonsense even when the problem is easy.

**Why it matters.** Every spreadsheet and simulation uses limited-precision numbers, and rounding has caused real failures. Even the school habit of rounding only at the end is the small version of controlling error.

**What it is not.** It is not the same as a mistake in the program. The code can be perfectly right and still lose digits.

**How to think about it.** Keep a budget of digits. Every operation spends a little. Subtracting nearly equal numbers spends many at once, so rewrite the formula to avoid it. Iterative methods such as [[root-finding]] have stopping rules that depend on both sorts of error, and low-precision formats in [[mixed-precision]] training trade digits for speed on purpose.

?? What is truncation error?
- The error from storing numbers in binary.
- *The error from stopping an infinite or exact process, such as a series, after a finite number of steps.
- A bug in the program.
- Error from a faulty screen.
>> It arises from the approximation method itself, even with perfect arithmetic.

## 3
**Rounding in action.** In the standard double-precision format, `0.1 + 0.2` gives `0.30000000000000004`, not `0.3`. The machine epsilon, the gap between 1 and the next number, is $2^{-52}\approx2.2\times10^{-16}$, so the relative error of a single stored number is at most about $1.1\times10^{-16}$.

**Cancellation by hand.** Work to four significant figures. Compute $1-\cos x$ for $x=0.01$. We have $\cos0.01=0.99995000042$, which rounded to four significant figures is $0.99995$, and $1-0.99995=0.00005$, but the true value is $0.0000499996$. The subtraction has left only one meaningful digit. The identity $1-\cos x=2\sin^2(x/2)$ avoids the cancellation. On a real machine, with $x=10^{-8}$, `(1-cos(x))/x**2` returns `0.0` while the true value is $0.5$, and `2*sin(x/2)**2/x**2` returns `0.5`.

**Quadratic formula.** For $x^2-10^8x+1=0$ the small root is about $10^{-8}$. The usual formula $\frac{b-\sqrt{b^2-4}}{2}$ subtracts two numbers near $10^8$ and in double precision gives $7.45\times10^{-9}$, which is a quarter too small and wrong from the first digit. Using the product of roots instead, small root $=\dfrac{2}{b+\sqrt{b^2-4}}=1.0\times10^{-8}$, correct to full precision.

**Rounding against truncation.** Estimate the slope of $\sin x$ at $x=1$ by $(\sin(1+h)-\sin(1))/h$. The true slope is $\cos1=0.5403$.

| $h$ | Error |
|---|---|
| 0.1 | 4.3e-2 |
| $10^{-4}$ | 4.2e-5 |
| $10^{-8}$ | 3.0e-9 |
| $10^{-12}$ | 4.3e-5 |
| $10^{-15}$ | 1.5e-2 |

As $h$ shrinks, truncation error falls (proportional to $h$), but rounding error in the subtraction grows (proportional to $\varepsilon/h$). The best $h$ is near $\sqrt\varepsilon\approx10^{-8}$, and going smaller makes things worse.

?? In the slope example, why does making $h$ extremely small make the answer worse?
- The formula stops being true.
- *The subtraction of two nearly equal numbers loses digits, so rounding error grows like epsilon over h.
- The computer refuses small numbers.
- Truncation error grows as $h$ shrinks.
>> The two errors work against each other, with a best step size in between.

## 4
**Under the hood (specialist).**

**Floating-point model.** In IEEE 754 arithmetic, each basic operation is correctly rounded: $\text{fl}(a\circ b)=(a\circ b)(1+\delta)$ with $|\delta|\le u$, where $u=2^{-53}\approx1.1\times10^{-16}$ for double precision (with round to nearest). Formats:

| Format | Bits | Significand bits | Unit roundoff $u$ | Range (approx.) |
|---|---|---|---|---|
| half (fp16) | 16 | 11 | $4.9\times10^{-4}$ | up to 65,504 |
| bfloat16 | 16 | 8 | $3.9\times10^{-3}$ | about $3\times10^{38}$ |
| single (fp32) | 32 | 24 | $6.0\times10^{-8}$ | about $3\times10^{38}$ |
| double (fp64) | 64 | 53 | $1.1\times10^{-16}$ | about $10^{308}$ |

**Condition number.** For a function $f$, the relative condition number is $\kappa=\left|\dfrac{x f'(x)}{f(x)}\right|$. For solving $A\mathbf x=\mathbf b$, $\kappa(A)=\|A\|\|A^{-1}\|$, and the relative error in the solution can be as large as $\kappa(A)$ times the relative error in the data. Rough rule: you lose $\log_{10}\kappa$ digits.

**Forward and backward error.** Wilkinson's idea: a method is **backward stable** if the computed answer is the exact answer to a slightly perturbed problem. Then forward error is at most condition number times backward error. Gaussian elimination with partial pivoting is backward stable in practice, though contrived matrices exist where it is not.

**Summation.** Naive summation of $n$ numbers has error bound growing like $nu$; pairwise summation reduces this to about $u\log n$, and Kahan's compensated summation brings it to about $u$, independent of $n$, by carrying the lost low-order part forward.

**Differential equations.** The Lax equivalence theorem (Lax and Richtmyer, 1956) says that for a well-posed linear initial value problem, a consistent finite difference scheme converges if and only if it is stable. Dahlquist's work gave the corresponding result for multistep methods. This is why a scheme that merely looks like the equation is not enough.

**Practical habits.**

- Avoid subtracting nearly equal numbers; use algebraic identities (`log1p`, `expm1`, `hypot`).
- Do not test floats with `==`; compare within a tolerance, `math.isclose`.
- Choose stable formulae: subtract the maximum before exponentiating in softmax.
- Test with higher precision, or with interval arithmetic, to find where digits are lost.
- Check that results do not change much when the step size or precision changes.

**Where AI meets it.** The link is direct. Deep learning runs on [[floating-point]] hardware, and [[mixed-precision]] training uses 16-bit formats for speed and memory while keeping a 32-bit master copy of the weights and scaling the loss so small gradients do not underflow to zero (Micikevicius and colleagues, 2018). The bfloat16 format keeps the range of single precision but fewer digits. [[quantisation]] goes further, storing weights in 8 or 4 bits, and its quality loss is a rounding error in the sense above. The softmax and log-sum-exp tricks are exactly stable-formula rewriting. The analogy with numerical analysis is loose in one respect: neural networks are often tolerant of noise, so some rounding that would ruin an eigenvalue computation is harmless in training, though it is not harmless everywhere.

?? What does it mean for a method to be backward stable?
- It runs backwards in time.
- *The computed answer is the exact answer to a slightly perturbed version of the problem.
- It gives zero rounding error.
- It only works for small problems.
>> The error is as if the input had been nudged by a tiny amount, so the problem's condition decides the rest.

## 5
**Landmarks.**

- **Wilkinson (1963)**, *Rounding Errors in Algebraic Processes*, established backward error analysis and showed that elimination methods are far better behaved than early worst-case estimates suggested.
- **IEEE 754 (1985)** standardised floating-point formats and correct rounding, largely through the influence of William Kahan.
- **Higham's *Accuracy and Stability of Numerical Algorithms*** (second edition 2002) is the standard reference on the subject.
- **Micikevicius and colleagues (2018)** showed that many networks train in half precision with a master copy of weights and loss scaling, with accuracy matching single precision.

**Open problems.**

- **When is low precision safe?** Training and inference in 8-bit, 4-bit and stranger formats saves energy, but there is no complete theory telling in advance which models, layers or steps tolerate it. Outlier values in large language models are one known trouble.
- **Probabilistic error analysis.** Worst-case bounds grow with the problem size, yet observed errors are much smaller, because rounding errors partly cancel. Recent work (Higham and Mary, 2019, among others) gives bounds that hold with high probability and grow more slowly, and tightening these is ongoing.
- **Stochastic rounding.** Rounding up or down at random, with probability by distance, removes bias and can help low-precision training; its theory is incomplete.
- **Verified computing.** Producing results with a proof that the error is below a stated bound is possible with interval arithmetic but costly, and cannot yet cover large simulations or learned components.
- **Mixed-precision linear algebra.** Solving systems with low-precision factorisations plus high-precision refinement is used in practice (Haidar, Higham and others), and the limits of such schemes are still being mapped.

**What is still unknown.** How to guarantee, cheaply, that results from low-precision or approximate computing are as reliable as the application needs.

?? What does stochastic rounding do?
- Always rounds down.
- *Rounds up or down at random, with probability depending on how close the value is, which removes systematic bias.
- Uses more bits.
- Stops computing early.
>> Because the expected value is preserved, small updates are not lost, which helps in low-precision training.

@@ root-finding
say: When an equation cannot be solved exactly, start with a guess and use a rule to improve it again and again until the answer settles.
mixup: A fast method is not always a safe one. Newton's method can converge in a handful of steps, or jump away, cycle or hit a flat spot, depending on where you start. Slower methods such as bisection are trusted because they cannot fail on a valid bracket.
real: Newton described his method for polynomial equations in a manuscript of 1669, and Joseph Raphson published a simpler form in 1690, which is why both names are attached. A Babylonian clay tablet nearly four thousand years old gives the square root of 2 to about six decimal places, and the same averaging step, often called the Babylonian method, is still used in software for square roots.

## 1
You are guessing a number between 1 and 100, and a friend only says "higher" or "lower". The best plan is to guess the middle, 50, and then the middle of whichever half is left. In seven guesses you always find it.

Now suppose you are tuning a radio. You twist the dial and hear that you are close but not there. You do not solve any equation: you nudge the dial, listen, nudge again, with smaller and smaller twists, until the sound is clear.

That is how a calculator solves an equation it cannot rearrange. It does not know a formula for the answer. It starts with a guess, checks how wrong the guess is, and uses that to make a better guess. A few rounds later the guess is so good that the next change is too small to see.

Different methods differ in how cleverly they use what they learn. Guessing the middle is safe but slow. Using the slope of the curve to aim is much faster but can be thrown off. The family is called **root-finding**, a root being a value that makes the equation true.

?? How does a calculator solve an equation it cannot rearrange?
- It looks up the answer in a table.
- *It starts with a guess and repeatedly improves it with a rule until the answer stops changing.
- It tries every number in turn.
- It asks the user for help.
>> Repeated improvement of a guess is what lets it find answers without a formula.

## 2
A **root** of a function $f$ is a number $r$ with $f(r)=0$. Any equation can be put in this form: to solve $\cos x=x$, find a root of $f(x)=\cos x-x$.

Three standard methods:

- **Bisection.** If $f$ is continuous on $[a,b]$ and $f(a)$ and $f(b)$ have opposite signs, a root lies between. Halve the interval, keep the half where the signs still differ, and repeat. Safe, slow: one binary digit per step.
- **Newton-Raphson.** Replace the curve by its tangent line at the current guess and jump to where that line crosses zero: $x_{n+1}=x_n-f(x_n)/f'(x_n)$. Fast near a root, but needs the [[derivative]] and a decent start.
- **Secant.** Like Newton but the slope is estimated from the last two guesses, so no derivative is needed.

**Why it matters.** Engineers and scientists solve equations by repeating improved guesses all the time, and calculators and optimisation software do it behind the scenes: finding the break-even price, the angle at which a beam fails, or the interest rate that gives a stated payout.

**What it is not.** It is not an exact method, and not a formula. It gives an approximation that can be made as close as you like, within the limits of [[numerical-error]].

**How to think about it.** Every method is a [[fixed-point-iteration|fixed-point iteration]] whose fixed point is the root. Newton's rule $x\mapsto x-f(x)/f'(x)$ is built so that the slope of this map is zero at the root, which is why it homes in so fast. And the same step applied to the gradient instead of to $f$ is the optimisation method in [[newton]].

?? What must hold for bisection to be guaranteed to find a root in $[a,b]$?
- $f$ must be a straight line.
- *$f$ must be continuous on $[a,b]$ with $f(a)$ and $f(b)$ of opposite sign.
- $f$ must have a derivative at the root.
- $a$ must be zero.
>> By the intermediate value theorem, a continuous function that changes sign must cross zero in between.

## 3
**Worked example: $\sqrt2$ as the root of $f(x)=x^2-2$.**

**Bisection** on $[1,2]$, where $f(1)=-1$ and $f(2)=2$.

| Step | Interval | Midpoint | $f(\text{mid})$ |
|---|---|---|---|
| 1 | [1, 2] | 1.5 | +0.25 |
| 2 | [1, 1.5] | 1.25 | -0.4375 |
| 3 | [1.25, 1.5] | 1.375 | -0.1094 |
| 4 | [1.375, 1.5] | 1.4375 | +0.0664 |
| 5 | [1.375, 1.4375] | 1.40625 | -0.0225 |

The interval after $n$ steps has length $2^{-n}$. To pin the root to within $10^{-6}$ needs about 20 steps ($2^{-20}\approx9.5\times10^{-7}$).

**Newton** has $f'(x)=2x$, so $x_{n+1}=x_n-\dfrac{x_n^2-2}{2x_n}=\dfrac{x_n+2/x_n}{2}$, the Babylonian rule. Start at $x_0=1.5$.

| $n$ | $x_n$ | Error from $\sqrt2=1.41421356237\ldots$ |
|---|---|---|
| 0 | 1.5 | $8.6\times10^{-2}$ |
| 1 | 1.416667 | $2.5\times10^{-3}$ |
| 2 | 1.4142157 | $2.1\times10^{-6}$ |
| 3 | 1.41421356237469 | $1.6\times10^{-12}$ |

The error is roughly squared and divided by $2\sqrt2$ each time: $0.0858^2/2.83\approx2.6\times10^{-3}$. The number of correct digits roughly doubles: 1, 3, 6, 12. Four steps beat twenty.

**Secant** from $x_0=1$, $x_1=2$: 1.3333, 1.4, 1.41463, 1.414211, 1.4142136. Between the two in speed, with no derivative.

**When Newton fails.**

- For $f(x)=x^{1/3}$ (root at 0), Newton gives $x_{n+1}=-2x_n$: each step doubles the distance and flips the side.
- For $f(x)=x^3-2x+2$ starting at 0, Newton gives 1, then 0, then 1: a cycle that never finds the real root near $-1.77$.
- If $f'(x_n)=0$ the step divides by zero.

?? Newton's method on $x^2-2$ from 1.5 gives 1.416667. What is the next value (to 6 places)?
- 1.414214
- *1.414216
- 1.417000
- 1.500000
>> $(1.416667+2/1.416667)/2\approx1.414216$.

## 4
**Under the hood (specialist).**

**Convergence of Newton.** Suppose $f$ is twice continuously differentiable near a root $r$, with $f'(r)\ne0$ (a simple root). Then there is a neighbourhood of $r$ such that for any start inside it, Newton's iterates converge to $r$, and

$$\lim_{n\to\infty}\frac{e_{n+1}}{e_n^2}=\frac{f''(r)}{2f'(r)}.$$

That is **quadratic** convergence. At a root of multiplicity $m>1$, $f'(r)=0$ and convergence drops to linear with ratio $(m-1)/m$; applying the step $x-m f/f'$ restores quadratic convergence if $m$ is known. There is no general guarantee from far-off starts.

**Comparing methods.**

| Method | Needs | Order of convergence | Evaluations per step | Guaranteed? |
|---|---|---|---|---|
| Bisection | sign change on bracket | 1 (linear, ratio 1/2) | 1 | Yes, for continuous $f$ |
| Secant | two starts | about 1.618 (golden ratio) | 1 | No |
| Newton | $f'$ | 2 | 2 ($f$ and $f'$) | No |
| Brent's method | bracket | superlinear | 1 | Yes (bracket kept) |

Per evaluation of $f$, the secant method (order 1.618) can beat Newton if $f'$ costs as much as $f$: $1.618>\sqrt2\approx1.414$. **Brent's method** (1973) combines bisection, secant and inverse quadratic steps and is the usual library choice for one variable, for example `scipy.optimize.brentq`.

**Many variables.** For $F:\mathbb R^n\to\mathbb R^n$, Newton solves $J(\mathbf x_n)\,\Delta=-F(\mathbf x_n)$, with $J$ the Jacobian matrix, at a cost of a linear solve per step. Quasi-Newton methods such as Broyden's update an approximate Jacobian cheaply. For huge systems, Newton-Krylov methods solve the linear system approximately with iterative solvers, and use only Jacobian-vector products.

**Practical safeguards.**

- **Stopping.** Stop when $|f(x_n)|$ and $|x_{n+1}-x_n|$ are both below tolerances; do not ask for less than about $\sqrt\varepsilon$ in some settings, and never below the rounding level ([[numerical-error]]).
- **Safeguarding.** Keep a bracket and fall back to bisection if a Newton step leaves it, which is what Brent-style codes do.
- **Damping.** Take a fraction of the Newton step, and use a line search, when starting far away.
- **Fractal basins.** Newton's method for $z^3-1=0$ in the complex plane has three roots, and the set of starts leading to each has an intricate fractal boundary. Cayley in 1879 had studied the quadratic case and noted that the cubic was far harder.

```python
def newton(f, df, x, tol=1e-12, maxit=50):
    for _ in range(maxit):
        step = f(x) / df(x)
        x -= step
        if abs(step) < tol * max(1.0, abs(x)):
            return x
    raise RuntimeError("no convergence")

print(newton(lambda x: x*x - 2, lambda x: 2*x, 1.5))   # 1.414213562373095
```

**Where AI meets it.** The connection is direct. Training a network means finding where the gradient is zero, which is root-finding on the gradient, and applying Newton's step to it gives the second-order method in [[newton]], with the Hessian matrix in place of the slope. It is rarely used at full size because the Hessian of a large network is too big to form, so practitioners use first-order methods like [[gradient-descent]] or approximations to curvature. Root-finding by repeated steps also appears in implicit layers, where an output is defined by an equation solved inside the model (see [[fixed-point-iteration]]). The analogy to learning is loose in that training seeks a good minimum under noisy data, not an exact root.

?? Why can the secant method beat Newton per evaluation of $f$?
- It always converges faster per step.
- *It needs only one new evaluation per step, and its order of about 1.618 exceeds $\sqrt2$ when the derivative is as costly as the function.
- It does not need a starting guess.
- It never fails.
>> Newton's order 2 needs two evaluations per step, equal to about 1.414 per evaluation, below the secant's 1.618.

## 5
**Landmarks.**

- **Newton (written 1669, published later) and Raphson (1690)** gave the iteration for polynomials; the modern derivative form, valid for general functions, came later in the eighteenth century with contributions from Simpson and others.
- **Brent (1973)** published an algorithm combining bracketing with fast steps, and it became the standard reliable method for one-variable problems.
- **Smale (1981)** studied how the number of steps of Newton's method grows for polynomials, and posed the question of an algorithm that finds roots with good average cost. **Hubbard, Schleicher and Sutherland (2001)** gave a set of starting points that guarantees every root of a complex polynomial is found, with the number of points growing reasonably with the degree.
- **Kelley's *Solving Nonlinear Equations with Newton's Method* (2003)** is a standard treatment of large-scale practice.

**Open problems.**

- **Global convergence.** For a general function no cheap starting rule guarantees Newton's method works. How to design methods that are fast near a root and reliable from far away, with provable rates, is still pursued, for instance by cubic regularisation of Newton's method.
- **Smale's seventeenth problem** asked whether an approximate root of a system of complex polynomial equations can be found by a deterministic algorithm in time polynomial on average. Beltran and Pardo gave a randomised algorithm (around 2009) and Lairez (2017) gave a deterministic one, so the question as posed is largely answered. What remains open is how fast: how near to linear in the input size the average time can be made, and the analogous problem for real solutions.
- **Huge systems.** Solving millions of coupled nonlinear equations, as in weather models or circuit design, needs good preconditioning, and automatic ways to build it are being developed.
- **Ill-posed and noisy problems.** When the function is known only from noisy data, or the root is not simple, convergence theory is weaker.

**Where it meets AI.** Second-order and approximate-curvature methods for training, and implicit layers that solve equations inside a network, extend root-finding to settings with millions of unknowns and random errors. Whether such methods can reliably beat the simpler first-order ones at scale is still debated.

**What is still unknown.** A cheap rule to choose a starting point that always works, and how close to linear the average cost of solving polynomial systems can be made.

?? What does it mean that Newton's method converges quadratically at a simple root?
- The error is halved at each step.
- *The error is roughly squared at each step, so the number of correct digits roughly doubles.
- It takes the square of the number of steps.
- It converges from any start.
>> Near a simple root, $e_{n+1}\approx Ce_n^2$, which doubles correct digits per step.

@@ euclid-axioms
say: Euclid built the geometry of points, lines and circles from a few simple starting rules, and every later result had to be proved from them.
mixup: Proving a fact about all triangles is not the same as checking many drawings. A drawing is one example and may hide an assumption; a proof is a chain of steps from the starting rules that covers every case at once.
real: Euclid's *Elements*, written in Alexandria around 300 BC, collected the geometry known to Greek mathematicians into 13 books of definitions, postulates and proved propositions. It was a standard textbook for over two thousand years, and Abraham Lincoln is reported to have studied it to learn how to argue.

## 1
How do you know that the three angles of every triangle add up to a straight line? You could draw a thousand triangles, cut off their corners, and see that the corners always fit along a line. But the thousand-and-first might be different. Drawings are never perfect, and you can never draw all triangles.

Euclid had a better idea. Start from a few facts so plain that nobody argues: you can draw a straight line between any two points, you can extend a line as far as you like, you can draw a circle with any centre and radius. Then prove everything else by careful steps, each one justified by the starting facts or by something already proved.

A proof is like a staircase. Every step stands on the one below. If every step is sound, the top, the claim about every triangle, is as firm as the bottom.

This way of building a subject, from a few starting rules called **axioms**, became the model for how mathematics is written.

?? Why is a proof better than checking many drawings?
- Because proofs are shorter.
- *Because it covers every possible case at once, not just the examples you drew.
- Because drawings are always wrong.
- Because proofs need no starting assumptions.
>> A chain of valid steps from the axioms applies to all cases, whereas examples can only suggest.

## 2
Euclid's system has three kinds of starting material.

- **Definitions**, such as "a point is that which has no part".
- **Postulates**, the five specifically geometric starting rules:
  1. A straight line can be drawn between any two points.
  2. A straight line segment can be extended continuously.
  3. A circle can be drawn with any centre and radius.
  4. All right angles are equal.
  5. The parallel postulate, in Euclid's wording: if a line crossing two others makes the inside angles on one side add up to less than two right angles, the two lines will meet on that side if extended far enough.
- **Common notions**, general rules such as "things equal to the same thing are equal to each other".

**Propositions** follow, each proved from earlier ones. Euclid's first proposition builds an equilateral triangle on a given segment; later ones reach congruent triangles, the angle sum of a triangle, and the theorem of Pythagoras.

**Why it matters.** School geometry teaches proof from a few starting assumptions, and the *Elements* shaped how mathematics is written up: define terms, state assumptions, then prove claims in order. Angle facts you learn in school are theorems of this system.

**What it is not.** It is not a description of drawings. Euclid's points have no size and his lines no width. And it is not the only possible geometry: the fifth postulate is a choice, and dropping it gives [[non-euclidean]] geometry.

**How to think about it.** An axiom system is a game with fixed rules, and a theorem is a position you can reach by legal moves. This is the practice of [[proof-direct|direct proof]] and of [[deduction-induction|deduction]] in its purest form: nothing is accepted unless the rules force it.

?? In Euclid's system, what is a postulate?
- A result proved from earlier ones.
- *A starting assumption of geometry, accepted without proof.
- A drawing of a shape.
- A measurement.
>> Postulates are the unproved starting rules from which all propositions are derived.

## 3
**Worked example 1: Euclid's first proposition.** Build an equilateral triangle on a segment $AB$.

1. Draw the circle with centre $A$ and radius $AB$ (postulate 3).
2. Draw the circle with centre $B$ and radius $BA$ (postulate 3).
3. Call a point where the circles meet $C$.
4. $AC=AB$, because both are radii of the first circle. $BC=BA$, because both are radii of the second.
5. So $AC=AB=BC$ (common notion: things equal to the same thing are equal to each other). The triangle is equilateral.

Notice the hidden step: nothing in the five postulates says the two circles really cross. Euclid reads it off the picture. This gap was noticed and filled in by later mathematicians, and shows why drawings can mislead even careful proofs.

**Worked example 2: the angles of a triangle add to two right angles (proposition 32).** Take triangle $ABC$.

1. Through $C$, draw the line parallel to $AB$. (The existence of this parallel follows from earlier propositions that do not need the fifth postulate.)
2. The angle between $CA$ and this line, on one side, equals angle $A$ (alternate angles between parallels; this is the step that needs the fifth postulate).
3. The angle on the other side, between $CB$ and the line, equals angle $B$.
4. The three angles at $C$ along the straight line, which are the angle at $C$ of the triangle plus these two, make a straight angle, $180^\circ$.
5. So $A+B+C=180^\circ$.

With numbers: if $A=50^\circ$ and $B=60^\circ$ then $C=180-110=70^\circ$, and this works for every Euclidean triangle, since nowhere did we use particular side lengths.

**A mismatch worth seeing.** Euclid's proof of step 2 uses the fifth postulate. On a sphere, where the fifth postulate fails, a triangle with three right angles has an angle sum of $270^\circ$.

?? Which postulate is needed to prove that a triangle's angles total $180^\circ$?
- The first postulate.
- The third postulate.
- *The fifth, the parallel postulate.
- None of them.
>> The proof needs alternate angles between parallel lines to be equal, and that rests on the parallel postulate.

## 4
**Under the hood (specialist).**

**Gaps in the Elements.** Euclid used ideas that his axioms do not state: that lines and circles that appear to cross do cross, that one point lies between two others, that a line divides the plane into two sides. Moritz Pasch (1882) supplied axioms of order ("betweenness"); David Hilbert's *Grundlagen der Geometrie* (1899) gave a complete, rigorous system for Euclidean geometry with groups of axioms for incidence, order, congruence, parallels and continuity.

**Hilbert's system.** Primitive notions are points, lines, planes and the relations "lies on", "between", and "congruent". The five groups are: incidence, order, congruence, parallels (Playfair's form: through a point not on a line there is exactly one parallel to it) and continuity (Archimedes' axiom and completeness). Hilbert proved the axioms are consistent relative to the real numbers: the model is $\mathbb R^2$ with the usual distance. He also showed the groups are independent by building models in which one fails.

**Tarski's system.** Alfred Tarski (axioms published 1959) gave a first-order axiomatisation of elementary geometry using only points, with betweenness and equidistance as relations, and a continuity scheme rather than a single completeness axiom. His 1948 result shows that elementary geometry in this form is **complete and decidable**: there is a procedure that, for any statement in the language, settles whether it is a theorem. This is possible because the theory has the same content as the first-order theory of real closed fields.

**Independence of the parallel postulate.** For over two thousand years mathematicians tried to prove the fifth postulate from the other four. Models of hyperbolic geometry (Beltrami 1868, Klein 1871, Poincare 1882) show it cannot be proved: they satisfy the other axioms and violate the fifth. Consistency of hyperbolic geometry is then relative to that of Euclidean geometry, via the models ([[non-euclidean]]).

**Limits.** Euclid's geometry in the plane is decidable, but richer theories are not: arithmetic is incomplete by Godel's theorems, so a rigorous axiomatic approach does not mean every question has an answer.

**Coordinates.** Descartes' idea of describing points by numbers turns geometry into algebra: lines are linear equations, circles quadratic ones, and a geometric statement is true if a polynomial identity holds. This route is used by computer algebra.

**Where AI meets it.** The link is real and specific. Automated geometry provers have long used algebra (Wu's method, 1978, and Grobner bases) to settle geometry theorems by computation, and proof assistants (see [[proof-assistants]]) have been used to check the *Elements* in a formal system: Beeson, Narboux and Wiedijk (2019) checked the propositions of Book I by computer, staying as close to Euclid's proofs as they could, and recorded the gaps they had to fill beyond his text. More recently, AlphaGeometry (Trinh and colleagues, 2024) combined a language model that proposes extra constructions with a symbolic engine that deduces consequences, and solved a large share of olympiad-level geometry problems; see [[theorem-proving]]. The analogy between axioms and a model's training data is loose: a deductive system is exact and a trained model is statistical.

?? What did Hilbert's 1899 axioms achieve?
- They proved the parallel postulate.
- *They gave a complete rigorous foundation for Euclidean geometry, filling gaps such as betweenness and continuity.
- They replaced geometry by arithmetic only.
- They showed geometry is inconsistent.
>> Hilbert's groups of axioms made explicit the assumptions Euclid used silently.

## 5
**Landmarks.**

- **Euclid, the *Elements* (around 300 BC).** The first large deductive system. The exact life of Euclid is poorly documented, and the text we have comes from later copies and editions.
- **Hilbert (1899).** *Grundlagen der Geometrie* replaced the informal base with a rigorous one and modelled how to study the independence and consistency of axioms.
- **Tarski (published 1959, decidability result 1948).** Showed that a clean first-order version of elementary geometry is complete and decidable.
- **Beeson, Narboux and Wiedijk (2019).** Proof-checked the propositions of Book I by computer and recorded what the proofs need beyond the text.

**Open questions in the field.**

- **Which assumptions are really needed?** Studying weaker systems, such as geometry without continuity, or with different primitive notions, asks how much of the *Elements* survives. Constructive and computational versions (what can be built with ruler and compass) are tied to the field theory of constructible numbers.
- **Alternative foundations.** Rival systems, such as Hilbert's, Tarski's and the Birkhoff system that bases geometry on the real numbers with a ruler and protractor, are still compared for teaching and for formalisation.
- **Formal mathematics.** How to make large libraries of geometry proofs checked by machine, in forms people can read, is a continuing task.

**Where it meets AI.** Systems that find geometric constructions and proofs by search plus learned guidance have reached olympiad level in some benchmarks, but whether they can discover new theorems that experts value, and explain them, is not settled. Proofs that are checked formally give a clear standard for such claims.

**What is still unknown.** How far automated systems can go beyond known problem types, and what the most economical axioms for teaching geometry are.

?? What did Tarski's work on elementary geometry show?
- That the parallel postulate is false.
- *That a first-order version of it is complete and decidable.
- That it cannot be written down.
- That proofs are unnecessary.
>> A procedure exists that decides every statement of the theory, because it matches the theory of real closed fields.

@@ non-euclidean
say: Change Euclid's rule about parallel lines and you get other consistent geometries; on a sphere, for example, straight lines are great circles and triangle angles add up to more than 180 degrees.
mixup: Non-Euclidean does not mean broken or imaginary. These geometries are fully consistent, and one of them describes the surface of the Earth. What fails is only the parallel postulate and the facts that depend on it, such as angles of a triangle summing to 180 degrees.
real: In 1919 Arthur Eddington led expeditions to observe a total solar eclipse and measured the bending of starlight by the Sun, close to the amount Einstein's general relativity predicted from curved spacetime. A modern use of the same geometry is satellite navigation, where clocks must be corrected by about 38 microseconds a day, combining special and general relativity, or positions would drift by kilometres in a day.

## 1
Stand at the North Pole and walk straight south to the equator. Turn left by a right angle and walk a quarter of the way round the equator. Turn left by a right angle again and walk straight back north to the Pole. You have walked a triangle, and every corner is a right angle. Three right angles: $270^\circ$.

On a flat sheet of paper that cannot happen: the angles of a triangle always make $180^\circ$. But you were on a curved surface, and there the rules are different. Two people who both start walking "straight north" from different points on the equator will meet at the Pole, so there are no parallel lines at all.

The flat geometry of school is true for flat surfaces. The surface we actually live on is curved, and planes and ships have been navigating by great circles, the straight lines of the sphere, for centuries.

This is **non-Euclidean geometry**: what remains when you change one of Euclid's rules, the one about parallel lines. It is no less logical than flat geometry, just different.

?? On a sphere, what do the angles of a triangle add up to?
- Exactly 180 degrees.
- *More than 180 degrees.
- Less than 180 degrees.
- Always 360 degrees.
>> Positive curvature makes triangles bulge, so the angles add up to more than 180 degrees.

## 2
Euclid's fifth postulate, in the modern form due to Playfair, says: through a point not on a line there is exactly one line parallel to it. Changing this gives:

- **Euclidean (flat):** exactly one parallel. Angle sum $=180^\circ$.
- **Spherical (elliptic):** no parallels, since every pair of great circles meets. Angle sum $>180^\circ$.
- **Hyperbolic:** infinitely many parallels through the point. Angle sum $<180^\circ$.

On the sphere, "straight lines" are **great circles**, the shortest routes along the surface. That is why flights from Europe to America curve northwards on a flat map. Hyperbolic geometry is the geometry of a saddle-shaped surface, where space spreads out faster than on flat ground.

**Why it matters.** Satellite navigation, maps of the Earth and general relativity all need geometry that is not flat. [[general-relativity]] says gravity is the curving of spacetime, and straight paths there are like great circles.

**What it is not.** It is not "wrong geometry". Euclid's results are all correct for flat space. And it is not only about spheres: the key idea is that distance and angle can be built on any curved surface.

**How to think about it.** Curvature is what a creature living inside the surface can measure without looking from outside: by walking triangles and adding up the angles. This begins from [[euclid-axioms]], where the fifth postulate looked suspiciously complicated for a starting rule. Dropping it was the key step, and it led to [[manifolds]], where curved spaces of any dimension are studied. School facts about angles hold only in the flat case.

?? In hyperbolic geometry, how many lines through a point are parallel to a given line not through it?
- None.
- Exactly one.
- *Infinitely many.
- Exactly two.
>> Negative curvature spreads lines apart, so many lines through the point never meet the given one.

## 3
**Worked example on the sphere.** For a triangle on a sphere of radius $R$ with angles $A,B,C$ in radians, **Girard's theorem** says

$$A+B+C=\pi+\frac{\text{Area}}{R^2}.$$

The angle sum exceeds $\pi$ by the area measured in units of $R^2$. This quantity is called the **angular excess**.

**Check with the pole triangle.** The triangle from the North Pole down two meridians to the equator, with all three right angles, is one eighth of the sphere: area $4\pi R^2/8=\pi R^2/2$. Then $A+B+C=\pi/2+\pi/2+\pi/2=3\pi/2$, and $\pi+\frac{\pi R^2/2}{R^2}=\pi+\pi/2=3\pi/2$. It matches.

**A second case.** Now let the two meridians be $60^\circ$ apart in longitude. The triangle has angles $90^\circ$, $90^\circ$ and $60^\circ$, summing to $240^\circ$, an excess of $60^\circ=\pi/3$. By Girard's theorem its area is $R^2\cdot\pi/3$. That is a sixth of a hemisphere ($2\pi R^2/6$), which is right: a $60^\circ$ wedge between two meridians is a sixth of the sphere's surface, and the triangle is the half of that wedge north of the equator.

**Distances.** On a sphere of radius $R=6371$ km, two points a central angle $\theta$ apart are $R\theta$ along the great circle. For points $60^\circ$ apart that is $6371\times\pi/3\approx6{,}672$ km.

**Hyperbolic version.** On a surface of constant curvature $-1$, the angle sum falls short of $\pi$ by the area: $A+B+C=\pi-\text{Area}$. Triangles then have a largest possible area, $\pi$, however big they look.

| Geometry | Curvature | Angle sum of a triangle | Parallels through a point |
|---|---|---|---|
| Hyperbolic | negative | $<180^\circ$ | infinitely many |
| Euclidean | zero | $=180^\circ$ | one |
| Spherical | positive | $>180^\circ$ | none |

?? A spherical triangle has angles of 100, 80 and 70 degrees. What is its angular excess?
- 0 degrees
- *70 degrees
- 250 degrees
- 90 degrees
>> The angles sum to 250 degrees, which is 70 more than the flat value of 180.

## 4
**Under the hood (specialist).**

**Curvature.** Carl Friedrich Gauss (1827) showed that the curvature $K$ of a surface can be found from measurements made inside the surface, with no reference to how it sits in space. This is his *Theorema Egregium*. For a surface with the metric $ds^2=E\,du^2+2F\,du\,dv+G\,dv^2$, $K$ is computed from $E,F,G$ and their derivatives. A sphere of radius $R$ has $K=1/R^2$, the plane $K=0$, and the pseudosphere (a surface of revolution of the tractrix) has constant negative curvature.

**Gauss-Bonnet theorem.** For a compact surface without boundary, $\int K\,dA=2\pi\chi$, where $\chi$ is the Euler characteristic. For a geodesic triangle with interior angles $A,B,C$ on a surface, $A+B+C=\pi+\int K\,dA$. Girard's formula is the case $K=1/R^2$.

**Models of the hyperbolic plane.** There is no way to fit the whole hyperbolic plane in ordinary three-dimensional space with its distances intact (Hilbert, 1901, proved no complete surface of constant negative curvature sits smoothly inside $\mathbb R^3$), so we use models:

| Model | Points | Lines | Preserves |
|---|---|---|---|
| Poincare disc | inside a unit disc | arcs meeting the boundary at right angles, and diameters | angles |
| Klein disc | inside a unit disc | straight chords | straightness, not angles |
| Upper half-plane | $y>0$ | semicircles centred on the axis, and vertical lines | angles |

In the Poincare disc the distance from the centre to a point at Euclidean radius $r<1$ is $2\operatorname{artanh}(r)=\ln\frac{1+r}{1-r}$, which grows without bound as $r\to1$. The area of a hyperbolic disc of radius $\rho$ is $2\pi(\cosh\rho-1)$, which grows exponentially, like the number of nodes in a tree.

**Riemannian geometry.** Riemann's 1854 lecture on the hypotheses at the foundations of geometry generalised all this to spaces of any dimension, with curvature that may vary from place to place. In general relativity spacetime is a four-dimensional space with a metric of mixed signature (Lorentzian), and freely falling bodies follow geodesics. The geometry is not strictly the positive-definite Riemannian kind, but uses the same machinery.

**Consistency and history.** Gauss privately explored the idea; Nikolai Lobachevsky (published 1829 to 1830) and Janos Bolyai (published 1832, as an appendix to a work of his father) independently published hyperbolic geometry. Eugenio Beltrami (1868) showed it is consistent if Euclidean geometry is, by building models. Priority and the extent of Gauss's work are discussed by historians.

**Practical tools.** Great-circle distance by the haversine formula, $d=2R\arcsin\sqrt{\sin^2\frac{\Delta\varphi}{2}+\cos\varphi_1\cos\varphi_2\sin^2\frac{\Delta\lambda}{2}}$, is the common routine for distances between latitude and longitude points. Libraries such as `geomstats` and `geoopt` provide manifold operations for learning.

**Where AI meets it.** The link is specific. Hierarchies such as word taxonomies grow like trees, and hyperbolic space has room that grows exponentially with distance, so it can hold a tree with little distortion in few dimensions. Nickel and Kiela (2017) used Poincare disc [[embedding|embeddings]] to represent such hierarchies in low dimensions, and later work built hyperbolic neural network layers. The match is good for tree-like data and loose for data without hierarchy, where flat space is simpler and often just as good. Positive curvature appears in embeddings placed on a sphere, where cosine similarity is the natural angle.

?? Why is hyperbolic space good for embedding a tree?
- Because trees are flat.
- *Because the amount of room grows exponentially with distance from the centre, like the number of nodes in a tree.
- Because it has fewer points.
- Because angles in it add to 180 degrees.
>> Both the tree and hyperbolic space expand exponentially, so the fit needs little distortion.

## 5
**Landmarks.**

- **Saccheri (1733)** tried to prove the parallel postulate by contradiction and derived many results of hyperbolic geometry without recognising them as such.
- **Lobachevsky (1829 to 1830) and Bolyai (1832)** published hyperbolic geometry as a consistent alternative.
- **Riemann (1854)** introduced curved spaces of any dimension, the basis of general relativity.
- **Eddington's 1919 eclipse expeditions** gave the first widely accepted observational support for Einstein's curved spacetime. The strength of the evidence has been debated by historians, and later measurements confirmed the effect with far better precision.
- **Perelman (2002 to 2003)** proved Thurston's geometrisation conjecture, which says every closed orientable three-dimensional space can be cut into pieces each carrying one of eight uniform geometries, including Euclidean, spherical and hyperbolic. This also proved the Poincare conjecture.

**Open problems.**

- **The shape of the universe.** Measurements of the cosmic microwave background by the Planck satellite are consistent with space being flat to within a fraction of a per cent, but they cannot rule out a very slight curvature, and the large-scale topology (whether space is finite and wraps round) is unknown. Some tensions in measurements of the expansion rate have kept the debate alive.
- **Higher dimensions.** In three dimensions, Perelman's work gives a framework that sorts closed orientable spaces into pieces with eight geometries, though the hyperbolic pieces are still studied in detail. In four dimensions, many questions about which spaces carry smooth structures remain open.
- **Learning on curved spaces.** Which data truly benefit from hyperbolic or spherical embeddings, and how to train them stably (distances blow up near the boundary of the hyperbolic disc and can cause numerical trouble), are being worked out. Product spaces mixing several geometries have been proposed for data that has both tree-like and cyclic parts.
- **Evidence for benefit.** Many reported gains from hyperbolic models are modest, and whether they persist against strong flat baselines of equal size is under test.

**What is still unknown.** The exact curvature and global shape of the universe, and which kinds of data are best placed in curved geometries.

?? What did Perelman's work (2002 to 2003) prove?
- That space is flat.
- *Thurston's geometrisation conjecture, including the Poincare conjecture, for three-dimensional spaces.
- That the parallel postulate follows from the other four.
- That hyperbolic geometry is inconsistent.
>> It showed that every closed orientable three-dimensional space decomposes into pieces with one of eight standard geometries.

@@ topology-intro
say: Topology studies which properties of a shape survive stretching and bending without tearing or gluing, so a mug and a doughnut count as the same.
mixup: Topology is not about being vague or squashy. It is exact about a different question: not how big or how curved, but how connected, how many pieces and how many holes. Two shapes that look nothing alike can be the same to a topologist, and a circle and a figure eight are not.
real: In 1736 Leonhard Euler showed that no walk could cross each of the seven bridges of Konigsberg exactly once, by reducing the city to four land masses joined by links and counting how many links met each. It is usually named as the first result in what became topology and graph theory.

## 1
Imagine a shape made of soft clay. You may squash it, stretch it and bend it as much as you like. You may not tear it, and you may not stick two parts together. Which shapes can you turn into each other?

A ball of clay can become a bowl, a cube or a pancake. A ring of clay can become a coffee mug: squash the ring into a thick ring, then pinch out a hollow on one side for the drink and keep the ring as the handle. A mug and a doughnut have one hole each, and the hole cannot be removed without tearing. That is why a topologist says they are the same shape.

But a ball cannot become a doughnut. To make the hole you would have to poke through, and that tears the clay.

So topology asks a different question from ordinary geometry. It does not care how long or how curved. It cares about the things that survive stretching: how many separate pieces there are, how many holes, whether there is an inside and an outside.

?? Why does a topologist treat a coffee mug and a doughnut as the same?
- They are both made of the same material.
- *Each has exactly one hole, and one can be reshaped into the other without tearing or gluing.
- They have the same weight.
- Both are round.
>> Deformation without tearing keeps the number of holes, and both have one.

## 2
**Topology** is the study of properties that do not change under continuous deformation. Two shapes are **homeomorphic** (topologically the same) if there is a one-to-one, continuous map between them whose inverse is also continuous. Informally: you can stretch one into the other without tearing or gluing.

Properties that stay the same under such a map are called **topological invariants**.

- **Connectedness:** is it in one piece?
- **Number of holes (genus):** the surface of a ball has none, a doughnut surface one, a pretzel surface two.
- **Compactness:** roughly, whether the shape is closed and has finite extent.
- **Euler characteristic:** a single whole number computed from a decomposition into pieces.

What changes under stretching, and so is not topological: length, area, angles, straightness.

**Where you meet it.** Map makers and network designers use ideas about connection that stay the same when shapes are stretched; the London Underground map keeps only which stations connect, not the distances. Data scientists look for holes and clusters in data clouds.

**What it is not.** It is not "rubber sheet geometry" only: the modern subject is built on an abstract definition of closeness that needs no distances at all.

**How to think about it.** The word to remember is **continuity**: topology keeps exactly what continuous maps keep (see [[continuity]]). The abstract version defines the subject through **open sets**, so it rests on [[sets-basics]]. The simplest topological objects are networks, [[graphs]], where only which nodes are linked is kept. The idea leads to [[manifolds]], which are shapes that look flat close up.

?? Which of these is a topological property?
- The length of an edge.
- The area of the surface.
- *The number of separate pieces.
- The sharpness of a corner.
>> Counting pieces survives stretching, whereas lengths, areas and corners do not.

## 3
**Worked example 1: the bridges of Konigsberg.** The city had four land areas $A,B,C,D$ joined by seven bridges. Draw each land area as a dot and each bridge as a line.

- $A$ has 5 bridges.
- $B$, $C$ and $D$ each have 3.

A walk that crosses every bridge exactly once must enter and leave each land area in pairs of bridges, except possibly at the start and at the end. So at most two dots can have an odd number of lines. Here all four are odd. No such walk exists.

**Worked example 2: the Euler characteristic.** For a solid with $V$ vertices, $E$ edges and $F$ faces, compute $\chi=V-E+F$.

| Shape | $V$ | $E$ | $F$ | $\chi$ |
|---|---|---|---|---|
| Tetrahedron | 4 | 6 | 4 | 2 |
| Cube | 8 | 12 | 6 | 2 |
| Octahedron | 6 | 12 | 8 | 2 |
| Triangulated torus (minimum) | 7 | 21 | 14 | 0 |

All the polyhedra whose surface is a deformed sphere give 2. The torus gives 0. Since $\chi$ does not change when a shape is deformed (it is a topological invariant), a torus can never be deformed into a ball.

For a surface with $g$ holes, $\chi=2-2g$: a ball $g=0$, a torus $g=1$, a double torus $g=2$ gives $-2$.

**Worked example 3: circle against figure eight.** Remove any one point from a circle and it stays in one piece. Remove the crossing point of a figure eight and it falls into two pieces. A homeomorphism would carry a removed point to a removed point and keep the number of pieces, so if the two shapes were the same, some point of the circle would also have to split it. None does, so the circle and the figure eight are different topologically, though both are made of curves.

?? A closed orientable surface has Euler characteristic $-2$. How many holes does it have?
- 0
- 1
- *2
- 3
>> For a surface with $g$ holes $\chi=2-2g$, and $2-2g=-2$ gives $g=2$.

## 4
**Under the hood (specialist).**

**Definition.** A **topology** on a set $X$ is a collection $\mathcal T$ of subsets, called open sets, such that: $\varnothing$ and $X$ are in $\mathcal T$; any union of members of $\mathcal T$ is in $\mathcal T$; and any finite intersection of members is in $\mathcal T$. A function $f:X\to Y$ is **continuous** if the preimage of every open set is open. A **homeomorphism** is a continuous bijection with continuous inverse. For a metric space the open sets are the unions of open balls, but many topologies do not come from any metric.

**Key properties.**

- **Connected:** cannot be split into two disjoint non-empty open sets.
- **Compact:** every open cover has a finite subcover. In $\mathbb R^n$ this is equivalent to closed and bounded (Heine-Borel). A continuous function on a compact set attains its maximum and minimum.
- **Hausdorff:** any two distinct points have disjoint open neighbourhoods.

**Invariants beyond counting.**

- **The loop group** $\pi_1(X)$ (Poincare, 1895): classes of loops under deformation. The circle has $\pi_1=\mathbb Z$ (a loop can wind any whole number of times), the sphere has a trivial one, and the torus has $\mathbb Z\times\mathbb Z$.
- **Homology groups** $H_k(X)$: their ranks, the **Betti numbers** $b_k$, count $k$-dimensional holes. Torus: $b_0=1,b_1=2,b_2=1$, and $\chi=b_0-b_1+b_2=0$. The Euler characteristic equals the alternating sum of Betti numbers for finite complexes.

**Classification of closed surfaces.** Every closed connected orientable surface is a sphere with $g$ handles, determined by $g$. Non-orientable ones, such as the Mobius strip's closed relatives (the projective plane and Klein bottle), are classified by a similar count of cross-caps.

**Theorems with uses.**

- **Brouwer's fixed point theorem:** every continuous map from a closed ball to itself has a fixed point (see [[fixed-point-iteration]]).
- **Borsuk-Ulam:** every continuous map from the sphere $S^n$ to $\mathbb R^n$ sends some pair of opposite points to the same value; for the Earth, at any moment some two opposite points have the same temperature and pressure.
- **Poincare conjecture (proved by Perelman, 2002 to 2003):** a closed three-dimensional space in which every loop can shrink to a point is a three-dimensional sphere.

**Computation: persistent homology.** To find holes in a cloud of points, grow a ball of radius $\varepsilon$ round each point, join points whose balls overlap and fill in triangles and higher pieces (a Vietoris-Rips complex). As $\varepsilon$ grows, holes appear and disappear. A hole that lasts over a long range of $\varepsilon$ is probably real; short-lived ones are likely noise. The bars of lifetimes, the **persistence diagram**, is stable under small changes in the data (Cohen-Steiner, Edelsbrunner and Harer, 2007). Software includes `ripser`, `gudhi` and `giotto-tda`.

**Where AI meets it.** The link is real but modest. **Topological data analysis** applies persistent homology to data clouds and has been used, for example, to describe the shape of activations or to compare networks and datasets, and to give extra features to learning methods (Carlsson, 2009, is a standard survey). The topology of data also enters through the idea that data lie on curved surfaces ([[manifolds]]) and the structure of [[embedding]] spaces. But the analogy is loose in several ways: real data are noisy samples, not exact shapes, the computations scale badly with the number of points, and in many tasks plainer methods do as well, so how much topology adds is still being tested.

?? What does the Borsuk-Ulam theorem say, in its simplest form on the sphere?
- Every map from a sphere is constant.
- *Any continuous map from the sphere $S^2$ to the plane sends some pair of opposite points to the same value.
- A sphere can be deformed into a torus.
- Opposite points always have the same temperature.
>> It is a theorem about continuous maps, so some opposite pair must coincide, though it does not say where.

## 5
**Landmarks.**

- **Euler (1736)** solved the Konigsberg bridge problem, and Euler (1758) found $V-E+F=2$ for convex polyhedra.
- **Poincare (1895)**, in *Analysis Situs*, set up the group of loops and the homology of spaces, creating algebraic topology.
- **Perelman (2002 to 2003)** proved the Poincare conjecture, which had stood since 1904, using ideas from the theory of Ricci flow due to Richard Hamilton. He declined the Fields Medal and the Clay Millennium Prize.
- **Edelsbrunner, Letscher and Zomorodian (2002)** introduced persistent homology as an algorithm, and Zomorodian and Carlsson (2005) gave the algebraic framework and a general algorithm for computing it.
- **Cohen-Steiner, Edelsbrunner and Harer (2007)** proved the stability of persistence diagrams.

**Open problems in topology.**

- **Smooth four-dimensional Poincare conjecture.** Whether every smooth four-dimensional space that is topologically a four-sphere is smoothly the standard one is unknown. In dimension four, ordinary four-dimensional real space has uncountably many incompatible smooth structures, which happens in no other dimension (work of Donaldson, Freedman and others in the 1980s).
- **Classification.** Classifying all four-dimensional manifolds is known to be impossible by an algorithm, a consequence of the undecidability of the word problem for groups (Markov, 1958).
- **Invariants.** Whether the Jones polynomial detects the unknot (the plain, unknotted loop) is open.

**In its meeting with data.**

- **How useful is TDA?** Topological methods are being applied to messy data in biology and materials, for example in classifying shapes of molecules or branching of blood vessels, but how useful they are compared with other methods is still being judged. Critics point to cases where simpler statistics did equally well.
- **Statistics of persistence.** Putting error bars and hypothesis tests on persistence diagrams is a developing area.
- **Scale.** Computing persistent homology for millions of points and high dimensions is costly, and approximations that keep guarantees are being studied.
- **Learning.** Making persistence differentiable, so a model can be trained to produce a desired shape, has been explored, and how stable the training is remains under study.

**What is still unknown.** Which problems truly need topological tools, and the smooth structure of four-dimensional spheres.

?? What did Perelman's proof of the Poincare conjecture build on?
- Euler's bridge problem.
- *Richard Hamilton's programme using Ricci flow.
- Persistent homology.
- The Brouwer fixed point theorem.
>> Perelman completed Hamilton's programme of deforming a three-dimensional space by Ricci flow to show it must be a sphere.

@@ manifolds
say: A manifold is a space that looks flat when you zoom in close, like the surface of the Earth, however curved it is as a whole.
mixup: A manifold does not need to sit inside a bigger space, and curved does not mean it has a bend you can see from outside. Curvature can be measured from within, by creatures on the surface, and the same idea works for spaces of any dimension.
real: In 1854 Bernhard Riemann gave a probationary lecture at Gottingen on the hypotheses lying at the foundations of geometry, introducing curved spaces of any number of dimensions. Gauss, his senior, is reported to have attended. Einstein later used this geometry, with help from his friend Marcel Grossmann, to write gravity as the curving of spacetime.

## 1
For thousands of years people believed the Earth was flat, and in their own neighbourhood they were right. A farmer walking round a field cannot tell the ground is curved. Any small enough patch of a ball looks like a flat sheet.

That is the whole idea. A space that is flat up close but may be curved or twisted as a whole is a **manifold**. The surface of the Earth is one: you can draw a flat map of any region, even though no single flat map can show the whole world without cutting or stretching.

Atlases solve this by using many maps that overlap. Each page shows a small region flatly, and where two pages overlap you can translate between them. A manifold is a space that can be covered by such an atlas.

It means you can do ordinary flat-space tricks, such as measuring slope or rate of change, locally, and then piece the picture together over the whole curved space. And you never need to step outside the space to look at it from above.

?? Why is the Earth a good example of a manifold?
- It is perfectly flat.
- *Any small patch looks flat, even though the whole is curved.
- It has no edges at all in any case.
- It is a perfect cube.
>> Local flatness with global curvature is exactly what the word manifold means.

## 2
A **manifold of dimension $n$** is a space that near every point looks like ordinary $n$-dimensional space $\mathbb R^n$.

- A line or a circle is a 1-dimensional manifold.
- The surface of a sphere or a doughnut is a 2-dimensional manifold.
- The set of all rotations in 3D space is a 3-dimensional manifold.
- A figure eight is not a manifold: at the crossing, it does not look like a line.

Each small patch comes with a **chart**, a way of labelling its points by $n$ coordinates, and a collection of overlapping charts is an **atlas**. If the changes of coordinates between charts are smooth, so that [[derivative|derivatives]] make sense, it is a **smooth manifold**.

**Why it matters.** Physicists describe spacetime as a manifold, and robotics and graphics use curved spaces to describe rotations and shapes: the possible poses of a robot arm form a manifold, and so do the positions of a camera.

**What it is not.** It is not just a surface in 3D. Many manifolds, such as spacetime, are described without any bigger space around them, and some shapes, such as two cones touching at their tips, are not manifolds at all because of the pinch point.

**How to think about it.** A manifold is a [[topology-intro|topological space]] with a locally flat structure: topology says which points are near, charts say how to give coordinates, and smoothness lets you do calculus ([[derivative]]). Its geometry, how it curves, comes from [[non-euclidean]] geometry generalised to curved spaces of any dimension. The picture reappears in machine learning, where data are often thought to lie close to a low-dimensional curved surface inside a high-dimensional space, a surface that [[embedding|embeddings]] and [[autoencoders]] try to find.

?? Why is a figure eight not a manifold?
- It has too many loops.
- *At the crossing point it does not look like a line, however closely you zoom in.
- It is not closed.
- It lies in a plane.
>> Near the crossing four branches meet, which does not resemble a line, so the local flatness condition fails.

## 3
**Worked example 1: the circle needs two charts.** The unit circle cannot be covered by one chart, a single open interval, without cutting. Use two angle charts:

- Chart 1: $\theta\in(0,2\pi)$ covers everything except the point $(1,0)$.
- Chart 2: $\phi\in(-\pi,\pi)$ covers everything except $(-1,0)$.

On the overlap, the two angles are related by $\phi=\theta$ on the upper half and $\phi=\theta-2\pi$ on the lower half, a smooth change of coordinates. Two charts, and it is a smooth 1-manifold.

**Worked example 2: the sphere by stereographic projection.** Place a unit sphere with its centre at the origin. From the north pole $N=(0,0,1)$, send each point $(x,y,z)\ne N$ along the line through $N$ to the plane $z=0$. The map is

$$(x,y,z)\mapsto\left(\frac{x}{1-z},\ \frac{y}{1-z}\right).$$

Check: $(1,0,0)$ goes to $(1,0)$, $(0,0,-1)$ goes to $(0,0)$ (the south pole to the origin), and a point near $N$, such as $z=0.99$ on the sphere, goes far out ($x$ divided by $0.01$). This covers all but the north pole. A second projection from the south pole covers all but the south pole, and the two together form an atlas. The two overlap and are related by the smooth map $\mathbf u\mapsto\mathbf u/|\mathbf u|^2$ (inversion in the unit circle).

**Worked example 3: counting dimensions.** The pose of a planar robot arm with two joints is given by two angles, $(\theta_1,\theta_2)$, each in a circle. The space of poses is a circle times a circle, a torus: a 2-manifold. Its **topology** matters: a motion planner must treat angle $0$ and $2\pi$ as the same.

**Worked example 4: distance on the manifold.** On the sphere of radius 1, two points at angle $\theta$ apart are at distance $\theta$ along the surface but $2\sin(\theta/2)$ in a straight line through space. For $\theta=\pi/2$: $1.571$ against $1.414$. Distances measured in the surface differ from distances through the surrounding space.

?? How many charts does the stereographic atlas of the sphere use?
- 1
- *2
- 3
- 4
>> One projection from each pole is enough, each missing only its own pole.

## 4
**Under the hood (specialist).**

**Definition.** A **topological $n$-manifold** is a topological space that is Hausdorff, second-countable (it has a countable base for its topology) and locally homeomorphic to $\mathbb R^n$. The first two conditions rule out odd examples, such as the line with two origins. A **smooth manifold** adds an atlas whose transition maps are infinitely differentiable, taken up to equivalence.

**Tangent spaces.** At each point $p$ the **tangent space** $T_pM$ is the $n$-dimensional vector space of velocities of curves through $p$. A **Riemannian manifold** has an inner product on each tangent space, varying smoothly, which gives lengths of curves, angles, volumes and **geodesics** (locally shortest curves). The **Riemann curvature tensor** measures how the geometry departs from flat; sectional curvature generalises Gauss's curvature to each two-dimensional slice. The Levi-Civita connection says how to compare vectors at nearby points, the notion of parallel transport.

**Embedding theorems.**

- **Whitney (1936, 1944):** every smooth $n$-manifold (Hausdorff, second-countable) embeds smoothly in $\mathbb R^{2n}$. The Klein bottle is a 2-manifold that does not embed in $\mathbb R^3$.
- **Nash (1956):** every Riemannian manifold can be embedded isometrically in some Euclidean space, preserving lengths, though the dimension needed can be large.

**Lie groups.** A manifold that is also a group with smooth operations, such as the rotations $SO(3)$, is a Lie group. The set of rotations is a 3-manifold, topologically real projective 3-space, and its double cover is the unit quaternions, the 3-sphere.

**Computing on manifolds.**

- **Exponential and logarithm maps** move between the tangent space and the manifold.
- **Riemannian optimisation** (Absil, Mahony and Sepulchre, 2008) takes a gradient step in the tangent space and maps back onto the manifold, for problems such as finding orthogonal matrices or low-rank matrices.
- **Charts from data:** methods such as Isomap, locally linear embedding, t-SNE and UMAP try to find low-dimensional coordinates for points sampled near a manifold.

**Where AI meets it.** The link is real, and the status is a hypothesis. The **manifold hypothesis** says that high-dimensional data such as images, which take values in millions of dimensions, actually lie close to low-dimensional curved surfaces. This is part of why [[autoencoders]] work: the small code of an autoencoder acts as a coordinate system on that surface, and [[embedding]] spaces place items on such a surface. Evidence: Pope and colleagues (2021) estimated the intrinsic dimension of common image datasets as far below the pixel count, and found that datasets with lower intrinsic dimension were learned from fewer examples. Fefferman, Mitter and Narayanan (2016) gave a statistical test of whether sampled data lie near a manifold of bounded dimension and curvature. The picture is loose in places: real data are noisy, may have branches, holes and varying dimension (so not a single manifold), and the "manifold" in practice is an assumed model, not something verified for all data.

?? Why does Whitney's theorem put every smooth $n$-manifold into $\mathbb R^{2n}$?
- Because every manifold is a sphere.
- *It shows a smooth embedding always exists in dimension $2n$, though not always in lower dimensions.
- Because manifolds have $2n$ charts.
- It says no manifold embeds in a plane.
>> The Klein bottle needs four dimensions, and $2n=4$ for a surface, so the bound cannot be improved in general.

## 5
**Landmarks.**

- **Riemann (1854)** introduced the idea of an $n$-dimensional curved space.
- **Whitney (1936)** gave the modern definition of a smooth manifold and proved the embedding theorem (the best dimension, $2n$, in 1944).
- **Nash (1954, 1956)** showed that curved spaces can be embedded while preserving lengths, a result that surprised specialists because it allows wrinkled embeddings that look nothing like the smooth picture.
- **Fefferman, Mitter and Narayanan (2016)** studied how to test the manifold hypothesis from samples.
- **Pope and colleagues (2021)** measured the intrinsic dimension of image datasets and linked it to how well models learn.

**Open problems.**

- **Smooth structures in dimension four.** Spaces such as four-dimensional real space have uncountably many different smooth structures, and whether the four-sphere has more than one is unknown.
- **Classification and geometry.** After Perelman's proof of the geometrisation conjecture, three-dimensional manifolds are well understood, but questions such as the classification of hyperbolic four-manifolds, and the relations between curvature and topology, are open.
- **Learning manifolds.** How many samples are needed to learn a manifold's shape reliably, how to estimate dimension when the data are noisy or the dimension varies, and how to learn charts that cover a space with nontrivial topology are open statistical questions.
- **Is the hypothesis true enough?** Researchers are testing how far real data lie on low-dimensional curved surfaces and how to learn those shapes reliably. Studies find low intrinsic dimension in many image sets, but the picture is less clear for text and for data from many classes, and some argue that structure is better described as a union of manifolds, or as a fractal.
- **Learning with geometry.** Whether building the geometry of the data space into a network, as geometric deep learning proposes (Bronstein, Bruna, Cohen and Velickovic, 2021), improves learning compared with generic architectures and more data is a live debate.

**What is still unknown.** Whether the manifold picture explains the success of deep learning or only describes one of its conditions, and the structure of smooth four-dimensional spaces.

?? What does the manifold hypothesis claim about data?
- That all data are perfectly flat.
- *That high-dimensional data lie close to a low-dimensional curved surface.
- That data have no structure.
- That every dataset is a sphere.
>> It says the many measured numbers are controlled by few underlying factors, so the data fill only a thin surface.
