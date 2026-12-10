@@ codebreaking-computers
say: In the Second World War, secret codebreaking in Britain and artillery sums in the USA led to the first large electronic digital machines, Colossus and ENIAC, which were fast but were rewired for each job rather than running a stored program.
mixup: Colossus did not break Enigma, and Alan Turing did not build it. Enigma was attacked with electromechanical machines called bombes; Colossus helped break a different, teleprinter cipher called Lorenz, and it was designed by Tommy Flowers.
real: Tommy Flowers, an engineer at the Post Office Research Station at Dollis Hill in London, built the first Colossus in 1943, and a larger Mark 2 went into use at Bletchley Park on 1 June 1944, days before the D-Day landings. It helped British codebreakers read German high command messages sent on the Lorenz cipher.

## 1
Imagine you are handed a lock with a few million possible settings and told that the key changes every day. You could try settings by hand, one at a time, all day, and still not finish. Or you could build a machine that tries them for you, thousands of times a second, and tells you when one looks right.

That is the story of the first big electronic computers. During the Second World War, two problems were too large for people with pencils. One was reading enemy messages before the information went stale. The other was working out where an artillery shell would land, for every gun, every angle and every kind of weather.

Engineers answered both by building machines out of **vacuum tubes**, glass bulbs that switch an electric current on and off thousands of times faster than any mechanical part. In Britain, a machine called **Colossus** helped read a German cipher. In the USA, a machine called **ENIAC** worked out firing tables for the army.

Neither machine worked like your laptop. You did not load a program from memory. To change the job, people changed switches and cables. But they showed that electronic calculation could be done at scale, and that idea became the modern computer.

?? What made vacuum tubes so useful for these first machines?
- They stored programs permanently.
- *They could switch on and off far faster than moving mechanical parts.
- They were small and cheap.
- They never broke.
>> Electronic switching has no moving parts to slow it down, so sums that took people hours could take minutes or seconds.

## 2
**Codebreaking and the first computers** is the story of how wartime needs produced the first large electronic digital machines, the forerunners of the [[computer]] you use today.

**Two machines, two jobs.**

- **Colossus** (Britain, from 1943). Built to help break the **Lorenz cipher**, which the Germans used for top-level messages sent by teleprinter. It did not decrypt a whole message by itself. It did the heavy counting needed to find part of the machine's settings, after which other methods finished the job.
- **ENIAC** (USA, completed 1945, shown to the public in 1946). Built at the University of Pennsylvania for the US Army to compute artillery firing tables. It could be set up for other problems too, and its early real work included calculations for the American nuclear programme.

**What it is not.**

- It is not the story of Enigma. The famous Enigma ciphers were attacked using electromechanical machines called **bombes**, which used relays and rotating drums, not electronic valves.
- Neither Colossus nor ENIAC was a **stored-program** computer. A stored-program machine keeps its instructions in memory beside its data, so changing the program means changing numbers, not wires. The first working stored-program machine ran in Manchester in 1948. Colossus and ENIAC were closer to very fast, very flexible calculators that people had to rewire.
- It is not a story with one inventor. Many people, teams and countries contributed, and historians still argue about whose contribution matters most.

**How to think about it.** Picture a chain. Centuries of secret writing ([[cryptography-history]]) led to machine ciphers. Breaking machine ciphers needed machine speed. Questions about what a machine can and cannot work out, which Alan Turing took from the logic of the 1930s ([[godel-limits]]), gave the theory. After the war, the same engineers and the same ideas fed the stored-program computers that [[dartmouth-1956|early AI researchers]] used. You meet this history in museums at Bletchley Park, in films, and in school computing lessons.

?? Which statement about Colossus is correct?
- It was built to break Enigma.
- It was the first machine to run a stored program.
- *It helped break the Lorenz cipher and was rewired for each task.
- It was designed by Alan Turing.
>> Colossus was designed by Tommy Flowers and others to help attack Lorenz, and it was configured with switches and plugs.

## 3
**Why a machine was needed: the Lorenz cipher by hand.** The Lorenz machine (the British called its traffic "Tunny") worked on teleprinter text. Each letter is sent as five on/off signals, called bits. The machine made a stream of key bits and combined them with the message bits using exclusive-or (XOR): the output bit is 1 when the two inputs differ, and 0 when they are the same.

A tiny example with one letter, using made-up five-bit codes:

| | bits |
|---|---|
| plaintext letter | 10110 |
| key | 01101 |
| ciphertext (XOR) | 11011 |

