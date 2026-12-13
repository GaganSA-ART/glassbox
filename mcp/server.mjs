#!/usr/bin/env node
/* glassbox · MCP server (stdio)
   Lets any AI assistant that speaks the Model Context Protocol answer from the glassbox graph.

     node mcp/server.mjs                         uses api/v1/graph.json from this repository
     GLASSBOX_GRAPH=/path/graph.json node mcp/server.mjs

   Add to an assistant's MCP settings:
     {"mcpServers": {"glassbox": {"command": "node", "args": ["/path/to/glassbox/mcp/server.mjs"]}}} */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {Server} from '@modelcontextprotocol/sdk/server/index.js';
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js';
import {ListToolsRequestSchema, CallToolRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema} from '@modelcontextprotocol/sdk/types.js';
import {SERVER_INFO, INSTRUCTIONS, TOOLS, RESOURCES, callTool, readResource} from './tools.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const GBE = require(path.join(ROOT, 'js/engine.js'));
const graph = JSON.parse(fs.readFileSync(process.env.GLASSBOX_GRAPH || path.join(ROOT, 'api/v1/graph.json'), 'utf8'));
const E = GBE.create(graph);
/* Search by meaning, as on the site, when the repository's data/meaning.json is there. */
const MEANING = process.env.GLASSBOX_MEANING || path.join(ROOT, 'data/meaning.json');
try { if (fs.existsSync(MEANING)) E.useMeaning(JSON.parse(fs.readFileSync(MEANING, 'utf8'))); } catch (e) { console.error('meaning not loaded:', e.message); }

const server = new Server(SERVER_INFO, {capabilities: {tools: {}, resources: {}}, instructions: INSTRUCTIONS});
server.setRequestHandler(ListToolsRequestSchema, async () => ({tools: TOOLS}));
server.setRequestHandler(CallToolRequestSchema, async req => callTool(E, req.params.name, req.params.arguments || {}));
server.setRequestHandler(ListResourcesRequestSchema, async () => ({resources: RESOURCES}));
server.setRequestHandler(ReadResourceRequestSchema, async req => {
  const r = RESOURCES.find(x => x.uri === req.params.uri), body = r && readResource(E, graph, r.uri);
  if (!body) throw new Error(`Unknown resource ${req.params.uri}`);
  return {contents: [{uri: r.uri, mimeType: r.mimeType, text: body}]};
});
await server.connect(new StdioServerTransport());
