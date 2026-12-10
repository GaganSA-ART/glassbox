@@ elements-of-art
say: Every picture or object is built from a small set of visual ingredients, line, shape, form, space, tone, colour and texture, and artists combine them on purpose to make you see and feel what they intend.
mixup: The elements are not rules for what makes good art. They are a vocabulary for describing what you see, and different teachers list them differently, so treat the list as a useful starting kit rather than a law.
real: At the Bauhaus school in Germany, from 1919 the preliminary course made students work with plain materials, contrasts of light and dark, and basic forms before they made any subject. Wassily Kandinsky, who taught there, published Point and Line to Plane in 1926, a close analysis of how a dot, a line and a flat area each affect a viewer.

## 1
Look at a stick figure. A few lines and a circle, and you see a person. Now look at a photograph of the same person. There are no lines in it at all, yet your eye still finds edges, patches, roundness and roughness. You are reading the same few ingredients in both pictures.

Artists name those ingredients. **Line** is a mark that goes somewhere. **Shape** is a flat area with an edge, like a square or a leaf. **Form** is a shape with depth, like a ball or a house. **Space** is the room between and around things. **Tone** is how light or dark something is. **Colour** is hue, such as red or blue. **Texture** is how a surface feels, or looks as if it would feel: smooth glass, rough bark.

Think of cooking. Salt, heat and fat are not a recipe, but every recipe is made from a few such things in different amounts. A drawing lesson starts by tasting each ingredient on its own, so that later you can choose them on purpose.

?? Which element describes how light or dark an area is?
- Line
- Space
- *Tone
- Texture
>> Tone, also called value, is the range from light to dark, whatever the colour.

## 2
The **elements of art** are the basic visual qualities that any image or object is made from. A common school list has seven: line, shape, form, space, tone (or value), colour and texture. Designers, illustrators, sculptors and architects all work with them, whether they use the words or not.

**What each one does.**

- **Line** leads the eye, outlines things, and carries feeling. A thin, steady line feels calm. A thick, jagged one feels tense.
- **Shape** is flat and has an edge. Geometric shapes (circles, squares) feel made. Organic shapes (a pebble, a puddle) feel grown.
- **Form** is shape that seems to have volume. In a drawing, form is an illusion made with tone and perspective ([[linear-perspective]]). In a sculpture or building, it is real.
- **Space** is both the depth a picture suggests and the empty areas around the subject, which artists call negative space.
- **Tone** is light and dark. A picture with the colour removed still works if its tones are right.
- **Colour** has its own science ([[colour-mixing]], [[colour-harmony]]).
- **Texture** is real (the ridges of paint) or implied (a drawing of fur).

**What it is not.** The elements are not the same as the *principles* of design, such as balance, rhythm and emphasis, which describe how the elements are arranged ([[composition-balance]], [[visual-pattern]]). Elements are the ingredients. Principles are closer to the cooking.

**How to think about it.** An expert sees an image as choices. Why is this line thick? Why is the sky one flat tone? Each element is a dial, and every picture is a particular setting of all the dials. The elements work because of how the mind groups marks into figures and separates a figure from its ground ([[gestalt-grouping]]). Later ideas in this course, from [[art-media-techniques]] to [[design-iteration]] and [[art-movements-style]], are about handling these dials with different materials, in different processes, and with different habits. A style is a consistent way of setting them.

?? A flat red circle on a page is best described as which element?
- Form, because it is round.
- Line, because it has an edge.
- *Shape, with colour.
- Texture, because it is solid.
>> A flat area with an edge is a shape; it only becomes a form if it seems to have volume.

## 3
**A worked exercise: a tone scale you can make with a pencil.** Tone is the element beginners find hardest, because our eyes do not see light and dark in a simple, even way.

A white sheet might reflect 90% of the light that lands on it, and a black pencil layer about 3%. Suppose you want five patches that look evenly spaced between them. You might guess you need patches reflecting 0%, 25%, 50%, 75% and 100% of the light. Try it, and the patches crowd together at the light end and look too dark at the other. The eye responds roughly to the cube root of brightness. A standard model of lightness, called $L^*$ (from the CIE, 1976), says

$$Y = \left(\frac{L^* + 16}{116}\right)^3$$

where $Y$ is reflectance as a fraction of white, valid for $L^*$ above about 8. Take five evenly spaced lightness steps of 0, 25, 50, 75 and 100.

| Step | $L^*$ | Reflectance $Y$ |
|---|---|---|
| 1 (white paper) | 100 | 1.000 (100%) |
| 2 | 75 | $(91/116)^3 = 0.483$ (48%) |
| 3 | 50 | $(66/116)^3 = 0.184$ (18%) |
| 4 | 25 | $(41/116)^3 = 0.044$ (4%) |
| 5 (darkest) | 0 | about 0 (as dark as your medium goes) |

So the middle patch must reflect about 18% of the light, which is why photographers use an 18% grey card as a "middle" grey. In pencil terms: step 2 is a very light shading, and almost all your remaining steps are packed into the dark half of the *reflectance* range. Try making your scale with a soft pencil (a 4B, say), pressing lightly for the lighter steps and building up layers for darker ones. If your steps look uneven, the usual cause is that the pale steps are too dark.

?? On a five-step scale that looks evenly spaced, about what share of light does the middle step reflect?
- 50%
- *18%
- 75%
- 4%
>> Using the cube-root model of lightness, $L^* = 50$ corresponds to $Y = (66/116)^3 \approx 0.18$.

## 4
**Under the hood (specialist).** The seven-element list is a teaching convention, not a discovery, and the literature offers several.

| Source | Their list |
|---|---|
| Kandinsky (1926) | point, line, plane (and how they interact) |
| Dondis, *A Primer of Visual Literacy* (1973) | dot, line, shape, direction, tone, colour, texture, scale, dimension, motion |
| Typical school curricula | line, shape, form, space, tone, colour, texture |

Each list reflects a purpose. Kandinsky sought something like a grammar of abstraction. Dondis, writing a generation later, was building a visual literacy course. Rudolf Arnheim's *Art and Visual Perception* (1954) took a third route, arguing from Gestalt psychology that viewers see dynamic forces in a picture, such as tension and balance, not a set of separate parts. That matters: the separate-ingredient model is a simplification, because elements interact. Tone changes how a colour looks. Line weight changes perceived texture. A texture seen from far away becomes a tone.

**Where AI meets it.** The match is concrete. The first layers of a trained image network ([[vision]], [[convolution]]) learn small filters that respond to edges at different angles and to patches of colour. The later layers respond to textures, then parts, then objects. Line, tone, colour and texture come out of training even though nobody asks for them. The analogy is loose in one respect: the network has no concept of a "form" to be drawn, only statistics that happen to match one. And image generators ([[diffusion]], [[generative]]) are often said to "lack" something such as consistent line weight or a coherent light source. Those are failures to keep the elements consistent across a whole image, which is just the thing a human artist tracks deliberately.

?? Why is "the elements of art" best called a teaching convention rather than a discovered fact?
- Because artists never use them.
- *Because different authors list different elements, depending on their purpose.
- Because it was proved wrong by psychology.
- Because only painters use them.
>> Kandinsky, Dondis and school curricula give different lists, each shaped by what they wanted to teach.

## 5
**What is still argued over.**

**Does a list help or limit?** Defenders say a shared vocabulary lets a class talk about a picture precisely, and it is a gentle way to start making. Critics say that breaking an image into parts teaches students to look for ingredients rather than at the whole, and that it pushes towards a formalist view in which art is only about how it looks, leaving out meaning, history and the maker's intention. Many current curricula keep the list but pair it with questions about context.

**Landmark works.**

- Kandinsky, *Point and Line to Plane* (1926), argued that elementary marks have effects on the viewer that can be analysed, an early attempt at a systematic theory of form.
- Arnheim, *Art and Visual Perception* (1954), connected the elements to experimental psychology and claimed that balance, tension and direction are perceived, not added by interpretation.
- Marr, *Vision* (1982), set out a staged account of how a brain or machine might go from image intensities to edges to surfaces to objects.

**Where it meets AI.** Perhaps the open question is whether networks represent elements in a way a human would recognise. Work on finding features inside models ([[saliency]], [[sparse-autoencoders]]) asks which internal directions respond to line, texture or colour, and whether they separate cleanly. Digital tools keep adding new textures (procedural noise, simulated materials) and new kinds of form (3D scans, volumetric rendering), so the list may need new entries. What is unknown: whether a general-purpose picture-making system needs to represent such elements explicitly, or whether it can reach good pictures without anything resembling them.

?? What did Arnheim's 1954 book mainly argue?
- That art can only be learned by copying masters.
- *That viewers directly perceive tension, balance and direction in a picture, not just separate parts.
- That tone is the only element that matters.
- That colour is a matter of personal taste only.
>> He drew on Gestalt psychology to argue that visual dynamics are perceived, so the elements interact rather than stand alone.

@@ colour-mixing
say: Paints mix by taking colours away from white light, while screens mix by adding light, which is why the primary colours differ between a paint box and a phone.
mixup: Blue and yellow are not "the" primary colours of nature. Which colours are primary depends on the mixing method and on our three kinds of cone, and no three real paints can make every colour.
real: In 1861 the physicist James Clerk Maxwell showed a colour image at the Royal Institution in London. The photographer Thomas Sutton took three black-and-white photographs of a tartan ribbon through red, green and blue filters, and three projectors, each with the matching filter, laid the images over each other on a screen. The result was a colour picture, and a demonstration that three lights could produce a wide range of colours.

## 1
Take a torch and put a red filter over it, then a green one. Almost nothing gets through. Each filter removes light, so layering them leaves darkness. That is how paint works. A blob of yellow paint soaks up blue light and bounces back the rest. Add blue paint, and more light gets soaked up. The paint mix looks darker.

Now go into a dark room and shine a red torch and a green torch on the same wall. Where the beams overlap, the wall is yellow, and brighter than either. Light adds. That is how a phone screen works: tiny red, green and blue lights that blend when your eye is far enough away.

So there are two mixing games with opposite directions. Paint and ink start with white paper and subtract. Screens start with black and add. The names are **subtractive** and **additive** mixing. The strange thing about "blue plus yellow" is that in paint the answer is green, because both paints reflect some green and that is all that survives, but in light the answer is white.

?? Why does a screen look yellow when its red and green lights are both on?
- Because it paints yellow onto the glass.
- *Because red and green light add together, and the eye reads that mix as yellow.
- Because the red and green lights cancel out.
- Because it has a separate yellow light.
>> Screens mix by adding light, and red plus green stimulates the eye much as pure yellow light would.

## 2
**Additive mixing** is what happens when lights combine. The light that reaches your eye is the sum of the lights. Red, green and blue lights are the usual primaries because they stimulate our three kinds of cone cell in nearly separate ways ([[colour-vision]]). Equal red, green and blue gives white. Screens and projectors work this way. In a digital file a colour is three numbers, each from 0 to 255, for red, green and blue ([[images]]).

**Subtractive mixing** is what happens when pigments, dyes or filters combine. A pigment takes some wavelengths out of white light and sends the rest to your eye. Mixing pigments means more wavelengths get removed. The printer's primaries are **cyan, magenta and yellow**, each of which removes one third of the spectrum (red, green and blue respectively). Printers add black ink as a fourth, giving CMYK, partly because the three inks never make a deep black.

| | Additive (light) | Subtractive (paint, ink) |
|---|---|---|
| Starts from | Black | White |
| Primaries | Red, green, blue | Cyan, magenta, yellow |
| Adding more | Lighter | Darker |
| Equal primaries make | White | Dark brown or grey |
| Used in | Screens, stage lights | Painting, printing, dyeing |

**How to think about it.** Colour mixing is a story about wavelengths in, wavelengths out. Paints are filters. Screens are sources. Both end up as three signals in the eye, which is why the same eye can be fooled by either method. Painters then use the idea to decide *which* tubes to buy and how to combine them, and [[colour-harmony]] builds on that to ask which mixes sit well together.

?? Which pair of mixing types has the primaries cyan, magenta and yellow?
- Additive mixing of light
- *Subtractive mixing of inks and filters
- Both of them
- Neither of them
>> Cyan, magenta and yellow are the subtractive primaries; red, green and blue are the additive ones.

## 3
**By hand: mixing in both directions.** Write each colour as three numbers for how much red, green and blue light it passes or reflects (1 means all, 0 means none).

**Subtractive, using ideal filters.** White light is $(1, 1, 1)$. A cyan filter passes green and blue and blocks red: $(0, 1, 1)$. A yellow filter passes red and green and blocks blue: $(1, 1, 0)$. Stack them. Each channel multiplies:

$$(0,1,1) \times (1,1,0) = (0\cdot 1,\ 1\cdot 1,\ 1\cdot 0) = (0,1,0)$$

Only green survives. Cyan plus yellow gives green. Now yellow with magenta $(1,0,1)$ gives $(1,0,0)$, red. And cyan with magenta gives $(0,0,1)$, blue. All three together give $(0,0,0)$, black.

**Subtractive with a real-looking pair.** Real paints reflect a little of everything. Take invented but plausible numbers. A blue paint reflects $(0.05, 0.35, 0.70)$ of red, green and blue light. A yellow paint reflects $(0.80, 0.80, 0.05)$. A rough rule is to multiply, channel by channel:

$$(0.05\times0.80,\ 0.35\times0.80,\ 0.70\times0.05) = (0.04,\ 0.28,\ 0.035)$$

