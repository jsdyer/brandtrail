import csv
import os
from pathlib import Path
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory='dist', **kw)
    def log_message(self,*args):
        pass

server = ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
Path('browser-checks').mkdir(exist_ok=True)
with sync_playwright() as pl:
    browser=pl.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for width in (1280,390,320):
        page=browser.new_page(viewport={'width':width,'height':850},accept_downloads=True)
        page.set_default_timeout(5000)
        errors=[]
        page.on('pageerror',lambda exc:errors.append(str(exc)))
        page.goto('http://127.0.0.1:%s/'%server.server_port)
        page.wait_for_selector('#ready',state='attached')
        def fits():
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
        fits()
        page.screenshot(path=f'browser-checks/{width}.png',full_page=True)
        assert 'Activision Blizzard' in page.inner_text('#detail')
        assert 'Microsoft' in page.inner_text('#detail')
        page.fill('#q','Spotify')
        assert page.locator('#items button').count()==4
        page.select_option('#filter','Rename')
        assert 'No matches' in page.inner_text('#detail')
        page.locator('[data-id="offerpal-media"]').click()
        assert 'Unity' in page.inner_text('#route')
        assert page.locator('.event').count()==3
        page.locator('[data-id="freedom-mobile"]').click()
        assert 'Videotron' in page.inner_text('#detail')
        page.locator('.related').first.click()
        assert 'Rogers' in page.inner_text('#detail')
        fits()
        page.locator('[data-pair="wind,shaw"]').click()
        assert page.locator('.pair > div').count()==2
        assert 'vs=' in page.url
        fits()
        page.reload()
        page.wait_for_selector('#ready',state='attached')
        assert page.locator('.pair > div').count()==2
        page.select_option('#compare select','')
        assert 'vs=' not in page.url
        page.select_option('#buyer','AOL')
        page.get_by_role('button',name='Nullsoft (Winamp)',exact=True).last.click()
        assert 'SHOUTcast' in page.inner_text('#detail')
        page.select_option('#buyer','Yahoo')
        page.locator('#years button',has_text='GeoCities').click()
        assert page.locator('#detail a[href*="internetgraveyard"]').count()==1
        page.fill('#q','AltaVista')
        assert page.locator('.event').count()==2
        assert 'Yahoo' in page.inner_text('#route')
        fits()
        assert not errors,errors
        page.close()
    browser.close()
server.shutdown()
