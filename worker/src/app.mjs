/* glassbox · the hosted engine (Cloudflare Worker)
   Routes, all read-only and stateless:
     POST /mcp              the MCP server over Streamable HTTP (JSON responses, no sessions)
     GET  /api/ask?q=…      a grounded answer as JSON; &style=young asks a model to reword it,
                            and the rewording is only returned if it passes the checks below
     POST /api/signal       opt-in, anonymous learning signals (no ids, no IP, daily counts)
     POST /api/gap          a question glassbox could not answer, sent only when the reader taps Send
     /auth/*, /api/me, /api/progress   sign in with Google or Apple and keep progress (accounts.mjs)
   This file has no imports of the graph or engine, so it can be tested in Node; index.mjs
   wires them in at deploy time. */
import {SERVER_INFO, INSTRUCTIONS, TOOLS, RESOURCES, callTool, readResource} from '../../mcp/tools.mjs';
import {nodeIndex} from '../../mcp/nodedoc.mjs';
import {accounts} from './accounts.mjs';

export const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const CORS = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id', 'Access-Control-Expose-Headers': 'Mcp-Session-Id'};
const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), {status, headers: {'Content-Type': 'application/json; charset=utf-8', ...CORS, ...extra}});

/* ---------- MCP: JSON-RPC 2.0 ---------- */
export function rpc(E, graph, msg){
  const ok = result => ({jsonrpc: '2.0', id: msg.id, result});
  const err = (code, message) => ({jsonrpc: '2.0', id: (msg && msg.id !== undefined) ? msg.id : null, error: {code, message}});
  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return err(-32600, 'Invalid request');
  const isNote = msg.id === undefined;
  try {
    switch (msg.method){
      case 'initialize': {
        const asked = msg.params && msg.params.protocolVersion;
        return ok({protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
          capabilities: {tools: {listChanged: false}, resources: {listChanged: false}}, serverInfo: SERVER_INFO, instructions: INSTRUCTIONS});
      }
      case 'ping': return ok({});
      case 'tools/list': return ok({tools: TOOLS});
      case 'tools/call': {
        const p = msg.params || {};
        if (!TOOLS.some(t => t.name === p.name)) return err(-32602, `Unknown tool ${p.name}`);
        return ok(callTool(E, p.name, p.arguments || {}));
      }
      case 'resources/list': return ok({resources: RESOURCES});
      case 'resources/read': {
        const r = RESOURCES.find(x => x.uri === (msg.params || {}).uri);
        if (!r) return err(-32602, 'Unknown resource');
        return ok({contents: [{uri: r.uri, mimeType: r.mimeType, text: readResource(E, graph, r.uri)}]});
      }
      default:
        if (isNote) return null;
        return err(-32601, `Method not found: ${msg.method}`);
    }
  } catch (e) { return isNote ? null : err(-32603, 'Internal error'); }
}

/* ---------- Optional rewording by a model, kept honest ---------- */
/* The model gets the grounded answer with every node marked [[id]] and must keep the markers.
   The rewording is thrown away if it names a node the answer did not, drops every node, adds a
   number that was not there, or runs on; the grounded answer is used instead. */
export function checkRewording(a, original, out){
  if (!out || typeof out !== 'string') return 'empty';
  const ids = [...out.matchAll(/\[\[([^\]]+)\]\]/g)].map(m => m[1]);
  if (ids.some(id => !a.nodes.includes(id))) return 'names something the graph did not';
  if (a.nodes.length && !ids.length) return 'dropped every link to the graph';
  const nums = s => new Set(s.match(/\d+(?:\.\d+)?/g) || []);
  const had = nums(original); if ([...nums(out)].some(n => !had.has(n))) return 'added a number';
  if (out.length > original.length * 2 + 200) return 'too long';
  return null;
}
export async function reword(a, env, fetchImpl = fetch){
  if (!env || !env.ANTHROPIC_API_KEY) return {text: null, reason: 'off'};
  const original = a.blocks.map(b => b.text).join('\n');
  const body = {model: env.GLASSBOX_MODEL || 'claude-haiku-5-5', max_tokens: 700,
    system: 'You reword answers for curious school pupils aged about ten to fourteen. Use only the facts in the text you are given. Never add a fact, example, number or name. Keep every [[id]] marker exactly as written, next to the thing it marks. Use short sentences and British spelling. Reply with the reworded answer only.',
    messages: [{role: 'user', content: original}]};
  try {
    const r = await fetchImpl('https://api.anthropic.com/v1/messages', {method: 'POST',
      headers: {'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01'}, body: JSON.stringify(body)});
    if (!r.ok) return {text: null, reason: `model error ${r.status}`};
    const data = await r.json(), out = (data.content || []).filter(c => c.type === 'text').map(c => c.text).join('').trim();
    const why = checkRewording(a, original, out);
    return why ? {text: null, reason: `rejected: ${why}`} : {text: out, reason: 'checked'};
  } catch (e) { return {text: null, reason: 'model unreachable'}; }
}