XOR is its own undo. Combine the ciphertext with the same key and you get 11011 XOR 01101 = 10110, the plaintext again. So anyone who can reproduce the key can read the message.

The key came from twelve wheels with pins that could be set on or off. Five "chi" wheels had 41, 31, 29, 26 and 23 positions. Five "psi" wheels had 43, 47, 51, 53 and 59. Two motor wheels, with 61 and 37 positions, decided when the psi wheels moved. The chi wheels alone can start in $41 \times 31 \times 29 \times 26 \times 23 = 22{,}041{,}682$ different positions.

**The break-in.** In 1941 the British had a mistake to work with: a German operator sent nearly the same long message twice with the same settings. From such slips, the mathematician Bill Tutte worked out the structure of the machine without ever seeing one. Later, codebreakers could attack messages by statistics.

The trick was to look at differences between neighbouring key bits. The psi wheels often did not move between letters, and ordinary German teleprinter text repeats letters often, so the right guess for the chi wheel positions gave a slightly higher count of agreements than a wrong guess.

Here is the counting idea with numbers you can check. Over 1,000 characters, a wrong guess agrees about half the time, so you expect 500 agreements, give or take about 16 (the standard deviation, $\sqrt{1000 \times 0.25} \approx 15.8$). Suppose the right guess agrees 60% of the time, giving 600. That is $(600 - 500)/15.8 \approx 6.3$ standard deviations above the wrong-guess average, which is hard to miss. The catch is that you must repeat this count for each of millions of settings, over thousands of characters. By hand, that is impossible in useful time.

**What Colossus did.** It read a paper tape of intercepted letters at high speed, ran the counts for many candidate settings using electronic logic, and printed any setting whose score stood out. The machine did the counting; the people did the thinking.

**ENIAC by comparison.** A firing-table trajectory took a trained human calculator about twenty hours by desk machine, a figure often quoted from the project. ENIAC did one in about thirty seconds, so $20 \times 3600 / 30 = 2400$ times faster.

?? In the XOR example, why does combining the ciphertext with the key again give back the plaintext?
- Because XOR deletes the key.
- *Because XOR with the same bit twice returns the original bit.
- Because the ciphertext is the same as the plaintext.
- Because the key is always zero.
>> If $c = p \oplus k$ then $c \oplus k = p \oplus k \oplus k = p$, since a bit XOR itself is 0.

## 4
**Under the hood (specialist).** Here is what the machines actually were and what history says about them.

**Colossus.**

| | Colossus Mark 1 | Mark 2 |
|---|---|---|
| Built by | Tommy Flowers and a team at Dollis Hill, with Bletchley staff | same, improved |
| Working | Dollis Hill, December 1943; at Bletchley in early 1944 | from 1 June 1944 |
| Valves | about 1,600 | about 2,400 |
| Input | paper tape read optically at about 5,000 characters a second | same, with extra speed from reading in parallel |

- Colossus was the successor to an earlier relay-based machine called Heath Robinson, which used two tapes that had to stay in step and often stretched or slipped. Flowers's key design decision was to generate the wheel patterns electronically inside the machine, so only one tape was needed.
- Flowers pushed a view many doubted then: valves are unreliable mostly when switched on and off, so leave the machine powered on.
- Counting was done with electronic logic and counters, and a printer reported scores above a threshold. Settings were chosen with switches and plug panels. That made it **programmable in a limited sense**, but it had no stored program and was designed for one family of problems, so it was not a general-purpose computer in the later sense.
- About ten Colossi were built by the war's end. After the war, nearly all were broken up, and two were reportedly kept for the government listening agency. The work stayed secret for decades. Details began to emerge in the mid-1970s, and the main British technical report on the Tunny work was released in 2000.

**ENIAC.**

- About 17,000 vacuum tubes, so a large room of racks. It worked in **decimal**, not binary, using ring counters of tubes to represent each digit.
- Designed by John Mauchly and J. Presper Eckert at the Moore School of the University of Pennsylvania, for the US Army's Ballistic Research Laboratory.
- Programming meant setting switches and wiring cables between its units, a job done by a group of women who became its operators, including Kay McNulty, Betty Jean Jennings, Betty Snyder, Marlyn Wescoff, Fran Bilas and Ruth Lichterman. For years their work was underrecorded in the story.
- It was converted in 1948 to run a fixed program from its function tables, an early step toward the stored-program style.

**Why the stored program mattered.** A stored-program machine treats instructions as data, so loading a new program takes seconds, programs can modify programs, and one machine can be a general tool. The theory came from Turing's 1936 paper on computable numbers, from the Hungarian-American mathematician John von Neumann's 1945 draft report on the design of a stored-program machine (EDVAC), and from the first working machine, the Manchester "Baby", in June 1948, followed by EDSAC in Cambridge in 1949.

