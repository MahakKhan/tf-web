import io, re, sys, glob
files = [f for f in glob.glob('app/**/*.tsx', recursive=True) + glob.glob('components/**/*.tsx')
         if not re.search(r'(layout|Legal|app[\/]privacy|app[\/]terms|app[\/]news[\/]\[slug\]|SavedLink)', f)]
pat = re.compile(r'>([^<>{}]*[A-Za-z]{2}[^<>{}]*)<')
bad = ('=>', ';', '&&', '||', '){', '()', 'return ', 'import ')
n = 0
for f in files:
    s = io.open(f, encoding='utf-8').read()
    if 'import { T' in s or 'from "@/lib/i18n"' in s and False: pass
    def rep(m):
        global n
        t = m.group(1)
        if any(b in t for b in bad): return m.group(0)
        core = t.strip()
        if not core or core.startswith('/') or core.startswith('<'): return m.group(0)
        lead = t[:len(t)-len(t.lstrip())]; trail = t[len(t.rstrip()):]
        n += 1
        return '>' + lead + '<T>' + core + '</T>' + trail + '<'
    s2 = pat.sub(rep, s)
    if s2 != s:
        if 'from "@/lib/i18n"' not in s2:
            # add import after the last top-level import line
            lines = s2.split('\n'); idx = 0
            for i, l in enumerate(lines):
                if l.startswith('import ') or l.startswith('"use client"'): idx = i
            lines.insert(idx + 1, 'import { T } from "@/lib/i18n";')
            s2 = '\n'.join(lines)
        io.open(f, 'w', encoding='utf-8').write(s2)
print('wrapped', n, 'strings in', len(files), 'files')
