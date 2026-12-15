"""S.7.3 public test. Optional argument points to a candidate emitted asset directory."""
import sys
import json
from base64 import b64decode
from pathlib import Path
from urllib.parse import parse_qs,urlsplit
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright,expect

candidate = Path(sys.argv[1]) if len(sys.argv)>1 else None
prefix='candidate' if candidate else 'live'
def run(eye):
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome')
        ctx=b.new_context(**(p.devices['iPhone 13'] if eye=='left' else dict(viewport=dict(width=1350,height=850))))
        t=ctx.new_page()
        t.set_default_timeout(35000)
        expect.set_options(timeout=24000)
        cdp=ctx.new_cdp_session(t)
        cdp.send('Network.enable')
        cdp.send('Network.setCacheDisabled',{'cacheDisabled':True})
        if candidate:
            def inject(r):
                name=urlsplit(r.request.url).path.split('/')[-1]
                r.fulfill(path=candidate/name,content_type='application/json' if name.endswith('.json') else 'application/javascript')
            for name in ('chrome-wire.js','corpus-reader.js','spore-reading.json'):
                t.route('**/emitted/'+name+'*',inject)
        errors=[]
        t.on('pageerror',lambda e:errors.append(e.stack) if any(n in str(e.stack) for n in ['corpus-reader.js','chrome-wire.js']) else None)
        def el(x):return t.locator('#gaia-corpus '+x)
        def shot(s):Path(prefix+'-'+eye+'-'+s+'.png').write_bytes(b64decode(cdp.send('Page.captureScreenshot')['data']))
        def query():return parse_qs(urlsplit(t.url).query)
        def cross():
            with t.expect_navigation(wait_until='commit'):
                el('#cross').click()
            expect(el('#'+eye)).to_have_attribute('aria-current','true')
        try:
            t.goto('https://hud.primals.eco/senses',wait_until='domcontentloaded',timeout=55000)
            with t.expect_response('**/right-foot/corpus.json') as base,t.expect_response('**/spore-reading.json?v=73') as wide:
                t.locator('#right-foot-hud').click()
            cat=base.value.json()
            more=wide.value.json()['works']
            assert len(cat['positions'])==129 and len(more)==171
            books={d['href']:d for x in cat['positions'] for d in x['docs']}
            books.update({w['href']:w for w in cat['unplaced']})
            for w in more:books.setdefault(w['href'],w)
            books={w['id']:w for w in books.values()}
            assert len(books)==176
            expect(el('#count')).to_contain_text('129 place')
            el('#search').fill('Wooster')
            el('#list button').first.click()
            el('#related button').first.click()
            expect(el('#receipt')).to_contain_text('4 nearby publications')
            cross()
            assert urlsplit(t.url).hostname=='nestgate.io' and query()['work']==['water']
            expect(el('#receipt')).to_contain_text('4 nearby publications')
            el('#works').click()
            expect(el('#count')).to_contain_text('176 works')
            assert el('#subject option').count()==9
            visited=set()
            for page in range(8):
                buttons=el('#list button')
                size=buttons.count()
                assert size==min(24,176-24*page),size
                for i in range(size):
                    buttons.nth(i).evaluate('(button)=>button.click()')
                    params=query()
                    wid=params['work'][0]
                    assert params['eye']==[eye] and 'site' not in params
                    assert el('#related a').first.get_attribute('href')==books[wid]['href']
                    assert el('#related h2').inner_text().strip()==books[wid]['title'].strip()
                    visited.add(wid)
                if page<7:el('#next').click()
            assert visited==set(books)
            print(eye,'NestGate opened',len(visited),'works',flush=True)
            el('#unplaced').click()
            expect(el('#count')).to_contain_text('160 works')
            el('#works').click()
            for topic in el('#subject option').all_text_contents()[1:]:
                el('#subject').select_option(label=topic)
                assert el('#list button').count()>0
            el('#subject').select_option(label='Physics and materials')
            el('#search').fill('Plasma Dielectric')
            expect(el('#list button')).to_have_count(1)
            el('#list button').first.click()
            expect(el('#related')).to_contain_text('No assigned location')
            assert query()['work']==['sp-fbadf2d7d3b3ce2d']
            shot('nest')
            cross()
            expect(el('#related h2')).to_contain_text('Plasma Dielectric')
            assert el('#subject').input_value()=='Physics and materials'
            assert 'site' not in query() and query()['eye']==[eye]
            shot('hud')
            el('#related section button.row').first.click()
            next_id=query()['work'][0]
            assert next_id!='sp-fbadf2d7d3b3ce2d'
            cross()
            assert query()['work']==[next_id]
            expect(el('#related h2')).to_have_text(books[next_id]['title'])
            t.goto('https://nestgate.io/?read=1&eye='+eye,wait_until='commit')
            expect(el('.shelf')).to_have_count(8)
            shot('home')
            el('.shelf').first.click()
            assert el('#subject').input_value()=='Water and soil'
            assert not errors,errors
            print(eye,'PASS: 8 collections, 160 unplaced, place receipt, search, related work, HUD return',flush=True)
        except Exception:
            shot('failure')
            print(eye,t.url,el('#count').all_text_contents(),errors,flush=True)
            raise
        finally:b.close()

if __name__=="__main__":
    with ThreadPoolExecutor(2) as pool:list(pool.map(run,['left','right']))
