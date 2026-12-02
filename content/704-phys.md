@@ reflection-refraction
say: Waves bounce off surfaces at the same angle they arrive, and bend when they enter a material where they travel at a different speed.
mixup: Refraction is not light being "slowed down by getting in the way". Light bends because its speed changes at the boundary, and it bends towards the normal when it slows. Reflection and refraction usually happen together: some light bounces, some goes through.
real: In 1966 Charles Kao and George Hockham suggested that glass fibre could carry telephone signals over long distances if the glass were purified enough to lose less light. Within about four years, Corning made fibre clear enough to prove it. Light stays inside the thin glass thread by bouncing again and again off its walls, using total internal reflection. Kao shared the 2009 Nobel Prize in Physics for this work.

## 1
Stand at the edge of a swimming pool and push a toy car from a smooth tiled floor onto thick grass at an angle. The wheel that reaches the grass first slows down, while the other is still rolling fast. The car swings round, turning towards the slow side.

Light does exactly this at the top of a glass of water. It travels more slowly in water than in air, so a beam that enters at an angle turns. Your eyes assume light always travels in a straight line, so they place the part of the straw under the water in the wrong spot, and the straw looks bent.

When light hits a smooth surface and goes back the way it came, we call that **reflection**. When it crosses into a new material and changes direction, we call that **refraction**.

?? Why does a straw look bent in a glass of water?
- The water bends the straw itself.
- *Light changes speed and direction at the water's surface, so your eye places the underwater part in the wrong spot.
- The glass magnifies only the lower half.
- Water is heavier than air, so it pulls the straw down.
>> Light bends at the boundary, and your brain assumes it travelled in a straight line all the way.

## 2
**Reflection** is a wave bouncing off a surface. The angle in equals the angle out, both measured from the line at right angles to the surface (the normal). A smooth surface gives a mirror image; a rough one scatters light in all directions, which is why you can see a wall from any side but not your face in it.

**Refraction** is a wave bending as it moves from one material to another, because its speed changes ([[wave-speed]]). The frequency stays the same; the speed and the wavelength change together. Slower means a smaller angle to the normal.

Materials are rated by their **refractive index** $n$: the speed of light in empty space divided by its speed in the material. Air is about 1.0003, water 1.33, glass about 1.5, diamond 2.4.

**Where you meet it.** Mirrors, spectacles, cameras, rainbows, fibre-optic cables and ultrasound scans all use these two effects ([[optics-lenses]], [[telescopes]]).

**What it is not.** Refraction is not absorption: the light is not used up, only redirected.

**How to think about it.** Waves always take the quickest path, not the shortest one. A lifeguard running to a drowning swimmer picks a path that runs further on sand and less through water, because running is faster than swimming. Light does the same, and the bend at the boundary is that compromise. This idea, Fermat's principle, gives both laws in one go.

?? Which statement about refraction is correct?
- The frequency of the wave changes at the boundary.
- *The wave's speed and wavelength change, while its frequency stays the same.
- Light always bends away from the normal.
- It only happens with visible light.
>> The wave crossing the boundary cannot change how often it wiggles, so speed and wavelength change together.

## 3
**Snell's law** gives the exact bend:

$$n_1 \sin\theta_1 = n_2 \sin\theta_2$$

The angles are measured from the normal.

**Worked example: a ray from air into water at 45 degrees.**

1. $n_1 = 1.00$, $n_2 = 1.33$, $\theta_1 = 45^\circ$, so $\sin\theta_1 = 0.7071$.
2. $\sin\theta_2 = 0.7071 / 1.33 = 0.532$.
3. $\theta_2 = 32.1^\circ$. The ray bends towards the normal, as it slowed down.

**Going the other way: total internal reflection.** Light going from glass ($n = 1.5$) to air cannot always escape. As the angle grows, the refracted ray runs along the surface when $\sin\theta_c = 1/1.5 = 0.667$, so $\theta_c = 41.8^\circ$. Beyond that angle, all the light reflects. This is how fibre optic cable keeps light inside, and why a diamond sparkles: its critical angle is only about 24.4 degrees, so light is trapped and bounces about inside.

**Why the straw looks bent.** A point on the straw at real depth $d$ seems to be at depth about $d / 1.33$ when you look straight down, so about three quarters of the real depth. The bottom of a pool looks shallower than it is.

?? A ray goes from air into glass ($n = 1.5$) at 30 degrees to the normal. What is the angle in the glass?
- 45 degrees
- 30 degrees
- *About 19.5 degrees
- About 48.6 degrees
>> $\sin\theta_2 = 0.5/1.5 = 0.333$, so $\theta_2 \approx 19.5^\circ$, bent towards the normal.

## 4
**Under the hood (specialist).**

**Fresnel equations.** How much light reflects depends on the angle, the two indices and the polarisation. At normal incidence, the reflected fraction is

$$R = \left(\frac{n_1 - n_2}{n_1 + n_2}\right)^2$$

For air to glass this is $(0.5/2.5)^2 = 4\%$ per surface, which is why a camera lens with a dozen glass surfaces would lose much of its light without anti-reflection coatings. A coating a quarter of a wavelength thick, with an index between the two, makes the two reflections cancel by interference ([[wave-interference]]).

**Dispersion.** The index depends on wavelength: blue bends more than red in glass and water. That spreads white light into colours, which is how a prism and a raindrop make a rainbow. Camera lenses fight this as chromatic aberration by pairing glasses of different dispersion.

**Fibre.** A single-mode fibre has a core about 9 micrometres wide, wrapped in glass of slightly lower index. Modern silica fibre loses only about 0.2 decibels per kilometre at 1,550 nanometres, so a signal can travel tens of kilometres before it needs amplifying. The main limit is dispersion: pulses spread, so long links need compensation.

**Measuring.** Refractometers use the critical angle to read the sugar content of juice, or the salt in a seawater sample, from its refractive index.

**Limits.** Snell's law assumes smooth boundaries much larger than the wavelength. Roughness, or structures near the wavelength in size, need full wave calculations ([[wave-interference]]).

**Where AI meets it.** The link is real but modest. Optical fibre carries the traffic between servers and increasingly between chips in AI data centres ([[lasers-fibre]]). Researchers also use optimisation, including neural networks, to design lenses and flat "metasurfaces" with patterns smaller than a wavelength. And ultrasound scans, which locate organs from echoes, are now often read with the help of image models ([[images]]).

?? Why does a camera lens need an anti-reflection coating?
- To make the glass harder.
- *Each glass surface reflects a few per cent of light, and a stack of surfaces would lose a lot of it.
- To stop the light from refracting.
- To make the lens heavier.
>> A thin layer makes the reflections cancel, so more light reaches the sensor.

## 5
**Open problems in the field.**

**Negative refraction.** Veselago (1968) showed on paper that a material with negative index would bend light the "wrong" way, and could in theory focus without the usual limit. Smith and colleagues (2000, 2001) built the first such "metamaterial" structures for microwaves. Pendry (2006) and Schurig and colleagues (2006) took the idea further: a cloak that steers waves around an object, demonstrated for microwaves. Making these work for visible light, over a wide range of colours and without heavy loss, is still hard.

**Flat optics.** Metasurfaces use millions of tiny pillars to bend light with a layer thinner than a hair, and are being used for thin lenses in cameras. The challenges are efficiency, working over all colours at once, and manufacturing at low cost.

**Meeting with AI.** Inverse design uses algorithms, often neural networks, to find a structure that gives a wanted optical response, rather than a person guessing shapes. These designs can beat hand-made ones, but they can be hard to make and may fail if the real device differs slightly from the simulation. Related work builds optical chips for AI itself, using light for the heavy arithmetic in neural networks to save energy.

Open: broadband negative-index materials for visible light, loss in metamaterials, and trustworthy automatic design of optical devices.

?? What did Veselago predict in 1968?
- That fibre can carry light for kilometres.
- *That a material with a negative refractive index could bend light the opposite way to normal materials.
- That light travels faster than c in glass.
- That mirrors have no reflected light.
>> His paper was ahead of its time; only metamaterials built decades later made it testable.

@@ sound
say: Sound is a pressure wave that needs a material to travel through, and ears turn it into signals for the brain.
mixup: Sound is not something that flies through the air like a thrown ball. Air itself barely moves along; the squeeze passes from molecule to molecule. And sound cannot cross empty space, unlike light.
real: When the volcano Krakatoa erupted on 27 August 1883, the loudest bang was heard about 4,800 kilometres away, on Rodrigues Island in the Indian Ocean, where people reported what sounded like distant gunfire. The pressure wave from the explosion travelled round the whole world several times, and was recorded on pressure instruments (barographs) in many countries for days afterwards.

## 1
Push a long, loose spring, a Slinky, with your hand. A bunch of coils squeezes together, and that bunch runs down the spring to the far end. The coils themselves only shuffle a little, forwards and back. The squeeze is what travels.

Sound in air is the same: a speaker, a guitar string or your throat pushes air, making a squeezed patch that passes along. When the squeeze reaches your ear, it wobbles your eardrum, and tiny hair cells in your ear turn that wobble into signals to the brain.

Through a wall, the wiggle passes through the solid material. In outer space there is nothing to squeeze, so there is no sound at all.

?? Why can you hear a friend through a wall but not in outer space?
- Walls make sound louder.
- *The wall is a material that can pass the vibrations along; space has nothing to carry them.
- Space is too cold.
- Sound travels only in straight lines.
>> Sound is a squeeze passing through matter, so no matter means no sound.

## 2
**Sound** is a longitudinal pressure wave: the material is pushed back and forth along the direction the wave travels ([[wave-types]]). It carries energy, not the material itself.

Three things describe it:

- **Frequency** (in hertz) sets the pitch. Humans hear roughly 20 to 20,000 hertz.
- **Amplitude** sets the loudness.
- **Waveform** (its shape) sets the tone, or timbre: why a violin and a flute playing the same note sound different ([[fourier-physics]]).

Its speed depends on the material, not the pitch: about 343 metres per second in air at 20 degrees Celsius, about 1,480 in water and 5,000 or more in steel ([[wave-speed]]). Each wave obeys $v = f\lambda$.

**Where you meet it.** Speech, music, sonar, ultrasound scans and noise-cancelling headphones. Computers that listen must turn the wave into numbers first ([[speech]]).

**What it is not.** Sound is not the same as hearing. A wave falling in an empty forest still exists; the experience of hearing needs an ear and a brain ([[hearing-brain]]).

**How to think about it.** A sound is a pattern of pressure over time. A microphone measures that pattern, and everything else, from a voice assistant to a hearing aid, is processing it.

?? What decides the pitch of a sound?
- Its speed.
- *Its frequency.
- How far it has travelled.
- The material of the ear.
>> More wiggles per second gives a higher note.

## 3
**Wavelength by hand.** From $\lambda = v/f$, using $v = 343$ m/s:

| Sound | Frequency | Wavelength |
|---|---|---|
| Lowest audible | 20 Hz | 17 m |
| Concert A | 440 Hz | 0.78 m |
| Highest audible | 20,000 Hz | 1.7 cm |

Long waves bend round corners and pass walls more easily, which is why you hear a bass beat next door but not the words.

**Thunder.** Light reaches you at once; sound takes about 3 seconds per kilometre. If you count 6 seconds between flash and bang, the strike was about 2 km away.

**Loudness.** The decibel scale is logarithmic: $L = 10\log_{10}(I / I_0)$, where $I_0 = 10^{-12}$ W/m² is roughly the faintest audible sound. Every 10 dB is ten times the intensity. A quiet whisper (30 dB) against a normal conversation (60 dB): a difference of 30 dB means 1,000 times the intensity. Doubling the intensity adds only 3 dB.

**How the ear works.** The eardrum moves three tiny bones, which pass the vibration to the fluid-filled cochlea. Along its coiled length, a membrane is stiff and narrow at one end and wide and floppy at the other, so each position responds best to one frequency. Hair cells along it send signals to the brain, so the ear already splits sound into pitches.