**Where AI meets it.** The link is real but indirect. The early AI researchers of the 1950s ran their programs on stored-program descendants of these machines, and the question they asked, whether a machine could do what minds do, comes straight from Turing's work on computation, which in turn came from the limits of proof ([[godel-limits]]). Be careful with one popular analogy: Colossus was a fast pattern counter, not a thinking machine. Calling it an early AI stretches the word. Its real inheritance is hardware speed and the habit of searching a huge space of possibilities with statistics, ideas that return in [[dartmouth-1956|early AI search programs]] and later machine learning.

?? Why is Colossus not usually called a stored-program computer?
- It used no electricity.
- It was only built after 1950.
- *Its instructions were set by switches and plug panels, not held in memory as data.
- It could only add.
>> A stored-program machine keeps instructions in memory like data; Colossus was configured by hand for each task.

## 5
**The frontier (researcher).** The history is far from closed, and the open questions are as much about evidence and credit as about technology.

**Open questions in the history.**

- **What counts as "the first computer"?** The answer depends on your definition. Electronic? Digital? Programmable? General-purpose? Stored-program? Konrad Zuse's electromechanical Z3 (1941) in Germany was programmable but not electronic. Colossus was electronic and digital but special-purpose. ENIAC was electronic, digital and far more general but not stored-program. The Manchester Baby of 1948 was the first of the stored-program kind. Choosing a "first" is a choice of definition, and different countries and museums choose differently.
- **The ENIAC patent and the Atanasoff-Berry machine.** A 1973 US court ruling in a patent dispute between companies, *Honeywell v. Sperry Rand*, held the main ENIAC patent invalid, with part of the reasoning resting on earlier work by John Atanasoff at Iowa State. Historians have argued ever since about how much ENIAC drew on that work.
- **Hidden labour.** Recent scholarship has restored the part played by ENIAC's programmers and by the many women who worked as human "computers" and as Bletchley operators. How much of the later field's culture of software came from their working practice is still being studied.
- **Secrecy and its legacy.** Colossus was classified until the 1970s, and most of its equipment was destroyed. Several details, such as the exact numbers and dates, rest on later recollection and partial records. New documents keep refining the account.

**Landmark works.**

- Jack Copeland and colleagues (2006) published *Colossus: The Secrets of Bletchley Park's Codebreaking Computers*, collecting accounts from people who worked on the machines and the first thorough technical history of them.
- Thomas Haigh, Mark Priestley and Crispin Rope (2016) published *ENIAC in Action*, a detailed study of how the machine was actually built, programmed and later changed, which corrects several common stories, including the idea that it was always a fixed-wiring device.
- Campbell-Kelly and Aspray's *Computer: A History of the Information Machine* is a widely used general history that places these machines in the longer story of business calculation.

**Where it meets AI.** There are two live questions. First, historians of AI ask how far the postwar computing culture shaped early AI's habits, for instance the belief that intelligence could be described as steps a machine follows ([[dartmouth-1956]]). Second, some writers use Colossus as a case of a technology built under secrecy and urgent funding and ask what lessons it offers for today's large AI projects. Treat that as an analogy, not a result: wartime codebreaking had a clear target and a narrow task, which is rarely the case for a general AI system.

**What is still unknown.** Which unseen documents remain in archives, how much influence the secret work had on postwar machine design in Britain (the people moved, but the details were classified), and how to weigh the many contributors fairly. Do not expect a single answer to "who invented the computer".

?? Why do historians disagree about which machine was "the first computer"?
- Because most records of the period were fabricated.
- *Because the answer depends on how you define computer: electronic, programmable, general-purpose or stored-program.
- Because no machines from the period survive.
- Because only one country built such machines.
>> Each early machine met some of these tests and failed others, so a "first" depends on the definition chosen.

@@ dartmouth-1956
say: In 1955 John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon proposed a summer study at Dartmouth College for 1956 on how machines might simulate learning and other parts of intelligence, and the proposal gave the field its name, artificial intelligence.
mixup: The 1956 Dartmouth workshop was not a single discovery or a launch event with a big result. The proposal was written in 1955, the meeting ran loosely through the summer of 1956, and several of the field's ideas had already started elsewhere.
real: On 31 August 1955, McCarthy, Minsky, Rochester and Shannon sent a proposal to the Rockefeller Foundation for a two-month, ten-person study at Dartmouth College in the summer of 1956. The proposal is where the phrase "artificial intelligence" first appears as the name of a field.

