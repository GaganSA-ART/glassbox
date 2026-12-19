@@ musical-form
say: Musical form is the plan of a whole piece: which sections there are, which return unchanged, which change, and which are new.
mixup: Form is not the same as genre or style. A blues, a pop song and a symphony movement can all use the same form (say, ABA), and one style can use many forms. Form is the layout of the sections, not the sound of them.
real: The 32-bar AABA plan was the standard shape of American popular song in the first half of the twentieth century. George Gershwin's "I Got Rhythm" (1930) uses it, and its chord sequence became a template that jazz players reused for new tunes, including Sonny Rollins's "Oleo" (1954). Haydn and Mozart did the same job a century and a half earlier with sonata form.

## 1
Think of a day at school. Morning lessons, break, afternoon lessons, home. You could not describe it as one long blur. You describe it as parts, and some parts come round again: every day has a break, and every week has the same Monday.

A piece of music is organised in much the same way. It has parts, and the order of the parts matters. A song starts with a short verse tune, moves to a chorus that is bigger and easier to sing, goes back to the verse tune with new words, and returns to the chorus at the end. You do not need to be told. By the second chorus you can feel "ah, this bit again", and that feeling of arriving home is part of the pleasure.

Composers have a handful of favourite plans for this. Some say the same thing twice and then something new. Some keep coming back to one tune with different adventures in between. Some tell a story in three acts. The plan of the whole piece is called its **form**.

?? What does musical form describe?
- How loud the piece is.
- *How the piece is divided into sections that return, change or are new.
- Which instruments are used.
- How fast the piece goes.
>> Form is the layout of sections over the length of a piece, not its loudness, speed or instruments.

