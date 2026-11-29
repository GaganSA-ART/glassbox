/* Accounts, end to end without the network: a real SQLite database standing in for D1, and a
   fake Google that hands back a signed-looking ID token. Run with: npm run test:accounts */
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {accounts, mergeProgress, providers, newSaveCode, normaliseCode} from '../src/accounts.mjs';

/* A small D1 look-alike over node:sqlite: prepare().bind().run()/first()/all() and batch(). */
function fakeD1(){
  const db = new DatabaseSync(':memory:');
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    run: async () => { db.prepare(sql).run(...args); return {success: true}; },
    first: async () => db.prepare(sql).get(...args) || null,
    all: async () => ({results: db.prepare(sql).all(...args)})
  });
  return {prepare: sql => stmt(sql), batch: async list => { for (const s of list) await s.run(); return []; }, raw: db};
}
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const idToken = claims => `${b64({alg: 'RS256'})}.${b64(claims)}.sig`;

const env = {DB: fakeD1(), GOOGLE_CLIENT_ID: 'gid', GOOGLE_CLIENT_SECRET: 'gsecret'};
let tokenRequest = null;
const fakeFetch = async (url, init) => {
  tokenRequest = {url, body: Object.fromEntries(new URLSearchParams(init.body))};
  return new Response(JSON.stringify({id_token: idToken({iss: 'https://accounts.google.com', aud: 'gid', sub: 'g-123', given_name: 'Asha', name: 'Asha Rao', exp: Math.floor(Date.now() / 1000) + 600})}), {status: 200});
};
const ORIGIN = 'https://glassbox.page';
const req = (path, {method = 'GET', cookie = '', body, origin} = {}) => new Request(ORIGIN + path, {method, body, headers: {...(cookie ? {Cookie: cookie} : {}), ...(origin ? {Origin: origin} : {})}});
const call = (path, opts) => { const r = req(path, opts); return accounts(r, new URL(r.url), env, fakeFetch); };
const setCookies = res => res.headers.getSetCookie();
const cookieValue = (res, name) => (setCookies(res).find(c => c.startsWith(name + '=')) || '').split(';')[0];

let ok = 0; const t = async (name, fn) => { await fn(); ok++; console.log('  ✓', name); };

await t('only configured providers are offered', async () => {
  assert.deepEqual(providers(env), {google: true, apple: false});
  const me = await (await call('/api/me')).json();
  assert.equal(me.user, null); assert.deepEqual(me.providers, {google: true, apple: false, code: true});
  assert.equal((await call('/auth/apple')).status, 404);
});

let session = '';
await t('Google sign-in: redirect, state check, code exchange, session', async () => {
  const start = await call('/auth/google?back=' + encodeURIComponent('#idea/backprop'));
  assert.equal(start.status, 302);
  const to = new URL(start.headers.get('Location'));
  assert.equal(to.origin, 'https://accounts.google.com');
  assert.equal(to.searchParams.get('scope'), 'openid profile', 'no email scope is asked for');
  assert.equal(to.searchParams.get('code_challenge_method'), 'S256');
  const flow = cookieValue(start, '__Host-gbo');
  assert.ok(setCookies(start)[0].includes('HttpOnly') && setCookies(start)[0].includes('Secure'));

  const bad = await call(`/auth/google/callback?code=c1&state=wrong`, {cookie: flow});
  assert.equal(bad.headers.get('Location'), '/?signin=failed', 'a forged state is refused');

  const done = await call(`/auth/google/callback?code=c1&state=${to.searchParams.get('state')}`, {cookie: flow});
  assert.equal(done.status, 302);
  assert.equal(done.headers.get('Location'), '/#idea/backprop', 'returns to where the reader was');
  assert.equal(tokenRequest.body.code_verifier.length > 30, true, 'PKCE verifier is sent');
  session = cookieValue(done, '__Host-gb');
  assert.ok(session.length > 20);
  const me = await (await call('/api/me', {cookie: session})).json();
  assert.deepEqual(me.user, {name: 'Asha', provider: 'google'});
  const row = env.DB.raw.prepare('SELECT * FROM users').get();
  assert.equal(row.sub, 'g-123'); assert.equal(Object.keys(row).includes('email'), false, 'no email column at all');
  const s = env.DB.raw.prepare('SELECT token FROM sessions').get();
  assert.notEqual(s.token, session.split('=')[1], 'only a hash of the token is stored');
});