## 1
Imagine a group of friends who all love building clockwork toys. Each has been quietly trying to build one that can play a game or solve a puzzle. One of them writes a letter to the others: "Let us spend the summer together and see how far we can get. We think a machine could, in principle, do anything a mind does if we describe it carefully enough."

That letter is close to what happened in 1955. Four researchers wrote a short proposal for a summer meeting at Dartmouth College in New Hampshire, held in 1956. They wanted to bring together people working on machines that could learn, use language and solve problems.

The proposal needed a name for what these people were doing. One of the authors, a young mathematician called John McCarthy, chose **artificial intelligence**. The name stuck. That is why many histories of AI begin in the summer of 1956.

But the idea was not born that summer. Other people had already been asking whether machines could think. The Dartmouth meeting is better seen as the moment the question got a name, a community and a set of ambitious goals.

?? What was new about the Dartmouth proposal?
- It built the first thinking machine.
- *It gave a field a name and set out a programme for it.
- It proved a machine could not think.
- It was the first time anyone had asked whether machines could think.
>> People had asked the question before; the proposal named the field and gathered researchers around a shared aim.

## 2
**Dartmouth** here means two things, the **1955 proposal** and the **1956 summer workshop**, and it is easy to blur them.

- **The proposal** was written in 1955 by John McCarthy (then at Dartmouth College), Marvin Minsky (Harvard), Nathaniel Rochester (IBM) and Claude Shannon (Bell Telephone Laboratories). It asked the Rockefeller Foundation to fund a summer study in 1956.
- **The workshop** ran in the summer of 1956. It was a loose gathering, with people coming and going over several weeks, rather than a conference with a published result.

The proposal's central bet, in plain words, was this: every part of learning, and every other feature of intelligence, could in principle be described so exactly that a machine could be made to simulate it. That is a hypothesis, not a result. The authors thought a carefully chosen group could make real progress in one summer, which turned out to be very optimistic.

**Why it matters.** Courses, textbooks and news stories often start AI's story here, so it shapes how the field sees itself. Knowing what actually happened helps you separate the origin story from the history ([[ai-winters|AI winters]] show what followed when big promises met hard problems).

**What it is not.**

- It was not the first work on machine intelligence. Alan Turing's 1950 paper on thinking machines ([[turing-test]]) came earlier, and so did work on neurons as logic switches and on game-playing programs.
- It was not a success story by the planners' own measure. The attendees did not solve the problems in a summer.
- It is not an agreed "birth" in every history. Some historians prefer other dates.

**How to think about it.** A name is a flag. Before 1955, researchers working on machine learning, reasoning, language and neural nets belonged to different groups with different names. "Artificial intelligence" put them under one banner and one hope. The field leaned heavily on [[logic]] and on the digital machines described in [[codebreaking-computers]], and later argued over whether intelligence should be programmed with rules or learned from data.

?? Which pair of dates is right for Dartmouth?
- Proposal in 1956, workshop in 1955.
- *Proposal in 1955, workshop in the summer of 1956.
- Both in 1950.
- Proposal in 1965, workshop in 1966.
>> The proposal was written in 1955 for a summer study held in 1956.

## 3
**Reading the proposal like a historian.** The best way to see what Dartmouth was is to look at what the proposal asked for. It listed seven topics for discussion:

1. Automatic computers: how to program a machine to simulate higher functions.
2. How a computer might be programmed to use language.
3. Neuron nets: how a set of artificial neurons could form concepts.
4. A theory of the size of a calculation: how to measure how hard a problem is.
5. Self-improvement: whether a machine could improve itself.
6. Abstractions: how to form concepts from sensory data.
7. Randomness and creativity: whether controlled randomness explains inventive thinking.

Notice how many of these are still live research areas. Topic 3 is the ancestor of neural networks. Topic 4 is close to what later became computational complexity. Topic 5 is a theme in modern debates about learning and self-improvement.

**A worked timeline, with dates to check.** Here is where the people and ideas stood around that time.

| Year | Event |
|---|---|
| 1943 | McCulloch and Pitts model neurons as simple logic units |
| 1950 | Turing publishes his paper on machine thinking; Shannon writes on programming a computer to play chess |
| 1955 | Newell, Simon and Shaw develop the Logic Theorist; Dartmouth proposal written (31 August) |
| 1956 | Summer workshop at Dartmouth; Newell and Simon present Logic Theorist |
| 1958 | Frank Rosenblatt describes the perceptron |