?? A sound is 20 dB louder than another. How many times greater is its intensity?
- 2 times
- 20 times
- *100 times
- 400 times
>> Every 10 dB is a factor of 10, so 20 dB is 10 × 10 = 100.

## 4
**Under the hood (specialist).**

**Speed from material properties.** $v = \sqrt{B/\rho}$, where $B$ is the bulk modulus (how hard the material is to compress) and $\rho$ its density. For air treated as an ideal gas, $v = \sqrt{\gamma P / \rho}$ with $\gamma = 1.4$: $\sqrt{1.4 \times 101{,}325 / 1.204} \approx 343$ m/s. Newton had assumed the squeezes stay at constant temperature and got a value about 15 per cent too low; Laplace showed in the early 1800s that they are too quick to exchange heat, which fixes the value.

**Walls.** A wall passes sound by being pushed and shaking itself. By the "mass law", doubling a wall's mass, or the frequency, cuts the sound that gets through by about 6 dB. That is why thin walls pass bass and thick ones help.

**Hearing.** The cochlea behaves like a bank of filters spread along a membrane, with outer hair cells acting as small amplifiers that sharpen tuning. Sounds are heard across a huge range: the loudest bearable sound has about $10^{12}$ times the intensity of the faintest. Hearing loss from loud noise is mostly damage to those hair cells, which do not regrow in humans.

**Measuring.** A microphone's membrane turns pressure into voltage. Digital audio samples it, at 44,100 times per second for a CD, enough to capture everything up to 22,050 Hz.

**Where AI meets it.** Speech recognition systems turn sound into a picture of frequency against time, called a spectrogram, then read it with a network, much like an image model reads a picture ([[speech]], [[fourier-physics]]). Whisper (Radford and colleagues, 2022), for example, was trained on about 680,000 hours of audio, and takes a log-Mel spectrogram, a version that spaces the frequencies the way ears do. The copy is partial: the Mel scale mimics the ear, but the model has no ears and no body. Separating one voice from background noise is closely related to the problem of signal and noise ([[noise-signal]]).

?? Why is the speed of sound in air about 343 m/s, and not lower?
- Because sound only travels in warm air.
- *Squeezes in air are too quick to swap heat, so the air is stiffer than Newton assumed, which raises the speed.
- Because air is heavier than water.
- Because pitch decides the speed.
>> Laplace's correction for rapid compressions gave the right value.

## 5
**Open problems in the field.**

**The cocktail party problem.** Cherry (1953) asked how we follow one voice in a noisy room. Brains use the direction of the sound, differences in pitch and timing, and visual cues from the speaker's lips. No one has a complete account of how this works, though experiments with brain recordings show that cortex activity tracks the voice a person attends to.

**Hearing without hair cells.** Gene therapy and cell regeneration are being tested as ways to restore hearing lost with the death of hair cells. Cochlear implants help many people, but do not give the full richness of natural hearing.

**Sound at the extremes.** Seismic waves, sound in the Sun, and sound in a gas of ultra-cold atoms all follow ideas like the ones above ([[seismic-waves]]).

**Meeting with AI.** Speech recognition is now good in quiet conditions but still gets worse with accents, overlapping speakers and rare languages. Separating several speakers, and doing it fast enough for hearing aids, is an active area. Another open question is how much an audio model needs to understand about physical sound, such as rooms and echo, to behave well in real places.

Open: how brains pick out one voice, how to repair the cochlea, and how to make listening machines work for every voice.

?? What problem did Cherry (1953) describe?
- How to measure the speed of sound.
- *How people follow one voice among many in a noisy room.
- How to make a louder speaker.
- How bats fly.
>> It is still not fully explained how the brain separates one sound source from others.

@@ doppler
say: When a source of waves moves towards you the waves bunch up and the pitch or colour shifts higher, and when it moves away they stretch and it shifts lower.
mixup: The pitch does not change for the driver of the ambulance, and the siren does not actually change its note. The shift happens because of the relative motion between source and listener. Also, the "redshift" of distant galaxies is mostly the stretching of space, not galaxies speeding through space, even though the effect looks alike.
real: In 1845 the Dutch scientist Christophorus Buys Ballot tested Christian Doppler's idea of 1842 by putting trumpet players on an open railway wagon pulled by a locomotive between Utrecht and Maarssen, while listeners with musical training stood by the track. The listeners judged the note to be higher as the train approached and lower as it left, which confirmed that the pitch shifts with motion.

## 1
Stand by a pond and drop a pebble every second in the same spot. The ripples spread out in neat circles, evenly spaced. Now walk along the bank while dropping a pebble every second. In front of you the ripples crowd together, because you have moved towards the earlier rings. Behind you they are stretched far apart.

A siren works the same way. As the ambulance rushes towards you, each pulse of sound is released a little closer than the one before, so the pulses reach your ear faster than usual and the pitch rises. After it passes, each pulse starts further away, so they arrive less often and the pitch drops.

That change is the **Doppler effect**. It happens with any wave: sound, light, water.

?? Why does the siren sound lower after the ambulance has passed?
- The siren gets quieter, which lowers the pitch.
- *Waves from a receding source arrive further apart, so fewer reach your ear each second.
- The driver changes the note.
- Sound travels more slowly away from you.
>> A lower rate of arriving waves is a lower frequency, which you hear as a lower pitch.

## 2
The **Doppler effect** is the change in the frequency of a wave when the source and the observer are moving relative to each other.

- Moving closer: frequency goes up (higher pitch; for light, towards blue).
- Moving apart: frequency goes down (lower pitch; for light, towards red).

The bigger the speed compared with the speed of the wave, the bigger the shift ([[speed-velocity]], [[wave-speed]]). For sound, an ambulance at 30 m/s is nearly a tenth of the speed of sound, so the change is obvious. For light, the speed of galaxies is tiny against light, so the shift is small but measurable.

**Where you meet it.** Police speed guns, weather radar that finds the rain's motion, blood-flow ultrasound, and astronomers who find planets round other stars ([[exoplanets]]) and measure how galaxies move ([[expanding-universe]]).

**What it is not.** It is not an echo, and the siren does not become louder or quieter because of the shift itself.

**How to think about it.** Count the wave crests that arrive each second. If you move towards the crests you meet more each second. If you move away, you meet fewer. The frequency you receive is just the crest count. Moving and still observers disagree only about that count.

?? A star moves away from Earth. What happens to its light?
- It shifts towards the blue end.
- *It shifts towards the red end.
- It does not change at all.
- It gets turned into radio waves.
>> Waves from a receding source are stretched, which means longer wavelengths, so redder light.

## 3
**The siren.** For a source moving at speed $v_s$ towards a still listener, with sound speed $v$:

$$f' = f\,\frac{v}{v - v_s} \qquad\text{(approaching)}, \qquad f' = f\,\frac{v}{v + v_s} \qquad\text{(receding)}$$

Take a 700 Hz siren, an ambulance at 30 m/s and $v = 343$ m/s.

- Approaching: $700 \times 343/313 \approx 767$ Hz.
- Receding: $700 \times 343/373 \approx 644$ Hz.

The listener hears a drop of about 123 Hz, around three semitones, as it passes.

**For light**, when speeds are far below the speed of light $c$, the shift is $\Delta\lambda/\lambda \approx v/c$.

**A planet's pull on its star.** Jupiter makes the Sun wobble at about 12.5 m/s. That gives $v/c \approx 4 \times 10^{-8}$. For light of 500 nm, the wavelength shifts by about $2 \times 10^{-5}$ nm. Tiny, but today's spectrographs can detect such shifts, which is how planets are found without seeing them.

**Speed gun.** Radar reflects off the car, so the shift is doubled: $\Delta f = 2vf_0/c$. At 24 GHz and 30 m/s that is about 4.8 kHz, easy to measure.

?? A police radar gun sends 24 GHz at a car moving at 30 m/s. Roughly what frequency shift does it measure?
- 12 Hz
- 160 Hz
- *About 4.8 kHz
- About 24 GHz
>> The shift is $2 v f_0 / c = 2 \times 30 \times 24\times10^9 / 3\times10^8 \approx 4{,}800$ Hz.

## 4
**Under the hood (specialist).**

**Sound versus light.** For sound the speed is relative to the air, so it matters whether the source or the listener moves: the two formulas differ. For light there is no medium, and only relative motion matters. The exact relativistic result for a source receding at speed $\beta c$ is

