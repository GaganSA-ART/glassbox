@@ evidence
say: Evidence is what a system actually observes, which is usually noisy and incomplete, and reasoning from evidence means updating beliefs about what it cannot see.
mixup: Evidence is not proof, and a single observation is rarely decisive. A positive test, a sensor reading or a witness account shifts how likely something is; how far it shifts depends on how reliable the source is and how likely the thing was to begin with.
real: In October 2005 Stanley, a modified Volkswagen from Stanford University led by Sebastian Thrun, won the DARPA Grand Challenge by driving about 132 miles of desert track with no human at the wheel. It combined laser scanners, cameras and radar, each of which was noisy and sometimes wrong, and used probabilistic methods to decide where the road was and where the obstacles were. The win, and the $2 million prize, showed that reasoning under noisy evidence could handle the real world.

## 1
You are in a dark house at night and hear a noise. It could be the cat, the wind, or a burglar. You don't know which. You listen again: a soft thud, then silence. You peek out: nothing. You check the cat's bowl: it has been eaten. You are now more sure it was the cat.

None of those clues was proof. Each one made some explanations more likely and others less. And you didn't treat all clues equally: seeing the empty bowl was stronger than hearing wind.

**Evidence** is whatever you actually get to observe, as opposed to what you wish you knew. A machine in the real world, a doctor's computer or a self-driving car, never sees the truth directly. It sees readings, which can be noisy, partial, or wrong, and it has to work out what is going on behind them.

?? Why is a single clue usually not enough to be sure?
- Clues are always lies.
- *A clue can come from several different causes, so it only makes some explanations more or less likely.
- Clues have no value.
- Machines cannot see clues.
>> Evidence shifts probabilities; it seldom settles things alone.

## 2
**Evidence** is the set of observations a reasoning system has. It is usually:

- **noisy**: sensors and tests make errors,
- **partial**: you see only some of the variables,
- **possibly conflicting**: two sources may disagree.

