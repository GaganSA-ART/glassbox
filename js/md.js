/* glassbox · a small, strict renderer for the writing format.
   Paragraphs, - lists, 1. lists, | tables |, ``` code ```, $$display$$ and $inline$ maths, ### step titles in ::: steps runs,
   **bold**, *italic*, `code`, and [[id]] / [[id|text]] references to other ideas. MIT. */
(() => {
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function math(tex, display){
  if (window.katex){
    try { return katex.renderToString(tex, {displayMode: display, throwOnError: false, output: 'html'}); } catch (e) {}
  }
  return `<code>${esc(tex)}</code>`;
}

function inline(s, refFn){
  const keep = [];
  const hold = html => `\u0000${keep.push(html) - 1}\u0000`;
  s = s.replace(/\\([*$])/g, (_, c) => hold(c));
  s = s.replace(/\\([*$])/g, (_, c) => hold(c));
  s = s.replace(/`([^`]+)`/g, (_, c) => hold(`<code>${esc(c)}</code>`));
  s = s.replace(/\$([^$\n]+?)\$/g, (_, t) => hold(math(t, false)));
  s = s.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (_, id, txt) => hold(refFn(id, txt)));
  s = esc(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\n]+?)\*(?!\w)/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[+i]);
}

function render(src, refFn = (id, t) => esc(t || id)){
  const lines = src.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  const para = [];
  const flush = () => { if (para.length){ out.push(`<p>${inline(para.join(' '), refFn)}</p>`); para.length = 0; } };
  while (i < lines.length){
    const ln = lines[i];
    if (/^```/.test(ln)){
      flush(); const code = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
      i++; out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`); continue;
    }
    if (/^\$\$/.test(ln.trim())){
      flush(); let tex = ln.trim().slice(2);
      if (tex.endsWith('$$')) tex = tex.slice(0, -2);
      else { i++; while (i < lines.length && !lines[i].trim().endsWith('$$')) tex += '\n' + lines[i++]; if (i < lines.length) tex += '\n' + lines[i].trim().slice(0, -2); }
      i++; out.push(`<div class="math-d">${math(tex.trim(), true)}</div>`); continue;
    }
    if (/^\|/.test(ln)){
      flush(); const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = r => r.trim().replace(/^\||\|$/g, '').split(/\|(?![^\[]*\]\])/).map(c => c.trim());
      const body = rows.filter(r => !/^\|[\s:|-]+\|$/.test(r.trim()));
      const [h, ...rest] = body;
      out.push(`<div class="tbl"><table><thead><tr>${cells(h).map(c => `<th>${inline(c, refFn)}</th>`).join('')}</tr></thead><tbody>${
        rest.map(r => `<tr>${cells(r).map(c => `<td>${inline(c, refFn)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^(- |\d+\. )/.test(ln)){
      flush(); const ordered = /^\d/.test(ln), items = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])){
        let item = lines[i].replace(/^(- |\d+\. )/, ''); i++;
        while (i < lines.length && /^ {2,}\S/.test(lines[i])) item += ' ' + lines[i++].trim();
        items.push(`<li>${inline(item, refFn)}</li>`);
      }
      out.push(ordered ? `<ol>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`); continue;
    }
    /* A run of steps (::: steps ... :::), each starting with ### title. Read as headed paragraphs;
       a page with a step-through figure turns the run into one (js/explore.js). */
    if (/^:::\s*steps\s*$/.test(ln.trim())){ flush(); out.push('<div class="steps">'); i++; continue; }
    if (/^:::\s*$/.test(ln.trim())){ flush(); out.push('</div>'); i++; continue; }
    if (/^### /.test(ln)){ flush(); out.push(`<h3>${inline(ln.slice(4).trim(), refFn)}</h3>`); i++; continue; }
    if (!ln.trim()){ flush(); i++; continue; }
    para.push(ln.trim()); i++;
  }
  flush();
  return out.join('\n');
}

window.GBMD = {render, inline, esc};
})();
