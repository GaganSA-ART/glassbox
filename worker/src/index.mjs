/* glassbox · Cloudflare Worker entry. Bundles the graph and the engine at deploy time. */
import graph from '../../api/v1/graph.json';
import GBE from '../../js/engine.js';
import {makeHandler} from './app.mjs';

const E = GBE.create(graph);
const handle = makeHandler({E, graph});
export default {fetch: (request, env) => handle(request, env)};
