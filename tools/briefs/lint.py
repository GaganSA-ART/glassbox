#!/usr/bin/env python3
"""Lint one glassbox content file against the guide. Usage: lint.py file.md [batch.json]"""
import json, re, sys, pathlib
f = pathlib.Path(sys.argv[1]); text = f.read_text()
import os
_R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
ids = {}
for _f in ('ideas', 'topics'):
    for _l in open(os.path.join(_R, 'ontology', 'nodes', _f + '.jsonl')):
        _o = json.loads(_l); ids[_o['id']] = _o.get('title', '')
expect = None
if len(sys.argv) > 2:
    expect = [x['id'] for x in json.load(open(sys.argv[2]))]
BAN = r'\b(crucial|essential|fundamental|leverage[sd]?|underpin\w*|delve\w*|robust\w*|seamless\w*|pivotal|vital|cornerstone|game-changing|revolutioni[sz]\w*|tapestry|realm)\b|it\'s worth noting|in today\'s world|\bunlock\w*'
P = []
blocks = re.split(r'^@@ ', text, flags=re.M)[1:]
seen = []
for b in blocks:
    head, _, body = b.partition('\n'); cid = head.strip(); seen.append(cid)
    if cid not in ids: P.append(f'{cid}: unknown id')
    meta, *lv = re.split(r'^## (\d)\s*$', body, flags=re.M)
    for k in ('say:', 'mixup:', 'real:'):
        if not re.search('^' + k, meta, re.M): P.append(f'{cid}: missing {k}')
    depths = dict(zip(lv[0::2], lv[1::2]))
    if sorted(depths) != ['1', '2', '3', '4', '5']: P.append(f'{cid}: depths present {sorted(depths)}')
    words = 0
    for n, t in depths.items():
        m = re.search(r'^\?\? (.+?)\n((?:- .*\n?)+)>> (.+?)\s*$', t, flags=re.M | re.S)
        if not m: P.append(f'{cid} depth {n}: missing or malformed check (?? / options / >>)')
        else:
            opts = m.group(2).strip().splitlines()
            if sum(o[2:].startswith('*') for o in opts) != 1: P.append(f'{cid} depth {n}: needs exactly one *right option')
        words += len(t.split())
        if re.search(r'^#{1,6} ', re.sub(r'```.*?```','',t,flags=re.S), re.M): P.append(f'{cid} depth {n}: no # headings inside bodies')
    if words < 700: P.append(f'{cid}: only {words} words, aim for 900-1400')
    for l in re.findall(r'\[\[([^\]|]+)', body):
        if l.strip() not in ids: P.append(f'{cid}: bad link [[{l}]]')
    if '—' in b: P.append(f'{cid}: contains em dash')
    for m in re.finditer(BAN, b, re.I):
        ctx = b[max(0, m.start() - 10):m.end()]
        if 'face unlock' not in ctx.lower(): P.append(f'{cid}: banned word "{m.group(0)}"')
if expect:
    miss = [x for x in expect if x not in seen]
    if miss: P.append(f'missing ideas: {miss}')
print('\n'.join(P) if P else f'OK: {len(blocks)} ideas')