The green channel is by far the largest, so the mix looks green, but it is dark: the best channel only reflects 28%. Multiplying is the right idea but a crude one for real paints, because light scatters inside the paint layer and the true answer depends on wavelength by wavelength details (see depth 4). If you instead take the square root of each product, $\sqrt{0.05\times0.80}$ and so on, you get $(0.20, 0.53, 0.19)$, a livelier green. Real mixes can fall on either side of both crude models, depending on the pigments, so the only reliable test is to mix the paints and look.

**Additive.** Blue light $(0,0,1)$ plus yellow light $(1,1,0)$:

$$(0,0,1) + (1,1,0) = (1,1,1)$$

That is white. Blue and yellow *lights* are complementary and cancel to a neutral. If you blend blue and yellow on a screen by simple averaging, you get $(0.5, 0.5, 0.5)$, a mid grey, not green. A graphics program that averages the stored numbers directly will get 128 for each; one that averages the light intensity first gets about 188, a lighter grey. Neither is green.

?? What colour results from stacking ideal cyan $(0,1,1)$ and yellow $(1,1,0)$ filters?
- Red
- White
- *Green
- Blue
>> Multiplying channel by channel leaves only the green channel at 1, so the result is green.

## 4
**Under the hood (specialist).**

**Why three primaries.** Normal colour vision has three cone types, so a colour as the eye registers it is three numbers ([[colour-vision]]). Colour-matching experiments in the late 1920s (W. David Wright and John Guild) fed into the CIE 1931 standard observer, which gives a way to compute those three numbers from any spectrum. Any three lights make a gamut: a triangle in the standard chromaticity diagram. No real three lights can span the whole diagram, because to match the most saturated spectral colours one would need a negative amount of one primary. This is why the sRGB triangle misses some saturated greens and cyans.

**Pigments are more complicated than filters.** A pigment layer both absorbs and scatters light. The Kubelka and Munk model (1931) describes an opaque layer by an absorption coefficient $K$ and a scattering coefficient $S$ at each wavelength, with reflectance $R_\infty$ given by

$$\frac{K}{S} = \frac{(1 - R_\infty)^2}{2R_\infty}$$

The useful property is that $K/S$, wavelength by wavelength, mixes in a nearly linear way with the concentrations of the pigments, which is not true of the reflectance itself. This is why a painter's "blue plus yellow" cannot be guessed by averaging two reflectance curves. A printed halftone adds another layer of complexity: small dots of ink partly overlap, and light scatters in the paper, so the result is neither a pure addition nor a pure subtraction (Neugebauer's equations, 1937, are the classic model for the first part).

**Gamut and matching.**

| Issue | Cause | Typical remedy |
|---|---|---|
| Printed colours look duller than the screen | Screen gamut can be wider than CMYK in some regions | Soft-proofing with ICC colour profiles |
| Two colours match in one light, not another (metamerism) | Different spectra give the same cone signals only under some lights | View under standard light, such as D50 |
| "Blue plus yellow" on a screen is grey | Averaging in a non-physical space | Mix in a pigment model |

Digital painting programs have started to model pigments: the Mixbox method of Sochorová and Jamriška (2021) mixes digital colours so that blue and yellow give green as a painter would expect.

**Where AI meets it.** Most image models handle colour as three RGB numbers per pixel ([[images]]) and the maths of those numbers is the additive, screen kind. Averaging two images, interpolating between them or training with a loss measured in raw RGB therefore mixes them like lights, not like paint, which is one reason naive blending of two images can look muddy or grey. Pictures made by a [[diffusion]] model or other [[generative]] system are still shown on screens using additive mixing and printed with subtractive mixing, so the colour-managed step between them is ordinary engineering, not AI. The analogy to avoid: the numbers inside a network are not "mixed paint". They are just numbers.

?? Why can no three real light sources reproduce every visible colour?
- Because the eye has four cones.
- Because screens are too dim.
- *Matching the most saturated colours would need a negative amount of one primary.
- Because printers use black ink.
>> The gamut of any three lights is a triangle in the chromaticity diagram, and it cannot reach the whole horseshoe of visible colours.

## 5
**What is still hard.**

**Matching screen to paper.** Even with colour profiles, a printed page and a screen differ in gamut, in brightness range and in how the surroundings light them. Colour-managed workflows reduce the gap but do not close it, and the match depends on the viewing light.

**Landmark works.**

- Maxwell's work of the 1850s and 1860s on colour mixing and his 1861 demonstration made the three-colour idea concrete.
- Kubelka and Munk (1931) gave the basic theory for predicting how pigments mix.
- Sochorová and Jamriška (2021) showed a practical way to give digital painting a pigment-like blend.

**Open questions.** Individual differences matter: some people have more than three kinds of cone, or fewer, and what looks like a match to one person may not to another. For AI, the open practical question is how to make generated and edited images respect physical colour: models trained on pictures that were already compressed and tone-mapped learn those habits, and the numbers do not carry light levels or paint. Whether networks that produce pictures should work in a pigment-like space is a matter of design choice and taste, not settled science.

?? Which model describes how absorption and scattering coefficients let pigments be mixed predictably?
- The Neugebauer equations only.
- The CIE 1931 chromaticity diagram.
- *The Kubelka-Munk model.
- Young's three-colour model.
>> Kubelka and Munk (1931) described a pigment layer by absorption and scattering, and $K/S$ mixes roughly linearly with concentration.

@@ colour-harmony
say: Artists choose colours that sit together well, such as neighbours on the colour wheel or opposites that make each other stand out, and warm and cool colours change the mood.
mixup: A harmony scheme is a starting recipe, not a guarantee. Proportion, tone and the surrounding colours matter as much as the choice of hues, and what feels harmonious varies between people and cultures.
real: In the 1820s and 1830s the French chemist Michel Eugène Chevreul directed dyeing at the Gobelins manufactory in Paris. Customers complained about the dyes, but he found that part of the problem lay in how neighbouring colours changed each other's look. His 1839 book on the law of simultaneous contrast of colours laid out the effect and influenced later painters, including the Impressionists and Post-Impressionists.

## 1
Put a grey square on a yellow page and it seems to lean blue. Put the very same grey on a blue page and it seems to lean yellow. Nothing in the grey has changed. Your eye pushes each colour away from its neighbour.

That is why a colour on its own tells you little. It is the company it keeps that decides how it looks. Colours that sit next to each other on a colour wheel, like orange and yellow, feel like a family: calm and easy. Colours that sit opposite each other, like blue and orange, make each other glow when put side by side. And reds, oranges and yellows feel warm, like fire, while blues and greens feel cool, like water.

Artists use these relationships on purpose. A bedroom in soft blues and greens can feel quiet. A poster in red and green of the same strength can feel loud. This is **colour harmony**: choosing colours whose relationships fit what you want people to feel.

?? What do you notice when a grey patch is placed on a bright yellow background?
- It becomes yellow.
- *It looks slightly bluish, because the eye exaggerates the difference from the surroundings.
- It disappears.
- It looks the same, since the grey has not changed.
>> This is simultaneous contrast: a colour appears to shift away from the colour next to it.

## 2
A **colour scheme** is a set of colours chosen for how they relate on the wheel. Over centuries, teachers have named a few reliable ones.

- **Monochromatic**: one hue in many tones. Quiet and unified.
- **Analogous**: hues that are neighbours, such as yellow, yellow-green and green. Smooth and natural.
- **Complementary**: opposites, such as blue and orange. High energy, because each makes the other look stronger.
- **Split-complementary**: one hue plus the two either side of its opposite. Lively but less harsh.
- **Triadic**: three hues evenly spaced around the wheel. Bold and balanced.

**Warm and cool.** Reds, oranges and yellows are called warm, blues and greens cool. Warm colours tend to seem to come forward, and cool ones to recede, which is useful for suggesting depth. Temperature is relative: a green that is cool next to orange may look warm next to blue.

**What matters besides hue.** *Tone* (how light or dark) often matters more than hue. Two colours of equal lightness can seem to shimmer where they meet. *Saturation* (how strong) sets the mood: muted colours feel quiet, saturated ones loud. *Proportion* matters most of all. A widely used rule of thumb gives one colour about 60% of the area, a second about 30% and an accent about 10%.

**What it is not.** It is not a set of laws. Harmony rules come from teachers' habits and some perception research, and great painters often break them.

**How to think about it.** Colour in a picture is always a comparison. The eye and brain constantly compare each patch with the others around it ([[colour-vision]]), so a scheme is a plan for those comparisons. This builds directly on knowing how colours are made ([[colour-mixing]]), since you cannot place a complement if you do not know how a hue sits on the wheel. And it feeds the next layer: a designer picking brand colours ([[graphic-design]]) or the colour habits of a whole art movement ([[art-movements-style]]).

?? Which scheme uses hues that are neighbours on the colour wheel?
- Complementary
- Triadic
- *Analogous
- Split-complementary
>> Analogous colours sit next to each other on the wheel, so they blend smoothly.

## 3
**By hand: building schemes from a wheel.** Place twelve hues around a circle, 30 degrees apart. Use the screen-style wheel where red is at 0, yellow at 60, green at 120, cyan at 180, blue at 240 and magenta at 300 degrees. Choose a starting hue of 30 degrees, an orange.

| Scheme | Rule | Hues (degrees) |
|---|---|---|
| Complementary | add 180 | 30 and 210 |
| Analogous | add and subtract 30 | 0, 30, 60 |
| Split-complementary | 30, then 180 plus and minus 30 | 30, 180, 240 |
| Triadic | add 120 and 240 | 30, 150, 270 |

At full saturation and middle lightness, 30 degrees is about the RGB colour $(255, 128, 0)$, a bright orange, and 210 degrees is about $(0, 128, 255)$, a bright azure blue. These two are close to opposites on a screen wheel. Notice the caution here. On the painter's red-yellow-blue wheel, the opposite of orange is a *blue* but not quite this one; different wheels give slightly different complements, and the mixing of two true complements as paints gives a neutral grey-brown, which painters use on purpose to make shadows and greys.

**Proportion exercise.** Take a strip 1,000 pixels wide. Fill 600 pixels with a pale neutral, 300 with the orange, and 100 with the azure. The azure accent now looks small but sharp. Reverse the proportions (600 azure, 100 neutral, 300 orange) and the strip becomes loud and tiring. The hues are the same. Only the amounts changed.

?? On the screen-style wheel described, what is the complement of the 30-degree orange?
- 120 degrees
- *210 degrees
- 60 degrees
- 300 degrees
>> The complement lies half-way round the circle, so you add 180 degrees to 30 and get 210.

## 4
**Under the hood (specialist).**

**Where the wheel came from.** Isaac Newton arranged the spectral colours in a circle in *Opticks* (1704), joining the ends of the spectrum. Goethe's *Theory of Colours* (1810) argued for a different, more perceptual account, in which experiences such as afterimages and coloured shadows were central. Chevreul (1839) described simultaneous contrast, and the idea that colours seen in succession also push each other. Johannes Itten's *The Art of Color* (German 1961, from teaching at the Bauhaus) set out seven kinds of contrast, including hue, light-dark, cold-warm and complementary, and remains hugely influential in art schools. Josef Albers's *Interaction of Color* (1963) turned the same phenomena into exercises: show how one colour can look like two, and two like one.

**Why contrast happens.** The visual system compares signals across neighbouring regions, through opponent channels (red against green, blue against yellow, light against dark) and lateral inhibition in the retina and brain ([[colour-vision]], [[perceptual-illusions]]). A grey patch on yellow is "less yellow than its surroundings", so it is read as bluish.

**What the research says about preference.** Studies of liking for colour show some regularities: people on average like blue more than yellow-green, and like colours more when the associated objects are liked. Palmer and Schloss (2010) found that average liking for a colour was predicted well by how much people liked the objects they associated with it, an account called the ecological valence theory. Cross-cultural work on colour naming (Berlin and Kay, 1969) found regular patterns in how languages carve up the colours, a claim debated ever since.

**Where AI meets it.** Palette suggestion tools frequently work by taking a photograph and picking its main colours with a clustering method such as [[k-means]] on pixel values ([[clustering]], [[images]]), so that a scheme borrowed from a photograph carries the harmony of the scene. That is real and simple. The loose part is the claim that a machine "knows" what looks good: such tools mostly pick frequent colours, and any judgement of beauty comes from the data or rules put in. Recommendation systems trained on human ratings of palettes learn the average taste of the raters, which may not fit another culture or person.

?? According to Palmer and Schloss (2010), what best predicted how much people liked a colour?
- Its position on the colour wheel.
- Its wavelength.
- *How much they liked the objects they associated with that colour.
- Its brightness on a screen.
>> Their ecological valence theory ties colour preference to the average liking for associated objects.

## 5
**What is still open.**

**Is harmony real, or learned?** Studies suggest some preferences, such as liking saturated blue, are widespread, but they vary with age, culture and fashion. A "good" palette in one decade can look dated in the next. Claims that particular combinations have a fixed emotional effect (red means danger, blue means trust) are weaker than popular design advice suggests, and many studies of colour and mood have small effects or have not replicated well.

**Landmark works.**

- Chevreul, *De la loi du contraste simultané des couleurs* (1839), systematised contrast effects for dyers and painters.
- Albers, *Interaction of Color* (1963), taught colour as relationship through exercises in paper.
- Palmer and Schloss (2010) proposed that colour preference follows the valence of the things the colours remind us of.

**With AI.** Generated images and AI colour suggestions are now everyday tools. Open problems include whether models trained on the internet's pictures reproduce one culture's idea of harmony, how to let users steer a model with a palette reliably, and whether harmony could be learned from data in a way that adapts to a person or a place. The honest position is that harmony is part perception and part convention. Any tool that claims to compute the "best" palette is encoding someone's taste.