## 2
**Musical form** is the large-scale plan of a piece: the sections it is divided into, how they relate, and in what order they come. Musicians label sections with capital letters. A new section gets the next letter; a returning one reuses its letter. A prime mark (A') means "the same section, but changed".

Common plans you will meet:

- **Strophic**: A A A. The same music for every verse, as in a hymn or a folk song.
- **Binary and ternary**: A B, or A B A. Many dances and minuets are one of these.
- **Verse-chorus**: verse, chorus, verse, chorus, often with a bridge. The shape of most pop songs.
- **AABA**: two statements, a contrasting middle, a return. The classic 32-bar song.
- **Rondo**: A B A C A, with the main tune coming back between episodes.
- **Theme and variations**: one tune, changed again and again.
- **Sonata form**: a three-part drama of presenting, developing and returning, used for the first movements of many symphonies, sonatas and quartets.

**Why it matters.** Form is how a listener holds a long piece in mind. Repetition tells you what is important, contrast keeps you awake, and return gives a sense of completion. It is also what a composer or songwriter ([[composing-music]]) decides before deciding most of the notes.

**How to think about it.** Form is [[pattern]] at the largest scale. A small tune, a motif ([[melody-motif]]), repeats and changes inside a phrase. Form does the same with whole sections. Once you can hear "same" and "different" at the scale of eight or sixteen bars, you can follow almost any piece.

?? In the plan A B A C A, what is the A section?
- A tune that appears only once.
- *A main tune that keeps returning between contrasting sections.
- The last bar of the piece.
- A section that is always loud.
>> That is a rondo: the A tune comes back after each new B and C section.

## 3
**Mapping a song by hand.** Suppose a pop song is at 120 beats per minute, four beats to the bar. One beat lasts 0.5 seconds, so one bar lasts 2 seconds. You listen and count sections in bars.

| Section | Label | Bars | Seconds |
|---|---|---|---|
| Intro | I | 4 | 8 |
| Verse 1 | A | 16 | 32 |
| Pre-chorus | B | 8 | 16 |
| Chorus | C | 16 | 32 |
| Verse 2 | A' | 16 | 32 |
| Pre-chorus | B | 8 | 16 |
| Chorus | C | 16 | 32 |
| Bridge | D | 8 | 16 |
| Final chorus | C | 16 | 32 |

Total: 4 + 16 + 8 + 16 + 16 + 8 + 16 + 8 + 16 = 108 bars, which is 216 seconds, or 3 minutes 36 seconds. Reading the letters gives I A B C A' B C D C. The chorus C comes three times, so it is the piece's anchor, and the bridge D is the only new idea after the second verse, heard once, which gives it a feeling of a detour. A listener often expects the third C to be the biggest.

**A second map: the 32-bar song.** Four sections of 8 bars: A, A, B, A. That is $4 \times 8 = 32$ bars. The B section (often called the bridge or middle eight) usually changes key or chords so that the final A feels like coming back.

**Sonata form in three steps.** *Exposition*: present a main theme in the home key, then a second theme in a related key (usually the dominant in a major-key piece). *Development*: break the themes up and travel through many keys. *Recapitulation*: bring both themes back, now both in the home key. The first movement of Mozart's *Eine kleine Nachtmusik* (K. 525, 1787) follows this plan clearly.

?? A song has sections I A B C A' B C D C. How many times is the chorus C heard?
- One.
- Two.
- *Three.
- Four.
>> Counting the letter C in the sequence gives three appearances.

## 4
**Specialist view: what makes a form work.** Form is built from two forces. *Repetition and contrast* decide where sections begin and end. *Tonal and harmonic plan* decides how they feel. In tonal music, a section is not only "different notes": it is a stretch that departs from or arrives at the home key.

**Sonata form in more detail.** In a major-key piece, the exposition moves from tonic (home key) to the dominant. A minor-key piece usually goes to the relative major. There is a break or pause (a medial caesura) between the two themes. The development is unstable by design. In the recapitulation the second theme returns in the tonic, which resolves the tension the exposition set up. Hepokoski and Darcy (2006) call the expectation that material first heard away from the home key must be brought into the home key by the end the *sonata principle*, and they treat the form as a set of options and norms that composers answer, not a mould.

**Popular music forms.** The 12-bar blues is a different kind of plan: a single 12-bar cycle with a fixed chord pattern, repeated for every verse or solo. In jazz, the "head" (the tune) is played, then each soloist plays over the same cycle of chords, then the head returns. Here form is a repeating container for improvisation ([[improvisation]]).

**Detecting form by machine.** A standard method is a *self-similarity matrix*: split a recording into short frames, describe each by features such as pitch content, then colour a square grid by how alike frame $i$ and frame $j$ are. Repeated sections show as stripes parallel to the diagonal.

**Where AI meets it.** Making a model produce music with sensible form is a long-range [[pattern]] problem. A [[transformer]] uses [[attention]] to look back at earlier bars, and the Music Transformer (Huang and colleagues, 2018) modified attention to represent relative distance so that it could reproduce repetition at larger scales. The link is real but limited: a model can copy a theme from 30 seconds earlier, yet whether it plans a three-act shape or only imitates the surface is much less clear.

?? Why does a self-similarity matrix of a verse-chorus song show repeated sections?
- The microphone records twice.
- *Frames from repeated sections look alike, so they light up off the diagonal.
- Choruses are always louder than verses.
- Each section has its own key signature.
>> Matching sections produce bright stripes because their frames have similar features.

## 5
**What is known.** Form can be described precisely for well-studied repertoires. Rosen (1971) showed in *The Classical Style* how Haydn, Mozart and Beethoven made form carry meaning, not only structure, and Hepokoski and Darcy (2006) set out a detailed catalogue of the options a composer in that tradition had. Schenker (published 1935 as *Der freie Satz*) proposed that tonal pieces unfold from a simple underlying structure by stages, a view with devoted followers and sharp critics. Lerdahl and Jackendoff (1983) offered a cognitive-science version of grouping and metre.

**Open questions.**

- *Are these forms perceived or only taught?* Studies have found that listeners, including trained ones, notice some large-scale returns weakly. Whether hearing a piece "in sonata form" is a skill of the score reader more than of the ear is argued.
- *Streaming and form.* Platforms count a play after 30 seconds, and writers and analysts have reported that songs open faster and often run shorter. How far this is truly changing form, rather than fashion, is still being studied.

?? In sonata form, where does the second theme usually return?
- In the key of the exposition's second theme.
- *In the home key, in the recapitulation.
- In a new key each time.
- It never returns.
>> Resolving the second theme into the home key is what makes the recapitulation feel like an answer.

@@ music-notation
say: Music notation writes sound as symbols on a five-line staff, with height showing pitch and the shape of each note showing how long it lasts.
mixup: A score is not the music. It is a set of instructions, and two performers reading the same page will play it differently. Much that matters, such as the exact feel of a rhythm, is not on the page.
real: Guido of Arezzo, an Italian monk working in the early eleventh century, is credited with promoting the use of a staff of lines to show pitch exactly, which let singers learn chant from the page and not only from a teacher. The same tradition gave us the syllables ut (later do), re, mi, fa, sol, la, taken from a Latin hymn whose lines began on successive notes.

## 1
Imagine trying to tell a friend a tune over a bad phone line. You could hum it, but if you want them to sing it next week, you need to write it down. You could draw a wiggly line that goes up and down. That would show the shape. To show exactly which notes, you need something firmer, like a ladder: each rung is a height, and a dot placed on a rung means "this height".

That is what a music staff is. Five lines make a little ladder. A dot on a higher line is a higher note. Different dot shapes (hollow, filled, with tails) tell you how long to hold it. Read from left to right, the dots become a tune in time.

This is how a pianist can pick up a page they have never seen and play a piece that was written two hundred years ago, with no recording. The page is the memory.

**Music notation** is that system of marks.

?? What do the lines of the staff show?
- How loud to play.
- *Pitch: higher on the staff means a higher note.
- Which instrument to use.
- How many people should play.
>> The vertical position of a note on the staff gives its pitch.

## 2
**Music notation** is a system for writing music as symbols. In standard Western notation:

- **Pitch** is shown by vertical position on a **staff** of five lines. A **clef** at the start says which line is which note. The treble clef curls around the line for G above middle C.
- **Duration** is shown by the shape of the note: whole note, half note, quarter note, eighth note, each half the length of the one before. Silences have matching **rests**.
- **Time** is organised by a **time signature** (such as 4/4, four quarter-note beats to the bar) and cut into bars by vertical lines.
- **Key** is shown by sharps or flats at the start. **Dynamics** (soft or loud) and **articulation** (smooth or short) are marked with words and signs.

Other kinds of writing exist for other jobs. A **lead sheet** gives only the tune and chord symbols, and the player fills in the rest. **Guitar tab** shows which string and fret to press. Chinese gongche and Indian sargam systems use their own signs. Many traditions pass music on by ear and never write it down.

**What it is not.** Notation does not record sound. It records instructions to make sound, and it leaves out a great deal.

**How to think about it.** Notation is a compression scheme and a language ([[encoding]]). It needs two things to be agreed first: a way to say pitch ([[pitch-intervals]]) and a way to say duration within a beat pattern ([[rhythm-metre]]). Its great strength is that it lets music cross time and distance. Its limit is that anything not written has to be known by the player, which is why style is learned by listening as well as reading.

?? What does a lead sheet usually show?
- Every note for every instrument.
- *The melody and chord symbols, leaving the rest to the player.
- Only the lyrics.
- A recording of the piece.
>> A lead sheet is a short form: tune plus chords, which the player expands.

## 3
**Reading one bar by hand.** Take a bar in 4/4. The top 4 says four beats per bar; the bottom 4 says each beat is a quarter note. So the bar must add up to the length of four quarter notes.

Suppose it holds: a half note, a quarter note, and two eighth notes. Their values in quarter-note beats are:

| Symbol | Beats |
|---|---|
| Half note | 2 |
| Quarter note | 1 |
| Eighth note | 0.5 |
| Eighth note | 0.5 |

Total: $2 + 1 + 0.5 + 0.5 = 4$ beats, so the bar is full. If the total were 3.5, the bar would be short by half a beat, and the writer would add an eighth rest.

**Finding a note.** In treble clef, the five lines from bottom to top are E, G, B, D, F. The four spaces are F, A, C, E. So a note on the second line from the bottom is G, and one in the top space is E. Middle C sits on a short extra line (a ledger line) just below the staff.

**From note to number.** Computers use MIDI note numbers, where middle C is 60 and each semitone adds 1. The A above middle C is 69, and its frequency is 440 hertz. The general rule is

$$f = 440 \times 2^{(n-69)/12}$$

so middle C has $n = 60$, which gives $440 \times 2^{-9/12} = 261.63$ hertz. Every step of 12 doubles the frequency, which is why notes an octave apart share a letter name.

?? A 4/4 bar contains a quarter note, a quarter note and a half note. How many beats is that?
- 3
- *4
- 5
- 2
>> One plus one plus two equals four, the length of a full 4/4 bar.

## 4
**Specialist view.** Western notation grew from marks over chant words (neumes) in the ninth century, which showed the direction of the melody but not exact intervals. Adding lines gave exact pitch. Guido of Arezzo is credited with promoting a staff of lines and with the teaching syllables; the dates and exact contribution are discussed, but he is a safe name for this stage. Later centuries added measured rhythm (from about the thirteenth century), bar lines and, by the seventeenth century, something close to today's practice.

**Prescriptive and descriptive.** Charles Seeger (1958) distinguished a notation written to tell a performer what to do from one written to record what was done. Staff notation is mainly prescriptive. An ethnomusicologist transcribing a recording is writing descriptively, and finds that staff notation fits many musics badly: it assumes fixed pitches, an equal division of the octave and a regular beat, so microtones, bends and flexible timing are lost or flattened.

**Digital formats.**

| Format | What it stores | Good for |
|---|---|---|
| MIDI (standard agreed 1983) | Note on, note off, velocity, timing | Playing and editing performances |
| MusicXML | The full score: staves, clefs, lyrics, layout | Moving scores between programs |
| ABC, LilyPond | Text that describes a score | Folk tunes; typesetting by code |
| Audio | The sound itself | Recording, not editing notes |

MIDI is not a score: it has no notion of stems or beams, and it records timing as played, so converting it to readable notation requires choices (quantisation, spelling of sharps and flats). The reverse, optical music recognition, is hard because staves, beams and overlapping symbols have a lot of structure, and errors are visible to a player at once.

**Graphic and experimental notation.** In the 1950s and 1960s composers such as John Cage and Cornelius Cardew wrote scores made of shapes, lines and text. Cardew's *Treatise* (1963 to 1967) is a long score of abstract signs that the performer must interpret, which shifts creative choice to the player.

**Where AI meets it.** Notation is an [[encoding]] problem. A model can be trained on scores written as text (such as ABC or MIDI-like event lists), and language-model methods ([[language-model]], [[tokens]]) work well on them because notes are discrete symbols. Systems that turn recordings into notation face the opposite, harder problem: deciding which sounds are notes. The analogy to text is loose, because music has several voices sounding at once and a duration for every symbol.

?? Why can MIDI not simply be printed as a score?
- It contains no pitches.
- *It records performed notes and timings, not stems, beams, spelling or layout, so choices must be made.
- It is only for guitars.
- It is always in the wrong key.
>> MIDI describes events in time; a readable score needs decisions about rhythm and spelling.

## 5
**What we know.** Staff notation is a powerful but partial code. It captures pitch and rhythm well for repertoire that fits the grid, and leaves interpretation to the performer and the tradition. Seeger's (1958) distinction between prescriptive and descriptive writing remains the standard way to talk about that gap.

**Open questions.**

- *What counts as the work?* Philosophers of music ask whether a piece is the score, the performance, or the idea behind them. Positions differ and no one view has won.
- *Automatic transcription.* Converting polyphonic audio into an accurate score, with voices separated and rhythm understood, is still not reliable for dense music.

**Landmarks.** Seeger (1958), "Prescriptive and Descriptive Music-Writing", is the main source for the two-purposes view. Cardew's *Treatise* (1963 to 1967) tests how far a score can go without standard signs. The MIDI specification (1983) shows what is gained and lost when music is turned into events.

?? Who is credited with promoting the staff of lines for exact pitch?
- Bach.
- *Guido of Arezzo.
- Beethoven.
- Mozart.
>> Guido, an early eleventh-century monk, is the usual name for this step, though the details of his role are discussed.

@@ counterpoint
say: Counterpoint combines two or more independent melodies so that each stays interesting alone and the lines still fit together by rules about intervals and movement.
mixup: Counterpoint is not just playing a tune over chords. In counterpoint, each line is a melody in its own right, and the harmony is the result of the lines moving together, not the starting point.
real: Johann Joseph Fux published his teaching book *Gradus ad Parnassum* in 1725. It sets out a graded course in counterpoint, in five stages called species, based on the style of Palestrina in the sixteenth century. Haydn taught counterpoint from it, and many later teachers used it or books derived from it.

## 1
Picture a conversation among four friends. If they all talk at once and say the same thing, you hear a noise. If one speaks and the others wait, you hear one voice. But sometimes a good conversation has several people speaking at once, each with their own point, and still you can follow them all because they leave gaps for each other, do not trip over one another, and finish together.

Counterpoint is music like that. Take two or more melodies. Each could be sung alone and still sound like a tune. Now sing them together. If the notes are chosen with care, the combination sounds rich and clear, and your ear can pick any one line and follow it.

Choirs do this all the time. In a round such as "Frère Jacques", the same tune enters one after another, and the parts fit.

The skill of making lines that fit is called **counterpoint**.

?? What is the main idea of counterpoint?
- One melody with a drum beat.
- *Several independent melodies sounded together so that they fit.
- Playing very fast.
- Using only one note.
>> Counterpoint means independent lines combined by rules so that they work together.

## 2
**Counterpoint** is the art of combining independent melodic lines. Its name comes from the Latin *punctus contra punctum*, "point against point", meaning note against note. Each line is called a **voice** (even on instruments). The two ideas it works with are:

- **Intervals** ([[pitch-intervals]]): the distance between two notes sounding together. Unisons, thirds, fifths, sixths and octaves are *consonant* (stable). Seconds and sevenths are *dissonant* (tense) and are used with care.
- **Motion**: how two voices move from one moment to the next. *Similar* (both go the same way, and *parallel* if the interval stays the same), *contrary* (one up, one down), and *oblique* (one stays while the other moves).

**Voice leading** is the craft of moving each voice smoothly: mostly by step, with leaps used sparingly and followed by a step back. The classic rules also avoid **parallel fifths and octaves**, because two voices moving together at those intervals sound like one voice doubling the other, and the independence is lost.

**How to think about it.** Counterpoint is the meeting point of melody ([[melody-motif]]) and harmony ([[chords-harmony]]). Harmony says what notes sound well together at one moment; melody says how a line moves over time. Counterpoint requires both at once: a line must be good as a line, and at every step, in combination.

?? Which motion is most prized in strict counterpoint?
- Both voices moving the same way by leaps.
- *Contrary motion: one voice moving up while the other moves down.
- Both voices staying silent.
- Parallel fifths.
>> Contrary motion keeps the voices independent, and parallel perfect intervals are forbidden.

## 3
**First species by hand.** In first species, you write one note against each note of a given melody, the *cantus firmus*. Here is my own cantus firmus, in C major, nine notes:

C4, D4, F4, E4, G4, F4, E4, D4, C4

and a counterpoint above it:

C5, B4, A4, B4, E5, D5, E5, B4, C5

I checked this with a short program. Intervals (counted in semitones and named):

| Note | Cantus | Above | Interval | Motion in |
|---|---|---|---|---|
| 1 | C4 | C5 | octave (12) | start |
| 2 | D4 | B4 | major sixth (9) | contrary |
| 3 | F4 | A4 | major third (4) | contrary |
| 4 | E4 | B4 | perfect fifth (7) | contrary |
| 5 | G4 | E5 | major sixth (9) | similar |
| 6 | F4 | D5 | major sixth (9) | similar |
| 7 | E4 | E5 | octave (12) | contrary |
| 8 | D4 | B4 | major sixth (9) | similar |
| 9 | C4 | C5 | octave (12) | contrary |

Now check the rules. Every interval is consonant. It starts and ends on an octave (a perfect consonance). The penultimate interval is a major sixth, which expands to the final octave by contrary motion: this is the standard way to close. Perfect intervals (the fifth and the octaves) are never reached by similar motion, and no two perfect intervals follow each other in parallel. There are never more than two similar motions in a row. The line moves mostly by step, with only a few small leaps.

?? Which ending is standard in first species when the cantus firmus ends on its home note?
- A dissonant seventh.
- *A major sixth moving to an octave by contrary motion.
- Parallel fifths.
- A unison held for a bar.
>> Closing from a sixth to an octave by contrary motion gives a firm, independent-sounding cadence.

## 4
**Specialist view: species and the rules.** Fux's five species are a graded course. The student writes against a fixed cantus firmus.

| Species | Rhythm against each cantus note | New skill |
|---|---|---|
| 1 | one note | consonance, motion, cadence |
| 2 | two notes | passing notes on the weak beat |
| 3 | four notes | stepwise runs, neighbour notes |
| 4 | syncopated, tied across the beat | suspensions |
| 5 | mixed (florid) | all of the above, as real melody |

**Core rules (strict style).**

- Begin on a perfect consonance (unison, fifth or octave) and end on a unison or octave.
- Use mainly stepwise motion; follow a leap by a step in the opposite direction.
- Do not approach a perfect interval by similar motion (hidden or direct fifths and octaves).
- Never move in parallel perfect fifths or octaves.
- Treat a dissonance as a controlled event: a passing or neighbour note is approached and left by step, and a suspension is also prepared, held over from a consonance, and resolved down by step.
- Keep voices from crossing, and keep neighbouring upper voices within an octave of each other.

**Invertible counterpoint.** If two voices can swap places, so that the lower becomes the higher, intervals invert. Counting interval numbers (a unison is 1, an octave is 8), an interval of number $n$ becomes $9 - n$. Thirds become sixths and fifths become fourths. That is why a composer writing a fugue must check the subject against its countersubject both ways.

**Fugue.** A fugue states a *subject* alone, then an *answer* usually at the fifth, with the first voice carrying a *countersubject*. Between statements come *episodes*, and *stretto* has the subject entering before the previous entry has finished. Bach's *Well-Tempered Clavier* (Book I, 1722) and the unfinished *Art of Fugue* are the standard models.

**Why these rules?** One account is historical convention; another is perceptual. Huron (2001) argued that many voice-leading rules can be derived from how the ear separates simultaneous lines: they keep voices distinct (avoid fusion, crossing and parallel motion) so that listeners can track each line, as Bregman (1990) described in work on auditory streams ([[hearing-brain]]). Not every rule fits that account.

**Where AI meets it.** Counterpoint is a constraint problem that suits search ([[search]]). Ebcioglu's CHORAL system (1988) harmonised Bach chorales by rules and search. DeepBach (Hadjeres, Pachet and Nielsen, 2017) went the other way: a neural model trained on Bach's own chorales, which generates new four-part harmonisations by repeatedly resampling notes given their neighbours in time and in other voices. The two approaches differ: rules follow a textbook, while a trained model learns the habits Bach actually kept, including the rules he broke. The analogy is loose, because the model has no stated rules and cannot explain why a chord is right.

?? In invertible counterpoint, what does an interval of a fifth become when the voices swap?
- A third.
- *A fourth.
- A sixth.
- An octave.
>> Interval number $n$ becomes $9 - n$ on inversion, so a fifth becomes a fourth.

## 5
**What is known.** The strict style taught by Fux summarises sixteenth-century practice only roughly. Jeppesen (published in Danish around 1930 and in English in 1939) went back to Palestrina's actual music and described its habits more faithfully, and teachers have used his account since. Bach's own practice in chorales and fugues is freer and more chromatic than the textbook, and it is the break from the rule at the right moment that often gives the effect.

**Open questions.**

- *Convention or perception?* Huron (2001) argued that many rules serve the listener's ability to follow separate lines, and tests with listeners support parts of this. Whether the rules are better explained by hearing, by training or by the writing habits of a school remains debated.
- *How do masters bend the rules?* Corpus studies compare thousands of passages of a composer with the textbook. A rule broken often is a tendency; a rule broken only in special places is a signal that the composer wants something.

?? What did Huron (2001) argue about the rules of voice leading?
- They were invented by computers.
- *Many can be derived from how the ear keeps separate lines apart.
- They apply only to piano music.
- They have no connection to hearing.
>> He proposed that avoiding fusion and crossing of lines helps listeners follow each voice.

@@ improvisation
say: Improvising is making music up as you play, by drawing on a stored vocabulary of patterns and the shared chord structure, and by reacting to the other players.
mixup: Improvisation is not random playing, nor is it composition done instantly out of nothing. Improvisers practise for years to build a vocabulary, and a good solo is largely assembled from learned pieces fitted to the moment.
real: In January 1975 the pianist Keith Jarrett gave a concert in Cologne, played entirely from improvisation, in the evening on a piano that was not the one he had wanted. The recording, *The Köln Concert*, became one of the best-selling solo jazz albums. Each piece was made up on the spot, yet shaped by Jarrett's long training in harmony and form.

## 1
Think of a good conversation. Nobody wrote the script. You say things you have never said in exactly that way, in answer to what the other person just said. Yet you are not inventing language: you use words and phrases you already know, put together to fit the moment.

Improvising in music is like that. A jazz player does not make up a brand-new language of notes. They know a huge stock of short phrases, the scale that goes with each chord, and the tune's pattern. During a solo they pick and join and change these on the fly, listening to the drummer and bassist, and responding.

That is why a beginner and an expert sound so different. The beginner has few phrases and little time to choose. The expert has thousands, and chooses almost without thinking, with a sense of where the music is going.

**Improvisation** is making music in the moment with this kind of trained freedom.

?? What does a skilled improviser mainly draw on?
- Notes chosen at random.
- *A large stock of learned patterns, fitted to the chords and the other players.
- A script written in advance.
- Silence.
>> Improvisation recombines a learned vocabulary in the moment, guided by the harmony and the group.

## 2
**Improvisation** is making up music while performing it. It happens in jazz, blues, rock, Indian classical music (raga), Persian music, flamenco, folk traditions and church organ playing, and in historical Western practice, where baroque performers were expected to add ornaments and fill in chords. Outside music, improvisational theatre follows the same logic: agreed rules, and invention inside them.

**What the improviser has to hold in mind:**

- **The framework.** In jazz, usually a cycle of chords ([[chords-harmony]]), such as the 12-bar blues or a 32-bar song form ([[musical-form]]). The soloist knows where they are in it at every moment.
- **The material.** Scales and arpeggios that fit each chord ([[scales-keys]]), plus memorised licks and motifs ([[melody-motif]]).
- **The other players.** Rhythm, volume and mood are negotiated live.

**What it is not.** It is not free of structure. Even "free" improvisation sets up its own shared habits within a few minutes.

**Why it matters.** It is a model of how skill works: slow learning of patterns, then fluent recombination. It shows creativity ([[creativity]]) as search through learned material under time pressure, rather than a flash from nowhere.

**How to think about it.** An improviser is both a performer and a composer, working on a clock that does not stop. The ideas of scale and chord supply the *map*; patterns supply the *vocabulary*; listening supplies the *steering*. Composing ([[composing-music]]) and improvising differ mainly in whether the choices can be revised.

?? Why does an improviser need to know the chord changes?
- To avoid playing with other people.
- *They are the framework that tells which notes will sound right at each moment.
- To make the tune longer.
- They are not needed.
>> The chords tell the soloist which scale and notes fit at each moment.

## 3
**A 12-bar blues in C.** The standard chord plan, one chord per bar unless marked:

| Bars | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Chord | C7 | C7 | C7 | C7 | F7 | F7 | C7 | C7 | G7 | F7 | C7 | G7 |

This is chords built on the first, fourth and fifth degrees of the C scale (C, F, G). At 120 beats per minute in 4/4, one bar is 2 seconds, so one chorus of 12 bars lasts 24 seconds. A soloist playing five choruses plays for 2 minutes without needing to count anything but where they are in the cycle.

**One step of the vocabulary: the ii-V-I.** A pattern that fills jazz tunes is the chord sequence Dm7, G7, Cmaj7 (in C). Each chord has a third and a seventh that give it its character, called *guide tones*:

| Chord | Third | Seventh |
|---|---|---|
| Dm7 | F | C |
| G7 | B | F |
| Cmaj7 | E | B |

Follow the line: the seventh of Dm7 (C) moves down a semitone to the third of G7 (B), and then B is already a note of Cmaj7. The third of Dm7 (F) stays on F as the seventh of G7, then moves down a semitone to E, the third of Cmaj7. A soloist who simply plays a stepwise line landing on the guide tones, C to B and F to E, produces a smooth melody that outlines the chords, without composing a thing in advance.

**Counting freedom.** With a pentatonic scale of five notes and four choices of rhythm per beat, a four-beat phrase has $(5 \times 4)^4 = 160{,}000$ possibilities. Almost all are poor, which is why learned patterns, and not blind choice, do the work.

?? In the 12-bar blues in C above, which chord is in bar 9?
- C7
- F7
- *G7
- Dm7
>> The table puts G7 in bars 9 and 12.

## 4
**Specialist view.** Several accounts of how improvisers work agree on a few points.

**Formulaic composition.** Parry and Lord's studies of Balkan epic singers (Lord's *The Singer of Tales*, 1960) found that oral poets compose in performance from a stock of metrical formulas and themes. The same idea applies to jazz: an improviser's solo is a chain of familiar units, joined and varied. Pressing (1988) described improvisation as generating the next section from a knowledge base, a plan for the form, and feedback from what has just been played, all inside a short time window.