$$\frac{f'}{f} = \sqrt{\frac{1-\beta}{1+\beta}}$$

and it predicts a small shift even for motion at right angles to the line of sight, the "transverse" Doppler effect, which comes from time dilation.

**Redshift.** Astronomers write $z = (\lambda_{\text{obs}} - \lambda_{\text{emit}})/\lambda_{\text{emit}}$. Nearby, $z \approx v/c$. For distant galaxies, the shift is better understood as stretching of space while the light travels, not a Doppler shift, and the two are not the same once $z$ is large.

**Measuring radial velocity.** The "wobble method" finds exoplanets by watching the shift of hundreds of spectral lines in a star's light ([[diffraction-gratings]]). The first planet found round a Sun-like star, 51 Pegasi b (Mayor and Queloz, 1995), was found this way. An Earth-like planet would make the Sun move only about 9 cm/s, far below what is easy to measure.

**Practical limits.** The star's own surface churns, with spots and boiling gas that mimic small velocity changes of about a metre per second or more. Spectrographs are kept in temperature-stable chambers, and calibrated using a laser frequency comb, a ruler of evenly spaced lines.

**Medical use.** Doppler ultrasound sends sound at about a few megahertz, and measures the shift from red blood cells to show flow speed and direction in vessels, and in a baby's heart.

?? Why is an Earth twin hard to find with the wobble method?
- Earth-like planets have no gravity.
- *It makes its star move at only about 9 cm/s, which is smaller than the stellar surface noise and the instrument's precision.
- The method works only for sound.
- Stars never move.
>> The signal is tiny compared with random motion on the star itself.

## 5
**Open problems in the field.**

**Telling planets from starspots.** The biggest block to finding Earth-like planets by Doppler shift is stellar activity. Researchers use statistical models of the noise, and extra measurements of the star's magnetic activity, to separate planet signals. Machine-learning methods are being tried for this, though they need care to avoid inventing signals.

**Redshift drift.** Sandage (1962) pointed out that, as the universe expands, the redshift of a given galaxy should change very slowly, by an amount of the order of centimetres per second over a decade. Measuring it would show the expansion directly in real time. Next-generation telescopes are being designed with that in mind ([[expanding-universe]]).

**Relativistic puzzles.** Whether to call cosmological redshift a "Doppler shift" is a long-standing debate in teaching and in physics. Many cosmologists say the expansion of space is a more accurate account, while others stress that the two descriptions agree locally.

**Meeting with AI.** Radar-based systems in cars and in gesture sensing use Doppler shifts as input to neural networks, which can tell a walking person from a cyclist from the pattern of shifts. This is an engineering use rather than a deep link.

Open: finding Earth twins, measuring the expansion of the universe in real time, and clean ways of separating real signals from noise.

?? What did Sandage (1962) propose?
- That the Sun is a double star.
- *That the redshift of a distant galaxy should slowly drift as the universe expands, which could be measured over years.
- That sound travels faster than light.
- That planets cannot affect stars.
>> The effect is tiny, but over decades it would show the expansion in real time.

@@ standing-waves
say: A wave trapped between two ends can only fit certain patterns, and those patterns fix the notes of musical instruments.
mixup: A standing wave is not a wave that stands still. The medium is moving, and the wave pattern is made of two waves going in opposite directions. The points that stay still are called nodes.
real: In 1787 the German physicist Ernst Chladni published his work on sound figures. He sprinkled sand on a metal plate and drew a violin bow across its edge. The sand jumped away from the parts that moved and collected on the parts that stayed still, drawing clear patterns of lines. Different notes gave different patterns, which showed that a vibrating plate settles into a fixed set of standing waves.

## 1
Tie one end of a skipping rope to a post and shake the other end. If you shake at just the right speed, the rope forms a neat shape: a big smooth arc up and down, with the ends still. Shake twice as fast and it makes two arcs, with a still point in the middle. Any other speed and the rope just flails.

A guitar string is the same. It is held at both ends, so only some wiggles fit. The simplest wiggle gives the main note. Others, with two, three or more arcs, give higher notes at the same time. The note you hear is the main wiggle plus quiet higher ones.

This is a **standing wave**, and the extra notes are its **harmonics**.

?? Why does a string make a mix of notes at once?
- Several strings are hidden inside it.
- *A string vibrates in its main pattern and in higher ones at the same time.
- The air adds extra notes.
- The ear invents the higher ones.
>> The string can hold many standing patterns together, and each adds its own note.

## 2
A **standing wave** appears when waves travelling in opposite directions add together ([[wave-interference]]). Between two fixed ends, a wave reflects back and forth, and only wavelengths that fit a whole number of half-wavelengths into the length survive. Others cancel themselves out.

- **Nodes**: points that stay still.
- **Antinodes**: points that swing the most.
- **First harmonic**: the simplest pattern, with the lowest frequency.
- **Higher harmonics**: whole-number multiples of that frequency: 2, 3, 4 times and so on.

For a string of length $L$ fixed at both ends, the notes are $f_n = n\,v/2L$, with $n = 1, 2, 3$ and so on. A shorter string, a tighter string, or a lighter one all give higher notes.

**Where you meet it.** Every stringed and wind instrument, the fixed shape of a drum skin, the microwave oven, and the laser, which keeps light bouncing between two mirrors. In atoms, electrons also behave as waves that fit around the nucleus, which is why they have only certain energies ([[atomic-energy-levels]]).

**How to think about it.** Boundaries pick the notes. The same wave speed gives many possible frequencies, and the ends of the space decide which are allowed ([[wave-speed]]).

?? What happens to the note of a string if you press a finger to make the vibrating part half as long?
- It drops by an octave.
- *It rises by an octave, to twice the frequency.
- It stays the same.
- It becomes quieter but not different.
>> Frequency is proportional to $1/L$, so halving the length doubles it.

## 3
**A guitar string by hand.** An open A string vibrates at 110 Hz. The sounding length is 0.65 m.

1. The wave on the string has wavelength $\lambda = 2L = 1.30$ m.
2. Its speed is $v = f\lambda = 110 \times 1.30 = 143$ m/s.
3. Harmonics: 110, 220, 330, 440, 550 Hz and so on.

Pressing at the 12th fret halves the length to 0.325 m, so the lowest note is 220 Hz, an octave higher.

**A pipe.** A tube open at both ends, like a flute, fits the same series as a string. A tube closed at one end, like a clarinet, only supports the odd harmonics, 1, 3, 5 times the lowest frequency, which is why a clarinet sounds hollow. Its lowest note is $f = v/4L$, so a 0.17 m closed tube gives about $343/0.68 \approx 500$ Hz.

**Measuring the speed of light with chocolate.** A microwave oven makes a standing wave at 2.45 GHz. Remove the turntable and heat a flat slab of chocolate. The melted spots, the antinodes, lie about 6 cm apart, half a wavelength. So $\lambda \approx 12$ cm, and $c = f\lambda = 2.45\times10^{9} \times 0.12 \approx 2.9 \times 10^{8}$ m/s, close to the true value.

?? For the 110 Hz string, what is the second harmonic?
- 55 Hz
- *220 Hz
- 330 Hz
- 440 Hz
>> The second harmonic is twice the lowest frequency.

## 4
**Under the hood (specialist).**

**The maths.** A string obeys the wave equation $\partial^2 y/\partial t^2 = v^2\, \partial^2 y/\partial x^2$ with $v = \sqrt{T/\mu}$, where $T$ is the tension and $\mu$ the mass per unit length. With the ends fixed ($y = 0$ at $x = 0$ and $L$), the solutions are $y_n(x,t) = A_n \sin(n\pi x/L)\cos(2\pi f_n t)$. Any real motion is a sum of these modes ([[fourier-physics]]).

**Real strings are not ideal.** Stiffness lifts the higher harmonics slightly above exact multiples: $f_n \approx n f_1\sqrt{1 + Bn^2}$. In pianos this inharmonicity is why the top strings are tuned a little sharp, a practice called stretch tuning.

**Which modes sound?** Where you pluck decides it. Plucking in the middle removes the even harmonics, since they have a node there. Plucking near the bridge gives a thin, bright tone with many harmonics. The body of the instrument then shapes the sound with its own resonances.

**Damping and Q.** Each mode loses energy. The quality factor $Q$ is the number of oscillations before the energy falls by a fixed fraction. A high Q means a pure, long ringing note, as in a bell.

**Other places.** A laser cavity of length $L$ supports light modes spaced by $c/2L$ in frequency. The same idea also describes standing waves in rooms (room modes, which make some bass notes boom).

**Where AI meets it.** The link is a loose analogy. The positional encoding in the original transformer (Vaswani and colleagues, 2017) uses sine and cosine waves of many frequencies to mark each token's position, in a pattern that looks like a set of harmonics ([[positions]]). Nothing is trapped between ends; the borrowing is the idea that a position can be described by many waves of different frequency. Separately, differentiable digital signal processing (Engel and colleagues, 2020) builds music models out of oscillators and filters that a network can control.

?? Why does plucking a string at its middle give a hollow sound with no even harmonics?
- The middle is always loud.
- *Even harmonics have a node at the middle, so plucking there cannot excite them.
- The string is silent in the middle.
- The ear removes them.
>> A pluck puts energy only into the modes that are free to move at the plucked point.

## 5
**Open problems in the field.**

**Can you hear the shape of a drum?** Kac (1966) asked whether the set of all a drum's notes tells you its shape. Gordon, Webb and Wolpert (1992) found two differently shaped drums that have exactly the same notes, so the answer in general is no. Which shapes are fixed by their sound is still being studied.

**Instrument physics.** How violins, pianos and guitars really make sound, with strings, bridge, body and air all interacting, can be simulated but not fully predicted. Why some old violins are loved is still argued over, and blind tests have shown the difference to be small and hard to pin down.

**Waves as particles.** de Broglie (1924) suggested that electrons are waves, and Schrödinger's equation gave the standing-wave picture of atoms ([[quantum-wavefunction]]). The wave picture works, but what the wave "is" remains debated.

**Meeting with AI.** Physical modelling synthesis builds instrument sounds from equations of strings and tubes. Neural networks can now learn to imitate them, or tune their settings to match a recording. Whether the learned versions respect real physics, for example the right behaviour at the ends, is not guaranteed, and there is work on building physical rules into the networks.

Open: which shapes are fixed by their sound, the full physics of real instruments, and how best to combine physics with learning.

?? What did Gordon, Webb and Wolpert (1992) show?
- Drums cannot make notes.
- *Two differently shaped drums can have exactly the same set of notes.
- Strings have no harmonics.
- Sound travels faster in drums.
>> So in general you cannot recover a drum's shape from its sound alone.

@@ fourier-physics
say: Any wave shape, however complicated, can be built by adding plain sine waves of different frequencies, heights and timings.
mixup: A list of pure tones is not a made-up summary of the sound. It is a complete, exact description: you can rebuild the original from it. But a pure tone going on forever is a mathematical object; a real note that starts and stops is spread over a range of frequencies.
real: Magnetic resonance imaging (MRI) is built on this idea. The scanner uses magnetic fields that change from place to place, so that signals from different positions in the body come back at slightly different frequencies. The computer records the mixed signal and takes its Fourier transform, which sorts the signal out by frequency and so by position, and draws the image. Paul Lauterbur and Peter Mansfield shared the 2003 Nobel Prize in Physiology or Medicine for the discoveries that made this possible.

## 1
Press three piano keys together. You hear one rich sound, but you can also, with a little practice, pick out the three notes inside it. Your ear is doing something clever: it splits one tangled sound into its separate pure tones.

Physicists have a way of doing exactly this on paper. A pure tone is the smoothest wave there is, a sine wave. The big discovery is that you can build any sound, even a whole orchestra, by stacking up enough sine waves: some tall, some small, some slow, some fast, some starting a little late.

So a recording of an orchestra can be written as a long list: "this much of 100 hertz, that much of 220 hertz...". The list and the sound carry exactly the same information. The method that turns a wave into its list is called **Fourier analysis**.

?? How can a whole orchestra be written as a list of pure tones?
- Each instrument plays only one pure tone.
- *Any wave can be built by adding sine waves, so a list of how much of each frequency is present describes it fully.
- Only simple sounds can be listed.
- The list is just a rough guess of the sound.
>> The list of pure tones and the original wave contain exactly the same information.

## 2
**Fourier analysis** says that any wave can be written as a sum of sine waves. Each one has a **frequency**, an **amplitude** (how tall) and a **phase** (when it starts). The collection of amplitudes at each frequency is the wave's **spectrum**.

Two views of the same wave:

- **Time view**: how the pressure or voltage changes second by second.
- **Frequency view**: how much of each pure tone is inside.

You can switch between them without losing anything. The maths behind this is the [[fourier|Fourier transform]].

**Where you meet it.** Music software and equalisers (turn up the bass), MP3 and other audio compression, JPEG images, MRI, radio, and speech recognition all split signals into frequencies ([[speech]], [[images]]).

**What it is not.** It is not a claim that sound "really is" sine waves, only that sine waves are a convenient set of building blocks. A different set, such as wavelets, can sometimes do the job better.

**How to think about it.** A prism splits white light into a rainbow, showing how much of each colour is in it. Fourier analysis is a prism for any wave. The simplest waves are the ones from [[standing-waves]]: a string's harmonics are the sine waves that add up to its sound. And the maths for sound and light is the same, since both are waves ([[wave-interference]]).

?? What does the frequency view of a sound show?
- The loudness at each second.
- *How much of each pure tone is inside the sound.
- The shape of the room.
- The speed of the sound.
>> It is a list of amplitudes, one for each frequency.

## 3
**Building a square wave.** A square wave jumps between $+1$ and $-1$. Fourier found it equals

$$\frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)$$

Only odd harmonics appear, each weaker by $1/n$. Check at $x = \pi/2$, where the square wave equals 1 and $\sin(n\pi/2)$ alternates $+1, -1, +1, \ldots$:

| Terms used | Sum inside brackets | Times $4/\pi$ |
|---|---|---|
| 1 | 1 | 1.273 |
| 2 | $1 - 1/3 = 0.667$ | 0.849 |
| 3 | $0.667 + 0.2 = 0.867$ | 1.104 |
| 4 | $0.867 - 0.143 = 0.724$ | 0.922 |

The totals swing around 1 and settle down as more terms are added. Near the sharp jumps, a small overshoot of about 9% never goes away, known as the Gibbs effect.

**Sampling.** A CD takes 44,100 measurements a second. The Nyquist rule says you can capture every frequency up to half the sampling rate, here 22,050 Hz, just above what people hear. Higher frequencies, if present, would appear as false lower ones, so they are filtered out first.

**The trade-off.** A short burst has a wide spread of frequencies; a narrow band of frequencies needs a long wave. You cannot have a sound that is both exactly timed and exactly pitched.

?? A recording is sampled 48,000 times per second. What is the highest frequency it can capture correctly?
- 48,000 Hz
- 96,000 Hz
- *24,000 Hz
- 12,000 Hz
>> The limit is half the sampling rate, the Nyquist frequency.

## 4
**Under the hood (specialist).**