So when the summer of 1956 began, a reasoning program was already well advanced. The Logic Theorist, written by Allen Newell, Herbert Simon and Cliff Shaw, proved theorems from the logic book *Principia Mathematica*, and Newell and Simon gave a talk on it at Dartmouth. Some accounts treat it as the most concrete work shown there, though the workshop itself produced no agreed results.

**Checking the numbers.** The proposal planned for ten people and two months. If a group could really meet for all that time, the plan was a total of about 20 person-months. In practice people came and went, and about a dozen are recorded as taking part at some stage, including Ray Solomonoff, Oliver Selfridge, Trenchard More and Arthur Samuel besides the four organisers. This shows why historians call it a loose workshop: attendance was uneven and there was no set of agreed findings at the end.

**The name.** McCarthy later said he chose "artificial intelligence" in part to be neutral, to avoid tying the field to the existing term "cybernetics" and to its leading figure, Norbert Wiener. Not everyone liked the new name. Newell and Simon preferred "complex information processing" for years.

?? Which topic in the 1955 proposal is the earliest ancestor of modern neural networks?
- Randomness and creativity.
- Language.
- *Neuron nets.
- Self-improvement.
>> The proposal asked how a set of artificial neurons might be arranged to form concepts, which is the idea behind neural networks.

## 4
**Under the hood (specialist).** Treat Dartmouth as a historical object with sources, claims and doubts.

**What the sources are.** The main primary source is the proposal itself, dated 31 August 1955, which survives and has been reprinted. Other sources are letters, notes by participants (Ray Solomonoff kept notes), and later recollections from McCarthy, Minsky and others. Recollections differ on details such as who attended and when, so careful historians weigh them against the documents.

**Structure of the argument in the proposal.**

- It states a **conjecture**: any feature of intelligence can in principle be so precisely described that a machine can simulate it.
- It lists topics and the proposers' own research interests: McCarthy on language and common sense, Minsky on neural nets and abstraction, Rochester on machine learning, Shannon on the theory of information and chess programs.
- It asks for funding on the belief that a group of carefully chosen scientists, working together for a summer, could advance one or more of the problems. That claim of speed is what looks most naive in hindsight.

**Competing approaches present from the start.**

| Approach | Idea | Early example |
|---|---|---|
| Symbolic | Represent knowledge as symbols and rules, reason by search | Logic Theorist |
| Connectionist | Build networks of simple units that learn | McCulloch-Pitts neurons, later the perceptron ([[perceptron]]) |
| Cybernetic | Study feedback and control in machines and animals | Wiener's cybernetics |

Dartmouth is often told as the victory of the symbolic approach, because McCarthy, Newell and Simon went on to lead symbolic AI, and later the connectionist approach went through a long difficult period before coming back. That is a retelling after the fact; in 1956 the options were open.

**Problems with the origin story.**

- **Selection.** Starting the story in 1956 favours work in the USA and the English language. Other countries had parallel work.
- **Earlier roots.** Turing's 1950 paper, work on cybernetics in the 1940s, and the logic of Boole, Frege and Gödel ([[logic]], [[godel-limits]]) all come first.
- **Over-promising.** Several participants and their colleagues soon made bold public predictions. Herbert Simon said in 1965 that machines would within twenty years be able to do any work a person can do. Such claims set up the later downturns ([[ai-winters|AI winters]]).

**Where AI meets it.** The link is direct here, because Dartmouth is part of AI's own history. Several ideas from the proposal reappear in modern form: learning from data ([[perceptron]]), search and reasoning ([[logic]]), and language. One point of honest caution: today's [[transformer]] systems are very far from what the 1955 proposers imagined in method, even if the goal of machine language use is the same. Saying that modern AI "fulfils" the Dartmouth plan reads history backward. The proposal's guess that a summer would be enough, in particular, was wrong.

?? Why do historians treat "AI began at Dartmouth in 1956" with caution?
- Because the workshop never took place.
- Because AI began in the 1990s.
- *Because earlier work by Turing and others came first, and the workshop was a loose gathering that named an existing effort.
- Because Dartmouth is in the wrong country.
>> The workshop gave the field a name and a community, but its ideas and many of its people were already at work.

## 5
**The frontier (researcher).** The history of the beginnings of AI is an active area of study, and several questions stay open.

**Open questions in the history.**

