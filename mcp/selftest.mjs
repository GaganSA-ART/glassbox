#!/usr/bin/env node
/* Starts the MCP server and talks to it with a real MCP client. Fails if any tool misbehaves. */
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const c = new Client({name: 'glassbox-selftest', version: '1'});
await c.connect(new StdioClientTransport({command: process.execPath, args: [path.join(here, 'server.mjs')]}));
const fails = [];
const expect = async (name, args, test, label) => {
  const r = await c.callTool({name, arguments: args}); const t = (r.content[0] || {}).text || '';
  if (!test(t, r)) fails.push(`${name} ${JSON.stringify(args)}: ${label}\n${t.slice(0, 300)}`);
};
const tools = (await c.listTools()).tools.map(t => t.name);
['ask', 'find', 'get', 'connect', 'school_topics'].forEach(n => { if (!tools.includes(n)) fails.push(`missing tool ${n}`); });
await expect('ask', {question: 'Where does the periodic table fit?'}, t => /Chemistry/.test(t) && /Links used: ch-periodic-table\//.test(t), 'grounded fit answer with its links');
/* Search by meaning (data/meaning.json), as on the site: a question in a learner's own words finds the idea. */
await expect('ask', {question: 'Is the ten percent of the brain myth true?'}, t => /ten percent of the brain/i.test(t.split('\n').slice(0, 3).join(' ')), 'answers by meaning, like the site');
await expect('find', {query: 'vectors'}, t => /^vector · Vector/m.test(t), 'finds the idea');
await expect('get', {id: 'gradient-descent'}, t => /Links in:/.test(t) && /\[draft\]/.test(t), 'node with typed links and trust');
await expect('connect', {from: 'ph-displacement', to: 'gradient-descent'}, t => /Derivative/.test(t), 'route through the derivative');
await expect('connect', {from: 'a flibbertigibbet', to: 'attention'}, (t, r) => r.isError && /Could not find/.test(t), 'admits an unknown name');
await expect('school_topics', {subject: 'ph', year: 10}, t => /topics in Physics taught in Year 10/.test(t), 'lists topics by year');
const about = await c.readResource({uri: 'glassbox://about'});
if (!/glassbox/.test(about.contents[0].text)) fails.push('about resource');
await c.close();
if (fails.length){ console.error(`MCP self-test: ${fails.length} failed\n` + fails.join('\n\n')); process.exit(1); }
console.log(`MCP self-test: ${tools.length} tools and resources answer correctly.`);
