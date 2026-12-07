/* Accounts: sign in with Google or Apple and keep progress on the server.

   What is stored, and nothing more:
     users     an opaque id, which provider, the provider's own id for the person, and a first name
     sessions  a hash of the session token (the token itself only ever lives in the browser cookie)
     progress  the same small progress record the site already keeps on the device,
               including the Practice cards (which questions, which box, when due)
   No email address is asked for or kept. "Delete my account" removes all three rows. */

import GBP from '../../js/practice.js';

const enc = new TextEncoder();
const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const rand = (n = 32) => b64url(crypto.getRandomValues(new Uint8Array(n)));
const sha = async s => b64url(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const unb64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); return atob(s + '='.repeat((4 - s.length % 4) % 4)); };
export const decodeJwt = t => JSON.parse(unb64(String(t).split('.')[1] || ''));

const SESSION = '__Host-gb', FLOW = '__Host-gbo', DAYS = 180, MAX_STATE = 64 * 1024;
const NOCACHE = {'Cache-Control': 'no-store'};
const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), {status, headers: {'Content-Type': 'application/json; charset=utf-8', ...NOCACHE, ...headers}});
const cookie = (name, value, maxAge) => `${name}=${value}; Max-Age=${maxAge}; Path=/; HttpOnly; Secure; SameSite=Lax`;
const readCookie = (req, name) => { const m = (req.headers.get('Cookie') || '').match(new RegExp(`(?:^|;\\s*)${name.replace(/[$]/g, '\\$&')}=([^;]*)`)); return m ? m[1] : ''; };
const redirect = (to, cookies = []) => { const h = new Headers({Location: to, ...NOCACHE}); cookies.forEach(c => h.append('Set-Cookie', c)); return new Response(null, {status: 302, headers: h}); };

