from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
import json, re, time
from playwright.sync_api import sync_playwright, Error
from mirrorspec.network import HostPolicy, browser_options

root=Path(__file__).resolve().parents[2]
origin='https://10.10.5.241'
evidence=root/'evidence'
state=evidence/'auth/storage_state.json'
previous=json.loads((evidence / "auth/menu-observations.json").read_text())
page_records=previous["pages"]
successful={tuple(rec["menu"]) for rec in page_records if rec["selected"] and rec["fragment"]}
menu_trees=previous["menus"]
failures=[]
blocked=Counter({(method,path):count for method,path,count in previous['blocked']})
responses=Counter({(path,status):count for path,status,count in previous['get_responses']})

header='header [role=menuitem]'
side='[role=menuitem]:not(header [role=menuitem])'
menu_js="""els=>els.filter(e=>!e.closest('header')).map(e=>{
 const sub=e.classList.contains('ix-menu-sub')
 const label=sub?e.querySelector(':scope > .ix-menu-sub-label')?.textContent:e.textContent
 const level=Number([...e.classList].find(x=>x.startsWith('ix-menu-level-'))?.split('-').at(-1))
 return {label:(label||'').trim().replace(/\\s+/g,' '),sub,level}
}).filter(x=>x.label&&x.level)"""
summary_js="""() => {
const visible = e=>e.getClientRects().length>0 && getComputedStyle(e).visibility==='visible'
const texts = (sel,cap) => [...new Set([...document.querySelectorAll(sel)]
 .filter(e=>visible(e)&&!e.closest('header,aside,[role=menuitem]'))
 .map(e=>(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\\s+/g,' '))
 .filter(t=>t&&t.length<=100))].slice(0,cap)
return {headings:texts('h1,h2,h3,h4,[role=heading]',15),
 tabs:texts('[role=tab],.x-tab-right',20),
 actions:texts('button,[role=button]',24),
 columns:texts('th,[role=columnheader],.x-grid3-hd-inner',32),
 alerts:texts('[role=alert],.ix-message-content',12)}
}"""
def save():
    (evidence/'auth/menu-observations.json').write_text(json.dumps(
        {'menus':menu_trees,'pages':page_records,'failures':failures,
         'blocked':[(*k,v) for k,v in sorted(blocked.items())],
         'get_responses':[(*k,v) for k,v in sorted(responses.items())]},ensure_ascii=False,indent=2))