await t('a token for another app is refused', async () => {
  const saved = fakeFetch;
  const start = await call('/auth/google'); const flow = cookieValue(start, '__Host-gbo'); const st = new URL(start.headers.get('Location')).searchParams.get('state');
  const evil = async () => new Response(JSON.stringify({id_token: idToken({iss: 'https://accounts.google.com', aud: 'someone-else', sub: 'x', exp: Math.floor(Date.now() / 1000) + 600})}));
  const r = new Request(`${ORIGIN}/auth/google/callback?code=c&state=${st}`, {headers: {Cookie: flow}});
  const res = await accounts(r, new URL(r.url), env, evil);
  assert.equal(res.headers.get('Location'), '/?signin=failed'); void saved;
});

await t('Apple: the client secret is a valid ES256 token signed with your key', async () => {
  const {privateKey, publicKey} = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, true, ['sign', 'verify']);
  const der = Buffer.from(await crypto.subtle.exportKey('pkcs8', privateKey)).toString('base64');
  const pem = `-----BEGIN PRIVATE KEY-----\n${der.match(/.{1,64}/g).join('\n')}\n-----END PRIVATE KEY-----`;
  const aenv = {DB: fakeD1(), APPLE_CLIENT_ID: 'page.glassbox.signin', APPLE_TEAM_ID: 'TEAM123456', APPLE_KEY_ID: 'KEY1234567', APPLE_PRIVATE_KEY: pem};
  let sent = null;
  const appleFetch = async (url, init) => { sent = Object.fromEntries(new URLSearchParams(init.body)); return new Response(JSON.stringify({id_token: idToken({iss: 'https://appleid.apple.com', aud: 'page.glassbox.signin', sub: 'apple-1', exp: Math.floor(Date.now() / 1000) + 600})})); };
  const go = (path, cookie) => { const r = new Request(ORIGIN + path, {headers: cookie ? {Cookie: cookie} : {}}); return accounts(r, new URL(r.url), aenv, appleFetch); };
  const start = await go('/auth/apple'); const to = new URL(start.headers.get('Location'));
  assert.equal(to.origin, 'https://appleid.apple.com'); assert.equal(to.searchParams.get('scope'), null, 'no name or email scope');
  const done = await go(`/auth/apple/callback?code=a1&state=${to.searchParams.get('state')}`, cookieValue(start, '__Host-gbo'));
  assert.ok(cookieValue(done, '__Host-gb').length > 20, 'signed in');
  const [h, p, sig] = sent.client_secret.split('.');
  assert.deepEqual(JSON.parse(Buffer.from(h, 'base64url')), {alg: 'ES256', kid: 'KEY1234567'});
  const claims = JSON.parse(Buffer.from(p, 'base64url'));
  assert.equal(claims.iss, 'TEAM123456'); assert.equal(claims.sub, 'page.glassbox.signin'); assert.equal(claims.aud, 'https://appleid.apple.com');
  assert.ok(await crypto.subtle.verify({name: 'ECDSA', hash: 'SHA-256'}, publicKey, Buffer.from(sig, 'base64url'), new TextEncoder().encode(`${h}.${p}`)), 'signature verifies');
});

await t('progress: save, merge from a second device, unmark wins when newer', async () => {
  assert.equal((await call('/api/progress')).status, 401);
  const put = (state, origin = ORIGIN) => call('/api/progress', {method: 'PUT', cookie: session, origin, body: JSON.stringify({state})});
  let r = await (await put({t: 100, done: {a: 10, b: 20}, checks: {'a#1': 0}, depth: 3, last: 'b'})).json();
  assert.deepEqual(Object.keys(r.state.done).sort(), ['a', 'b']);
  r = await (await put({t: 200, done: {c: 150}, gone: {a: 160}, checks: {'c#1': 2}, depth: 2, last: 'c'})).json();
  assert.deepEqual(Object.keys(r.state.done).sort(), ['b', 'c'], 'a was unmarked later on the second device');
  assert.deepEqual(r.state.checks, {'a#1': 0, 'c#1': 2});
  assert.equal(r.state.depth, 2); assert.equal(r.state.last, 'c');
  r = await (await put({t: 150, done: {a: 170}, depth: 5})).json();
  assert.ok(r.state.done.a, 'marked again after the unmark, so it is back');
  assert.equal(r.state.depth, 2, 'an older record does not overwrite newer settings');
  assert.equal((await put({t: 1}, 'https://evil.example')).status, 403, 'other sites cannot write progress');
  assert.equal((await call('/api/progress', {method: 'PUT', cookie: session, body: 'x'.repeat(70000)})).status, 413);
});