**Chords and scales.** Jazz theory maps chord quality to scale choice: a dominant seventh chord suggests the mixolydian scale or altered scales; a minor seventh suggests dorian. This is a teaching map, not a law. Many players, Charlie Parker among them, emphasised chord tones on strong beats and passing notes on weak ones, so the harmony is clear to the ear.

**Learning.** Berliner (1994), in *Thinking in Jazz*, documented through interviews how players learn: transcribing recordings, imitating, playing with others and absorbing the culture. Most skill is acquired by hearing and copying.

**In the brain.** Limb and Braun (2008) scanned jazz pianists in an fMRI scanner while they played a memorised piece and while they improvised. During improvisation, activity went down in a region linked with self-monitoring and up in a region linked with self-expression. The task was artificial (a keyboard in a scanner), so the findings are suggestive rather than final.

**Where AI meets it.** The standard AI analogy is that improvising is next-note prediction: given the notes so far, the chords and the other players, choose what comes next ([[next-token]], [[language-model]]). Pachet's Continuator (about 2003) learned a player's style and answered phrases in kind. The analogy is loose in two ways. A machine in a sequence model sees only a stream, while a human improviser also has intention, body, the room and the audience's reaction. And the human is acting under real-time attention limits, which shape the music itself. Improvisation also connects to [[creativity]] and [[search]]: the player searches a space of phrases under the clock.

?? What did Lord's study of Balkan epic singers suggest?
- Singers memorised every word in advance.
- *Singers composed in performance from stock formulas and themes.
- Singers invented a new language each night.
- Singers read from scores.
>> Lord found that oral poets assemble a performance from a store of formulas, as jazz players do with licks.

## 5
**What is known.** Improvisers combine a large learned vocabulary with real-time decisions, and expertise takes years. Brain imaging suggests different patterns of activity from playing a memorised part, though methods are limited. Berliner's (1994) interviews and Lord's (1960) fieldwork give strong accounts of how performers build their repertoire.

**Open questions.**

- *What is the unit of choice?* Are improvisers choosing notes, patterns, gestures, or sound goals? Different models give different answers and are hard to test.
- *Group improvisation.* How a trio coordinates in real time, with timing differences of a few tens of milliseconds, is under study using recordings and motion tracking.
- *Teaching.* Some argue that formal teaching of patterns can make playing stiff; others that it is the only reliable route. Evidence is mostly from case studies.
- *Is it creativity or recombination?* The line between a fresh idea and a skilful variation is a matter of definition, and it matters for the same question about machines ([[creativity]]).

**Landmarks.** Lord (1960) on formulaic composition. Pressing (1988) on cognitive models of improvisation. Berliner (1994), *Thinking in Jazz*. Limb and Braun (2008), the fMRI study of jazz pianists.

?? What did Limb and Braun (2008) find during jazz improvisation?
- No brain activity at all.
- *Reduced activity in a self-monitoring region and increased activity in a self-expression region.
- The same activity as when reading a score.
- Louder playing.
>> Their fMRI study of jazz pianists reported that pattern, with the caveat that the task was artificial.

@@ digital-audio-editing
say: Digital recording measures a sound wave many thousands of times a second and stores the measurements as numbers, which software can then cut, layer, mix and reshape.
mixup: Digital audio is not a lossy copy by nature. Sampled correctly, the numbers hold everything below half the sampling rate, so the limits are set by the rate and the number of bits, and by what happens in later editing and compression.
real: The Compact Disc, agreed by Philips and Sony around 1980 and launched in Japan in October 1982, stores stereo sound as 44,100 measurements per second per channel, each a 16-bit number. The rate was set so that the sound covers the whole range of human hearing, which reaches about 20,000 hertz, with a margin for the filters, and it also fitted the video-tape equipment then used to carry digital audio.

## 1
Imagine filming a spinning wheel with a camera that takes 24 pictures a second. Each picture is frozen. Play them back fast, and your eye sees smooth motion again. Digital sound works in the same way. A microphone makes an electric signal that follows the air pressure of the sound. A converter measures that signal tens of thousands of times a second and writes down each measurement as a number.

Once the sound is a long list of numbers, you can do things tape could not do easily. You can cut out a cough and close the gap. You can copy a chorus, paste it again, make one voice quieter, add an echo, or run a section backwards. You can undo any step, because the original numbers are still there.

That is why anyone with a laptop can now edit a podcast or build a record. The sound has become data. **Digital audio editing** is working on that data.

?? What does a digital recorder store?
- A tiny copy of the air itself.
- *A long list of numbers measuring the sound wave at regular moments.
- Only the loud parts.
- A picture of the sound.
>> The recorder takes many measurements per second and stores each as a number.

## 2
**Digital audio** is sound stored as a sequence of numbers. Two settings decide its quality:

- **Sample rate**: how many measurements per second. CDs use 44,100 per second; video and studio work often use 48,000.
- **Bit depth**: how many binary digits describe each measurement. 16 bits give $2^{16} = 65{,}536$ possible levels; 24 bits give 16,777,216.

The step from continuous sound to numbers is **sampling** (in time) and **quantisation** (in level). The rule that makes it work is the sampling theorem ([[sampling-theorem]]): a signal with no frequencies above half the sample rate can be rebuilt exactly from its samples. At 44,100 samples per second, that limit is 22,050 hertz, above what most people can hear.

**What you can do with it.**

- **Edit**: cut, copy, move and delete stretches of sound, with fades to avoid clicks.
- **Layer**: record on many *tracks* and mix them by adding the numbers.
- **Process**: change loudness, equalise (boost or cut a range of frequencies), add reverb, stretch time, correct pitch.
- **Store and send**: as raw numbers (WAV), compressed without loss (FLAC) or with loss (MP3, AAC) ([[compression]]).

**How to think about it.** The recording starts as a pressure wave ([[sound]]). Once it is numbers it is like any other data ([[encoding]]), which means software can transform it freely. The skill is knowing what each transformation does to the wave, which is why editors learn to read waveforms and, at the specialist level, spectra ([[fourier]]).

?? Why does a CD sample at 44,100 times per second?
- To make the disc spin faster.
- *To capture frequencies up to 22,050 hertz, which covers the range of human hearing.
- Because computers prefer big numbers.
- To make files smaller.
>> The sampling theorem says half the rate is the highest frequency kept, and 22,050 hertz is above hearing.

## 3
**Sampling a tone by hand.** Take a pure 1,000-hertz tone and sample it at 8,000 times per second. Each sample is $\sin(2\pi \times 1000 \times n / 8000)$, so there are 8 samples per cycle. For $n = 0$ to 7 the values are:

| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Value | 0 | 0.707 | 1 | 0.707 | 0 | -0.707 | -1 | -0.707 |

In 16 bits the biggest positive value is 32,767, so these are stored as 0, 23,170, 32,767, 23,170, 0, -23,170, -32,767, -23,170. Eight numbers per cycle is plenty to rebuild the wave.

**When the rate is too low.** Sample a 5,000-hertz tone at 8,000 per second. The limit is 4,000 hertz, so 5,000 is too high, and the samples look exactly like those of a tone at $8000 - 5000 = 3000$ hertz. This is *aliasing*: a false lower tone. That is why a recorder removes frequencies above half the rate before sampling. Likewise a 30,000-hertz tone at 44,100 samples per second would fold down to $44{,}100 - 30{,}000 = 14{,}100$ hertz.

**Mixing and gain.** To mix two tracks, add their samples. Suppose each track peaks at 0.7 of full scale. Added, the peak can reach 1.4, which is beyond full scale, so the result is *clipped* (the top is flattened). The fix is to lower each track first. A change of -6 decibels multiplies amplitude by $10^{-6/20} = 0.501$, nearly half, so each track peaks at about 0.351 and the sum at about 0.70. Decibels are a logarithmic measure: every 6 dB roughly doubles or halves amplitude.

**Cutting.** Cutting a wave at a random point leaves a jump, heard as a click. Editors cut at a point where the wave crosses zero, or apply a short *crossfade* of a few milliseconds, one clip fading out as the next fades in.

