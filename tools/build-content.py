#!/usr/bin/env python3
"""Turn content/*.md into data/w*.js.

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
for i, f in enumerate(src, 1):
    data = parse(f.read_text(), f.name)
    js = '/* Generated from content/' + f.name + ' by tools/build-content.py. Edit the .md, not this file. */\n'
    js += ''.join(f'GBO.write({json.dumps(k)}, {json.dumps(v, ensure_ascii=False)});\n' for k, v in data.items())
    out = root / 'data' / f'w{i:02d}.js'
    out.write_text(js)
    files.append((out.name, len(data), sum(v['words'] for v in data.values())))

for name, n, w in files: print(f'{name}: {n} concepts, {w:,} words')
if problems:
    print('\n'.join(problems)); sys.exit(1)