/* ---------- Learning signals: anonymous daily counts, only when a reader opts in ---------- */
const SIGNALS = new Set(['understood', 'stuck', 'asked']);
/* The table makes itself the first time, so connecting a database is the only setup. */
export const SCHEMA = "CREATE TABLE IF NOT EXISTS signals (day TEXT NOT NULL, node TEXT NOT NULL, kind TEXT NOT NULL CHECK (kind IN ('understood', 'stuck', 'asked')), n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, node, kind))";
let schemaReady = null;
const ensureSchema = DB => (schemaReady = schemaReady || DB.prepare(SCHEMA).run().catch(e => { schemaReady = null; throw e; }));
export async function signal(body, env){
  if (!body || !SIGNALS.has(body.kind) || typeof body.node !== 'string' || !/^[a-z0-9-]{1,48}$/.test(body.node)) return json({error: 'bad signal'}, 400);
  if (!env || !env.DB) return new Response(null, {status: 204, headers: CORS});
  /* Signals are best effort. If the database is busy or over its daily allowance, the learner
     should never see an error for it, so a failed write is logged and the answer is the same. */
  try {
    await ensureSchema(env.DB);
    const day = new Date().toISOString().slice(0, 10);
    await env.DB.prepare('INSERT INTO signals (day, node, kind, n) VALUES (?, ?, ?, 1) ON CONFLICT(day, node, kind) DO UPDATE SET n = n + 1').bind(day, body.node, body.kind).run();
  } catch (e) { console.error('signal not stored:', e && e.message); }
  return new Response(null, {status: 204, headers: CORS});
}

/* ---------- Questions glassbox could not answer ----------
   Sent only when a reader taps "Send this question" under an answer that missed. Only the words
   are kept, scrubbed of anything that looks like contact details, with the day and the idea the
   engine landed on nearest. No account, device, cookie or IP address. tools/learn/gaps.mjs reads
   them each week; nothing reaches the map until a person has checked it. */
export function scrub(q){
  return String(q || '')
    .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, ' ')                       // email addresses
    .replace(/\b(?:https?:\/\/|www\.)\S+/gi, ' ')                           // links
    .replace(/(^|\s)@\w+/g, '$1')                                          // @handles
    .replace(/\+?\d[\d\s().-]{4,}\d/g, m => (m.replace(/\D/g, '').length >= 5 ? ' ' : m))   // phone and other long numbers
    .replace(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/gi, ' ')               // UK postcodes
    .replace(/\s+/g, ' ').trim().slice(0, 200).trim();
}
export const GAP_SCHEMA = 'CREATE TABLE IF NOT EXISTS gaps (day TEXT NOT NULL, q TEXT NOT NULL, near TEXT NOT NULL DEFAULT \'\', n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, q))';
const GAPS_PER_DAY = 3000;   // a ceiling, so a flood cannot fill the database
let gapReady = null;
export async function gap(body, env){
  const q = body && typeof body.q === 'string' ? scrub(body.q).toLowerCase() : '';
  const near = body && typeof body.near === 'string' && /^[a-z0-9-]{1,48}$/.test(body.near) ? body.near : '';
  if (q.length < 4 || !/[a-z]{2}/.test(q)) return json({error: 'Send a question of a few words.'}, 400);
  if (!env || !env.DB) return json({stored: false});
  try {
    await (gapReady = gapReady || env.DB.prepare(GAP_SCHEMA).run().catch(e => { gapReady = null; throw e; }));
    const day = new Date().toISOString().slice(0, 10);
    await env.DB.prepare('INSERT INTO gaps (day, q, near, n) SELECT ?1, ?2, ?3, 1 WHERE (SELECT COUNT(*) FROM gaps WHERE day = ?1) < ?4 ON CONFLICT(day, q) DO UPDATE SET n = n + 1')
      .bind(day, q, near, GAPS_PER_DAY).run();
    return json({stored: true});
  } catch (e) { console.error('question not stored:', e && e.message); return json({stored: false}); }
}

