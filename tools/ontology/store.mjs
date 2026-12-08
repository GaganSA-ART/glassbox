/* glassbox · reading the ontology store
   The store is plain text in ontology/, so that every change is a reviewable diff:
     vocab/   the controlled vocabularies (link types, turns, bases, subjects, stages …)
     nodes/   one JSON object per line: ideas, school topics, sources
     edges/   one JSON object per line: typed links, each with its reason and trust status
   Order in the files is meaningful (it is the reading order), so tools preserve it. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

/* GLASSBOX_ROOT points the tools at a copy of the repository; the review tests use it to check a store they changed. */
export const ROOT = process.env.GLASSBOX_ROOT ? path.resolve(process.env.GLASSBOX_ROOT) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const STORE = path.join(ROOT, 'ontology');

export const STATUSES = ['proposed', 'draft', 'checked', 'certified'];

export function readJsonl(file){
  const text = fs.readFileSync(file, 'utf8');
  return text.split('\n').map((line, i) => [line.trim(), i + 1]).filter(([l]) => l && !l.startsWith('//'))
    .map(([l, n]) => { try { return Object.assign(JSON.parse(l), {}); } catch (e){ throw new Error(`${path.relative(ROOT, file)}:${n}: ${e.message}`); } });
}
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const lines = (dir, name) => { const f = path.join(STORE, dir, name); return fs.existsSync(f) ? readJsonl(f) : []; };

export const edgeId = e => `${e.from}/${e.type}/${e.to}`;

export function loadStore(){
  const v = name => readJson(path.join(STORE, 'vocab', name + '.json'));
  const vocab = {
    linkTypes: v('link-types'), turns: v('turns'), bases: v('bases'), layout: v('layout'), depths: v('depths'),
    kinds: v('kinds'), gates: v('gates'), fields: v('fields'), stages: v('stages'), subjects: v('subjects'),
    landmarks: v('landmarks'), roles: v('roles'), schoolTerms: v('school-terms')
  };
  const ideas = lines('nodes', 'ideas.jsonl'), topics = lines('nodes', 'topics.jsonl'), sources = lines('nodes', 'sources.jsonl'), goals = lines('nodes', 'goals.jsonl');
  const edgeFiles = fs.readdirSync(path.join(STORE, 'edges')).filter(f => f.endsWith('.jsonl')).sort();
  const edges = edgeFiles.flatMap(f => lines('edges', f).map(e => Object.assign(e, {_file: 'edges/' + f})));
  const reviewers = readJson(path.join(STORE, 'reviewers.json'));
  return {vocab, ideas, topics, sources, goals, edges, reviewers};
}

/* Live edges are everything that is not merely proposed. */
export const live = e => e.status !== 'proposed';