await t('merge is safe with missing or odd records', async () => {
  assert.deepEqual(mergeProgress(null, null), {t: 0, done: {}, gone: {}, checks: {}});
  assert.deepEqual(mergeProgress({done: {x: 5}}, {}).done, {x: 5});
});

await t('save codes: create one, use it on another device, typos refused', async () => {
  const codes = new Set(Array.from({length: 2000}, newSaveCode));
  assert.equal(codes.size, 2000, 'codes do not repeat');
  for (const c of codes) assert.match(c, /^[2-9A-HJ-NP-Z]{4}(-[2-9A-HJ-NP-Z]{4}){3}$/, 'no 0, 1, I, L or O to confuse');
  assert.equal((await call('/auth/code/new', {method: 'POST', origin: 'https://evil.example'})).status, 403);
  const made = await call('/auth/code/new', {method: 'POST', origin: ORIGIN});
  const {code} = await made.json(); const first = cookieValue(made, '__Host-gb');
  const me = await (await call('/api/me', {cookie: first})).json();
  assert.deepEqual(me.user, {name: null, provider: 'code'}); assert.equal(me.providers.code, true);
  await call('/api/progress', {method: 'PUT', cookie: first, origin: ORIGIN, body: JSON.stringify({state: {t: 5, done: {neuron: 5}}})});
  const row = env.DB.raw.prepare("SELECT sub FROM users WHERE provider = 'code'").get();
  assert.ok(!row.sub.includes(normaliseCode(code)), 'the code itself is never stored');
  const typed = code.toLowerCase().replace(/-/g, ' ');
  const other = await call('/auth/code', {method: 'POST', origin: ORIGIN, body: JSON.stringify({code: typed})});
  assert.equal(other.status, 200, 'lower case and spaces are fine');
  const second = cookieValue(other, '__Host-gb');
  const p = await (await call('/api/progress', {cookie: second})).json();
  assert.ok(p.state.done.neuron, 'the other device sees the same progress');
  assert.equal((await call('/auth/code', {method: 'POST', origin: ORIGIN, body: JSON.stringify({code: 'ABCD-EFGH-JKMN-PQRS'})})).status, 404);
  assert.equal((await call('/auth/code', {method: 'POST', origin: ORIGIN, body: JSON.stringify({code: '123'})})).status, 400);
  await call('/api/me', {method: 'DELETE', cookie: second, origin: ORIGIN});
});

await t('sign out, then delete everything', async () => {
  const start = await call('/auth/google'); const flow = cookieValue(start, '__Host-gbo'); const st = new URL(start.headers.get('Location')).searchParams.get('state');
  const second = cookieValue(await call(`/auth/google/callback?code=c2&state=${st}`, {cookie: flow}), '__Host-gb');
  assert.equal(env.DB.raw.prepare('SELECT COUNT(*) n FROM users').get().n, 1, 'same person, same account');
  const out = await call('/auth/logout', {method: 'POST', cookie: second, origin: ORIGIN});
  assert.ok(setCookies(out)[0].includes('Max-Age=0'));
  assert.equal((await (await call('/api/me', {cookie: second})).json()).user, null);
  assert.equal((await call('/api/me', {method: 'DELETE', cookie: session, origin: 'https://evil.example'})).status, 403);
  assert.equal((await call('/api/me', {method: 'DELETE', cookie: session, origin: ORIGIN})).status, 200);
  for (const table of ['users', 'sessions', 'progress']) assert.equal(env.DB.raw.prepare(`SELECT COUNT(*) n FROM ${table}`).get().n, 0, `${table} is empty`);
});

console.log(`accounts: ${ok} checks pass`);