?? Why should designers be cautious about "red means danger, blue means trust" type claims?
- Because colours have no effect on people at all.
- *Because many colour-and-mood effects are small, vary by culture and context, and have not always replicated.
- Because only warm colours affect mood.
- Because computers cannot show these colours.
>> Evidence for fixed colour meanings is weaker than popular advice suggests, and tastes vary.

@@ linear-perspective
say: Perspective is a set of drawing rules, based on lines that meet at a vanishing point, that make a flat page look deep.
mixup: Perspective is not "how things really look" in any neutral way. It is one particular projection, a very good match for a single fixed eye or a camera, and other cultures and many modern painters have used different systems on purpose.
real: The architect Filippo Brunelleschi is reported to have painted the Florence Baptistery as seen from the doorway of the cathedral, and to have had viewers look through a small hole in the panel at its reflection in a mirror, so that painted and real building could be compared. The date is uncertain (estimates run from the 1400s to about 1425). The account comes from a biography written decades after his death, the panel is lost, and historians dispute the details. In 1435 Leon Battista Alberti wrote On Painting, the first surviving written account of a method for constructing a picture in perspective.

## 1
Stand on a long, straight road and look down it. The two edges seem to come closer and closer until they meet at one spot far away, though you know they stay the same distance apart. Telegraph poles of the same height look smaller and smaller. The ones far away are tiny.

To draw this, you do not need to be good at copying. You need a few rules. Draw a horizontal line across your page, the height of your eyes: the **horizon**. Pick a point on it where the road disappears: the **vanishing point**. Draw the road edges as straight lines running to that point, and put each pole's top and bottom on lines that also run to that point. The poles shrink as they must.

That is **linear perspective**. It turns the way light travels in straight lines into a recipe on paper, so that a flat sheet looks like a window onto a deep scene.

?? Where do the edges of a straight road meet in a perspective drawing?
- At the corner of the page.
- *At the vanishing point on the horizon.
- At the bottom of the picture.
- They never meet.
>> Parallel lines going away from you are drawn to meet at a vanishing point on the eye-level horizon.

## 2
**Linear perspective** is a system for drawing a three-dimensional scene on a flat surface so that it matches what a single eye, held still, would see through a window. It rests on one fact: light travels in straight lines from each point of the scene to the eye ([[optics-lenses]]). A cut across all those lines, the picture plane, gives the image.

**The core rules.**

- **Horizon line**: the height of the viewer's eyes. Everything at that height sits on this line, however far away.
- **Vanishing point**: the point where lines that are parallel in the world and run away from you appear to meet.
- **Foreshortening**: equal lengths shrink with distance, and surfaces turned away from you look squashed.
- **Overlap and size**: nearer objects cover farther ones, and equal-sized objects look smaller with distance.

**What it is not.** Perspective is not the only way to show depth. Overlap, shading, haze (distant things look paler and bluer) and texture that gets finer with distance all work without any vanishing points. Many traditions drew without it, for example in Chinese scroll painting or Japanese prints that often use parallel oblique lines. And a photograph is not "automatically right": a wide-angle lens stretches objects near the edge of the frame.

**How to think about it.** Perspective is the picture version of a camera. It builds on the elements of art, especially line and shape ([[elements-of-art]]), and it uses them to suggest form and space. The same arithmetic runs inside video games and film effects, and in the way a phone guesses depth from a photo ([[depth-motion]], [[images]]).

?? If you stand and look straight ahead, where is the horizon line in your view?
- At the bottom of the picture.
- Always in the middle of the sky.
- *At your own eye height, no matter what is far away.
- It depends on how tall the buildings are.
>> The horizon is the line at the viewer's eye level, so it moves with where the eye is.

## 3
**By hand: building a path with real numbers.** Imagine looking along a straight, flat path. Your eye is 1.5 m above the ground. The picture plane is a sheet of glass 10 cm in front of your eye. A point at height $Y$ above your eye, sideways distance $X$ and distance $Z$ ahead lands on the glass at

$$x' = \frac{10\,X}{Z}, \qquad y' = \frac{10\,Y}{Z} \quad(\text{in cm, with } X, Y, Z \text{ in metres}).$$

This follows from similar triangles: the glass is 10 cm away and the point is $Z$ metres away, so every length shrinks by $10/Z$ (with matching units). The ground is 1.5 m below your eye, so $Y = -1.5$.

The edges of the path are 1 m left and right of you ($X = \pm 1$). Mark slabs every metre:

| Distance $Z$ (m) | Edge $x'$ (cm) | Ground $y'$ (cm) | Gap to the previous slab (cm) |
|---|---|---|---|
| 2 | $\pm5.0$ | $-7.50$ | |
| 3 | $\pm3.33$ | $-5.00$ | 2.50 |
| 4 | $\pm2.50$ | $-3.75$ | 1.25 |
| 5 | $\pm2.00$ | $-3.00$ | 0.75 |
| 6 | $\pm1.67$ | $-2.50$ | 0.50 |
| 10 | $\pm1.00$ | $-1.50$ | |
| far away | $\to 0$ | $\to 0$ | |

Equal 1 m slabs are drawn with shrinking gaps: 2.5, 1.25, 0.75, 0.5 cm. The path edges, which run from $(\pm5, -7.5)$ towards $(0, 0)$, are straight lines (check: $x'/y'$ is the same for all points on one edge, here $5/{-7.5}$, $2/{-3}$ and $1/{-1.5}$ are all $-0.667$). The vanishing point is $(0,0)$, on the horizon, and that is where you aim the lines.

**Heights.** Take a 3 m pole standing at $Z = 5$. Its foot is 1.5 m below eye level and its top 1.5 m above, so its image runs from $y' = -3$ to $+3$ cm, 6 cm tall. The same pole at $Z = 10$ is 3 cm tall: twice as far, half the size. Notice also that the horizon line cuts every pole at its middle, because this pole is exactly twice your eye height. A useful trick: any person whose eyes are at your eye height has their eyes on the horizon, however far away they are.

?? Using the table's rule, how tall in the picture is a 3 m pole standing 10 m away, when the picture plane is 10 cm from the eye and the eye is 1.5 m up?
- 6 cm
- 1.5 cm
- *3 cm
- 10 cm
>> Image height is $10 \times 3 / 10 = 3$ cm, because everything shrinks by 10 cm divided by the distance in metres.

## 4
**Under the hood (specialist).**

**The geometry.** Perspective projection with the eye at the origin and the picture plane at distance $d$ sends the point $(X, Y, Z)$ to $(dX/Z, dY/Z)$. In projective geometry, which grew out of the work of Desargues (1639) and later others, this is neatly described with homogeneous coordinates: a point is written $(X, Y, Z, 1)$ and the projection is a $3\times4$ matrix followed by division by the last coordinate. A line with direction $\mathbf{D} = (D_X, D_Y, D_Z)$ with $D_Z \ne 0$ is imaged as a line that approaches $(dD_X/D_Z,\ dD_Y/D_Z)$ as one goes far along it. So all parallel lines with the same direction share a vanishing point, and that point depends only on the direction. Lines parallel to the picture plane ($D_Z = 0$) have no vanishing point and remain parallel in the picture. Horizontal lines in all directions have vanishing points on one line, the horizon. In the computer vision literature, the vanishing points of three perpendicular directions allow the focal length and the camera orientation to be recovered.

**History.** Brunelleschi's demonstration (early fifteenth century, with the date and details disputed), Alberti's *On Painting* (1435), and Piero della Francesca's treatise on perspective (written in the later fifteenth century) turned it into a method that could be taught. Brook Taylor published a systematic treatment in 1715. Erwin Panofsky's essay *Perspective as Symbolic Form* (1927) argued that perspective is a cultural convention, not a neutral copy of vision, because it assumes a single fixed eye and a flat picture plane. Others reply that the geometry is a correct account of image formation in a pinhole camera, whatever its cultural role. Both can hold: the geometry is exact, but choosing it is a decision.

| System | Parallel lines | Typical use |
|---|---|---|
| Perspective (1, 2, 3 point) | Meet at vanishing points | Realistic scenes, architecture |
| Oblique / isometric | Stay parallel | Technical drawings, games, Asian scroll painting |
| Reverse perspective | Spread apart with distance | Some Byzantine icons |
| Curvilinear | Curved | Fisheye, panoramas |

**Where AI meets it.** The match is concrete in graphics and vision. A game engine applies a projection matrix to every vertex, which is the formula above. Going the other way, a phone in portrait mode estimates how far each pixel is, to blur the background, and learned depth estimators ([[depth-motion]], [[vision]]) use exactly the cues that painters exploit: converging lines, relative size, overlap and haze. Neural methods that rebuild a 3D scene from several photographs, such as NeRF (Mildenhall and colleagues, 2020), render new views by sending rays through the picture plane, which is perspective run backwards. The analogy is loose in one respect: a network does not "know" the rules; it learns statistical regularities of pictures that obey them, so it can fail on drawings that break them.

?? In perspective projection, what happens to lines that run parallel to the picture plane?
- They meet at the horizon.
- They curve.
- *They stay parallel in the picture and have no vanishing point.
- They disappear.
>> When $D_Z = 0$ the direction never recedes, so no finite vanishing point exists and parallels stay parallel.

## 5
**What is still open.**

**Seeing in 3D.** Virtual and augmented reality put images in front of each eye and need depth cues to agree. When the cues conflict (a screen that makes the eyes converge on something near while the lenses focus at a fixed distance), people may feel tired or sick. How best to match depth cues, and how much we rely on perspective compared with stereo vision, motion and our expectations about object sizes, is still researched.

**Landmark works.**

- Alberti, *On Painting* (1435), the earliest surviving written method.
- Panofsky, *Perspective as Symbolic Form* (1927), the best-known argument that perspective is a convention.
- Mildenhall and colleagues (2020), neural radiance fields, showed that a network trained on photographs can render new viewpoints, tying perspective to learning.

?? What argument did Panofsky's 1927 essay make about perspective?
- That it cannot be drawn by hand.
- *That it is a cultural convention and not a neutral copy of vision.
- That it was invented in ancient Egypt.
- That it is only useful for architecture.
>> He argued perspective assumes a fixed eye and a flat plane, so it expresses a particular way of seeing.

@@ composition-balance
say: Composition is how an artist arranges shapes, sizes and contrast inside the frame so the eye knows where to look first and where to go next.
mixup: The rule of thirds and the golden ratio are rules of thumb, not laws. A picture can follow them and still be dull, or break them and work well. Balance means the whole feels settled, not that both halves are equal.
real: In the early 1960s the Russian psychologist Alfred Yarbus recorded where people's eyes went while they looked at Ilya Repin's painting An Unexpected Visitor (his book appeared in Russian in 1965 and in English in 1967). The same viewer, given different questions, such as how old the people were or what the family had been doing, traced very different paths over the picture. Where we look seems to depend on both the picture and what we are trying to find out, though later studies disagree about how reliably the task can be read back from the eye movements.

## 1
Imagine a seesaw. Put a heavy child on one end and the other end shoots up. Put a light child far out on the other end, and it can balance. A picture is a bit like that. Big, dark or bright things feel heavy. Small, pale things feel light. Where you put them decides whether the picture feels steady or about to tip.

Now think of how a photo of a friend can look flat when they are dead centre with sky above and floor below, and alive when they stand a little off to one side, looking towards the empty part. Nothing has been added. The same things have just been arranged so your eye has somewhere to land first, and somewhere to travel to next.

That is **composition**: arranging the parts of a picture on purpose. It is why one photo of a scene feels well made and another, of exactly the same scene, does not.

?? What does composition decide?
- What colours exist in the world.
- *How things are arranged in the frame so the eye is guided.
- The brand of the camera.
- How long the picture took to make.
>> Composition is the arrangement of shapes, sizes, tones and spaces inside the frame.

## 2
**Composition** is the arrangement of the elements of a picture ([[elements-of-art]]) within its frame. Good composition does three jobs. It sets a **focal point** where the eye lands first. It builds a **path** that carries the eye around. And it creates **balance**, so the whole feels settled.

**Tools of the trade.**

- **Focal point and contrast.** The eye goes to the place of greatest difference: the brightest spot, the sharpest edge, the one warm colour among cool ones, the one shape unlike the others.
- **Balance.** *Symmetrical* balance mirrors the halves, which feels formal and calm. *Asymmetrical* balance sets unlike things against each other, for example one big dark shape near the centre against a small bright shape far out.
- **Rule of thirds.** Divide the frame into three equal strips each way, and place key things on the lines or where they cross. Cameras can show this as a grid.
- **Leading lines.** Roads, fences and rivers point the eye, drawing on how we group things ([[gestalt-grouping]]).
- **Framing, space and cropping.** A subject looking or moving towards the frame's open side feels natural. Empty space gives room to breathe.
- **Rhythm and repetition** carry the eye across the picture ([[visual-pattern]]).

**What it is not.** It is not a formula that produces beauty. The rule of thirds is a way to avoid the common mistake of putting everything in the middle, and plenty of excellent pictures are centred.

**How to think about it.** Think of attention as a budget. A frame has a limited amount of it. Every element you add spends some. Composition is deciding where to spend. It rests on elements such as tone and shape, and it is the thing that architects ([[architecture-art]]) and film-makers ([[cinematography]]) do in three dimensions and in time.

?? Where does the eye usually go first in a picture?
- To the exact centre.
- To the largest empty area.
- *To the point of greatest contrast or difference.
- To the bottom left corner.
>> Strong contrast in tone, colour, sharpness or shape draws the eye first.

## 3
**By hand: thirds and balance with numbers.**

**Thirds.** A standard 35 mm frame is 36 mm wide and 24 mm tall (a 3:2 shape). The thirds lines are at 12 mm and 24 mm across, and 8 mm and 16 mm down. The four "power points" where they cross are