- **Was Dartmouth really the origin?** Some historians argue that the field grew from several earlier streams (cybernetics, logic, early computing, control theory, psychology) and that 1956 is a convenient marker, not a break. Others defend the date because the name and the community did form then. Both can be partly right.
- **Why did the early optimism run so high?** Possible reasons are real early results on narrow problems, generous military and industry funding, and the success of computers in other tasks. The balance of these causes is still debated.
- **Who is missing from the story?** Work from outside the USA and Britain, and from women and others who worked on early programs, has been under-told. Scholars are still recovering it.
- **What the proposal got right and wrong.** The conjecture that intelligence can be described precisely enough to simulate is still a working assumption, but critics from philosophy and from cognitive science have disputed it since the 1960s. The promise of rapid progress was wrong. The mix of right and wrong is not easy to score.

**Landmark works.**

- John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon (1955), *A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence*, the primary source.
- Pamela McCorduck (1979), *Machines Who Think*, an early and widely read history of the field, based on interviews with many of the people involved.
- Nils Nilsson (2010), *The Quest for Artificial Intelligence*, a history by a researcher who worked through much of the period.
- Daniel Crevier (1993), *AI: The Tumultuous History of the Search for Artificial Intelligence*, covering the early years and the downturns.

**Where it meets AI today.** Debates about today's large models echo Dartmouth in two ways. One is the dispute over whether progress comes from hand-built knowledge or from learning at scale. The other is the problem of forecasting: the 1955 proposal showed how hard it is to say how long a research problem will take. When people today give confident timelines for future AI, historians of the field urge caution, since earlier confident timelines missed badly in both directions.

**What is still unknown.** There is no agreed answer to whether the field's early promises were honest mistakes, ordinary enthusiasm, or fundraising rhetoric, and the answer probably differs by person. Nor is it known how different the history would have been without the Dartmouth name. The evidence we have cannot settle such counterfactual questions.

?? What is a fair summary of how historians now treat the Dartmouth workshop?
- A launch event with a breakthrough result that created AI overnight.
- A failed meeting with no influence.
- *An influential moment that named the field and gathered people, but one marker among several roots.
- An event that never happened.
>> The workshop mattered for the name and community it created, yet the ideas and people it gathered had earlier roots.

@@ ai-winters
say: After 1956 there were two main downturns in AI, in the mid-1970s and from the late 1980s to the early 1990s, when large promises went unmet and funders pulled back, though historians differ on how deep and how well dated the second one was.
mixup: An AI winter was not the end of AI research. Work carried on, often under other names such as machine learning, pattern recognition or knowledge-based systems, and funding fell unevenly across countries and subfields.
real: In 1973 the British mathematician Sir James Lighthill wrote a report for the UK Science Research Council that judged much AI research to have failed to deliver on its promises. It is widely linked to cuts in British university AI funding in the following years.

## 1
Imagine a town that hears a new factory will make flying cars within five years. People invest, shops open and the news is full of it. Five years later there are some clever prototypes but no flying cars on the road. The investors wait longer, then pull out. Shops close. The factory shrinks to a few workers who keep tinkering.

That is roughly what people mean by an **AI winter**: a period when hopes for artificial intelligence outran what the machines could do, and money and attention drained away.

It happened more than once. In the 1950s and 1960s, researchers and newspapers talked as if human-level machines were just around the corner. When problems proved harder than expected, backers lost patience. Then a new wave of hope arrived, with new methods, and the cycle repeated.

Winter is a good word, because winters end. The work did not stop. Some researchers kept going quietly, learning from what had failed, and the ideas that survived helped the next spring.

?? What is an AI winter?
- The end of all AI research.
- A cold place where computers are kept.
- *A period when big promises went unmet and funding and enthusiasm fell.
- A type of computer chip.
>> It names the downturns after early booms, when attention and money drained away but research did not entirely stop.

## 2
An **AI winter** is a period of reduced funding, interest and confidence in artificial intelligence research, following a time when expectations had been set too high. The main downturns are usually dated as follows.

- **The mid-1970s (the "first winter").** Triggered by reports and funding changes that questioned whether early results would scale to real problems. In Britain the Lighthill Report of 1973 was a key event. In the USA, the machine translation report of 1966 (the ALPAC report) had already led to cuts in that area, and the US defence research agency pushed its funding toward projects with clearer military uses.
- **The late 1980s to early 1990s (the "second winter").** After a boom in **expert systems** ([[expert-systems]]) in the early 1980s, the companies and special computers built around them failed to meet the hopes placed on them. The market for specialised AI workstations collapsed in 1987, and several large government programmes ended or were cut back.

**Why it matters.** Whenever AI is booming, people ask whether the boom will last. The history shows that bubbles in expectations have burst before, and also that each cycle left real progress behind.

**What it is not.**

