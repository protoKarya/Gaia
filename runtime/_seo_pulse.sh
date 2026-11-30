#!/bin/sh
# Loopback SEO doors. No public DNS required.
set -e
echo SEO_PULSE
python3 - <<'PY'
import urllib.request, json
def get(path, host='hud.primals.eco'):
    req=urllib.request.Request('http://127.0.0.1:8095'+path, headers={'Host':host})
    try:
        with urllib.request.urlopen(req, timeout=8) as r:
            body=r.read()
            return r.status, body.decode('utf-8','replace')
    except Exception as e:
        return 0, str(e)
doors=[
    ('hud.primals.eco','/robots.txt'),
    ('hud.primals.eco','/sitemap.xml'),
    ('hud.primals.eco','/dc933adf625c4dea96d5ed21dc6b399b.txt'),
    ('detroit.primals.eco','/robots.txt'),
    ('detroit.primals.eco','/sitemap.xml'),
    ('detroit.primals.eco','/de552b8179f84854854cd2e02788a130.txt'),
    ('detroit.primals.eco','/'),
    ('sporeprint.primals.eco','/0CB4A351F4F113D99E0E1970B2AA29A6.txt'),
    ('sporeprint.primals.eco','/'),
    ('tuebor.primals.eco','/f30f6e41e4354a6db678aa4790c57288.txt'),
    ('nestgate.io','/robots.txt'),
    ('nestgate.io','/sitemap.xml'),
    ('hud.primals.eco','/cellmembrane'),
    ('hud.primals.eco','/amoeba'),
    ('hud.primals.eco','/alexandria'),
]
for host,path in doors:
    code, body = get(path, host)
    snip = body[:80].replace('\n',' ')
    print(f'{code} {host}{path} :: {snip}')
# IndexNow ping — public key, public urls
key='dc933adf625c4dea96d5ed21dc6b399b'
payload=json.dumps({
  'host':'hud.primals.eco',
  'key':key,
  'keyLocation':'https://hud.primals.eco/'+key+'.txt',
  'urlList':[
    'https://hud.primals.eco/senses',
    'https://hud.primals.eco/alexandria',
    'https://hud.primals.eco/cellmembrane',
    'https://detroit.primals.eco/',
    'https://sporeprint.primals.eco/',
    'https://tuebor.primals.eco/',
    'https://nestgate.io/',
    'https://primals.eco/',
  ]
}).encode()
req=urllib.request.Request('https://api.indexnow.org/indexnow', data=payload, headers={'Content-Type':'application/json; charset=utf-8'})
try:
    with urllib.request.urlopen(req, timeout=12) as r:
        print('indexnow', r.status)
except Exception as e:
    print('indexnow', type(e).__name__, e)
PY
