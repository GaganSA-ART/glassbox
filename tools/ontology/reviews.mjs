/* glassbox · expert reviews
   A review arrives as a GitHub issue (the "Review this" button on every idea page and on every
   link an answer rests on opens one, already filled in). When the maintainer accepts it, he
   writes a small JSON file in ontology/reviews/ and runs tools/apply-review.mjs, which uses the
   functions here to mark the link or page "checked" and credit the reviewer in reviewers.json.

   A review file:
     {"issue": 42,
      "target": "gradient-descent/needs/derivative",          a link (from/type/to) or an idea id (its page)
      "reviewer": {"id": "jane-smith", "name": "Dr Jane Smith",
                   "credentials": "Lecturer in machine learning, University of Leeds",
                   "profile": "https://…"},                    optional
      "source": "src-goodfellow-2016",                         or a new source object, or a list of either
      "why": "…",                                              optional, links only: the corrected reason
      "accepted": "2026-12-08"}                                the day the maintainer accepted it

   Nothing here touches the network, and nothing here needs an account or a database: the review
   lives in a public issue, and the result is a reviewable diff to the plain-text store. */

export const ID = /^[a-z0-9][a-z0-9-]*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SOURCE_KINDS = ['curriculum', 'school', 'paper', 'book', 'web', 'dataset'];

export const isLink = target => typeof target === 'string' && target.split('/').length === 3;

/* Lines in the store are written in one of two styles: compact, or with a space after each comma
   and colon. A changed line keeps the style of the line it replaces, so the diff shows only the change. */
export function lineStyle(line){ return /^\{"[^"]+": /.test(line.trim()) ? 'spaced' : 'compact'; }
export function stringify(value, style = 'compact'){
  if (style === 'compact') return JSON.stringify(value);
  const s = v => Array.isArray(v) ? '[' + v.map(s).join(', ') + ']'
    : v && typeof v === 'object' ? '{' + Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => JSON.stringify(k) + ': ' + s(x)).join(', ') + '}'
    : JSON.stringify(v);
  return s(value);
}

/* A plain slug for a new source's id, from its title and year. */
export const slug = t => String(t).toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').replace(/[_\s]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 40).replace(/-$/, '');

/* Every problem with a review file, in words. An empty list means it can be applied. */
export function problems(review, {nodeIds, edgeIds, sourceIds, reviewers}){
  const p = [];
  if (!review || typeof review !== 'object') return ['the review is not a JSON object'];
  const {target, reviewer: r, accepted} = review;
  if (!Number.isInteger(review.issue) || review.issue < 1) p.push('"issue" must be the number of the GitHub issue the review came from');
  if (typeof target !== 'string' || !target) p.push('"target" must be a link id (from/type/to) or an idea id');
  else if (isLink(target)) { if (!edgeIds.has(target)) p.push(`there is no link ${target} in ontology/edges/`); }
  else if (!nodeIds.has(target)) p.push(`there is no idea called ${target}: a page review names an idea id`);
  if (!r || typeof r !== 'object') p.push('"reviewer" must say who reviewed it: id, name and credentials');
  else {
    if (!ID.test(r.id || '')) p.push('the reviewer id must be lower case letters, digits and hyphens, such as jane-smith');
    if (!(r.name || '').trim()) p.push('the reviewer needs a name to be credited by');
    if (!(r.credentials || '').trim()) p.push('the reviewer\'s credentials are missing: say what makes them able to judge this');
    if (r.profile && !/^https?:\/\/\S+$/.test(r.profile)) p.push('the reviewer\'s profile must be a web address');
    const known = reviewers.find(x => x.id === r.id);
    if (known && known.name !== r.name) p.push(`the reviewer id ${r.id} already belongs to ${known.name}: choose another id`);
    if (known && known.role === 'seed') p.push(`${r.id} is a drafting batch, not a person`);
  }
  const srcs = [].concat(review.source ?? review.sources ?? []);
  if (!srcs.length) p.push('a checked link or page must cite the source it was checked against ("source")');
  srcs.forEach(s => {
    if (typeof s === 'string'){ if (!sourceIds.has(s)) p.push(`unknown source ${s}: give the whole source (kind, title, and a url or year) to add it`); }
    else if (!s || typeof s !== 'object') p.push('each source is a source id or a source object');
    else {
      if (!SOURCE_KINDS.includes(s.kind)) p.push(`a source's kind must be one of ${SOURCE_KINDS.join(', ')}`);
      if (!(s.title || '').trim()) p.push('a source needs a title');
      if (!s.url && !s.year && !s.code) p.push(`say where to find "${s.title || 'the source'}": a url, a year or an ISBN or DOI`);
      if (s.url && !/^https?:\/\/\S+$/.test(s.url)) p.push(`the source url "${s.url}" is not a web address`);
      if (s.id && !/^src-[a-z0-9-]+$/.test(s.id)) p.push(`a source id must look like src-…, not ${s.id}`);
    }
  });
  if (review.why !== undefined){
    if (!isLink(target)) p.push('"why" corrects a link\'s reason; a page is corrected in content/ before the review is applied');
    else if (typeof review.why !== 'string' || review.why.length < 10 || review.why.length > 400) p.push('the corrected "why" must be one sentence of 10 to 400 characters');
  }
  if (!DATE.test(accepted || '')) p.push('"accepted" must be the date the review was accepted, as YYYY-MM-DD');
  return p;
}

