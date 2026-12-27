"""Package the local-only version in one file with no hosting or setup needed."""
import base64
import re
from pathlib import Path

root = Path(__file__).parent
def read(name):
    return (root / name.split('?')[0]).read_text(encoding="utf-8")
def data(name, mime):
    return "data:" + mime + ";base64," + base64.b64encode((root/name).read_bytes()).decode()

page = read("index.html")
page = re.sub(r'<link rel="manifest".*?>', '', page)
page = re.sub(r'href="(icons/[^"]+)"', lambda m: 'href="' + data(m[1],"image/png") + '"', page)
page = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: '<style>\n' + read(m[1]) + '\n</style>', page)
page = re.sub(r'url\((fonts/[\w.-]+)\)', lambda m: 'url(' + data(m[1],"font/ttf") + ')', page)
page = page.replace('<script src="firebase-config.js?v=2"></script>', '<script>window.LKC_FIREBASE=null;</script>')
page = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>\n' + read(m[1]) + '\n</script>', page)
page = page.replace("db=await window.claude?.use?.('db');", "db=null;")
page = page.replace("const KID=(new URLSearchParams(location.search).get('kid')||'').replace(/[^A-Za-z0-9]/g,'');", "const KID='';")
page += '\n<!--\n' + '\n'.join(read('fonts/'+f+'-OFL.txt') for f in ['fredoka','nunito'])+'\n-->\n'
(root.parent / 'Little-Kitty-Cafe.html').write_text(page, encoding="utf-8")