**How much data?** $44{,}100 \times 16 \times 2$ channels is 1,411,200 bits per second, which is about 10.6 megabytes per minute.

?? A mix could peak at 1.4 times full scale. What happens if nothing is done?
- It sounds twice as loud with no change.
- *It clips: the peaks are flattened and the sound distorts.
- It plays back more quietly.
- The file becomes shorter.
>> Numbers beyond full scale cannot be stored, so the tops of the waves are cut flat.

## 4
**Specialist view: converting.** An *analogue-to-digital converter* low-pass filters the signal, samples it, and rounds each value to the nearest level. Rounding adds *quantisation error*, spread across the spectrum like faint noise. For a full-scale sine, the best signal-to-noise ratio is about $6.02 N + 1.76$ decibels for $N$ bits, which is 98 dB for 16 bits. The simple range of $20 \log_{10} 2^{N}$ gives 96.3 dB for 16 bits and 144.5 dB for 24 bits. Very quiet passages can be affected more, because the rounding error then correlates with the signal. **Dither**, a very small random noise added before rounding, makes the error a steady hiss instead of a distortion (Lipshitz, Wannamaker and Vanderkooy, 1992), and is applied when reducing bit depth.

**Working inside a computer.** Digital audio workstations process in 32-bit or 64-bit floating point, which leaves large headroom, so intermediate levels can exceed 0 dB without clipping until the final output. Real-time work depends on buffers. A buffer of 256 samples at 48,000 Hz adds $256 / 48000 = 5.3$ milliseconds of delay each way; smaller buffers reduce delay but risk dropouts when the computer cannot keep up.

**Editing in the frequency domain.** Many tools use the short-time Fourier transform ([[fourier]]): slice the audio into overlapping frames, transform each, change the spectrum, and transform back. This is how a *noise reduction* tool lowers hum, how a *phase vocoder* stretches time without changing pitch, and how spectral editors let you paint out a cough.

**Where AI meets it.** Neural networks are now used for specific editing jobs. *Source separation* models, such as Demucs (Défossez and colleagues, 2019), split a mix into vocals, drums, bass and the rest, which the classical methods could not do cleanly. *Speech enhancement* models remove noise. *Neural codecs* such as SoundStream (Zeghidour and colleagues, 2021) and EnCodec (Défossez and colleagues, 2022) compress audio into small sequences of discrete tokens ([[tokens]], [[quantisation]]) that a [[transformer]] can model. Speech recognisers produce transcripts that let editors cut audio by editing text. Voice-cloning models raise questions of [[consent]] and [[deepfakes]], and one answer is marking generated sound with a [[watermarking]] signal. The link to classical tools is partial: neural models make the edit by learning from examples, so they can invent plausible content, which a filter never does.

?? Why is dither added when reducing bit depth?
- To make the file smaller.
- *So rounding error becomes a steady faint hiss instead of correlated distortion.
- To raise the pitch.
- To remove all noise.
>> Small random noise breaks the link between the error and the signal, so the error sounds like benign noise.

## 5
**What is known.** The sampling theorem (Nyquist's work of 1928 on telegraph signalling, and Shannon's statement of the theorem in 1949) tells us exactly what sampling preserves. Textbooks such as Oppenheim and Schafer's *Discrete-Time Signal Processing* set out the theory of filtering and transforming sampled signals. For typical recordings, the limits that matter in practice are the quality of converters and the quality of the room and microphone, not the theory.

**Open questions.**

- *Editing generated and altered sound.* Neural tools can now fix a word in a recorded sentence, clone a voice from a short sample or extend a track. This makes the old assumption that a recording is evidence harder to rely on.
- *Detection.* Challenges such as ASVspoof, run since 2015, test whether detectors can tell synthetic speech from real, and results tend to degrade on new generators the detectors were not trained on.

?? What does the sampling theorem say about a signal with no frequencies above half the sample rate?
- It will always be distorted.
- *It can be rebuilt exactly from its samples.
- It must be stored in 24 bits.
- It must be compressed.
>> Under that condition the samples contain all the information needed to rebuild the original wave.

@@ synthesis
say: A classic synthesiser makes sound from an oscillator that produces a simple wave, a filter that shapes its overtones, and an envelope that controls how its loudness changes over time.
mixup: A synthesiser is not a machine that stores recordings of instruments and plays them back. Many do (those are samplers), but a classic synthesiser builds a sound from scratch out of waves, and can make sounds no acoustic instrument can.
real: In 1968 the composer Wendy Carlos, with producer Rachel Elkind, released *Switched-On Bach*, a record of Bach's music played on a Moog modular synthesiser, built up one line at a time on tape. It sold widely and showed the public that electronic instruments could play serious music. It also showed counterpoint in action, since each voice was recorded separately.

## 1
Think of making a soup. You start with a plain stock: a simple basic flavour. You add herbs and strain it to get the taste you want. Then you decide how it is served: all at once and hot, or slowly and cooling.

A synthesiser makes sound in three steps like that. First, a source makes a plain, buzzy tone that goes on forever, like a very simple instrument. Second, a **filter** removes some of the buzz so that the tone becomes mellow or sharp. Third, a **volume shape** decides how the sound starts and ends: a quick pluck, a slow swell, a long fade.

By changing these three things you can make a bass, a bell, a whoosh or a spaceship. None of them has to be a real instrument. You are not copying the sound of something that already exists. You are building a new sound from plain parts.

?? What are the three basic parts of a classic synthesiser?
- A piano, a drum and a guitar.
- *A source of simple waves, a filter and a volume shape.
- A microphone, a speaker and a cable.
- A recording, a copy and a mixer.
>> An oscillator, filter and envelope make and shape the sound.

## 2
A **synthesiser** makes sound electronically from simple ingredients. The classic design, called *subtractive synthesis*, has three main blocks:

- **Oscillator**: repeats a wave shape at a set frequency, which sets the pitch. Common shapes are sine (pure), triangle (soft), square (hollow) and sawtooth (bright and buzzy). It uses the idea of oscillation ([[oscillations]]).
- **Filter**: lets some frequencies through and removes others. A *low-pass* filter cuts the highs and makes the sound darker. The *cutoff* setting says where the cut begins.
- **Envelope (ADSR)**: shapes loudness over time with four stages: *attack* (time to reach full volume), *decay* (fall to the sustain level), *sustain* (level held while a key is down) and *release* (fade after the key is lifted).

A **low-frequency oscillator** (LFO), too slow to hear as a note, can wobble the pitch (vibrato) or the filter, which gives movement.

**Why it works.** The ear hears a sound's character, its *timbre*, from the mix of overtones it contains ([[timbre-overtones]]). A sawtooth is rich in overtones. A filter lets you choose how many to keep. Since a plucked sound starts bright and dulls as it fades, moving the filter with the envelope imitates a real instrument.

**Other approaches.** *Additive* synthesis adds many sine waves. *FM* (frequency modulation) makes complex sound by one oscillator wobbling another. *Sampling* plays back recordings. *Physical modelling* simulates the vibrating string or tube.

**How to think about it.** Synthesis is the reverse of analysis. Fourier showed that any steady sound can be described as a sum of sine waves ([[fourier]]). A synthesiser builds a sound by choosing that sum, and a filter chooses which parts to keep. Keyboards and apps then let you play it.

?? What does a low-pass filter do?
- Makes the sound louder.
- *Removes high frequencies, making the sound darker.
- Raises the pitch.
- Adds an echo.
>> A low-pass filter passes lows and cuts highs above its cutoff.

## 3
**Building a note by hand.** Play MIDI note 45, the A two octaves below the A at 440 hertz. Its frequency is $440 \times 2^{(45-69)/12} = 440 \times 2^{-2} = 110$ Hz.

**Oscillator.** A sawtooth wave of 110 Hz contains every harmonic, at 110, 220, 330 and so on, with the $k$th harmonic having amplitude $1/k$. (A square wave has only odd harmonics at $1/k$; a triangle has only odd harmonics at $1/k^2$; a sine has just one.)

**Filter.** A simple one-pole low-pass filter with cutoff 500 Hz scales each harmonic of frequency $f$ by $1/\sqrt{1 + (f/500)^2}$. Multiplying gives:

| Harmonic k | Frequency (Hz) | Saw amplitude | Filter gain | After filter |
|---|---|---|---|---|
| 1 | 110 | 1.000 | 0.977 | 0.977 |
| 2 | 220 | 0.500 | 0.915 | 0.458 |
| 3 | 330 | 0.333 | 0.835 | 0.278 |
| 4 | 440 | 0.250 | 0.751 | 0.188 |
| 5 | 550 | 0.200 | 0.673 | 0.135 |
| 6 | 660 | 0.167 | 0.604 | 0.101 |
| 7 | 770 | 0.143 | 0.545 | 0.078 |
| 8 | 880 | 0.125 | 0.494 | 0.062 |

The top harmonics are reduced, so the note sounds mellower. Lowering the cutoff to 200 Hz would reduce them more; raising it would brighten the note.

**Envelope.** Set attack 0.1 s, decay 0.2 s, sustain 0.6, release 0.5 s, and hold the key for 1 s.

| Time (s) | 0 | 0.05 | 0.1 | 0.2 | 0.3 | 1.0 | 1.25 | 1.5 |
|---|---|---|---|---|---|---|---|---|
| Level | 0 | 0.5 | 1.0 | 0.8 | 0.6 | 0.6 | 0.3 | 0 |

The sound's loudness at each moment is the oscillator times the filter times this level. Wiring the envelope to the filter cutoff as well would make the note bright at the start and darker as it settles.

?? In the envelope above, what is the level at 0.2 seconds?
- 1.0
- 0.6
- *0.8
- 0.5
>> Decay runs from 1.0 at 0.1 s to 0.6 at 0.3 s, so the halfway point at 0.2 s is 0.8.

## 4
**Specialist view: history.** Max Mathews at Bell Labs wrote the first widely used computer music programs from 1957 (Music I and its successors). Robert Moog built voltage-controlled modules in the mid 1960s, where one signal controls another, so that oscillators, filters and envelopes could be patched together; the Minimoog (1970) put a fixed set of them in a portable instrument. John Chowning discovered at Stanford in the late 1960s that frequency modulation of audio-rate waves gives rich, changing spectra, published in 1973; Yamaha licensed it and produced the DX7 in 1983.

**Filters.** A filter is a circuit or algorithm with a *frequency response*. A one-pole low-pass filter falls 6 decibels per octave beyond the cutoff; the Moog ladder filter has four poles and falls 24 dB per octave and has a *resonance* control which feeds the output back to emphasise the cutoff frequency, giving the characteristic squelch.

**FM synthesis.** If a carrier of frequency $f_c$ is modulated by a wave of frequency $f_m$ with index $I$, the spectrum contains lines at $f_c \pm k f_m$ with amplitudes given by Bessel functions $J_k(I)$. Example: carrier 440 Hz, modulator 100 Hz, index 1. The amplitudes are $J_0(1) = 0.765$ at 440 Hz, $J_1(1) = 0.440$ at 340 and 540 Hz, and $J_2(1) = 0.115$ at 240 and 640 Hz. Raising the index spreads energy into more sidebands, like opening a filter.

**Physical modelling.** The Karplus-Strong plucked string (1983) fills a delay line of $N$ samples with noise and repeatedly averages neighbouring samples. The pitch is $f_s / N$ roughly: at 44,100 Hz, $N = 100$ gives 441 Hz. It is a simple algorithm that gives a convincing pluck.

**Where AI meets it.** Neural networks have been used to make sound directly. WaveNet (van den Oord and colleagues, 2016) generated audio one sample at a time with a convolutional network; NSynth (Engel and colleagues, 2017) learned a space of instrument sounds in which one can move between timbres. DDSP (Engel and colleagues, 2020) put classical blocks, oscillators, filters and reverb, inside a trained network so the model learns the control signals, and the result is controllable in a way purely generative audio models are not. Newer systems ([[diffusion]], [[transformer]]) generate music from text. The comparison is loose: a classic synth has a few knobs with known meaning, while a neural model has a huge number of parameters whose roles are not labelled.

?? In FM synthesis, which Bessel function gives the amplitude of the carrier at index 1?
- $J_1(1) = 0.440$
- *$J_0(1) = 0.765$
- $J_2(1) = 0.115$
- $J_3(1) = 0.020$
>> The carrier itself, at frequency $f_c$, has amplitude $J_0(I)$.

## 5
**What is known.** The classic parts (oscillators, filters, envelopes) are well understood. The mathematics of FM, the stability of digital filters and the avoidance of aliasing are textbook material. Karplus and Strong's algorithm (1983) and Chowning's FM paper (1973) are still taught as examples of getting rich sound from simple computation.

