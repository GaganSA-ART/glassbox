#!/usr/bin/env python3
"""Turn content/*.md into data/written.js (a light index) and data/d/<id>.json (full depths).

Format, per concept:

    @@ concept-id
    say: one-sentence takeaway
    mixup: the common confusion
    toy: interactive key        (optional)
    fig: figure key             (optional)

    ## 1                         one section per depth, 1 to 5
    Body in light markdown: paragraphs, - lists, | tables |, ``` code ```,
    $inline$ and $$display$$ maths, **bold**, *italic*, `code`, [[id]] or [[id|text]].

    ?? A check question
    - wrong option
    - *right option
    >> Why the right answer is right.
"""
import json, re, sys, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
src = sorted((root / 'content').glob('*.md'))
problems = []

def parse(text, fname):
    out = {}
    for block in re.split(r'^@@ ', text, flags=re.M)[1:]:
        head, *rest = block.split('\n', 1)
        cid = head.strip()
        body = rest[0] if rest else ''
        meta_part, *levels = re.split(r'^## (\d)\s*$', body, flags=re.M)
        c = {'d': {}}
        for line in meta_part.strip().splitlines():
            if ':' in line:
                k, v = line.split(':', 1)
                c[k.strip()] = v.strip()
        for n, lv in zip(levels[0::2], levels[1::2]):
            check = None
            m = re.search(r'^\?\? (.+?)\n((?:- .*\n?)+)>> (.+?)\s*$', lv, flags=re.M | re.S)
            if m:
                opts = [o[2:].strip() for o in m.group(2).strip().splitlines()]
                right = [i for i, o in enumerate(opts) if o.startswith('*')]
                if len(right) != 1:
                    problems.append(f'{fname}:{cid} depth {n}: needs exactly one *right option')
                opts = [o.lstrip('*') for o in opts]
                check = {'q': m.group(1).strip(), 'o': opts, 'a': right[0] if right else 0, 'why': m.group(3).strip()}
                lv = lv[:m.start()] + lv[m.end():]
            entry = {'body': lv.strip()}
            if check: entry['check'] = check
            c['d'][int(n)] = entry
        missing = [n for n in range(1, 6) if n not in c['d']]
        if missing: problems.append(f'{fname}:{cid} missing depths {missing}')
        if 'say' not in c: problems.append(f'{fname}:{cid} missing say')
        if cid in out: problems.append(f'duplicate {cid}')
        words = sum(len(x['body'].split()) for x in c['d'].values())
        c['words'] = words
        c['min'] = max(4, round(words / 200))   # reading minutes for all five depths
        out[cid] = c
    return out

files = []
import hashlib
alldata = {}
for f in src:
    data = parse(f.read_text(), f.name)
    for k, v in data.items():
        if k in alldata: problems.append(f'duplicate {k} across files')
        alldata[k] = v
    files.append((f.name, len(data), sum(v['words'] for v in data.values())))

# Full depth bodies load on demand, one small file per idea, so the site stays light
# however much is written. The index loads up front: the takeaway lines, reading time,
# and mention links. The depth-2 checks, for Find my place, sit in data/checks.json.
ddir = root / 'data' / 'd'
ddir.mkdir(exist_ok=True)
for old in ddir.glob('*.json'):
    if old.stem not in alldata: old.unlink()
idx = {}
checks = {}
KEEP_REAL = {'cleaning', 'tables', 'model'}   # shown on the home page
for k, v in sorted(alldata.items()):
    full = {'d': v['d']}
    for x in ('mixup', 'real'):
        if x in v: full[x] = v[x]
    (ddir / f'{k}.json').write_text(json.dumps(full, ensure_ascii=False, separators=(',', ':')))
    lite = {x: v[x] for x in v if x not in ('d', 'mixup', 'real')}
    if k in KEEP_REAL and 'real' in v: lite['real'] = v['real']
    lite['lazy'] = 1
    lite['refs'] = sorted(set(re.findall(r'\[\[([^\]|]+)', json.dumps(v, ensure_ascii=False))) - {k})
    if v['d'][2].get('check'):
        lite['ask'] = 1
        checks[k] = v['d'][2]['check']
    idx[k] = lite
(root / 'data' / 'checks.json').write_text(json.dumps(checks, ensure_ascii=False, separators=(',', ':')))
ver = hashlib.sha256(json.dumps(alldata, sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:10]
js = '/* Generated from content/*.md by tools/build-content.py. Edit the .md files, not this one. */\n'
js += f'GBO.dver = {json.dumps(ver)};\n'
js += ''.join(f'GBO.write({json.dumps(k)}, {json.dumps(v, ensure_ascii=False, separators=(",", ":"))});\n' for k, v in idx.items())
(root / 'data' / 'written.js').write_text(js)
for old in (root / 'data').glob('w[0-9][0-9].js'): old.unlink()

for name, n, w in files: print(f'{name}: {n} concepts, {w:,} words')
if problems:
    print('\n'.join(problems)); sys.exit(1)