$$(12, 8),\ (24, 8),\ (12, 16),\ (24, 16)\ \text{mm.}$$

Compare the **golden ratio**, about 0.618 of the width: $36 \times 0.618 \approx 22.2$ mm, so a golden line would sit at 22.2 mm from one edge, or 13.8 mm from the other. That is close to the thirds line at 12 mm, which is why the two are often said to be near neighbours. Stop and look at that: the difference is under 2 mm on a frame 36 mm wide. For most purposes a picture cannot tell them apart, so neither rule deserves much faith as a magic number.

**Balance as a seesaw.** Give each object a visual weight equal to its area times a boost for contrast, and treat the picture as a seesaw whose pivot is the centre line. Let distances to the right be positive, and the frame be 20 units wide (from $-10$ to $+10$).

| Object | Area | Boost | Weight | Position $x$ | Weight $\times\,x$ |
|---|---|---|---|---|---|
| Dark tree | 8 | 1 | 8 | $-3$ | $-24$ |
| Grey house | 6 | 1 | 6 | $+2$ | $+12$ |
| Small white bird | 1 | 3 | 3 | $+4$ | $+12$ |
| **Total** | | | 17 | | **0** |

The sum of weight times position is $-24 + 12 + 12 = 0$, so the picture is balanced. Now move the bird to $x = +1$: the total is $-24 + 12 + 3 = -9$, so the picture is left-heavy. Move the bird out to $x = +8$: total $-24+12+24 = +12$, and the right side wins. A balanced layout is one where the sum is close to zero. The method is crude (real visual weight depends on many things, including where people look and what they find interesting), but it explains why a tiny bright shape can offset a large dark one.

?? In the table, where should the bird be to give a total of exactly zero if the tree and the house stay put?
- $x=+1$
- *$x=+4$
- $x=+8$
- $x=-4$
>> The bird's weight 3 times $x$ must equal $+12$ to cancel $-24 + 12$, so $x=+4$.

## 4
**Under the hood (specialist).**

**Origins of the rules.** The rule of thirds was set down in English by John Thomas Smith in *Remarks on Rural Scenery* (1797), which cited the painter Joshua Reynolds as showing the idea that a division in thirds is better than in halves. The golden ratio $\varphi=(1+\sqrt5)/2\approx1.618$ has been widely linked to art, but evidence that painters used it deliberately is thin for most works, and many such claims come from measuring a canvas or a face after the event with a flexible choice of what to measure. Treat such claims with caution.

**How people actually look.** Eye-movement research shows the eye jumps (saccades) between pauses (fixations), a few times a second. Viewers are drawn to faces and people, text, high-contrast regions and things that are bright, and, in photographs, to the centre of the frame (a well-known "centre bias"). Yarbus (1967) reported that the task changes the path, and later work agrees that the task matters, though attempts to predict the task from eye movements alone have had mixed results. So *attention* is the product of the image *and* the viewer's goal, which is why composition can guide but not control.

| Tool | What it predicts | Limit |
|---|---|---|
| Rule of thirds | Where to place subjects | Just a convention; many exceptions |
| Golden ratio | A pleasing proportion | Evidence of preference is weak |
| Visual weight | Whether a layout feels balanced | Hard to measure; depends on content |
| Saliency map | Where eyes land first | Task and viewer matter |

**Where AI meets it.** There is a real, specific link: *saliency models* are networks trained on eye-tracking data to predict where people look ([[saliency]] covers a related idea in model explanation, not the same thing). Auto-crop tools use such predictions to choose thumbnails. In 2020 users noticed that a social network's automatic crop seemed to prefer some faces over others, and the company later reported its own findings and moved away from that cropping method. The case shows a real problem: a model trained on average attention reproduces the average viewer's habits and any biases in the data ([[fairness]], [[data-bias]]). The analogy to avoid is "the model understands beauty": it predicts where people look, which is related to, but not the same as, whether a picture is good.

?? What did Yarbus's work, published in English in 1967, report about how people look at a picture?
- That everyone looks at the same place first.
- That the eye does not move.
- *That the question the viewer is trying to answer changes the path of their eye.
- That people only look at faces.
>> The same picture produced different scan paths when viewers were given different tasks.

## 5
**What is still argued over.**

**Landmark works.**

- Smith (1797) gave the rule of thirds its name in print.
- Arnheim (1954) is the standard account of balance and visual forces.
- Yarbus (1967), the English edition of his book *Eye Movements and Vision*, reported that gaze depends on the viewer's task, a finding that later studies have supported in part and questioned in part.

**With AI.** Open questions include whether models can be steered to compose pictures in a deliberately unusual way, how to measure "good composition" without asking many people, and whether human taste in composition is stable over time. We know that composition guides attention but not how strongly. What would settle it: large, well-controlled studies across ages and cultures, comparing predicted and actual gaze and judgements of quality.

?? Why should we be cautious about claims that famous paintings use the golden ratio?
- Because the ratio is not a real number.
- *Because many such claims depend on flexible choices of what to measure, and evidence of deliberate use is thin.
- Because painters never use proportions.
- Because it only works in photographs.
>> Measuring a picture after the fact lets you find the ratio almost anywhere, so it is weak evidence of intent.

@@ visual-pattern
say: Artists and designers build surfaces from a unit that repeats, flips or turns, as in tiles, textiles and carpets, and mathematicians can list every way this can be done.
mixup: A pattern is not just "lots of the same thing". Mathematically it is defined by its symmetries, the moves that leave it looking unchanged, and there are exactly 17 kinds of flat repeating pattern, not infinitely many.
real: In 1891 the Russian crystallographer Evgraf Fedorov proved that there are exactly 17 ways a pattern can repeat across a flat plane, and the German mathematician Arthur Schoenflies reached the same result independently the same year. George Pólya rediscovered it in 1924 and drew examples, and the Dutch artist M. C. Escher, who had studied the Moorish tilings of the Alhambra in Spain, made use of such schemes in his own prints.

## 1
Think of a sheet of wrapping paper, a brick wall, or a tiled bathroom floor. Cover a small piece of it with your hand and you could draw the rest, because the same bit repeats. That small bit is the **motif**. Pattern is what happens when you copy it again and again, side by side.

But copying can be done in different ways. You can slide the motif along, like beads on a string. You can flip it, like the two wings of a butterfly. You can turn it, like the four arms of a pinwheel. Mix those three moves (slide, flip, turn) and you get every pattern you have seen on a carpet, a curtain or a tile floor.

Why do we like them? Repeating things are easy for the mind to take in: once you spot the rule, the rest costs nothing. Some patterns also play with it, hiding the repeat so that your eye searches.

Mathematicians found that although there seem to be endless patterns, there are only a small number of *kinds*. That is the surprise in this idea.

?? What three simple moves build most repeating patterns?
- Cut, paste and fold.
- *Slide, flip and turn.
- Stretch, melt and freeze.
- Add, subtract and divide.
>> Translating, reflecting and rotating a motif generates tilings and borders.

## 2
A **pattern** in the sense of design is a unit, the **motif**, repeated according to rules. The rules are **symmetries**: moves that carry the pattern onto itself. There are four basic kinds.

- **Translation**: slide the motif along. Every repeating pattern has this.
- **Reflection**: flip it across a mirror line.
- **Rotation**: turn it about a point, by a half-turn (180 degrees) or a third, quarter or sixth of a full turn.
- **Glide reflection**: slide and flip in one move, which gives the footprints-in-snow look.

Three families follow.

- **Border (frieze) patterns** repeat in one direction only, like a decorative edge. There are exactly **7** kinds.
- **Wallpaper patterns** repeat in two directions across a plane. There are exactly **17** kinds.
- **Not repeating at all**: patterns that never repeat exactly can still be orderly, such as the Penrose tilings of the 1970s, which use two shapes to cover the plane without a translation repeat.

**What it is not.** Pattern is not only decoration. The same ideas describe crystals, honeycombs and the arrangement of seeds in a flower. Nor is "symmetry" the same as "boring": many beautiful patterns break the symmetry a little, in colour or detail, to hold your interest.

**How to think about it.** A pattern is a repeated unit plus a list of moves. A pattern is built from the basic marks and shapes of art ([[elements-of-art]]), and the mind sees repeated units as a group because it groups like things ([[gestalt-grouping]]). The mathematics of the moves is a branch of [[groups]]: the set of symmetries of a pattern is a group, and that is why a complete list can be proved. Artists and designers use that list as a menu, and software repeats a motif on request.

?? How many kinds of flat wallpaper pattern are there, mathematically?
- 3
- 7
- *17
- Infinitely many
>> Fedorov (1891) proved that exactly 17 symmetry types are possible in a plane repeating pattern.

## 3
**By hand: two exercises.**

**Exercise 1: why only certain turns are allowed.** Take a repeating pattern. Its translations form a grid (a lattice). Could such a pattern have a *five-fold* rotation, a turn of 72 degrees that maps it onto itself? Here is the argument.

Choose two shortest translation vectors as a basis. A rotation that preserves the pattern must send the lattice to itself, so in this basis its matrix has whole-number entries. The trace (the sum of the diagonal entries) of the matrix is then a whole number. But the trace of a rotation by angle $\theta$ is $2\cos\theta$, whatever basis you use, since it does not change with the choice of basis. So $2\cos\theta$ must be an integer.

| Turn | $\theta$ | $2\cos\theta$ | Allowed? |
|---|---|---|---|
| Full turn | 360 degrees | 2 | yes |
| Half | 180 degrees | $-2$ | yes |
| Third | 120 degrees | $-1$ | yes |
| Quarter | 90 degrees | 0 | yes |
| Sixth | 60 degrees | 1 | yes |
| Fifth | 72 degrees | 0.618 | **no** |
| Eighth | 45 degrees | 1.414 | **no** |

So only 2-, 3-, 4- and 6-fold rotations can occur in a repeating pattern. This is the **crystallographic restriction**. It is why you can tile a floor with squares, triangles and hexagons but not with regular pentagons.

**Exercise 2: sort borders using letters.** A row of identical letters is a border pattern. Test each for the moves it allows.

| Row | Slide | Vertical mirror | Horizontal mirror | Half-turn | Glide | Name for the pattern |
|---|---|---|---|---|---|---|
| L L L L | yes | no | no | no | no | hop (slide only) |
| N N N N | yes | no | no | yes | no | spinning hop |
| A A A A | yes | yes | no | no | no | sidle |
| D D D D | yes | no | yes | no | no | jump |
| b p b p | yes | no | no | no | yes | step |
| H H H H | yes | yes | yes | yes | no | spinning jump |

Those are six of the seven. The seventh, the *spinning sidle*, combines vertical mirrors and half-turns without a horizontal mirror, and needs a longer unit to draw. Check the 'step': the second letter is the first flipped about a horizontal line, and it sits half a period along, so the move is a glide.

?? Why can a repeating floor pattern not contain five-fold rotation symmetry?
- Because five is an odd number.
- *Because a rotation preserving a lattice must have $2\cos\theta$ an integer, and 72 degrees gives 0.618.
- Because pentagons are too large.
- Because floors are always rectangular.
>> The trace of a lattice-preserving rotation is a whole number, which only 60, 90, 120, 180 and 360 degrees satisfy.

## 4
**Under the hood (specialist).**

**The classification.** The symmetries of a pattern, the isometries of the plane that map it onto itself, form a group ([[groups]]). For a pattern with translations in two independent directions, this is a *wallpaper group* (also called a plane crystallographic group). The theorem, proved by Fedorov and by Schoenflies in 1891 and again by Pólya (1924), is that up to a natural equivalence (affine conjugacy), there are exactly 17 such groups. In the standard notation they have names such as p1, p2, pmm, p4m and p6m. The proof first restricts rotations to order 1, 2, 3, 4 or 6 (the crystallographic restriction above), then lists the possible combinations with reflections and glide reflections for each of the five lattice shapes (oblique, rectangular, centred rectangular, square, hexagonal). In three dimensions the corresponding list has 230 space groups (Fedorov and Schoenflies again, 1891), and in the frieze case it is 7.

**Aperiodic order.** A tiling is *aperiodic* if it has no translation symmetry. A set of tiles is *aperiodic* if it only tiles the plane without any repeat. Berger (1966) found a first such set, which used over 20,000 tiles. Penrose found a set of six in 1974 and had reduced it to two shapes by 1977. After decades of searching, a single shape, the "hat" (an *einstein*, from the German for one stone), was reported in 2023 by David Smith, Joseph Samuel Myers, Craig Kaplan and Chaim Goodman-Strauss, with a proof that it tiles only aperiodically. In 2007 Peter Lu and Paul Steinhardt argued that some medieval Islamic girih tilings, for example at the Darb-i Imam shrine in Isfahan (1453), approach a quasicrystalline structure; that claim has been debated by other scholars.

**Where AI meets it.** The link is specific: *translation equivariance*. A convolutional network ([[convolution]], [[vision]]) applies the same small filter at every position, so shifting the input shifts the output. That is a symmetry built in, and it is why such networks can recognise a repeated motif wherever it sits, much as a pattern is the same everywhere along its grid. Cohen and Welling (2016) extended this to networks that respect rotations and reflections as well, groups beyond translation. The loose part: a pattern as designers use it is a definite regular arrangement, while a network's built-in symmetry is only an assumption about the data, and real photographs are not exactly repeating.

?? What does the crystallographic restriction say?
- Patterns must be black and white.
- Only squares can tile a plane.
- *A plane repeating pattern can only have 2-, 3-, 4- or 6-fold rotational symmetry.
- A pattern must contain 17 motifs.
>> Lattice symmetry forces $2\cos\theta$ to be an integer, which leaves those four orders.

## 5
**What is still open.**

