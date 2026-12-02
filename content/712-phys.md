@@ expanding-universe
say: Distant galaxies are moving away from us, the farther the faster, because space itself is stretching and has been since a hot, dense beginning about 13.8 billion years ago.
mixup: The big bang was not an explosion at one spot in space, and we are not at the centre. Every galaxy sees the others receding. Space itself grows between them, and the galaxies are carried along rather than flying through it.
real: In 1929 Edwin Hubble combined distances to about two dozen nearby galaxies with their redshifts and found that the more distant a galaxy, the faster it was moving away. Georges Lemaitre had derived the same trend from Einstein's equations in 1927. Hubble's first value for the rate was around 500 km/s per megaparsec, far too high because of errors in his distance scale; modern measurements give about 67 to 73.

## 1
Bake a loaf of raisin bread. As the dough rises, every raisin moves away from every other raisin. A raisin near yours drifts apart slowly. A raisin on the far side of the loaf drifts apart much faster, because there is more dough between you and it, and all of that dough is growing.

Now ask: which raisin is at the centre? None of them. Whichever raisin you sit on, you see all the others moving away, and the farther ones moving away faster. The dough has no edge you could point to from inside.

The universe looks like that. We see distant galaxies receding, the farther the faster. That does not put us at the centre. It means the space between galaxies is stretching. The idea is called the **expanding universe**, and running the film backwards says everything was once much closer together, hotter and denser.

?? In the raisin loaf, why does every raisin see the others moving away?
- Because every raisin is at the centre of the loaf.
- *Because the dough between them grows, so every pair drifts apart, and distant pairs have more dough between them.
- Because the raisins are pushed by an explosion in the middle.
- Because the raisins are alive.
>> Stretching between every pair of points looks the same from every raisin, and farther pairs stretch more.

## 2
The **expanding universe** is the finding that, on the largest scales, the distance between galaxies keeps growing. The evidence is the **redshift** of their light. Light from a distant galaxy arrives with its wavelengths stretched towards red, just as the pitch of a passing siren drops ([[doppler]]). Strictly, the wavelength is stretched along with space during the light's journey, but for nearby galaxies the result looks just like a Doppler shift.

**Hubble's law** says the recession speed is proportional to distance:

$$v = H_0 \, d$$

$H_0$ is the Hubble constant, about 70 kilometres per second for every megaparsec (a megaparsec is about 3.26 million [[light-years]]).

**Why it matters.** Wind the expansion back and you reach a time about 13.8 billion years ago when everything was extremely hot and dense. This is the big bang picture. It predicts the light elements made in the first minutes and the faint glow in the sky called the [[cosmic-background]]. Both are observed.

**What it is not.**

- Not an explosion into empty space. There is no outside to expand into that we need to imagine.
- Not galaxies, planets or atoms growing. Gravity and chemical bonds hold those together, so they stay the same size.
- Not a claim that we are special.

**How to think about it.** Think of a grid drawn on a rubber sheet that is being stretched: the grid lines stay put and the distances between them grow. The galaxies ([[stars-galaxies]]) are marks on the grid. The speeds we read from redshift are really the growth of distance. That one picture connects this page to the glow it left behind ([[cosmic-background]]) and to the mystery of why the stretching is now speeding up ([[dark-matter-energy]]).

?? Why do we say the expansion does not make the Earth or the Sun grow?
- Because the expansion only happens far from the Milky Way.
- *Because gravity and other forces hold bound things together, so only the space between distant galaxies grows.
- Because the Earth is too small to measure.
- Because the expansion is an illusion.
>> Expansion wins only where nothing binds the objects together, which means between galaxy clusters.

## 3
**Reading a redshift by hand.** Redshift $z$ compares the wavelength we see with the wavelength the atom emitted:

$$z = \frac{\lambda_{\text{observed}} - \lambda_{\text{emitted}}}{\lambda_{\text{emitted}}}$$

Hydrogen emits a line at 656.3 nanometres. In a galaxy we see it at 662.9 nm.

- $z = (662.9 - 656.3)/656.3 \approx 0.010$.
- For small $z$, speed $v \approx cz = 300{,}000 \times 0.010 = 3{,}000$ km/s.
- Distance from Hubble's law with $H_0 = 70$: $d = v/H_0 = 3{,}000/70 \approx 43$ megaparsecs, about 140 million light-years.

**The age of the universe in one line.** If the speed has always been $H_0 d$, then each galaxy took time $d/v = 1/H_0$ to get where it is. In ordinary units $1/H_0 \approx 14$ billion years. The true age, 13.8 billion years, differs a little because the expansion rate has changed over time, but the match is striking.

**Stretching and cooling.** If the universe is 1,100 times larger than when the background light was released, every wavelength of that light has been stretched by 1,100, so its temperature fell by the same factor ([[blackbody]]).

| Quantity | Then | Now |
|---|---|---|
| Size scale | 1 | 1,100 |
| Temperature | about 3,000 K | about 2.7 K |
| Typical wavelength | about 1 micrometre | about 1 millimetre |

?? A galaxy shows a redshift of z = 0.02. Roughly how fast is it receding, using v ≈ cz?
- 60 km/s
- 600 km/s
- *About 6,000 km/s
- 60,000 km/s
>> 300,000 km/s multiplied by 0.02 is 6,000 km/s.

## 4
**Under the hood (specialist).** The expanding universe is a solution of Einstein's equations for a uniform, isotropic space, the Friedmann-Lemaitre-Robertson-Walker (FLRW) model. Distances scale with a function $a(t)$, the scale factor, and the observed redshift of light from a source is

$$1 + z = \frac{a(t_{\text{now}})}{a(t_{\text{emit}})}$$

The expansion rate is $H = \dot a / a$, and the Friedmann equation links it to the contents of the universe:

$$H^2 = \frac{8\pi G}{3}\rho - \frac{k c^2}{a^2} + \frac{\Lambda c^2}{3}$$

with matter and radiation in $\rho$, a curvature term $k$, and a constant $\Lambda$ standing for dark energy. Radiation density falls as $a^{-4}$, matter as $a^{-3}$, and a cosmological constant stays fixed, so which one rules changes with time.

**How the rate is measured.**

- **Distance ladder.** Parallax gives distances to nearby stars, Cepheid variable stars (whose pulsation period tells their true brightness, Leavitt 1912) extend to nearby galaxies, and type Ia supernovae reach hundreds of megaparsecs.
- **Early universe.** Fit the pattern in the cosmic background and in the clustering of galaxies, then use the model to predict $H_0$ today.

**Known limits.** The two routes disagree: distance-ladder results cluster near 73 and the early-universe fit near 67, a gap of several standard errors that persists across independent teams and is called the Hubble tension. Either some measurements have an unrecognised error or the standard model is missing something. Also, the model assumes a uniform universe; on small scales it is lumpy, and averaging over lumps is subtle.

**Where AI meets it.** The link is mostly through data analysis. Machine learning is used to estimate redshifts from a few colour filters when a full spectrum is too expensive, to classify supernovae from sparse light curves, and to speed up the cosmological inference ([[ai-for-science]]). The match is practical, not conceptual: the physics is not learned, only the measurements are processed. There is no deeper analogy to lean on.

?? What does the redshift of light from a distant galaxy measure in the standard picture?
- The galaxy's temperature.
- *How much space has stretched since the light left, which is the ratio of sizes then and now minus one.
- The galaxy's age.
- The strength of its magnetic field.
>> One plus z equals the ratio of the scale factor now to the scale factor when the light was emitted.

## 5
**Open problems in the field.**

- **The Hubble tension.** Planck satellite results (Planck Collaboration, 2018) give $H_0 \approx 67.4$. The SH0ES team (Riess and colleagues, 2022) measured about 73 with Cepheids and supernovae. Independent ladders, such as tip-of-the-red-giant-branch stars, have given values between the two, and the James Webb telescope has been used to check the Cepheid measurements. Whether the gap is new physics or hidden error is unresolved.
- **Is the acceleration constant?** Two teams found in 1998 (Riess and colleagues; Perlmutter and colleagues, 1999) that the expansion is speeding up. Recent baryon acoustic oscillation measurements from the DESI survey (2024 and 2025) hint that dark energy may weaken over time rather than staying fixed. The result is at the edge of significance and is being re-examined.
- **What came before?** Inflation, a brief burst of rapid expansion proposed by Guth (1981), explains why the universe is so uniform, but direct proof such as a specific pattern in the background light has not been found.

**Meeting with AI.** Simulation-based inference and neural emulators now let cosmologists compare models with data much faster, but they depend on the quality of the simulations they were trained on; a biased simulation gives a confidently wrong answer ([[sampling]]). Active research asks how to trust such tools when the aim is to detect small cracks in the standard model.

Open: whether the tension and the hint of changing dark energy are real, and what a better theory would look like.

?? What is the Hubble tension?
- Stress inside galaxies that causes them to expand.
- *A disagreement between the expansion rate measured from nearby objects and the rate predicted from the early universe.
- The difference between a galaxy's age and its size.
- The force that holds galaxies together.
>> Local measurements give about 73 and early-universe fits give about 67, a gap larger than the stated errors.

@@ cosmic-background
say: Faint microwave radiation fills the whole sky, left over from when the universe was about 380,000 years old and first became transparent, and its tiny patterns carry a picture of the early universe.
mixup: The glow is not a star or a distant object that you could point to. It is light from everywhere, released when the whole universe cooled enough to become clear, and it has been travelling and stretching ever since.
real: In 1964 and 1965 Arno Penzias and Robert Wilson at Bell Labs in New Jersey found an unexplained hiss in a large horn antenna that they could not remove, even after cleaning out the pigeon droppings inside it. A group at Princeton, led by Robert Dicke, had been preparing to look for the leftover glow of the big bang and recognised what Bell Labs had found. The two groups published back to back in 1965, and Penzias and Wilson shared the 1978 Nobel Prize in Physics.

## 1
Imagine being inside a thick fog that is glowing white. You see only light, in every direction, and nothing else. Then the fog thins until it is clear, all at once and everywhere. The light that was trapped in the fog sets off in straight lines, and from then on anyone anywhere can see the clear space around them.

The early universe was like that fog. For its first 380,000 years it was so hot and dense that light could not travel far. Then it cooled enough to become clear. The light released at that moment has been travelling ever since, and as space stretched, it cooled from a bright glow to a faint microwave one.

That light now reaches us from every direction in the sky. It is the **cosmic microwave background**, the oldest light there is, and a very old photograph of the universe.

?? Why did the light become free to travel at about 380,000 years?
- Because stars started to shine.
- *Because the universe had cooled enough that atoms could form, so light was no longer scattered by free electrons.
- Because the universe stopped expanding.
- Because the light was switched on.
>> Once electrons and nuclei joined into atoms, light could cross space without constantly bouncing.

## 2
The **cosmic microwave background (CMB)** is radiation that fills all of space, with a temperature of 2.725 kelvin, about 270 degrees below freezing. Its colour spectrum is almost exactly that of a warm, glowing body ([[blackbody]]).

**Where it came from.** In the early universe, matter was a hot plasma of electrons and nuclei that scattered light. When the universe cooled to about 3,000 kelvin, atoms formed and light was freed. This is called recombination. Since then space has stretched about 1,100 times, which cooled the light from 3,000 to 2.7 kelvin ([[expanding-universe]]).

**Why it matters.** It is direct evidence for the big bang picture. Its near-perfect smoothness says the early universe was uniform, and its tiny **ripples**, differences of about one part in 100,000, are the seeds of galaxies ([[cosmic-structure]]). The pattern of the ripples gives the age of the universe, its shape (very close to flat), and its recipe: about 5% ordinary matter, 27% dark matter and 68% dark energy ([[dark-matter-energy]]).