**The maths.** The Fourier transform of a signal $x(t)$ is $X(f) = \int x(t)\,e^{-2\pi i f t}\,dt$. For $N$ samples, the discrete version, the DFT, takes $N^2$ steps. The fast Fourier transform (Cooley and Tukey, 1965) cuts this to about $N\log N$, which made frequency analysis cheap. Gauss had found the same trick around 1805 but did not publish it.

**Key properties.** The transform is linear. Shifting a signal in time only changes the phases. Convolution in time becomes multiplication in frequency, which is why filters are easy to understand in the frequency view ([[convolution]]). Energy is the same in both views (Parseval's theorem).

**Time and frequency together.** To see how a changing sound's pitch moves, cut it into short overlapping windows and take the transform of each. The result is a **spectrogram**. A longer window gives finer frequency detail but blurs the timing, a direct case of the trade-off above: the product of the spread in time and in frequency can be no smaller than $1/4\pi$.

**In the real world.** MP3 files use a related transform and drop frequencies that louder neighbours would hide from the ear. MRI fills a grid of frequency values (called k-space) and applies the inverse transform. X-ray crystallography reads patterns that are Fourier transforms of atoms' positions, though the phases are lost and must be recovered, the famous "phase problem".

**Where AI meets it.** The links are real and varied.

- Speech and audio models take spectrograms as input ([[speech]]).
- Convolutional networks apply filters, and the convolution theorem shows these are controls on frequencies ([[convolution]]).
- Networks tend to learn smooth, low-frequency patterns first, a "spectral bias" (Rahaman and colleagues, 2019). Tancik and colleagues (2020) showed that feeding coordinates through sine and cosine "Fourier features" lets small networks fit fine detail in images and 3D scenes.
- FNet (Lee-Thorp and colleagues, 2021) replaced attention layers with Fourier transforms and kept much of the accuracy for less cost ([[attention]]).
- Fourier neural operators (Li and colleagues, 2020) learn to solve physics equations by working in frequency space.

The analogy is closest in the first and last items. In "Fourier features" the model is given the frequencies; in a trained network, nobody has shown that it is "doing" Fourier analysis inside.

?? What does the fast Fourier transform change?
- It makes sound louder.
- *It cuts the work for $N$ samples from about $N^2$ steps to about $N\log N$.
- It removes the need for sampling.
- It turns sound into light.
>> The speed-up made frequency analysis cheap enough for everyday use.

## 5
**Open problems in the field.**

**Phase and the shape of things.** In X-ray and electron imaging, detectors record only the strength of waves, not their phases, so recovering structure means solving a hard inverse problem. Methods exist, but they can fail or give several answers, and are active research.

**Beyond sine waves.** For signals that change quickly, such as speech or seismic recordings, wavelets and other sparse "dictionaries" can describe the data with fewer numbers. Compressed sensing (Candes, Romberg and Tao, and Donoho, around 2006) showed that a signal with few frequencies can be recovered from far fewer samples than the Nyquist rule suggests, which sped up MRI scans.

**Meeting with AI.** Research asks why networks have a spectral bias and whether it helps or hurts generalisation, and how to build models that process very long audio or video efficiently using frequency-based layers. Neural operators raise the question of whether learned solvers can be trusted far outside their training data, since they are only as good as the examples they saw.

**Learning from the ear.** Helmholtz (1863) proposed that the ear acts like a frequency analyser. Modern work shows the cochlea does more than a plain Fourier transform, with active amplification and nonlinear effects, so it is only a first approximation.

Open: the best ways to represent changing signals, trustworthy learned solvers, and how much the brain's processing resembles Fourier analysis.

?? What did compressed sensing show?
- That the Nyquist rule is always wrong.
- *A signal with few frequencies can be recovered from far fewer samples than the Nyquist rule suggests.
- That MRI cannot work.
- That all signals are sine waves.
>> If the signal is sparse in some basis, clever recovery needs fewer measurements.

@@ em-spectrum-bands
say: Radio, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays are the same kind of wave, and differ only in wavelength, frequency and the energy of each packet.
mixup: "Radiation" does not always mean danger. Radio waves and visible light are radiation too. What matters is the energy of each packet of light and how much arrives: only ultraviolet and above can break chemical bonds directly, though even radio can heat you if it is strong enough.
real: In 1800 the astronomer William Herschel passed sunlight through a prism and placed thermometers in each colour. He saw the temperature rise towards the red end, and then found it rose further still in the dark space past the red, where no colour could be seen. This was the discovery of infrared light. A year later Johann Ritter found that the dark region beyond violet blackened silver chloride, which led to the discovery of ultraviolet light.

## 1
Think of a piano keyboard. Low keys on the left make slow, long, deep waves; high keys on the right make fast, short, thin ones. It is all one instrument: the keys differ only in how fast they vibrate.

Light is like that. Radio waves are the lowest keys: very long and slow. Then come microwaves, infrared, the rainbow of visible light, ultraviolet, X-rays and the highest keys of all, gamma rays. Together they make the **electromagnetic spectrum**, and all of them travel at the same speed in empty space.

Our eyes only see one small band, a few notes in the middle. The rest is invisible to us, but it is just as real, and each band has its own uses and its own risks.

?? What makes radio waves and X-rays different from each other?
- X-rays are made of a different substance.
- *Only the wavelength, frequency and energy differ; they are the same kind of wave.
- Radio waves travel faster.
- X-rays need air to travel.
>> All are electromagnetic waves, and their position on the spectrum comes from their wavelength.

## 2
All the bands are electromagnetic waves ([[em-light]]), which travel at the same speed in a vacuum, about 300,000 kilometres per second. So wavelength and frequency are tied: $c = f\lambda$ ([[wave-speed]]). Shorter wavelength means higher frequency, and higher energy for each packet of light (a **photon**).

| Band | Typical wavelength | Used for |
|---|---|---|
| Radio | metres to kilometres | broadcast, wi-fi (also microwaves) |
| Microwave | millimetres to centimetres | ovens, radar, phones |
| Infrared | micrometres | remote controls, heat cameras |
| Visible | 400 to 700 nanometres | seeing |
| Ultraviolet | 10 to 400 nanometres | sunburn, sterilising |
| X-ray | 0.01 to 10 nanometres | medical imaging |
| Gamma | smaller than 0.01 nanometres | cancer treatment, astronomy |

The edges are loose conventions, and bands overlap.

**Why one is safe for a phone and another needs a lead apron.** A photon's energy rises with frequency. Radio and microwave photons have far too little energy to knock electrons out of atoms or break DNA. X-ray and gamma photons carry thousands of times more, enough to damage cells. That is **ionising** radiation. Lead stops it because its dense atoms absorb the photons.

**How to think about it.** Ask two questions of any beam: how much energy does each photon carry, and how many photons arrive? The first sets what the beam can do to a molecule, the second sets how much heating it does.

?? Why does a lead apron protect against X-rays but not matter much for wi-fi?
- Wi-fi is invisible.
- *X-ray photons carry far more energy and can damage cells, and dense lead absorbs them; wi-fi photons carry too little to ionise.
- Lead blocks wi-fi completely.
- Wi-fi signals are slower.
>> Photon energy rises with frequency, and only high-energy photons ionise atoms.

## 3
**Photon energy by hand.** $E = hf = hc/\lambda$, and a handy form is $E \approx 1240 / \lambda$ in electron-volts, with $\lambda$ in nanometres.

- Phone at 1.8 GHz: $E = 6.63\times10^{-34} \times 1.8\times10^{9} \approx 1.2\times10^{-24}$ J, about $7\times10^{-6}$ eV.
- Green light at 500 nm: $E = 1240/500 \approx 2.5$ eV.
- UV at 250 nm: $E \approx 5.0$ eV.
- X-ray at 0.1 nm: $E \approx 12{,}400$ eV.

The X-ray photon carries about 1.7 billion times the energy of the phone photon. Typical chemical bonds need a few electron-volts to break, and ionising an atom takes roughly 10 eV or more. UV at 5 eV can already damage DNA, which is why sunscreen matters, while a phone photon is hundreds of thousands of times too weak to do such damage, one photon at a time.

**Number versus energy.** A 1,000 W microwave oven sends out around $10^{27}$ photons a second, each tiny. They do not damage molecules, but they shake water molecules, and that heats food. So high power can heat you even with harmless photons, which is why exposure limits exist for strong radio sources.

**Where the sun shines.** Sunlight peaks in the visible band, because the Sun's surface is about 5,800 K ([[blackbody]]).

?? A photon of 400 nm light has about what energy?
- 0.003 eV
- *3.1 eV
- 31 eV
- 3,100 eV
>> $1240/400 = 3.1$ eV.

## 4
**Under the hood (specialist).**

**Absorption by the atmosphere.** Air passes radio waves, some microwaves, visible light and parts of infrared, and blocks most UV, X-rays and gamma rays. That is why X-ray and UV telescopes must go to space, and it makes life on the ground possible. Water vapour, carbon dioxide and methane absorb in the infrared, which is the greenhouse effect ([[greenhouse]]).

**How bodies interact.** At radio frequencies, tissue is heated through the movement of charged particles and water. Regulators set limits on the rate of heating, measured as specific absorption rate, of the order of 1.6 to 2 watts per kilogram for phones. For ionising radiation the unit is the sievert: natural background averages about 2 to 3 millisieverts a year, and a chest X-ray is about 0.1 millisievert.

**Sources.** Radio waves come from oscillating currents in antennas. Infrared comes from the thermal motion of atoms ([[blackbody]]). Visible and UV light come from electrons changing energy levels in atoms ([[atomic-energy-levels]]). X-rays come from fast electrons slowing down in metal, and gamma rays from atomic nuclei.

**Detecting.** Antennas for radio, bolometers for infrared, silicon sensors for visible light, scintillators and Geiger counters for high-energy photons. Each band needs different technology.

**Limits of the picture.** The "bands" are partly history: X-rays and gamma rays overlap, and are told apart by where they come from, not their wavelength. The wave picture works well for radio and the particle picture for gamma rays, with both meeting in quantum theory ([[photoelectric]]).

?? Why are X-ray telescopes placed in space?
- X-rays only exist in space.
- *Earth's atmosphere absorbs most X-rays before they reach the ground.
- They need very low temperature.
- Because they are too slow on the ground.
>> The air blocks high-energy photons, so the sky is dark in X-rays from the ground.

## 5
**Open problems in the field.**

**The terahertz gap.** Between microwaves and infrared lies a band, roughly 0.1 to 10 terahertz, that is hard to make and detect efficiently. Sources are weak or bulky, but the band could allow security scanning, fast wireless links and new tools for chemistry. Work on better sources and detectors continues.

**Whole-sky astronomy.** Telescopes now watch the sky in every band, and also catch gravitational waves and neutrinos. In 2017, a pair of neutron stars merging was seen in gravitational waves and then in light across the spectrum, from gamma rays to radio, a landmark of multi-band astronomy ([[gravitational-waves]]). Fast radio bursts, millisecond flashes of radio waves from distant galaxies, were first reported by Lorimer and colleagues in 2007, and their sources are still not fully understood.

**Exposure and health.** Evidence for harm from non-ionising radio waves at levels below heating limits is weak and continues to be reviewed by health agencies. Nothing has been shown, but long-term studies are hard to run, so the question is checked rather than closed.

Open: how to fill the terahertz gap, what produces fast radio bursts, and how best to combine information from every band at once.

?? What was special about the neutron star merger of 2017?
- It was the first X-ray.
- *It was seen in gravitational waves and then across the spectrum from gamma rays to radio.
- It was heard on the radio only.
- It was found by the naked eye.
>> It showed how combining bands gives a fuller picture of one event.

@@ colour-vision
say: Colour is how our brain labels the mix of wavelengths reaching the eye, using three kinds of cone cell in the retina, each tuned to a different part of the spectrum.
mixup: Colour is not a property that light has on its own. Different mixtures of wavelengths can look identical (metamers), and the same surface can look different under different lights. A screen's red, green and blue are tuned to our eyes, not to the physics of light.
real: In 1861 James Clerk Maxwell showed a colour photograph, a tartan ribbon, at the Royal Institution in London. Thomas Sutton took three black-and-white pictures of the ribbon through red, green and blue filters, and Maxwell projected each one through a matching coloured light onto a screen. When the three images overlapped, the ribbon appeared in colour, though the result was imperfect because the plates of the day responded poorly to red. It was a demonstration that three kinds of colour signal are enough, which is how screens and cameras still work.

## 1
Imagine three friends who each love a different sort of music. One responds to low notes, one to middle notes, one to high notes, though their tastes overlap. You play a tune and ask each how much they liked it. Their three scores say a lot about the tune, even though none of them heard the whole thing.

The back of your eye has three kinds of colour-sensing cells, called **cones**. One kind responds most to long (reddish) wavelengths, one to medium (greenish) ones and one to short (bluish) ones. Light of any wavelength gives a different trio of scores, and the brain turns the trio into a colour.

That is why a screen only needs three colours of tiny lights: if it makes the same three scores as a real scene, your eye cannot tell the difference.

?? Why can three colours on a screen make every other colour?
- Every colour is really made of red, green and blue.
- *The eye reports colour using just three kinds of cone, so matching their three responses fools the brain.
- Screens use hundreds of hidden colours.
- Brains cannot tell colours apart anyway.
>> Colour is the brain's reading of three numbers, so three lights can reproduce almost any triple.

## 2
**Colour vision** begins with light of mixed wavelengths ([[em-spectrum-bands]]) falling on the retina, after the lens has focused it ([[optics-lenses]]). Two kinds of cells respond:

- **Rods**: very sensitive, work in dim light, see no colour.
- **Cones**: work in bright light, three types: **L** (long, peak about 565 nm), **M** (medium, about 535 nm) and **S** (short, about 420 nm).

Each cone type responds to a wide range of wavelengths, overlapping with the others. A single cone cannot tell colour: it only reports "how much light that suits me". The colour comes from comparing the three.

**Why it matters.** Screens, cameras, printers, paints and tests for colour blindness all rest on this. About 1 in 12 men and 1 in 200 women have reduced red-green discrimination, because one of the cone types is missing or shifted.

**What it is not.** There is no "red" in the light itself, only a wavelength; the sensation is made by eye and brain.

**How to think about it.** The eye turns an entire spectrum, which is a long list of numbers, into just three numbers. Many different spectra give the same three, and these are called **metamers**. A screen takes advantage of this: it makes a very spiky spectrum that your cones read as the same as a smooth natural one.

Printing works the other way, by absorbing: cyan, magenta and yellow inks take away light from white paper.

?? What are metamers?
- Two colours that are far apart.
- *Different mixtures of wavelengths that give the same three cone responses and so look identical.
- Cones that detect no colour.
- Colours that only animals see.
>> The eye samples a spectrum in only three places, so many spectra look alike.

## 3
**Matching yellow by hand.** The numbers here are made up for illustration; real cone curves are smoother and overlap more. Suppose the response of the (L, M) cones to one unit of light is:

| Light | L | M |
|---|---|---|
| Yellow, 580 nm (target, as seen) | 0.90 | 0.70 |
| Red lamp, one unit | 0.80 | 0.20 |
| Green lamp, one unit | 0.50 | 1.00 |

Mix $a$ of red and $b$ of green so the cones respond the same as to the yellow:

$0.8a + 0.5b = 0.90$ and $0.2a + 1.0b = 0.70$.

From the second, $b = 0.70 - 0.2a$. Substitute: $0.8a + 0.35 - 0.1a = 0.90$, so $a = 0.786$ and $b = 0.543$. Check: $0.629 + 0.271 = 0.90$ and $0.157 + 0.543 = 0.70$.

Both amounts are positive, so a screen can make it. Your brain has no way to tell this mix from true yellow light.

**When it fails.** For a very pure blue-green, the sum needs a negative amount of red: you would have to take red away. Screens cannot do that, so the most vivid colours fall outside the range of any three-lamp screen (its **gamut**). Standard screens, called sRGB, cover well under half of the colours we can see.

**Colour blindness.** If the M cones are missing, the L and M pair cannot be told apart: reds and greens collapse together.

?? In the worked example, what would a negative amount of one lamp mean?
- A louder lamp.
- *That the colour cannot be made by adding the three lamps, because you would have to remove light.
- That the lamp is broken.
- That the colour is invisible.
>> Screens can only add light, so such colours lie outside their gamut.

## 4
**Under the hood (specialist).**

**Measuring.** Colour matching experiments by Wright and Guild in the late 1920s had observers adjust three lamps to match test lights. From these, the CIE defined in 1931 a standard way to write any colour as three numbers (the XYZ system) and the famous horseshoe diagram. Today's displays and cameras use spaces built on it, such as sRGB, Display P3 and Rec. 2020.

**Biology.** The L and M cone proteins are encoded on the X chromosome and are very similar, which is why red-green colour blindness is more common in men. Cone signals are recombined in the retina into opponent channels: light against dark, red against green, blue against yellow. This explains why we never see a "reddish green".

**Colour constancy.** A banana looks yellow in sunlight and in a kitchen lamp, though the light reaching your eye differs a lot. The brain estimates the light and subtracts it. The 2015 photo of "the dress", seen as blue-and-black by some and white-and-gold by others, showed that people assume different lighting.

**Other eyes.** Many birds have a fourth cone type reaching into the ultraviolet. Mantis shrimps have 12 or more kinds of receptor but, as Thoen and colleagues (2014) found, they are surprisingly poor at telling close colours apart, so more receptor types do not simply mean better colour sight. Whether some women have a working fourth cone, and so see more colours, is claimed but not firmly settled.

**Where AI meets it.** The link is a direct one in engineering.

- Cameras copy the eye by using red, green and blue filters over their sensors. A digital image is three arrays of numbers, one per channel, and image models read those ([[images]], [[vision]]).
- JPEG and video compression store colour at lower detail than brightness (chroma subsampling, such as 4:2:0 using a quarter of the colour samples), because our eyes see fine detail in brightness better than in colour ([[compression]]).
- Models trained on photos inherit the camera's three-colour view. They cannot use the extra spectral detail that crop or mineral surveys capture with hyperspectral cameras, unless given that data.

A model's "seeing" is not like ours: it has no cones and no brain's colour constancy, though it can learn something like it from data.

?? Why does JPEG store colour at lower resolution than brightness?
- Colour is not important to people.
- *Our eyes resolve fine detail in brightness much better than in colour, so the loss is hard to notice.
- Cameras cannot see colour in detail.
- It makes colours more accurate.
>> It saves space with little visible change, by matching the eye's limits.

## 5
**Open problems in the field.**

**Why do people see "the dress" differently?** Brainard and Hurlbert (2015) reviewed the evidence that observers make different unconscious assumptions about the light. That explains the split but not why different people choose different assumptions.

**Fixing colour blindness.** Mancuso and colleagues (2009) used gene therapy to give squirrel monkeys, which are red-green colour blind, a new type of cone. The monkeys began to pass colour tests, and the effect lasted for years. It showed that adult brains can use a new colour channel. Whether this can be made safe and effective in people is still being studied.

**What colour is.** Philosophers argue whether colour is in the object, the light, or the mind. Some say it is a property of the surface (how it reflects), others that it is a feeling and exists only in minds.  This is a real disagreement, not a settled one.

**Meeting with AI.** Do networks need colour constancy built in? It is learned only if training pictures vary enough in lighting. Models can fail when the colours differ from training, for example in medical stains. And research on capturing more than three channels asks when extra spectral data is worth the cost.

Open: individual differences in colour experience, treatments for colour deficiency, and how much machines can see beyond the three channels.

?? What did Mancuso and colleagues (2009) do?
- They built a new camera.
- *They gave colour-blind monkeys a new cone type by gene therapy, and the animals began to pass colour tests.
- They proved all humans see the same colours.
- They removed cones from mice.
>> The result suggested that adult brains can make use of a new colour channel.

@@ polarisation
say: Light waves wiggle across their path, and polarisation describes which way; a polarising filter only lets one direction through.
mixup: Polarised light is not a different kind of light, and a polarising filter is not a simple grille that blocks light "by size". Ordinary light is a mix of all wiggle directions. A filter selects one, so it always removes about half of normal light, and two filters at right angles can block everything.
real: In 1808 the French engineer and physicist Etienne-Louis Malus was looking through a calcite crystal at the Sun's reflection in the windows of the Luxembourg Palace in Paris. He noticed that as he turned the crystal, one of the two images of the window faded and the other brightened. He had found that reflection can polarise light, and coined the word "polarisation". The law of how a filter dims polarised light still carries his name.

## 1
Hold a long rope and shake it up and down through a fence made of vertical slats. The wiggles pass through easily. Now shake the rope from side to side: the slats stop it. The fence only lets wiggles in one direction through.

Light also wiggles across its path, and the direction of wiggle can be chosen. A **polarising filter** is like that fence, but for light. Sunlight bouncing off a lake or a road mostly wiggles sideways (horizontally). Sunglasses with a filter that allows only up-and-down wiggles block much of that glare, and let through the rest of the light that helps you see.

**Polarisation** is the name for the direction in which light wiggles.

?? Why do polarised sunglasses cut the glare off water?
- They darken all light equally.
- *Glare is mostly light wiggling horizontally, and the lenses only pass the vertical wiggle.
- They reflect the glare back at the water.
- They bend the light round the surface.
>> Reflection from a flat surface favours one direction of wiggle, and the filter removes it.

## 2
Light is an electromagnetic wave ([[em-light]]): an electric field that wiggles at right angles to the direction the light travels. That makes it a **transverse** wave, the kind where polarisation makes sense ([[wave-types]]). Sound in air is longitudinal, so it cannot be polarised.

- **Unpolarised light**: wiggles in all directions mixed, such as sunlight or a bulb.
- **Linearly polarised**: wiggles along one line.
- **Circularly polarised**: the wiggle direction turns round steadily as the light travels.

A **polariser** passes one direction and absorbs the rest.

**Where you meet it.** Sunglasses and camera filters (which cut glare and darken the sky), LCD screens, 3D cinema glasses and stress testing of transparent plastic. Bees use the polarisation of the blue sky to find their way, even when the Sun is hidden.

**What it is not.** It does not change the colour of light, and it is not a kind of dimming, though a filter does remove energy.

**How to think about it.** A polariser keeps the part of the wiggle that lines up with it, like keeping the shadow of a stick onto a line. Anything turned at right angles to it has no shadow, so is blocked. That one picture explains most of the effects.

?? Why can sound not be polarised?
- It is too slow.
- *Sound waves push along their path rather than across it, so there is no sideways direction to choose.
- Sound is not a wave.
- Only light has a frequency.
>> Polarisation needs a wiggle at right angles to the travel direction.

## 3
**Malus's law.** A polariser at angle $\theta$ to the light's polarisation passes the fraction $\cos^2\theta$ of its intensity:

$$I = I_0\cos^2\theta$$

**Why unpolarised light loses half.** The directions are all mixed, and the average of $\cos^2\theta$ over all angles is $1/2$.

**The three-filter puzzle.** Shine unpolarised light through three filters.

- Two filters at right angles: the first passes $1/2$, and the second sees light at $90^\circ$ and passes $\cos^2 90^\circ = 0$. The screen is dark.
- Now slide a third filter between them, turned $45^\circ$ from each. First filter: $1/2$. Second: $\cos^2 45^\circ = 1/2$, so $1/4$. Third: another $\cos^2 45^\circ = 1/2$, so $1/8$ of the original light gets through.

Adding a filter made light appear. The middle filter rotated the wiggle, so the last filter now had something to pass.

**Reflection and the best angle.** At Brewster's angle, $\tan\theta_B = n$, light reflected from a surface is completely polarised parallel to it. For water ($n = 1.33$): $\theta_B = \arctan 1.33 \approx 53^\circ$ from the vertical. Sun glare from a lake at about that angle is almost all horizontal wiggle, and polarised glasses remove it ([[reflection-refraction]]).

?? Unpolarised light of intensity 8 passes through a polariser, then a second polariser at 60 degrees to the first. What intensity emerges?
- 4
- *1
- 2
- 0
>> The first passes half: 4. The second passes $\cos^2 60^\circ = 1/4$ of that: 1.

## 4
**Under the hood (specialist).**

**Describing it.** A polarisation state is a two-number vector, the Jones vector, with each filter or wave plate a $2\times2$ matrix. A filter along the horizontal is $\begin{pmatrix}1&0\\0&0\end{pmatrix}$. Partly polarised light needs the four Stokes parameters, and the Poincaré sphere draws every state as a point.

**Ways to polarise.**

- Absorption: a plastic sheet whose long molecules are lined up, as in the polaroid film developed by Edwin Land from the late 1920s and 1930s.
- Reflection: Brewster's angle.
- Scattering: the sky is partly polarised, most strongly at 90 degrees from the Sun.
- Birefringence: crystals with two refractive indices split a beam into two polarisations, as in Malus's calcite. Wave plates use this to turn linear light into circular and back.

**How an LCD works.** Backlight passes a polariser, then a layer of liquid crystal that twists the polarisation by 90 degrees, then a second polariser crossed with the first. A voltage across a pixel straightens the crystals and stops the twist, so the light is blocked. Each pixel is a tiny light valve, and colour filters add colour ([[colour-vision]]).

**3D cinema.** One image is sent in left-circular and the other in right-circular light. The glasses have matching filters, so each eye sees only its own picture.

**Other uses.** Camera polarisers darken the sky and remove reflection from glass. Engineers find stress in plastic and glass by placing it between crossed polarisers, where stresses show as coloured bands.

**Where AI meets it.** The link is modest but real. Polarisation carries clues about the shape of a surface, since reflection depends on the angle. Kadambi and colleagues (2015) used polarisation cues to improve depth sensing of objects, and polarisation cameras now give vision systems extra information about glare, transparent objects and road surfaces ([[vision]]).

?? Why does a polarising camera filter darken the sky?
- It removes blue light.
- *Sky light is partly polarised, so a filter can block part of it while passing most of the light from other things.
- It points the camera upwards.
- It adds clouds.
>> Scattered sky light is partly polarised, most strongly at 90 degrees from the Sun.

## 5
**Open problems in the field.**

**Polarisation in the sky of the universe.** The Event Horizon Telescope published polarised images of the light round the black hole in the galaxy M87 (2021), tracing its magnetic field. The cosmic microwave background is also slightly polarised, and a special pattern called B-modes could be a mark of gravitational waves from the earliest moments. In 2014 the BICEP2 team announced such a signal, but a joint analysis with the Planck satellite in 2015 showed it could be explained by polarised dust in our own galaxy. The search for a genuine signal continues ([[cosmic-background]]).

**Quantum uses.** Photon polarisation is a standard way to carry a quantum bit, and tests of entanglement, such as those by Aspect and colleagues in the early 1980s, used polarisers on pairs of photons ([[quantum-entanglement-phys]]). Making these links reliable over long distances is an active area.

**Polarisation and life.** Bees, ants and some fish use polarisation. How widely, and what they use it for, is still being mapped.

**Meeting with AI.** Open problems include how best to combine polarisation data with ordinary colour images in neural networks, and whether such sensors give a real gain over single-image depth estimation in harsh conditions like rain and night driving.

Open: a genuine primordial B-mode signal, long-distance quantum links, and how much polarisation adds to machine sight.

?? What did the 2015 joint analysis of BICEP2 and Planck data show?
- That gravity waves are slower than light.
- *That the claimed B-mode signal could be explained by polarised dust in our own galaxy.
- That the cosmic microwave background does not exist.
- That the Sun is polarised.
>> The claim of gravitational waves from the early universe was not confirmed.

@@ diffraction-gratings
say: A surface ruled with thousands of fine lines spreads light into its separate colours, and the colours present reveal what the light source is made of.
mixup: A grating does not work like a prism, even though both make rainbows. A prism bends colours by refraction, with blue bent most. A grating bends them by interference, with red bent most, and it can make several rainbows, called orders, side by side.
real: In 1868 the astronomers Pierre Janssen and Norman Lockyer, working separately, saw a bright yellow line in the Sun's spectrum that matched no known element. Janssen saw it during the total eclipse of August 1868 in India, while Lockyer found a way to see it without an eclipse. Lockyer proposed it was a new element and named it helium, after the Greek word for the Sun. Helium was not found on Earth until 1895, when William Ramsay isolated it from a uranium mineral. The Sun's chemistry had been read from a distance of 150 million kilometres.

## 1
Look at the shiny underside of a CD in sunlight. A rainbow ripples across it. The disc is not coloured: it has a spiral track of tiny pits, closely and evenly spaced. Each colour of light bounces off the track and leaves in a slightly different direction, so the colours get sorted out and you see them spread apart.

A **diffraction grating** is a surface made to do that on purpose, with thousands of fine lines in every millimetre. Shine light through it and each colour goes off at its own angle.

Now the clever part. Every element, such as hydrogen or sodium, gives out or soaks up only certain colours, like a fingerprint. Spread a star's light with a grating and the pattern of fingerprints tells you what the star is made of, with no need to go there.

?? How can we know what a star is made of without going there?
- By sending probes to it.
- *By spreading its light into a spectrum and matching the colours that appear or are missing to the fingerprints of known elements.
- By weighing it from Earth.
- By listening to its sound.
>> Each element leaves its own pattern of coloured lines in the light.

## 2
A **diffraction grating** is a surface with many very closely spaced parallel lines or slits. Light waves from every slit spread out and add together ([[wave-interference]]). In most directions the waves cancel, but in certain directions the waves from all the slits arrive in step and reinforce one another. Those directions depend on the colour, so white light is spread into a **spectrum** ([[em-spectrum-bands]]).

A **spectrum** is the light sorted by wavelength. Three kinds are common:

- **Continuous**: all colours, from a hot dense object ([[blackbody]]).
- **Emission lines**: bright lines at only some colours, from a hot thin gas.
- **Absorption lines**: dark lines on a continuous background, where a cooler gas in front has taken out some colours.

Each element's lines come from the energy steps of its electrons ([[atomic-energy-levels]]), so they act as a fingerprint.

**Where you meet it.** Astronomers, chemists, forensic labs and quality-control labs read spectral lines to identify materials. Every CD or DVD makes a rainbow for the same reason.

**What it is not.** It does not measure temperature or distance directly, though shifts and widths of lines can tell you about motion and temperature ([[doppler]]).

**How to think about it.** A grating converts a question about colour into a question about angle. Once colours are spread out, you can measure how much of each there is.

?? Why do different elements give different line patterns?
- They have different colours of paint.
- *Their electrons can only jump between certain energy levels, so each element emits and absorbs only certain colours.
- They are different temperatures.
- Gratings choose the lines they like.
>> The energy steps inside an atom fix which wavelengths it can emit or absorb.

## 3
**The grating equation.** For slit spacing $d$, light of wavelength $\lambda$ is strongest at angle $\theta$ where

$$d\sin\theta = m\lambda, \qquad m = 0, 1, 2, \ldots$$

($m$ is the order.)

**Worked example: sodium.** A grating has 600 lines per millimetre, so $d = 1/600$ mm $= 1.667\ \mu$m $= 1667$ nm. The bright yellow sodium line is at 589 nm. For the first order:

$\sin\theta = 589/1667 = 0.353$, so $\theta = 20.7^\circ$.

For the red hydrogen line at 656 nm: $\sin\theta = 0.394$, $\theta = 23.2^\circ$. Red bends more than yellow. In a prism it is the other way round.

**Why lines are fingerprints: hydrogen.** The visible hydrogen lines follow

$$\frac{1}{\lambda} = R\left(\frac{1}{2^2} - \frac{1}{n^2}\right), \quad R = 1.097\times10^7\ \text{m}^{-1}$$

For $n = 3$: $1/\lambda = 1.097\times10^7 \times 0.1389 = 1.524\times10^{6}$, so $\lambda = 656$ nm, the red line.

**How fine a grating?** Resolving power $R = mN$, where $N$ is the number of lines lit. Sodium's pair of lines at 589.0 and 589.6 nm needs $R \approx 589.3/0.6 \approx 980$, so you need about 1,000 lit lines in first order. A 600 lines/mm grating lit across 2 mm manages 1,200, just enough.

?? A grating has spacing 2,000 nm. At what angle is 500 nm light strongest in first order?
- 7.2 degrees
- *14.5 degrees from the normal, since $\sin\theta = 500/2000 = 0.25$
- 30 degrees
- 45 degrees
>> $d\sin\theta = \lambda$ gives $\sin\theta = 0.25$, so $\theta \approx 14.5^\circ$.

## 4
**Under the hood (specialist).**

**Design.** Real spectrometers focus the light onto a thin slit, send it to a grating, and record the result with a camera chip. Gratings are made by ruling grooves or by laser interference patterns (holographic gratings). A **blazed** grating has tilted grooves that send most of the light into one order. **Echelle** gratings use high orders and are crossed with a second element to fit many orders on one detector, which gives very high resolution for stars.

**Reading a spectrum.**

- *Which lines*: what elements and ions are present.
- *Line strengths*: how much of each, and the temperature of the gas.
- *Line shifts*: motion along the line of sight ([[doppler]]).
- *Line widths*: temperature, pressure and rotation (fast spinning stars have wide lines).

**History.** Fraunhofer (1814) mapped hundreds of dark lines in sunlight. Kirchhoff and Bunsen (1859 to 1860) showed these lines match the bright lines of heated elements on Earth, and discovered caesium and rubidium this way. In 1835 the philosopher Auguste Comte had given the composition of stars as an example of knowledge we could never have.

**Practical limits.** Orders overlap (red of second order meets blue of third), light is wasted in unwanted orders, and temperature changes shift the instrument. Calibration lamps and lasers record reference lines, so shifts can be measured to a tiny fraction of a line width.

**Where AI meets it.** Modern surveys record millions of spectra, far more than people can fit by hand. Machine-learning methods read them, for example The Cannon (Ness and colleagues, 2015), which learned from stars with known properties to estimate temperature and chemical makeup for many more. These models only know the stars like their training set, so they can be wrong for unusual objects.

?? Why can't we trust a model that learned from sun-like stars to read a very unusual star?
- Spectra are random.
- *It learned only from stars like its training examples, so unusual objects may be misjudged.
- Machine learning cannot read lines.
- Gratings change the stars.
>> A model's answers are only reliable close to what it has seen.

## 5
**Open problems in the field.**

**Reading other worlds.** The James Webb Space Telescope detected carbon dioxide in the atmosphere of the planet WASP-39b in 2022, by splitting starlight that passed through the planet's air into a spectrum. The next goal is to find signs of gases linked with life on small rocky planets. The signals are tiny, easy to confuse with the star's own variations, and models of atmospheres give different answers from the same data.

**More accurate rulers.** Laser frequency combs (Hall and Hansch shared the 2005 Nobel Prize for developing them) provide regularly spaced reference lines, letting spectrographs measure shifts of a few centimetres per second. This pushes the search for Earth twins ([[exoplanets]]).

**Dark lines and mysteries.** Ancient quasar light shows absorption lines that let scientists test whether the constants of nature changed over time. A few claims of small changes have been made, but others have not confirmed them, and there is no accepted evidence of change.

**Meeting with AI.** The questions are how to make models that are honest about when a spectrum is outside their training, how to mix physics models with learning, and how to find unexpected objects rather than only the ones we know to look for.

Open: spotting the chemical signs of life from afar, and how to read huge spectral surveys without bias.

?? What did the James Webb telescope detect in the air of WASP-39b in 2022?
- Oceans.
- *Carbon dioxide.
- Cities.
- Helium only.
>> It was a landmark in reading a distant planet's atmosphere from its spectrum.

@@ photoelectric
say: Light knocks electrons out of a metal only if each packet of light carries enough energy, which showed that light comes in particles called photons.
mixup: Making light brighter does not give each packet more energy: it sends more packets. Only changing the colour (the frequency) changes the energy of each. That is why bright red light can fail where faint blue light succeeds. The effect is also not the same as a solar panel, though related.
real: In 1905 Albert Einstein explained the photoelectric effect by suggesting light travels in packets of energy equal to Planck's constant times its frequency. The prediction that the maximum energy of ejected electrons rises in a straight line with frequency was tested carefully by Robert Millikan, who expected to disprove it, and published results in 1916 that agreed with Einstein. Einstein received the 1921 Nobel Prize in Physics for this explanation, not for relativity.

## 1
Imagine a coconut shy at a fair. Throwing a huge pile of soft sponge balls will never knock a coconut off its stand, however many you throw, because each ball carries too little punch. A single heavy cricket ball does it at once.

Light hitting a metal behaves in a similar way. Metal holds its electrons in place, and each needs a certain kick to get out. Blue light comes in packets with a big punch each. Red light has packets with a smaller punch. A faint blue light, with only a few packets, can free a few electrons straight away. A very bright red light, with a huge number of packets, never frees any, because no single packet has enough.

That surprised physicists, who expected bright light of any colour to work. It was a key clue that light comes in particles, called **photons**.

?? Why does very bright red light fail where faint blue light succeeds?
- Red light is slower.
- *Each red packet has too little energy to free an electron, and brightness only means more packets, not stronger ones.
- Bright light cools the metal.
- Blue light is hotter.
>> The energy of a packet depends on colour; brightness is the number of packets.

## 2
The **photoelectric effect** is the release of electrons from a material when light shines on it.

Three facts puzzled physicists using the old wave picture of light:

1. **A threshold colour.** Below a certain frequency, no electrons come out, however bright the light.
2. **Energy from colour, not brightness.** The speed of the released electrons depends on the frequency, not on the brightness. More light means more electrons, not faster ones.
3. **No delay.** Electrons come out at once, even with very faint light. A wave would need time to build up enough energy.

Einstein's answer: light arrives as packets, each with energy $E = hf$, where $h$ is Planck's constant and $f$ the frequency ([[em-spectrum-bands]]). One photon gives all its energy to one electron or none. To escape, the electron must pay a fixed price, the **work function** of the metal ([[atoms-structure]]). What is left over is its kinetic energy. That follows the rule that energy is conserved ([[conservation-of-energy]]).

**Where you meet it.** Light meters, solar cells, camera sensors, night vision and automatic doors all turn light into electric signals in related ways.

**What it is not.** It does not show that light is only a particle: interference shows light also behaves as a wave. Both pictures are needed.

?? What happens to the electrons if you double the brightness of light that is above the threshold?
- They come out twice as fast.
- *There are twice as many, but each leaves with the same energy.
- Nothing, as brightness never matters.
- They stop coming out.
>> Twice the photons free twice the electrons, but each photon still has the same energy.

## 3
**Einstein's equation.**

$$K_{\max} = hf - \phi$$

where $\phi$ is the work function. Using the handy form $E = 1240/\lambda$ eV (with $\lambda$ in nm):

**Worked example: sodium**, with $\phi \approx 2.3$ eV.

- **Threshold wavelength**: $\lambda_0 = 1240/2.3 \approx 540$ nm. Green is about the limit.
- **Blue light, 450 nm**: $E = 1240/450 = 2.76$ eV. $K_{\max} = 2.76 - 2.3 = 0.46$ eV. Electrons are released.
- **Red light, 700 nm**: $E = 1240/700 = 1.77$ eV. This is less than 2.3 eV, so no electron comes out, however bright.

**Measuring it.** Apply a reverse voltage until the current stops. That "stopping voltage" $V_s$ gives $K_{\max} = eV_s$. For the blue light above, $V_s = 0.46$ V. Plot $V_s$ against frequency for several colours, and you get a straight line. Its slope is $h/e$, so you can measure Planck's constant. This is what Millikan did.

?? Light of 300 nm falls on sodium ($\phi = 2.3$ eV). What is the maximum energy of the freed electrons?
- 0 eV
- 2.3 eV
- *About 1.8 eV, because $1240/300 = 4.13$ eV and $4.13 - 2.3 = 1.83$ eV
- 4.1 eV
>> Photon energy minus the work function gives the leftover kinetic energy.

## 4
**Under the hood (specialist).**

**Beyond the simple version.** Real surfaces matter: oxide layers, and the fact that electrons deep inside lose energy on the way out. Experiments therefore find $K_{\max}$ with a clean surface in vacuum. At very high light intensity (lasers), an electron can absorb two photons at once, and then the threshold no longer holds.

**Related effects.** The *photoelectric effect* frees electrons from the surface. Inside semiconductors, a photon can lift an electron across the band gap instead, called the *photovoltaic* or *photoconductive* effect, which is what solar cells and camera chips use ([[semiconductor-bands]]). The idea is the same, a photon giving its energy to an electron, but the details differ, so treat the link as a family resemblance rather than identical physics.

**Other uses.** Photomultiplier tubes use the effect to detect single photons, by freeing an electron and multiplying it into a pulse. Photoelectron spectroscopy shoots X-rays or UV at a material and measures the energies of freed electrons, which reveals what elements are present and how they are bonded.

**Photon counting.** Light arrives as whole packets at random times, so a steady beam has noise from the counting itself, called shot noise. With $N$ photons, the noise is about $\sqrt{N}$, so the signal-to-noise ratio is also $\sqrt{N}$. A pixel that collects 10,000 photons has about 1% noise.

**Where AI meets it.** The connection is practical. Every photograph given to a vision model begins as photons freeing electrons in a sensor, and the photon-counting noise sets how clean an image can be, especially in low light ([[images]], [[vision]]). Denoising networks are trained to work with that noise, and the reason their results can look sharp is that they have learned what natural images are like, not that they recover lost photons. The physics also limits them: they cannot know detail that no photon carried.

?? A pixel collects 10,000 photons. About how large is the shot noise relative to the signal?
- 50%
- 10%
- *1%
- 0.01%
>> Noise is $\sqrt{N} = 100$, and $100/10{,}000 = 1\%$.

## 5
**Open problems in the field.**

**Was a particle needed?** Some physicists point out that the effect can be explained with light as a wave if the metal's electrons are treated quantum-mechanically (a "semiclassical" account). Lamb and Scully (1969) showed this, which is why the effect on its own does not prove photons exist. Other experiments do: for example, single photons seen to arrive one at a time and to refuse to split at a beam splitter, in Grangier, Roger and Aspect (1986).

**Timing.** Attosecond experiments, which use light pulses lasting a billionth of a billionth of a second, have measured the delay between a photon arriving and an electron leaving, which in atoms is a few tens of attoseconds. The results depend on the theory used to read them, and not all groups agree, so what the "delay" means is still being worked out.

**Better light sensors.** Single-photon detectors, and new materials such as perovskites, promise cheaper solar cells and sharper cameras. Loss to heat and noise are still the main obstacles.

**Meeting with AI.** New kinds of camera, such as event cameras, record only changes in light and feed models with sparse data. Open questions are how to build models that use such data, and how to combine physical noise models with learning.

Open: what the timing in photoemission means, and how to approach the physical limits of sensors.

?? What did Millikan's careful experiments of 1916 show?
- That Einstein's equation was wrong.
- *That the energy of ejected electrons rises linearly with frequency, as Einstein predicted.
- That bright light speeds up electrons.
- That light has no energy.
>> Millikan expected to disprove Einstein but confirmed the equation instead.

@@ blackbody
say: Every object glows with a colour set by its temperature, from dull red embers to blue-white stars, because hot matter gives out light across a spread of wavelengths.
mixup: A "black body" is not black. It is a perfect absorber and emitter, and glows brightly when hot. The Sun is close to one. Also, objects at room temperature glow too, but in infrared, which our eyes cannot see.
real: In 1990 the FIRAS instrument on NASA's COBE satellite measured the spectrum of the cosmic microwave background, the faint glow left from the early universe. The curve matched that of a perfect black body at a temperature of 2.725 kelvin so closely that the error bars were smaller than the lines used to draw it. John Mather and George Smoot shared the 2006 Nobel Prize in Physics for COBE's work.

## 1
Watch a blacksmith heat an iron bar. At first it looks the same, but if you hold your hand near it you feel heat. Then it begins to glow a dull red. Heat it more and it turns orange, then yellow, and at last a dazzling white-blue. A candle flame, a bulb filament and a star all follow the same pattern.

Every object gives out light because its atoms are jiggling, and a hotter object jiggles harder. A cool one gives out long, slow waves such as infrared. As it heats up, the glow moves towards shorter wavelengths, so the colour goes through red, orange, yellow and white.

You glow too, in infrared, which is why night-vision cameras can see people in the dark.

?? Why does a heated poker glow red and then white?
- The metal changes into a different material.
- *As it gets hotter it gives out more light at shorter wavelengths, so the mix moves from red towards white.
- Fire sticks to it.
- Our eyes get tired.
>> Temperature sets the spread of colours the object emits.

## 2
**Black-body radiation** is the light given out by an object because of its temperature alone. An ideal **black body** absorbs all light that hits it, and so, when hot, gives out the most light possible for its temperature at every colour. Real things such as the Sun, a stove ring or your skin are close.

Two rules describe it:

- **Hotter means brighter**: the total power rises with the fourth power of temperature (the Stefan-Boltzmann law). Doubling the temperature in kelvin gives 16 times as much light.
- **Hotter means bluer**: the colour at which the glow peaks moves to shorter wavelengths as temperature rises (Wien's law) ([[em-spectrum-bands]]).

Glowing is a way heat leaves a body: **radiation**, one of the three ways heat moves ([[heat-transfer]]). Unlike conduction, it needs no contact and works through empty space, which is how the Sun warms the Earth ([[greenhouse]], [[energy-balance]]).

**Where you meet it.** Infrared cameras, thermometers that read a forehead from a distance, and astronomers finding the temperatures of stars ([[diffraction-gratings]]).

**What it is not.** It is not reflected light: a black body in the dark still glows if it is warm.

**How to think about it.** Colour is a thermometer. For anything that glows from heat alone, the colour tells you the temperature.

?? What happens to the total power radiated if an object's temperature in kelvin doubles?
- It doubles.
- It quadruples.
- *It increases 16 times.
- It stays the same.
>> The power rises as the fourth power of temperature, and $2^4 = 16$.

## 3
**Wien's law.** The peak wavelength is $\lambda_{\text{peak}} = b/T$, where $b = 2.898\times10^{-3}$ m K.

| Object | Temperature | Peak wavelength | Where it falls |
|---|---|---|---|
| Human skin | 306 K | 9.5 micrometres | infrared |
| Red-hot poker | 1,000 K | 2.9 micrometres | infrared |
| The Sun | 5,800 K | 500 nm | green, in the visible |
| A hot star | 12,000 K | 240 nm | ultraviolet |

**Why the poker looks red, not infrared.** At 1,000 K the peak is invisible, but the glow has a long tail into the visible range, mostly red. The glow becomes visible at about 525 degrees Celsius, a point called the Draper point. As the temperature climbs, more orange, yellow, green and blue join in, and the mix looks white.

**The Sun.** The Sun's peak is in the green, yet it looks white, not green: it gives out a broad mix, and our eyes see the combination as white.

**Stefan-Boltzmann.** Power per square metre is $\sigma T^4$ with $\sigma = 5.67\times10^{-8}$ W m$^{-2}$ K$^{-4}$. For skin at 306 K: $5.67\times10^{-8} \times 306^4 \approx 497$ W/m². In a room at 293 K the surroundings send back about 418 W/m², so the net loss is about 79 W/m². With about 1.8 m² of skin, that is roughly 140 W, a big share of your body's heat output.

?? A star has a surface temperature half that of the Sun. By what factor is its output per square metre reduced?
- 2
- 4
- 8
- *16
>> Power per area goes as $T^4$, and $(1/2)^4 = 1/16$.

## 4
**Under the hood (specialist).**

**The ultraviolet catastrophe.** Classical physics, treating the glow as waves that can carry any amount of energy, predicted that the power would grow without limit at short wavelengths (the Rayleigh-Jeans law), which cannot be true. In 1900 Planck found a formula that fit the data by assuming that the energy exchanged with the walls comes in steps of size $hf$:

$$B_\lambda(T) = \frac{2hc^2}{\lambda^5}\,\frac{1}{e^{hc/\lambda k T} - 1}$$

At long wavelengths it matches the classical result; at short wavelengths the exponential cuts the glow off. Planck later described taking this step as a desperate move, and the formula started quantum theory ([[photoelectric]]).

**Real surfaces.** A real object glows like a black body times an **emissivity** between 0 and 1. Polished metal has a low emissivity, which is why infrared thermometers misread shiny surfaces. Kirchhoff's law says a good absorber at some wavelength is a good emitter at that wavelength.

**Measuring.** Pyrometers and infrared cameras compare the glow in one or two bands to read a temperature. Astronomers compare a star's brightness in different colours to get its temperature.

**The cosmic background.** The universe's afterglow, cooled by expansion to 2.725 K, is the most perfect black-body spectrum known ([[cosmic-background]]).

**Where AI meets it.** The link is through statistical physics. The factor $e^{-E/kT}$ that shapes black-body glow, with its temperature $T$, is the same kind of weighting as the Boltzmann distribution ([[boltzmann-distribution]]). The [[softmax]] used by language models, with its "temperature" setting, borrows that form: low temperature piles probability on the likeliest choice, high temperature spreads it out. Energy-based models use the same idea ([[energy-models]]). It is a borrowing of mathematics, not of physics: a language model has no heat. Planck's formula, with its $-1$, is a slightly different (Bose) distribution.

?? What did Planck assume in 1900 to fit the black-body curve?
- That light is slower in hot objects.
- *That energy is exchanged in steps of size $hf$.
- That the Sun is a mirror.
- That temperature cannot be measured.
>> This assumption cut off the short-wavelength glow and began quantum theory.

## 5
**Open problems in the field.**

**Beyond the black-body limit.** The Stefan-Boltzmann law holds when objects are far apart compared with the wavelength. When two surfaces are only nanometres apart, heat can pass between them by radiation far faster than the law allows, as experiments over the last decade have confirmed. Using this for heat engines and cooling is under study.

**Controlling the glow.** Engineered surfaces can shape thermal emission. Raman and colleagues (2014) built a surface that sends heat out through the clear window of the atmosphere in infrared and cools a surface below the air temperature even under direct sunshine, with no power. Making such materials cheap and durable at large scale is an ongoing challenge.

**Black holes.** Hawking (1974) argued that black holes should glow as black bodies, with a temperature that falls as their mass grows. The radiation for a real black hole would be far too faint to see, so it has never been measured. Its details remain tied to the unsolved puzzle of how gravity and quantum theory fit together.

**Meeting with AI.** Is the "temperature" analogy useful or only borrowed language? In statistical physics, researchers have found real links between learning in neural networks and models of magnets and glasses, and these give some theories of how networks learn ([[energy-landscapes]]). How far the links go is debated.

Open: heat flow at the nanoscale, the nature of black-hole radiation, and how much physics of heat explains learning machines.

?? What did Raman and colleagues (2014) show?
- That a surface can heat itself with no power.
- *That a surface can radiate heat through the sky's infrared window and cool below the air temperature in sunshine.
- That Hawking radiation is visible.
- That the Sun is not a black body.
>> The material both reflects sunlight and emits infrared where the atmosphere is clear.

@@ static-charge
say: Rubbing can move electrons from one object to another, leaving opposite charges that attract and matching charges that push apart.
mixup: Rubbing does not create charge. It only moves existing electrons from one thing to another, so the total stays the same. And a charged object can attract an uncharged one, such as a balloon on a wall, because the wall's own charges shift slightly.
real: In 1938 Chester Carlson, who headed a company patent department, and his assistant Otto Kornei made the first xerographic copy in a rented room in Astoria, New York. Kornei wrote "10-22-38 Astoria" on a glass slide, and they charged a sulphur-coated zinc plate by rubbing it with cloth, shone light through the slide, and dusted the plate with powder, which stuck only where the charge remained. Transferred to wax paper, the words appeared. After years of searching for backers, the technique grew into the photocopier.

## 1
Rub a balloon on your hair and hold it near your head. Your hair lifts up to meet it. Then put the balloon against a wall and let go: it stays there.

Everything is made of atoms, and atoms contain tiny particles called electrons that carry a negative charge. Rubbing two different things together can drag electrons from one to the other. The balloon picks up extra electrons, so it becomes negative, and your hair, which lost some, becomes positive.

Opposite charges pull together, and matching ones push apart. That is why your hairs, all positive, push away from each other and stand up, while the hair and the balloon pull together. It is called **static electricity** because the charge stays put instead of flowing like a current.

?? Why does a balloon stick to the wall after you rub it on your hair?
- Rubbing makes it sticky.
- *It picks up extra electrons, and its charge pulls on the opposite charges it draws to the wall's surface.
- The wall is magnetic.
- Air pushes it on.
>> A charged object can attract a neutral wall because the wall's charges shift slightly towards it.

## 2
**Static charge** is an imbalance of electric charge on an object. Matter is normally neutral, with as many positive protons as negative electrons ([[atoms-structure]]). Electrons can be moved, protons stay in the nucleus. If an object gains electrons it is negative; if it loses them it is positive.

**Rules.**

- Like charges repel; opposite charges attract.
- Charge is never made or destroyed, only moved.
- The pull or push gets weaker quickly with distance, and stronger with the amount of charge ([[electric-fields]]).

**How charge moves.** *Conductors* such as metals let electrons flow easily. *Insulators* such as plastic, rubber and dry hair hold charge in place, so rubbing charges them and the charge stays. Moist air lets charge leak away, which is why static is worse on dry winter days.

**Why a neutral wall is attracted.** The balloon's negative charge pushes the wall's electrons a little away and leaves its surface slightly positive. Opposite charges are closer than like ones, so the pull wins.

**Where you meet it.** Lightning, photocopiers and laser printers, dust-trapping air filters, the spark when you touch a door handle, and damage to electronics.

**How to think about it.** The same attraction between charges holds atoms together, forms ions and makes molecules like water behave as they do ([[ionic-compounds]], [[polarity-water]]).

?? A balloon is rubbed on hair and gains electrons. What charge does the hair have?
- Negative
- *Positive
- Neutral
- It depends on the room.
>> The hair lost electrons, so it has more protons than electrons.

## 3
**Coulomb's law.** The force between two small charges $q_1$ and $q_2$ a distance $r$ apart is

$$F = k\frac{q_1 q_2}{r^2}, \qquad k = 9.0\times10^{9}\ \text{N m}^2/\text{C}^2$$

**Worked example.** Two charges of 1 microcoulomb ($10^{-6}$ C) are 10 cm (0.1 m) apart.

$F = 9\times10^{9} \times 10^{-6}\times10^{-6} / 0.01 = 0.9$ N,

about the weight of a 90-gram apple. If you double the distance, the force falls to a quarter.

**How much charge is a balloon?** Typically a few nanocoulombs. One nanocoulomb is $6.2\times10^{9}$ electrons, which sounds huge but is a tiny share of the atoms in a rubbed patch. Only a small fraction of surface atoms need to change.

**Sparks.** Air breaks down and conducts when the electric field reaches about 3 million volts per metre. A gap of 1 mm therefore sparks at about 3,000 volts. You usually feel a spark only above about 2,000 to 3,000 volts, though a shuffle across a carpet can build tens of thousands.

**Compare with gravity.** For an electron and a proton, the electric pull is about $10^{39}$ times stronger than gravity. In everyday life gravity only seems strong because the Earth is huge and almost exactly neutral.

?? Two charges are moved to three times the distance apart. What happens to the force between them?
- It becomes three times smaller.
- *It becomes nine times smaller.
- It becomes three times larger.
- It stays the same.
>> Force goes as $1/r^2$, so tripling the distance divides it by 9.

## 4
**Under the hood (specialist).**

**The triboelectric series.** Materials can be listed by their tendency to gain or lose electrons when rubbed: glass and human hair tend to become positive, while rubber, polyester and Teflon tend to become negative. Rubbing two materials far apart on the list gives the most charge. The ordering is only a rough guide, and varies with humidity, surface cleanliness and pressure.

**Why transfer happens is still partly unclear.** Electron transfer between surfaces is the standard picture. But experiments show that bits of material, or ions, can also move, and that even two pieces of the same material can charge each other. Baytekin and colleagues (2011) found that the surface charge after rubbing is a mosaic of positive and negative patches, not an even layer.

**Inducing charge.** A charged rod brought near a metal ball, without touching, draws charges to near and far sides. Touching the far side to earth and then moving the rod away leaves the ball with a net charge, an effect known as induction. A gold-leaf electroscope shows this.

**Hazards and controls.** Static discharge can ignite fuel vapour, which is why tankers are earthed, and it can destroy transistors, so electronics workers wear wrist straps, a precaution known as ESD control. Anti-static packaging, conductive floors and humidity control all help. In planes, thin wicks release charge into the air.

**Useful static.** Photocopiers and laser printers charge a drum, let light discharge the white areas, and attract toner to the rest. Electrostatic precipitators remove soot from chimney smoke, and spray painting uses charge to make paint droplets stick evenly to a car body.

**Lightning.** In a storm cloud, collisions between ice particles seem to separate charge, with the cloud top positive and the base negative. The fields grow until a spark several kilometres long forms. The detailed mechanism is not fully settled.

?? Why are tankers earthed when they load fuel?
- To make them heavier.
- *To let any static charge drain away, so a spark cannot ignite fuel vapour.
- To keep the fuel cool.
- To stop engines from starting.
>> Earthing gives charge a path to flow harmlessly to the ground.

## 5
**Open problems in the field.**

**Why does contact electrification work?** After more than two thousand years, since the Greeks noticed that rubbed amber picks up feathers, there is still no complete account of which charges move and why. Competing explanations involve electrons, ions and transferred material, and different experiments favour different ones. Baytekin and colleagues' (2011) mosaic of charges suggests that even the idea of "one material charges positively" may be too simple.

**Energy from rubbing.** Zhong Lin Wang and colleagues (from 2012) developed triboelectric nanogenerators, devices that turn small movements, such as walking, into electric power through contact charging. They are good for powering small sensors. Making them durable and efficient enough for wider use is still being worked on.

**Lightning and the sky.** Scientists still debate exactly how storm clouds separate charge and how a lightning bolt starts, since the electric fields measured inside clouds look lower than the value needed for ordinary air to break down. Bursts of X-rays and gamma rays from thunderstorms have also been detected, which suggests unfamiliar processes are involved.

**Everyday cost.** Static discharge is a significant cause of damage in electronics factories and of dust explosions in industry, so predicting and preventing it is an active area of engineering.

Open: the mechanism of contact charging, how lightning starts, and how to make charge-harvesting devices practical.

?? What did Baytekin and colleagues (2011) find about charge after rubbing?
- That it is always an even layer of negative charge.
- *That the surface ends up as a mosaic of positive and negative patches.
- That no charge forms at all.
- That charge only forms on metals.
>> This showed that "one material charges positively" is too simple a picture.