- It is not a single clean event. The dates are approximate and differ by country and subfield.
- It is not proof that another winter will come, nor proof that it will not.
- It is not agreed how deep each winter was. Many historians think the second was milder than the folklore says, or at least very uneven.

**How to think about it.** Think of a cycle: bold claim, early success on a small problem, funding, discovery that the small success does not scale, disappointment, retrenchment. The cycle began with the claims made in the early years ([[dartmouth-1956]]). Each winter had its own causes, and the ones that followed were shaped by what researchers had learned from the last.

?? Which is a fair statement about the second AI winter?
- It is agreed to have been as deep as the first everywhere.
- It never happened.
- *Its depth and dating are debated, and it hit some areas harder than others.
- It ended all work on neural networks worldwide.
>> Historians disagree on how severe it was; some work, including parts of machine learning, carried on or grew.

## 3
**Why scaling failed: a calculation you can do by hand.** One central problem of early AI, named in the Lighthill Report, was the **combinatorial explosion**. A program that solves a problem by searching has to look at more and more possibilities as the problem grows.

Suppose each step offers 10 choices (the *branching factor*, $b = 10$) and the solution needs $d$ steps. The number of paths is $b^d$.

| Depth $d$ | Paths $10^d$ | Time at one million paths a second |
|---|---|---|
| 5 | 100,000 | 0.1 second |
| 10 | 10,000,000,000 | 10,000 seconds, about 2.8 hours |
| 20 | $10^{20}$ | $10^{14}$ seconds, about 3.2 million years |

Check the last row: $10^{20} / 10^6 = 10^{14}$ seconds, and one year is about $3.16 \times 10^7$ seconds, so $10^{14} / 3.16 \times 10^7 \approx 3.2$ million years.

A toy problem might have depth 5, which a 1960s computer could search quickly. The real problem might have depth 20, hopelessly beyond reach. Chess is worse: with about 35 legal moves per position and games of about 80 half-moves, $35^{80}$ is roughly $10^{123.5}$ positions. This is why a program that looked clever on a toy task often could not be scaled up by simply running it for longer.

**How the cycle runs.** A neat way to see a winter is as a mismatch between two curves:

| Stage | What happens |
|---|---|
| 1 | A demonstration works on a small, tidy problem |
| 2 | Researchers and the press project the result onto big, messy problems |
| 3 | Funders support the larger goal |
| 4 | The method hits a wall such as combinatorial explosion, or needs far more knowledge or data than anyone has |
| 5 | Targets are missed, money moves elsewhere |

**A real example in the second winter.** The expert system called XCON (or R1) helped Digital Equipment Corporation configure computer orders, and it was a real commercial success in the early 1980s. Success inspired many companies to build expert systems. But such systems needed experts to write thousands of rules by hand, were costly to update and were brittle when a case fell outside their rules. Many projects were dropped as costs outran returns.

**Other causes you can count.** The first winter also involved a book: in 1969 Marvin Minsky and Seymour Papert published *Perceptrons*, which proved that single-layer networks cannot compute certain functions, such as parity. The result was correct and narrow, but many readers took it as a reason to drop neural networks.

?? A search has branching factor 10 and needs 10 steps. About how many paths are there?
- 100
- 1,000
- *10,000,000,000
- 10,000
>> The count is $10^{10}$, which is ten billion, and it grows by a factor of 10 with every extra step.

## 4
**Under the hood (specialist).** Treat the winters as events whose causes and size are estimated from evidence.

**First winter: the evidence.**

- **ALPAC (1966).** A US advisory committee reported that machine translation had not produced results to justify its cost compared with human translators, and recommended funding basic research in computational linguistics instead. Funding for machine translation in the USA fell sharply.
- **The Lighthill Report (1973).** Sir James Lighthill reviewed AI for the British Science Research Council. He split the field into three categories: advanced automation, computer-based study of the central nervous system, and a bridge between them, which he considered the weakest. He judged that AI had failed to reach its grand aims and pointed to the combinatorial explosion. A BBC television debate on the report took place in 1973. British support for AI at many universities was reduced for several years.
- **US defence funding.** The Mansfield Amendment (first passed in 1969, with a later version in 1973) pushed the Defense Advanced Research Projects Agency (DARPA) toward work with direct military uses. Some programmes, such as speech understanding at several universities, were cut back around the mid-1970s. How big the cut was is disputed.

**Second winter: the evidence.**

