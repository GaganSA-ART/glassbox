/* One node with its typed neighbourhood, as served at /api/v1/nodes/<id>.json.
   Shared by the compiler (which writes the files for the repository) and the hosted engine
   (which serves them on demand, so the site stays small). */
export function nodeIndex(graph){
  const LT = Object.fromEntries(graph.vocab.linkTypes.map(t => [t.id, t]));
  const title = Object.fromEntries(graph.nodes.map(n => [n.id, n.title]));
  const byNode = {};
  graph.edges.forEach(e => { (byNode[e.from] = byNode[e.from] || {out: [], in: []}).out.push(e); (byNode[e.to] = byNode[e.to] || {out: [], in: []}).in.push(e); });
  const nodes = Object.fromEntries(graph.nodes.map(n => [n.id, n]));
  const brief = (e, other, label) => ({id: e.id, type: e.type, label, node: other, title: title[other], ...(e.why ? {why: e.why} : {}), status: e.status});
  return id => {
    const n = nodes[id]; if (!n) return null;
    const b = byNode[id] || {out: [], in: []};
    return {node: n, out: b.out.map(e => brief(e, e.to, LT[e.type].label)), in: b.in.map(e => brief(e, e.from, LT[e.type].inverse)), version: graph.version};
  };
}