**Aperiodic order and beyond.** The 2023 hat tile settled whether a single shape can force non-repeating tiling in the plane, and a closely related shape followed soon after. New questions concern which other aperiodic tile sets exist, how they relate to quasicrystals found in metal alloys (the discovery of which by Dan Shechtman in 1982 was first met with scepticism and later earned a Nobel Prize in 2011), and how to design physical materials from such tilings.

**Landmark works.**

- Fedorov (1891) and Schoenflies (1891), the 17 plane groups.
- Pólya (1924), who reintroduced the result to a wide audience and gave the standard pictures.
- Grünbaum and Shephard, *Tilings and Patterns* (1987), the large reference on the mathematics of tilings.

?? Who showed in 1982 that a metal alloy can have a quasi-crystalline, non-repeating order, winning a Nobel Prize in 2011?
- Roger Penrose
- Evgraf Fedorov
- *Dan Shechtman
- George Pólya
>> Shechtman's observation of five-fold diffraction symmetry in an alloy opened the study of quasicrystals.

@@ art-media-techniques
say: Each material, from charcoal and watercolour to clay and printing blocks, behaves differently, and learning its limits is part of making the work.
mixup: A medium is not a neutral container for an idea. Its behaviour, such as whether paint can be lightened, whether a line can be undone, or whether a print comes out reversed, shapes what the artist can do and therefore what the work says.
real: In 1841 the American portrait painter John Goffe Rand patented a collapsible tin tube for paint. Before this, painters had stored colour in pig's bladders or ground it themselves. The tube made oil paint portable and is often credited as one of the practical changes that let painters, including the Impressionists a generation later, work outdoors.

## 1
Give a child a crayon, a lump of clay and a pot of runny paint. Each one says something different. The crayon makes a line and stays put. The clay can be pushed and squashed and will hold its shape. The runny paint spreads and runs where it likes, and you cannot easily take it back.

These are not minor details. They decide what you can make. With clay you build forms you can walk around. With pencil you build tones slowly, line by line. With watercolour, you work from light to dark because the white of the paper is the lightest light you have, and once it is covered you cannot get it back.

A good artist learns what each material likes and dislikes, and then works with it. A material is a bit like a musical instrument. A flute and a drum can both play the same tune, but the tune will not sound the same.

?? Why do watercolourists usually paint from light to dark?
- Because dark colours dry faster.
- *Because the white of the paper is the lightest tone, and you cannot easily add it back once covered.
- Because brushes are too small.
- Because light colours are cheaper.
>> Watercolour is transparent, so lights come from untouched paper and mistakes are hard to lighten.

## 2
**Art media** (singular, *medium*) are the materials an artist works in, and **techniques** are the ways of handling them. Every medium has a few key properties.

- **Opacity.** Opaque paints (gouache, most oil and acrylic) can cover what lies beneath. Transparent ones (watercolour, ink washes, glazes) let the layer below show through.
- **Drying and reworking.** Watercolour and ink dry in minutes and are hard to undo. Oil stays workable for days and can be blended. Clay can be reworked until it is fired, then is fixed for good.
- **Mark.** Charcoal is soft and smudges, so it is good for broad tone. Graphite is hard and fine. Pen and ink give crisp lines that cannot be rubbed out.
- **Process.** *Printmaking* makes copies from a block, plate or screen, and the image is often reversed. *Sculpture* may add (clay, wax), subtract (carving stone or wood) or assemble. *Digital paint* simulates all of these and adds layers and undo.

| Medium | Strength | Limit |
|---|---|---|
| Graphite or charcoal | Fast, flexible tone | Smudges, fades if not fixed |
| Watercolour | Luminous transparent washes | Hard to correct |
| Oil | Rich colour, blends well | Slow drying, needs solvents |
| Acrylic | Fast drying, versatile | Colours may shift as they dry |
| Clay | Real 3D form | Shrinks, can crack, needs a kiln |
| Linocut | Bold graphic marks | Cannot easily show fine tone |
| Digital | Undo, layers, copies | Screen colour, no physical object |

**What it is not.** Technique is not the same as skill at imitation. Choosing a hard material, for instance, can be a deliberate decision to make the work look hard-won or spontaneous.

**How to think about it.** Think of a medium as a set of constraints, and of constraints as the shape of the choices. How a material behaves comes from physics and chemistry ([[materials-science]]): how pigment grains scatter light, how a binder dries, how clay loses water. And each material changes how line, tone and texture can be made ([[elements-of-art]]). Later, these choices become the habits of a style ([[art-movements-style]]).

?? Which of these is a transparent medium that lets lower layers show through?
- Gouache
- *Watercolour
- Thick oil impasto
- Opaque acrylic
>> Watercolour is applied in thin transparent washes, so the paper and earlier layers glow through.

## 3
**By hand: two calculations a maker really does.**

**1. Glazing in watercolour.** A glaze is a transparent layer. Light goes through it, reflects off the white paper, and comes back through it. Say one glaze lets 80% of the light through in each direction. Going in and out, the light that gets back is $0.8 \times 0.8 = 0.64$ of what a bare paper would reflect.

| Number of glazes | Light returned |
|---|---|
| 0 | 1.00 |
| 1 | $0.8^2 = 0.64$ |
| 2 | $0.8^4 = 0.41$ |
| 3 | $0.8^6 = 0.26$ |

If the paper itself reflects 90% of the light, three glazes bring it to about $0.9\times0.26 = 0.24$, a deep tone. The numbers show why glazes get dark quickly, and why a watercolourist cannot go lighter without lifting paint off. (This is a simplified model: it ignores surface reflection and scattering inside the paint.)

**2. Shrinkage in clay.** Clay loses water as it dries and shrinks again when fired. Suppose a clay body shrinks a total of 12% from wet to fired (a typical figure, and each clay is different, so potters measure their own). You want a finished vase 20 cm tall. If shrinkage is 12% of the wet size, then

$$\text{wet height} = \frac{20}{1 - 0.12} = \frac{20}{0.88} \approx 22.7\ \text{cm}.$$

A common slip is to multiply by 1.12 instead, which gives 22.4 cm. That would give a fired height of $22.4 \times 0.88 = 19.7$ cm, 3 mm short. To check your clay, make a test tile marked with a 10 cm line, fire it, and measure: a 12% shrinkage gives 8.8 cm.

**3. Printing in reverse.** In a linocut, you carve the image into the block, ink it and press it on paper. The print is a mirror image, so to print the word "ART" the right way round you carve "TRA" in a mirror, with the letters flipped. Test by holding your drawing up to a mirror: that is what to carve.

?? A clay body shrinks 12% of its wet size. How tall must a vase be when wet to fire to 20 cm?
- 22.4 cm
- 20 cm
- *About 22.7 cm
- 17.6 cm
>> Dividing 20 by 0.88 gives 22.7 cm, because the fired size is 88% of the wet size.

## 4
**Under the hood (specialist).**

**Paint is pigment in a binder.** Pigments are insoluble coloured particles. The binder (linseed oil for oil paint, gum arabic for watercolour, an acrylic polymer emulsion for acrylic, egg for tempera) holds them to the surface and sets how it looks and behaves. The same pigment looks different in different binders because the binder's refractive index changes how light scatters. Oil binder makes many pigments look darker and more transparent than the same pigment in a water-based binder. Oil paints dry by oxidation and cross-linking over days to months, not by evaporation, which is why oil painters follow the rule "fat over lean": later layers should contain more oil than earlier ones, or a leaner upper layer may crack as the oilier layer beneath it keeps drying and moving.

**Why some works age badly.** Leonardo's *Last Supper* (about 1495 to 1498) used an experimental technique on a dry wall rather than true fresco, and began to flake within decades. Some pigments are *fugitive* (they fade in light) and others change chemically. Conservation scientists use X-ray fluorescence, infrared reflectography and microscopy to identify pigments without damaging a painting, and to separate original paint from later retouching. Environment matters: light, humidity swings and pollutants.

| Material | Typical failure | Check by |
|---|---|---|
| Watercolour | Muddy colour from overworking | Fewer, cleaner layers |
| Oil | Cracking from wrong layer order | Fat over lean |
| Clay | Cracks from uneven drying or trapped air | Even wall thickness, slow drying |
| Prints | Uneven inking | Test proofs before the edition |

**Where AI meets it.** The links are real but modest. Digital painting programs *simulate* media, modelling how pigment spreads in wet paper or builds up under a brush, and some use machine learning to speed or improve the simulation ([[generative]]). Image generators can imitate the *look* of watercolour or woodcut ([[diffusion]]), but they do so without any of the physical constraints: there is no drying time, no cost to a mistake, no real texture. That is a loose analogy to be careful with, since the constraint is much of what a medium does for the artist. In conservation, image analysis and learned models are used to study crack patterns and to suggest virtual restorations on screen, which do not change the physical work.

?? Why do oil painters follow "fat over lean"?
- Because fat paint is cheaper.
- *Because layers with more oil dry more flexibly, so putting them on top of leaner ones reduces cracking.
- Because lean paint is more brightly coloured.
- Because it makes the paint dry faster.
>> A top layer that dries more slowly and flexibly than the one below is less likely to crack.

## 5
**What is still open.**

**Care and ageing.** Conservators still work to understand how modern materials such as acrylics and plastics age. Some early acrylic and synthetic works from the twentieth century show surface problems that were not expected. The pigment chrome yellow, used by Van Gogh and others, has darkened in some paintings, and studies have worked on why. Questions include how to clean a surface without harming it, how to store digital works as software and formats change, and how far to restore: a decision that is partly ethical, because it is about what the work should look like.

**Landmark works.**

- Rand's tube (1841), a change in practical technology that shaped how painting could be done.
- Rutherford Gettens and George Stout, *Painting Materials* (1942), a long-standing reference on pigments and media for conservators and artists.
- Work through the twentieth century on technical analysis of paintings, such as infrared and X-ray examination, has changed what can be learned about how an artist built up a picture.

**With AI.** Open questions include whether simulated media can feel convincing to a maker, since drawing with a stylus lacks resistance, and whether machine learning can help conservators predict how works will age without being trusted too much. What is unknown is how far digital tools can offer the productive resistance that a physical material gives. Some artists argue that this resistance is the point, and others use the freedom of undo as a feature. Both are positions of taste, not facts.

?? What did Rand's 1841 invention make possible?
- Fast-drying oil paint.
- *Portable, resealable tubes of paint, which helped painters work outdoors.
- The first printing press.
- Permanent pigments.
>> The collapsible tube replaced bladders and hand grinding and made oil paint portable.

@@ photo-exposure
say: The aperture, shutter speed and sensitivity of a camera together decide how bright, sharp and blurred a photograph is.
mixup: Brightness is not controlled by one setting. Aperture, shutter speed and sensitivity can trade against each other to give the same brightness, but each trade changes something else: depth of field, motion blur or noise.
real: Around 1826 or 1827, Nicéphore Niépce made what is usually called the earliest surviving photograph, a view from an upstairs window, on a pewter plate coated with a light-sensitive bitumen. The exposure was very long: the traditional estimate is about eight hours, though a modern recreation of the process suggested several days. By the time Daguerre's process was announced in 1839, exposures were down to minutes, and later to fractions of a second.

## 1
Think of filling a bucket from a tap. You can open the tap wide and fill it in a second. Or you can open it a little and wait a minute. The bucket ends up equally full. A camera works like that: it has to let in just the right amount of light to fill the "bucket", which is the sensor or film.

There are three ways to control it. The **aperture** is the size of the hole the light comes through, like the tap's opening. The **shutter speed** is how long it stays open. The **sensitivity** (called ISO) is how eager the sensor is to respond, like a bucket that needs fewer drops.

The trade matters because each choice changes the picture in its own way. A long open shutter blurs anything that moves. A wide hole makes the background soft. A high sensitivity makes the picture grainy. Learning photography is learning to choose which cost you prefer.

?? What does a longer shutter time do to a fast-moving subject?
- It makes it sharper.
- *It lets it move during the exposure and so blurs it.
- It makes the picture darker.
- It changes its colour.
>> The shutter is open longer, so the moving subject is smeared across the sensor.

## 2
A camera is a lens that focuses light onto a sensor ([[optics-lenses]]). Three settings control the exposure.

- **Aperture** (f-number, such as f/2.8 or f/8): the diameter of the opening in the lens. A *smaller* f-number is a *wider* opening and lets in more light. It also controls **depth of field**: with a wide opening only a thin slice of the scene is sharp and the rest melts into blur. With a narrow opening more is sharp.
- **Shutter speed** (such as 1/1000 s or 1/30 s): how long light reaches the sensor. Fast speeds freeze motion. Slow speeds blur it, which can be a deliberate effect, such as silky water. Hand-held, slow speeds also show shake.
- **ISO**: how much the sensor's signal is amplified. Higher ISO lets you shoot in dim light but adds noise.

**Stops.** Photographers count changes in whole "stops". One stop up *doubles* the light and one stop down halves it. Doubling the shutter time is one stop. Doubling the ISO is one stop. Aperture stops go by multiples of about 1.4 in the f-number (f/2, f/2.8, f/4, f/5.6, f/8) because area depends on the square of the diameter.

**What it is not.** A "correct" exposure is not a fact about the scene. It is a choice: a dark mood or bright high-key picture may look wrong to a meter and right to the photographer. And a digital photograph is not raw reality. The sensor numbers go through processing before you see them ([[images]]).

**How to think about it.** Think of the exposure triangle as one budget of light and three ways to spend it, each with its own side-effect: aperture buys focus depth, shutter buys motion, ISO buys brightness at the cost of noise. Phone cameras make the same choices automatically, usually with a tiny aperture that is fixed or nearly so, and then add steps on top, such as merging several frames. To judge whether a photograph can be trusted, you need to know where such choices enter ([[photo-truth]]).

