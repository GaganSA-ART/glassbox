/* glassbox · the tools an AI can call
   Shared by the local MCP server (mcp/server.mjs) and the hosted one (worker/). Every tool
   answers from the graph through the engine, and every answer names the links it rests on
   and how far each is trusted, so the assistant using it can say so. */

export const SERVER_INFO = {name: 'glassbox', title: 'glassbox: how school subjects and AI ideas connect', version: '1.0.0'};
export const INSTRUCTIONS = 'glassbox is an open map of how school subjects (Years 1 to 13 at a British school) connect to the ideas behind AI. ' +
  'Use ask for questions in plain words; use find to look up an id; use get for one node and its typed links; use connect for the route between two things. ' +
  'Answer only from what the tools return, and pass on the trust note: links marked draft have not yet been checked by a teacher.';

const nameOrId = {type: 'string', description: 'An id (for example "ch-periodic-table" or "gradient-descent") or a name in plain words ("the periodic table").'};

export const TOOLS = [
  {name: 'ask', title: 'Ask glassbox',
    description: 'Answer a question about how a school topic or an AI idea fits, what it needs, what it leads to, or how two things connect. The answer is built only from the graph and lists the links it uses.',
    inputSchema: {type: 'object', properties: {question: {type: 'string', description: 'The question in plain words, for example "Where does the periodic table fit?"'}}, required: ['question']},
    annotations: {readOnlyHint: true, openWorldHint: false}},
  {name: 'find', title: 'Find ideas and school topics',
    description: 'Search the graph by name. Returns ids, titles, and whether each is a school topic (with subject and years) or an AI idea (with its turn).',
    inputSchema: {type: 'object', properties: {query: {type: 'string'}, limit: {type: 'integer', minimum: 1, maximum: 25, default: 8}}, required: ['query']},
    annotations: {readOnlyHint: true, openWorldHint: false}},
  {name: 'get', title: 'Get one idea or topic with its links',
    description: 'One node: its definition, every typed link in and out with the reason and trust status, what it needs, and its climb to well-known AI such as chatbots.',
    inputSchema: {type: 'object', properties: {id: nameOrId}, required: ['id']},
    annotations: {readOnlyHint: true, openWorldHint: false}},
  {name: 'connect', title: 'Connect two things',
    description: 'The shortest honest route between two ideas or topics, step by step, each step a typed link with its reason. Says so when there is no route.',
    inputSchema: {type: 'object', properties: {from: nameOrId, to: nameOrId}, required: ['from', 'to']},
    annotations: {readOnlyHint: true, openWorldHint: false}},
  {name: 'school_topics', title: 'School topics by subject and year',
    description: 'The school topics glassbox maps for a subject, optionally only those taught in a given year (1 to 13), with how many links each has into AI.',
    inputSchema: {type: 'object', properties: {subject: {type: 'string', description: 'Subject id or name: ma, Physics, Computing …'}, year: {type: 'integer', minimum: 1, maximum: 13}}, required: []},
    annotations: {readOnlyHint: true, openWorldHint: false}}
];

export const RESOURCES = [
  {uri: 'glassbox://link-types', name: 'link-types', title: 'The kinds of link', description: 'Every link type, what it means and how it reads in each direction.', mimeType: 'application/json'},
  {uri: 'glassbox://subjects', name: 'subjects', title: 'School subjects', description: 'The subjects mapped, with the curricula each follows.', mimeType: 'application/json'},
  {uri: 'glassbox://about', name: 'about', title: 'About glassbox', description: 'What the graph is, its licence and how trust is shown.', mimeType: 'text/markdown'}
];

const text = t => ({content: [{type: 'text', text: t}]});
const fail = t => ({content: [{type: 'text', text: t}], isError: true});

function resolve(E, x){
  if (!x) return null;
  if (E.node(x)) return x;
  const r = E.find(x, {limit: 1})[0];
  return r && r.score >= 60 ? r.id : null;
}
const where = (E, id) => { const d = E.describe(id); return d.type === 'topic' ? `school topic, ${d.subjectName}, ${d.years ? `Years ${d.years[0]}–${d.years[1]}` : ''}` : d.type === 'idea' ? `AI idea, ${d.baseName}${d.turn ? `, ${d.turn}` : ''}` : d.type; };