**Open questions.**

- *Control.* A synthesiser with hundreds of settings is hard to navigate. How to let a player describe a sound ("warmer", "more like rain") and find the right settings is an active topic, including neural methods that match a target recording.
- *Learned sound versus built sound.* Neural models can produce very realistic audio but give little insight into why a sound is what it is. Hybrid models such as DDSP try to keep interpretable parts.
- *Authorship.* Artists debate how much of the sound should be made by hand. Is a preset a choice or a shortcut, and is a text-to-music model an instrument or an author?

?? Which AI approach builds classical oscillators and filters into a trained network?
- WaveNet
- *DDSP
- ASVspoof
- Dither
>> Differentiable digital signal processing keeps oscillators and filters as parts the network learns to control.

@@ narrative-structure
say: A narrative arranges events into a plot, with a beginning, mounting trouble, a turning point and an ending, and the order in which it tells them can differ from the order in which they happened.
mixup: A plot is not just the list of what happens. A list says one thing and then another. A plot says why: each event matters because of what came before, and the telling may jump about in time.
real: Vladimir Propp, a Russian scholar, studied a hundred fairy tales from a standard collection and published *Morphology of the Folktale* in 1928. He found that the tales shared a small set of recurring story steps, which he called functions, such as a hero leaving home, receiving a magic helper and facing a villain, and that they came in the same order (a tale might leave some out), even though the characters differed. He counted thirty-one such steps.

## 1
Here are two ways to say the same thing. "The baby cried. Then the mother picked it up." That is a list. Now: "The baby cried, and the mother picked it up because she could not bear the sound." That is a story. The only difference is a reason. One thing makes the next thing happen, and we care.

A story needs a person who wants something, something in the way, and a change. Think of any tale you know. Someone sets out, meets trouble, and the trouble grows. There is a moment when everything could go either way. Then it ends, and the world is a little different from how it began.

Storytellers can also tell it out of order. A film can open on the worst moment and then go back to show how it came about. The events happen in one order; the telling uses another. Our minds do the sorting without effort.

This planned arrangement of events is called **narrative structure**, and the arrangement itself is the **plot**.

?? What turns a list of events into a plot?
- Making it longer.
- *Making the events connected by cause, so that each one matters because of the last.
- Using a lot of adjectives.
- Telling it in the present tense.
>> Plot comes from cause and consequence: events that matter to each other, not merely follow each other.

## 2
A **narrative** is an account of connected events. The terms that literary students use:

- **Story** (or *fabula*): the events in the order they happened.
- **Plot** (or *syuzhet*): the events as the work presents them, including the order, the gaps and the emphasis. The Russian Formalists made this distinction in the early twentieth century.
- **Conflict**: what stands between a character and what they want.
- **Climax**: the turning point of greatest tension, after which the outcome is settled.
- **Resolution**: how things end up.

A classic outline, drawn by the German writer Gustav Freytag in 1863 for drama, is five parts: *exposition* (setting up), *rising action*, *climax*, *falling action* and *denouement* (tying up loose ends). Aristotle, in the *Poetics* (fourth century BCE), had already said that a whole plot has a beginning, middle and end, and that the best turns in tragedy come from a reversal of fortune and a recognition of who someone really is. E. M. Forster (1927) pointed out that a plot needs causes, not only time.

**Where you meet it.** Films, novels, adverts (a problem, a product, a happy ending), jokes (set-up and punchline) and news reports. Writing courses teach it as a craft.

**What it is not.** It is not a formula that guarantees a good story, and not all narratives follow it: a diary or a modernist novel may not.

**How to think about it.** People make sense of life by arranging events into stories ([[self-narrative]]), which is why plot feels natural. Plot shapes recur across stories, so readers learn what usually comes next ([[pattern]]). Writers use that expectation: they satisfy it, delay it or break it. Choosing who tells the story ([[point-of-view]]) and which kind of story it is ([[genre-convention]]) are the next decisions.

?? In the terms story and plot, which one can rearrange the order of events?
- Story
- *Plot
- Neither
- Both always keep the same order
>> The plot is how events are presented, and it may jump backward or forward in time.

## 3
**Telling a story two ways.** Here are six events in the order they happen (the story), numbered 1 to 6:

1. Mara inherits her grandfather's lighthouse.
2. She finds a locked box in the cellar.
3. She searches for the key for a week.
4. A storm cuts the causeway, so she is alone.
5. She finds the key hidden inside the old lamp.
6. The box holds letters that explain why her grandfather never left.

A plot could tell them in the order 1, 2, 3, 4, 5, 6. Or it could open on the storm and flash back: the telling order is 4, 1, 2, 3, 5, 6. Now the reader begins already in danger, then learns how she got there, and the discovery in event 5 arrives when tension is highest.

| Telling position | 1st | 2nd | 3rd | 4th | 5th | 6th |
|---|---|---|---|---|---|---|
| Event told | 4 | 1 | 2 | 3 | 5 | 6 |

The *discourse* has two further controls, which the French theorist Gérard Genette (1972) named: *duration* (how much text each event gets; a week of searching might take one line, and the storm night ten pages) and *frequency* (telling once an event that happened once, or retelling it).

**Shape of tension.** On a scale of 0 to 10, tension might run 2, 4, 5, 7, 9, 3 across the six parts of the telling: rise to the key discovery, then a drop at the end. Sketching tension like this is a quick way to test a plot.

**Measuring emotional arcs.** Reagan and colleagues (2016) estimated each story's emotional shape by scoring the happiness of the words in a sliding window across the text, and found that over a thousand stories from Project Gutenberg fell into six basic shapes: rise, fall, fall then rise, rise then fall, rise-fall-rise, and fall-rise-fall. A tiny version: window scores of 0.2, -0.1, -0.5, -0.2, 0.3 describe a "man in a hole" arc (a fall and a recovery).

?? Using the telling order 4, 1, 2, 3, 5, 6, which event is told second?
- Event 4
- *Event 1
- Event 2
- Event 6
>> The telling order lists events by position, and the second place holds event 1, the inheritance.

## 4
**Specialist view: theory.** Narratology is the formal study of narrative. Several lines of work matter.

**Structuralism.** Propp (1928) described folktales as sequences of thirty-one functions performed by a small cast of roles, and later narratologists such as Barthes and Todorov looked for grammars of narrative, small units combined by rules. Genette's *Narrative Discourse* (1972) separated the relationships between story and telling into order, duration and frequency, plus mood and voice.

**Cause and structure.** Story theorists distinguish *kernels* (events that open choices and cannot be removed without changing the story) from *satellites* (events that elaborate). Chekhov's gun, the idea that a prominent object must pay off, is a rule of economy: details are planted for a reason.

**Ideas that every plot is one of a few.** Polti (1895) listed thirty-six dramatic situations; Booker (2004) argued for seven basic plots. Both are popular, and both have been criticised as selective, since with enough abstraction almost any story fits any scheme, and what is gained is not a prediction but a description.

**Data-driven shapes.** Reagan and colleagues (2016) used sentiment scoring of word windows with matrix decomposition, clustering and self-organising maps, and reported six arcs. Critics note that word-level sentiment misses irony and that the arcs were found in a corpus of older fiction in English.

**Where AI meets it.** Language models write stories one token at a time ([[next-token]], [[language-model]]). They produce good local sentences and typical beats, because narrative patterns are heavily represented in training text ([[pattern]]). The difficulty is long-range structure: keeping a character's goal, a planted detail and a final payoff consistent over thousands of words. Methods that add planning ([[planning]]), such as writing an outline first and then expanding it, help. The link to the older field is real but limited: the model learns plot shape as statistics, not as an understanding of why a reader cares, and so it tends towards the most expected arc. Interactive drama systems, such as the game *Façade* (Mateas and Stern, 2005), tried to manage plot from the player's choices with hand-built rules.

?? What is a "kernel" event in narrative theory?
- A very long event.
- *An event that opens a choice and cannot be removed without changing the story.
- The first sentence.
- A minor detail of scenery.
>> Kernels are the points where the story could branch; satellites merely elaborate.

## 5
**What is known.** Readers across cultures recognise beginning, middle and end, and understand causal and temporal order. Narrative theory has strong tools for describing how a text arranges time: Genette's order, duration and frequency are used worldwide. Computational studies have started to measure emotional shape at scale, with Reagan and colleagues (2016) as the best-known example.

**Open questions.**

- *Are there a few universal plots?* Propp's pattern is good for the corpus he studied. Whether the same holds across all cultures is contested, and larger comparisons depend on how stories are coded.
- *Is "story" a universal mode of thought?* Some psychologists argue that people understand events as narratives. Others warn that this overstates it, and that much thinking is not narrative.
- *Machines and plot.* Can a system plan a whole novel's arc and carry a theme? Current systems are better at scenes than at full books, and evaluating story quality automatically is unsolved.

?? Who published a study of the structure of Russian folktales in 1928?
- Aristotle
- Gustav Freytag
- *Vladimir Propp
- Gérard Genette
>> Propp's *Morphology of the Folktale* appeared in 1928 and described thirty-one recurring functions.

@@ point-of-view
say: The person who tells a story, and how much they know, controls what the reader learns, and an unreliable narrator is one whose account the reader has grounds to doubt.
mixup: An unreliable narrator is not necessarily a liar. They may be mistaken, naive, biased, confused or too close to events. What makes them unreliable is that the reader can see something the narrator does not, or will not, admit.
real: Edgar Allan Poe's story "The Tell-Tale Heart" (1843) is narrated by a man who insists that he is calm and sane while describing, in great detail, a murder and the hallucinated sound that gives him away. The reader soon sees that the narrator's claims and his account do not agree. The literary critic Wayne Booth coined the term "unreliable narrator" in 1961, in *The Rhetoric of Fiction*.

## 1
Imagine hearing about a playground quarrel from two children. One says, "He pushed me for no reason!" The other says, "She called me a name first!" Both are telling the truth as they see it, and neither is telling you all of it. To work out what happened, you notice who is speaking, what they might want you to believe, and what each cannot see.

A story has a teller in just the same way. A novel might be told by a character looking back, by a voice that sees into everyone's mind, or by a camera-like narrator who reports only what can be seen. The choice decides what you can know. A mystery told by the detective's friend keeps secrets because the friend has not guessed them.

Sometimes the teller is shaky. They brag, forget, hide something or misunderstand. A careful reader senses this and reads between the lines. That is how a story can mean more than the narrator says.

The choice of teller is **point of view**. A teller you cannot fully trust is an **unreliable narrator**.

?? What decides what a reader can learn in a story?
- Only the length of the book.
- *Who tells it and how much that narrator knows.
- The colour of the cover.
- Whether it has a title.
>> The narrator's position and knowledge limit what the reader is told.

## 2
**Point of view** has two parts: who speaks (the *person*) and how much they know (the *knowledge*).

- **First person** ("I"): a character tells the story. We get closeness, and also limits.
- **Second person** ("you"): rare, often used in games and experimental writing.
- **Third person limited**: an outside voice that stays inside one character's mind.
- **Third person omniscient**: a voice that knows everything about everyone and may comment.
- **Objective** (or external): reports actions and speech without entering anyone's mind.

Between the narrator and the character there is also a choice of *distance*. Free indirect style, a technique much used by Jane Austen, lets the narrator's voice slide into a character's thoughts without saying "she thought", so that we hear her views and the narrator's irony at once.

**Unreliable narration.** Booth (1961) defined a narrator as reliable when they speak in accord with the values of the work as a whole, and unreliable when they do not. Reasons include a limited or biased view, self-interest, mental illness, youth or naivety, and attempts to deceive. The device invites the reader to work out the difference between what is said and what is so.

**Where you meet it.** Novels, films with voice-over, and games told through a character. Readers learn to judge whether a narrator can be trusted.

**What it is not.** Point of view is not the author's own opinion, and a first-person narrator is not the author.

**How to think about it.** The narrator's choice is part of how the story is told ([[narrative-structure]]). To doubt a narrator, we must model what they know, want and might hide ([[theory-of-mind]]). The reader is always working at two levels: what the narrator says, and what the story shows.

?? A narrator who tells the story of events they only partly understood is best described as
- Omniscient.
- *Limited, and possibly unreliable.
- Objective.
- A second-person narrator.
>> Partial understanding limits what is told, and the reader may see more than the narrator.

## 3
**Spotting unreliability by hand.** Here is a short invented passage, in the first person.