with sync_playwright() as p, browser_options(HostPolicy(['10.10.5.241:443'])) as opts:
    browser=p.chromium.launch(**opts)
    context=browser.new_context(ignore_https_errors=True,service_workers='block',storage_state=str(state),
                                viewport={'width':1440,'height':900},locale='zh-CN',timezone_id='Asia/Shanghai')
    context.route_web_socket('**/*',lambda ws:ws.close())
    get_deny=re.compile(r'(?:^|[/_.-])(?:logout|reboot|shutdown|factoryreset|execute|export|download)(?:[/_.-]|$)',re.I)
    def guard(route):
        u=urlsplit(route.request.url)
        if route.request.url == 'about:blank':
            route.continue_()
            return
        key=(route.request.method,u.path)
        if (u.scheme,u.netloc)==('https','10.10.5.241') and key[0]=='GET' and not get_deny.search(u.path):
            route.continue_()
        else:
            blocked[key]+=1
            route.abort()
    context.route('**/*',guard)
    page=context.new_page()
    page.on('dialog',lambda dialog:dialog.dismiss())
    def record(response):
        req=response.request
        u=urlsplit(req.url)
        if req.method=='GET' and req.resource_type in ('xhr','fetch') and not u.path.endswith(('.js','.css')):
            responses[(u.path,response.status)]+=1
    page.on('response',record)
    entry=origin+'/framework.php'
    page.goto(entry,wait_until='domcontentloaded',timeout=24000)
    page.locator(header).first.wait_for(timeout=22000)
    page.wait_for_timeout(900)
    sides=lambda: page.locator(side).evaluate_all(menu_js)
    domains=page.locator(header).all_inner_texts()
    frame_metrics=page.evaluate("""() => Object.fromEntries(['header','aside','main'].map(k=>{
const e=document.querySelector(k); if(!e)return [k,null]; const r=e.getBoundingClientRect();const s=getComputedStyle(e);
return [k,{width:Math.round(r.width),height:Math.round(r.height),font_family:s.fontFamily,font_size:s.fontSize}] }))""")
    (evidence/'auth/shell-measurements.json').write_text(json.dumps({'viewport':[1440,900],'regions':frame_metrics},ensure_ascii=False,indent=2))
    page.screenshot(path=str(evidence/'shots/management-shell.png'),timeout=10000,animations='disabled')
    def label_locator(label,level,sub):
        cls='.ix-menu-sub' if sub else '.ix-menu-item'
        base=page.locator(f'{side}.ix-menu-level-{level}{cls}')
        matcher=re.compile(r'^\s*'+re.escape(label)+r'\s*$')
        if sub:
            return base.locator(':scope > .ix-menu-sub-label').filter(has_text=matcher).locator('visible=true').first
        return base.filter(has_text=matcher).locator('visible=true').first
    def fresh_domain(index):
        global page
        page.close()
        page=context.new_page()
        page.on('dialog',lambda dialog:dialog.dismiss())
        page.on('response',record)
        page.goto(entry,wait_until='domcontentloaded',timeout=20000)
        page.locator(header).nth(index).wait_for(timeout=15000)
        page.locator(header).nth(index).click(timeout=4500)
        page.wait_for_timeout(900)
    for d_idx, domain in enumerate(domains):
        reset=False
        try:
            fresh_domain(d_idx)
            if '/login.php' in page.url:
                raise RuntimeError('Session expired')
            items=sides()
        except (Error,RuntimeError) as exc:
            failures.append({'menu':[domain],'reason':str(exc).splitlines()[0][:230]})
            save()
            continue
        nodes=[]
        parents=[]
        for item in items:
            while parents and parents[-1]['level']>=item['level']:
                parents.pop()
            item['ancestors']=[parent['label'] for parent in parents]
            nodes.append(item)
            if item['sub']:
                parents.append(item)
        menu_trees[domain]=nodes
        print(domain, 'menu leaves',sum(not item['sub'] for item in nodes),flush=True)
        for item in nodes:
            if item['sub']:
                continue
            named=[domain,*item['ancestors'],item['label']]
            if tuple(named) in successful:
                continue
            if item['label'] in {'重启','关机','恢复出厂设置','退出登录'}:
                failures.append({'menu':named,'reason':'菜单为运维动作，未执行'})
                continue
            try:
                fresh_domain(d_idx)
                for i, label in enumerate(item['ancestors'],start=1):
                    group=label_locator(label,i,True)
                    if group.locator('..').get_attribute('aria-expanded',timeout=2600)!='true':
                        group.evaluate('el=>el.click()',timeout=2200)
                target=label_locator(item['label'],item['level'],False)
                before=blocked.copy()
                before_responses=responses.copy()
                target.evaluate('el=>el.click()',timeout=3000)
                page.wait_for_timeout(720)
                if '/login.php' in page.url:
                    raise RuntimeError('Session expired')
                current=urlsplit(page.url)
                selected=target.get_attribute('class',timeout=950) or ''
                stats=[(*k,v) for k,v in sorted((blocked-before).items())]
                get_diff=[(*k,v) for k,v in sorted((responses-before_responses).items())]
                observed=[]
                for frame in page.frames:
                    addr=urlsplit(frame.url)
                    if frame==page.main_frame or (addr.scheme,addr.netloc)==('https','10.10.5.241'):
                        try:
                            observed.append(frame.evaluate(summary_js))
                        except Error:
                            continue
                page_records.append({'menu':named,'path':current.path,'fragment':current.fragment,
                    'selected':'ix-menu-item-selected' in selected,
                    'blocked':stats,'get_responses':get_diff,'ui':observed})
            except (Error,RuntimeError) as exc:
                failures.append({'menu':named,'reason':str(exc)[:2100]})
                reset=True
                if '/login.php' in page.url:
                    save()
                    raise
            if (len(page_records)+len(failures))%10==0:
                save()
                print('visited',len(page_records),'failures',len(failures),flush=True)
        save()
    browser.close()
print('final',len(page_records),len(failures),flush=True)