export function callTool(E, name, args = {}){
  if (name === 'ask'){
    if (!args.question) return fail('Give a question.');
    const a = E.ask(args.question);
    const links = a.edges.map(id => E.edge(id)).filter(Boolean).map(e => `${e.id} (${e.status})`);
    return text(E.toText(a) + (links.length ? `\n\nLinks used: ${links.join('; ')}` : '') + (a.followups.length ? `\nYou could also ask: ${a.followups.join(' | ')}` : ''));
  }
  if (name === 'find'){
    const rs = E.find(args.query || '', {limit: args.limit || 8});
    if (!rs.length) return text(`Nothing in glassbox matches “${args.query}”.`);
    return text(rs.map(r => `${r.id} · ${r.title} · ${where(E, r.id)}`).join('\n'));
  }
  if (name === 'get'){
    const id = resolve(E, args.id); if (!id) return fail(`No idea or topic called “${args.id}”. Try find.`);
    const nb = E.neighbourhood(id), n = nb.node;
    const lines = [`${n.title} (${id}) · ${where(E, id)}`, n.sentence];
    if (n.aka && n.aka.length) lines.push(`Also called: ${n.aka.join(', ')}`);
    if (nb.out.length) lines.push('', 'Links out:', ...nb.out.map(l => `- ${l.label} → ${l.title} (${l.node}) [${l.status}]${l.why ? ': ' + l.why : ''}`));
    if (nb.in.length) lines.push('', 'Links in:', ...nb.in.slice(0, 40).map(l => `- ${l.label} ← ${l.title} (${l.node}) [${l.status}]${l.why ? ': ' + l.why : ''}`), ...(nb.in.length > 40 ? [`… and ${nb.in.length - 40} more`] : []));
    if (n.type === 'idea') lines.push('', `Rests on ${nb.ancestors} ideas; ${nb.descendants} ideas depend on it.`);
    nb.climbs.forEach(c => lines.push(`On the way to ${c.name}: ${c.path.map(E.title).join(' → ')}`));
    if (n.url) lines.push('', n.url);
    return text(lines.join('\n'));
  }
  if (name === 'connect'){
    const a = resolve(E, args.from), b = resolve(E, args.to);
    if (!a || !b) return fail(`Could not find ${!a ? `“${args.from}”` : ''}${!a && !b ? ' or ' : ''}${!b ? `“${args.to}”` : ''}. Try find.`);
    const ans = E.explain.connect(a, b);
    return text(E.toText(ans, {cite: true}));
  }
  if (name === 'school_topics'){
    const subs = E.subjects();
    const s = args.subject ? subs.find(x => x.id === String(args.subject).toLowerCase() || x.name.toLowerCase() === String(args.subject).toLowerCase() || (x.short || '').toLowerCase() === String(args.subject).toLowerCase()) : null;
    if (args.subject && !s) return fail(`No subject called “${args.subject}”. Subjects: ${subs.map(x => `${x.id} (${x.name})`).join(', ')}.`);
    const y = args.year;
    const ts = E.nodes().filter(n => n.type === 'topic' && (!s || n.subject === s.id) && (!y || (n.years[0] <= y && n.years[1] >= y)));
    const links = id => E.neighbourhood(id).out.filter(l => E.node(l.node).type === 'idea').length;
    return text([`${ts.length} topics${s ? ' in ' + s.name : ''}${y ? ' taught in Year ' + y : ''}:`, ...ts.map(t => `- ${t.id} · ${t.title} · Years ${t.years[0]}–${t.years[1]} · ${links(t.id)} link${links(t.id) === 1 ? "" : "s"} into AI`)].join('\n'));
  }
  return fail(`Unknown tool ${name}.`);
}

export function readResource(E, graph, uri){
  if (uri === 'glassbox://link-types') return JSON.stringify(graph.vocab.linkTypes, null, 1);
  if (uri === 'glassbox://subjects') return JSON.stringify(graph.vocab.subjects, null, 1);
  if (uri === 'glassbox://about'){
    const by = {}; graph.edges.forEach(e => { by[e.status] = (by[e.status] || 0) + 1; });
    return `# glassbox\n\n${graph.description}\n\nVersion ${graph.version}. ${graph.nodes.filter(n => n.type === 'idea').length} AI ideas, ${graph.nodes.filter(n => n.type === 'topic').length} school topics, ${graph.edges.length} links (${Object.entries(by).map(([k, v]) => `${v} ${k}`).join(', ')}).\n\nTrust: draft links are written but not yet checked; checked links cite a source; certified links were signed off by a named teacher or expert.\n\nLicence: ${graph.license.content} for the writing, ${graph.license.code} for the code. ${graph.homepage}`;
  }
  return null;
}