**What it is not.** It is not left over heat from stars. A small part of the static on an old analogue television tuned between stations was this ancient light.

**How to think about it.** The CMB is a sphere around us, the farthest we can see by light, and each direction shows the same moment in time. Mapping its patterns is like reading a photo of the universe as a baby.

?? What do the tiny temperature ripples in the CMB tell us?
- Where the Sun was born.
- *How matter was spread out when the universe was young, which seeded galaxies and encodes the universe's contents.
- How hot the Earth is.
- When the next supernova will happen.
>> The ripples are a snapshot of early density differences, and their sizes depend on what the universe is made of.

## 3
**Why 2.7 kelvin?** Recombination happened at about 3,000 kelvin, when the universe's size scale was 1/1,100 of today's. Stretching space by a factor $(1+z)$ cools the light by the same factor:

$$T_{\text{now}} = \frac{3000}{1100} \approx 2.7 \text{ K}$$

**The colour it has now.** A warm body glows brightest at a wavelength $\lambda_{\max} = b/T$, with $b = 2.898 \times 10^{-3}$ metre kelvin (Wien's law):

$$\lambda_{\max} = \frac{2.898 \times 10^{-3}}{2.725} \approx 1.06 \text{ mm}$$

That is in the microwave range, which is why we need microwave detectors.

**How big are the ripples?** A temperature of 2.725 K with a ripple of about 0.00003 K is a relative difference of $0.00003/2.725 \approx 1 \times 10^{-5}$. So the sky is almost perfectly uniform, and the ripples are tens of millionths of a kelvin.

**A bigger signal: the dipole.** One side of the sky is about 0.003 K warmer than the other, because we are moving through the background at about 370 km/s. Subtracting that motion leaves the real ripples.

| Feature | Size |
|---|---|
| Average temperature | 2.725 K |
| Dipole from our motion | about 0.003 K (1 in 1,000) |
| Ripples | about 0.00003 K (1 in 100,000) |

?? A cosmologist says the CMB was released at 3,000 K and space has stretched 1,100 times since. What is its temperature now, roughly?
- 33,000 K
- *About 2.7 K
- 300 K
- 0.1 K
>> Dividing 3,000 K by 1,100 gives about 2.7 K.

## 4
**Under the hood (specialist).** The ripples are analysed by decomposing the sky map into spherical harmonics and plotting the **angular power spectrum**, the strength of variations at each angular scale $\ell$. It shows a series of peaks.

**Where the peaks come from.** Before recombination, matter and light formed a fluid. Gravity pulled it into dense regions, and radiation pressure pushed back, producing sound waves. The first peak marks the largest wave that had time to compress once by recombination. Its angular size, about one degree, depends on the geometry of space, and its position says the universe is spatially almost flat. The ratio of odd to even peak heights gives the density of ordinary matter, and the damping at small scales gives other quantities.

**How it was measured.**

- **COBE** (1989 to 1993): the FIRAS instrument showed a spectrum that matches a blackbody to within a small fraction of a percent (Mather and colleagues, 1990); DMR found the ripples (Smoot and colleagues, 1992). Mather and Smoot shared the 2006 Nobel Prize.
- **WMAP** (2001 to 2010) and **Planck** (2009 to 2013) mapped them with growing precision. Planck's 2018 results are the standard reference.
- Ground telescopes in Chile and at the South Pole map the polarisation.

**Polarisation** carries extra information. Gravitational waves from inflation could leave a twisting pattern called B-modes; searches so far have set only upper limits (BICEP/Keck and Planck, 2021).

**Known limits.** The sky has only one sample of the ripples, so for the largest scales the statistical uncertainty cannot be reduced (cosmic variance). Foreground dust and gas in our own galaxy must be removed. A few large-scale anomalies, such as a cold spot, are at modest significance and debated.

**Where AI meets it.** Foreground removal and parameter inference use machine learning: neural networks are trained to separate galactic dust from the background, and neural emulators replace the slow Boltzmann codes that compute theoretical spectra, speeding up the fits by large factors. Convolutional networks suited to the sphere ([[cnn-architectures]], [[convolution]]) have been used for lensing reconstruction. The match is practical: the physics is still the physics, and the AI is a faster or cleaner tool, which must be checked against slower methods.

?? What does the position of the first acoustic peak in the CMB power spectrum mainly tell us?
- The age of the Earth.
- *The geometry of space, which is almost flat.
- The temperature of the Sun.
- The mass of the electron.
>> The size of the first peak on the sky depends on how light paths curve, so it measures curvature.

## 5
**Open problems in the field.**

- **Primordial gravitational waves.** Finding B-mode polarisation would be evidence for inflation. BICEP/Keck (2021) limited the ratio of gravitational-wave to density ripples to below about 0.036. Newer experiments, such as the Simons Observatory and the planned LiteBIRD satellite, aim lower.
- **Anomalies.** Some features, such as the lower power on the largest angles and a hemispherical asymmetry, are at about 2 to 3 sigma. They could be chance or hints of new physics.
- **Neutrino mass.** The background and galaxy surveys together limit the sum of neutrino masses to a value close to the minimum that laboratory oscillation experiments allow. If the limit tightens further, a standard assumption will need rethinking.
- **Early dark energy.** Models that add a brief boost of energy before recombination can reduce the Hubble tension ([[expanding-universe]]), but they strain other data.

**Meeting with AI.** Simulation-based inference (Cranmer, Brehmer and Louppe, 2020, describe the approach) skips an explicit likelihood by training networks on simulated maps. The danger is that any difference between the simulation and the real sky, such as a poorly modelled foreground, silently biases the result, so the field is building tests to catch such mismatches.

**One picture to hold on to.** The CMB is the cleanest data set in cosmology precisely because it is early and linear: small ripples are easy to calculate with.

Open: whether the background has more to say, in polarisation and in the largest scales, and whether a clash with other measurements is a sign of new physics.

?? Why is the CMB considered a clean data set for cosmology?
- Because it is very bright.
- *Because the ripples are tiny, so the physics is simple to calculate and compare with data.
- Because it contains the Sun's light.
- Because it never changes.
>> At one part in 100,000 the equations are nearly linear, so predictions are precise.

@@ dark-matter-energy
say: About 95% of the universe's contents are not ordinary matter: roughly 27% is dark matter, seen only through its gravity, and 68% is dark energy, which seems to be speeding up the expansion.
mixup: Dark matter and dark energy are not the same thing and not two names for one idea. Dark matter pulls things together; dark energy pushes the expansion faster. Neither is a black hole or an ordinary but hidden object, as far as we know, and "dark" means "does not give off or absorb light", not "evil" or "empty".
real: In the 1970s Vera Rubin and Kent Ford measured how fast stars and gas orbit in spiral galaxies, starting with the Andromeda galaxy. Instead of slowing down far from the centre, as the visible matter suggests, the orbital speeds stayed roughly flat out to large distances. The pattern repeated in a study of 21 spiral galaxies (Rubin, Ford and Thonnard, 1980) and moved dark matter from a curiosity, first raised by Fritz Zwicky in 1933 from the motions of galaxies in the Coma cluster, to a central question.

## 1
Imagine watching a merry-go-round at night. You can only see the people with torches, sitting near the edge, but you notice that it spins smoothly, and no one flies off. The ride must have a heavy, unseen machine in the middle holding it all together.

That is how we know about **dark matter**. When astronomers measure how fast stars circle the centre of a galaxy, they are going far too fast to stay in orbit, if only the visible matter is pulling on them. They should fly off. They do not, so something unseen must be adding gravity.

**Dark energy** is a second puzzle. Looking at distant exploding stars, we find the expansion of the universe is not slowing under gravity, as everyone expected, but speeding up. Whatever is behind that, we call dark energy. We know it by what it does, and not yet by what it is.

?? How do we know dark matter exists if we cannot see it?
- We have photographed it.
- *We see its gravity: stars and galaxies move as if there is much more mass than we can see.
- It gives off a green glow.
- Scientists have collected samples of it.
>> Gravity acts on everything, so extra mass shows up in motions, even when it gives off no light.

## 2
**Dark matter** is mass that attracts through gravity but does not emit, absorb or reflect light. **Dark energy** is whatever drives the observed acceleration of the expansion ([[expanding-universe]]).

**The evidence for dark matter** comes from several independent places:

- **Galaxy rotation**: stars far from the centre orbit too fast for the visible mass ([[gravity-orbits]], [[stars-galaxies]]).
- **Galaxy clusters**: galaxies move too fast inside a cluster, and hot gas is held in place by more gravity than the visible matter provides.
- **Gravitational lensing**: light from distant galaxies is bent by more mass than we can see.
- **The CMB and structure**: the ripples in the [[cosmic-background]] and the pattern of galaxies need an unseen component to fit ([[cosmic-structure]]).

**The evidence for dark energy** is from distant supernovae that are dimmer than expected, so farther away, and from the geometry seen in the background.

**The budget** is about 5% ordinary matter, 27% dark matter and 68% dark energy. We do not know what either of the dark ones is.

**What they are not.** Ordinary dim objects, such as brown dwarfs and black holes, have largely been ruled out as the main part of dark matter.

**How to think about it.** Each piece of evidence alone could be explained in other ways. The strength of the case is that one simple model, with the same amount of dark matter, fits all of them at once.

?? Which observation first pointed to dark energy?
- Galaxies spinning too fast.
- *Distant supernovae looked dimmer than expected, showing the expansion is speeding up.
- Stars that glow in the dark.
- The shape of the Moon.
>> In 1998 two teams found that distant exploding stars are fainter than a decelerating universe predicts.

## 3
**Rotation curves by hand.** For a circular orbit, gravity supplies the pull towards the centre: $v^2/r = GM/r^2$, so

$$v = \sqrt{\frac{GM}{r}}$$

where $M$ is the mass inside radius $r$.

**The Solar System** (nearly all mass in the Sun) obeys this: the Earth, at 1 AU, moves at 30 km/s. Neptune, at 30 AU, should move at $30/\sqrt{30} \approx 5.5$ km/s, and does (5.4). Speeds fall with distance.

**A galaxy** is different. Stars at 10 kiloparsecs (kpc) from the centre of the Milky Way move at about 220 km/s, and the speed stays flat far out. Rearranging, $M = v^2 r / G$:

- $v = 2.2 \times 10^5$ m/s, $r = 10$ kpc $= 3.1 \times 10^{20}$ m, $G = 6.67 \times 10^{-11}$.
- $M \approx (4.84 \times 10^{10})(3.1 \times 10^{20})/(6.67 \times 10^{-11}) \approx 2.2 \times 10^{41}$ kg, which is about $1.1 \times 10^{11}$ times the Sun's mass.

If the speed stays at 220 km/s, the mass inside three times the radius is three times as large. But the light fades out there, so the extra mass is not in stars.

**Dark energy by hand.** In a universe with only matter, gravity slows the expansion, and a faraway supernova of known brightness would look brighter than one in an accelerating universe. They look dimmer, by a few tenths of a magnitude at redshift 0.5 (the exact figure depends on how much matter you assume), so they are farther away than expected.

| Observation | Visible matter alone predicts | We see |
|---|---|---|
| Orbital speed far out | falls | flat |
| Distant supernova brightness | brighter | dimmer |

?? In a galaxy where orbital speed stays flat as radius grows, how does the enclosed mass change with radius?
- It falls.
- It stays constant.
- *It grows in proportion to the radius.
- It is always zero.
>> Since M = v²r/G, a constant v means M is proportional to r.

## 4
**Under the hood (specialist).** The standard model, ΛCDM, has dark energy as a cosmological constant $\Lambda$ and dark matter as cold, collisionless particles (CDM). The matter density comes from many routes: clusters, lensing, the CMB and galaxy clustering agree within a few percent.

**Evidence that it is matter and not changed gravity.** The Bullet Cluster (Clowe and colleagues, 2006) is a pair of colliding clusters. The hot gas, which holds most of the ordinary mass, slows in the collision and sits in the middle, while lensing shows most of the mass has passed through, as collisionless particles would. The CMB acoustic peaks are also hard to match without matter that does not couple to light.

**The competing account.** Modified Newtonian Dynamics (MOND; Milgrom, 1983) changes the force law at very small accelerations. It fits galaxy rotation curves with surprisingly few parameters, including a tight relation between visible mass and speed (the radial acceleration relation; McGaugh, Lelli and Schombert, 2016). It struggles with clusters and with the CMB without extra dark components, and most cosmologists regard particle dark matter as the better account.

**What the particle could be.** Candidates include WIMPs, axions and primordial black holes. Underground detectors (LZ, XENONnT) have found nothing yet, with ever-tighter limits.

**Dark energy.** The cosmological constant gives an equation of state $w = -1$. Fits ask whether $w$ differs from $-1$ or varies. Quantum field theory estimates for vacuum energy are off by an enormous factor, one of the worst mismatches in physics.

**Where AI meets it.** Machine learning helps in specific places: convolutional networks find strong gravitational lenses in survey images, networks map dark matter from weak-lensing shear, and emulators speed up simulations ([[cnn-architectures]], [[ai-for-science]]). It sharpens the measurement, but it does not say what dark matter is. Machine-learning anomaly detection is also used on collider data to hunt for dark matter signatures, with the risk that a model trained on simulated signals only finds what it was taught to look for.

?? What did the Bullet Cluster show?
- That dark matter is made of gas.
- *That most of the mass in the colliding clusters is separate from the hot gas, which fits collisionless dark matter better than modified gravity.
- That galaxies do not rotate.
- That dark energy is a particle.
>> Lensing maps the mass, and it sits with the galaxies rather than with the gas.

## 5
**Open problems in the field.**

- **What is dark matter?** Direct searches (LZ, XENONnT, PandaX) have ruled out much of the simplest WIMP parameter space. Axion searches such as ADMX continue. Collider and gamma-ray searches have found no clear signal.
- **Small-scale tensions.** Simulations with cold dark matter predict more small satellite galaxies and denser cores than some observations show. Many of these have been eased by better modelling of ordinary matter, but the issue is not closed.
- **Is dark energy constant?** The DESI collaboration (2024 and 2025) reported results that mildly prefer an energy that weakens with time; the evidence is at about 3 to 4 sigma when combined with other data sets, and is debated.
- **The coincidence problem.** Why dark matter and dark energy are of similar size now, when they differed hugely in the past, has no accepted answer.

**Meeting with AI.** Gravitational lensing surveys, such as those expected from the Vera Rubin Observatory and Euclid, will produce far more images than humans can check; machine learning is the only practical way to find lenses and measure shapes, so its errors become part of the cosmological result. That makes trustworthy error bars from neural networks a physics problem as well as an AI one.

Open: what dark matter is, whether dark energy changes, and whether both are a sign that gravity itself needs revision.

?? What is the "coincidence problem"?
- Two telescopes finding the same galaxy.
- *Why dark matter and dark energy have similar densities at the present time, when they differed hugely in the past.
- Two supernovae going off together.
- The CMB having the same temperature everywhere.
>> The ratio changes rapidly as space expands, so finding it near one now looks unlikely.

@@ cosmic-structure
say: Tiny differences in density in the early universe grew under gravity, with dark matter leading the way, into galaxies, clusters and the great web of filaments and voids.
mixup: The web was not placed there at the beginning, and galaxies did not simply condense from a uniform cloud. They grew from slightly denser spots, small things first, then merged into bigger ones, and the pattern is statistical: simulations match its character, not each individual galaxy.
real: In 2005 the Virgo Consortium, led by Volker Springel, ran the Millennium Simulation: about 10 billion particles of dark matter followed in a cube roughly 2 billion light-years across, from shortly after the big bang to the present. The simulated web of filaments, clusters and voids looked strikingly like the maps from galaxy surveys, and statistical measures such as how often galaxies are found near each other matched closely. It became a template for later simulations.

## 1
Picture a bed sheet pulled flat and sprinkled with sand. Tilt it very slightly, and the sand settles into thin streaks and clumps with bare patches between. Where there was a little more sand to begin with, more arrives. A small unevenness becomes a clear pattern.

Gravity did this to the young universe. It was almost perfectly smooth, but a few spots held very slightly more matter. Those spots pulled in more, and so grew denser, and pulled harder still. Over billions of years, the thin places emptied into **voids**, and the thick places grew into **galaxies**, joined by long **filaments**. The result is called the **cosmic web**.

The remarkable part is how small the starting differences were: about one part in 100,000.

?? Why do slightly denser regions of the early universe become even denser?
- Because they are heavier than the dark regions.
- *Because extra mass pulls in more matter by gravity, which makes the pull stronger still.
- Because light pushes them together.
- Because they are cooler.
>> Gravity is a runaway: more mass means more pull, which gathers more mass.

## 2
**Cosmic structure formation** is the story of how small, early differences in density grew into the objects and patterns we see. It has these steps:

1. **Seeds.** Quantum ripples, stretched to huge size by a burst of early expansion, left density differences of about 1 in 100,000. We see them in the [[cosmic-background]].
2. **Growth.** Gravity pulls matter towards dense spots. Dark matter has no pressure from light, so it began collapsing early. Ordinary matter was held up by radiation until the universe cooled, and then fell into the dark matter wells ([[dark-matter-energy]]).
3. **Building up.** Small clumps formed first, then merged into bigger ones. The first stars lit up a few hundred million years after the big bang, and galaxies grew by mergers and by gas flowing in along filaments.
4. **The web.** On the largest scales, matter drains from voids into sheets, filaments and the nodes where they meet, which host galaxy clusters.

**Why it matters.** The web is one of the strongest tests of the standard picture. If the amount of dark matter or the nature of the early ripples were different, the web would look different.

**How to think about it.** Think of structure as a conversation between three things: the starting ripples ([[cosmic-background]]), the pull of gravity (mostly from dark matter), and the stretching of space that works against the pull ([[expanding-universe]]).

?? Which came first in the standard story: dark matter clumping or ordinary matter clumping?
- Ordinary matter, then dark matter followed.
- *Dark matter, because it was not held up by radiation, and ordinary matter fell into its wells later.
- They began at exactly the same time.
- Neither clumped until the first stars.
>> Light pushed on ordinary matter until the universe became transparent, but dark matter felt no such push.

## 3
**Growth by hand.** In a matter-filled universe, a small density excess, $\delta = (\rho - \bar\rho)/\bar\rho$, grows in proportion to the size scale $a$ of the universe, and $a = 1/(1+z)$.

At recombination ($z \approx 1100$) the ripples in ordinary matter were $\delta \approx 10^{-5}$.

| Redshift | Growth factor from $z=1100$ | $\delta$ for ordinary matter alone |
|---|---|---|
| 1100 | 1 | 0.00001 |
| 100 | about 11 | 0.0001 |
| 10 | 100 | 0.001 |
| 0 | about 1,100 | about 0.01 |

Today, galaxies are hundreds of thousands of times denser than the average, so $\delta$ must reach far above 1. The simple growth would get to only about 0.01. **Ordinary matter alone is far too slow.**

**The fix.** Dark matter had a head start: it was free to begin growing before recombination, and its wells were already there. After recombination, ordinary matter fell into these wells and caught up fast. This was a main early argument for dark matter in the 1980s (Peebles and others).

**One more check on the numbers.** A void is a region with $\delta$ near $-1$, about empty, while a cluster core may have $\delta$ of 1,000 or more. A growth of tiny ripples into such extremes is what gravity's runaway does.

?? If the growth factor from z = 1100 to now is about 1,100, what δ would ordinary matter alone reach starting from 10^-5?
- 10^-8
- *About 0.01, far too small to make galaxies.
- About 1,000
- Exactly 1
>> 1,100 times 10^-5 is about 0.011, so more help is needed, and dark matter gives it.

## 4
**Under the hood (specialist).** Early on, $\delta \ll 1$ and the growth is linear and can be solved with equations. Statistically, the ripples are a random field with a **power spectrum** $P(k)$, the variance at each wavenumber $k$. Inflation predicts a nearly scale-free form; the matter era and the horizon shape it.

**Once $\delta \sim 1$, equations fail** and N-body simulations take over:

- **Particles** of dark matter move under their mutual gravity.
- **Methods**: direct summation costs $N^2$; tree codes (Barnes and Hut, 1986) and particle-mesh codes using Fourier transforms cost about $N \log N$. Modern codes combine both.
- **Initial conditions** come from the measured power spectrum, with particles displaced from a grid.
- **Gas physics** adds hydrodynamics, cooling, star formation, and feedback from supernovae and black holes. These sub-grid recipes are not derived from first principles and are tuned to match observations. Projects such as Illustris, EAGLE and IllustrisTNG follow this approach.

```python
# one leapfrog step of a tiny gravitational N-body system (units with G = 1)
def step(pos, vel, mass, dt, eps=0.05):
    acc = accel(pos, mass, eps)        # softened pairwise pull
    vel += 0.5 * dt * acc
    pos += dt * vel
    vel += 0.5 * dt * accel(pos, mass, eps)
    return pos, vel
```

The softening length $\epsilon$ stops two close particles from producing unphysical huge kicks.

**What gets compared with the sky.** The galaxy clustering pattern shows a bump at about 150 megaparsecs, the imprint of the early sound waves (baryon acoustic oscillations, found by Eisenstein and colleagues, and Cole and colleagues, in 2005). Weak lensing measures the matter pattern directly. Surveys include SDSS, DESI, KiDS and Euclid.

**Known limits.** Sub-grid physics is uncertain, which blurs predictions on small scales. Some weak-lensing results suggest slightly less clumping than the CMB predicts (the so-called S8 tension), at a significance still debated.

**Where AI meets it.** Simulations are slow, so machine learning is used to copy them. He and colleagues (2019) trained a convolutional network to predict the final positions of particles from the initial conditions, in a tiny fraction of the time. CAMELS (Villaescusa-Navarro and colleagues, 2021) is a set of thousands of simulations built to train and test such models. Li and colleagues (2021) used networks to add fine detail to coarse runs. The links are [[cnn-architectures]], [[gnn]] (for halos as graphs), and [[ai-for-science]]. The catch is that a learned model can look right on average yet break rules, such as conserving mass, outside the range it was trained on ([[generalisation]]).

?? Why can't equations alone describe structure growth once galaxies form?
- Because gravity stops working.
- *Because once density differences are large, growth becomes strongly nonlinear and must be followed by simulation.
- Because dark matter disappears.
- Because the expansion stops.
>> Linear theory assumes small differences; at δ near 1 or more, different regions interact in complicated ways.

## 5
**Open problems in the field.**

- **Early massive galaxies.** The James Webb telescope has found bright, apparently massive galaxies within about 500 to 700 million years of the big bang (for example, Labbe and colleagues, 2023, first reported very massive candidates). Later spectra and better analysis reduced the mass estimates for some, so whether standard structure growth is stressed is debated.
- **Small-scale puzzles.** Dark matter halos in simulations are denser in the middle than some dwarf galaxies appear, and simulations make more small satellites than we count. Better modelling of ordinary matter has eased much of this. Whether the rest points to different dark matter, such as one that interacts with itself, is open.
- **The S8 tension.** Does matter clump slightly less than the CMB-based model says?
- **Galaxy formation physics.** How black holes and exploding stars regulate growth is the largest uncertainty in simulations.

**Meeting with AI.** One strand is **simulation-based inference** on the whole density field, which asks how much more can be learned about the universe than from standard summary statistics. Networks trained on simulations have been shown to extract tighter limits on cosmological parameters than power spectra, but the result is only as good as the simulations, including their gas physics, which is why tests across different codes matter. A second strand is learning the **galaxy-halo connection** with graph networks.

**Where the unknown lies.** Even a perfect simulation of dark matter says little about which galaxies light up inside it, and that link is where modelling and learning meet.

Open: the nature of dark matter, how the first galaxies formed so fast, and how to trust learned shortcuts for physics.

?? Why do tests across different simulation codes matter for AI-based cosmology?
- They make networks smaller.
- *A network trained on one code's assumptions may infer wrong values from the real sky if those assumptions, such as gas physics, are off.
- They remove the need for telescopes.
- They make galaxies brighter.
>> The learned shortcut inherits any bias in the training simulations.

@@ numerical-methods
say: When an equation has no neat formula for its answer, a computer can step through time in small pieces and follow the system, at the cost of small errors that must be controlled.
mixup: A numerical answer is not exact, and smaller steps are not always better. Errors come from the step size and from the finite precision of numbers, and for some problems, such as chaotic ones, you cannot predict far ahead however fine the steps are.
real: In 1922 the British scientist Lewis Fry Richardson published a forecast made entirely by hand: he divided Europe into a grid and calculated the pressure change for a single six-hour period, which took him weeks. His answer was wildly wrong, a pressure change far beyond anything seen in real weather, because of problems with the starting data. He also imagined a huge hall of human calculators doing a forecast faster than the weather itself. In 1950 a team including Jule Charney and John von Neumann ran the first successful computer forecast on ENIAC.

## 1
You want to know how far a ball rolling down a slope has gone after ten seconds, but the slope is bumpy and there is no formula. So you do it the slow way. Look at where it is and how fast it is going now. Pretend that speed stays the same for one tenth of a second, and move it forward. Then look again, update the speed, and repeat. After 100 small steps, you have a good answer.

That is the idea behind **numerical methods**. When we have a rule for how things change but no neat formula for where they end up, we let a computer follow the rule one small step at a time. Every weather forecast, every airflow around a plane and every explosion in a film works like this.

The trick is making the steps small enough to be accurate and big enough to be quick.

?? Why does a numerical method use small steps?
- Because computers can only count to ten.
- *Because the rule for change is only accurate over a short step, so many short steps follow the real path closely.
- Because small steps never cause errors.
- Because formulas are always wrong.
>> Each step assumes the rate of change holds still, which is nearly true for a short time.

## 2
A **numerical method** finds an approximate answer by calculation rather than by a formula. For change over time, the usual job is to solve a **differential equation** ([[differential-equations]]): a rule saying how fast something changes given its current state, such as $dy/dt = f(y)$.

**The simplest method (Euler's).** From the current value, take one step forward using the current rate:

$$y_{n+1} = y_n + h \, f(y_n)$$

where $h$ is the step size. It is a recipe a computer can follow ([[algorithm]]).

**Two kinds of error.**

- **Truncation error**: the method itself is approximate. Halving $h$ roughly halves Euler's error.
- **Rounding error**: computers store numbers with limited digits, and tiny errors add up over millions of steps.

**Why it matters.** Almost no real problem has a neat formula: weather and climate ([[weather-climate-models]]), the flow of air over a wing, the motion of atoms in a protein, the growth of galaxies ([[cosmic-structure]]), and the orbits of spacecraft ([[gravity-orbits]]).

**What it is not.** It is not guessing. A good method comes with a known size of error, and you can test it by shrinking the step and watching the answer settle.

**How to think about it.** Every simulation is a trade between accuracy, speed and stability. Better methods get more accuracy per step. Stable methods do not let small errors snowball.

?? What happens to the error of Euler's method when you halve the step size?
- It doubles.
- *It roughly halves, because the error is proportional to the step.
- It disappears.
- It stays the same.
>> Euler's method is first-order: error shrinks in proportion to h.

## 3
**Euler by hand.** Solve $dy/dt = -y$ with $y(0) = 1$. The exact answer is $y = e^{-t}$, and at $t = 1.5$ it is $0.223$.

**Step size $h = 0.5$**: each step multiplies by $1 - h = 0.5$.

| t | y (Euler) | y (exact) |
|---|---|---|
| 0 | 1 | 1 |
| 0.5 | 0.5 | 0.607 |
| 1.0 | 0.25 | 0.368 |
| 1.5 | 0.125 | 0.223 |

**Step size $h = 0.25$**: each step multiplies by 0.75, and six steps reach $t = 1.5$: $0.75^6 \approx 0.178$. Closer to 0.223, but not there. Error went from 0.098 to 0.045, about half, as promised.

**When it blows up.** Each step multiplies $y$ by $(1 - h)$. If $h = 2.5$, the factor is $-1.5$, so the values go $1, -1.5, 2.25, -3.4, \dots$, growing and flipping sign, while the true answer fades to zero. The method is **unstable** when $h > 2$ for this equation. A step size that is fine for accuracy can be disastrous for stability.

**Better methods.** Use the rate at the midpoint of the step, or average several rate estimates. The common Runge-Kutta method (RK4) uses four, and its error falls like $h^4$: halving the step cuts the error 16 times.

?? In the worked example, what factor multiplies y at each step when h = 0.5?
- 1.5
- 0.25
- *0.5
- 2
>> The factor is 1 − h = 0.5.

## 4
**Under the hood (specialist).** Order and stability are the two main properties. A method of order $p$ has global error of about $C h^p$.

| Method | Order | Cost per step | Good for |
|---|---|---|---|
| Euler | 1 | 1 evaluation | teaching, quick checks |
| RK4 | 4 | 4 evaluations | smooth problems |
| Adaptive RK (Dormand-Prince) | 4 or 5 | about 6 | automatic step control |
| Implicit methods | varies | solve an equation | stiff problems |
| Leapfrog (symplectic) | 2 | 1 to 2 | orbits, long runs |

**Stiffness.** If a system has both very fast and very slow parts, explicit methods must use tiny steps for stability even when the fast part has died out. Implicit methods remain stable with large steps and are standard in chemistry and circuits.

**Conserved quantities.** Orbits and oscillations conserve energy. Euler gets this wrong: for a spring, $\ddot x = -x$, energy grows by a factor $(1+h^2)$ per step. Symplectic integrators like leapfrog keep energy close to constant for very long runs, which is why they are used for planets and molecules.

```python
# energy of a spring (x'' = -x), 200 steps of size 0.1, start x=1, v=0
h = 0.1
x, v = 1.0, 0.0
for _ in range(200): x, v = x + h*v, v - h*x          # Euler
# energy 0.5*(x*x + v*v) grows from 0.5 to about 3.66
x, v = 1.0, 0.0
for _ in range(200):                                    # leapfrog
    v -= 0.5*h*x; x += h*v; v -= 0.5*h*x
# energy stays near 0.5
```

**PDEs.** For fluids and fields, space is divided into a grid or mesh (finite difference, finite volume, finite element). The Courant-Friedrichs-Lewy condition says the time step must be small enough that information does not cross more than one cell per step.

**Debugging habits.** Halve the step and check that the answer converges at the expected rate. Compare with an exact solution on a simple case. Check conserved quantities. Watch for oscillations at the grid scale.

**Where AI meets it.** The ties are real and specific.

- **Gradient descent is Euler's method.** Training follows $\dot\theta = -\nabla L(\theta)$, and one update with learning rate $h$ is one Euler step ([[gradient-descent]], [[learning-rate]]). The stability rule above carries over: for a quadratic loss with curvature $\lambda$, a step larger than $2/\lambda$ makes the loss grow, which is one cause of [[loss-spikes]].
- **Residual networks look like Euler steps**: $x_{l+1} = x_l + f(x_l)$ ([[residual]]). Chen and colleagues (2018) took this to the limit with neural ODEs.
- **Diffusion models** are sampled by solving an ODE or SDE, and better solvers mean fewer steps ([[diffusion]]).
- **Learned surrogates** replace the solver in weather and physics ([[weather-ai]], [[ai-for-science]]).

The analogy is loose in one respect: a neural network's layers are fitted to data, while an ODE solver is built from known equations, with an error bound.

?? Why does Euler's method make the energy of a simulated spring grow?
- Because springs gain energy naturally.
- *Because each step overshoots a little in the same direction, multiplying energy by about 1 + h² each step.
- Because computers add energy at random.
- Because the step size is too small.
>> The method is not built to conserve energy, so errors accumulate in one direction.

## 5
**Open problems in the field.**

- **Chaos limits prediction.** Lorenz (1963) found that a small rounding difference in a weather model grows until the forecasts disagree entirely. Finer grids cannot defeat this, so forecasting uses ensembles of many runs, giving probabilities.
- **Precision and energy.** Researchers ask how few digits a climate or weather model really needs, since lower precision runs faster. Palmer and colleagues have argued that parts of weather models can use reduced precision with little loss.
- **Error as a probability.** Probabilistic numerics (Hennig, Osborne and Girolami, 2015) treats a numerical result as an uncertain estimate with a probability distribution rather than a single number.

**Meeting with AI.**

- **Physics-informed neural networks** (Raissi, Perdikaris and Karniadakis, 2019) train a network to satisfy an equation as well as data. They are flexible, but often slower and less accurate than a classical solver on well-posed problems.
- **Neural operators**, such as the Fourier neural operator (Li and colleagues, 2021), learn to map an input field to a solution field, and can be much faster once trained.
- **Weather**: models like GraphCast (Lam and colleagues, 2023) and Pangu-Weather (Bi and colleagues, 2023) rival the best physics-based forecasts for medium-range predictions at a tiny fraction of the cost per forecast. Hybrid systems such as NeuralGCM (Kochkov and colleagues, 2024) place learned parts inside a physics solver.
- **Weak points**: learned rollouts can drift, blur extremes, or break conservation laws over long runs, and they struggle where there is little training data.

Open: how to get guaranteed error bounds from learned solvers, and whether learned models can respect conservation laws without losing speed.

?? What is one reason ensemble forecasts are used in weather prediction?
- Because computers cannot do single runs.
- *Because tiny errors in the start grow, so many runs show the range of likely outcomes.
- Because averaging removes all error.
- Because the Sun's output varies.
>> Chaos makes single forecasts unreliable over long times, so the spread among runs is the useful output.

@@ linear-systems
say: In a linear system effects add up simply, so you can study the parts separately; in a nonlinear one the whole is more than the sum, and small causes can have large and surprising results.
mixup: "Linear" does not mean a straight line on a chart, and "nonlinear" does not mean complicated or random. Linear means that doubling the input doubles the output and that two inputs together give the sum of their separate results. Most nonlinear systems break one of those rules.
real: In 1953 Enrico Fermi, John Pasta, Stanislaw Ulam and Mary Tsingou used one of the first electronic computers to simulate a chain of masses joined by slightly nonlinear springs. They expected the energy, started in one smooth wave, to spread out evenly among all the ways the chain could move, as heat does. Instead it nearly returned to its start, again and again. The puzzle led to the discovery of solitons, solitary waves that hold their shape, by Zabusky and Kruskal in 1965.

## 1
Hang a weight on a spring. Add a second weight and the spring stretches twice as far. Tap a drum softly and then twice as hard, and the sound has the same shape, only louder. When things behave like this, you can understand a complicated situation by splitting it into simple pieces and adding the results. This is a **linear** system.

Now think of a crowd leaving a stadium. A few more people and the exit flows a bit faster. A few more still, and suddenly it jams and nobody moves. Or think of tapping a pencil balanced on its tip. Here a tiny change can have a huge effect, and doubling the push is not the same as two single pushes. This is a **nonlinear** system.

Much of science is built on the linear kind because they are easy. Most of the interesting world is the other kind.

?? Which is a sign that a system is linear?
- It moves in a straight line.
- *Doubling the cause exactly doubles the effect, and causes can be added.
- It is simple to build.
- It never changes.
>> That is the rule of superposition, the defining property of linear systems.

## 2
A system is **linear** if its output obeys two rules:

- **Scaling**: a cause twice as large gives an effect twice as large.
- **Additivity**: the effect of two causes together is the sum of their separate effects.

Together these are called **superposition**. In symbols, $f(a x + b y) = a f(x) + b f(y)$. The simplest linear function is multiplication by a number ([[function]]).

**Why it matters.** Superposition lets us break a hard problem into easy ones. Any wave can be built from sine waves, so engineers study circuits, bridges and sound one frequency at a time. A spring ([[oscillations]]) is the standard example, and much of engineering, from radio to structures, is built on linear thinking.

**Nonlinear systems** break these rules, and that is where their surprises come from. Double the push and you may get far more, or far less, or something new. Examples include weather, the jams on a motorway, the rhythm of a heartbeat, and the way a population grows and then levels off. They can show sudden jumps ([[bifurcations]]), repeating cycles, and unpredictability ([[chaos]]).

**What it is not.** Nonlinear does not mean disordered. Many nonlinear systems are orderly, such as a steady heartbeat or a stable ripple.

**How to think about it.** Linear is a close-up view. Zoom in on any smooth curve and it looks like a straight line, so linear thinking is correct for small changes around a point, and fails when you go further.

?? Why can a nonlinear system react more than you expect to a small push?
- Because the push is added to a hidden one.
- *Because the response is not proportional to the push, so near a tipping point a small change can trigger a big one.
- Because nonlinear systems are random.
- Because the push is amplified by the computer.
>> Without proportionality, size of cause and size of effect need not match.

## 3
**Testing for linearity by hand.** Check superposition with numbers.

| Rule | $f(x) = 3x$ | $f(x) = x^2$ |
|---|---|---|
| $f(1)$ | 3 | 1 |
| $f(2)$ | 6 | 4 |
| $f(1) + f(2)$ | 9 | 5 |
| $f(1+2) = f(3)$ | 9 | 9 |

For $3x$, the sum of the effects (9) equals the effect of the sum (9): **linear**. For $x^2$, they differ (5 against 9): **nonlinear**. The gap is the interaction: $(1+2)^2 = 1 + 4 + 2\times1\times2$, and the extra 4 comes from the two causes acting together.

**A pendulum is linear only for small swings.** Its restoring force is proportional to $\sin\theta$ (θ in radians). Compare with $\theta$:

| $\theta$ | $\sin\theta$ | difference |
|---|---|---|
| 0.1 | 0.0998 | 0.2% |
| 0.5 | 0.479 | 4% |
| 1.0 | 0.841 | 16% |
| 3.0 | 0.141 | huge |

For small angles the pendulum behaves like a spring and keeps a steady period. At large angles it does not.

**A tiny nonlinear surprise.** The growth rule $x \to 3.9\,x(1-x)$ is only one multiplication away from linear. Starting at 0.5, it gives 0.975, 0.095, 0.335, 0.869, and never settles, even though each step is simple.

?? For f(x) = x², what do f(1) + f(2) and f(1 + 2) give?
- 3 and 3
- 5 and 5
- *5 and 9, which differ, so the function is nonlinear.
- 9 and 5, but that doesn't matter.
>> Superposition fails: the effect of the sum is not the sum of the effects.

## 4
**Under the hood (specialist).** The standard linear model is $\dot{\mathbf x} = A\mathbf x$. Its solution is $\mathbf x(t) = e^{At}\mathbf x(0)$, and the **eigenvalues** of $A$ say everything: if all have negative real parts the system settles; if any has a positive real part it grows; imaginary parts give oscillation. A linear time-invariant system can be studied with Fourier and Laplace transforms ([[fourier-physics]]), which is why so much engineering is done in the frequency domain.

**Linearising a nonlinear system.** Near a fixed point, replace the equations by their first-order approximation, the Jacobian matrix. If the eigenvalues have nonzero real parts, the Hartman-Grobman theorem says the nonlinear flow near the point looks like the linear one. Where an eigenvalue has zero real part, the linear picture fails, and that is exactly where bifurcations happen ([[bifurcations]]).

**What nonlinearity adds** that linear systems cannot do:

- **Limit cycles**: stable self-sustained oscillations, as in the van der Pol model (used for a heart in 1928 by van der Pol and van der Mark).
- **Chaos**: sensitive dependence on starting conditions ([[chaos-sensitivity]]).
- **Harmonics and mixing**: a nonlinear response to a pure tone produces new frequencies.
- **Solitons and shock waves**.
- **Multiple stable states** and tipping points ([[dynamical-attractors]]).

**Traffic as an example.** Sugiyama and colleagues (2008) put 22 cars on a circular track, told them to drive at a steady speed, and a stop-and-go jam appeared out of nothing, with no obstacle, because the system near a threshold density amplifies small speed changes.

**Limits.** Most nonlinear equations cannot be solved exactly, and are studied by simulation ([[numerical-methods]]) or special cases.

**Where AI meets it.** This is one of the most direct links in the whole course.

- **Nonlinearity is what makes depth useful.** Stack linear layers and you get $W_2(W_1 x) = (W_2 W_1) x$, still one linear map. The [[activation]] function between layers is what lets a network represent curves and interactions.
- **Linear probes and linear representations.** Researchers test whether a concept is read off by a straight direction in a network's internal space. Often it is, which makes interpretation easier, but it is not guaranteed.
- **Training of a deep linear network is nonlinear.** Saxe, McClelland and Ganguli (2014) showed that even a purely linear network learns in plateaus and sudden drops, since its weights multiply together.
- **Wide networks can act almost linear** during training (the neural tangent kernel; Jacot and colleagues, 2018), which explains some behaviour but not the success of feature learning.
- **Linear recurrences** are the core of state-space models, which gain power by making the dynamics depend on the input ([[ssm]]).

The analogy is loose where "linear" means different things: in a network it describes each layer as a function, while in dynamics it describes the whole system's response over time.

?? What happens if you remove the activation functions from a deep neural network?
- It becomes more powerful.
- *Stacked layers collapse into a single linear map, so depth adds nothing.
- It stops training entirely.
- It becomes chaotic.
>> A product of matrices is one matrix, so only the nonlinearities between layers give extra expressive power.

## 5
**Open problems in the field.**

- **Turbulence and nonlinear fluids.** A rigorous understanding of the equations for fluid flow is still missing. Whether smooth solutions of the 3D Navier-Stokes equations always stay smooth is one of the Clay Millennium Prize problems.
- **Controlling nonlinear systems.** Linear control theory is well developed and widely used; general nonlinear control has only special-case answers.
- **Making nonlinear look linear.** Koopman (1931) showed that a nonlinear system can be described by a linear operator acting on functions of the state. The catch is that the space is infinite. Methods such as dynamic mode decomposition and SINDy (Brunton, Proctor and Kutz, 2016) find compact models from data, and Lusch, Kutz and Brunton (2018) used deep networks to learn the coordinates in which dynamics become nearly linear. Whether this works reliably for strongly chaotic systems is open.

**Meeting with AI.**

- **In-context learning and linear algebra.** Some work (von Oswald and colleagues, 2023) shows that simple linear attention layers can implement steps of gradient descent in their forward pass. How much this explains full-sized models is debated.
- **The linear representation hypothesis**, that concepts correspond to directions in a model's internal space, has support (Park and colleagues, 2023) and counterexamples, such as features arranged in circles or other shapes.
- **Safety and reliability**: nonlinear systems can fail suddenly. Predicting when a trained model will change behaviour with scale or training is a live question.

Open: whether strongly nonlinear systems, from turbulence to neural networks, have a hidden linear structure we can use.

?? What did the Fermi-Pasta-Ulam-Tsingou experiment lead to?
- The first proof that computers never make errors.
- *The discovery of solitons and a new understanding of nonlinear waves.
- A cure for traffic jams.
- The invention of the transistor.
>> Instead of spreading evenly, the energy kept returning, which pointed to special stable waves later named solitons.

@@ bifurcations
say: As a setting changes slowly, a system can reach a point where its stable states appear, vanish or swap, and its whole behaviour changes suddenly.
mixup: A tipping point is not always a small nudge on a fragile system. Usually a slow change in a background setting has been shrinking the system's stability for a long time, and the nudge only reveals it. Also, not every sudden change is a bifurcation: some come from outside shocks.
real: In shallow lakes, an increase in nutrients from farm runoff can be absorbed for years with little change, clear water with plants on the bottom. Then, at some level, the lake can flip to a murky green state dominated by algae. Scheffer, Carpenter and colleagues (2001) described this as a catastrophic shift between two stable states. Cutting nutrients back to the old level often does not bring the clear water back; it has to be cut much further, a delay called hysteresis.

## 1
Picture a ball sitting in a bowl. Push it a little and it rolls back. Now imagine slowly flattening the bowl, bit by bit. For a long time nothing seems to change. The ball still rolls back, just more slowly. Then the bowl becomes completely flat, and then tips the other way. The ball rolls off and does not return.

Nothing dramatic happened to the ball. What changed was the shape of the ground under it, and the change was gradual until it was suddenly not. That moment is a **bifurcation**: a point where a system's behaviour changes in kind as a setting is slowly turned.

This is why a very small nudge can sometimes change everything. The nudge itself is small. The system was already close to the edge.

?? In the bowl picture, what really changed before the ball rolled away?
- The ball became heavier.
- *The shape of the ground slowly flattened, so the ball's stable resting place was disappearing.
- Someone shook the table.
- The ball got smaller.
>> The stability came from the bowl, and the bowl was being gradually flattened.

## 2
A **bifurcation** is a point where a small change in a setting (a **parameter**) causes a sudden, qualitative change in how a system behaves: a resting state appears, vanishes, loses stability or splits into two.

**Common kinds.**

- **Fold (saddle-node)**: a stable state and an unstable one meet and annihilate. The system then jumps to another state far away. This is the standard tipping point.
- **Pitchfork**: one stable state splits into two, as a ruler bends left or right under growing pressure.
- **Hopf**: a steady state starts to oscillate, as a heart at rest gives way to a beating one or a flow past an obstacle begins to shed swirls.
- **Period doubling**: a cycle splits into one twice as long, repeatedly, and ends in chaos ([[chaos]]).

**Where you meet it.** Lake ecosystems, power grids, heart rhythms, parts of the climate, buckling beams, the sudden onset of a wobble in a bridge or a bicycle. It is the way a [[linear-systems|nonlinear system]] shows its character, because in a linear system, small changes in settings only produce small changes in behaviour.

**What it is not.** It is not always a catastrophe, and not always reversible. Some are gentle (a stable state smoothly splits in two) and some are one-way.

**How to think about it.** Think of the stable states of a system as the valleys of a surface, which is the idea of [[dynamical-attractors]]. A bifurcation is a change in the surface as a setting moves. Valleys can appear, merge or vanish.

?? What is a parameter in this context?
- A shock from outside.
- *A setting of the system that changes slowly, such as nutrient level, temperature or load.
- A kind of attractor.
- The size of the nudge.
>> Bifurcations are about how behaviour changes when such a setting is turned.

## 3
**A fold by hand.** Take the simplest system, $\dot x = r - x^2$, where $r$ is the setting. Resting states are where $\dot x = 0$, so $x^2 = r$.

| $r$ | Resting states | What happens |
|---|---|---|
| $-1$ | none | $x$ always decreases: it runs away |
| $0$ | $x = 0$ | the two states have just merged |
| $1$ | $x = +1$ (stable), $x = -1$ (unstable) | a stable state exists |
| $4$ | $x = +2$ (stable), $x = -2$ (unstable) | stable state is further from the edge |

As $r$ falls from 4 towards 0, the stable state at $\sqrt r$ moves towards the unstable one. When $r < 0$, they have gone and the system leaves.

**Early warning: critical slowing down.** Near the stable state, small disturbances die away at rate $2\sqrt r$ (the slope of $r - x^2$ there is $-2\sqrt r$). So recovery time is about $1/(2\sqrt r)$:

| $r$ | Recovery time |
|---|---|
| 1 | 0.5 |
| 0.01 | 5 |
| 0.0001 | 50 |

Recovery gets slower and slower as the edge approaches. A system that takes longer and longer to bounce back from small disturbances may be close to a tipping point.

**A splitting by hand: the logistic map.** Take $x \to r\,x(1-x)$.

| $r$ | Long-run behaviour |
|---|---|
| 2.5 | settles at 0.6 |
| 3.2 | alternates 0.513, 0.799 |
| 3.5 | cycle of four: 0.383, 0.501, 0.827, 0.875 |
| 3.9 | never repeats (chaos) |

Cycles double at $r = 3$, about $3.449$, about $3.544$, and so on, crowding up to about $3.57$.

?? In the fold example, what happens to the recovery time after a small disturbance as r gets closer to 0?
- It gets shorter.
- *It gets longer, which can serve as an early warning.
- It stays at 0.5.
- It becomes negative.
>> The restoring slope 2√r shrinks, so the system takes longer to settle.

## 4
**Under the hood (specialist).** For a one-parameter family $\dot x = f(x, r)$, a bifurcation happens where a resting state has $\partial f/\partial x = 0$, so linearisation says nothing ([[linear-systems]]). Normal forms capture the local behaviour: fold $\dot x = r - x^2$; pitchfork $\dot x = rx - x^3$; transcritical $\dot x = rx - x^2$. In the pitchfork, for $r<0$ the state $x=0$ is stable, and for $r>0$ it is unstable with two new stable states at $\pm\sqrt r$.

**Higher dimensions.** The Hopf bifurcation occurs when a pair of eigenvalues of the linearised system crosses the imaginary axis, producing a limit cycle with amplitude growing like $\sqrt{r}$. Global bifurcations, such as collisions of cycles with saddles, are harder to detect.

**Period doubling and universality.** Feigenbaum (1978) found that the sequence of doubling points in any smooth one-humped map converges at the same geometric rate, $\delta \approx 4.669$, a universal number that connects to [[renormalisation]].

**Early warning signals.** Near a fold, statistics of a measured time series change in predictable ways: variance and lag-1 autocorrelation rise as recovery slows. Scheffer and colleagues (2009) reviewed these signals across lakes, climate and other systems. Practical use is hard: noise, short records and drifting settings give false alarms and misses, and some transitions (noise-induced, or sudden shocks) show no warning.

```python
# lag-1 autocorrelation in a sliding window, a standard early-warning indicator
import numpy as np
def ac1(x): x = x - x.mean(); return (x[:-1] @ x[1:]) / (x @ x)
rolling = [ac1(series[i:i+200]) for i in range(len(series) - 200)]   # rising trend = warning
```

**Hysteresis.** If the fold exists in both directions of the setting, the path up and the path down differ, so reversing the cause is not enough to reverse the effect.

**Where AI meets it.** Three specific places.

- **Training dynamics.** Some of the sudden changes seen in training, such as abrupt drops in loss and "grokking" (Power and colleagues, 2022, where a network suddenly generalises long after fitting its training data), look like transitions, and researchers analyse them with the tools above. Whether they are true bifurcations is unsettled. Edge of stability results (Cohen and colleagues, 2021) show gradient descent often operates right at the stability limit of its step size ([[gradient-descent]], [[loss-spikes]]).
- **Recurrent networks.** Doya (1992) showed that bifurcations in a recurrent network's dynamics can make gradients jump, which is part of why training such networks is hard.
- **Early warning with learning.** Bury and colleagues (2021) trained deep learning classifiers on simulated systems to flag approaching bifurcations, with promising results on real data.

The analogy is loose where a network's loss is not a physical system with a clear parameter being turned.

?? Why is it hard to use early warning signals in practice?
- Because the signals have never been seen.
- *Because noise, short records and drifting settings cause false alarms, and some transitions give no warning at all.
- Because lakes are too large.
- Because computers cannot calculate autocorrelation.
>> The statistics are sensitive and the data are usually limited.

## 5
**Open problems in the field.**

- **Climate tipping elements.** Lenton and colleagues (2008) listed parts of the Earth system, such as the Greenland ice sheet, the Amazon forest and the Atlantic overturning circulation, that might have tipping points. Later work has refined estimates, but how close each one is, whether they could trigger each other, and how fast they would change, remain uncertain, and some claims have been disputed.
- **Do early warnings work in practice?** Tests on real data sets give mixed results. Boettiger and Hastings (2012) argued that the methods are prone to false positives and false negatives, and that the answer depends on the model.
- **Rate-induced tipping.** A system can tip because a setting changes too fast, even if it never passes a fold, which the classic picture misses.
- **Networks of tipping elements**, such as power grids, where failures spread.

**Meeting with AI.** Neural networks trained to forecast time series can also learn bifurcations in the data they see, but they can miss tipping points not seen in the training data, since a flip to a new state has no examples before it happens. Combining learned models with physical understanding ([[ai-for-science]]) is an active direction. Another thread is bifurcation analysis of trained recurrent and state-space models ([[ssm]]), to see why some behaviours are stable and others are not.

Open: how to detect a tipping point before it is crossed, in a real system with noise, when we have only one history to learn from.

?? What is hysteresis in a tipping system?
- The state moves back and forth rapidly.
- *The path back to the old state needs the setting to go further than where it first tipped, so reversing the cause is not enough.
- The state never changes.
- A rise in noise.
>> The two stable states overlap over a range of settings, so which one you are in depends on the history.

@@ networks-physics
say: How fast things such as disease, news or failures spread depends not only on how infectious they are but on the shape of the network of connections they travel through.
mixup: Spreading is not decided by contagiousness alone, and averages mislead. Two networks with the same average number of contacts can behave completely differently if one has a few highly connected people. And a well-connected network is not always bad: the same links that spread disease also spread help.
real: In February 2003, a doctor from Guangdong, who was ill with SARS, stayed one night on the ninth floor of the Metropole Hotel in Hong Kong. Within days, guests and visitors who had been in the hotel, several of them on that floor, fell ill, and some carried the infection home to Hanoi, Singapore and Toronto, seeding the large outbreaks in those cities. A single meeting point in the network of human travel turned a regional disease into a global one.

## 1
Imagine a rumour starting in a village. If everyone knows two or three neighbours, it creeps from house to house and may fade out. Now suppose one person, the market-stall keeper, talks to hundreds of people every day. If the rumour reaches her, it is everywhere by evening.

Nothing about the rumour changed. What changed was the **shape of the connections**. The same applies to diseases, jokes, panics, bank failures and power cuts: how far they go depends on who is linked to whom.

The study of this is **spreading on networks**. A **network** is just things (people, computers, power stations) and links between them. A few highly connected hubs, or a few long-distance links, can change the outcome completely.

?? Why can a single highly connected person change how far a rumour spreads?
- Because they speak louder.
- *Because they can pass it to many people at once, so the rumour reaches many new places in one step.
- Because they invent the rumour.
- Because everyone believes them more.
>> Hubs multiply the number of onward contacts, and spreading speeds up with that number.

## 2
A **network** is a set of **nodes** joined by **links** ([[graphs]]). **Spreading** is anything that passes along links: an infection, an idea, a failure.

**The basic question** for a disease is the **reproduction number** $R$: the average number of people one infected person goes on to infect. If $R > 1$ the outbreak grows; if $R < 1$ it dies out.

**What network shape adds.**

- **Hubs and heterogeneity.** If some people have far more contacts than others, spread is faster and outbreaks are harder to stop. These "superspreaders" can drive most cases.
- **Shortcuts.** A few long links between distant groups connect a large world with small separation ([[small-world]]).
- **Clustering.** Dense local groups make spread within them quick but slow it between groups.
- **Communities and bridges.** Spread stays inside a community until a bridge carries it out.

**Beyond disease.** Power grids (a failure in one station can overload its neighbours), finance (defaults passing between banks), the web (news and rumours), computer viruses.

**What it is not.** Not all spreading is simple infection. Ideas that need reinforcement, such as joining a protest or adopting a costly behaviour, often need several exposed neighbours, which changes which network shapes help.

**How to think about it.** Think of two ingredients: how likely the thing is to pass along a single link, and how many links each carrier has. Spreading takes off when the product is large enough. The first is a property of the disease or idea; the second, a property of the network ([[epidemic-models]]).

?? What does R > 1 mean for an outbreak?
- Each case infects fewer than one other person on average, so it dies out.
- *Each case infects more than one other person on average, so it grows.
- Everyone is already infected.
- The disease is mild.
>> Growth needs each generation to be larger than the last.

## 3
**Spreading by hand.** Suppose each infected person passes the disease along each contact with probability $p = 0.3$, and nobody was infected before. A new case was infected by one of their contacts, so it has $k - 1$ others to infect, where $k$ is its number of contacts.

**Every person has 3 contacts.** A new case has 2 others to infect:
$R = 0.3 \times 2 = 0.6$. Below 1: the outbreak fades.

**Same average, but a few hubs.** In 100 people, 90 have 2 contacts and 10 have 12.

- Average contacts: $(90 \times 2 + 10 \times 12)/100 = 3.0$, the same as before.
- But a person with many contacts is more likely to be infected (they are reached through more links). The right quantity is $\langle k^2\rangle / \langle k\rangle - 1$, where $\langle k^2\rangle = (90 \times 4 + 10 \times 144)/100 = 18$.
- So the average new case has $18/3 - 1 = 5$ others to infect, and $R = 0.3 \times 5 = 1.5$. Above 1: the outbreak grows.

| Network | Average contacts | $\langle k^2\rangle/\langle k\rangle - 1$ | $R$ at $p=0.3$ |
|---|---|---|---|
| Everyone has 3 | 3.0 | 2 | 0.6 (fades) |
| 90 with 2, 10 with 12 | 3.0 | 5 | 1.5 (grows) |

Same average, opposite outcome.

**How many get infected in a large outbreak?** For a well-mixed population, the fraction $r$ ever infected satisfies $r = 1 - e^{-R_0 r}$. For $R_0 = 2$, $r \approx 0.80$; for $R_0 = 3$, $r \approx 0.94$; for $R_0 = 1.5$, $r \approx 0.58$.

?? Why does the second network have a higher R than the first despite the same average number of contacts?
- It has more people.
- *Because the few hubs are likely to be infected and pass it on to many people, which raises the average number of onward contacts.
- Because the disease is different.
- Because hubs are healthier.
>> The spread depends on the average of k² over the average of k, not just the average of k.

## 4
**Under the hood (specialist).** The classic compartment model (Kermack and McKendrick, 1927) splits people into susceptible, infected and recovered:

$$\dot S = -\beta \frac{SI}{N}, \qquad \dot I = \beta \frac{SI}{N} - \gamma I, \qquad \dot R = \gamma I$$

with $R_0 = \beta/\gamma$ for a fully mixed population, and the herd immunity fraction $1 - 1/R_0$ (about 0.67 for $R_0=3$). This assumes everyone meets everyone, which the network view rejects.

**Networks.** In the degree-based mean-field approach, a spreading process on a network with degree distribution $P(k)$ has an epidemic threshold

$$\frac{\beta}{\gamma} > \frac{\langle k \rangle}{\langle k^2 \rangle}$$

(Pastor-Satorras and Vespignani, 2001). If the degree distribution has a heavy tail so that $\langle k^2\rangle$ grows without limit with network size, the threshold goes to zero and even weak infections can persist. For many kinds of spreading, the answer is related to **percolation**: the question of whether the network has a giant connected piece.

**The network models.**

| Model | Feature | Effect on spreading |
|---|---|---|
| Random (Erdos-Renyi) | no structure | threshold near $1/\langle k \rangle$ |
| Small-world (Watts-Strogatz, 1998) | few shortcuts | much faster global spread |
| Scale-free (Barabasi-Albert, 1999) | hubs from rich-get-richer growth | low or no threshold |
| Real contact networks | clustering, communities, changing over time | in between, hard to model |

**Complex contagion.** Centola (2010) tested spread of a health behaviour in an online experiment and found it spread farther and faster in clustered networks than in random ones, the opposite of simple infection, since people needed reinforcement from several contacts.

**Debates and limits.** Few real networks are strictly scale-free (Broido and Clauset, 2019, tested many and found strong scale-free structure to be rare), so claims of vanishing thresholds need care. Links change over time (temporal networks), people change behaviour in response to an outbreak, and data on contacts are scarce and private.

**Where AI meets it.**

- **Graph neural networks pass messages along links**, which is spreading on a network in learned form ([[gnn]], [[graphs]]). The mathematics of smoothing information across a graph is closely related to diffusion, and a known weakness, oversmoothing, is what happens when it goes on for too many rounds.
- **Epidemic forecasting** uses graph models on mobility data (for example, Kapoor and colleagues, 2020, for COVID-19 cases across US counties) next to classical models ([[epidemic-models]]).
- **Online spreading.** Vosoughi, Roy and Aral (2018) found that on Twitter false news stories spread farther and faster than true ones, mainly because people shared them, not bots. Recommendation systems ([[recommenders]]) change the network that content travels on, so the AI is not just observing the spreading but shaping the links.

The analogy is loose where a neural network's links are learned weights, while a contact network's links are measured relationships.

?? In the degree-based threshold β/γ > ⟨k⟩/⟨k²⟩, what happens if ⟨k²⟩ is very large?
- The threshold rises, so spreading is harder.
- *The threshold falls towards zero, so even weakly infectious things can spread.
- Nothing changes.
- The network disappears.
>> A large ⟨k²⟩ reflects big hubs, which carry spreading to many nodes.

## 5
**Open problems in the field.**

- **Beyond pairs.** Many social interactions involve groups, not just two people. Battiston and colleagues (2020) reviewed "higher-order" networks and found that group effects can change thresholds and make some transitions abrupt.
- **Temporal and adaptive networks.** Links appear and vanish, and people avoid infection. A model that includes behaviour changes the answers, and measuring that behaviour is hard.
- **Which structure matters in real data?** The scale-free debate shows how hard it is to infer network structure from partial data.
- **Cascades in infrastructure.** Predicting when a local failure in a power grid or a financial system becomes a regional one is an open problem ([[small-world]]).

**Meeting with AI.** Graph networks can learn spreading rules from data without the equations, but they tend to fit the networks they have seen, and are only as good as the data on links, which can be wrong or private. Another meeting is a social one: platforms use learned models to decide what people see, changing the network structure. Research on how that affects spread of misinformation is active, with disputed findings and limited data access for outside researchers.

Open: how to combine causal, behavioural and structural knowledge in spreading models, and how to intervene on a network without making things worse.

?? What did Centola (2010) find about spreading a health behaviour in an online experiment?
- It spread fastest in random networks.
- *It spread farther and faster in clustered networks, since people needed reinforcement from several contacts.
- It did not spread at all.
- It spread only through hubs.
>> Behaviour that needs social reinforcement can spread better where contacts overlap.

@@ fractals
say: A fractal is a shape that keeps showing detail at every scale and looks similar when you zoom in, which gives it a dimension between whole numbers.
mixup: Fractals are not just pretty computer pictures, and real things are fractal only over a limited range of scales. A fern is not infinitely detailed; a coastline stops being rough at the grain of sand. Also, self-similar does not always mean an exact copy: in nature it is usually statistical.
real: In 1967 Benoit Mandelbrot published "How long is the coast of Britain?". He built on measurements by the English scientist Lewis Fry Richardson, who had noticed that the measured length of a border or coastline grows as you use a shorter ruler, with no limit in sight. Mandelbrot linked this to a dimension between 1 and 2, about 1.25 for the west coast of Britain, and went on to name and develop fractal geometry in the 1970s and 1980s.

## 1
Break off a small branch of a fern. It looks like a small fern. Look at one of its leaflets: a smaller fern again. Look at a cauliflower: each floret looks like a small cauliflower, with smaller ones on it. The pattern repeats as you zoom in.

Now try to measure a coastline. With a one-kilometre ruler, you miss all the little bays. Use a ten-metre ruler and you follow every bend, and the total length is bigger. Use a ruler a metre long and it grows again. The more closely you look, the more rough detail appears, and the longer it gets.

A shape like this, which stays rough at every scale you zoom to, is called a **fractal**. The surprising part is that you can give it a number that measures roughness: a dimension that is not a whole number.

?? Why does a coastline get longer when you measure it with a shorter ruler?
- Because the sea level changes.
- *Because a shorter ruler follows smaller bends that a longer one skips over.
- Because rulers stretch.
- Because coastlines move.
>> There is more detail at each smaller scale, so each finer measurement adds length.

## 2
A **fractal** is a shape or pattern whose detail does not smooth out as you zoom in. Most have **self-similarity**: a part looks like the whole, either exactly (a made-up shape) or statistically (a natural one).

**Fractal dimension.** An ordinary line has dimension 1, a flat sheet has 2, a solid has 3. A fractal can sit in between. A very crinkly line has dimension between 1 and 2: more than a line, less than a surface. The rougher, the higher.

**Where you meet it.**

- **Nature**: coastlines, mountains, clouds, river networks, trees and ferns, and the branching of the lungs and blood vessels.
- **Graphics**: film and game landscapes, clouds and plants are made with fractal methods.
- **Antennas and signals**: compact fractal antennas, and the 1/f patterns of many noises.

**What it is not.** Not every complicated shape is a fractal; the key is repeating detail across scales. And real fractal behaviour has limits: a fern has only a few levels of branching.

**Why it matters.** It gives an exact way to talk about roughness. It is also a sign of a **scaling law** ([[power-laws]]): measuring at a different scale changes the result by a fixed factor. The dimension is the exponent of that law, found with logarithms ([[exp-log]]).

**How to think about it.** Ask: if I zoom in by a factor of 3, how many copies of the original shape do I need to rebuild it? That count, compared with the zoom, gives the dimension.

?? Which best describes a fractal?
- A shape with sharp corners.
- *A shape whose detail continues at every scale, often with similar structure repeating.
- A shape that is always symmetrical.
- A shape made only by computers.
>> Repeating detail across scales is the defining feature.

## 3
**The dimension rule.** If shrinking a shape by a factor $s$ lets you rebuild it from $N$ copies, its dimension is

$$D = \frac{\ln N}{\ln s}$$

Check on ordinary shapes. A line shrunk by 3 needs 3 copies: $D = \ln 3/\ln 3 = 1$. A square shrunk by 3 needs 9 copies: $D = \ln 9 / \ln 3 = 2$. A cube needs 27: $D = 3$.

**The Koch curve.** Take a line, replace its middle third with two sides of a triangle. Repeat on every piece. Shrinking by $s=3$ needs $N=4$ copies:

$$D = \frac{\ln 4}{\ln 3} \approx 1.26$$

| Step $n$ | Pieces $4^n$ | Length of each | Total length $(4/3)^n$ |
|---|---|---|---|
| 0 | 1 | 1 | 1 |
| 1 | 4 | 1/3 | 1.33 |
| 5 | 1,024 | 1/243 | 4.21 |
| 10 | about 1 million | $1/59{,}049$ | 17.8 |

The length grows without limit, while the curve fits in a small box.

**Sierpinski triangle**: shrink by 2, need 3 copies: $D = \ln 3/\ln 2 \approx 1.585$.

**Coastline.** If the measured length goes like $L(\varepsilon) \propto \varepsilon^{1-D}$ for ruler length $\varepsilon$, and $D = 1.25$, then a ruler ten times shorter gives a length $10^{0.25} \approx 1.78$ times larger, almost double.

?? A shape needs 5 copies to rebuild it after shrinking by a factor of 3. What is its dimension?
- 5/3
- *ln 5 / ln 3, about 1.46
- 3/5
- 2
>> D = ln N / ln s = ln 5 / ln 3 ≈ 1.465.

## 4
**Under the hood (specialist).** Several definitions of dimension exist. **Similarity dimension** (above) works for exact self-similar sets. **Box-counting dimension** covers the general case: cover the shape with boxes of side $\varepsilon$, count the number $N(\varepsilon)$ needed, and fit

$$D = -\lim_{\varepsilon \to 0} \frac{\ln N(\varepsilon)}{\ln \varepsilon}$$

in practice, the slope of a straight line on a log-log plot. **Hausdorff dimension** is the mathematically precise version.

```python
import numpy as np
rng = np.random.default_rng(0)
V = np.array([(0, 0), (1, 0), (0.5, 3**0.5 / 2)])
p, pts = np.zeros(2), []
for i in range(200_000):                       # the "chaos game"
    p = (p + V[rng.integers(3)]) / 2
    if i > 20: pts.append(p.copy())
pts = np.array(pts)
sizes = [2.0**-k for k in range(2, 8)]
counts = [len({tuple(c) for c in np.floor(pts / s).astype(int)}) for s in sizes]
print(np.polyfit(np.log(1 / np.array(sizes)), np.log(counts), 1)[0])   # about 1.6
```

The slope comes out near 1.6, close to the exact $1.585$.

**Random fractals.** Fractional Brownian motion has a roughness set by the Hurst exponent $H$; its graph has dimension $2 - H$. It is the base of many synthetic terrains. Mandelbrot sets and Julia sets come from iterating $z \to z^2 + c$ in the complex plane; the boundary of the Mandelbrot set has dimension 2 (Shishikura, 1998).

**Multifractals** need a whole family of exponents, as in turbulence and in financial data.

**How to measure in practice.** Pick a range of scales that is actually straight on the log-log plot, and report that range. Beware: many curves look straight over a short range, and measuring dimension on noisy, small data can give false precision. Claims of fractal structure in heart rate, in lungs and in finance are contested for just this reason: a different model can fit equally well.

**Where AI meets it.** Specific links.

- **Scale-free images.** Natural pictures have power-law spectra with similar structure at every scale (Field, 1987). Convolutional nets and diffusion models are built to exploit this: stacks of layers work from fine to coarse ([[cnn-architectures]], [[convolution]], [[diffusion]]).
- **Fractal compression.** Barnsley's work in the 1980s and Jacquin (1992) compressed images by finding self-similar parts; it was clever but did not beat other methods ([[compression]]).
- **Fractals as training data.** Kataoka and colleagues (2020) pretrained image networks on computer-made fractal images, with no photographs, and got useful features for later tasks.
- **Fractal trainability.** Sohl-Dickstein (2024) reported that the border between settings where a network trains and where it fails is fractal ([[loss-landscape]]).

The analogy is loose in some places: a network is not a fractal; the scale-free statistics belong to the data it models.

?? Why does a box-counting estimate need a straight stretch on a log-log plot?
- Because logarithms are always straight.
- *Because a power law N ∝ ε^−D appears as a straight line whose slope is D, so a bent plot means the scaling does not hold there.
- Because boxes must be square.
- Because it removes noise.
>> Taking logs turns a power law into a line, and the slope is the dimension.

## 5
**Open problems in the field.**

- **Are real systems really fractal?** Clauset, Shalizi and Newman (2009) showed that many claimed power laws fit poorly when tested carefully, and this caution applies to many fractal claims. Better statistical tests are the standard now.
- **Fractals in turbulence and chaos.** Strange attractors are fractal ([[dynamical-attractors]], [[chaos]]), but the geometry of fully developed turbulence is still not fully understood.
- **Mathematics.** Exact dimensions of many sets, such as parts of the Mandelbrot set and random fractals from physics, are still being worked out. Whether the Mandelbrot set is locally connected (the MLC conjecture) is unresolved.
- **Biology.** What does the branching of lungs and vessels optimise? Models based on filling space efficiently and minimising flow cost give some answers, but the details depend on the organ.

**Meeting with AI.** Do the fractal-looking boundaries in training reflect deep structure, or are they a feature of particular tests? Sohl-Dickstein's finding suggests that small changes in settings, such as learning rates, can flip the outcome of a run in unpredictable ways, which matters for how hyperparameters are searched. Another thread asks whether multi-scale, self-similar structure in data (language, images, music) is what lets deep networks work so well, which remains speculation.

Open: where real-world fractal claims hold, and why scale-free structure is so common in natural data.

?? What did Clauset, Shalizi and Newman (2009) caution about?
- That fractals do not exist.
- *That many data sets claimed to follow power laws fit them poorly when tested with proper statistics.
- That computers cannot draw fractals.
- That fractal dimensions are always whole numbers.
>> A straight-looking line on a log-log plot is not enough evidence on its own.

@@ renormalisation
say: Very different systems can behave in exactly the same way near a critical point, because when you zoom out the details wash away and only a few features that matter are left.
mixup: Renormalisation is not a trick to hide infinities, though it began that way in particle physics, and "universality" does not mean everything is alike. Only the behaviour right at a critical point is shared, and only by systems with the same dimension and symmetry.
real: In 1945 the chemist E. A. Guggenheim showed that the coexistence curves of several different gases, such as neon, argon, krypton, xenon, nitrogen, oxygen and methane, fall nearly on one curve when scaled by each gas's critical temperature and density. The shape of that curve near the critical point follows a cube-root law, with an exponent of about one third. Gases with different atoms and forces behaved the same way, which was strange then and was explained by Kenneth Wilson's renormalisation group in the early 1970s, work that won him the 1982 Nobel Prize in Physics.

## 1
Look at a pointillist painting from an inch away: thousands of coloured dots, each one different. Step back and the dots merge into a face. Step back further and all that remains is its main shapes. The dots, the brushstrokes and the type of paint no longer matter. A portrait done in dots and one done in smooth paint look alike from far enough away.

Physics has found something like this. Near a **critical point**, such as water at the exact temperature and pressure where liquid and vapour become the same, the system is full of fluctuations at every scale. Viewed from far away, the detail of the molecules is washed out. Only a few big features remain: how many dimensions the system has, and what symmetry it has.

That is why water, a magnet and many other very different things can behave in the same way at their critical points. This is **universality**, and the way of seeing it by zooming out is **renormalisation**.

?? Why do very different materials behave the same at a critical point?
- Because they are made of the same atoms.
- *Because when you zoom out, the details wash away and only broad features, such as dimension and symmetry, decide the behaviour.
- Because the critical point is at the same temperature for all.
- Because physicists choose them to match.
>> Details of the parts become irrelevant at large scales near the transition.

## 2
A **critical point** ([[phase-transitions]]) is where a system sits on the edge between two phases: the end of the liquid-vapour line, or the temperature where a magnet loses its magnetism. Right there, fluctuations occur at every size, from a few atoms to the whole sample, and the **correlation length** (the distance over which the parts feel each other) becomes enormous.

**Universality.** Near a critical point, measurable things follow power laws ([[power-laws]]):

- magnetisation $\sim (T_c - T)^{\beta}$,
- correlation length $\sim |T - T_c|^{-\nu}$.

The exponents $\beta$ and $\nu$ are the same for whole families of systems, called **universality classes**, set by the number of dimensions, the symmetry of the quantity being ordered and the range of the forces. A uniaxial magnet, a liquid-gas critical point and a binary mixture share one class, with $\beta \approx 0.33$.

**Renormalisation** is the method that explains this. The recipe: (1) group neighbouring parts into blocks, (2) describe each block by a single averaged variable, (3) rewrite the rules for the blocks, (4) repeat. Follow how the rules change when you zoom out. Details are lost step by step; those that matter at a critical point are kept.

**What it is not.** It is not an approximation that gets worse near a transition. It works because near a transition the system looks the same at every scale.

**How to think about it.** It is the same idea as the [[fractals|fractal]] picture of detail at all scales, with a method added: repeated zooming out gives a flow in the space of rules. The critical point is a place where that flow stands still, and the same fixed point serves many different starting systems ([[ising-model]]).

?? What is a universality class?
- A group of materials with the same chemical formula.
- *A family of systems that share the same critical exponents, because they share dimension and symmetry.
- A set of students in a physics course.
- Materials with the same colour.
>> Exponents depend on a few broad features, not on the microscopic details.

## 3
**Zooming out a chain of magnets by hand.** Take a line of spins that can point up or down, with neighbours coupled by strength $K = J/k_BT$ (high $K$ means low temperature, strong alignment). Do one step of renormalisation: remove every second spin and find the coupling that the remaining spins feel. A direct calculation (sum over the removed spin) gives

$$\tanh K' = \tanh^2 K$$

Start at $K = 1$ and repeat:

| Zoom step | $K$ | meaning |
|---|---|---|
| 0 | 1.00 | fairly strong coupling |
| 1 | 0.66 | weaker |
| 2 | 0.35 | weaker still |
| 3 | 0.11 | almost no coupling |

At each step, the effective coupling drops. Zoom out far enough and the spins look **independent**, like a disordered system, whatever the starting $K$ (as long as it is finite). So a 1D chain has no transition at any non-zero temperature, a result Ising found in 1925 by other means.

**Check with the correlation length.** The correlation length in lattice units is $\xi = -1/\ln\tanh K$. After the step, $\tanh K' = \tanh^2 K$ gives $\xi' = -1/(2\ln\tanh K) = \xi/2$. Zooming out by a factor of 2 halves the correlation length measured in the new lattice units, as it should. The flow has two fixed points: $K=0$ (disorder, stable) and $K=\infty$ (perfect order, unstable). In higher dimensions an extra fixed point, in between, is the critical point.

**Why exponents come out equal.** In two or three dimensions, many different starting couplings flow to the same middle fixed point, where the behaviour only depends on how the flow moves nearby. The exponents come from the rates of the flow.

?? In the chain example, what happens to the coupling K as we zoom out?
- It grows without limit.
- *It shrinks towards 0, so the chain looks disordered at large scales.
- It stays the same.
- It becomes negative.
>> tanh K' = tanh² K is always smaller than tanh K, so K falls at each step.

## 4
**Under the hood (specialist).** Wilson's renormalisation group treats the rules of a system as a point in a space of couplings. A zoom-out step is a map $K \to K' = R(K)$ on that space. Critical points are **fixed points** of the map. Near a fixed point, linearise: each direction is **relevant** (grows as you zoom out), **irrelevant** (shrinks) or marginal. A critical point has few relevant directions (for a magnet, temperature and magnetic field). Everything else, the details of the lattice or the interaction, flows away. The exponents come from the eigenvalues of the linearised map, for example $\nu = 1/y_t$, where $y_t$ is the eigenvalue for temperature.

**Computing.** Exact solutions exist in special cases, such as Onsager's 2D Ising model (1944, $\beta = 1/8$). Otherwise: the epsilon expansion, treating the dimension as $4 - \epsilon$ (Wilson and Fisher, 1972); numerical Monte Carlo and block-spin methods; and the conformal bootstrap, which for the 3D Ising class (El-Showk and colleagues, 2012) gives exponents to many digits, far beyond experiment.

**Measured.** Exponents are measured by neutron scattering, light scattering and heat capacity near a critical point, agreeing across fluids and magnets with the 3D Ising values ($\beta \approx 0.326$, $\nu \approx 0.630$) to within experimental accuracy.

**Limits.**

- It is not a rigorous proof in general; many results are derived with controlled but not mathematically complete arguments.
- First-order transitions have no divergent correlation length, so the picture does not apply in the same way.
- Glasses, turbulence and other systems out of equilibrium are only partly understood.

**Where AI meets it.** The links are real, but need care.

- **Mehta and Schwab (2014)** showed an exact mapping between one version of the renormalisation group for magnets and a stack of restricted Boltzmann machines, models in the family of [[energy-models]] and [[boltzmann-distribution]]. It suggests that deep layers might coarse-grain, but it applies to a specific construction, not to all networks.
- **Koch-Janusz and Ringel (2018)** used a neural network to learn which coarse-graining keeps the most information, and rediscovered known results for simple models.
- **Roberts, Yaida and Hanin (2022)** developed a theory of deep networks in which the signal at each layer flows from the one before, with RG-like language, to explain how width and depth change what a network learns.
- **Coarse-graining in practice.** Pooling in convolutional nets ([[pooling]], [[cnn-architectures]]) is a literal zoom-out. The parallel with a physical flow is loose.
- **Scaling laws.** Power laws in model loss ([[scaling]]) resemble critical scaling, but no accepted RG derivation exists, so treat the likeness as a hint, not an explanation.

?? What makes a direction "irrelevant" in the renormalisation group?
- It is not measured in the lab.
- *Differences along it shrink as you zoom out, so the large-scale behaviour does not depend on them.
- It has no symmetry.
- It grows as you zoom out.
>> Irrelevant details die away under repeated zooming out, which is why universality exists.

## 5
**Open problems in the field.**

- **Rigorous renormalisation.** Mathematicians have proved some results for special models: Smirnov, Chelkak and colleagues established conformal invariance for the 2D Ising model, and Aizenman and Duminil-Copin (2021) showed that the scaling limits of the critical 4D Ising and $\phi^4$ models are trivial. The full programme is not yet complete.
- **Non-equilibrium and driven systems.** Is there a universality for turbulence, growing surfaces (the KPZ class) and active matter? Some classes are established, many are not.
- **Strong coupling.** Calculations in strongly interacting systems, such as quark matter, rely on computer simulations. New renormalisation-style numerical methods continue to be developed.
- **Unusual critical behaviour** in quantum materials.

**Meeting with AI.** Does a trained deep network behave like a coarse-graining flow? Mehta and Schwab's mapping is exact only in a particular setting, and the idea that deep learning works because of RG-like structure is one proposal among others: Lin, Tegmark and Rolnick (2017) argued instead that the success comes from properties of physical data, such as locality, symmetry and hierarchical structure, with RG as a related example. Learning RG transformations from data (as in Koch-Janusz and Ringel) is an active area, and whether learned flows can find new universality classes is unknown. A looser question is whether different networks converge on similar internal features because of an AI version of universality; evidence is suggestive and debated.

Open: whether a mathematical theory of learning, with something like universality classes, can be built, and how to find the "relevant" features without knowing them in advance.

?? What did Lin, Tegmark and Rolnick (2017) argue about why deep learning works?
- That it works only on images.
- *That it works well partly because physical data have simple properties such as locality, symmetry and hierarchy that deep networks match.
- That it has nothing to do with physics.
- That it requires quantum computers.
>> They tied success to the structure of the data and of physical laws, rather than to a single mechanism like RG.
