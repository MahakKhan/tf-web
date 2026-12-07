import io, re, glob
files = glob.glob('app/**/*.tsx', recursive=True) + glob.glob('components/**/*.tsx')
for f in files:
    s = io.open(f, encoding='utf-8').read()
    s2 = re.sub(r'<option([^>]*)><T>(.*?)</T></option>', r'<Opt\1>\2</Opt>', s)
    if s2 != s:
        s2 = s2.replace('import { T } from "@/lib/i18n";', 'import { T, Opt } from "@/lib/i18n";')
        io.open(f, 'w', encoding='utf-8').write(s2)
        print('opt', f)
