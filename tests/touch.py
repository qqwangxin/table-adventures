"""Touch regression. Serve docs/ on loopback port 3197, then run with Playwright Python.
The test replaces speech with a recorder that invokes completion. No remote services are used.
"""
from pathlib import Path
import os,re
from playwright.sync_api import sync_playwright
out=Path(__file__).resolve().parent
base=out.parents[1]
origin='http://127.0.0.1:3197/'
with sync_playwright() as kit:
 browser=kit.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 t=browser.new_page(viewport={'width':390,'height':844},locale='zh-CN',timezone_id='America/Vancouver',has_touch=True,reduced_motion='reduce')
 t.set_default_timeout(30000)
 errors=[]
 t.on('pageerror',lambda e: (errors.append(str(e)),print('PAGE ERROR',e,flush=True)))
 t.add_init_script("""const RD=Date;window.Date=class extends RD{constructor(...a){super(...(a.length?a:[2026,6,22,8,35]))}};
 const key='yaya.garden.progress.v2';if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({app:'yaya-breakfast',version:2,met:true,profileId:'test-profile',guide:'breakfast.bree',careDates:[],nickname:'Mimi',uiLocale:'zh-CN',voiceLocale:'en-US',subtitleLocale:'zh-CN',usual:['bread','sausage','egg']}));
 window.calls=[];""")
 def script(route):
  route.fulfill(content_type='application/javascript',body=(base/'docs/game.js').read_text().replace('syncLocale();initialize();',"""A.speak=opt=>{window.calls.push(opt);opt.after?.()};syncLocale();initialize();window.inspect=()=>stage.inspect()"""))
 t.route('**/game.js',script)
 t.goto(origin)
 def click(sel):t.locator(sel).first.evaluate('e=>e.click()')
 def val(s):return t.evaluate(s)
 def expect(k):
  assert val('inspect().mode')==k,(k,t.locator('body').inner_text()[:150])
 def touch():
  t.wait_for_selector('#touch-target:not([hidden])')
  status=val("""(()=>{let e=document.querySelector('#touch-target'),r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return [x,y,document.elementFromPoint(x,y)===e]})()""")
  assert status[2],status
  t.touchscreen.tap(*status[:2])
 def parent():
  click('#right .icon')
  left,right=map(int,re.findall('[0-9]+',t.locator('#content h3').inner_text()))
  t.locator('#content .chips button').filter(has_text=re.compile('^'+str(left+right)+'$')).first.evaluate('e=>e.click()')
  click('#encourage')
 def key():return val("JSON.parse(localStorage.getItem('yaya.garden.progress.v2'))")
 expect('home')
 assert val('inspect().country')=='CA'
 assert val('Together.pref')=='auto'
 click('#travel');expect('trip');click('.after');assert val('inspect().country')=='US';click('#retreat button');expect('home');assert val("inspect().country")=='CA'
 click('#travel');t.keyboard.press('ArrowRight');click('.forward');assert val('inspect().country')=='US'
 t.reload();assert val("inspect().country")=='US'
 click('#travel');click('.after');click('.forward');assert val('inspect().country')=='JP'
 print('PASS automatic, manual, cancel, reload and keyboard',flush=True)
 parent();assert t.locator('.affirm-row').count()==10
 for item in ['courage','voice']:click('input[value='+item+']')
 assert val('document.querySelectorAll(".affirm-row input:checked").length')==2
 click('.affirm-row .icon')
 assert val('calls.at(-1).words')==val("Together.text('courage','en-US')")
 click('#encourage-save');click('#exit');expect('home')
 t.reload();click('#say-hi')
 assert '害怕' in t.locator('#line').inner_text()
 assert val("calls.at(-1).words.includes('scared') && !calls.at(-1).allowCloud")
 click('.gesture.heart');expect('connect');touch()
 assert '慢慢说' in t.locator('#line').inner_text()
 assert val("calls.at(-1).words.includes('point') && !calls.at(-1).allowCloud")
 assert val('inspect().mode')=='connect'
 for kind in ['five','fist']:
  click('.gesture.'+kind);touch()
  assert t.locator('#line').inner_text()==val("Together.text('got"+kind+"','zh-CN')")
 assert len(key()['careDates'])==0
 print('PASS 10 options, preview, persistence, voice and captions, contact, no progress',flush=True)
 t.evaluate("yayaBack()");expect('home')
 parent();click('#encourage-clear'); click('#encourage-save');click('#exit');click('#say-hi');assert '害怕' not in t.locator('#line').inner_text()
 click('#travel');click('#auto-trip');assert val("inspect().country")=='CA'
 for i in range(3):click('.forward')
 expect('meal');click('.forward')
 for i in range(45):
  if sum(key()['plateTaken'].values())==1:break
  t.wait_for_timeout(340)
 assert sum(key()['plateTaken'].values())==1
 t.wait_for_timeout(3600)
 before=key()
 click('.gesture.heart');expect('connect');touch();click('#retreat button');expect('meal')
 assert key()==before
 print('PASS clear, auto, meal preserved',flush=True)
 click('#actions button:not(.forward)');click('.forward');expect('water');touch();expect('grown');assert key()['days']==1
 assert not errors
 print('PASS one reward on meal high five',flush=True)
 browser.close()