?? Which change makes the background of a portrait softer?
- A narrower opening (higher f-number)
- *A wider opening (lower f-number)
- A faster shutter only
- A lower ISO only
>> A wider aperture gives a shallower depth of field, so objects away from the focus plane blur.

## 3
**By hand: equal exposures.** The brightness the sensor receives is proportional to the shutter time $t$ divided by $N^2$, where $N$ is the f-number. Photographers combine these into an **exposure value**:

$$\mathrm{EV} = \log_2\frac{N^2}{t}.$$

Settings with the same EV give the same brightness (at the same ISO).

| Aperture | Shutter | $N^2/t$ | EV |
|---|---|---|---|
| f/8 | 1/125 s | $64 \times 125 = 8000$ | 12.97 |
| f/4 | 1/500 s | $16 \times 500 = 8000$ | 12.97 |
| f/16 | 1/30 s | $256 \times 30 = 7680$ | 12.9 |
| f/5.6 | 1/250 s | $31.4\times250 \approx 7840$ | 12.9 |

All are about EV 13: a bright but overcast scene at ISO 100. (The f-numbers on a lens are rounded, which is why the rows differ by a tenth.)

**The "sunny 16" rule.** In bright sun, at f/16 the shutter time is about one over the ISO. At ISO 100 that is 1/100 s (cameras have 1/125): $256\times125 = 32000$, and $\log_2 32000 = 14.97$, so EV 15. It shows how much brighter full sun is than overcast: two stops.

**A decision.** Your meter says f/8 at 1/125 s, ISO 100. You want to freeze a running child, which needs about 1/500 s. That is two stops faster, so you must give two stops back.

- Option A: open the aperture two stops to f/4 (8 to 5.6 is one stop, 5.6 to 4 is the second). Cost: shallower depth of field.
- Option B: raise ISO two stops, 100 to 200 to 400, and keep f/8. Cost: more noise.

**Why noise rises.** A pixel counts photons, and the count varies by chance: if it expects $n$ photons, the typical scatter is $\sqrt n$, so the signal-to-noise ratio is $\sqrt n$. With 10,000 photons that is 100 (1% noise). Halve the light to 5,000 and it is about 71 (1.4%). At 400 photons it is 20 (5%), visibly grainy. Raising ISO does not give the sensor more light; it amplifies what it got, noise included.

?? Starting from f/8 at 1/125 s, which setting gives the same brightness?
- f/16 at 1/125 s
- *f/4 at 1/500 s
- f/4 at 1/125 s
- f/8 at 1/500 s
>> f/4 lets in four times the light of f/8 and 1/500 s is a quarter of the time, so the product is unchanged.

## 4
**Under the hood (specialist).**

**The sensor.** A digital sensor is a grid of photosites that each collect charge in proportion to the light. Colour comes from a mosaic of filters in front of them. The usual one, the Bayer pattern (Bryce Bayer of Kodak, patent 1976), has two green filters for each red and each blue. Software "demosaics" this into three colour values per pixel. A RAW file stores the sensor numbers; a JPEG applies white balance, tone curves and compression ([[images]]).

**Depth of field and diffraction.** Sharpness depends on a trade. Wider openings give thinner focus planes, and narrow openings also blur through diffraction: light spreads as it passes a small hole. The diameter of the central spot (Airy disk) is about $2.44\,\lambda N$. For green light of 550 nm, at f/8 this is $2.44\times0.55\times8 \approx 10.7\ \mu$m, and at f/16 it is about 21.5 $\mu$m. Pixels on current cameras are 3 to 6 $\mu$m across, so small apertures soften fine detail. For this reason, many photographers rarely go beyond f/11 or f/16 on high-resolution cameras.

| Priority | Set | Let the camera choose |
|---|---|---|
| Freeze action | Shutter | Aperture, ISO |
| Control background blur | Aperture | Shutter, ISO |
| Low noise | ISO low | Shutter, aperture |

**Where AI meets it.** A phone's small sensor and lens collect little light, so the camera makes up the difference by *computation*. A burst of short exposures is aligned and merged, which cuts shot noise by about the square root of the number of frames, as in the HDR+ method of Hasinoff and colleagues (2016). Neural networks are used for denoising, for demosaicing, and for faking shallow depth of field by estimating depth and blurring the background ([[vision]], [[convolution]]). The match with a lens is loose: a real wide aperture blurs according to optics, while the software blur is a guess based on estimated depth, and may be wrong around hair or glass. The tools are the same family as [[generative]] image models, which can go further and *invent* detail.

?? Why does merging 16 short frames reduce noise by about four times?
- Because 16 frames make a brighter picture.
- *Because random noise adds in quadrature while the signal adds directly, so the ratio improves by $\sqrt{16}$.
- Because the lens gets larger.
- Because the shutter opens wider.
>> The signal-to-noise ratio improves with the square root of the number of aligned frames.

## 5
**What is still open.**

**What is a photograph?** A phone photograph is already a synthesis: a burst merged, tones mapped locally, the sky or a face enhanced, depth guessed. Some systems apply learned corrections that are tuned to people's taste (smoother skin, richer sky) rather than to the scene. Debates include whether such pictures should be marked, and whether there is still a meaningful line between recording a scene and constructing it ([[photo-truth]]).

**Landmark works.**

- Bayer's colour-filter patent (1976) set the sensor layout still used in most cameras.
- Hasinoff and colleagues (2016) described the burst-merging pipeline used for high dynamic range and low light on phones.
- Work on neural rendering and generative models since 2020 has blurred the boundary between enhancing a captured image and generating one.

**With AI.** Open problems include getting software depth effects right at hair and edges, avoiding detail that never was in the scene, and keeping results honest: a night picture may show more than a person could see. What is unknown is where users will draw the line, since taste varies, and what counts as a faithful photograph.

?? What is the main limit that merging more frames cannot remove entirely?
- The shape of the lens.
- *The random arrival of photons, which sets a floor on noise.
- The size of the screen.
- The colour of the light.
>> Photon counts vary by chance, so noise has a physical floor that processing can only reduce, not remove.

@@ photo-truth
say: A photograph records real light but its framing, timing and editing are choices, so it can mislead without a single false pixel.
mixup: "The camera never lies" and "all photos are fake" are both wrong. A photograph is good evidence that certain light reached a lens, and poor evidence of what lay outside the frame, what happened a moment before or after, or what the photographer wanted you to think.
real: In April 2003 the Los Angeles Times fired its staff photographer Brian Walski after he combined two of his own frames from Iraq, a British soldier gesturing to civilians, into one more dramatic picture. A staff member at the Hartford Courant, which had also printed the picture, noticed that some people appeared twice. Each frame was a real moment, but the joined picture showed something that never happened.

## 1
A friend sends you a photograph of a beach. It looks empty and wild. Then you stand a few steps to the left and see the car park, the shop and a crowd of two hundred people just out of frame. The photograph was real. Nothing in it is false. Yet it gave you a wrong idea.

A photograph is a small window. Someone chose where to stand, what to include, when to press the button and what to do afterwards. A smile caught in the middle of a laugh can look like joy, or like mockery. A sharp picture of one angry face in a calm crowd can make the whole crowd look angry.

None of this means photographs are lies. Most are good records. But to trust one well, you ask: what is outside the frame, when was it taken, who took it, and what was done to it?

?? Can a photograph mislead without any editing at all?
- No, because cameras record the truth.
- *Yes, through framing, timing and what is left out.
- Only if it is in black and white.
- Only if it is blurry.
>> The window the photographer chooses can give a false impression even though every pixel is real.

## 2
**Photographic truth** is the question of what a photograph can legitimately be trusted to show. It has several layers.

- **Capture.** Light from a real scene did reach a lens, which is why photographs feel like evidence. Fake-free does not mean complete.
- **Framing.** What is in the picture and what is left out.
- **Timing.** One instant out of a moving event. A frame of a speaker with a raised arm can look like a salute or like a stretch.
- **Staging.** People arranged, or told what to do, before the shutter clicks.
- **Editing.** Cropping, colour and tone are normal. Adding, removing or merging things changes what the picture claims.
- **Captioning.** The words with a photograph can change its meaning completely, or move it to another place and year.

**Why it matters.** News photographs, social media pictures and court evidence are judged on whether they show what really happened. Edited or generated images make that harder, and make it easier to dismiss genuine ones as fake.

**What it is not.** It is not a call to distrust everything. Nor is the answer a clear line between "retouching" and "faking": brightening a dark picture and removing a person are both edits, and the difference lies in whether the edit changes what the picture *claims*.

**How to think about it.** Think of a photograph as a claim made by a person, supported by light. To weigh it, you ask how it was made, which is why knowing the basics of exposure and processing matters ([[photo-exposure]]), and who benefits from the way it is shown. Persuasion has long used selected, cropped and staged pictures ([[propaganda-media]]). Today the same questions apply to generated pictures ([[deepfakes]]).

?? Which of these is the strongest check on a surprising photograph that arrives without context?
- Whether it looks sharp.
- *Where and when it was first published, and who took it.
- How many people have shared it.
- Whether the colours look natural.
>> The original source and date tell you what claim the picture was first made to support.

## 3
**By hand: how a true photo overstates.** You are given a photograph of a protest in a square. It shows the front section packed shoulder to shoulder. A caption says the crowd is huge. Can you check the claim with simple numbers?

Suppose the square holds 3,000 m². Crowd researchers often use density rules of thumb: about 5 people per m² is a very tight crowd, and about 1 per m² is loosely scattered. Say the square really looks like this:

| Area | Size (m²) | People per m² | People |
|---|---|---|---|
| Front, packed | 300 | 5 | 1,500 |
| Rest, loose | 2,700 | 1 | 2,700 |
| **Total** | 3,000 | | **4,200** |

A photograph taken from the front shows only the packed section. If you assume that density holds across the whole square, you get

$$5 \times 3000 = 15{,}000\ \text{people},$$

which is $15000/4200 \approx 3.6$ times too many. Every pixel was honest, and the claim was off by a factor of 3.6. The same trick in reverse (a wide shot taken at the loose back) understates it.

**Three questions to ask.**

1. **What is outside the frame?** Look for a second picture from another angle, or a map.
2. **When is this?** Check for timestamps, shadows and other evidence (a shadow's length gives the sun's height, so the hour, if you know the place).
3. **What would the opposite caption look like?** If the same picture could carry a different, equally believable caption, the picture alone proves little.

?? In the table, what is the main reason the extrapolated estimate of 15,000 is wrong?
- The density figures are too small.
- *The photograph showed only the densest part, so it does not represent the whole square.
- The square is smaller than 3,000 m².
- People move too quickly.
>> Applying the packed density of 5 per m² across the whole square ignores the 2,700 m² that is far emptier.

## 4
**Under the hood (specialist).**

**A long history of manipulation.** Photographs have been staged and altered since the nineteenth century. Roger Fenton's two photographs of a valley in the Crimea in 1855, one with cannonballs on the road and one with them beside it, are often discussed: which came first, and whether he moved the balls, has been argued by historians. In the Soviet Union, people who fell from favour were removed from official photographs; the best-known cases include Nikolai Yezhov, who disappeared from a picture beside Stalin after his fall. Dorothea Lange's *Migrant Mother* (1936) had a thumb retouched out of the negative. Susan Sontag's *On Photography* (1977) and Roland Barthes's *Camera Lucida* (1980) are two influential essays on what photographs claim.

**What the evidence is.** A photograph is an *index* in Peirce's sense: a trace caused by the thing, as a footprint is. That is why it feels convincing. But a trace without context underdetermines the story. Forensic analysis uses further evidence: sensor noise patterns, which can link a picture to a camera; metadata (EXIF) such as time and device, which is easy to alter; error-level analysis and inconsistencies in lighting or shadows. None of these is conclusive alone, and metadata is stripped by most social platforms.

| Check | What it can show | Limit |
|---|---|---|
| Reverse image search | Earlier appearances of the picture | Misses new pictures |
| Shadows and lighting | Whether parts were added | Needs expertise; skilled edits fool it |
| Metadata | Time, camera, edits | Easy to remove or fake |
| Provenance record | Chain of custody from camera | Only works if everyone uses it |

**Where AI meets it.** The link is direct. Generative models ([[generative]], [[diffusion]], [[gan|GANs]]) can produce photographic images of events that never occurred, with no capture step at all. This makes the older problem, that photographs are claims, urgent. A second, subtler effect is the "liar's dividend": as fakes spread, a person can dismiss a genuine photograph as fake (Chesney and Citron described this in 2019). Detection tools exist but are in an arms race with generators, so many efforts go instead to marking AI output ([[watermarking]]) and to provenance. In a 2022 study, Nightingale and Farid found that people could not reliably tell AI-made faces from real ones and rated the fakes as slightly more trustworthy. The analogy to avoid: AI did not invent the problem. It lowered the cost and the skill needed.

?? What does a provenance record such as content credentials establish?
- That the scene is fairly framed.
- *Where a file came from and how it was changed, if everyone along the chain records it.
- That the photograph is beautiful.
- That the caption is true.
>> It documents the file's history; it cannot say whether the framing or caption is fair.

## 5
**What is still open.**

**How much to trust.** Societies are still working out norms. Courts are asked to decide whether a video or picture is authentic, and some lawyers argue for stricter standards of proof for digital images. Newsrooms are building verification routines and some have published their rules on editing. Platforms test labels, but evidence is mixed on whether labels change belief, and a "not labelled" picture may be taken as verified when it was merely unchecked.

**Landmark works.**

- Sontag, *On Photography* (1977), on how photographs shape what we think we know.
- Chesney and Citron (2019), on the legal and social harms of deep fakes, including the liar's dividend.
- Nightingale and Farid (2022), a study of how well people judge whether faces are real.

