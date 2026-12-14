from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
import json, re
from playwright.sync_api import sync_playwright, Error
from mirrorspec.network import HostPolicy, browser_options

d=Path(__file__).resolve().parent
origin='https://10.10.5.241'
route_source=Path('/mnt/af8.0.95/root/sfos/system/app/webui/af/webui/ext/ui/src/enums/pageEnum.ts.js').read_text()
leaves={
 'object_webAppProtection':['对象','安全策略模板','WEB应用防护'],
 'object_identifyRule':['对象','内容识别库','应用识别库'],
}
deny=re.compile(r'(?:^|[/_.-])(?:logout|reboot|reset|shutdown|factoryreset|execute|export|download)(?:[/_.-]|$)',re.I)
blocked,reads=Counter(),Counter()
def guard(route):
    u=urlsplit(route.request.url)
    if (u.scheme,u.netloc)==('https','10.10.5.241') and route.request.method=='GET' and not deny.search(u.path):
        route.continue_()
    else:
        blocked[(route.request.method,u.path)]+=1
        route.abort()

def record(response):
    req=response.request
    u=urlsplit(req.url)
    if req.method=='GET' and req.resource_type in ('xhr','fetch') and not u.path.endswith(('.js','.css')):
        reads[(u.path,response.status)]+=1

result=[]
with sync_playwright() as p, browser_options(HostPolicy(['10.10.5.241:443'])) as opts:
    b=p.chromium.launch(**opts)
    c=b.new_context(ignore_https_errors=True,service_workers='block',storage_state=str(d/'storage_state.json'))
    c.route('**/*',guard)
    c.route_web_socket('**/*',lambda ws:ws.close())
    for key,menu in leaves.items():
        fragment=re.search(r'\["'+re.escape(key)+r'"\]\s*=\s*"([^"]+)"',route_source).group(1)
        page=c.new_page()
        page.on('response',record)
        page.on('dialog',lambda dialog:dialog.dismiss())
        blocked.clear()
        reads.clear()
        try:
            page.goto(origin+'/framework.php#'+fragment,wait_until='domcontentloaded',timeout=23000)
            active=page.locator('aside [role=menuitem].ix-menu-item-selected').filter(has_text=re.compile(r'^\s*'+re.escape(menu[-1])+r'\s*$'))
            active.wait_for(timeout=17000)
            page.wait_for_timeout(1200)
            u=urlsplit(page.url)
            ui=page.locator('main').evaluate("""main=>{
const pick=(sel)=>[...new Set([...main.querySelectorAll(sel)].filter(n=>n.getClientRects().length)
.map(n=>(n.innerText||'').trim().replace(/\\s+/g,' ')).filter(s=>s&&s.length<100))].slice(0,32)
return {headings:pick('h1,h2,h3,[role=heading]'),tabs:pick('[role=tab],.x-tab-right'),actions:pick('button'),
columns:pick('th,[role=columnheader],.x-grid3-hd-inner'),alerts:pick('[role=alert]')}
}""")
            result.append({'menu':menu,'path':u.path,'fragment':u.fragment,'selected':u.fragment==fragment,
                 'blocked':[(*k,n) for k,n in blocked.items()],
                 'get_responses':[(*k,n) for k,n in reads.items()],'ui':[ui]})
            print(menu[-1],u.fragment==fragment,flush=True)
        except Error as err:
            print(menu[-1],str(err).splitlines()[0],flush=True)
        finally:
            page.close()
    b.close()
(d/'object-readonly.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
