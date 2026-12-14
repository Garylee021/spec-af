import json,re
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from mirrorspec.binding import Binding
from mirrorspec.network import HostPolicy,browser_options

root=Path(__file__).resolve().parents[2]
destination=Path(__file__).with_name('page-observation.json')
origin='https://10.10.5.241'
binding=Binding.load(root/'spec/bindings/source.binding.yaml')
path=binding.route('ROUTE-OBJECT-001')
blocked=Counter()
responses=[]
deny=re.compile(r'(?:^|[/_.-])(?:logout|reboot|reset|shutdown|factoryreset|execute|export|download|delete|import|set|save|apply)(?:[/_.-]|$)',re.I)

def guard(route):
    dest=urlsplit(route.request.url)
    static=route.request.resource_type in {'script','stylesheet','font','image'} and dest.path.startswith('/ui/')
    if (dest.scheme,dest.netloc)==('https','10.10.5.241') and route.request.method=='GET' and (static or not deny.search(dest.path)):
        route.continue_()
    else:
        blocked[(route.request.method,dest.path)]+=1
        route.abort()

def shape(value,depth=0):
    if isinstance(value,dict) and depth<4:
        return {key:shape(val,depth+1) for key,val in list(value.items())[:35] if re.fullmatch(r'[A-Za-z][A-Za-z0-9_]{0,60}',key)}
    if isinstance(value,list) and depth<4:
        return {'type':'array','present_rows':len(value),'item':shape(value[0],depth+1) if value else None}
    return type(value).__name__

def observe(page,tab):
    tabstats=page.locator('main').evaluate("""main=>{
      const v=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'
      const txt = (s) => [...new Set([...main.querySelectorAll(s)].filter(v)
        .map(e=>(e.innerText||e.placeholder||e.getAttribute('aria-label')||'').trim().replace(/\\s+/g,' '))
        .filter(t=>t.length>0&&t.length<95))].slice(0,35)
      return {buttons:txt('button,[role=button]'),columns:txt('th,[role=columnheader],.x-grid3-hd-inner'),
        inputs:txt('input[placeholder], [aria-label]'), alerts:txt('[role=alert],.ix-message-content'),
        visible_rows:main.querySelectorAll('.x-grid3-row,[role=row]').length}
    }""")
    tabstats['tab']=tab
    return tabstats

with sync_playwright() as p,browser_options(HostPolicy(['10.10.5.241:443'])) as opts:
    browser=p.chromium.launch(**opts)
    ctx=browser.new_context(ignore_https_errors=True,service_workers='block',
        storage_state=str(root/'evidence/auth/storage_state.json'),viewport={'width':1440,'height':900})
    ctx.route('**/*',guard)
    ctx.route_web_socket('**/*',lambda ws:ws.close())
    page=ctx.new_page()
    def collect(response):
        if response.request.resource_type in ('fetch','xhr'):
            dest=urlsplit(response.url)
            if not dest.path.startswith('/ui/'):
                responses.append(response)
    page.on('response',collect)
    page.goto(origin+path,wait_until='domcontentloaded',timeout=22000)
    page.wait_for_timeout(3400)
    print('location',urlsplit(page.url).path,urlsplit(page.url).fragment,'header menu count',page.locator('header [role=menuitem]').count(),'tabs count',page.locator('[role=tab], .x-tab-right').count(),'blocked summary',Counter(k[0] for k in blocked),flush=True)
    if urlsplit(page.url).path=='/login.php':
        raise SystemExit(3)
    if page.locator('header [role=menuitem]').count() and page.locator('[role=tab], .x-tab-right').count()==0:
        page.locator('header [role=menuitem]').filter(has_text=re.compile(r'^\s*对象\s*$')).first.evaluate('el=>el.click()',timeout=8000)
        page.locator('aside .ix-menu-item').filter(has_text=re.compile(r'^\s*网络对象\s*$')).first.evaluate('el=>el.click()',timeout=8000)
    tabs=page.locator('[role=tab], .x-tab-right')
    tabs.filter(has_text=re.compile(r'^\s*网络对象\s*$')).first.wait_for(timeout=18000)
    page.wait_for_timeout(1400)
    checks={key:page.locator(binding.target(key)['selector']).count() for key in ('network-objects-name','server-identification-tab')}
    results=[observe(page,'网络对象')]
    switch=tabs.filter(has_text=re.compile(r'^\s*服务器识别\s*$')).first
    switch.evaluate('el=>el.click()',timeout=5000)
    page.wait_for_timeout(1500)
    results.append(observe(page,'服务器识别'))
    checks['identified-server-address']=page.locator(binding.target('identified-server-address')['selector']).count()
    requests=[]
    for response in responses:
        url=urlsplit(response.url)
        result={'path':url.path,'status':response.status}
        if 'json' in response.headers.get('content-type','') and response.ok:
            try:
                result['shape']=shape(response.json())
            except (ValueError,RuntimeError):
                pass
        requests.append(result)
    target={'selector_matches':checks,'tabs':results,'requests':requests,'blocked':[(*key,n) for key,n in blocked.items()]}
    destination.write_text(json.dumps(target,ensure_ascii=False,indent=2))
    print('selector matches',checks,'tabs observed',len(results),'network responses',len(requests),'blocked endpoint groups',len(blocked))
    browser.close()