**With AI.** Open problems include whether any technical mark can survive editing and re-posting, how to help people distrust the right pictures without distrusting all of them, and what a "photograph" should be called when a camera blends capture and generation ([[photo-exposure]]). The honest position is that a picture is evidence only together with a trustworthy source, and the question of how to build that trust is partly technical and partly social. Reasonable people disagree about how much regulation is wise.

?? What is the "liar's dividend"?
- The money earned by selling fake images.
- *The ability to dismiss a real photograph as fake, once fakes are widespread.
- A tax on cameras.
- The extra detail in AI images.
>> As convincing fakes become common, genuine evidence can be waved away as fabricated.

@@ typography
say: Typography is the choice and arrangement of letter shapes, size and spacing, which decides how easily a text is read and what tone it carries.
mixup: A font is not just decoration added after the words. Type is part of the message: the same words in a heavy slab, a thin script or a plain sans serif read at different speeds and with different tones, and poor spacing makes good words hard to read.
real: In 1913 Frank Pick, a senior manager at the London Underground, commissioned the calligrapher Edward Johnston to design a typeface, completed in 1916, so that the system's signs and posters would look like one clear voice. A revised version, New Johnston, is still used by Transport for London more than a century later.

## 1
Read this: "Sorry, we are closed." Now imagine it in tall, spiky gothic letters, then in bubbly round ones, then in a plain, even font. The words are the same, but you hear different voices. The gothic one sounds like a medieval warning. The bubbly one sounds cheerful and a little silly. The plain one sounds like an official sign.

Letters have shapes, and shapes carry feeling. Beyond feeling, they carry a job. Good type lets your eye run along a line without effort, like a clean road. Bad type is a road full of potholes: letters too tight, lines too long, text too small or too pale.

**Typography** is the craft of choosing and arranging letters so that people can read them easily and also feel the right thing. You meet it every day, on road signs, food packets, books and phone screens, without noticing when it is done well.

?? Why can the same words feel different in two fonts?
- Because the words are spelled differently.
- *Because the shapes of the letters carry tone, such as formal, friendly or playful.
- Because one font is bigger by law.
- Because computers read them differently.
>> Letter shape, weight and spacing give a text a voice in addition to its meaning.

## 2
**Typography** is the design of how text looks. It covers the letterforms themselves (the *typeface*, a family of designs, and the *font*, one particular size and style of it) and how they are set on the page.

**Anatomy.** Letters sit on a *baseline*. The height of a plain lowercase "x" is the *x-height*, and a typeface with a large x-height looks bigger at the same point size. Lines that rise above (ascenders, as in "d") or fall below (descenders, as in "p") affect the rhythm. *Serifs* are small strokes at the ends of letters. Typefaces without them are *sans serif*.

**Main groups.** Serif faces such as Garamond (a sixteenth-century design) and Baskerville (about 1750s) suit long reading in print. Sans serif faces, such as the mid-century Helvetica (first issued in 1957 as Neue Haas Grotesk, by Max Miedinger at the Haas foundry), look clean and modern. Slab serifs are heavy and blunt, scripts imitate handwriting, and display faces are for big headlines, not paragraphs.

**The spacing that matters most.**

- **Size and measure.** A comfortable line holds roughly 45 to 75 characters. Too long and the eye loses its place on the way back. Too short and reading is choppy.
- **Leading** (line spacing): about 120% of the type size for body text.
- **Kerning and tracking**: the space between particular pairs of letters and across a whole line.
- **Contrast and hierarchy**: size, weight and colour tell the reader what to read first.

**What it is not.** It is not the same as handwriting or calligraphy, though it grew from them, and it is not about choosing a "pretty" font. Legibility (can you tell the letters apart?) and readability (can you read a long text comfortably?) are different, and taste in "good type" changes with time.

**How to think about it.** Type is the visible form of a writing system ([[writing-systems]]), shaped by the history of printing ([[printing-press]]) which gave the craft its words: font, leading, and so on. Typography is also a main tool of the graphic designer ([[graphic-design]]).

?? Which gives a comfortable line of body text?
- About 10 characters
- About 150 characters
- *About 45 to 75 characters
- Exactly 100 characters
>> A medium line length lets the eye return to the next line without losing its place.

## 3
**By hand: setting a column of text.** You want to set a short article in a column 90 mm wide, using a serif face at 9 pt with 12 pt leading (written 9/12).

**Step 1: how many characters fit?** A point is 1/72 of an inch. 90 mm is $90\times72/25.4 \approx 255$ pt. In many text faces, the average character is about 0.45 of the type size wide, so at 9 pt that is about $0.45\times9 = 4.05$ pt per character. Then

$$\frac{255}{4.05} \approx 63\ \text{characters per line}.$$

That is inside the 45 to 75 range. If you set it in 6 pt (not recommended), you get $255/2.7 \approx 94$ characters, too many.

**Step 2: leading.** The ratio 12/9 is 1.33. A typical choice is 120 to 145% for body text, so this is reasonable. For a 40-line column the height is $40 \times 12 = 480$ pt, about 169 mm.

**Step 3: a scale for headings.** A type scale gives sizes by a constant ratio. Starting at 16 px and multiplying by 1.25 each time:

| Level | Size (px) |
|---|---|
| Body | 16 |
| Subheading | 20 |
| Heading | 25 |
| Large heading | 31.25 |
| Title | 39.06 |

The steps are noticeable but related, so the page looks organised. Choosing a ratio of 1.5 would give 16, 24, 36, 54, a much bolder contrast.

**Step 4: test.** Print your column and read it from arm's length. If your eye slips back to the wrong line, the lines are too long or the leading too tight. Increase the leading to 13 pt and read again.

**Try this.** Set the sentence "Sorry, we are closed" in three typefaces of different character and ask three friends which sounds friendliest. Their answers may mostly agree, which would suggest that type conveys tone, though any differences would suggest it is partly learned.

?? Roughly how many 9 pt characters at 0.45 em average width fit in a 90 mm column?
- About 20
- About 120
- *About 63
- About 200
>> 90 mm is about 255 pt, and each character takes about 4.05 pt, giving about 63.

## 4
**Under the hood (specialist).**

**History in outline.** Johannes Gutenberg's movable-type printing in Mainz in the 1450s (the 42-line Bible is dated around 1455) fixed a set of letter designs cut in metal. Early roman types, such as Nicolas Jenson's in Venice (1470), were modelled on humanist handwriting. Baskerville's work around the 1750s refined contrast between thick and thin strokes. The twentieth century brought the sans serifs: Johnston's Underground face (1916), Futura (Paul Renner, 1927) and Helvetica (1957). The Swiss, or International Typographic, style used grids and a plain sans to speak with an impersonal clarity, while others found it cold, which shows the position-taking involved.

**How type works digitally.** A font file stores *glyphs* as outlines made of curves (TrueType uses quadratic Bézier curves, PostScript-based fonts use cubic ones). A renderer scales the outline, then fits it to the pixel grid, sometimes with hinting that nudges outlines to align with pixels. Text *layout* then places glyphs using advance widths and kerning tables, applies ligatures (such as "fi" joined), and, for scripts like Arabic and Devanagari, shapes characters into context-dependent forms. Unicode assigns code numbers to characters. The font maps those numbers to glyphs.

**Variable fonts.** The OpenType 1.8 specification (2016) added variable fonts, where one file holds a design space with axes such as weight, width and slant. A designer or program picks any point on an axis, so one file can replace many.

| Setting | Typical choice for body text | Why |
|---|---|---|
| Size | 9 to 12 pt print, 16 px or more on screen | Comfortable at reading distance |
| Line length | 45 to 75 characters | Eye can track |
| Leading | 120 to 145% | Separates lines |
| Contrast | Dark on light, at least 4.5:1 | Readable in poor light |

**Where AI meets it.** The links are modest and specific. Optical character recognition turns images of type back into text, and it has to cope with exactly this variety of letterforms. Text-to-image models ([[diffusion]]) are known for garbling letters inside pictures, because they learn the look of text statistically rather than the shapes of a writing system, though newer models do better. And a language model reads text as *tokens*, pieces of words ([[tokens]]), which are not glyphs: it never sees how a letter looks unless it is given an image. The analogy is loose: type design is about shapes and spacing for human eyes, and none of that appears in the token numbers.

?? What does a variable font file contain?
- One fixed bitmap.
- *A design space with axes, such as weight and width, from which many styles can be drawn.
- Only capital letters.
- A single glyph.
>> OpenType variable fonts hold interpolation axes so one file can produce many weights and widths.

## 5
**What is still open.**

**Legibility and dyslexia.** Evidence is still developing on how type affects people with dyslexia and low vision. Spacing seems to matter more than "special" letterforms. Questions about how age, language and device change readability remain, and many studies are small or use short texts, so they may not apply to a long book.

**Landmark works.**

- Robert Bringhurst, *The Elements of Typographic Style* (first edition 1992), a widely used practical and historical guide.
- Zorzi and colleagues (2012), on extra spacing and reading in children with dyslexia.
- The OpenType 1.8 specification (2016), which introduced variable fonts.

?? Which change has some of the better evidence of helping readers with dyslexia?
- Using a special "dyslexia font".
- *Increasing the spacing between letters.
- Using only capital letters.
- Making text italic.
>> Zorzi and colleagues (2012) found extra-large letter spacing improved reading, while special fonts have shown little reliable benefit.

@@ graphic-design
say: Graphic design combines image, type, colour and layout so that a viewer quickly understands a message and knows what to do next.
mixup: Graphic design is not making things look pretty. It starts from a message and an audience, and a design is good when the right people get the right message quickly, even if it is plain.
real: In 1931 Harry Beck, an engineering draughtsman working for the London Underground, drew a map in which the lines run only vertically, horizontally or at 45 degrees and stations are spaced evenly, dropping the true geography. A first version was printed in 1933 and was soon popular. It shows how a design can serve what a traveller needs, which is how to change trains, and not what the ground looks like.

## 1
You are walking past a shop and glance at a poster for half a second. By the time you have taken three steps, you know what it is for, and you know whether to go in. Nobody told you to read it. The picture grabbed you, a big word told you what it was, and a small line told you what to do.

That is design at work. A designer knows that most people look for a moment and move on, so everything on the poster is arranged by how much it matters. The most important thing is the biggest or brightest. The next thing is smaller. The last thing, the address, is small and easy to find.

**Graphic design** is the craft of putting pictures, letters, colour and space together so a message arrives fast and clearly. A logo is design for a tiny space. A poster is design for a glance. A web page is design for a visitor who may leave in seconds.

?? What is the first job of a poster designer?
- Make it as colourful as possible.
- *Decide what the viewer must understand first and make that clearest.
- Use as many fonts as possible.
- Fill all the empty space.
>> A message is understood in a second only if the design puts the most important thing first.

## 2
**Graphic design** is the planned use of image, type, colour and layout to communicate. It begins with a *message* and an *audience*, and judges the result by whether the right people understand and act.

**The tools.**

- **Hierarchy.** Size, weight, colour and position tell the viewer what to read first, second and third. If everything shouts, nothing is heard.
- **Type** ([[typography]]) carries both meaning and tone.
- **Colour** ([[colour-harmony]]) attracts attention and sets mood. It also carries meaning, which differs between cultures.
- **Image and symbol.** A good logo or icon is simple enough to survive being shrunk to the size of a thumbnail.
- **Layout and grid.** A grid is an invisible frame that keeps sizes and gaps consistent. White space (empty space) lets things breathe and helps the eye find a focus ([[composition-balance]]).
- **Contrast and repetition.** Likeness and difference tell people what belongs together ([[gestalt-grouping]]).

**What it is not.** It is not fine art, which does not need to be useful, and it is not just decoration. And it can persuade: the same tools of emotion, repetition and selection are used in advertising and in propaganda ([[propaganda-media]]), so a designer has responsibilities.

**How to think about it.** Good design is *communication under time pressure*. Ask four questions in order: who is this for, what do they need to know, what should they do next, and what is the least that can make that clear? Then build the picture by choosing among the basic visual elements ([[elements-of-art]]). The process of getting there is iterative ([[design-iteration]]).

?? Why does a logo need to work at a very small size?
- Because small things are cheaper.
- *Because it will often be seen as a tiny icon or on small packaging, and it must stay recognisable.
- Because colour cannot be printed large.
- Because big logos are illegal.
>> A simple shape survives shrinking, which is where logos are often seen.

## 3
**By hand: hierarchy and a contrast check.** A designer must make text readable, and there is a standard number for that. The web accessibility guidelines (WCAG) define a contrast ratio between two colours:

$$\text{ratio} = \frac{L_1 + 0.05}{L_2 + 0.05},$$

where $L_1$ is the lighter colour's relative luminance and $L_2$ the darker one's. For a grey whose red, green and blue values are all $v$ (out of 255), convert $c = v/255$ to a linear value by

$$c_\text{lin} = \left(\frac{c + 0.055}{1.055}\right)^{2.4} \quad\text{(for } c > 0.04045\text{)},$$

and since for grey all three channels are equal and the channel weights sum to 1, $L = c_\text{lin}$. White has $L = 1$.