/* ---------- Router ---------- */
export function makeHandler({E, graph, fetchImpl}){
  const nodeDoc = nodeIndex(graph);
  /* Search by meaning, as on the site: data/meaning.json is one of the site's own files, so it is
     read once per worker from the static assets rather than bundled (it is 5 MB). Without it the
     engine still answers by name. */
  let meaning = null;
  const withMeaning = (env, url) => meaning || (meaning = !env.ASSETS ? Promise.resolve(false)
    : env.ASSETS.fetch(new Request(new URL('/data/meaning.json', url))).then(r => r.ok ? r.json() : null)
      .then(M => !!(M && E.useMeaning(M))).catch(e => { console.error('meaning not loaded:', e && e.message); meaning = null; return false; }));
  return async function handle(request, env = {}){
    const url = new URL(request.url);
    /* Account routes come first and never carry the open CORS headers: they use the session
       cookie, so only glassbox.page itself may call them. */
    if (url.pathname.startsWith('/auth/') || url.pathname === '/api/me' || url.pathname === '/api/progress'){
      const r = await accounts(request, url, env, fetchImpl || fetch);
      return r || json({error: 'Not found'}, 404);
    }
    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers: CORS});
    const nm = url.pathname.match(/^\/api\/v1\/nodes\/([a-z0-9-]+)\.json$/);
    if (nm && request.method === 'GET'){
      const doc = nodeDoc(nm[1]);
      return doc ? json(doc, 200, {'Cache-Control': 'public, max-age=3600'}) : json({error: `No node ${nm[1]}`}, 404);
    }
    if (url.pathname === '/mcp'){
      if (request.method !== 'POST') return new Response('Use POST for MCP requests.', {status: 405, headers: {Allow: 'POST, OPTIONS', ...CORS}});
      let body; try { body = await request.json(); } catch (e) { return json({jsonrpc: '2.0', id: null, error: {code: -32700, message: 'Parse error'}}, 400); }
      await withMeaning(env, url);
      const replies = (Array.isArray(body) ? body : [body]).map(m => rpc(E, graph, m)).filter(Boolean);
      if (!replies.length) return new Response(null, {status: 202, headers: CORS});
      return json(Array.isArray(body) ? replies : replies[0]);
    }
    if (url.pathname === '/api/ask' && request.method === 'GET'){
      const q = (url.searchParams.get('q') || '').slice(0, 300).trim();
      if (!q) return json({error: 'Add a question: /api/ask?q=where does the periodic table fit'}, 400);
      await withMeaning(env, url);
      const a = E.ask(q), text = E.toText(a);
      const out = {question: q, version: graph.version, text, answer: {intent: a.intent, ok: a.ok, focus: a.focus, path: a.path, blocks: a.blocks, labels: a.labels,
        alternatives: a.alternatives, followups: a.followups, trust: a.trust, trustNote: a.trustNote,
        links: a.edges.map(id => E.edge(id)).filter(Boolean).map(e => ({id: e.id, from: e.from, type: e.type, to: e.to, why: e.why, status: e.status}))}};
      if (url.searchParams.get('style') === 'young'){ const r = await reword(a, env, fetchImpl || fetch); out.reworded = r.text ? E.fill(r.text, a.labels) : null; out.rewording = r.reason; }
      return json(out, 200, {'Cache-Control': 'public, max-age=300'});
    }
    if (url.pathname === '/api/gap' && request.method === 'POST'){
      let body = null; try { body = await request.json(); } catch (e) {}
      return gap(body, env);
    }
    if (url.pathname === '/api/signal' && request.method === 'GET') return json({storing: !!env.DB});
    if (url.pathname === '/api/signal' && request.method === 'POST'){
      let body = null; try { body = await request.json(); } catch (e) {}
      return signal(body, env);
    }
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return json({error: 'Not found', try: ['/mcp', '/api/ask?q=…', '/api/v1/graph.json']}, 404);
  };
}