*"I was perfectly calm when I locked the shop. I checked the door eleven times, which anyone would do. My brother says I shouted at him, but he always exaggerates. The neighbour watching me from her window was only being nosy. Whatever they say about the missing money, I never touched it."*

Make a table of what the narrator claims, what the passage itself shows, and what the reader can infer.

| Claim | What the text shows | Inference |
|---|---|---|
| "perfectly calm" | checks the door eleven times | anxious |
| "anyone would do" | eleven is far above normal | insists too much |
| brother "exaggerates" | the narrator does not deny shouting | probably did shout |
| neighbour "only nosy" | narrator notices being watched | feels watched, guilty? |
| "never touched it" | raised unprompted | defensive |

Four cues are used. First, **internal contradiction**: what is said conflicts with what is described. Second, **conflict with others**: another character's account differs. Third, **conflict with known facts**. Fourth, **over-protesting**: strong denials nobody asked for. None of these proves the narrator wrong, but together they build a case, and we can then ask what the story gains by this: tension, irony, sympathy.

**Another kind: naive narrator.** A child narrator who reports adult events accurately but does not grasp them is reliable about facts and unreliable about meaning. Mark Twain's *Adventures of Huckleberry Finn* (1884) is the classic case: Huck believes he is doing wrong when he helps a man escape slavery, while the reader sees that he is doing right.

?? In the passage, which detail most strongly suggests the narrator is not as calm as claimed?
- The shop is locked.
- *Checking the door eleven times.
- The neighbour's window.
- The brother's name.
>> The narrator claims calm but behaves anxiously, which is the mismatch that signals unreliability.

## 4
**Specialist view: narratology.** Gérard Genette (1972) separated two questions that earlier critics confused: *who speaks* (voice) and *who sees* (focalisation). A narrator can tell in the first person ("I") about events that a younger self saw, so the voice is older and the focalisation is the child's. Genette distinguished zero focalisation (the narrator knows more than any character), internal (through one character) and external (from outside, with no access to minds).

**Two theories of unreliability.** The *rhetorical* view of Booth (1961) puts unreliability in the gap between the narrator and the *implied author*, the image of the author that the whole work implies. The *cognitive* or reader-centred view, urged by Nünning (1999), puts it in the reader: unreliability is what readers infer when a narrator's statements do not fit the reader's own frame of reference, and a reader with different values may judge differently. Phelan has distinguished several kinds of unreliability, including mis-reporting, mis-reading and mis-evaluating.

**Distance and dramatic irony.** When the reader knows more than a character, the result is dramatic irony. In a first-person tale, retrospective narration lets an older narrator hint at what the younger one did not see.

**Fiction and the mind.** Zunshine (2006), in *Why We Read Fiction*, argued from cognitive science that fiction exercises our capacity to model other minds (theory of mind), and that complex narration, where several layers of belief must be tracked, is attractive because it keeps that capacity at work. This is a research hypothesis, not a settled finding.

**Where AI meets it.** The connection is with theory of mind ([[theory-of-mind]]): to judge a narrator, a reader must track who believes what. Researchers have tested language models on false-belief tasks and reported mixed results, with some claims that the models passed and others that small changes to the wording make them fail, so what the models are doing is disputed. A second link: a model that writes in the first person can produce a convincing unreliable narrator, but it can also state falsehoods with a steady voice ([[hallucination]]). The two are different: a narrator's unreliability is a device designed by an author so that a reader can detect it, while a model's error is unplanned and usually carries no sign for the reader.

?? In Genette's terms, what does focalisation ask?
- Who is the author.
- *Whose perception the events are presented through.
- How long the book is.
- Which language it is in.
>> Focalisation concerns who sees, as distinct from who speaks.

## 5
**What is known.** Readers readily distinguish narrators, track what each knows and notice mismatches; the vocabulary of person, knowledge, voice and focalisation is widely agreed. Booth's (1961) account gave the field its central term, and Genette's (1972) separation of voice and focalisation is standard.

**Open questions.**

- *Where does unreliability live?* In the text, the implied author, or the reader? Rhetorical and cognitive accounts (Booth, 1961; Nünning, 1999) still compete, and readers' differing judgements, for example about narrators whose values differ from ours, show why the answer matters.
- *Does the concept of the implied author help?* Critics are split on whether it is a useful tool or an unneeded extra.
- *New viewpoints.* Games let the reader act as the focaliser; virtual reality puts the reader in a body. Second-person and shared viewpoints raise questions about who the "I" is, and the theory was written for printed fiction.
- *Fiction and the mind.* Whether reading complex narration improves understanding of other people is claimed (Zunshine, 2006) but hard to test.

**Landmarks.** Booth, *The Rhetoric of Fiction* (1961). Genette, *Narrative Discourse* (1972). Nünning (1999), "Unreliable, compared to what?". Zunshine, *Why We Read Fiction* (2006).

?? Who coined the term "unreliable narrator" in 1961?
- Gérard Genette
- *Wayne Booth
- Edgar Allan Poe
- Mark Twain
>> Wayne Booth introduced the term in *The Rhetoric of Fiction*.

@@ genre-convention
say: A genre is a set of shared expectations, such as a detective story's clues or a tragedy's fall, which writers can follow, twist or break, and readers use to know what kind of story they are reading.
mixup: A genre is not a rulebook that every work must obey, and it is not a fixed list. Genres overlap, change and are partly defined by readers and publishers, so many works belong to more than one, and breaking a convention can be the point.
real: In 1928 the American writer S. S. Van Dine (the pen name of Willard Huntington Wright) published twenty rules for writing detective stories, including that the reader must be given the same clues as the detective and that the culprit should be a person who plays a real part in the tale. Writers soon broke or bent many of them, which shows how a genre's conventions work: they are expectations that readers hold, not laws that bind.

## 1
Walk into a bookshop and you do not need to read a single page to guess what a book is like. A cover with a castle and a dragon means magic. A dark street and a shadowy figure means a crime. Two people looking at each other under a moon means romance. You already know the kind of story, and you know roughly what to expect.

That is the same thing as knowing the rules of a game before you play. In a mystery, someone will be hurt or killed, there will be suspects, clues will be dropped along the way, and at the end the truth will come out. If it ended with "and it was never solved", you would feel cheated, and that feeling shows how strong the expectation is.

Writers and film-makers use these shared expectations as a tool. They can give you exactly what you hoped for, give it in a surprising way, or turn it upside down for a joke or a shock. Each kind of story with its own expectations is a **genre**, and the habits it expects are its **conventions**.

?? Why do readers expect a mystery to end with the truth being revealed?
- Because the law demands it.
- *Because the genre's conventions have taught readers what to expect.
- Because mysteries are always short.
- Because publishers say so in every case.
>> Genre works through shared expectations built by many earlier stories of that kind.

## 2
A **genre** is a category of works grouped by shared features: plot patterns, settings, characters, tone, themes and styles. Common ones are crime and detective fiction, romance, fantasy, science fiction, horror, comedy and tragedy. A **convention** is a habit of a genre that readers expect: the detective's final explanation, the first meeting of the couple, the hero's fall in tragedy.

Genre does several jobs:

- **For readers**: it helps them choose and tells them how to read. We take a spaceship in science fiction at face value and a talking rabbit in a fable as allegory.
- **For writers**: it provides a shared language and stock of forms, so that effort goes into what is new.
- **For publishers and platforms**: shelves, categories and recommendations depend on it.

Genre also depends on what readers assume about how to take what is said, a point studied in pragmatics ([[pragmatics]]): the same sentence means something different in a news report and in a fairy tale.

**Following, twisting, breaking.** A writer can follow conventions with skill, twist them (the culprit is the narrator), or break them on purpose (a detective who fails to solve the crime). Parody, such as Cervantes's *Don Quixote* (Part One, 1605), which mocks stories of knights, and Jane Austen's *Northanger Abbey* (written about 1798 to 1799 and published in 1817), which mocks Gothic novels, depends on readers knowing the conventions.

**How to think about it.** Genres are families of plot shapes and expectations ([[narrative-structure]]). Every genre is a [[pattern]] that readers have learned, and a work gets much of its meaning by how it sits against that pattern. Later, texts that echo other texts depend on shared genres ([[intertextuality]]).

?? What does it mean to "twist" a genre convention?
- To ignore it completely and write a list.
- *To use the expected pattern but turn it so that the reader's expectation is surprised.
- To copy another book word for word.
- To remove the ending.
>> A twist plays on the reader's expectation without leaving the genre.

## 3
**Counting conventions by hand.** Take six conventions of the classic detective story: (1) a crime, usually a death; (2) a detective figure; (3) a small set of suspects; (4) clues that are fair to the reader; (5) a revelation scene that explains; (6) a restoration of order. Score three invented stories, giving one point for each convention clearly present.

| Story | 1 | 2 | 3 | 4 | 5 | 6 | Score |
|---|---|---|---|---|---|---|---|
| A: a village poisoning solved by a retired teacher | yes | yes | yes | yes | yes | yes | 6 |
| B: a theft told as comedy; the detective never explains | yes | yes | yes | no | no | yes | 4 |
| C: a lonely cook cooks for a week with no crime | no | no | no | no | no | no | 0 |

Story A is a pure case: 6 out of 6. Story B has the surface of the genre, but breaks two conventions, and a reader will feel the shift to comedy. Story C is not a detective story at all.

Now a twist. Suppose Story A's narrator, told in the first person, is the poisoner. Every convention is still satisfied, yet the reader's expectation about the narrator is turned over. The genre is used, not left.

