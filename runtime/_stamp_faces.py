# Loopback Host faces. No LAN dump.
from urllib.request import Request, urlopen
def get(path, host):
    r = Request('http://127.0.0.1:8095' + path, headers={'Host': host})
    try:
        with urlopen(r, timeout=8) as s:
            b = s.read().decode('utf-8', 'replace')
            return s.status, b
    except Exception as e:
        return 0, str(e)
checks = [
    ('hud.primals.eco', '/', 'GIS'),
    ('hud.primals.eco', '/senses', 'GIS'),
    ('primal.eco', '/', 'GAIA@HOME'),
    ('primal.eco', '/me', 'origin'),
    ('hud.nestgate.io', '/', 'RSS SPINE'),
    ('gaia.nestgate.io', '/', 'VITRUVIAN'),
    ('gaia.primals.eco', '/', 'VITRUVIAN'),
    ('nestgate.io', '/', 'TRANS'),
]
for h, p, needle in checks:
    c, b = get(p, h)
    print(h, p, c, needle, needle.lower() in b.lower() or needle in b)
c, b = get('/sitemap.xml', 'hud.nestgate.io')
print('hud.nestgate sitemap', c, 'hud.nestgate.io/' in b, 'detroit' not in b)
c, b = get('/sitemap.xml', 'gaia.nestgate.io')
print('gaia.nestgate sitemap', c, 'gaia.nestgate.io/' in b)