- The market for Lisp machines (computers built to run the AI language Lisp) collapsed in 1987 as ordinary workstations became faster and cheaper.
- Japan's Fifth Generation Computer Systems project, begun in 1982, aimed at machines for knowledge processing and logic programming. It ended around 1992 without reaching its goals, and its example had earlier pushed Western governments to invest.
- DARPA's Strategic Computing programme and other large programmes were scaled down in the late 1980s.
- The term "AI winter" itself was in use by 1984, when speakers at an American AI conference warned that a backlash was coming.

**Measuring a winter.** Possible indicators are funding totals, student numbers, conference attendance, publication counts, company failures, and the language people use in grant applications. They do not agree. A key point of debate is that researchers often relabelled their work to avoid the AI name, so a drop in the label "AI" can overstate the drop in activity.

**Competing readings.**

| Reading | Claim |
|---|---|
| Traditional | Two clear winters, caused by overpromising, with real damage to the field |
| Revisionist | The winters were milder, more local, and in some regions or subfields did not happen; the folklore exaggerates |
| Structural | Cycles come from how research funding rewards bold claims, in any hot field |

Some historians, including Thomas Haigh in a 2023 article, have argued that the "first winter" story is overstated, and that the real bust followed the government-backed expert-systems boom of the 1980s. The evidence base is thin, and much of the folklore was spread by participants and by journalists looking for a simple narrative.

**Where AI meets it.** The winters shaped AI's own research choices. After the second one, many researchers moved toward statistical methods and learning from data, away from hand-written rules, and avoided the AI label ([[expert-systems]], [[perceptron]]). Comparisons with today's boom in [[transformer]]-based systems are tempting, but loose. Present-day systems earn large revenues and are used by many people, which early expert systems and 1960s translation programs mostly were not. Whether that makes a winter less likely is exactly what is argued about, and history alone cannot settle it.

?? Why can a drop in the use of the label "AI" overstate a drop in AI research?
- Because the label was never used.
- Because researchers all stopped working.
- *Because researchers often renamed their work, such as machine learning, so activity continued under other names.
- Because funding rose in every area.
>> Relabelling hides continuing work, so counting only the label gives a falsely steep fall.

## 5
**The frontier (researcher).** The winters are both history and a live argument about the future.

**Open questions.**

- **How deep were they?** Was the first winter mainly a British and American funding adjustment, or a worldwide collapse? Was the second a deep crisis, or a hard period for one commercial niche (expert systems and Lisp machines) while other AI work grew? Better data, for example on funding by country and by subfield, would help.
- **Causes.** Was it technical failure (combinatorial explosion, brittleness, lack of data and computing power), organisational causes (funders' priorities and politics), or social ones (press hype, and the way the field talked about itself)? Most accounts use all three, with different weights.
- **Will it happen again?** Some commentators expect a bust after the present surge. Others point out that current systems are widely used and bring in revenue, unlike earlier ones. A third view holds that some cooling in expectations is likely without anything as severe as the past winters. Nobody has a reliable method to forecast it.
- **What do the cycles teach?** Possible lessons include being careful about claims of speed, keeping several approaches alive, and judging methods by how they scale with data and computing power. Which lesson is most useful is disputed.

**Landmark works.**

- Sir James Lighthill (1973), *Artificial Intelligence: A General Survey*, the report to the Science Research Council that is a key document of the first winter.
- Marvin Minsky and Seymour Papert (1969), *Perceptrons*, which gave exact limits of single-layer networks and is often tied, fairly or not, to a fall in interest in neural network research.
- Daniel Crevier (1993), *AI: The Tumultuous History of the Search for Artificial Intelligence*, a detailed account of the cycles up to that point, and Nils Nilsson (2010), *The Quest for Artificial Intelligence*, written by a researcher who lived through them.
- Thomas Haigh, in a 2023 column in *Communications of the ACM* titled "There Was No First AI Winter", questioned the standard first-winter account and urged historians to test it against funding records.

**Where it meets today's AI.** One open question is whether current progress, driven by learning from large amounts of data, differs in kind from past booms, which relied on hand-built rules or small demonstrations. A second is the role of money: the scale of present investment makes both a boom and a bust larger. A third is how to talk about capability honestly, since both over- and under-claiming have costs. These are questions in the study of science and technology as much as in AI.

**What is still unknown.** No one yet knows how to tell, while it is happening, whether a boom is the start of lasting progress or the top of a bubble. History shows that the verdict only becomes clear later, and that even then historians may not agree.

?? Which statement best reflects the current state of the historical debate on AI winters?
- All historians agree on the exact dates and severity.
- Winters never happened.
- *The two downturns are widely recognised, but their depth, dating and causes, especially for the second, are debated.
- Winters can be forecast reliably.
>> The downturns are well documented, but how severe and how widespread they were is still argued.