/* The sources a review cites, as ids, plus any new source records to add to nodes/sources.jsonl. */
export function resolveSources(review, sources){
  const ids = [], added = [];
  const taken = new Set(sources.map(s => s.id));
  [].concat(review.source ?? review.sources ?? []).forEach(s => {
    if (typeof s === 'string') return ids.push(s);
    const same = sources.find(x => (s.url && x.url === s.url) || (s.code && x.code === s.code)) || added.find(x => (s.url && x.url === s.url) || (s.code && x.code === s.code));
    if (same) return ids.push(same.id);
    let id = s.id || 'src-' + (slug(s.title) || 'source') + (s.year && !s.id ? '-' + s.year : '');
    if (!s.id) { let n = 2, base = id; while (taken.has(id)) id = `${base}-${n++}`; }
    else if (taken.has(id)) return ids.push(id);
    taken.add(id);
    const rec = {id, kind: s.kind, title: s.title};
    ['publisher', 'year', 'url', 'code', 'note'].forEach(k => { if (s[k] !== undefined) rec[k] = s[k]; });
    added.push(rec); ids.push(id);
  });
  return {ids: [...new Set(ids)], added};
}

/* Apply one accepted review to a record (a link or an idea). Returns the new record, or null when
   the review has already been applied. Throws if applying it would lower or overwrite someone's work. */
export function applyToRecord(rec, review, sourceIds){
  const by = review.reviewer.id;
  if (rec.status === 'certified') throw new Error(`${review.target} is already certified; a review cannot change it`);
  if ((rec.status === 'checked') && rec.checked_by && rec.checked_by !== by)
    throw new Error(`${review.target} was already checked by ${rec.checked_by}. A second expert can certify it instead (see ontology/README.md)`);
  const sources = [...new Set([...(rec.sources || []), ...sourceIds])];
  const next = {...rec, status: 'checked', sources, checked_by: by, checked_at: rec.status === 'checked' ? rec.checked_at : review.accepted};
  if (review.why !== undefined) next.why = review.why;
  /* Keep the reading order of fields stable: anything new goes on the end. */
  const ordered = {}; Object.keys(rec).forEach(k => { ordered[k] = next[k]; }); Object.keys(next).forEach(k => { if (!(k in ordered)) ordered[k] = next[k]; });
  return JSON.stringify(ordered) === JSON.stringify(rec) ? null : ordered;
}

/* The reviewer's entry in reviewers.json. New reviewers are credited with their credentials as
   they stated them; only the maintainer can raise someone to "teacher" or "expert", which is what
   certification needs. */
export function reviewerEntry(review, reviewers){
  const r = review.reviewer, known = reviewers.find(x => x.id === r.id);
  if (known){
    const issues = [...new Set([...(known.issues || []), review.issue])];
    return issues.length === (known.issues || []).length ? null : {...known, issues};
  }
  return {id: r.id, name: r.name.trim(), role: 'reviewer', credentials: r.credentials.trim(), ...(r.profile ? {profile: r.profile} : {}),
    issues: [review.issue], note: 'Reviewed through a public GitHub issue. Credentials are as the reviewer stated them; the maintainer has not verified them.'};
}

/* Whether a store already reflects a review: the validator uses this so an accepted review can
   never sit in ontology/reviews/ without having been applied. */
export function applied(review, rec){
  if (!rec) return false;
  return ['checked', 'certified'].includes(rec.status) && rec.checked_by === review.reviewer.id && (review.why === undefined || rec.why === review.why);
}