**Family resemblance.** Most real works score somewhere between. A family-resemblance view (after Wittgenstein's discussion of "games" in 1953) says a genre is held together by overlapping features and no single feature is required. A mystery without a death, built around a missing painting, is still a mystery by enough other features.

?? Story B scores 4 out of 6. What is the best reading?
- It is not a story.
- *It uses the surface of the genre but breaks some conventions, perhaps on purpose.
- It is exactly the same as Story A.
- It cannot be read by anyone.
>> Partial matching means the work plays with the genre; the breaks are likely part of its effect.

## 4
**Specialist view: theories of genre.** Several traditions describe genre.

**Aristotle and classification.** The *Poetics* separates epic, tragedy and comedy by what they imitate and how. Northrop Frye's *Anatomy of Criticism* (1957) built a large scheme of modes and archetypes (comedy, romance, tragedy, irony and satire) linked to the seasons and to the myths behind them.

**Todorov.** In *The Fantastic* (French 1970), Tzvetan Todorov defined the fantastic as the reader's hesitation between a natural and a supernatural explanation. When the hesitation ends, the work falls into a neighbouring genre: the uncanny if the explanation is natural, the marvellous if the supernatural is accepted. This definition is by effect on the reader, not by content.

**Semantic and syntactic.** Rick Altman (1984) proposed that film genres have *semantic* elements (common settings, props, characters) and *syntactic* elements (the way they are arranged and the relations between them), and that genres develop when a shared syntax comes to be attached to shared semantics. This explains how a recurring set of images (a saloon, a gunfighter) can be put to many uses.

**Genre as contract and as institution.** Many theorists argue that genre is a contract between author and audience. Jacques Derrida's essay "The Law of Genre" (1980) argued that every work takes part in a genre without simply belonging to it, since the mark of belonging is itself outside the work. Alastair Fowler (1982) described genres as living families that develop through history.

**Where AI meets it.** Genre labelling is a [[classification]] problem, and often a multi-label one, since a book can be several genres at once; recommendation systems on streaming sites use these labels and the behaviour of audiences. A classifier often relies on surface cues such as words and may miss the structural conventions that Altman and Todorov describe. For generating text, genre acts as a strong prior: a model asked for a noir story picks up vocabulary, rhythm and plot beats because those co-occur in its training text ([[language-model]], [[pattern]]). The comparison with human genre knowledge is partial. Humans use genre as a shared contract, with an idea of what a violation means, while a model reproduces statistical regularities and has no stake in the contract.

?? In Altman's account, what are "semantic" elements of a genre?
- The rules for how the plot ends.
- *The common ingredients, such as settings, props and characters.
- The author's age.
- The length of the work.
>> Semantic elements are the shared building blocks; syntactic elements are how they are arranged.

## 5
**What is known.** Genre expectations are real and measurable: readers and viewers sort works quickly and have strong reactions when conventions are broken. Genres change over time, and the history of detective fiction, the Western, the Gothic and science fiction shows cycles of building, playing and revising. Frye (1957), Todorov (1970), Altman (1984) and Fowler (1982) supply the main frameworks.

**Open questions.**

- *Do labels help or limit?* Some argue that genre labels guide readers to what they will enjoy; others that they pen writers in and shelve literary and "genre" work unfairly, especially for books by marginalised authors.
- *Natural kinds or social categories?* Are genres real clusters in the features of works, or labels that publishers and audiences apply? Computational studies can show clusters in text, but the labels used to train and test them are themselves social.

?? How did Todorov define the fantastic?
- Any story with magic.
- *The reader's hesitation between a natural and a supernatural explanation.
- A story with a happy ending.
- A story that is set in space.
>> His definition rests on the reader's uncertainty, not on the presence of magical content.

@@ poetic-form
say: Poets shape language with rhythm, rhyme, line length and fixed forms such as the sonnet and the haiku, so that the sound of the words and their meaning press on each other.
mixup: Poetry does not have to rhyme, and rhyme alone does not make a poem. Much of the best verse in English is unrhymed, and a rhymed jingle can say very little. What marks poetic form is that the shape and sound are part of the meaning.
real: Shakespeare's sonnets were published in 1609, a collection of 154 poems. Most of them have fourteen lines of ten syllables, rhymed in the pattern abab cdcd efef gg, and the final pair of lines often turns the argument. The fixed shape forces the thought to be compressed and then to swing round at the close.

## 1
Clap your hands to a steady beat and say "Twinkle, twinkle, little star". Your mouth falls into the rhythm without trying. Now imagine the same words as a plain sentence: "A small star is shining in the sky." The meaning is the same, but it is not something you would want to sing, learn by heart or say to a baby at night.

A poem uses the sounds of language the way a song uses notes. Words that end alike make a little click of recognition, which is rhyme. Beats that come at regular gaps make a pulse, which is rhythm. Lines of equal length make a shape on the page, and the shape sets how much you can say before the line must end.

Because the shape is limited, every word counts. A poet chooses a word that means the right thing and also fits the beat and echoes another word. That double pressure is why poems can be so dense, and why they stay in the memory.

The patterns of rhythm, rhyme and line are called **poetic form**.

?? Why might a poet choose a fixed form such as the sonnet?
- Because rules make writing easier.
- *Because the limits make each word do double work, for sound and for meaning.
- Because sonnets are always about love.
- Because forms are required by law.
>> A fixed form compresses the thought and ties the sound to the sense.

## 2
**Poetic form** is the organisation of a poem's sound and line. The main tools:

- **Metre**: a regular pattern of stressed and unstressed syllables ([[syllables-stress]]). The commonest English line is **iambic pentameter**, five iambs (an unstressed then a stressed syllable): ten syllables, five beats.
- **Rhyme**: matching sounds at the ends of lines, based on speech sounds, not spelling ([[phonemes]]). Rhymes that nearly match are *slant* rhymes.
- **Sound patterns inside the line**: *alliteration* (repeated opening consonants), *assonance* (repeated vowels).
- **Line and stanza**: the length of lines, and how they are grouped. A *couplet* is two lines, a *quatrain* four. *Enjambment* is when a sentence runs over the line break; an *end-stopped* line closes the thought.
- **Fixed forms**: the **sonnet** (14 lines), the **haiku** (a short three-part Japanese form, traditionally 5, 7 and 5 sound units), the **limerick** (five lines, rhymed aabba, bouncing and comic), the **villanelle** (19 lines with two refrains) and the **sestina** (39 lines built on six repeating end-words).

**Where you meet it.** Nursery rhymes, hymns, song lyrics, advertising slogans, and the poetry units taught in school.

**What it is not.** *Free verse*, which keeps line breaks and sound but not a regular pattern, is poetry too (Walt Whitman's *Leaves of Grass*, first published in 1855, is a landmark). Form can be loose or absent, and the poem still depends on how it sounds.

**How to think about it.** Verse bends the normal order of words and sentences ([[language-structure]]) so that sound can speak alongside meaning. The reader should ask two questions of any line: what does it say, and what is its shape doing? Translators struggle most with form ([[literary-translation]]), since sound does not carry over from one language to another.

?? What is iambic pentameter?
- A line of five syllables.
- *A line of five iambs, usually ten syllables, alternating unstressed and stressed.
- A poem of fourteen lines.
- A rhyme scheme.
>> Pentameter means five feet, and an iamb is an unstressed syllable followed by a stressed one.

## 3
**Scanning a line.** Mark each syllable as weak (x) or strong (/). Take the first line of Shakespeare's Sonnet 18, from the 1609 edition, in modern spelling: *"Shall I compare thee to a summer's day?"*

| Syllable | Shall | I | com | pare | thee | to | a | sum | mer's | day |
|---|---|---|---|---|---|---|---|---|---|---|
| Count | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| Stress | x | / | x | / | x | / | x | / | x | / |

Ten syllables in five weak-strong pairs: iambic pentameter. (Some readers give "Shall" a stress, which makes the first foot a trochee. Scansion records one reading, and good verse often has such a variation.)

Here is my own line: *The morning light comes slowly down the hill.* It also has ten syllables, with the stresses on morn, light, slow, down and hill. Five strong beats in ten syllables, so it is the same metre.

**Rhyme scheme.** Label each line's final sound with a letter, giving a repeated sound the same letter. A Shakespearean sonnet runs abab cdcd efef gg: three quatrains and a couplet. Count: $4 + 4 + 4 + 2 = 14$ lines, and $14 \times 10 = 140$ syllables. A Petrarchan sonnet is arranged differently: an octave (abbaabba) and a sestet (for example cdecde). The pause between them, the *volta* or turn, is where the argument changes.

?? A Shakespearean sonnet has how many syllables in all, if every line has ten?
- 100
- 120
- *140
- 154
>> Fourteen lines of ten syllables is 140.

## 4
**Specialist view: prosody.** English verse is **accentual-syllabic**: it counts both syllables and stresses. Other traditions use different principles. Old English verse was *accentual and alliterative*: four stresses in a line, with a break in the middle, and alliteration binding the halves. Latin and ancient Greek used *quantity*, the length of syllables, not stress. Japanese forms count *on* (moras). French counts syllables, with the final unstressed *e* handled by convention. A rule of rhyme is that the sounds from the last stressed vowel onward must match, so "tender" and "render" rhyme, while "love" and "move" are an eye rhyme (alike in spelling, not in sound).

**What is metre?** Halle and Keyser (1966) proposed, in a study of Chaucer, that metre is an abstract template with rules for how the actual words may fit it. A line is metrical if its words can be mapped to the template under those rules. This explains why many lines depart from perfect alternation and still count as iambic pentameter. Other approaches treat metre as an expectation in the listener, which a poet can meet or defy, or as a pattern of beats in time. Fussell (1965) is a clear guide to the working vocabulary.

**The poetic function.** Roman Jakobson (1960) argued that the poetic function of language projects the principle of equivalence from the axis of selection (choosing among similar words) onto the axis of combination (arranging the sentence). In plain terms: in poetry, similarity of sound, length and stress becomes a way of building the text, so that words set in parallel positions begin to share meaning.

**Does rhyme do anything?** McGlone and Tofighbakhsh (2000) found that people rated rhyming sayings as more accurate than the same sayings reworded to avoid rhyme, an effect sometimes called rhyme as reason. Rhyme may also have helped oral memory.

**Where AI meets it.** Verse is a hard test for text models because sound is not visible to them. A [[tokeniser]] breaks text into pieces of spelling ([[tokens]]), so a model has no direct view of how a word is pronounced, how many syllables it has or what it rhymes with. It must learn those from patterns in the text, and it often fails at counting syllables or sticking to a form, though larger models do better. Deep-speare (Lau and colleagues, 2018) is a research system that modelled sonnet quatrains with separate parts for language, metre and rhyme, in order to give those regularities explicit support. The point is loose-fitting: a human poet hears the line, and a model sees symbols, so success in forms can come from different causes.

?? Why do text models often struggle with rhyme and syllable counts?
- They cannot read.
- *They see pieces of spelling, not the sounds of words.
- Rhyme is banned in their training.
- They only work in Japanese.
>> Tokens encode spelling patterns, and sound must be inferred indirectly.

## 5
**What is known.** The inventory of forms and devices is well described. Metre can be modelled as a template mapped onto the words, as Halle and Keyser (1966) showed, and the effect of sound patterns on memory and judgement has some experimental support (McGlone and Tofighbakhsh, 2000). Jakobson's (1960) account of the poetic function remains a foundation of linguistic poetics.

**Open questions.**

- *What is metre, cognitively?* Is it a rule system in the poet's grammar, a listener's expectation or a rhythm of performance? Different accounts predict different judgements about borderline lines, and experiments are hard.
- *Do rules help creativity?* Poets and teachers split. Some find that constraints force discovery; the Oulipo group, founded in 1960, made constraints a method. Others find form a drag. The evidence is mostly testimony.

?? What did Halle and Keyser (1966) propose about metre?
- It is a list of banned words.
- *It is an abstract template, with rules for how the words of a line may fit it.
- It depends only on rhyme.
- It does not exist in English.
>> They treated metre as a template with mapping rules, which explains why variations still count as metrical.

@@ imagery-symbolism
say: Writers use pictures made of words, comparisons and symbols so that readers see and feel what plain statement would leave flat.
mixup: A symbol does not have one fixed secret meaning that critics decode. Its meaning comes from context, tradition and the reader, and a good symbol can carry several meanings at once, some of which differ between cultures.
real: In 1913 the American poet Ezra Pound published a two-line poem, "In a Station of the Metro", about faces seen in a Paris underground station. He later wrote that he had cut it down from a much longer first attempt, until only a pair of images remained. It became a model of the Imagist movement, which held that a poem should present a clear image directly, without commentary.

## 1
Close your eyes and read these two sentences. "The room was cold." Now: "Frost ferns grew on the inside of the window, and her breath hung in the air like a small ghost." The first tells you a fact. The second makes you see the glass, feel the chill and notice the breath. You have not been given a picture, only words, yet the picture appears in your head.

That is imagery: words that call up sights, sounds, smells, tastes and touch. A writer can also compare one thing with another so that you see the first one differently: "the moon was a coin", "the night was a velvet curtain". The comparison does not give more information. It gives a way of seeing.

Some images come back again and again in a story, and begin to stand for something larger. A light that keeps going out might mean hope. A locked door might mean a secret. When an object, colour or place carries a meaning beyond itself in this way, we call it a **symbol**.

Together these are **imagery and symbolism**: the way a writer makes you see and feel without drawing anything.

?? What does an image do in a poem or story?
- Prints a picture on the page.
- *Calls up a sense experience or a comparison in the reader's mind.
- Lists facts in order.
- Shortens the text.
>> Imagery works through words that stir the reader's senses and imagination.

## 2
**Imagery** is language that appeals to the senses. The main devices:

- **Simile**: an openly stated comparison ("like", "as").
- **Metaphor**: a comparison made by saying one thing is another ([[metaphor]]).
- **Personification**: giving human qualities to a thing.
- **Metonymy and synecdoche**: naming something by a close association ("the Crown" for a king) or a part for a whole ("hands" for workers).
- **Symbol**: a concrete thing that stands for an idea beyond itself, such as a dove for peace.
- **Motif**: an image or pattern that recurs.
- **Allegory**: a story whose characters and events stand systematically for ideas, as in a fable or a pilgrim's journey.

I. A. Richards (1936) gave names to the two parts of a metaphor: the **tenor** is what is being talked about, and the **vehicle** is the thing it is compared with. In "the moon was a coin", the moon is the tenor and the coin the vehicle.

**Where you meet it.** Poems, novels, songs, advertising and film, where light, water, weather and colour carry mood and meaning. Exam essays often ask how an image contributes.

**What it is not.** Decoration. A good image does a job that plain statement cannot, by giving the feel of an experience.

**How to think about it.** Metaphor is basic to the way we think and talk, as Lakoff and Johnson (1980) argued, with everyday phrases like "a warm welcome" or "a bright idea". Literary imagery uses the same machinery with more care. Close reading ([[close-reading]]) looks at how images and word choices create effects, and a translator must decide how to carry them into another language ([[literary-translation]]).

?? In "the moon was a coin", what is the tenor?
- The coin.
- *The moon.
- The word "was".
- The night.
>> The tenor is the subject being described, and the coin is the vehicle used to describe it.

## 3
**Taking apart an image.** Here are Pound's two lines, first printed in 1913 (later printings differ slightly in punctuation):

*The apparition of these faces in the crowd;*
*Petals on a wet, black bough.*

Tenor: the faces. Vehicle: the petals. The poem gives no word like "as" or "is". The two lines are set side by side and the reader makes the link. Ask what the two things share, the *ground*:

| Feature | Faces in the crowd | Petals on a wet black bough |
|---|---|---|
| Colour and light | pale against dark | pale against dark |
| Setting | a dim underground station | a dark, damp branch |
| Time | glimpsed briefly | brief season, soon fallen |
| Feeling | sudden, ghostly beauty | delicate, fragile |
| Number | many, close together | many, clustered |

Five shared qualities in fourteen words (the first line has eight words, the second six). A plain sentence such as "I saw some pale faces in the crowd" would give only the fact. The image gives the *quality* of the moment. Note the word "apparition", which gives the faces a ghostly touch before the second line arrives.

**From image to symbol.** A symbol needs repetition and context. In F. Scott Fitzgerald's *The Great Gatsby* (1925), a green light at the end of a neighbour's dock appears at the start of the story and at the end. Because it recurs and is tied to what Gatsby wants, it comes to stand for his longing for a future he cannot reach. A single green light in a street would just be a light.

**Different readers, different symbols.** White is the colour of weddings in much of Europe and North America, and of mourning in many other places, including parts of East Asia. A reader who knows only one tradition will read a white dress in a story in one way. A careful reader asks which tradition the text belongs to.

?? Which feature makes a plain image into a symbol?
- Being very long.
- *Recurrence and context that tie it to a larger idea.
- Being the first word of a poem.
- Having the colour red.
>> A symbol gains meaning through repeated use and its link to the story's concerns.

## 4
**Specialist view: how figurative language works.**

**Theories of metaphor.** The *comparison* view says a metaphor is a compressed simile. Richards (1936) and Max Black (1954, his *interaction* view) argued that tenor and vehicle act on each other: a good metaphor changes how both are seen, and it cannot be fully paraphrased. Lakoff and Johnson (1980) proposed *conceptual metaphor*: systematic mappings from one domain to another that structure ordinary thought, such as arguments as war ("defend a claim", "attack a point"). The *pragmatic* and relevance views stress that hearers work out a metaphor's meaning by inference from context.

**Symbol and sign.** In Peirce's classification, a *symbol* is a sign linked to its object by convention or habit; an *icon* by resemblance; an *index* by causal or physical connection. Literary critics use "symbol" more loosely: a thing that is itself and also stands for more. Coleridge distinguished symbol from allegory: an allegory translates point for point, whereas a symbol keeps its own presence and suggests more than any single reading. Modern critics doubt that the line is sharp.

**Identifying metaphor.** Linguists have a procedure, MIP (Pragglejaz Group, 2007), for deciding whether a word in context is used metaphorically: compare its contextual meaning with a more basic meaning, such as a more concrete or bodily one, and mark it if the two differ but can be understood by comparison. Studies using it find metaphor in a large share of ordinary prose, not only in poems.

**Where AI meets it.** Language models learn how words are used together, so their [[embedding]] of a word puts "light" near "hope" and "knowledge" because of how people write, which reproduces conventional symbols without any picture ([[similarity]]). This is partly a strength: the model can recognise that an image of dawn often signals new beginnings. It is also a limit: it may favour the most common association and miss a writer's private or cross-cultural use. Metaphor detection in text is an active research task, with the MIP method as a human standard. A caution: models, like some students, can produce a confident symbolic reading of any text, and the existence of a reading does not show that the text supports it.

?? In Richards's terms, what is the vehicle of a metaphor?
- The subject being described.
- *The thing the subject is compared with.
- The poem's title.
- The author.
>> The tenor is the subject, and the vehicle is the image used to describe it.

## 5
**What is known.** Figurative language is not rare or ornamental: it is common and shapes how people think and talk. Richards (1936) and Black (1954) gave durable accounts of how a metaphor works as an interaction. Lakoff and Johnson (1980) made conceptual metaphor a main topic of cognitive linguistics. The Pragglejaz Group (2007) gave researchers a shared method for counting it.

**Open questions.**

- *How fixed is a symbol?* Critics disagree whether a symbol has a stable meaning in the text, a meaning set by tradition, or one made by each reader. The reader-centred view allows many readings; the text-centred view tries to limit them.
- *Universal or local?* Some metaphors may rest on shared bodily experience, and some symbols are cultural. Cross-cultural studies keep finding differences in colour, animal and natural-image associations, and the extent of the shared base is debated.

?? What did Lakoff and Johnson (1980) argue?
- Metaphor appears only in poems.
- *Systematic metaphors structure ordinary thought and speech.
- Symbols have a single true meaning.
- Imagery cannot be translated.
>> They proposed conceptual metaphor: mappings between domains that underlie everyday expression.

@@ intertextuality
say: Works echo, quote, answer and rewrite earlier works, so a reader who knows the earlier text hears more than one who does not.
mixup: Intertextuality is not the same as plagiarism or as simple influence. Plagiarism hides a borrowing, while an allusion usually wants to be heard. And the earlier text is not just a source: the later work can change how we read it.
real: James Joyce's novel *Ulysses* (1922) follows two men and one woman through a single day in Dublin, 16 June 1904, in eighteen episodes, each matched in Joyce's plan to an episode of Homer's ancient epic the *Odyssey*. Leopold Bloom answers to Odysseus, Stephen Dedalus to Odysseus's son Telemachus, and Molly Bloom to the waiting wife Penelope. A reader who knows Homer sees an ordinary day made epic and a heroic story made small.

## 1
Suppose a friend says, "Well, it's a real Cinderella story," about a team that went from the bottom of the league to the top. You understand at once, and your understanding has little to do with the team. It comes from knowing an old tale of a girl who is ignored, then lifted up. Your friend has used a story you share as a shortcut, and added her own meaning on top.

Books, films and songs do this all the time. A new story might retell an old one from the villain's point of view. A poem might use a famous line and change a word. A comedy might copy the look of a well-known film to make fun of it. Someone who has not met the older work can still enjoy the new one, but someone who has meets a second layer, like hearing a tune with a quiet harmony underneath.

This habit of works speaking to other works is called **intertextuality**. No story is written on a blank slate. Each one is a voice in a long conversation.

?? Why does a reader who knows the earlier work get more from a retelling?
- Because they have read more pages.
- *Because they can hear the echoes and the changes the new work makes.
- Because retellings are always better.
- Because the earlier work is copied word for word.
>> The retelling speaks to the earlier text, and only a reader who knows it can hear that exchange.

## 2
**Intertextuality** is the relation between texts: each work is shaped by earlier works and reacts to them. The French critic Julia Kristeva introduced the word in the late 1960s, building on the Russian thinker Mikhail Bakhtin's idea that every utterance answers earlier ones. Gérard Genette (1982) separated several kinds of relation, including:

- **Quotation and allusion**: using a passage, or pointing to one without naming it.
- **Adaptation and retelling**: the same story told again, perhaps from a new angle.
- **Parody and pastiche**: copying a style, to mock it or to honour it.
- **Hypertextual relations** in general: a text built on and transforming an earlier one, as *Ulysses* does with the *Odyssey*.

It is not limited to books. Songs sample other songs, films quote earlier films, and online remix culture is built on it.

**How it differs from plagiarism.** Plagiarism passes off another's work as one's own. Allusion normally wants to be recognised.

**Why it matters.** It explains why literature students trace echoes, and why education in the older works enriches the reading of newer ones. It also shows how a genre is carried forward ([[genre-convention]]): echoes are easiest to hear where forms are shared. T. S. Eliot argued in 1919 that a writer's work is judged within the existing tradition, and that a new work in turn slightly alters the way the past is seen.

**How to think about it.** Meaning does not come only from the sentences within one text. It also comes from the links between texts, a point that discourse analysis makes in its own way ([[discourse]]). A work is a node in a network of other works, and a reader brings their own map to it.

?? What distinguishes allusion from plagiarism?
- Allusion is always longer.
- *Allusion usually wants the reader to recognise the source.
- Plagiarism is always in verse.
- There is no difference.
>> Allusion points to its source for effect; plagiarism hides it.

## 3
**Tracing one echo by hand.** Take the *Odyssey* plot in four steps: a hero is away for years; his wife waits and fends off suitors; his son searches for news; the hero returns in disguise and reclaims his home. Now suppose a modern story, which I have invented, is about a woman called Penny who runs a laundry, waits for her husband to come back from a long job at sea, and tells a persistent customer that she will make up her mind when she has finished a particular tablecloth, unpicking it each night.

| Element in the new story | Echo in the old story |
|---|---|
| Name "Penny" | Penelope |
| Husband away at sea, long delay | Odysseus's ten years' return |
| Persistent customer | The suitors |
| Cloth finished by day, unpicked by night | Penelope's weaving and unweaving of a shroud to delay the suitors |

Four matches. A reader who does not know the *Odyssey* sees a quiet story of a woman who stalls a pest. A reader who knows it sees a retelling that has reduced the epic to a laundry, and can ask what changes: the heroic return becomes an ordinary one, and the woman's cunning moves from the margin to the centre. Both readings are valid, and the second is richer.

**A structure in a famous case.** In *Ulysses* (1922), the day is 16 June 1904, there are 18 episodes, and the three main characters correspond to three Homeric figures: Bloom to Odysseus, Stephen to Telemachus, Molly to Penelope. Joyce's planning schedule links each episode to a Homeric one, and the episodes called Sirens and Cyclops are named for Homeric scenes. The novel stands on its own for a reader who has never read Homer, but it was built with the map.

?? In the laundry story, which element echoes Penelope's weaving?
- The customer.
- *The cloth finished by day and unpicked at night.
- The name of the shop.
- The sea.
>> Penelope unpicked her weaving at night to delay the suitors, which the cloth detail copies.

## 4
**Specialist view: theory.** Kristeva's early statement (1966 to 1967) treats a text as a mosaic of quotations, an absorption and transformation of other texts. Bakhtin's *dialogism* holds that every word is shaped by earlier uses and anticipates a reply. Barthes (1967) extended this in "The Death of the Author": a text is a space where many writings meet, and meaning is made in the reader. Against this, Harold Bloom (1973), in *The Anxiety of Influence*, kept the author in sight: strong poets misread their predecessors in order to make room for their own voice. Genette's *Palimpsests* (1982) offered a more precise taxonomy: *intertextuality* in the narrow sense (presence of one text in another), *paratextuality* (titles, prefaces), *metatextuality* (commentary), *architextuality* (membership of a genre) and *hypertextuality* (a text derived by transformation from an earlier one).

**Measuring echoes.** Digital humanities projects look for text reuse by matching rare shared words or phrases in a short window. The Tesserae project (Coffee and colleagues, 2012) finds possible allusions among Latin poets in this way, and then scholars judge which matches are meaningful. The methods find overlaps; deciding whether a borrowing is intended needs interpretation.

**Where AI meets it.** The relation is real and specific on three sides. *Detection*: embedding methods ([[embedding]], [[similarity]]) can match passages by meaning, not just shared words, and so help find echoes and reuse. *Training*: a model trained on a huge body of text absorbs the echoes between works, so its output is inevitably intertextual, and this makes it good at parody, pastiche and "write it in the style of". *Memorisation and rights*: models can sometimes reproduce long passages from their training text ([[memorisation]]), which raises questions of [[copyright]] that the old distinction between allusion, quotation and copying does not settle. The analogy to human allusion is loose: a human allusion is a deliberate signal to a reader who shares the reference, whereas a model's echoes arise from statistics and carry no intention.

?? Which scholar proposed a taxonomy including hypertextuality in *Palimpsests* (1982)?
- Mikhail Bakhtin
- Harold Bloom
- *Gérard Genette
- Roland Barthes
>> Genette's *Palimpsests* set out five types of relation between texts, including hypertextuality.

## 5
**What is known.** Texts depend on earlier texts, and readers who share the background hear more. The concept is well established, and the main theoretical positions (Kristeva, Bakhtin, Barthes, Bloom, Genette) are mapped. Computational methods can find candidate echoes at scale, as in Tesserae (Coffee and colleagues, 2012).

**Open questions.**

- *How much must a reader know?* Critics disagree about whether a hidden allusion adds to a work if no reader notices it, and whether a work should stand on its own. Reader-response and author-centred views answer differently.
- *Intended or not?* Distinguishing a deliberate allusion from a coincidence or from common stock phrases is difficult, even for experts, and automated methods cannot decide it.
- *Remix culture.* Fan fiction, memes and sampling expand the practice and blur authorship. How law and ethics should treat transformative reuse is debated, and rules differ between countries ([[copyright]]).

?? What is the Tesserae project used for?
- Translating Latin into English.
- *Finding possible allusions between texts by matching shared rare words.
- Printing old books.
- Marking student essays.
>> It searches for textual reuse among Latin poets, leaving scholars to judge which matches matter.