export const providers = env => ({
  google: !!(env && env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
  apple: !!(env && env.APPLE_CLIENT_ID && env.APPLE_TEAM_ID && env.APPLE_KEY_ID && env.APPLE_PRIVATE_KEY)
});

export const ACCOUNT_SCHEMA = [
  'CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, provider TEXT NOT NULL, sub TEXT NOT NULL, name TEXT, created TEXT NOT NULL, UNIQUE (provider, sub))',
  'CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user TEXT NOT NULL, expires INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user)',
  'CREATE TABLE IF NOT EXISTS progress (user TEXT PRIMARY KEY, state TEXT NOT NULL, updated INTEGER NOT NULL)'
];
const ready = new WeakMap();
const ensure = DB => { if (!ready.has(DB)) ready.set(DB, DB.batch(ACCOUNT_SCHEMA.map(s => DB.prepare(s))).catch(e => { ready.delete(DB); throw e; })); return ready.get(DB); };

/* ---------- Progress merging ----------
   Two devices can both be used before either syncs, so the server never simply overwrites.
   Understood ideas: the latest of "marked" (done) and "unmarked" (gone) wins for each idea.
   Check answers: kept from both, with the newer record winning a clash.
   Single settings (depth, year, last idea read, signals): from the newer record.
   Practice cards: card by card, the newer edit wins and removals hold (js/practice.js merge). */
const SCALARS = ['depth', 'year', 'last', 'share'];
export function mergeProgress(server, incoming){
  const a = server && typeof server === 'object' ? server : {}, b = incoming && typeof incoming === 'object' ? incoming : {};
  const newer = (b.t || 0) >= (a.t || 0) ? b : a, older = newer === b ? a : b;
  const out = {t: Math.max(a.t || 0, b.t || 0), done: {}, gone: {}, checks: {...(older.checks || {}), ...(newer.checks || {})}};
  const ids = new Set([...Object.keys(a.done || {}), ...Object.keys(b.done || {}), ...Object.keys(a.gone || {}), ...Object.keys(b.gone || {})]);
  for (const id of ids){
    const marked = Math.max(+((a.done || {})[id]) || 0, +((b.done || {})[id]) || 0);
    const firstMarked = Math.min(...[(a.done || {})[id], (b.done || {})[id]].filter(x => +x > 0).map(Number), Infinity);
    const unmarked = Math.max(+((a.gone || {})[id]) || 0, +((b.gone || {})[id]) || 0);
    if (marked && marked > unmarked) out.done[id] = firstMarked;
    else if (unmarked) out.gone[id] = unmarked;
  }
  for (const k of SCALARS) if (newer[k] !== undefined) out[k] = newer[k]; else if (older[k] !== undefined) out[k] = older[k];
  if (a.practice !== undefined || b.practice !== undefined) out.practice = GBP.merge(a.practice, b.practice);
  return out;
}

/* ---------- Sessions ---------- */
export async function currentUser(request, env){
  const token = readCookie(request, SESSION);
  if (!token || !env.DB) return null;
  await ensure(env.DB);
  const row = await env.DB.prepare('SELECT u.id, u.name, u.provider FROM sessions s JOIN users u ON u.id = s.user WHERE s.token = ? AND s.expires > ?').bind(await sha(token), Date.now()).first();
  return row || null;
}
async function startSession(env, userId){
  const token = rand(32);
  await env.DB.prepare('INSERT INTO sessions (token, user, expires) VALUES (?, ?, ?)').bind(await sha(token), userId, Date.now() + DAYS * 864e5).run();
  return cookie(SESSION, token, DAYS * 86400);
}

/* ---------- Providers ---------- */
async function appleSecret(env){
  const pem = String(env.APPLE_PRIVATE_KEY).replace(/\\n/g, '\n').replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const der = Uint8Array.from(atob(pem), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, {name: 'ECDSA', namedCurve: 'P-256'}, false, ['sign']);
  const now = Math.floor(Date.now() / 1000);
  const part = o => b64url(enc.encode(JSON.stringify(o)));
  const body = `${part({alg: 'ES256', kid: env.APPLE_KEY_ID})}.${part({iss: env.APPLE_TEAM_ID, iat: now, exp: now + 300, aud: 'https://appleid.apple.com', sub: env.APPLE_CLIENT_ID})}`;
  const sig = await crypto.subtle.sign({name: 'ECDSA', hash: 'SHA-256'}, key, enc.encode(body));
  return `${body}.${b64url(sig)}`;
}
const PROVIDERS = {
  google: {
    authorize: (env, {redirectUri, state, challenge}) => 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({client_id: env.GOOGLE_CLIENT_ID, redirect_uri: redirectUri, response_type: 'code', scope: 'openid profile', state, code_challenge: challenge, code_challenge_method: 'S256', prompt: 'select_account'}),
    token: async (env, {code, redirectUri, verifier}) => ({url: 'https://oauth2.googleapis.com/token', body: {code, client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, redirect_uri: redirectUri, grant_type: 'authorization_code', code_verifier: verifier}}),
    issuers: ['https://accounts.google.com', 'accounts.google.com'], audience: env => env.GOOGLE_CLIENT_ID,
    name: claims => claims.given_name || (claims.name || '').split(' ')[0] || null
  },
  apple: {
    authorize: (env, {redirectUri, state}) => 'https://appleid.apple.com/auth/authorize?' + new URLSearchParams({client_id: env.APPLE_CLIENT_ID, redirect_uri: redirectUri, response_type: 'code', state, response_mode: 'query'}),
    token: async (env, {code, redirectUri}) => ({url: 'https://appleid.apple.com/auth/token', body: {code, client_id: env.APPLE_CLIENT_ID, client_secret: await appleSecret(env), redirect_uri: redirectUri, grant_type: 'authorization_code'}}),
    issuers: ['https://appleid.apple.com'], audience: env => env.APPLE_CLIENT_ID,
    name: () => null
  }
};
/* ---------- Save codes ----------
   For learners whose school blocks Google and Apple sign-in: a private 16-character code
   (80 random bits, letters and digits that cannot be mistaken for one another). Only a hash of
   the code is stored, so it cannot be read back from the database; it works like a password
   that the learner keeps. */
const CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export function newSaveCode(){
  const b = crypto.getRandomValues(new Uint8Array(16));
  const c = [...b].map(x => CODE_ALPHABET[x % 32]).join('');
  return c.match(/.{4}/g).join('-');
}
export const normaliseCode = s => String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
const codeSub = async code => 'code:' + await sha('glassbox-save-code:' + normaliseCode(code));
const validCode = s => { const n = normaliseCode(s); return n.length === 16 && [...n].every(ch => CODE_ALPHABET.includes(ch)); };

const safeBack = b => (/^#[\w\/%.\-]{0,200}$/.test(b || '') ? b : '');

async function begin(provider, url, env){
  const state = rand(16), verifier = rand(32), challenge = b64url(await crypto.subtle.digest('SHA-256', enc.encode(verifier)));
  const back = safeBack(url.searchParams.get('back'));
  const redirectUri = `${url.origin}/auth/${provider}/callback`;
  return redirect(PROVIDERS[provider].authorize(env, {redirectUri, state, challenge}), [cookie(FLOW, `${provider}.${state}.${verifier}.${encodeURIComponent(back)}`, 600)]);
}

async function finish(provider, request, url, env, fetchImpl){
  const fail = why => { console.error('sign-in failed:', provider, why); return redirect('/?signin=failed', [cookie(FLOW, '', 0)]); };
  const [p, state, verifier, back] = readCookie(request, FLOW).split('.');
  if (p !== provider || !state || url.searchParams.get('state') !== state) return fail('state');
  const code = url.searchParams.get('code'); if (!code) return fail(url.searchParams.get('error') || 'no code');
  const P = PROVIDERS[provider], redirectUri = `${url.origin}/auth/${provider}/callback`;
  let claims;
  try {
    const t = await P.token(env, {code, redirectUri, verifier});
    const r = await fetchImpl(t.url, {method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json'}, body: new URLSearchParams(t.body)});
    if (!r.ok) return fail(`token ${r.status}`);
    const tok = await r.json();
    /* The ID token came straight from the provider over TLS in exchange for a one-time code,
       so its claims can be trusted after checking who issued it, for whom, and that it is current. */
    claims = decodeJwt(tok.id_token);
  } catch (e) { return fail(e && e.message); }
  if (!P.issuers.includes(claims.iss) || claims.aud !== P.audience(env) || !(claims.exp * 1000 > Date.now()) || !claims.sub) return fail('claims');
  await ensure(env.DB);
  const name = P.name(claims);
  let user = await env.DB.prepare('SELECT id FROM users WHERE provider = ? AND sub = ?').bind(provider, String(claims.sub)).first();
  if (!user){
    user = {id: rand(12)};
    await env.DB.prepare('INSERT INTO users (id, provider, sub, name, created) VALUES (?, ?, ?, ?, ?)').bind(user.id, provider, String(claims.sub), name, new Date().toISOString().slice(0, 10)).run();
  } else if (name) await env.DB.prepare('UPDATE users SET name = ? WHERE id = ?').bind(name, user.id).run();
  return redirect(`/${safeBack(decodeURIComponent(back || ''))}`, [await startSession(env, user.id), cookie(FLOW, '', 0)]);
}

/* ---------- Routes ---------- */
const sameOrigin = (request, url) => { const o = request.headers.get('Origin'); return !o || o === url.origin; };

export async function accounts(request, url, env, fetchImpl = fetch){
  const path = url.pathname, method = request.method;
  const on = providers(env);
  const m = path.match(/^\/auth\/(google|apple)(\/callback)?$/);
  if (m && method === 'GET'){
    if (!on[m[1]] || !env.DB) return json({error: `Sign in with ${m[1]} is not set up on this site.`}, 404);
    return m[2] ? finish(m[1], request, url, env, fetchImpl) : begin(m[1], url, env);
  }
  if (path === '/auth/code/new' && method === 'POST'){
    if (!env.DB) return json({error: 'Save codes are not set up on this site.'}, 404);
    if (!sameOrigin(request, url)) return json({error: 'forbidden'}, 403);
    await ensure(env.DB);
    const code = newSaveCode(), id = rand(12);
    await env.DB.prepare('INSERT INTO users (id, provider, sub, name, created) VALUES (?, ?, ?, ?, ?)').bind(id, 'code', await codeSub(code), null, new Date().toISOString().slice(0, 10)).run();
    return json({code}, 200, {'Set-Cookie': await startSession(env, id)});
  }
  if (path === '/auth/code' && method === 'POST'){
    if (!env.DB) return json({error: 'Save codes are not set up on this site.'}, 404);
    if (!sameOrigin(request, url)) return json({error: 'forbidden'}, 403);
    let body; try { body = await request.json(); } catch (e) { return json({error: 'bad json'}, 400); }
    if (!validCode(body && body.code)) return json({error: 'That does not look like a save code. It has 16 letters and numbers.'}, 400);
    await ensure(env.DB);
    const user = await env.DB.prepare('SELECT id FROM users WHERE provider = ? AND sub = ?').bind('code', await codeSub(body.code)).first();
    if (!user) return json({error: 'No progress is saved under that code. Check it and try again.'}, 404);
    return json({ok: true}, 200, {'Set-Cookie': await startSession(env, user.id)});
  }
  if (path === '/auth/logout' && method === 'POST'){
    if (!sameOrigin(request, url)) return json({error: 'forbidden'}, 403);
    const token = readCookie(request, SESSION);
    if (token && env.DB){ await ensure(env.DB); await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(await sha(token)).run(); }
    return json({ok: true}, 200, {'Set-Cookie': cookie(SESSION, '', 0)});
  }
  if (path === '/api/me'){
    const user = await currentUser(request, env).catch(() => null);
    if (method === 'GET') return json({user: user && {name: user.name, provider: user.provider}, providers: env.DB ? {...on, code: true} : {google: false, apple: false, code: false}});
    if (method === 'DELETE'){
      if (!user) return json({error: 'not signed in'}, 401);
      if (!sameOrigin(request, url)) return json({error: 'forbidden'}, 403);
      await env.DB.batch([
        env.DB.prepare('DELETE FROM progress WHERE user = ?').bind(user.id),
        env.DB.prepare('DELETE FROM sessions WHERE user = ?').bind(user.id),
        env.DB.prepare('DELETE FROM users WHERE id = ?').bind(user.id)
      ]);
      return json({ok: true}, 200, {'Set-Cookie': cookie(SESSION, '', 0)});
    }
  }
  if (path === '/api/progress'){
    const user = await currentUser(request, env).catch(() => null);
    if (!user) return json({error: 'not signed in'}, 401);
    const row = await env.DB.prepare('SELECT state FROM progress WHERE user = ?').bind(user.id).first();
    const stored = row ? JSON.parse(row.state) : null;
    if (method === 'GET') return json({state: stored});
    if (method === 'PUT'){
      if (!sameOrigin(request, url)) return json({error: 'forbidden'}, 403);
      const text = await request.text();
      if (text.length > MAX_STATE) return json({error: 'progress record too large'}, 413);
      let body; try { body = JSON.parse(text); } catch (e) { return json({error: 'bad json'}, 400); }
      if (!body || typeof body.state !== 'object' || Array.isArray(body.state)) return json({error: 'expected {state: {...}}'}, 400);
      const merged = mergeProgress(stored, body.state), out = JSON.stringify(merged);
      if (out.length > MAX_STATE) return json({error: 'progress record too large'}, 413);
      await env.DB.prepare('INSERT INTO progress (user, state, updated) VALUES (?, ?, ?) ON CONFLICT (user) DO UPDATE SET state = excluded.state, updated = excluded.updated').bind(user.id, out, Date.now()).run();
      return json({state: merged});
    }
  }
  return null;
}