To use evidence you need to know how it relates to what you care about, that is, how likely each reading is under each possible truth. This is the **likelihood**. [[bayes|Bayes' theorem]] then updates a belief:

$$\text{posterior} \propto \text{likelihood} \times \text{prior}$$

The **prior** is how likely the thing was before you looked ([[probability]]).

**How much a clue should move you** is captured by the **likelihood ratio**: how many times more likely the observation is if the thing is true than if it is false. A ratio near 1 means the clue barely helps; 10 means it is a strong pointer.

**Where you meet it.** Medical tests, spam filters, fraud alerts, sensors in cars and phones, and legal reasoning.

**What it is not.** It is not the same as a fact in a [[facts|knowledge base]]: a fact is taken as true, while evidence is graded. Nor is it a "cause": evidence is what you see, caused by something hidden.

**How to think about it.** Think of two layers: the hidden truth, and the observations that truth produces. Reasoning from evidence runs the arrow backwards, from effect to cause ([[bayes-nets]]). It is the input to [[time-models]] and [[pomdp|decisions under hidden state]], and in practice most mistakes come from forgetting the prior or from counting the same clue twice.

?? What does a likelihood ratio of 10 mean?
- The clue is wrong 10% of the time.
- *The observation is ten times more likely if the thing is true than if it is false.
- The thing is 10% likely.
- Ten sensors agree.
>> It measures how strongly a clue discriminates between the explanations.

## 3
**A medical test.** A condition affects 1% of people. A test is positive for 90% of people who have it (sensitivity) and also for 9% of people who don't (false positive rate).

**Likelihood ratio** = 0.90 / 0.09 = 10.

**First positive test.**

- Prior odds: 1 to 99.
- Multiply by the ratio: 10 to 99.
- As a probability: $10 / (10 + 99) = 10 / 109 \approx 9.2\%$.

Most people guess something like 90%. The condition was rare to begin with, so most positives come from the many healthy people. Out of 10,000 people, 100 have it and 90 test positive; 9,900 don't, and 891 of them test positive too. Of the 981 positives, only 90 are real: about 9%.

**A second, independent positive test.**

- Odds now 10 to 99; multiply by 10: 100 to 99.
- Probability: $100 / 199 \approx 50.3\%$.

Two positives take it from 1% to about 50%, a third would take it to about 91%.

**Combining two sensors.** Two distance sensors read 10 m (variance 4) and 12 m (variance 1). Weight each by one over its variance: $(10/4 + 12/1) / (1/4 + 1) = 14.5 / 1.25 = 11.6$ m, with variance $1 / 1.25 = 0.8$, lower than either alone. The better sensor counts for more, and combining always beats either alone.

**The catch: independence.** The second test only helps this much if its errors are unrelated to the first test's. If both tests share a weakness, the second adds much less.

?? In the medical example, why is a positive test only about 9% likely to be a true case?
- The test is badly made.
- *The condition is rare, so the healthy people who test positive outnumber the real cases.
- The prior is high.
- The sensitivity is low.
>> Ignoring the low prior (base rate) is the most common mistake in reading tests.

## 4
```python
def update(prior, likelihood_ratio):
    odds = prior / (1 - prior) * likelihood_ratio
    return odds / (1 + odds)

p = 0.01
for _ in range(2):                    # two independent positive tests
    p = update(p, 0.90 / 0.09)
    print(round(p, 4))                # 0.0917, then 0.5025
```

In log-odds form the update is simply an addition: $\log \text{odds}_{\text{post}} = \log \text{odds}_{\text{prior}} + \sum_i \log \text{LR}_i$. This is how [[naive-bayes]] filters score messages.

**Typical forms of evidence.**

| Kind | Example | How it enters |
|---|---|---|
| Hard | "the alarm is on" | the variable is fixed |
| Soft | "I'm 80% sure it was blue" | virtual evidence, weighted by a likelihood |
| Missing | "no test result yet" | marginalise the variable out, or model why it is missing |
| Many readings | sensor stream | filter over time ([[time-models]], [[kalman]]) |

**Failure modes and how to debug them.**

- **Double counting**: the same fact reaches you by two routes (a rumour repeated, two sensors fed from one source) and is counted twice. Trace where each piece of evidence originates.
- **Correlated errors** break independence; model the correlation, or inflate the uncertainty.
- **Wrong base rate**: the prior from one population may not match yours. Check it.
- **Missing not at random**: a test is ordered only when a doctor already suspects something, so "no test" carries information.
- **Miscalibrated sources**: measure the false-positive and false-negative rates with a confusion matrix on known cases ([[confusion-matrix]], [[calibration]]).
- **Adversarial or poisoned evidence**: someone feeds you misleading inputs on purpose ([[poisoning]]).

?? Why is double counting a danger?
- It makes calculations slower.
- *Treating one piece of evidence as two independent ones makes you far too confident.
- It cancels evidence.
- It only affects sensors.
>> Evidence should only be counted once, with its true independence in mind.

## 5
**Formal theories of evidence.** Bayesian updating is the standard. Jeffrey (1965) extended it to evidence you are not certain of. Dempster (1967) and Shafer (1976) built a theory in which belief can be assigned to sets of possibilities, with an explicit amount left as "don't know", which is useful when sources conflict.

**Learning to doubt.** Guo and colleagues (2017) showed that modern neural networks are often overconfident: their stated probabilities exceed their real accuracy, so the output cannot be used directly as evidence ([[calibration]]). Sensoy and colleagues (2018) proposed evidential deep learning, where a network outputs the amount of evidence behind its prediction, so it can express "I haven't seen anything like this" ([[uncertainty]]).

**Language models weighing sources.** A language model with retrieved documents has to weigh them, and sources can conflict. Xie and colleagues (2023) found that models readily accept an outside passage if it is coherent and persuasive, even when it contradicts what the model already knows, but also show a confirmation bias: when offered both kinds of evidence, they favour the one that matches what they already believe. Liu and colleagues (2023) found that models use information in the middle of a long input less well than at the start or end ([[context]], [[rag]]). Wan and colleagues (2024) studied which features of a web page convince a model, finding that models lean on how relevant the text looks, and not on signs of reliability such as references.

**What is still unknown.**

- How agents should combine evidence from many sources of different, often unknown, reliability.
- How to tell a model's own prior belief from the evidence in front of it, and weigh each properly.
- How to defend systems against evidence that has been planted to mislead them.

?? What problem did Guo and colleagues (2017) point out about modern neural networks?
- They cannot be trained.
- *Their stated confidence is often higher than their real accuracy.
- They always underestimate their accuracy.
- They ignore evidence entirely.
>> An overconfident model gives evidence that looks stronger than it is.

@@ graph-data
say: Maps, timetables and supply chains can be stored as graphs: nodes for places or things, edges for the links between them, and numbers on the edges for costs like distance or time.
mixup: A graph here is not a chart with axes. It is a network of dots and lines. And storing a map as a graph is a choice about what to keep: the road network matters, the exact shapes of the roads do not.
real: OpenStreetMap, the free map of the world, was founded in 2004 by Steve Coast in the United Kingdom and is edited by volunteers. Its data is not stored as pictures but as three kinds of object: nodes (points with a position), ways (ordered lists of nodes that form roads, paths or building outlines) and relations (groupings, such as a bus route). Each carries tags such as "highway=residential". Many route planners build their road graphs from this data.

## 1
Look at an underground map. It is not a true map of the city: the lines are straightened and the distances are wrong. But it is perfect for one job, telling you how to get from one station to another. It keeps only what matters: **the stations**, and **which stations are connected**.

That is how a computer stores a map. Each station or junction is a dot, called a **node**. Each stretch of track or road between two of them is a line, called an **edge**. Each edge can carry a number: how far, how long, how much it costs.

Many things work this way: roads, flights, friendships, power lines, supply chains from factory to shop. Once they are stored as nodes and edges, one set of methods answers questions about all of them: what is the shortest way, what is cut if this link breaks, who is closest to whom?

?? What does an underground map keep and what does it throw away?
- It keeps distances, and throws away the stations.
- *It keeps the stations and connections, and throws away exact shapes and distances.
- It keeps everything.
- It keeps only the colours.
>> Storing a map as a graph means keeping what matters to the question and dropping the rest.

## 2
A **graph** ([[graphs]]) is a set of **nodes** and a set of **edges** joining pairs of nodes. For maps and networks you also store data on them:

- **Directed or undirected**: a one-way street is a directed edge.
- **Weights**: numbers on edges, such as length, travel time or cost.
- **Attributes**: tags such as road type, speed limit, opening hours, capacity.

**Two ways to store a graph.**

- **Adjacency list**: for each node, a list of its neighbours and the edge weights. Compact when the graph is sparse (most nodes link to only a few others).
- **Adjacency matrix**: a table with a row and column for every node. Fast to check "are these two connected?" but very large.

Road networks are sparse: a junction has typically three or four roads. A graph of a million junctions as a matrix needs a million times a million, $10^{12}$, cells. As a list it needs a few million entries.

**Where you meet it.** Satnavs and ride-hailing, airlines and railways, supply chains and logistics, social networks, the internet, power grids and knowledge bases ([[routing-engines]], [[supply-chain]]).

**What it is not.** It is not a [[databases|database]] by itself: a graph is a way to model data, and a database is where you keep it. Large graphs are often kept in specialised stores ([[graph-db]]).

**How to think about it.** The model is the art. Decide what the nodes are (a junction? a road segment? a station at a particular time?), what the edges mean, and which numbers go on them. Graph data is the ground for [[search]] (routes), [[state-space]] (each state a node), [[knowledge-graphs]] and [[gnn|graph neural networks]], and it is what a [[graph-db|graph database]] stores.

?? Why is an adjacency list better for a road network than an adjacency matrix?
- Lists are always faster.
- *Each junction links to only a few others, so a list stores just those, while a matrix reserves space for every possible pair.
- Matrices cannot hold numbers.
- Roads cannot be represented in a matrix.
>> Sparse graphs waste huge amounts of memory in a matrix.

## 3
**A small network.** Five stations. Travel times in minutes: A to B 4, A to C 2, B to C 1, B to D 5, C to D 8, C to E 10, D to E 2.

**Adjacency list.**

| Node | Neighbours (minutes) |
|---|---|
| A | B (4), C (2) |
| B | A (4), C (1), D (5) |
| C | A (2), B (1), D (8), E (10) |
| D | B (5), C (8), E (2) |
| E | C (10), D (2) |

**Shortest time from A to E (Dijkstra's method).** Always settle the closest unsettled node, and update its neighbours:

1. Settle A (0). Candidates: B 4, C 2.
2. Settle C (2). B via C: 2 + 1 = 3, better than 4. D: 2 + 8 = 10. E: 2 + 10 = 12.
3. Settle B (3). D via B: 3 + 5 = 8, better than 10.
4. Settle D (8). E via D: 8 + 2 = 10, better than 12.
5. Settle E (10). Done.

The fastest trip takes **10 minutes**: A, C, B, D, E (2 + 1 + 5 + 2). The direct-looking route A, C, E takes 12, and A, B, D, E takes 11.

**Modelling a timetable.** Trains leave at fixed times, so the graph needs time in it. One way is a **time-expanded graph**: one node for each station at each departure time, edges for train journeys, and "wait" edges from one time to the next at the same station. A shortest path then respects the timetable.

?? In the example, why is the best route A, C, B, D, E rather than A, C, E?
- A direct road does not exist.
- *The route through B and D totals 10 minutes, less than 12 for the direct-looking route.
- E is not reachable directly.
- C and E are the same station.
>> The shortest path comes from adding edge costs, and a longer-looking route can be faster.

## 4
```python
import networkx as nx

G = nx.Graph()
G.add_weighted_edges_from([("A", "B", 4), ("A", "C", 2), ("B", "C", 1),
                           ("B", "D", 5), ("C", "D", 8), ("C", "E", 10), ("D", "E", 2)])
print(nx.shortest_path(G, "A", "E", weight="weight"))          # ['A', 'C', 'B', 'D', 'E']
print(nx.shortest_path_length(G, "A", "E", weight="weight"))   # 10
```

For real road data, OSMnx downloads a place from OpenStreetMap and builds a directed graph with lengths and speed limits on the edges. NetworkX is fine for thousands to a few million edges; very large graphs call for specialised libraries or a [[graph-db|graph database]].

**Modelling choices.**

- **Directed edges** for one-way streets; **turn costs and restrictions** (no left turn) by making each road segment a node, or splitting junctions.
- **Edge weights that change with time**: traffic. Use travel times by hour, or live data.
- **Multi-modal**: walking, bus and train layers joined by transfer edges with waiting costs.
- **Simplification**: merge long chains of degree-two nodes into one edge.

**Speeding up routing.** Dijkstra and A* ([[astar]]) search outwards from the start and are too slow for a continent on every request. **Contraction hierarchies** (Geisberger and colleagues, 2008) precompute shortcuts that bypass unimportant roads, so queries on huge maps take a fraction of a second. **Landmark** methods (ALT) precompute distances to a few places to guide A* ([[heuristics]]).

**Failure modes.**

- **Data errors**: missing roads, wrong one-way tags, disconnected pieces. Check that the graph is connected where it should be.
- **Wrong weights**: distance is not time. Test on routes you know.
- **Stale data**: roads close and open.

?? Why do large map services precompute shortcuts such as contraction hierarchies?
- Because shortcuts are shorter than roads.
- *Searching the whole map on every request is too slow, and precomputed shortcuts let queries skip unimportant roads.
- Because users like shortcuts.
- Because maps have no edges.
>> Precomputation trades storage and set-up time for very fast queries.

## 5
**Beyond shortest paths.** Graphs record how things connect, and learning on graphs has grown fast. Kipf and Welling (2017) introduced graph convolutional networks, which pass information between neighbouring nodes ([[gnn]]). Derrow-Pinion and colleagues (2021) used a graph neural network on road segments to improve estimated arrival times in Google Maps. Lam and colleagues (2023) built GraphCast, a weather forecasting model which represents the atmosphere as a graph of points over the globe and predicts a ten-day forecast faster than traditional numerical methods, and with better accuracy on many measures ([[weather-ai]]).

**Graphs and language models.** Wang and colleagues (2023) created NLGraph to test whether language models can solve graph problems given in words, such as connectivity and shortest paths, and found they did well on simple ones and poorly on harder ones. Fatemi and colleagues (2023) found that the way a graph is written into text can change a model's accuracy considerably. Edge and colleagues (2024) described GraphRAG, which builds a graph of entities from documents and uses it to answer questions about a whole collection ([[graph-rag]]). Graphs are also being used as a memory for agents, recording who and what a user has mentioned and how they relate ([[memory]]).

**What is still unknown.**

- The best way to feed a graph to a language model: as text, as an attached graph network, or through tools that query it.
- How to keep a huge graph, built from messy sources, correct and fresh.
- How to scale reasoning over graphs of billions of edges without losing detail.

?? What did GraphCast (Lam and colleagues, 2023) do?
- It drew a map of roads.
- *It represented the atmosphere as a graph and used a graph neural network to forecast weather.
- It stored timetables.
- It replaced satellites.
>> Weather points over the globe were treated as nodes in a graph, and the network learned to predict how they change.

@@ graph-db
say: A graph database stores nodes and the links between them directly, so that following relationships many steps deep stays fast.
mixup: A graph database is not "better than" a normal database at everything. It is built for one job, following chains of relationships, and for plain tables, totals and reports an ordinary relational database is usually the better and simpler choice.
real: In 2016 the International Consortium of Investigative Journalists (ICIJ) published the Panama Papers, built from about 11.5 million leaked documents from a law firm. To let reporters see who was connected to which companies and which addresses across so many files, the team loaded the entities and their links into the graph database Neo4j and explored them with visualisation tools. Questions such as "which officers share an address with this shell company?" are naturally questions about links.

## 1
Imagine a party where you want to know: "Who is a friend of a friend of Ana, but not already a friend of hers?" In your head you'd start at Ana, walk to her friends, and from each walk to theirs. You follow the links.

Now imagine the guest list is a huge spreadsheet with one row per friendship. To answer the same question you'd have to search the whole sheet again and again, once for each person you reach. It works, but it gets slower and clumsier the further you go.

A **graph database** keeps the party as a web: each person points straight at their friends. To follow a link you simply follow the pointer, without searching. That makes "friends of friends of friends" about as easy as one step, and it suits any question about **who is connected to whom**.

?? Why is a "friend of a friend" question awkward in a big spreadsheet of friendships?
- Spreadsheets cannot hold names.
- *Each step means searching the whole list again to find the next friends, which gets slow as the chain grows.
- Friends cannot be listed.
- The spreadsheet is always too small.
>> A graph database lets each person point straight at their friends, so each step is a quick hop.

## 2
A **graph database** stores [[graph-data|graph data]] natively: nodes (things), relationships (links between them) and properties (facts on either). Its speciality is **traversal**: starting at some nodes and following links outwards.

**Two popular models.**

- **Property graph**: nodes and relationships each carry labels and key-value properties. Example: `(Ana:Person)-[:KNOWS {since: 2019}]->(Ben:Person)`. Used by Neo4j, Memgraph and many others, queried in Cypher or Gremlin, and standardised as GQL in 2024 (ISO/IEC 39075).
- **RDF triples**: every fact is a subject, relation and object, queried in SPARQL. Used for linked data and [[knowledge-graphs]].

**The key trick: index-free adjacency.** Each node stores direct references to its relationships. So the cost of a hop depends on how many links that node has, not on how big the whole database is. In a relational database each hop is a join, which looks up rows in an [[indexing|index]].

**Where you meet it.** Fraud rings (who shares phones, addresses and cards), recommendations ("people who bought this also bought..."), knowledge graphs, network and IT dependency maps, route and supply-chain analysis ([[routing-engines]]).

**What it is not.** It is not the right place for every kind of data. Heavy summaries over billions of rows (total sales by month) are the strength of other systems ([[sql]], [[warehouse]]).

**How to think about it.** A graph database makes **relationships first-class**. If the questions you ask are mostly "what is connected to what, and how far?", the shape of your data matches the shape of your questions. It is the storage layer for [[graph-data]], the engine for [[knowledge-graphs]] and, increasingly, a memory for language-model systems.

?? What does "index-free adjacency" give a graph database?
- It removes the need for any storage.
- *Following a link costs about the same however large the database is, because each node points directly to its neighbours.
- It makes all queries return instantly.
- It stops people editing the data.
>> A hop depends on the local connections, not on the total size of the data.

## 3
**How fast does a friends-of-friends question grow?** Suppose everyone has 50 friends.

| Hops from Ana | People reached (up to overlaps) |
|---|---|
| 1 | 50 |
| 2 | 2,500 |
| 3 | 125,000 |
| 4 | 6,250,000 |

Each extra hop multiplies the work by about 50. A graph database does that work by following pointers from Ana, touching only the people actually reached. A relational database with a friendship table does one join per hop, and the cost of each join grows with the size of the table and its indexes.

**The same question in two languages.** Friends of friends of Ana, excluding Ana:

```
-- SQL, with a friendship table friends(person_id, friend_id)
SELECT DISTINCT f2.friend_id
FROM friends f1 JOIN friends f2 ON f1.friend_id = f2.person_id
WHERE f1.person_id = 1 AND f2.friend_id <> 1;

// Cypher
MATCH (a:Person {name: 'Ana'})-[:KNOWS*2]->(c:Person)
WHERE c <> a
RETURN DISTINCT c.name
```

Add "up to four hops": in SQL you must write four joins or a recursive query. In Cypher you change `*2` to `*1..4`.

**A fraud example.** Two accounts look unrelated. The graph shows that account 1 and account 2 both used the same phone number, and that phone number was used by an account closed for fraud. One path of two links joins them: a pattern that is natural to find by traversal, and tedious in tables.

?? In the friends table, roughly how many people could you reach in three hops if everyone has 50 friends?
- 150
- 2,500
- *About 125,000
- 6,250,000
>> Each hop multiplies by 50: 50 × 50 × 50 = 125,000.

## 4
```python
from neo4j import GraphDatabase

driver = GraphDatabase.driver("bolt://localhost:7687", auth=("neo4j", "password"))
query = """
MATCH p = (a:Person {name: $name})-[:KNOWS*1..3]->(c:Person)
WHERE c <> a
RETURN c.name AS name, min(length(p)) AS hops
ORDER BY hops, name LIMIT 20
"""
with driver.session() as session:
    for row in session.run(query, name="Ana"):
        print(row["name"], row["hops"])
```

**Choosing a store.**

| Option | Strength | Watch out for |
|---|---|---|
| Neo4j, Memgraph | mature property-graph engines with Cypher | scaling one logical graph over many machines |
| Amazon Neptune, TigerGraph, JanusGraph | managed or distributed graphs | operating cost, query-language choice (Gremlin, openCypher, GSQL) |
| RDF triple stores | standards for linked data, reasoning | verbose for property-heavy data |
| PostgreSQL with `WITH RECURSIVE` | no new system to run | slower for deep, wide traversals |

**Practical points.**

- **Model for your questions.** Decide what is a node and what is a property. A date can be a property, or a node if you want to find everything that happened that day.
- **Supernodes**: a node with millions of links (a popular product, a shared country) makes every traversal through it explode. Limit or avoid them in queries.
- **Indexes still matter**: you need an index to find the start node quickly ("Ana"). Graph speed starts after that.
- **Sharding is hard**, since links cross partitions. Many graphs fit on one large machine; check before distributing.
- **Debugging**: use `EXPLAIN` or `PROFILE` to see how many nodes a query touches, and bound the hop count.

?? What is a "supernode" and why is it a problem?
- A node with no links.
- *A node with a huge number of links, which makes queries passing through it touch enormous numbers of nodes.
- A node stored on a faster disk.
- The first node added to the graph.
>> Traversal cost grows with the number of links followed, so very connected nodes are expensive.

## 5
**History.** Graph query systems grew out of network databases of the 1960s and the semantic web of the 2000s. Property-graph databases such as Neo4j became popular from the late 2000s. In 2024 the first official international graph query language standard, GQL (ISO/IEC 39075), was published, alongside SQL's property graph queries.

**Graphs plus language models.** Language models often fail at questions that need several hops across many documents: "which suppliers of this company are owned by the same parent?" Edge and colleagues (2024) described GraphRAG: a model extracts entities and relationships from documents, groups them into communities, summarises them, and the resulting graph supports questions about the whole collection that ordinary retrieval cannot answer ([[graph-rag]], [[rag]]). Sun and colleagues (2023) proposed Think-on-Graph, where a model explores a knowledge graph step by step, deciding which links to follow, so that its answer rests on a traceable path. Pan and colleagues (2024) surveyed ways of combining language models with knowledge graphs, either using the graph to ground the model or the model to build and complete the graph. Many products now let a model write a graph query (such as Cypher) from a plain-language question, and the database run it.

**What is still unknown.**

- How to build a graph from messy text without errors that compound: one wrong link can spread through many paths.
- Whether to put knowledge in a graph the model queries, or to let long-context models read the documents directly, and when each is cheaper and more accurate.
- How to keep a graph fresh and consistent when the world, and the documents about it, keep changing.

?? What does Think-on-Graph (Sun and colleagues, 2023) do?
- Stores graphs inside a model's weights.
- *Lets a language model explore a knowledge graph step by step, choosing which links to follow, so answers come with a traceable path.
- Removes the need for any graph.
- Draws graphs from images.
>> The model's reasoning is tied to explicit paths in the graph, which can be checked.

@@ knowledge-engineering
say: Knowledge engineering is the work of getting what experts know into a form a machine can use, as exact facts and rules, and keeping it correct as the world changes.
mixup: Writing down expert knowledge is not a one-off typing job. Experts often cannot say what they know, rules clash with each other, and the world moves on, so the main cost is the interviewing, testing and upkeep, not the first draft.
real: MYCIN, developed at Stanford in the 1970s by Edward Shortliffe and colleagues, advised doctors on which antibiotics to give for blood and meningitis infections, using about 600 if-then rules written down from interviews with infectious-disease experts. In a 1979 evaluation, outside specialists rated about 65% of its recommendations as acceptable, a score comparable to or above those of the five faculty members it was compared with. It was never used in routine clinical practice, but it made the idea of capturing expert knowledge in rules famous.

## 1
A great chef makes a sauce and you ask for the recipe. "Oh, a bit of this, until it looks right, you'll feel it." Experts often know far more than they can say.

Now suppose you want a machine to make the sauce, or to decide which drug to give, or whether a loan fits the rules. Someone has to sit with the chef or the doctor, watch what they do, ask "what if the sauce is too thick?", and slowly write precise rules: **if this, then that, unless the other**. That person is a **knowledge engineer**.

It is part detective work and part writing. And it is never finished. Recipes change, drugs change, laws change. The rules must be looked after, or they quietly go out of date.

?? Why can't an expert simply hand over a list of rules?
- Experts are not allowed to.
- *Much of what experts know is unspoken, and the exceptions only come out when you ask about particular cases.
- Rules cannot be written down.
- Experts always disagree.
>> People know more than they can easily state, so engineers draw it out with cases and questions.

## 2
**Knowledge engineering** is the discipline of building a [[facts|knowledge base]]: gathering what experts know, writing it as precise facts and rules, testing it, and maintaining it.

**The stages.**

1. **Scope**: decide what the system must answer. Write **competency questions**: the questions the knowledge base must be able to answer.
2. **Elicit**: interview experts, read manuals and policies, collect real cases. Asking "what would you do in this case?" works better than "what are your rules?".
3. **Formalise**: write facts and rules in a language the machine can run ([[rules]], [[first-order]], [[ontologies]]).
4. **Test**: run past cases and compare with the expert's decision; ask experts to review surprising outputs ([[rule-testing]]).
5. **Maintain**: assign owners, review dates, version control, and a way to retire rules.

**The knowledge acquisition bottleneck.** In the 1980s builders of expert systems found that getting knowledge from people was slower and costlier than building the software ([[expert-systems]]).

**Where you meet it.** Medical coding, compliance and regulatory rules, tax and benefits eligibility, product catalogues and configuration, and engineering fault diagnosis ([[rule-engines]]).

**What it is not.** It is not machine learning: the knowledge is written by people and can be read, checked and changed line by line. That is its strength (it can be audited) and its weakness (it is slow to build).

**How to think about it.** A knowledge base is like software with a very unusual specification: the specification lives in people's heads. Treat it like software: tests, versions, owners. It is built on [[logic]] and [[first-order|first-order logic]], organised with [[ontologies]], and today language models draft much of it, with experts checking.

?? What is a competency question?
- A test of the expert's skill.
- *A question the knowledge base must be able to answer, used to define its scope and to test it.
- A question the machine asks the user.
- A trick question.
>> Competency questions state what the knowledge base is for, and double as tests.

## 3
**A ski pass price list.** The expert says: "An adult day pass is 50. Children under 12 get 50% off. Members get 30% off." You write two rules. Then you ask about a **case**: "A child who is also a member. What do they pay?"

The expert pauses: "Hmm. We never said." Three readings are all reasonable:

| Reading | Calculation | Price |
|---|---|---|
| Discounts multiply | $50 \times 0.5 \times 0.7$ | 17.50 |
| Discounts add | $50 \times (1 - 0.5 - 0.3)$ | 10.00 |
| Take the best single discount | $50 \times 0.5$ | 25.00 |

No set of rules can tell you which is right. Only the business can. The conflict appeared because you asked about a combination. This is the main way engineers find hidden knowledge: **ask about cases where two rules both apply**.

**Why upkeep dominates.** With 500 rules there are $500 \times 499 / 2 = 124{,}750$ pairs that might interact. You can't review them all by eye, so you need automatic tests: every time someone edits a rule, a stored set of cases (child and member: 25.00, adult non-member: 50.00, ...) is run again.

**The world moves.** In April the resort adds a "holiday surcharge of 20%". Which rules does it touch, and does the surcharge apply before or after discounts? $50 \times 0.5 \times 1.2 = 30$ the same either way, because both are multiplications. But with the "discounts add" reading, the order would matter. Each change calls for the same questions again.

?? In the example, how did the engineer discover the missing rule?
- By asking the expert for all the rules.
- *By asking about a case where two rules both apply.
- By guessing.
- By reading the price list again.
>> Combination cases reveal assumptions that no one thought to state.

## 4
```python
# Rules as data, with a policy for how discounts combine, plus regression tests
BASE = 50.0
RULES = [
    {"id": "R1-child",  "applies": lambda c: c["age"] < 12,  "discount": 0.50},
    {"id": "R2-member", "applies": lambda c: c["member"],    "discount": 0.30},
]

def price(customer, combine="best"):          # the stacking policy is now an explicit decision
    ds = [r["discount"] for r in RULES if r["applies"](customer)]
    if not ds:
        return BASE
    if combine == "best":
        return BASE * (1 - max(ds))
    if combine == "multiply":
        factor = 1.0
        for d in ds:
            factor *= (1 - d)
        return BASE * factor
    raise ValueError(combine)

CASES = [({"age": 8,  "member": True},  25.0),     # agreed with the pricing manager on 2026-01-12
         ({"age": 30, "member": False}, 50.0),
         ({"age": 30, "member": True},  35.0)]
for customer, expected in CASES:
    assert abs(price(customer) - expected) < 1e-9, (customer, price(customer), expected)
```

**Methods and tools.**

- **CommonKADS** (Schreiber and colleagues, 2000) gives a full method for projects.
- **Decision tables and DMN** (Decision Model and Notation) let business people read and review rules.
- **Protégé** edits [[ontologies]]; **SHACL** checks that data obeys the shapes you expect.
- **Rule engines** run the rules in production ([[rule-engines]]). Version control keeps the history, and each rule should carry an owner, a source (which policy or expert) and a review date.

**Failure modes.**

- **Rules that silently conflict**: two rules fire with different answers. Detect with tests and with checks for overlapping conditions.
- **Gaps**: no rule covers a case. Make the system say "no rule applies", not guess.
- **Rule rot**: policy changes and no one updates the rule. Reviews by date, and links to the source document.
- **Over-fitting to the interviewed expert**: other experts disagree. Record disagreements and decisions.
- **Debugging**: show which rules fired and why, for each answer.

?? Why does each rule need an owner, a source and a review date?
- To make the rule longer.
- *So that stale or wrong rules can be traced to their source, checked and updated.
- Because machines require it.
- To avoid having tests.
>> Without provenance and review, knowledge bases decay silently.

## 5
**History.** Feigenbaum and colleagues at Stanford built DENDRAL (from the 1960s) and MYCIN (1970s) and named the problem the knowledge acquisition bottleneck. Expert-system companies boomed in the 1980s, then many struggled with maintenance, brittle behaviour outside their narrow domain, and cost. Cyc (from 1984) tried to capture common sense on a huge scale ([[facts]]).

**Language models change the economics.** Models can read manuals and policies and draft rules, glossaries and graphs in minutes, instead of weeks of interviews. A survey by Zhu and colleagues (2024) assessed how large language models perform on building knowledge graphs and reasoning over them, finding them promising for drafting but needing checks for accuracy and consistency. Lenat and Marcus (2023) argued that trustworthy AI needs the explicit, checkable reasoning that hand-built knowledge provides, and that models could help produce it.

**The new division of labour.** A model drafts, an expert reviews, automatic tests catch conflicts, and a rule engine executes. The expert's time moves from typing rules to judging them. A risk is that plausible-sounding but wrong rules are accepted because they read well.

**What is still unknown.**

- How to measure the quality of a machine-drafted knowledge base at scale, without reviewing every line.
- How to keep knowledge consistent when drafted from many sources that disagree.
- How to capture tacit expert knowledge, the sort that experts cannot say, since a model can only read what was written ([[ontologies]]).

?? What does the new "division of labour" look like in knowledge engineering?
- Models replace experts entirely.
- *A model drafts, experts review, tests catch conflicts, and a rule engine runs the result.
- Experts type all the rules by hand.
- Tests are no longer needed.
>> The expert's role shifts from writing rules to judging and correcting drafts.

@@ ontologies
say: An ontology is an agreed vocabulary of the kinds of things in a field and how they relate, so that data and knowledge from different sources can be joined up without confusion.
mixup: An ontology is not the same as a database schema or a list of words. It states what things are and how they relate in a way that a machine can reason over, such as every dog is an animal, so that new facts can be derived and mismatches found.
real: The Gene Ontology began in 1998, when groups studying the genes of the fruit fly, the mouse and baker's yeast agreed to describe gene functions with one shared set of terms, so that findings about one species could be compared with another. Its 2000 paper in the journal Nature Genetics described three branches: molecular function, biological process and cellular component. Terms are linked by relationships such as "is a" and "part of", and the vocabulary has grown to tens of thousands of terms used across biology.

## 1
Two shops sell shoes. One labels a type "trainers", the other "sneakers", a third "running shoes". A customer searching for "sneakers" misses the shop that says "trainers". A computer joining the shops' catalogues is just as confused.

Now imagine all three shops agree on one picture: a family tree of kinds of things. "Footwear" at the top; under it "shoes", "boots", "sandals"; under shoes, "sports shoes"; and a note that "trainers", "sneakers" and "running shoes" mean the same kind. Now the shops' data fits together, and a search for "footwear" finds everything.

That agreed picture of **what kinds of things exist and how they relate** is an **ontology**. It gives people and machines a shared language.

?? What problem does an ontology solve for the three shops?
- It makes shoes cheaper.
- *It gives them one agreed set of terms and relationships, so their data can be joined and searched together.
- It removes the need for catalogues.
- It chooses the best shoe.
>> Agreement on meaning lets data from different sources fit together.

## 2
An **ontology** is a formal, shared description of a field: its **classes** (kinds of things), their **relationships**, and the **properties** things can have. Gruber (1993) defined it as an explicit specification of a conceptualisation; in practice the conceptualisation has to be shared to be useful.

**What it contains.**

- **Classes** arranged in a hierarchy: Dog is a kind of Mammal, which is a kind of Animal ([[categories]]).
- **Properties** linking things: `hasOwner`, `partOf`, with rules about what can be linked (domain and range).
- **Constraints**: Cat and Dog are disjoint (nothing is both).
- **Individuals**: particular things, such as `Rex`, of class Dog.
- **Equivalences** between terms, such as "trainers" and "sneakers".

**What a machine can do.** A **reasoner** works out what follows: Rex is a Dog, so Rex is a Mammal and an Animal. It can also find contradictions, such as a thing that is both a Cat and a Dog. This links ontologies to [[logic]] and [[first-order|first-order logic]].

**Where you meet it.** Medicine (SNOMED CT, the Gene Ontology), finance (FIBO), web pages (schema.org, launched in 2011 by Google, Microsoft and Yahoo, with Yandex joining later that year), e-commerce catalogues and library systems.

**What it is not.** It is not a [[databases|database]] schema, which describes how data is stored, nor a taxonomy alone: a taxonomy is only the hierarchy, while an ontology adds relations, constraints and meaning.

**How to think about it.** An ontology is an agreement about meaning, written so that machines can check it. Its value is in connecting: without it, $n$ data sources need up to $n(n-1)/2$ pairwise translations (50 sources need 1,225); with a shared ontology each source maps once, 50 mappings. Ontologies sit on top of [[facts|knowledge bases]], are the schema of [[knowledge-graphs]], and are the backbone of [[knowledge-engineering]]. A learning map such as glassbox's, where every idea lists what it needs and what builds on it, is a small ontology of its own.

?? What is the difference between an ontology and a taxonomy?
- None; they are the same.
- *A taxonomy is just a hierarchy of kinds; an ontology also has relations, constraints and rules a machine can reason with.
- An ontology has fewer words.
- A taxonomy can reason; an ontology cannot.
>> The extra relations and constraints are what let a reasoner derive new facts and find contradictions.

## 3
**A tiny ontology.**

- Classes: Dog is a kind of Mammal; Cat is a kind of Mammal; Mammal is a kind of Animal; Pet is a kind of Animal.
- Disjoint: Cat and Dog.
- Property: `hasOwner`, with **domain** Pet (anything with an owner is a Pet).
- Facts: Rex is a Dog. Rex `hasOwner` Sam.

**What a reasoner derives.**

1. Rex is a Dog, Dog is a Mammal, so Rex is a **Mammal**.
2. Mammal is an Animal, so Rex is an **Animal** (kinds are inherited down the hierarchy, and "is a kind of" is transitive).
3. Rex `hasOwner` Sam, and the domain of `hasOwner` is Pet, so Rex is a **Pet**.

None of these was written. They follow from the structure.

**Finding an error.** Someone adds "Tom is a Cat" and "Tom is a Dog". The ontology says Cat and Dog are disjoint, so the reasoner reports a **contradiction**. The bad data is caught on entry, not discovered months later in a wrong report.

**Alignment saves effort.** Two hospitals call the same condition "myocardial infarction" and "heart attack". One equivalence statement ties the terms together, and every record from both can be searched at once.

**Why the exact meaning of "is a" matters.** "Wheel is part of a car" is not "wheel is a kind of car". Mixing these up makes a reasoner conclude that every wheel is a vehicle. Ontologies keep the two relations separate: **is-a** for kinds, **part-of** for parts.

?? Why does the reasoner conclude Rex is a Pet?
- Because Rex is a dog.
- *Because Rex has an owner, and the ontology says anything with an owner is a Pet.
- Because Pet is above Animal.
- Because Sam said so.
>> The domain of `hasOwner` is Pet, so using that property on Rex classifies him as a Pet.

## 4
```python
from rdflib import Graph, Namespace, RDF, RDFS

EX = Namespace("http://example.org/")
g = Graph()
g.add((EX.Dog, RDFS.subClassOf, EX.Mammal))
g.add((EX.Mammal, RDFS.subClassOf, EX.Animal))
g.add((EX.Rex, RDF.type, EX.Dog))

query = "SELECT ?c WHERE { ex:Rex rdf:type/rdfs:subClassOf* ?c }"
for row in g.query(query, initNs={"ex": EX, "rdf": RDF, "rdfs": RDFS}):
    print(row.c)          # Dog, Mammal, Animal
```

This follows the "is a" chain with a property path. For full reasoning (domains, disjointness, equivalences), use an OWL reasoner such as HermiT or ELK, or the `owlrl` package for RDFS and OWL RL rules.

**Languages and tools.**

| Item | Role |
|---|---|
| RDF, RDFS | triples and simple class hierarchies |
| OWL 2 (W3C, 2009) | richer constraints; profiles EL, QL and RL trade expressiveness for speed |
| Protégé | the standard editor |
| SKOS | simple vocabularies and thesauri, without strict logic |
| SHACL | checking that data matches expected shapes |
| SNOMED CT, Gene Ontology, FIBO, schema.org | widely used examples |

**Design principles.**

- **Start from questions** (competency questions), not from "model everything" ([[knowledge-engineering]]).
- **Reuse** existing ontologies instead of inventing new ones, and map to them.
- **Keep is-a and part-of apart.** A class hierarchy of everything with a single parent often breaks; allow multiple parents.
- **Expressiveness costs speed.** OWL 2 DL is decidable, but some reasoning is very expensive; choose the lightest profile that answers your questions.
- **Open-world assumption**: absence of a statement is not falsehood ([[facts]]).

**Failure modes.** Over-engineered models nobody uses; terms with several meanings merged into one; drifting definitions when different teams edit; and mappings that look right but silently differ (is "customer" a person who has paid, or one who has signed up?). Debug by running competency queries and by sampling mapped records.

?? Why should you reuse an existing ontology rather than create your own, where one fits?
- Existing ontologies are always perfect.
- *Shared terms make your data compatible with others and save the cost of building and maintaining your own.
- Reasoners cannot read new ontologies.
- It makes the data smaller.
>> The value of an ontology is in agreement; reuse spreads the agreement.

## 5
**History.** Ontologies in AI grew out of efforts such as Cyc ([[facts]]) and the semantic web proposal of Berners-Lee, Hendler and Lassila (2001). Ontology alignment has had a yearly evaluation, the Ontology Alignment Evaluation Initiative, since 2004. Large biomedical ontologies became everyday tools in research, helping to compare experiments across labs.

**Language models and ontologies.** Models can propose classes, relations and mappings from text. Babaei Giglou and colleagues (2023) introduced LLMs4OL, a study of how well large language models can learn ontologies, such as typing terms and finding hierarchies, and found them capable but uneven by domain. The reverse direction also matters: ontologies give models agreed definitions to be checked against, and a way to keep answers consistent across a company or a field ([[rag]], [[graph-rag]]). Park and colleagues (2024) found that models seem to encode hierarchical relations, such as "animal" above "mammal", in the geometry of their internal representations, a hint that something like an ontology emerges inside a network ([[embedding]]).

**Whose categories?** Ontologies reflect choices: what counts as a disease, a gender, a "customer". They can encode a particular culture's or organisation's view. Fixed definitions help systems agree, and also freeze arguments that are still open.

**What is still unknown.**

- How to keep ontologies correct and current as fields change, at the pace of research.
- How to merge ontologies written with different views without losing meaning.
- How tightly to bind a language model to an ontology: strict enough to be reliable, loose enough to handle the messiness of real language.

?? What did Babaei Giglou and colleagues (2023) investigate with LLMs4OL?
- How to draw ontologies as pictures.
- *How well large language models can learn parts of ontologies, such as typing terms and finding hierarchies.
- How to remove ontologies from knowledge bases.
- How to speed up reasoners.
>> They tested models on ontology-learning tasks, finding useful but uneven results.

@@ propositional
say: Propositional logic reasons with statements that are simply true or false, joined by and, or, not and if-then, and it can check mechanically whether a conclusion must follow.
mixup: Propositional logic cannot talk about objects or "all" and "some": it treats each whole statement, such as "it is raining", as a single true-or-false switch. That is why it is simple, and why you need first-order logic to say things about every student or some book.
real: In 1994 a mathematician, Thomas Nicely, found that Intel's Pentium processor sometimes gave wrong answers when dividing numbers, because a few entries were missing from a lookup table used by the divider. Intel replaced the chips, taking a charge of about $475 million. The episode pushed chip makers to check designs with formal logic, which turns the question "can this circuit ever give the wrong answer?" into logical formulas that a solver can check exhaustively.

## 1
A light switch is either on or off. A statement such as "the door is locked" is either true or false. Now take a few of these and join them with everyday words.

"The butler or the gardener did it." "If the butler did it, the back door was left open." "The back door was shut." Who did it?

You can work it out. The door was shut, so the butler did not do it (if he had, it would have been left open). So it was the gardener.

You never needed to know who the butler is or what a door is. You only used the **shape** of the statements: each one is true or false, and they are joined by "or" and "if". **Propositional logic** is the study of that shape, with simple rules a machine can follow without any understanding.

?? Which clue let you rule out the butler?
- That butlers are polite.
- *If the butler did it the door would be open, but the door was shut.
- That the gardener was outside.
- That there are only two people.
>> The "if" link plus the shut door cancels the butler.

## 2
**Propositional logic** works with **propositions**: statements that are true or false, such as $P$ = "it is raining". Connectives build bigger statements:

| Symbol | Name | Reads as | True when |
|---|---|---|---|
| $\lnot P$ | not | not P | P is false |
| $P \land Q$ | and | P and Q | both are true |
| $P \lor Q$ | or | P or Q (or both) | at least one is true |
| $P \to Q$ | implies | if P then Q | P is false, or Q is true |
| $P \leftrightarrow Q$ | iff | P exactly when Q | both have the same value |

A **model** assigns true or false to each proposition. A statement is **satisfiable** if some model makes it true, a **tautology** if every model does, and a set of statements **entails** a conclusion if the conclusion is true in every model that makes them all true ([[logic]]).

**Where you meet it.** Verifying chips and software, planning and scheduling puzzles written as constraints ([[csp]]), configuration checking, and solving Sudoku-like puzzles by [[sat|SAT solvers]].

**What it is not.** It cannot say "every student passed" without listing each student: that needs [[first-order|first-order logic]]. And it is not probability: statements are true or false, not likely.

**How to think about it.** Propositional logic is the simplest logic with real reasoning power, and one big idea comes from it: **checking logic is a search problem**. To check whether something follows, search for a model that makes the premises true and the conclusion false; if there is none, it follows. That is exactly the **satisfiability problem**, the first problem proved NP-complete (Cook, 1971), and the engine behind [[sat]] solvers and [[theorem-proving]]. It is the base for [[first-order]].

?? When is "if P then Q" false?
- When P is false.
- *Only when P is true and Q is false.
- When Q is true.
- When both are true.
>> A promise is only broken if the condition holds and the result does not.

## 3
**Solving the butler puzzle formally.** Let $B$ = the butler did it, $G$ = the gardener did it, $U$ = the back door was left open.

- Statement 1: $B \lor G$
- Statement 2: $B \to U$
- Statement 3: $\lnot U$

From 2 and 3, by **modus tollens** (if P then Q, and not Q, then not P): $\lnot B$. From 1 and $\lnot B$ (the rule called disjunctive syllogism): $G$.

**A truth-table check.** Does $B \to U$ together with $\lnot U$ force $\lnot B$? List the cases:

| $B$ | $U$ | $B \to U$ | $\lnot U$ | Both true? |
|---|---|---|---|---|
| T | T | T | F | no |
| T | F | **F** | T | no |
| F | T | T | F | no |
| F | F | T | T | **yes** |

The only row where both statements hold has $B$ false. So $\lnot B$ follows.

**Resolution and unit propagation.** Put statements in clause form (a list of ORs, joined by AND). Take: $(A \lor B)$, $(\lnot A \lor C)$, $(\lnot B \lor C)$, $(\lnot C)$.

1. The last clause is a single literal: $C$ must be false.
2. Then $(\lnot A \lor C)$ needs $\lnot A$, so $A$ is false. Similarly $(\lnot B \lor C)$ forces $B$ false.
3. But $(A \lor B)$ needs one of them true. Contradiction.

No set of true-or-false values satisfies all four clauses: **unsatisfiable**, found with no guessing, only by following forced steps. This is what real solvers do millions of times a second.

?? In the clause example, what made the contradiction appear?
- A guess about C.
- *The single clause forced C false, which forced A and B false, but the first clause needed one of them true.
- A typing mistake.
- Having too many clauses.
>> Each forced value passes along its consequences until two demands clash.

## 4
```python
from pysat.solvers import Glucose3

# variables: 1 = A, 2 = B, 3 = C ; a negative number means "not"
s = Glucose3()
s.add_clause([1, 2])        # A or B
s.add_clause([-1, 3])       # not A or C
s.add_clause([-2, 3])       # not B or C
s.add_clause([-3])          # not C
print(s.solve())            # False: unsatisfiable
```

To test whether a conclusion $c$ follows from premises, add the premises and $\lnot c$: if the result is unsatisfiable, the conclusion follows.

**How modern solvers work.**

- **DPLL**: pick a variable, try a value, propagate forced consequences (**unit propagation**), and backtrack on contradiction.
- **CDCL** (conflict-driven clause learning; GRASP by Marques-Silva and Sakallah, 1996; Chaff by Moskewicz and colleagues, 2001; MiniSat by Eén and Sörensson, 2003): when a conflict arises, work out its cause, record a new clause that prevents it, and jump back several levels.
- **Heuristics**: choose variables that appear in recent conflicts; restart the search often; delete old learned clauses.
- **Encoding**: turn a problem into clauses. Conversion to clause form by the Tseitin method keeps the size linear.

**Scale and limits.** Solving satisfiability is NP-complete, so there are hard instances. Yet industrial problems with millions of variables and clauses are often solved in seconds to hours, because real problems have structure. The SAT Competition, held since 2002, drives progress.

**Failure modes.**

- **Encoding blow-up**: writing a numeric constraint such as "at most 3 of these 1,000" naively gives a huge number of clauses. Use counters or cardinality encodings.
- **Symmetry**: equivalent solutions that differ only by renaming slow the search. Add symmetry-breaking clauses.
- **Trusting the answer**: solvers can have bugs. Ask for a **proof** (DRAT format) when "unsatisfiable" must be certain, and check it with an independent checker.
- **Debugging**: when a model is unexpectedly unsatisfiable, find a small core of clauses that conflict.

?? How can you test with a SAT solver that a conclusion follows from some premises?
- Add the premises and the conclusion, and see if it is satisfiable.
- *Add the premises and the negation of the conclusion; if that is unsatisfiable, the conclusion must follow.
- Count the clauses.
- Remove the premises.
>> If no model makes the premises true and the conclusion false, then the conclusion holds in every model of the premises.

## 5
**Landmarks.** Boole (1854) wrote logic as algebra. Cook (1971), and Levin independently, proved satisfiability NP-complete, which began the study of computational hardness ([[complexity]]). The 1990s and 2000s brought CDCL solvers, which made SAT a practical engine for hardware and software verification.

**Mathematics by machine.** Heule, Kullmann and Marek (2016) used a SAT solver to settle a problem from Ronald Graham: whether the whole numbers can be coloured with two colours so that no Pythagorean triple ($a^2 + b^2 = c^2$) is all one colour. They showed it is possible up to 7,824 and impossible at 7,825. The proof was about 200 terabytes, checked by an independent program. Heule and colleagues later settled other puzzles, such as the fifth Schur number, 160 (2017), and Keller's conjecture in dimension 7 (2020, with Brakensiek, Mackey and Narváez).

**Learning and language models.** Selsam and colleagues (2019) trained a neural network, NeuroSAT, to predict satisfiability from the raw formula, and it learned to find solutions on small problems, though it does not compete with CDCL at scale. Ye and colleagues (2023) built SatLM, in which a language model translates a reasoning problem into a logical specification and a solver finishes it, improving on prompting the model to reason alone ([[reasoning]], [[verification]]).

**What is still unknown.**

- Whether there is a fundamentally faster method for hard instances: this is the P versus NP question.
- Why CDCL works so well on real problems, which no theory yet fully explains.
- How to get models to translate everyday problems into clauses without mistakes, since an error in the encoding gives a confident wrong answer.

?? What did Heule, Kullmann and Marek (2016) show with a SAT solver?
- That every number is a Pythagorean triple.
- *That the numbers up to 7,824 can be two-coloured with no all-one-colour Pythagorean triple, but 7,825 cannot.
- That P equals NP.
- That chips never fail.
>> The solver settled a long-open problem, producing a proof around 200 terabytes in size that was independently checked.

@@ first-order
say: First-order logic adds objects, relations and the words "for all" and "there exists" to simple true-or-false logic, which is enough to state most of mathematics and everyday rules precisely.
mixup: "For all" and "there exists" are not interchangeable, and the order matters. "Everyone loves someone" and "someone is loved by everyone" use the same words and mean very different things, and writing them in logic is what makes the difference visible.
real: In 1996 a program called EQP, written by William McCune at Argonne National Laboratory, proved the Robbins conjecture. The conjecture, which dates from the 1930s, asks whether a simple set of three equations is enough to define Boolean algebra, the algebra of true and false. Famous mathematicians, including Alfred Tarski, had tried and failed. The program found a proof in about eight days of computing, and the result was checked and accepted by mathematicians.

## 1
"All students in this class like pizza." "Some student in this class has a cat." These are statements about **things**, not just about whole sentences being true or false. They name kinds of things (students, cats), they talk about relations (likes, has), and they say **how many**: all, or at least one.

Ordinary yes-or-no logic can't say this neatly. It would have to list every student: "Ana likes pizza and Ben likes pizza and..." forever.

**First-order logic** gives you a short way: a symbol for "for every thing", a symbol for "there is some thing", and names for things and relations. With them you can write "every student likes pizza" in a single line, and a machine can check arguments built from such lines. This is the language in which mathematics, and a great deal of everyday knowledge, can be written exactly.

?? What does first-order logic let you say that yes-or-no statements alone can't say easily?
- That something is true.
- *Statements about all things or some things, using relations between objects.
- That something is false.
- That a sentence is short.
>> Quantifiers and relations let one line cover every member of a group.

## 2
**First-order logic** (FOL, also called predicate logic) adds to [[propositional|propositional logic]]:

- **Objects**: constants such as `socrates` and variables such as $x$.
- **Predicates**: properties and relations, such as $\text{Human}(x)$ and $\text{Loves}(x, y)$.
- **Functions**: things built from other things, such as $\text{motherOf}(x)$.
- **Quantifiers**: $\forall x$ ("for all $x$") and $\exists x$ ("there exists an $x$").

Examples:

- "Every human is mortal": $\forall x\, (\text{Human}(x) \to \text{Mortal}(x))$
- "Some student has a cat": $\exists x\, (\text{Student}(x) \land \exists y\, (\text{Cat}(y) \land \text{Owns}(x, y)))$

A typical beginner's rule: after $\forall$, use $\to$; after $\exists$, use $\land$.

**Why it matters.** FOL is the standard language for exact knowledge. Mathematics is built on it; knowledge bases ([[facts]]), database queries and software specifications are cousins of it ([[logic]]).

**Where you meet it.** Theorem provers and verification tools, the logic behind SQL's queries and database constraints, and knowledge-engineering projects ([[theorem-proving]], [[knowledge-engineering]]).

**What it is not.** It has no numbers by itself, no probability, and no way to say "most". It cannot talk about properties of properties (that needs higher-order logic).

**How to think about it.** FOL is the sweet spot between what you can say and what a machine can still check. It is rich enough to express nearly everything in [[categories]] and [[events-time]], and its inference ([[chaining]], resolution) is sound and complete: anything that follows can, in principle, be proved. The price: it is only semi-decidable. [[propositional|Propositional logic]] sits beneath it, and [[knowledge-engineering]] sits on top of it.

?? Why does the order of quantifiers matter?
- It does not.
- *"For every person there is someone they love" and "there is someone whom every person loves" are different claims.
- Because $\exists$ must come first.
- It only matters in Latin.
>> Swapping $\forall$ and $\exists$ changes who depends on whom.

## 3
**Same words, different meanings.** A tiny world with three people: Ann, Bo, Cy. Who loves whom: Ann loves Bo, Bo loves Cy, Cy loves Ann.

- (1) $\forall x\, \exists y\, \text{Loves}(x, y)$: "everyone loves someone". Check each person: Ann loves Bo, Bo loves Cy, Cy loves Ann. **True.**
- (2) $\exists y\, \forall x\, \text{Loves}(x, y)$: "someone is loved by everyone". Try each $y$: Bo is loved by Ann only; Cy by Bo only; Ann by Cy only. **False.**

(2) implies (1), but (1) does not imply (2). This is a classic place to go wrong.

**A proof by resolution.** Show that Socrates is mortal from: all humans are mortal, and Socrates is human. To prove a conclusion, assume it is false and look for a contradiction.

1. Clause A: $\lnot\text{Human}(x) \lor \text{Mortal}(x)$ (the rule in clause form).
2. Clause B: $\text{Human}(\text{socrates})$.
3. Clause C: $\lnot\text{Mortal}(\text{socrates})$ (the assumption that he is not mortal).

Resolve A with B by **unifying** $x$ with `socrates`: the $\text{Human}$ literals cancel, leaving $\text{Mortal}(\text{socrates})$. Resolve that with C: they cancel completely, leaving the **empty clause**, a contradiction. So the assumption was impossible and Socrates is mortal.

**Unification** is the matching step. $\text{Parent}(x, \text{bob})$ and $\text{Parent}(\text{alice}, y)$ can be made identical by choosing $x = \text{alice}$ and $y = \text{bob}$.

?? In the three-person world, why is "someone is loved by everyone" false?
- Nobody loves anyone.
- *Each person is loved by only one other person, so no single person is loved by all.
- Ann loves everybody.
- The world has too few people.
>> Checking each possible "someone" shows that none is loved by all three.

## 4
```python
from z3 import *

Obj = DeclareSort("Obj")
Human = Function("Human", Obj, BoolSort())
Mortal = Function("Mortal", Obj, BoolSort())
x, socrates = Const("x", Obj), Const("socrates", Obj)

s = Solver()
s.add(ForAll([x], Implies(Human(x), Mortal(x))))     # all humans are mortal
s.add(Human(socrates))                                # Socrates is human
s.add(Not(Mortal(socrates)))                          # assume the opposite
print(s.check())                                      # unsat: so Socrates must be mortal
```

**How provers work.**

- **Clausal form**: remove quantifiers by Skolemisation (replace "there exists a $y$" with a named witness) and write everything as clauses.
- **Resolution and superposition** (Robinson, 1965; Bachmair and Ganzinger, 1994 for equality), with strong **redundancy** pruning.
- **Strategies**: give-clause loops, term indexing, orderings that limit which inferences are allowed.
- **Model finders** such as Mace4 search for a small world where the statements are true, giving a **counterexample** when a claim is false.

| Tool | Kind |
|---|---|
| Vampire, E, Prover9 | automated first-order provers; compete yearly at CASC |
| Z3, cvc5 | SMT solvers: first-order reasoning plus numbers, arrays and strings |
| Isabelle, Coq (Rocq), Lean | proof assistants: a human or model guides, the machine checks |
| TPTP | the standard library of test problems |

**Limits and failure modes.**

- **Semi-decidable** (Church and Turing, 1936): if a conclusion follows, a prover can eventually show it; if not, it may run forever. Always set time limits.
- **Quantifier explosion**: universally quantified facts can produce huge numbers of instances. SMT solvers use "triggers" to control this, and bad triggers cause timeouts or `unknown`.
- **Axioms that are too strong or too weak**: a contradictory axiom set proves everything; a weak one proves nothing. Test with model finders and with conclusions you know are false.
- **Debugging**: ask for an unsatisfiable core (the few statements actually used) or a proof; it will show which assumption did the work.

?? What does a model finder such as Mace4 produce?
- A proof of every claim.
- *A small world in which the statements are true, which can serve as a counterexample to a false claim.
- A faster prover.
- A list of quantifiers.
>> Finding a world where the premises hold and the conclusion fails shows that the claim does not follow.

## 5
**Foundations.** Frege (1879) introduced quantifiers. Gödel (1929) proved first-order logic complete, so every valid statement has a proof. Church and Turing (1936) showed there is no general procedure to decide which statements are valid. Robinson (1965) introduced resolution, making machine proofs practical. The 1996 proof of the Robbins conjecture by McCune's EQP showed that a prover could solve a question that human experts had failed on for sixty years.

**Learning to prove.** Polu and Sutskever (2020) trained a language model, GPT-f, to propose proof steps in the Metamath system. Jiang and colleagues (2022) proposed "Draft, Sketch, and Prove": a model writes an informal proof, turns it into a formal outline, and automatic provers fill the gaps in Isabelle. In 2024 DeepMind's AlphaProof worked in the Lean language, where every step is verified, and contributed to a silver-medal-level performance at the International Mathematical Olympiad ([[verification]]).

**From words to logic.** Autoformalisation turns everyday statements into formal ones. Wu and colleagues (2022) showed that large language models can translate competition-level mathematics into formal form, imperfectly. Han and colleagues (2022) built FOLIO, a reasoning benchmark in natural language with first-order logic annotations, on which models find the logic hard. Pan and colleagues (2023) had models translate problems to logic and let a solver reason (Logic-LM).

**What is still unknown.**

- How to check that a formal statement means what the original text meant: a flawless proof of the wrong statement is worthless.
- How to choose, from millions of known facts, the few that a proof needs (premise selection).
- Whether models can learn to conduct long, reliable proofs without an external checker, or will always need one ([[reasoning]]).

?? What is the main risk in autoformalisation, turning everyday statements into logic?
- It makes the logic too fast.
- *The formal statement might not mean what the original said, so a correct proof proves the wrong thing.
- Logic cannot represent words.
- Provers cannot read it.
>> A proof checker verifies the proof, not the translation.

@@ categories
say: Categories organise knowledge into kinds and parts: a penguin is a kind of bird, and a wheel is part of a car, and a machine can use these links to draw conclusions.
mixup: "Is a kind of" and "is part of" are different links, and so are "is an example of" and "is a kind of". Rex is an example of Dog, Dog is a kind of Mammal, and a leg is part of a dog but is not a kind of dog. Confusing them leads to silly conclusions, such as a wheel being a car.
real: ImageNet, the image collection that helped set off the deep learning boom in the early 2010s, was organised using the category tree of WordNet, a hand-built English vocabulary begun in the 1980s at Princeton University by George Miller and colleagues, in which words are grouped into sets of synonyms and linked by "is a kind of". The ImageNet team (Deng and colleagues, 2009) attached millions of photos to thousands of those categories, so that "golden retriever" sits below "dog", "canine" and "animal".

## 1
Think of a library. Books are on shelves, shelves are in sections, sections are in rooms. "Poetry" is inside "Literature". A single book is an example of poetry. And the spine of a book is part of that book.

Those three kinds of links are different. **Is a kind of**: a poem is a kind of writing. **Is an example of**: this book is an example of poetry. **Is part of**: the spine is part of the book.

Machines use the same structure to organise knowledge. Say "a penguin is a kind of bird" and "birds have wings", and the machine can work out that penguins have wings without being told. Say "a wheel is part of a car" and "a car is part of a fleet", and it can work out that the wheel is part of the fleet.

Sorting the world into **categories** and **parts** is one of the oldest ways to organise knowledge, and it is how many computer systems make sense of it too.

?? Which of these is a "part of" link rather than a "kind of" link?
- A penguin is a bird.
- *A wheel is part of a car.
- A poem is a kind of writing.
- A dog is a mammal.
>> Parts are pieces of a thing; kinds are types of it.

## 2
A **category** (or class) is a group of things that share something. Three links organise them:

- **Instance of**: `Rex` is an instance of `Dog` (a single thing and its class).
- **Subclass of**: `Dog` is a subclass of `Mammal` (every dog is a mammal).
- **Part of**: `Wheel` is part of `Car`.

Two properties make them useful:

- **Inheritance**: whatever is true of all members of a category is true of its subclasses and their members. Mammals are warm-blooded, so dogs are, so Rex is.
- **Transitivity**: kinds chain upwards ($\text{Poodle} \sqsubseteq \text{Dog} \sqsubseteq \text{Mammal}$ gives $\text{Poodle} \sqsubseteq \text{Mammal}$), and so do parts (a spoke is part of a wheel, which is part of a car, so a spoke is part of a car).

Written in [[first-order|first-order logic]]: $\forall x\, (\text{Dog}(x) \to \text{Mammal}(x))$, or as a set of "member" and "subset" statements.

**Where you meet it.** Product catalogues, library systems, medical codes, file folders, and vocabularies such as WordNet. Organised carefully and shared, a category system becomes an [[ontologies|ontology]].

**What it is not.** It is not always tidy. Real categories overlap (a person can be both a student and a parent), have fuzzy edges (is a tomato a fruit?), and may have exceptions (penguins don't fly: [[default-reasoning]]).

**How to think about it.** Categories are how a knowledge base [[facts|stores]] general knowledge once, so that it applies to many things. The design questions are: what is the hierarchy, can something belong to several categories, and what happens to properties with exceptions? Mixed-up links are the main source of errors. Categories connect to [[first-order]] (the language), [[ontologies]] (the organised, shared version) and [[embedding|embeddings]] (a learned alternative).

?? What does inheritance let a system do?
- Copy files.
- *Use what is true of a whole category to conclude things about its sub-categories and members.
- Delete categories.
- Count how many categories there are.
>> A fact stated once about "mammals" applies to every dog, cat and whale.

## 3
**A small hierarchy.**

- Penguin is a kind of Bird; Bird is a kind of Animal.
- Pingu is an instance of Penguin.
- Bird has the property: has wings. Animal has the property: needs food.

**What follows.**

1. Pingu is an instance of Penguin, and Penguin is a kind of Bird: so Pingu is a **Bird**.
2. Bird is a kind of Animal: so Pingu is an **Animal**.
3. Pingu inherits "has wings" from Bird and "needs food" from Animal.

**Parts follow different rules.** Wheel is part of Car. Spoke is part of Wheel. So Spoke is part of Car (parts are transitive). But Wheel is **not** a kind of Car. Mixing the links would make a spoke a car.

| Link | Example | Transitive? | Inherits properties? |
|---|---|---|---|
| Instance of | Rex is a Dog | not chained as such | yes: Rex has the dog properties |
| Subclass of | Dog is a Mammal | yes | yes |
| Part of | Wheel is part of Car | yes | no (a wheel is not warm-blooded because the dog is) |

**Overlapping categories.** A person who is both a Student and a Parent belongs to two categories at once. Two categories can be **disjoint** (nothing is both a Cat and a Dog) or **overlapping**. You need to say which.

**Counting things versus stuff.** "Cat" is a **count** category (you can count cats). "Water" is a **mass** category: any part of water is still water, and you cannot count "a water". Knowledge bases must treat these differently.

**Exceptions.** Birds fly, but Pingu is a Bird and doesn't. Inheritance alone would say he flies. The fix is a default that can be overridden by the more specific category ([[default-reasoning]]).

?? Why is a wheel not a kind of car, even though the wheel is part of a car?
- Because wheels are round.
- *"Part of" and "kind of" are different relations: a wheel does not have the properties of a car.
- Because cars have four wheels.
- Because wheels are cheaper.
>> A part is a piece of a whole, while a subclass has all the properties of its parent class.

## 4
```python
parents = {"penguin": ["bird"], "bird": ["animal"], "bat": ["mammal", "flyer"],
           "mammal": ["animal"], "flyer": [], "animal": []}
instance_of = {"pingu": "penguin"}

def ancestors(cls):
    seen, stack = set(), [cls]
    while stack:
        for p in parents.get(stack.pop(), []):
            if p not in seen:
                seen.add(p); stack.append(p)
    return seen

print(ancestors("penguin"))                          # {'bird', 'animal'}
print({instance_of["pingu"]} | ancestors("penguin")) # every category Pingu belongs to
```

With real data, WordNet gives a ready-made hierarchy:

```python
from nltk.corpus import wordnet as wn      # first run: nltk.download("wordnet")
dog = wn.synset("dog.n.01")
print([s.name() for s in dog.hypernyms()])           # the kinds that dog is directly a member of
print([s.name() for s in dog.part_meronyms()])       # the parts WordNet records for a dog
```

**Design points.**

- **Allow several parents** (a bat is a mammal and a flyer), which gives a graph, not a tree. Watch for loops.
- **Separate kinds from parts**, and instances from classes.
- **Use clear tests for membership.** "Is this really a kind of that?" Ask whether every member of the child is a member of the parent.
- **Depth and granularity**: too coarse and categories say little; too fine and nobody can use them. Choose a "basic level", such as "dog", that people use naturally (Rosch, 1975).
- **Stability**: categories change as fields change; version them.

**Failure modes.**

- **Conflating link types**, as above.
- **Is-a overload**: using "is a" for everything (a person "is a" doctor) instead of roles.
- **Single-parent trees** that cannot represent real things.
- **Hidden exceptions**: a rule such as "all birds fly" false for penguins, ostriches and kiwis. Test inherited properties on known cases.

?? Why do designers often allow a category to have several parents?
- To make the database larger.
- *Real things belong to several kinds at once, such as a bat being both a mammal and a flyer.
- Because trees are illegal.
- To avoid transitivity.
>> A single-parent tree cannot capture overlapping kinds.

## 5
**Where categories come from.** Philosophers and psychologists disagree about whether categories have strict definitions. Rosch (1975) found that people judge some members as better examples than others (a robin is a more typical bird than a penguin), which suggests categories have centres and fuzzy edges rather than sharp boundaries.

**Learned categories.** Deep networks learn categories from data without being given a hierarchy. Nickel and Kiela (2017) showed that placing items in a curved, hyperbolic space (Poincaré embeddings) lets a small number of dimensions capture tree-like hierarchies far better than ordinary flat spaces. Park and colleagues (2024) studied how language models represent categories, and found that related concepts, and their hierarchy, are laid out in the model's internal geometry in a structured way: a hint that something like a category tree can be found inside a trained network ([[embedding]], [[word-vectors]]). ImageNet showed how much an explicit category tree helped to train vision systems, and the hierarchy is still used to measure how serious a classification error is: calling a dog a cat is a smaller mistake than calling it a car ([[vision]]).

**Using models to build categories.** Language models are used to sort huge collections, such as product listings and research papers, into categories automatically, and to propose new categories, with people checking the results ([[knowledge-engineering]]).

**What is still unknown.**

- How to learn a category structure that matches human understanding and can be inspected and corrected.
- How to combine hard, logical categories with soft, graded ones.
- How categories differ between languages and cultures, and how to build systems that respect that.

?? What did Rosch (1975) find about categories?
- They all have exact definitions.
- *People judge some members as more typical than others, suggesting fuzzy edges rather than sharp boundaries.
- They cannot be learned.
- Birds are not animals.
>> A robin is a better example of "bird" than a penguin, even though both belong.

@@ events-time
say: To reason about change, a system represents what happens, when it happens, how long it lasts and how events relate in time, and what each event changes.
mixup: A day is not always 24 hours, and "before" is not the only way two events can relate. Events can overlap, meet end to end, or sit inside one another, and calendar time has quirks, such as time zones and clock changes, that cause real bugs.
real: In 1983 the computer scientist James Allen, at the University of Rochester, published a way to reason about time that did not need exact clock times. He showed that there are exactly thirteen ways two intervals of time can relate, such as one meeting the other, overlapping it or lying inside it, and built a method to combine them: if A is before B and B is before C, then A is before C. Scheduling and planning systems still use his thirteen relations.

## 1
Say you have these plans for Saturday: breakfast, a football match, and lunch. You know breakfast comes before the match. The match overlaps with a phone call from your gran. The call ends exactly when lunch starts.

You never mention a single clock time, yet you can answer questions: "Is lunch after breakfast?" Yes. "Could I take the call while at lunch?" No. You are reasoning about **events**, things that happen, and about **time**, how they are ordered, how long they last, and what they change.

A machine that plans a trip, books a meeting, follows a news story or checks a patient's history needs the same skill. It must know that "after the operation" comes later than "before the operation", that some events last a while and some are instant, and that an event can **change** the world: before it, the light is off; after it, the light is on.

?? What can you work out without knowing any clock times?
- Nothing.
- *How events are ordered and overlap, such as that lunch comes after breakfast.
- The exact length of each event.
- The weather.
>> Many questions only need the order and overlap of events, not clock times.

## 2
To represent events and time, a system needs three pieces ([[first-order]]):

- **Events** (things that happen) and **intervals** (stretches of time they occupy), or instants.
- **Relations between intervals.** Allen's thirteen: *before*, *meets*, *overlaps*, *starts*, *during*, *finishes*, each with its mirror image (*after*, *met-by*, *overlapped-by*, *started-by*, *contains*, *finished-by*), plus *equals*.
- **Change**: a way to say what an event does. **Fluents** are facts that can change over time, such as `LightOn`. Events **initiate** or **terminate** fluents, and a fluent holds from the moment it is initiated until something terminates it (the event calculus).

**The frame problem.** When an event happens, almost nothing else changes (switching on a light does not move the sofa). Listing everything that stays the same is endless; the event calculus and related methods avoid it by letting things persist unless an event changes them. McCarthy and Hayes named the problem in 1969.

**Where you meet it.** Calendars and scheduling, news and clinical timelines, logistics, legal contracts, fault logs, and any assistant that works through a task over time.

**What it is not.** It is not a clock. Clock time is a way of naming moments; reasoning about events can use order and overlap without it. And it is not [[time-models|probabilistic tracking over time]], which asks how likely different histories are.

**How to think about it.** Time adds a dimension to every fact: not "the light is on" but "the light is on **from** 5 **until** 9". Events and fluents are the vocabulary; the thirteen relations are the grammar. It builds on [[first-order]], feeds [[time-models]] and [[classical-planning]] (actions take time and change the state), and is needed by any [[agent]] that does long tasks.

?? What is a fluent?
- A very fast event.
- *A fact that can change over time, such as "the light is on".
- A kind of clock.
- A type of interval.
>> Events start and stop fluents, and a fluent holds in between.

## 3
**Meetings by hand.** Four events, as intervals of the morning:

- M1: 9:00 to 10:00
- M2: 9:30 to 11:00
- M3: 10:00 to 10:30
- M4: 9:15 to 9:45

| Pair | Relation | Why |
|---|---|---|
| M1 and M2 | M1 *overlaps* M2 | M1 starts first and ends while M2 is on |
| M1 and M3 | M1 *meets* M3 | M1 ends exactly when M3 starts |
| M4 and M1 | M4 is *during* M1 | M4 starts after M1 starts and ends before it ends |
| M3 and M2 | M3 is *during* M2 | 10:00 to 10:30 sits inside 9:30 to 11:00 |
| M4 and M2 | M4 *overlaps* M2 | 9:15 to 9:45 starts earlier and ends inside |

**Combining relations.** If M1 is before M5 and M5 is before M6, then M1 is before M6. Allen's method keeps a table of what follows from each pair, so a system can deduce orderings it was never told.

**A fluent.** `LightOn` is initiated by "switch on" and terminated by "switch off". Events: switch on at 5, switch off at 9. Is the light on at 7? The switch-on at 5 started it, and nothing terminated it before 7: **yes**. At 10? The switch-off at 9 ended it: **no**.

**A calendar trap.** Does "plus one day" always mean 24 hours? In New York, clocks moved forward on 8 March 2026. Noon on 7 March to noon on 8 March is only **23 hours** apart. A system that adds 86,400 seconds will land an hour off.

?? Why is M3 (10:00 to 10:30) *during* M2 (9:30 to 11:00)?
- It is shorter.
- *It starts after M2 starts and ends before M2 ends, so it sits wholly inside it.
- It happens before M2.
- It meets M2.
>> "During" means starting later and ending earlier than the other interval.

## 4
```python
def allen(a, b):
    s1, e1 = a; s2, e2 = b
    if e1 < s2: return "before"
    if e2 < s1: return "after"
    if e1 == s2: return "meets"
    if e2 == s1: return "met-by"
    if s1 == s2 and e1 == e2: return "equals"
    if s1 == s2: return "starts" if e1 < e2 else "started-by"
    if e1 == e2: return "finishes" if s1 > s2 else "finished-by"
    if s1 > s2 and e1 < e2: return "during"
    if s1 < s2 and e1 > e2: return "contains"
    return "overlaps" if s1 < s2 else "overlapped-by"

print(allen((9.0, 10.0), (9.5, 11.0)))     # overlaps
print(allen((10.0, 10.5), (9.5, 11.0)))    # during
```

**The calendar trap in code.**

```python
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

ny, utc = ZoneInfo("America/New_York"), ZoneInfo("UTC")
a = datetime(2026, 3, 7, 12, 0, tzinfo=ny)
b = a + timedelta(days=1)                       # noon the next day, on the wall clock
print(b.astimezone(utc) - a.astimezone(utc))    # 23:00:00
```

**Practical rules.**

- **Store instants in UTC** (ISO 8601 with an offset); convert to local time only to display.
- **Keep the zone name** (such as `America/New_York`) for future events: the offset may change if the rules do.
- **Distinguish instants, durations and calendar periods.** "In 24 hours" and "tomorrow at the same time" differ.
- **Bitemporal data** keeps two times: when a fact was true in the world, and when the system learned it. This lets you answer "what did we know on 1 March?" SQL:2011 added support for temporal tables.
- **Text**: the ISO-TimeML standard and the TimeBank corpus (Pustejovsky and colleagues, 2003) define how to mark events, times and their relations in documents.

**Failure modes.**

- Daylight-saving gaps (a time that doesn't exist) and overlaps (a time that happens twice).
- Leap years and leap seconds, month-end arithmetic ("one month after 31 January").
- Mixing local and UTC times in one comparison.
- Relative expressions ("next Friday") whose meaning depends on the writer's date and place.
- **Debugging**: log instants in UTC with their zone, and test around transition days.

?? Why should future appointments store the zone name, such as "Europe/London", not only an offset?
- Names are shorter.
- *The offset for that place may change because of daylight-saving or rule changes before the appointment arrives.
- Offsets are illegal.
- Zone names are easier to type.
>> The zone name lets the system recompute the correct offset when the date comes.

## 5
**Foundations.** McCarthy and Hayes (1969) introduced the situation calculus and named the frame problem. Kowalski and Sergot (1986) proposed the event calculus. Allen (1983) gave the interval algebra, and Vilain and Kautz (1986) showed that reasoning with arbitrary combinations of its relations is computationally hard, which led to restricted forms that scale.

**Time in language models.** Models are trained on text up to a cut-off date and tend to treat that date as "now". Lazaridou and colleagues (2021) showed that language models perform worse on text from after their training period, and that the gap grows. Dhingra and colleagues (2022) proposed training models with time stamps so that they can answer "as of" questions about facts that change. Zhou and colleagues (2019) built a benchmark of temporal common sense, such as how long things usually take and how often they happen, and found that models struggled. Fatemi and colleagues (2024) built Test of Time, a set of synthetic and real questions that isolate temporal reasoning (order, duration, arithmetic) from other skills, to show where models fail.

**Agents.** An agent working for hours must keep track of what it has done, what is pending, what is due and what is stale. These are event-and-time questions ([[agent]], [[memory]]).

**What is still unknown.**

- How to give models a reliable sense of "now", and of which of their facts have expired.
- How to combine exact interval reasoning with fuzzy language ("a few days", "soon").
- How to represent long, overlapping, partly-known histories, such as a patient's record, so a model can query them correctly.

?? What did Lazaridou and colleagues (2021) show about language models and time?
- Models improve on newer text.
- *Models do worse on text from after their training period, and the gap widens over time.
- Time does not matter to models.
- Models always know today's date.
>> Frozen knowledge becomes stale as the world moves on.

@@ default-reasoning
say: Default reasoning draws sensible conclusions when information is missing, such as "birds fly", and withdraws them when new facts arrive, such as "this one is a penguin".
mixup: Defaults are not the same as probabilities, and they are not the same as sloppy rules. Ordinary logic only ever adds conclusions as facts arrive; default reasoning has to be able to take one back, which is why it needs its own treatment.
real: In 1980 the journal Artificial Intelligence devoted a special issue to the problem of reasoning that can be revised. It carried three founding papers: Raymond Reiter's "A logic for default reasoning", John McCarthy's circumscription, and Drew McDermott and Jon Doyle's non-monotonic logic. Each tried to capture the way people jump to sensible conclusions, such as "Tweety is a bird, so Tweety flies", and drop them when they learn more.

## 1
Someone tells you "I bought a bird." What do you picture? Probably something that flies. You haven't been told it flies. You assumed it, because birds usually do.

Then they add: "It's a penguin." At once you take back the assumption. The new fact didn't contradict anything you were *told*; it overruled something you *assumed*.

People reason like this all the time. We fill gaps with sensible guesses, "a car has a driver", "shops are open on weekdays", "the plane arrives on time", and we throw the guess out as soon as better information appears. Without this habit, we'd be paralysed, waiting for every detail.

**Default reasoning** teaches a machine to do the same: assume the usual, unless told otherwise.

?? When you learn "it's a penguin", what happens to your assumption that the bird flies?
- It becomes stronger.
- *You withdraw it, because the new fact overrules the default.
- Nothing, the old assumption stays.
- You forget the word "bird".
>> A default is a guess that stays only as long as nothing contradicts it.

## 2
Ordinary logic is **monotonic**: if a conclusion follows from some facts, it still follows when you add more facts ([[logic]]). Real reasoning isn't. **Default reasoning** is **non-monotonic**: conclusions can be withdrawn when new facts arrive.

**A default rule** has the form "if P is known, and it is consistent to assume Q, then conclude Q". Reiter (1980) wrote it as

$$\frac{\text{Bird}(x) : \text{Flies}(x)}{\text{Flies}(x)}$$

meaning: if $x$ is a bird, and it is consistent to assume $x$ flies, conclude that $x$ flies.

**Ways to do it.**

- **Defaults with exceptions**: the common method in practice: "Bird(x) and not abnormal(x) implies Flies(x)", with a rule listing what counts as abnormal.
- **Negation as failure**: "not P" is true if P cannot be proved. This is how Prolog and answer-set programs work ([[rules]]).
- **Circumscription** (McCarthy): assume as few abnormal things as the facts allow.
- **Priorities**: when two defaults clash, prefer the more specific one (penguins before birds) or the one with higher priority.

**Where you meet it.** Business rules with exceptions ("standard price unless a discount applies"), legal rules ("the burden is on X unless..."), configuration, and common-sense knowledge of any kind ([[categories]], [[rule-engines]]).

**What it is not.** It is not probability: a default doesn't say "95% of birds fly", it says "assume flying unless there's a reason not to". Probability can measure how often defaults fail ([[bayes-nets]]), but defaults are a way to reason when you can't or don't want to put numbers on it.

**How to think about it.** Defaults make a rule base **short**: write the general rule once and list the exceptions, rather than spelling out every case. The cost is that conclusions are provisional. It builds on [[logic]], uses [[categories]] (the specific category beats the general one), and is a problem for both rule systems and language models.

?? Why is ordinary logic called "monotonic"?
- It only deals with numbers.
- *Adding more facts never removes a conclusion already drawn.
- It moves in one direction in time.
- It uses one rule only.
>> Defaults need the opposite: new facts must be allowed to retract conclusions.

## 3
**Tweety and Pingu.** Rule: a bird flies unless it is abnormal. A penguin is a bird and is abnormal (for flying).

| Facts known | Conclusion about flying |
|---|---|
| Tweety is a bird | Tweety flies (nothing says he is abnormal) |
| Tweety is a bird; Tweety is a penguin | Tweety **does not** fly (penguin makes him abnormal, so the default is blocked) |
| Robin is a bird | Robin flies |

The second row takes back what the first row concluded. The facts grew, and the conclusions shrank.

**When defaults clash: the Nixon diamond.** Two defaults: Quakers are normally pacifists; Republicans are normally not pacifists. Nixon is a Quaker and a Republican. Now the two defaults pull opposite ways, and neither is more specific.

- **Sceptical reasoning**: conclude only what holds however the clash is settled. Here: nothing about Nixon's pacifism.
- **Credulous reasoning**: pick one consistent way to settle it. Two possible worlds ("extensions"): in one Nixon is a pacifist, in the other he is not.

A sensible system reports the conflict instead of choosing silently.

**Specificity breaks some ties.** "Penguins don't fly" is more specific than "birds fly", so it wins: no clash. A rule base can also use explicit priorities, such as "company rules beat regional defaults".

**How much shorter?** To state "birds fly" without defaults for 10,000 bird species with 12 exceptions, you'd list 9,988 separate rules. With a default you write one rule and 12 exceptions.

?? Why does the conclusion "Tweety flies" disappear when we learn Tweety is a penguin?
- The rule was wrong.
- *Being a penguin makes Tweety an exception, so the default that birds fly no longer applies.
- Tweety is no longer a bird.
- Penguins cannot be birds.
>> The new fact blocks the default; nothing needed to be deleted from the knowledge base.

## 4
Answer set programming (ASP), run with the `clingo` solver, handles defaults naturally:

```
% facts
bird(tweety).  bird(robin).  penguin(pingu).
% a penguin is a bird, and an abnormal one for flying
bird(X) :- penguin(X).
ab(X)   :- penguin(X).
% default: birds fly unless abnormal
flies(X) :- bird(X), not ab(X).
```

Running `clingo` on this gives one answer set containing `flies(tweety)` and `flies(robin)`, and not `flies(pingu)`. Add the fact `penguin(tweety).` and `flies(tweety)` disappears from the answer. That is non-monotonic behaviour.

**What "not" means here.** `not ab(X)` is **negation as failure**: true when `ab(X)` cannot be derived from the program. It differs from classical "not": it means "no evidence of abnormality", which is what a default needs. Gelfond and Lifschitz (1988) gave this its meaning, called stable-model semantics.

**Other approaches.**

| Approach | Idea | Used in |
|---|---|---|
| Answer set programming | stable models of programs with `not` | planning, configuration, scheduling |
| Prolog | negation as failure, backward reasoning | rule prototypes |
| Defeasible logic | rules with priorities and "defeaters" | legal and policy reasoning |
| Argumentation (Dung, 1995) | arguments attack each other; accepted ones survive | explainable decisions |
| Business rules engines | priority ordering ("salience") | production systems ([[rule-engines]]) |

**Failure modes.**

- **Unintended exceptions**: forgetting to list one gives wrong conclusions. Test with unusual cases.
- **Priority wars**: as rules multiply, nobody knows which wins. Keep an explicit, documented ordering.
- **Closed-world surprises**: "not provable" is read as "false". With incomplete data this can be badly wrong ([[facts]]).
- **Several answer sets**: a program may have many equally valid answers, or none. Decide whether you want cautious or brave consequences.
- **Debugging**: explain why a default fired or didn't ("which exception blocked it?"), and test with removal of facts to see conclusions move.

?? What does `not ab(X)` mean in the program?
- X is certainly normal.
- *Nothing derives that X is abnormal, so the default may be applied.
- X does not exist.
- ab(X) is false in every possible world.
>> Negation as failure means "cannot be proved", which is the right test for "no known exception".

## 5
**Foundations.** The three 1980 papers (Reiter; McCarthy; McDermott and Doyle) began the field of non-monotonic reasoning. Gelfond and Lifschitz (1988) gave the stable-model semantics behind answer set programming. Kraus, Lehmann and Magidor (1990) studied what consequence relations default reasoning should satisfy. Dung (1995) showed how many non-monotonic systems can be seen as argumentation.

**Defaults and language models.** People rarely state what is normal, so text under-reports it, and models learn common sense from that text. Rudinger and colleagues (2020) built a benchmark of defeasible inference: given a premise and a hypothesis that is probably true, a model must say whether a new piece of information strengthens or weakens it. Sap and colleagues (2019) built ATOMIC, a large collection of if-then knowledge about everyday events with their usual causes and effects, to give models such defaults. Language models handle many common exceptions well, but can be inconsistent when wording changes, and can overgeneralise a default or ignore a stated exception.

**Practical impact.** Handling exceptions well matters for law, medicine and policy, where "usually" is everywhere and mistakes are costly. Mixed systems have a model propose defaults and exceptions while an explicit rule layer applies them consistently ([[verification]]).

**What is still unknown.**

- How to learn defaults and their exceptions from data, and keep them consistent as new cases arrive.
- How to combine the all-or-nothing style of defaults with the graded style of probability in one framework ([[uncertainty]]).
- How to make language models reliably notice when an exception applies, and say so, rather than quietly applying the general rule.

?? What did Rudinger and colleagues (2020) build?
- A new programming language.
- *A benchmark of defeasible inference: whether new information strengthens or weakens a likely conclusion.
- A faster solver.
- A dictionary of birds.
>> It tests whether models can revise conclusions when new facts arrive, which is the core of default reasoning.

@@ hmm
say: A hidden Markov model describes a hidden chain of situations that you cannot see, each producing an observation you can see, and lets you work back from the observations to the most likely hidden story.
mixup: In a hidden Markov model the hidden states are not unknown parameters you fit once; they are a sequence that changes over time. And "hidden" does not mean random: each hidden state follows from the last by fixed chances, and each produces what you see with its own chances.
real: In 1997 Chris Burge and Samuel Karlin, at Stanford, published GENSCAN, a program that finds genes in raw human DNA. It treats the DNA as the visible output of a hidden sequence of regions (gene start, protein-coding stretches, the gaps between them, gene end) and uses a hidden Markov model, in a more general form, to find the most likely labelling. It was widely used to mark up the human genome as it was being read.

## 1
You find an old diary. The writer never mentions the weather. Each day they only note how many ice creams they ate: one, two or three. You'd like to know which days were hot and which were cold.

You can make a good guess. Three ice creams? Probably a hot day. One? Probably cold. And weather sticks: hot days tend to follow hot days, cold days follow cold days. So a single ice cream between two three-ice-cream days is less likely to mean a cold day than if it stood alone.

That is a **hidden Markov model**. There is a hidden story (the weather, day by day) that you can't see. There is a visible trail (the ice creams) that the story produced. And you have two sets of habits: how the weather tends to change, and how the weather tends to change what the writer eats. From the trail, you work out the likely hidden story.

?? What is "hidden" in the diary example?
- The ice cream counts.
- *The weather on each day.
- The writer.
- The diary.
>> The visible trail is the ice cream counts; the weather behind them is what we try to infer.

## 2
A **hidden Markov model** (HMM) has:

- a chain of **hidden states** $X_1, X_2, \dots$ (hot or cold), where each state depends only on the one before ([[markov]]),
- a chain of **observations** $Y_1, Y_2, \dots$, each depending only on the hidden state at that moment,
- three tables: the **start** chances $\pi$, the **transition** chances $A$ (state to state) and the **emission** chances $B$ (state to observation).

It is a [[bayes-nets|Bayesian network]] repeated at every step ([[time-models]]).

**Three standard questions** (Rabiner, 1989):

1. **Evaluation**: how likely is this observation sequence under the model? (the forward algorithm)
2. **Decoding**: what is the most likely hidden sequence? (the Viterbi algorithm)
3. **Learning**: given only observations, what tables fit best? (Baum-Welch, an instance of [[em]])

**Where you meet it.** Early speech recognition, gene finding and protein families, part-of-speech tagging, handwriting and gesture recognition, and activity recognition from sensors.

**What it is not.** It is not a neural network, and the hidden states are not directly given: they are inferred. It also assumes the next state depends only on the current one, which limits what it can model.

**How to think about it.** An HMM is a Markov chain behind a curtain. You see only what comes through the curtain. Everything else follows from two ideas: **compute with the chain by summing over paths** (the forward algorithm sums over all hidden stories, in time proportional to the length, instead of listing them all), and **pick the single best path** (Viterbi). It is the simplest [[time-models|model of reasoning over time]] for discrete states, its smooth, continuous cousin is the [[kalman|Kalman filter]], and in speech it has been replaced, though not forgotten, by neural networks.

?? What does the Viterbi algorithm find?
- The total probability of the observations.
- *The single most likely sequence of hidden states.
- The best learning rate.
- The shortest observation sequence.
>> Decoding picks the best path through the hidden states, given what was seen.

## 3
**Hot and cold days, by hand.** Hidden states: H (hot) and C (cold).

- Start: $P(H) = 0.8$, $P(C) = 0.2$.
- Transitions: H to H 0.7, H to C 0.3; C to H 0.4, C to C 0.6.
- Emissions (ice creams 1, 2, 3): H gives 0.2, 0.4, 0.4; C gives 0.5, 0.4, 0.1.

The diary says: 3, 1, 3.

**Forward algorithm** (adds up every hidden story). Let $\alpha_t$ be the chance of the observations so far, ending in each state.

| Day | Ice creams | $\alpha(H)$ | $\alpha(C)$ |
|---|---|---|---|
| 1 | 3 | $0.8 \times 0.4 = 0.32$ | $0.2 \times 0.1 = 0.02$ |
| 2 | 1 | $(0.32 \times 0.7 + 0.02 \times 0.4) \times 0.2 = 0.0464$ | $(0.32 \times 0.3 + 0.02 \times 0.6) \times 0.5 = 0.054$ |
| 3 | 3 | $(0.0464 \times 0.7 + 0.054 \times 0.4) \times 0.4 = 0.0216$ | $(0.0464 \times 0.3 + 0.054 \times 0.6) \times 0.1 = 0.0046$ |

The chance of seeing 3, 1, 3 is $0.0216 + 0.0046 = 0.0263$. On day 3 the weather is hot with probability $0.0216 / 0.0263 \approx 0.82$.

**Viterbi** (keeps only the best path into each state).

| Day | $\delta(H)$ | $\delta(C)$ |
|---|---|---|
| 1 | 0.32 | 0.02 |
| 2 | $\max(0.32 \times 0.7,\ 0.02 \times 0.4) \times 0.2 = 0.0448$ (from H) | $\max(0.32 \times 0.3,\ 0.02 \times 0.6) \times 0.5 = 0.048$ (from H) |
| 3 | $\max(0.0448 \times 0.7,\ 0.048 \times 0.4) \times 0.4 = 0.0125$ (from H) | $\max(0.0448 \times 0.3,\ 0.048 \times 0.6) \times 0.1 = 0.0029$ (from C) |

The best ending is H on day 3 (0.0125). Following the "from" notes back: H on day 2, H on day 1. The most likely story is **hot, hot, hot**, even though day 2 had only one ice cream, because the weather tends to stay as it is and two hot days either side pull day 2 along. Check: $0.8 \times 0.4 \times 0.7 \times 0.2 \times 0.7 \times 0.4 = 0.0125$.

**Why not list all stories?** With 2 states and $T$ days there are $2^T$ stories. For 100 days that is more than $10^{30}$. The forward and Viterbi methods take about $T \times 2^2$ steps.

?? Why does Viterbi say day 2 was hot, although the writer ate only one ice cream?
- The ice cream count was wrong.
- *Hot days tend to follow hot days, and the surrounding evidence outweighs a single ice cream.
- One ice cream always means hot.
- Day 2 was skipped.
>> The best story is judged as a whole, so neighbours influence each other.

## 4
```python
import numpy as np

pi = np.array([0.8, 0.2])                  # start: H, C
A = np.array([
    [0.7, 0.3],                            # from H
    [0.4, 0.6],                            # from C
])
B = np.array([
    [0.2, 0.4, 0.4],                       # H emits 1, 2, 3 ice creams
    [0.5, 0.4, 0.1],                       # C emits 1, 2, 3 ice creams
])

def viterbi(obs):                          # obs are indices: 0 means 1 ice cream, and so on
    n, k = len(obs), len(pi)
    delta, back = np.zeros((n, k)), np.zeros((n, k), dtype=int)
    delta[0] = np.log(pi) + np.log(B[:, obs[0]])
    for t in range(1, n):
        scores = delta[t - 1][:, None] + np.log(A)       # scores[i, j]: from i to j
        back[t] = scores.argmax(axis=0)
        delta[t] = scores.max(axis=0) + np.log(B[:, obs[t]])
    path = [int(delta[-1].argmax())]
    for t in range(n - 1, 0, -1):
        path.append(int(back[t][path[-1]]))
    return path[::-1]

print(viterbi([2, 0, 2]))                  # [0, 0, 0]: hot, hot, hot
```

Working in logarithms avoids numbers so small they underflow. For learning, `hmmlearn` fits models with Baum-Welch:

```python
from hmmlearn.hmm import CategoricalHMM
model = CategoricalHMM(n_components=2, n_iter=100, random_state=0).fit(X)   # X: observations, shape (n, 1)
states = model.predict(X)               # Viterbi decoding
```

**Practical points.**

- **Choose the number of states** by held-out likelihood or penalised scores (AIC, BIC); more states always fit training data better.
- **Baum-Welch finds a local optimum.** Run it from several random starts, or start from sensible tables.
- **Continuous observations** use Gaussians or mixtures for emissions; classic speech systems used Gaussian mixtures with many states per phoneme.
- **Zero chances**: a transition or emission never seen in training gets probability 0 and wrecks decoding. Smooth with small pseudo-counts.
- **Duration**: an HMM's stay in a state is geometric (it favours short stays). If real durations are not like that (gene regions are long), use a *semi-Markov* or generalised HMM, as GENSCAN does.
- **Debugging**: simulate from your model, then check that decoding recovers the hidden states; and compare with a plain classifier that ignores the order, to see whether the sequence structure is paying for itself.

?? Why do implementations of Viterbi use logarithms?
- Logs are required by the algorithm.
- *Multiplying many small probabilities underflows to zero, while adding logs stays in a safe range.
- It makes the answer different.
- It reduces the number of states.
>> Sums of logs replace products, which avoids numeric underflow on long sequences.

## 5
**History.** Viterbi (1967) introduced his decoding method for communications. Baum and colleagues (around 1970) gave the learning method. Baker (Carnegie Mellon) and Jelinek (IBM) applied HMMs to speech in the 1970s. Rabiner's 1989 tutorial taught the method to a generation. Burge and Karlin (1997) and Eddy's profile HMMs for protein families made them central in biology.

**What replaced them.** Hinton and colleagues (2012) summarised how deep networks replaced the Gaussian mixtures that gave the emission probabilities in speech systems, keeping the HMM structure. Soon after, end-to-end networks trained with connectionist temporal classification (Graves and colleagues, 2006) and later attention-based models such as Whisper (Radford and colleagues, 2022) dropped the explicit hidden chain altogether, learning alignments from data ([[speech]], [[sequence-nets]]).

**Why they still matter.** HMMs are clear, cheap to train on small data, and exactly solvable. They remain tools in biology and in settings where interpretability counts. They are also a theoretical lens: Xie and colleagues (2022) explained in-context learning in language models as implicit Bayesian inference over a hidden concept, using a mixture of HMMs as the model of the training data. Chiu and Rush (2020) showed that scaling HMMs up, with careful design, gives language models that are more competitive than expected, and still easy to inspect. State-space sequence models such as S4 and Mamba revisit linear hidden-state dynamics with learned parameters ([[ssm]]).

**What is still unknown.**

- Whether hidden states learned by large networks can be matched to meaningful, human-readable states, as in an HMM.
- How to combine exact inference with neural flexibility, to get models that are both accurate and checkable.
- How to model long-range structure and varied durations without exploding the number of states.

?? What did Hinton and colleagues (2012) describe for speech recognition?
- Dropping neural networks entirely.
- *Replacing the Gaussian-mixture emission models in HMM systems with deep neural networks.
- Replacing speech with text.
- Making HMMs have no states.
>> The HMM framework stayed, while the part that scores acoustic signals became a deep network.

@@ kalman
say: A Kalman filter tracks a moving thing from noisy measurements by predicting where it should be, then correcting the prediction by an amount that depends on how much each of prediction and measurement can be trusted.
mixup: A Kalman filter is not just a smoother or an average of recent readings. It keeps a model of how the thing moves, and a running estimate of its own uncertainty, which lets it weigh each new reading by how reliable the reading is compared with the prediction.
real: Rudolf Kalman published his method in 1960, as a way to estimate the state of a system from noisy measurements. Soon after, Stanley Schmidt and colleagues at NASA's Ames Research Center saw that it could solve the problem of navigating a spacecraft to the Moon with imperfect tracking data, and a Kalman filter was used in the navigation for the Apollo programme. Versions of it now run inside phones, aircraft, cars and satellite navigation receivers.

## 1
You are walking, and your phone shows a dot for your position. The GPS reading jumps about, a few metres each way. But you know you walk at a steady pace, so your next position can't be far from where you just were plus a step.

So the phone does two things. It **predicts**: "A second ago she was here, walking this fast, so now she should be about there." Then it **checks** the new GPS reading, which says "here". The two disagree a little. It doesn't believe one or the other completely. It takes a position in between.

How far in between? If the prediction has been reliable and the GPS is noisy, trust the prediction. If the phone has just been turned on and knows little, trust the GPS. The **Kalman filter** is the recipe that decides how much to trust each, at every step.

?? Why does the phone not simply show the raw GPS dot?
- GPS is always wrong.
- *Raw readings jump about; combining them with a prediction from how you move gives a smoother, more accurate position.
- It saves battery.
- Raw dots are hard to draw.
>> Two imperfect sources, a prediction and a measurement, beat either one alone.

## 2
A **Kalman filter** keeps a **belief** about a hidden state as a normal (Gaussian) distribution: a best guess $\hat{x}$ (the mean) and an uncertainty $P$ (the variance, or covariance matrix for several variables) ([[gaussian]]). Each step has two parts:

1. **Predict.** Push the belief forward with a model of the motion. The guess moves, and the uncertainty **grows**, because the world adds randomness: $P \leftarrow P + Q$.
2. **Update.** Take a measurement $z$ with noise variance $R$. Compute the **gain** $K = P / (P + R)$, a number between 0 and 1. New guess: $\hat{x} \leftarrow \hat{x} + K\,(z - \hat{x})$. New uncertainty: $P \leftarrow (1 - K)\,P$, which **shrinks**.

The gain is the heart of it. If the measurement is very noisy ($R$ large), $K$ is near 0 and the filter mostly ignores it. If the measurement is precise ($R$ small), $K$ is near 1 and the filter follows it.

**Where you meet it.** GPS and phone motion sensors, aircraft and drones, robots and self-driving cars, spacecraft, radar tracking, and economic and weather data assimilation ([[robotics]]).

**What it is not.** It is not a learned model: you supply the motion and noise models. And it is exact only when motion and measurements are linear and noise is Gaussian; for other cases, variants approximate.

**How to think about it.** The Kalman filter is [[time-models|reasoning over time]] in the case where everything is a bell curve. It is [[bayes|Bayes' theorem]] done exactly in the case where the belief stays Gaussian, so the whole belief fits in two numbers. In that sense it is the continuous cousin of the [[hmm|hidden Markov model]]. Without the maths, the idea is simply: **predict, compare, correct, weighted by trust**.

?? What does the Kalman gain $K$ tell the filter?
- The speed of the object.
- *How much to move the estimate towards the new measurement, based on the relative uncertainty of prediction and measurement.
- The size of the screen.
- How many measurements were missed.
>> A gain near 1 trusts the measurement; a gain near 0 trusts the prediction.

## 3
**A one-dimensional example.** An object moves along a line, about 1 metre per step. Our belief: position 0, uncertainty (variance) $P = 4$. Measurement noise: $R = 1$. Motion noise per step: $Q = 0.5$.

**Step 1: measurement $z = 2$.**

- Gain: $K = 4 / (4 + 1) = 0.8$.
- New guess: $0 + 0.8 \times (2 - 0) = 1.6$.
- New variance: $(1 - 0.8) \times 4 = 0.8$.

The measurement counted for 80% because the prior was much less certain than the sensor.

**Predict the next step.** The object moves about 1 metre: guess $1.6 + 1 = 2.6$; variance $0.8 + 0.5 = 1.3$ (uncertainty grew).

**Step 2: measurement $z = 3.0$.**

- Gain: $K = 1.3 / (1.3 + 1) \approx 0.565$.
- Surprise: $3.0 - 2.6 = 0.4$.
- New guess: $2.6 + 0.565 \times 0.4 \approx 2.83$.
- New variance: $(1 - 0.565) \times 1.3 \approx 0.565$.

Notice the pattern: the variance is now lower than the measurement's own 1, so the filter's estimate is **better than any single reading**. And the gain falls as the filter becomes sure of itself, so it listens less to each new noisy reading.

**If a measurement is missing** (a tunnel blocks GPS), skip the update: the guess still moves, and the variance keeps growing, so the filter honestly reports that it is becoming less sure.

?? In step 1, why did the filter trust the measurement 80%?
- The measurement was larger.
- *The prior uncertainty (4) was much larger than the measurement noise (1), so the gain is 4 / (4 + 1).
- Because gains are always 0.8.
- Because it was the first step.
>> The gain compares how uncertain the filter is with how noisy the sensor is.

## 4
For several variables, such as position and velocity, the same steps use matrices: state $\mathbf{x}$, motion model $F$, measurement model $H$, noise covariances $Q$ and $R$.

$$\text{predict: } \mathbf{x} \leftarrow F\mathbf{x}, \quad P \leftarrow FPF^{\top} + Q$$

$$\text{update: } K = PH^{\top}(HPH^{\top} + R)^{-1}, \quad \mathbf{x} \leftarrow \mathbf{x} + K(\mathbf{z} - H\mathbf{x}), \quad P \leftarrow (I - KH)P$$

```python
import numpy as np

dt = 1.0
F = np.array([
    [1.0, dt],                 # position += velocity * dt
    [0.0, 1.0],                # velocity stays
])
H = np.array([
    [1.0, 0.0],                # we only measure position
])
Q = 0.01 * np.eye(2)
R = np.array([
    [1.0],
])

def step(x, P, z):
    x, P = F @ x, F @ P @ F.T + Q                    # predict
    S = H @ P @ H.T + R                              # innovation covariance
    K = P @ H.T @ np.linalg.inv(S)                   # gain
    x = x + K @ (np.atleast_1d(z) - H @ x)           # update
    P = (np.eye(2) - K @ H) @ P
    return x, P

x, P = np.array([0.0, 1.0]), 10 * np.eye(2)           # vague start
for z in [1.2, 1.9, 3.1, 4.0]:
    x, P = step(x, P, z)
print(x)                                              # estimated position and velocity
```

Notice that the filter estimates **velocity**, which is never measured: it infers it from how position changes.

**Variants and tools.**

| Variant | For | Note |
|---|---|---|
| Extended Kalman filter | mildly nonlinear motion or sensors | linearises with derivatives (Jacobians) |
| Unscented Kalman filter | stronger nonlinearity (Julier and Uhlmann, 1997) | passes sample points through the model |
| Particle filter | arbitrary, multi-peaked beliefs | many samples ([[monte-carlo]]) |
| Smoother (Rauch-Tung-Striebel) | improving past estimates using later data | offline |

Libraries: FilterPy, pykalman, and the filtering code in robotics frameworks.

**Tuning and failure modes.**

- **$Q$ and $R$ are the main knobs.** $R$ comes from sensor specifications or measured noise. $Q$ is harder: too small and the filter stubbornly trusts a wrong model; too large and it follows the noise.
- **Check the innovations** (surprises $z - H\mathbf{x}$): they should look like noise with the variance the filter predicts. If they don't, the model is wrong.
- **Outliers**: a wild reading can drag the estimate; gate readings that are too many standard deviations away.
- **Divergence** from numerical error or model mismatch; use square-root forms or the symmetric update.
- **Non-Gaussian noise or sudden manoeuvres** break the assumptions; use a particle filter or a model that switches modes.

?? What should the "surprises" $z - H\mathbf{x}$ look like in a well-tuned filter?
- Always large.
- *Like random noise with about the variance the filter predicted, showing no pattern.
- Exactly zero.
- Always positive.
>> Patterns in the surprises reveal a wrong motion model or noise setting.

## 5
**History.** Kalman (1960) solved the linear Gaussian case; Kalman and Bucy (1961) the continuous-time version. The filter came to wide use in aerospace in the 1960s and spread to navigation, economics and weather prediction. Julier and Uhlmann's unscented filter (1997) and the particle filters of the 1990s tackled nonlinearity.

**Learning meets filtering.** Hand-written motion and noise models are the weak point. Haarnoja and colleagues (2016) made the filter differentiable, so that a network could learn the noise levels and the measurement processing, trained end to end ("Backprop KF"). Becker and colleagues (2019) built Recurrent Kalman Networks, which perform Kalman-style updates in a learned space. Revach and colleagues (2022) introduced KalmanNet, a small network that learns the gain, so the filter keeps its structure while learning from data when the model is imperfect. Krishnan, Shalit and Sontag's deep Kalman filters (2015) learn the dynamics themselves.

**In self-driving cars and robots.** Modern perception systems pass detections from neural networks, with confidence values, into filters that track objects from frame to frame, since a single frame is unreliable. Good uncertainty from the network, when it is calibrated, makes the filter better ([[calibration]], [[robotics]]).

**What is still unknown.**

- How to get trustworthy uncertainty from learned sensors and models, so that a filter can weigh them correctly.
- How to filter reliably when noise is heavy-tailed or the model changes suddenly.
- How far learned filters generalise beyond the conditions in which they were trained, and how to guarantee they will not fail unsafely.

?? What does KalmanNet (Revach and colleagues, 2022) learn?
- The whole motion model from scratch.
- *The Kalman gain, using a small network, while keeping the filter's predict-and-update structure.
- How to remove measurements.
- A new kind of sensor.
>> It keeps the filter's structure but learns the part that is hardest to specify by hand.

@@ decision-networks
say: A decision network is a Bayesian network with decisions and values added, so it can work out which action has the best expected outcome given what you currently know.
mixup: A decision network does not decide for you in a mysterious way, and it is not the same as a Bayesian network. A Bayesian network only answers "what is likely?". A decision network adds "what can I do?" and "how much do I care?", and so answers "what should I do?".
real: Ronald Howard and James Matheson introduced influence diagrams in the early 1980s as a way for decision analysts to draw a decision problem so that an executive could follow it: boxes for decisions, ovals for uncertain things, diamonds for values. In 1986 Ross Shachter showed how to evaluate them automatically. Decision networks are their descendants, and they are used in medicine, engineering and risk analysis.

## 1
You are about to go out and wonder whether to take an umbrella. Three things matter: whether it will rain (uncertain), what the forecast says (a clue about the rain), and how much you mind being wet or carrying a bag (how you feel about each outcome).

Draw a picture. A circle for the rain. A circle for the forecast, with an arrow from rain to forecast, because rain makes a rain forecast more likely. A square for your choice, take or leave the umbrella, with an arrow from the forecast, because you see it before choosing. And a diamond for how pleased you are, with arrows from your choice and the rain.

That picture is a **decision network**. It shows what you know, what you can choose and what you care about. And a computer can work out from it which choice is best.

?? Which parts of the umbrella picture are choices and which are uncertain?
- The rain is a choice and the umbrella is uncertain.
- *Taking the umbrella is a choice; the rain and the forecast are uncertain.
- Everything is a choice.
- Nothing is uncertain.
>> Squares are what you decide; circles are what you can only estimate.

## 2
A **decision network** (also called an influence diagram) has three kinds of node:

- **Chance nodes** (ovals): uncertain variables, each with a probability table given its parents, just as in a [[bayes-nets|Bayesian network]].
- **Decision nodes** (squares): choices you control. Arrows into a decision node mean "I will know this before I choose".
- **Utility nodes** (diamonds): how much each outcome is worth ([[utility]]), given the nodes pointing at it.

**How it is solved.** For each possible thing you might know when you decide, compute the **expected utility** of each choice, using the network's probabilities to weigh the outcomes, and pick the best. The set of such choices, one for each possible observation, is the **policy**.

$$\text{EU}(a \mid e) = \sum_{x} P(x \mid e, a)\, U(x, a)$$

**What it adds to a Bayesian network.** It can answer "what should I do?", and "is it worth finding out more first?" ([[value-of-information]]): the extra expected utility you get by observing something before you decide.

**Where you meet it.** Medical decisions (test or treat?), engineering and maintenance decisions, risk analysis in business, and systems that must choose actions under uncertainty and explain why.

**What it is not.** It is not a learned black box: the structure and numbers are visible. It is also a one-shot or short-horizon tool; for long chains of decisions over time, see [[mdp|sequential decision processes]].

**How to think about it.** A decision network separates three questions: **what do I believe** (probabilities), **what do I want** (utilities) and **what can I do** (decisions). That keeps each part inspectable and arguable, which is why it is popular where decisions must be explained to others. It is built from [[bayes-nets]] and [[utility]], and it generalises into [[mdp|MDPs]] and [[pomdp|POMDPs]] when choices repeat over time.

?? What do arrows into a decision node mean?
- That the decision causes those variables.
- *That the decision-maker knows those variables' values before choosing.
- That the decision is random.
- That the variables are decisions too.
>> Information arrows show what is observed at the time of the choice.

## 3
**The umbrella decision, with numbers.** Chance of rain: 0.3. Value of each outcome (higher is better):

| Choice | Rain | No rain |
|---|---|---|
| Take umbrella | 80 | 70 |
| Leave it | 0 | 100 |

**Without the forecast:**

- Take: $0.3 \times 80 + 0.7 \times 70 = 24 + 49 = 73$
- Leave: $0.3 \times 0 + 0.7 \times 100 = 70$

Take it, with expected value 73.

**With a forecast.** The forecast says "rain" 80% of the time when it will rain, and 20% of the time when it won't.

- Chance forecast says rain: $0.3 \times 0.8 + 0.7 \times 0.2 = 0.38$.
- If it says rain, chance of actual rain (Bayes): $0.24 / 0.38 \approx 0.63$. Then take: $0.63 \times 80 + 0.37 \times 70 \approx 76.3$; leave: $0.37 \times 100 = 36.8$. **Take.**
- Chance it says no rain: 0.62. Chance of actual rain then: $0.06 / 0.62 \approx 0.10$. Take: $0.10 \times 80 + 0.90 \times 70 \approx 71.0$; leave: $0.90 \times 100 = 90.3$. **Leave.**

The best policy is: take the umbrella if the forecast says rain, leave it otherwise. Its expected value:

$$0.38 \times 76.3 + 0.62 \times 90.3 \approx 85.0$$

**The value of the forecast** is $85.0 - 73 = 12$ points: the most you should pay for it. A forecast that never changed your choice would be worth nothing, however accurate it looked.

?? Why is the forecast worth 12 points?
- Because forecasts are always right.
- *Using it lets you choose differently in different cases, raising expected value from 73 to 85.
- Because it removes the rain.
- Because the umbrella is free.
>> Information is valuable exactly to the extent that it can change your decision for the better.

## 4
```python
P_rain = 0.3
P_say_rain = {True: 0.8, False: 0.2}                       # P(forecast says rain | rain?)
U = {("take", True): 80, ("take", False): 70, ("leave", True): 0, ("leave", False): 100}

def best_policy():
    total, policy = 0.0, {}
    for says_rain in (True, False):
        joint = {r: (P_rain if r else 1 - P_rain) *
                    (P_say_rain[r] if says_rain else 1 - P_say_rain[r]) for r in (True, False)}
        p_forecast = sum(joint.values())
        eu = {a: sum(joint[r] * U[(a, r)] for r in (True, False)) for a in ("take", "leave")}
        action = max(eu, key=eu.get)
        policy[says_rain] = action
        total += eu[action]                                 # already weighted by p_forecast
    return policy, total

print(best_policy())    # ({True: 'take', False: 'leave'}, about 85.0)
```

**Real tools.** GeNIe and Hugin (commercial, graphical), PyAgrum (Python, supports influence diagrams) and Netica.

**Complexity and trade-offs.**

- **The policy can be huge.** A decision that depends on $k$ yes-or-no observations needs a rule for each of $2^k$ combinations. Real networks quickly outgrow this.
- **No-forgetting assumption**: classic influence diagrams assume you remember everything seen at earlier decisions, which blows up the size. **Limited-memory influence diagrams** (LIMIDs; Lauritzen and Nilsson, 2001) let you say what is remembered, making large problems solvable approximately.
- **Utilities need care.** Elicit them, check them for consistency, and run a **sensitivity analysis**: vary a probability or a value and see where the best choice flips. A decision that flips with tiny changes is a decision to look at more closely.

**Failure modes.**

- **Wrong structure**: a missing arrow gives a confident wrong recommendation, such as treating a test result as independent of the disease.
- **Overconfident probabilities** that were guessed, not measured.
- **Mixing up observation with intervention**: if the arrows are causal, the network can answer "what if I do this?", but if they only record correlations, it can't ([[causality]]).
- **Ignoring tail risk**: expected value hides rare disasters; add risk-sensitive utilities ([[utility]]).

?? What is the purpose of a sensitivity analysis on a decision network?
- To make the network bigger.
- *To see how much the best choice depends on uncertain probabilities and values, and where it would change.
- To remove decision nodes.
- To estimate the colour of the nodes.
>> A choice that survives wide changes in the inputs is trustworthy; one that flips easily needs better data.

## 5
**History.** Howard and Matheson (the 1984 paper, from a 1981 report) introduced influence diagrams; Shachter (1986) gave an evaluation algorithm; Lauritzen and Nilsson (2001) introduced LIMIDs. Koller and Milch (2003) extended them to several decision-makers with multi-agent influence diagrams, linking decision networks to game theory ([[game-theory]]).

**Mixed-initiative systems.** Horvitz (1999) used expected utility to decide when an assistant should act on its own, ask a question or stay quiet, weighing the benefit of helping against the cost of interrupting. This is the same question a modern [[agent]] faces: when is it worth asking the user, and when should it just act?

**Understanding AI incentives.** Everitt and colleagues (2021) used causal influence diagrams, which are decision networks with causal arrows, to ask what an AI agent has an incentive to do: for example, whether it would gain by manipulating the data it learns from, or by influencing the person who gives it feedback. Drawing the agent's situation as a diagram makes such incentives visible before the system is built ([[alignment]], [[spec-gaming]]).

**What is still unknown.**

- How to combine learned models, whose probabilities are uncertain, with the clear structure of a decision network.
- How to elicit values from people who disagree, or whose preferences change.
- How to scale decision networks to the long, branching, multi-agent decisions of real organisations, while keeping them explainable.

?? What did Everitt and colleagues (2021) use causal influence diagrams for?
- To draw road maps.
- *To analyse what incentives an AI agent has, such as whether it would gain by manipulating its own training signal.
- To speed up neural networks.
- To build search engines.
>> The diagram shows what the agent can affect and what it is rewarded for, which reveals unintended incentives.

@@ pomdp
say: When you cannot see the true situation, you keep a belief about it, update the belief after each observation, and choose actions that are good given the belief, including actions that gather information.
mixup: Acting without seeing everything is not just guessing the most likely state and then acting as if it were certain. The best action can depend on how unsure you are, and sometimes the best move is not to act but to look.
real: ACAS X, the next-generation collision-avoidance system for aircraft, developed by MIT Lincoln Laboratory with others, including Mykel Kochenderfer, treats the problem as a decision under uncertainty: radar and transponder readings of the other aircraft are noisy, and pilots may or may not follow advice. The designers described the situation as a partially observable Markov decision process, computed the best advice offline from a probabilistic model of the aircraft, and stored the result as a lookup table consulted in flight. It was designed to replace the older TCAS system.

## 1
You are in a game show. Behind two doors, one hides a prize and the other a tiger. You can't see which is which. But you may stand still and listen: you hear a growl from the left door, which makes the tiger likely to be on the left, but not certain, since your ears sometimes fool you.

What should you do? Open the right door now? That is risky, since you aren't sure. Listen again? That costs a little time, but it makes you surer. If you hear the growl on the left a second time, you become far more confident, and now opening the right door is a good bet.

Notice what you did. You never knew where the tiger was. You carried a **belief**, "probably left", updated it as you listened, and chose between acting and gathering more information. That is how a robot, a doctor or an assistant has to act when it can't see everything.

?? Why might listening again be a good choice even though it gains no prize?
- Listening is fun.
- *It makes you more certain about where the tiger is, so you can act with less risk.
- It moves the tiger.
- It changes the rules.
>> Gathering information can be worth its cost if it improves a later, risky decision.

## 2
A **partially observable Markov decision process** (POMDP) is an [[mdp|MDP]] in which you can't observe the state. It adds:

- **observations** $o$: what you actually see or hear,
- an **observation model** $O(o \mid s', a)$: how likely each observation is, given the true state and what you did.

Because the state is hidden, you keep a **belief** $b(s)$: the probability you assign to each possible state. After taking action $a$ and seeing $o$, the belief updates by [[bayes|Bayes' theorem]]:

$$b'(s') \propto O(o \mid s', a) \sum_{s} P(s' \mid s, a)\, b(s)$$

A **policy** now maps *beliefs* to actions, not states to actions. The belief is a complete summary of everything you have seen, so you do not need to remember the history.

**Where you meet it.** Robots that must localise themselves, spoken-dialogue systems (which can't see what the user really wants), medical treatment planning, collision avoidance (ACAS X), and agents that act from partial [[evidence]].

**What it is not.** It is not just filtering (tracking a hidden state, as in [[time-models]]). A POMDP adds *choosing actions*, and some of the best actions are for gathering information. It is also not "pick the most likely state and treat it as true": that ignores how unsure you are.

**How to think about it.** A POMDP is an MDP **over beliefs**. The belief is the new state, a point in a continuous space, and everything about [[mdp|sequential decisions]] carries over. Two skills combine: tracking what you believe ([[bayes]], [[evidence]]) and choosing well given it ([[utility]]). It is the honest model of most real decision-making, which is why it matters for autonomous systems.

?? What does a POMDP policy map to actions?
- True states.
- *Beliefs: the probabilities assigned to each possible state.
- Past rewards.
- Observations only, with no memory.
>> The belief summarises everything seen so far, so it is enough to decide on.

## 3
**The tiger problem, by hand.** A tiger is behind the left or right door, with equal chance. Actions: **listen** (cost 1), **open left**, **open right**. Opening the door with the prize gives +10; opening the tiger's door gives −100. Listening is 85% accurate: it reports the tiger's true side with chance 0.85, the wrong side with 0.15.

Let $b$ = belief that the tiger is on the left. Start: $b = 0.5$.

**Updating by Bayes.** Hear "left":

$$b' = \frac{0.85 \times b}{0.85 \times b + 0.15 \times (1 - b)}$$

| Observations heard | Belief tiger is left |
|---|---|
| none | 0.50 |
| left | $0.85 \times 0.5 / (0.85 \times 0.5 + 0.15 \times 0.5) = 0.85$ |
| left, left | $0.85 \times 0.85 / (0.85 \times 0.85 + 0.15 \times 0.15) = 0.7225 / 0.745 \approx 0.97$ |
| left, right | back to 0.50 |

**What is opening the right door worth?** It is safe when the tiger is on the left, so its expected value is $10b - 100(1 - b) = 110b - 100$.

| Belief $b$ | Value of opening right |
|---|---|
| 0.50 | $-45$ |
| 0.85 | $-6.5$ |
| 0.97 | $+6.7$ |

Opening becomes worthwhile once $b$ exceeds $100 / 110 \approx 0.91$. After one "left" ($b = 0.85$) it is still a bad bet, so listen again. After two matching hearings ($b \approx 0.97$) it is a good one. If the two hearings disagree, you are back at 0.5, and should keep listening.

A simpler method that "guesses the most likely state and acts" would have opened the right door after the first growl, with a 15% chance of meeting the tiger.

?? After one "left" hearing the belief is 0.85. Why is opening the right door still a bad idea?
- Because 0.85 is under 50%.
- *A 15% chance of the tiger costs 100 points, so the expected value is −6.5.
- Because the left door is better.
- Because listening is free.
>> The penalty for a mistake is so large that even a fairly confident belief is not enough.

## 4
```python
def update(b, heard, accuracy=0.85):
    """b = probability the tiger is on the left; heard is 'left' or 'right'."""
    p_if_left = accuracy if heard == "left" else 1 - accuracy
    p_if_right = 1 - accuracy if heard == "left" else accuracy
    return p_if_left * b / (p_if_left * b + p_if_right * (1 - b))

def value_open_right(b):
    return 10 * b - 100 * (1 - b)

b = 0.5
for heard in ["left", "left"]:
    b = update(b, heard)
    print(round(b, 4), round(value_open_right(b), 2))     # 0.85 -6.5, then 0.9698 6.68
```

**Solving POMDPs.** The belief space is continuous, so exact solution is hard: finite-horizon POMDPs are PSPACE-complete (Papadimitriou and Tsitsiklis, 1987), and for infinite horizons exact optimal planning is undecidable (Madani and colleagues, 1999). Practical solvers approximate:

| Method | Idea |
|---|---|
| Point-based value iteration (PBVI; Pineau, Gordon and Thrun, 2003) | back up values only at a sample of beliefs |
| SARSOP (Kurniawati, Hsu and Lee, 2008) | sample beliefs likely under good policies |
| POMCP (Silver and Veness, 2010) | Monte Carlo tree search over histories, with a particle-based belief |
| DESPOT (Somani and colleagues, 2013) | search over a small set of sampled scenarios |
| Recurrent networks (DRQN; Hausknecht and Stone, 2015) | let a network's memory stand in for the belief |

Libraries: POMDPs.jl (Julia), pomdp-py (Python), and the solver packages around them.

**Practical points.**

- **Belief tracking**: for small state sets use exact Bayes updates; for large or continuous ones, particle filters ([[monte-carlo]], [[kalman]]).
- **Model errors**: a wrong observation model gives a confidently wrong belief. Validate against recorded data.
- **Information-gathering actions** appear on their own if the reward structure values them; if the system never looks before acting, check that a looking action exists, and costs the right amount.
- **Debugging**: plot the belief over time; check that it narrows when it should and widens when it should.

?? Why are exact POMDP solutions rarely used for big problems?
- Because beliefs are not probabilities.
- *The belief space is continuous and exact planning is computationally very hard, so practical solvers approximate.
- Because there is no theory of POMDPs.
- Because observations cannot be modelled.
>> Finite-horizon POMDP planning is PSPACE-complete, so methods sample beliefs or scenarios instead.

## 5
**History.** Åström (1965) was an early treatment of control with incomplete information, and Sondik (1971) showed the value function over beliefs is piecewise linear and convex. Kaelbling, Littman and Cassandra (1998) brought POMDPs into AI, with the tiger problem as the standard teaching example. Kochenderfer's *Algorithms for Decision Making* (2022) is a modern textbook. Young and colleagues (2013) reviewed POMDP-based spoken dialogue systems, where the user's true goal is the hidden state.

**Learning under partial observability.** Karkus, Hsu and Lee (2017) built QMDP-net, a network that embeds a belief update and planning inside a trainable architecture. Hafner and colleagues (2019) learned a latent state from images in PlaNet and planned inside it, so the "belief" is learned rather than specified. Ni and colleagues (2022) showed that a plain recurrent policy, trained carefully, is a strong baseline across many POMDP tasks, which tells us that memory can substitute for explicit belief tracking when tuned well.

**Agents.** A tool-using agent is in a POMDP: it cannot see the whole web, the user's real intent, or the state of the systems it acts on. Its history of messages and tool results plays the part of the belief. Deciding when to ask a question, search again or check a result before acting is the same trade-off as listening at the tiger door ([[agent]], [[react]]).

**What is still unknown.**

- How to represent and update beliefs in rich, high-dimensional worlds, such as video or language.
- How to know when a learned belief is overconfident, and to gather information before it is too late ([[uncertainty]]).
- How to plan safely under partial observability when one mistake is irreversible.

?? What did Ni and colleagues (2022) find about recurrent policies on POMDPs?
- They never work.
- *A well-tuned recurrent policy can be a strong baseline, letting memory stand in for explicit belief tracking.
- They always beat all other methods.
- They remove the need for observations.
>> The network's hidden memory can learn to summarise history, doing the work of a belief.

