#!/usr/bin/env python3
"""Score every idea page against the depth contract in docs/writing-style.md.

Each depth must add something the one before it did not. This tool checks the parts of that
contract a script can see: enough substance at each depth, a worked example at depth 3, maths or
code at depth 4, dated landmarks at depth 5, links onward, and the house style. It cannot judge
whether a page keeps one thread or reads well; that is the reviewer's job.

  python3 tools/audit-depth.py                 # summary and the 25 thinnest pages
  python3 tools/audit-depth.py --top 60        # more of the worst list
  python3 tools/audit-depth.py --ids a,b,c     # full report for some pages
  python3 tools/audit-depth.py --json out.json # every page's scores, for the weekly run

It reports; it never fails the build.
"""
import argparse, glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Prose words only: code, display maths and numbers are not counted, so depths 3 and 4, which
# carry their substance in worked tables and code, have lower prose minimums.
MIN_WORDS = {1: 150, 2: 250, 3: 220, 4: 250, 5: 300}
MIN_TOTAL = 1200
BANNED = ['crucial', 'essential', 'fundamental', 'leverage', 'underpin', 'delve', 'robust',
          'seamless', 'pivotal', 'vital', 'cornerstone', 'game-changing', 'revolutionise']


def pages():
    """Yield (id, file, {depth: body}) from content/*.md, leaving out each depth's question."""
    for f in sorted(glob.glob(os.path.join(ROOT, 'content', '*.md'))):
        text = open(f, encoding='utf-8').read()
        for block in re.split(r'^@@ ', text, flags=re.M)[1:]:
            pid = block.split('\n', 1)[0].strip()
            depths = {}
            for m in re.finditer(r'^## ([1-5])\s*\n(.*?)(?=^## [1-5]\s*$|\Z)', block, re.M | re.S):
                body = m.group(2).split('\n?? ', 1)[0]
                depths[int(m.group(1))] = body.strip()
            yield pid, os.path.basename(f), depths


def words(s):
    s = re.sub(r'```.*?```', ' ', s, flags=re.S)          # code is counted separately
    s = re.sub(r'\$\$.*?\$\$', ' ', s, flags=re.S)
    return len(re.findall(r"[A-Za-z][A-Za-z'’-]*", s))


def checks(d):
    """Return a list of (name, passed) for one page."""
    w = {k: words(d.get(k, '')) for k in range(1, 6)}
    out = []
    for k in range(1, 6):
        out.append((f'depth {k} has at least {MIN_WORDS[k]} words (has {w[k]})', w[k] >= MIN_WORDS[k]))
    out.append((f'whole page at least {MIN_TOTAL} words (has {sum(w.values())})', sum(w.values()) >= MIN_TOTAL))
    out.append(('depth 5 is not shorter than depth 2', w[5] >= w[2]))
    d3 = d.get(3, '')
    nums = len(re.findall(r'\d', d3))
    out.append(('depth 3 works an example with real numbers (a table or a chain of = and ≈)',
                ('|---' in d3 or len(re.findall(r'[=≈]', d3)) >= 3) and nums >= 12))
    d4 = d.get(4, '')
    out.append(('depth 4 shows the maths or the code', '```' in d4 or '$$' in d4 or '|---' in d4))
    years = set(re.findall(r'\b(1[6-9]\d\d|20[0-2]\d)\b', d.get(5, '')))
    out.append((f'depth 5 names at least 3 dated landmarks (has {len(years)})', len(years) >= 3))
    out.append(('depth 5 says what is still open or argued',
                bool(re.search(r'\b(open|argue|disagree|debate|unclear|unknown|unsolved|critics)', d.get(5, ''), re.I))))
    for k in (2, 3, 4, 5):
        out.append((f'depth {k} links to another idea', '[[' in d.get(k, '')))
    allt = '\n'.join(d.values())
    out.append(('no em dashes', '—' not in allt))
    hit = [b for b in BANNED if re.search(r'\b' + b, allt, re.I)]
    out.append(('no banned words' + (f' (found {", ".join(hit)})' if hit else ''), not hit))
    return out, w


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--top', type=int, default=25)
    ap.add_argument('--ids')
    ap.add_argument('--json')
    a = ap.parse_args()
    ideas = {}
    path = os.path.join(ROOT, 'ontology', 'nodes', 'ideas.jsonl')
    for line in open(path, encoding='utf-8'):
        o = json.loads(line); ideas[o['id']] = o
    rows = []
    for pid, f, d in pages():
        if pid not in ideas:
            continue
        c, w = checks(d)
        score = sum(p for _, p in c) / len(c)
        rows.append({'id': pid, 'file': f, 'turn': ideas[pid].get('turn'), 'score': round(score, 3),
                     'words': [w[k] for k in range(1, 6)], 'failed': [n for n, p in c if not p]})
    if a.json:
        json.dump(rows, open(a.json, 'w'), indent=1)
    if a.ids:
        want = a.ids.split(',')
        for r in rows:
            if r['id'] in want:
                print(f"{r['id']}  score {r['score']:.0%}  words by depth {r['words']} = {sum(r['words'])}")
                for n in r['failed']:
                    print('   needs:', n)
                if not r['failed']:
                    print('   meets the contract')
        return
    rows.sort(key=lambda r: (r['score'], sum(r['words'])))
    n = len(rows)
    full = sum(1 for r in rows if not r['failed'])
    med = sorted(sum(r['words']) for r in rows)[n // 2]
    print(f'{n} pages · {full} meet the whole contract · median {med} words a page')
    print(f"depth 5 shorter than depth 2 on {sum(1 for r in rows if r['words'][4] < r['words'][1])} pages")
    for k in range(5):
        print(f'  depth {k+1}: median {sorted(r["words"][k] for r in rows)[n // 2]} words, '
              f'{sum(1 for r in rows if r["words"][k] < MIN_WORDS[k+1])} below {MIN_WORDS[k+1]}')
    print(f'\nThinnest {a.top} (fix these first):')
    for r in rows[:a.top]:
        print(f"  {r['score']:.0%}  {r['id']:<28} {sum(r['words']):>5} words  {r['file']}")


if __name__ == '__main__':
    main()