**Example: mid-grey text on white.** Take a grey of 118 (hex #767676). Then $c = 118/255 = 0.4627$, and

$$c_\text{lin} = \left(\frac{0.4627 + 0.055}{1.055}\right)^{2.4} = (0.4907)^{2.4} \approx 0.181.$$

$$\text{ratio} = \frac{1 + 0.05}{0.181 + 0.05} = \frac{1.05}{0.231} \approx 4.54.$$

That just passes the 4.5 to 1 level for normal text. A slightly lighter grey of 119 (#777777) gives about 4.48, which just fails. The cut-off is arbitrary but the effect is real: below it, many readers struggle.

| Text on white | Ratio | Verdict for body text |
|---|---|---|
| #1a1a1a (near black) | about 17.4 | Easy |
| #767676 (mid grey) | 4.54 | Passes, just |
| #777777 | 4.48 | Fails |
| Pale yellow #ffcc00 | about 1.5 | Fails badly |

**A hierarchy exercise.** Design a poster for a school fair with these items: *name of the fair*, *date and time*, *place*, *"free entry"*, *a sponsor's name*. Decide the order of importance (name, date, "free entry", place, sponsor). Assign sizes using a ratio of 1.5 from the smallest (say 18 pt): 18, 27, 40.5, 60.75. Put the name at the largest, the date at the next, and so on. Squint at your layout. The shapes you see should match the order of importance. If the sponsor's logo is the darkest blob, rework it.

?? Roughly what contrast ratio does mid-grey #767676 text on white have?
- 1.5
- 17.4
- *About 4.5
- 2.0
>> Its relative luminance is about 0.181, giving $1.05/0.231 \approx 4.54$.

## 4
**Under the hood (specialist).**

**Traditions.** Peter Behrens designed a unified identity for the German electrical firm AEG from 1907, an early example of corporate design, with a consistent logo, typography and architecture. The Bauhaus (1919 to 1933) taught that form should follow purpose. From the 1950s the Swiss or International Typographic Style, with figures such as Josef Müller-Brockmann, promoted grids, plain sans serif type and objective photography. Paul Rand's identities for firms such as IBM (a logo from 1956, the striped version in 1972) show a different tradition: witty, simple marks. Postmodern design from the 1980s broke the grid on purpose. Each is a *position* about what design is for, and there is no single right answer.

**Why the principles work.** Viewers parse a page in a few fixations. People tend to scan in patterns, often shaped by reading direction. The "F" shaped scan of text-heavy web pages was reported in eye-tracking studies by Nielsen's group, though it varies by page and task. Gestalt grouping (proximity, similarity, continuity, closure) is the basis for grid and spacing decisions ([[gestalt-grouping]]). Visual salience comes from contrast: size, colour, motion, isolation.

| Skill | Typical check |
|---|---|
| Hierarchy | Squint test: do the big blobs match the main points? |
| Legibility | Contrast ratio, size, line length |
| Brand | Does the mark work in one colour, at 16 pixels? |
| Accessibility | Colour-blind simulation, screen reader order |

**Where AI meets it.** Automatic layout is not new: templates and rules (alignment, spacing, brand colours) are applied by software. What is new is that generative models ([[generative]], [[diffusion]]) produce images, posters and logo concepts from a text prompt, and tools suggest layouts and palettes. This is useful for quick variants. It is limited: such systems follow the look of designs in their training data and do not know the client's goals or audience, and logos need to be simple, scalable and legally clear, which a generated picture often is not. The analogy to avoid is "the model designs": it produces candidates, and the judgement of what the message is remains with a person.

?? Why do designers shrink a layout to thumbnail size or squint at it?
- To make it cheaper to print.
- *To check whether the visual hierarchy still reads when detail is lost.
- To change the colours.
- To remove the type.
>> Reducing detail shows whether the big shapes already tell the story in the right order.

## 5
**What is still open.**

**Human judgement.** Template and automatic layout tools are changing the work: routine tasks (resizing for twenty formats, matching a brand kit) can be done by software, and a non-designer can produce an acceptable poster. Some designers see this as freeing time for concept and strategy. Others fear a drift to sameness and fewer entry-level jobs. The profession is debating where human judgement is still needed: choosing a message, understanding a community, and taking responsibility for what the design does. This is a position, not a settled fact. There is an ethical edge too: *dark patterns* are layouts and wordings that steer people into choices against their own interest, such as a cancel button that is hard to find.

**Landmark works.**

- Josef Müller-Brockmann, *Grid Systems in Graphic Design* (German original 1961, bilingual edition 1981), a defining statement of the Swiss approach.
- Edward Tufte, *The Visual Display of Quantitative Information* (1983), on clear, honest information graphics.
- Paul Rand, *Thoughts on Design* (1947), a short book arguing that design should be simple, witty and functional.

**With AI.** Open problems: whether tools can learn the intent behind a brand rather than its surface, how to credit and pay designers whose work trained models, and how to keep persuasion honest when generating many tailored versions of an ad ([[propaganda-media]]). What is unknown is how far design judgement can be written down as rules or learned from data. Good designers also disagree among themselves, so the target is not even fixed.

?? What is a "dark pattern" in design?
- A design that uses black backgrounds.
- *A design that steers people into choices they might not otherwise make, such as hard-to-find cancel buttons.
- A logo drawn in the dark.
- A pattern of dark tiles.
>> Dark patterns exploit layout and wording to push a particular choice against the user's likely interest.

@@ design-iteration
say: Designers start from a brief, research the people it is for, sketch several ideas, build and test a prototype, and improve it from what the test shows.
mixup: Design is not a straight line from brief to finished product, and not a flash of genius. The first idea is rarely the best, and much of the work is going back: test results often change the brief itself.
real: In 1993 Jakob Nielsen and Thomas Landauer published a mathematical model of how usability problems are found by test users. In their data, one person found about a third of the problems on average, and about five people found roughly 85%. The result, popularised in later articles, is why many design teams run many small tests of a few people rather than one big test.

## 1
You want to design a better lunchbox for children. Do you start by drawing the perfect box? A designer would not. First they would ask: who is this for, and what goes wrong with the one they have now? They might watch five children open lunchboxes. They would see that small hands cannot undo the clips.

Then they would draw many rough ideas, not one, because the first idea is usually the obvious one. They would pick two or three, and make quick models from cardboard. Children try them, and some clips fail. The designer changes the clip, builds another, tests again. After a few rounds, the box works.

That loop is design. You start with a brief, learn about the people, sketch, build something rough, test it, and improve it. Each trip round the loop makes the next one better. It is much cheaper to find a problem in a cardboard model than in ten thousand plastic boxes.

?? Why do designers make rough models before the real thing?
- Because they cannot make good ones.
- *Because mistakes are far cheaper to find and fix early.
- Because the real thing is always worse.
- Because children prefer cardboard.
>> A cardboard prototype shows problems in an hour that a factory run would show only after the money is spent.

## 2
**Design iteration** is the repeated cycle of making something, testing it with real people, and improving it. A common outline has these stages.

1. **Brief.** A short statement of the problem, the people it is for and the limits (budget, time, materials). A vague brief is normal. Part of the work is making it sharper.
2. **Research.** Watch, interview and ask. Find what people do, not only what they say they do. Look at what already exists.
3. **Generate ideas.** Sketch many, quickly, without judging them. Sketching uses the basic visual elements ([[elements-of-art]]) to think on paper, and it draws on creative thinking ([[creativity]]).
4. **Choose.** Compare ideas against what the research showed matters.
5. **Prototype.** A model that is just good enough to test: paper, cardboard, a clickable screen mock-up, a 3D print.
6. **Test.** Let real users try it while you watch and listen. Do not defend it.
7. **Improve.** Change the design, or go back and change the brief.

Various versions of this loop have names: "design thinking", the Double Diamond (a model from the UK Design Council, 2005) of exploring then focusing twice, and, in software, "agile" development.

**What it is not.** It is not a fixed recipe, nor does each step happen once. And a *prototype* is not a small finished product: it is a question you can hold. "Can they open it?" is a question for cardboard.

**How to think about it.** Think of design as learning by making. You do not know in advance what will work, so you build cheap experiments. The skill is choosing what the next experiment should be. It connects to the way scientists test hypotheses, and to the way [[ab-test|A/B tests]] compare versions of a web page.

?? What is the main purpose of a prototype?
- To impress clients with a polished product.
- *To test a question about the design cheaply, with real users.
- To avoid doing research.
- To be sold.
>> A prototype exists to answer a question quickly, not to be the final product.

## 3
**By hand: choosing between ideas, then deciding how many people to test.**

**A weighted decision table.** A team has three concepts for a bus-stop shelter and three criteria, weighted by importance from the research: safety (5), cost (3), ease of cleaning (2). Each concept is scored from 1 (poor) to 5 (good).

| | Weight | Concept A | Concept B | Concept C |
|---|---|---|---|---|
| Safety | 5 | 4 | 5 | 3 |
| Cost | 3 | 2 | 3 | 5 |
| Ease of cleaning | 2 | 5 | 3 | 4 |
| **Weighted total** | | $20+6+10=36$ | $25+9+6=40$ | $15+15+8=38$ |

Concept B wins, narrowly (40 against 38 and 36). Now suppose the funder insists that cost is more important, and the weight of cost goes to 5. Then A scores $20+10+10=40$, B scores $25+15+6=46$ and C scores $15+25+8=48$. Now C wins. The table does not make the decision. It shows *which assumption the decision hangs on*, which is the useful result.

**How many test users?** Nielsen and Landauer modelled the share of problems found by $n$ users as

$$1 - (1 - L)^n,$$

where $L$ is the chance that one user hits a given problem (they found an average of about 0.31 in their projects). Then:

| Users $n$ | Share of problems found |
|---|---|
| 1 | 0.31 |
| 3 | $1-0.69^3 = 0.67$ |
| 5 | $1-0.69^5 = 0.84$ |
| 15 | $1-0.69^{15} = 0.996$ |

Five users find about 84% of the problems. So test with five, fix what they found, then test with five more, rather than test with fifteen once. But if your product has $L=0.10$ (problems are rarer per user), five users find only $1-0.9^5 = 0.41$. The rule depends on the number $L$.

?? In the first decision table, which concept wins after the weight on cost is raised to 5?
- A
- B
- *C
- They tie
>> C scores $15+25+8=48$, higher than B at 46 and A at 40.

## 4
**Under the hood (specialist).**

**Ideas behind the method.** Herbert Simon, in *The Sciences of the Artificial* (1969), described design as devising courses of action to change existing situations into preferred ones, which treats it as a kind of problem-solving across fields. Horst Rittel and Melvin Webber (1973) argued that many planning and social problems are "wicked": they have no definitive formulation, no clear stopping point and no true-or-false solutions, only better or worse ones. This is one reason the brief keeps changing. Participatory and user-centred design movements, from Scandinavian workplace projects in the 1970s onward, insisted that the people affected should shape the work.

**Testing methods.**

| Method | Good for | Weakness |
|---|---|---|
| Observation / interviews | Finding unmet needs | What people say differs from what they do |
| Usability test (think aloud) | Finding where users get stuck | Small groups, lab setting |
| A/B test ([[ab-test]]) | Choosing between two live versions | Needs many users, measures narrow outcomes |
| Surveys | Attitudes at scale | Self-report, sampling issues ([[selection-bias]]) |
| Wizard of Oz test | Trying a feature before building it, with a hidden person playing the system | Hard to scale, and the human may behave unlike software |

**Debate over "five users".** The Nielsen and Landauer model assumes all problems are equally easy to find and that users are alike. Later critics (for example Spool and Schroeder, 2001, and Faulkner, 2003) found that five users could miss many problems in complex sites, and that the share found varies widely between runs. The supported conclusion is narrower: small, frequent tests are efficient early, but they do not show how many problems are left.

**Where AI meets it.** There are specific links. Generative tools ([[generative]], [[diffusion]]) produce many sketches or interface mock-ups fast, which suits the stage of generating ideas, and language models can summarise interview notes. Machine learning products themselves are developed by the same loop: the "prototype" is a model, the "test" is an evaluation, and the cycle repeats. Some teams use simulated users, which are language models playing a customer, to test ideas cheaply. This is loose: a simulated user reflects patterns in text, not the lived situation of your actual users, so it may miss exactly the surprising problems that real observation finds. Treat it as a way to find obvious problems early and not as a replacement for real people.

?? In a Wizard of Oz test, what is faked?
- The users.
- *A function that is operated by a person behind the scenes, to test whether the feature is wanted.
- The prototype's colours.
- The brief.
>> A hidden person plays the system's role, so the team can learn before building the real thing.

## 5
**What is still open.**

**Speed versus insight.** Quicker prototyping, such as 3D printing, digital mock-ups and AI-assisted sketching, speeds the process, though user testing remains time-consuming: finding the right people, watching them, and making sense of what you saw takes days, however fast the model is built. A worry is that speed leads teams to test what is easy to build rather than what matters.

**Whose needs?** Critics of "design thinking" as a business method argue that it can be a ritual of sticky notes with little evidence it improves outcomes. Supporters point to cases where observing users changed a product. Evidence is mixed and hard to gather, because teams that use the method differ in many other ways. Another live question is who is in the test: if users are all alike, the design will fit them and fail others ([[fairness]]).

**Landmark works.**

- Simon, *The Sciences of the Artificial* (1969), on design as a science of the made world.
- Rittel and Webber (1973), "Dilemmas in a General Theory of Planning", on wicked problems.
- Nielsen and Landauer (1993), the model of problem discovery by test users.

**With AI.** Open questions include how to test systems whose behaviour changes between runs, how to involve users when the product adapts to each person, and how to avoid designs that look finished before they have been tested, since a generated mock-up can look polished and persuade a team that the work is done. What is unknown is whether very fast iteration produces better products, or just more of them. As in the rest of design, evidence is limited, and much advice is craft knowledge passed along.

?? Why might AI-generated mock-ups be risky for early design?
- They are always ugly.
- *A polished look can make a team feel the problem is solved before real users have tested it.
- They cannot be printed.
- They are slow to make.
>> Polish can hide untested assumptions, so the testing step may be skipped.

