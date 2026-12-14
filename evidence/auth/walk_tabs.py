from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
import json, re
from playwright.sync_api import sync_playwright, Error
from mirrorspec.network import HostPolicy, browser_options

root=Path(__file__).resolve().parents[2]
evidence=root/'evidence/auth'
origin='https://10.10.5.241'
report=evidence/'tab-observations.json'
data=json.loads((evidence/'menu-observations.json').read_text())
tabs='[role=tab],.x-tab-right'
deny=re.compile(r'(?:^|[/_.-])(?:logout|reboot|reset|shutdown|factoryreset|execute|export|download)(?:[/_.-]|$)',re.I)
blocked=Counter()
records=[r for r in json.loads(report.read_text()) if r.get('activated')] if report.exists() else []
done={(tuple(rec['menu']),rec['tab']) for rec in records if rec.get('activated')}
def write_progress():
    report.write_text(json.dumps(records,ensure_ascii=False,indent=2))

def route_guard(route):
    u=urlsplit(route.request.url)
    if u.scheme=='https' and u.netloc=='10.10.5.241' and route.request.method=='GET' and not deny.search(u.path):
        route.continue_()
    else:
        blocked[(route.request.method,u.path)]+=1
        route.abort()

with sync_playwright() as playwright, browser_options(HostPolicy(['10.10.5.241:443'])) as opts:
    browser=playwright.chromium.launch(**opts)
    context=browser.new_context(ignore_https_errors=True,service_workers='block',
        storage_state=str(evidence/'storage_state.json'),viewport={'width':1440,'height':900})
    context.route('**/*',route_guard)
    context.route_web_socket('**/*',lambda ws:ws.close())
    for rec in data['pages']:
        if not rec['selected'] or not rec['fragment']:
            continue
        menu=rec['menu']
        wanted=list(dict.fromkeys(t for section in rec['ui'] for t in section['tabs']))
        wanted=[t for t in wanted if (tuple(menu),t) not in done]
        if not wanted:
            continue
        page=context.new_page()
        page.on('dialog',lambda dialog:dialog.dismiss())
        url=origin+rec['path']+'#'+rec['fragment']
        try:
            page.goto(url,wait_until='domcontentloaded',timeout=16000)
            page.locator('header [role=menuitem]').first.wait_for(timeout=9000)
            page.wait_for_timeout(480)
        except Error as exc:
            records.extend({'menu':menu,'tab':tab,'activated':False,'reason':str(exc).splitlines()[0]} for tab in wanted)
            page.close()
            continue
        for tab in wanted:
            before=blocked.copy()
            try:
                loc=None
                for frame in page.frames:
                    if frame!=page.main_frame and not frame.url.startswith(origin+'/'):
                        continue
                    candidate=frame.locator(tabs).filter(has_text=re.compile(r'^\s*'+re.escape(tab)+r'\s*$')).locator('visible=true')
                    if candidate.count()>0 and not candidate.first.evaluate('e=>e.closest("header,aside")!==null'):
                        loc=candidate.first
                        break
                if loc is None:
                    raise ValueError('未找到唯一可见页签')
                loc.evaluate('el=>el.click()',timeout=2600)
                page.wait_for_timeout(410)
                if not loc.is_visible():
                    raise ValueError('切换后原页签不可见')
                active=loc.evaluate("""e=>e.getAttribute('aria-selected')==='true'||
                       !!e.closest('.x-tab-strip-active,.ix-tabs-tab-selected,.ix-tabs-tab-active')""")
                rec_result={'menu':menu,'tab':tab,'activated':active,'blocked':[(*k,v) for k,v in (blocked-before).items()]}
                if not active:
                    rec_result['reason']='点击后未观察到选中状态'
                records.append(rec_result)
            except (Error,ValueError) as exc:
                records.append({'menu':menu,'tab':tab,'activated':False,'reason':str(exc).splitlines()[0]})
        print('tabs sampled',len(records),flush=True)
        write_progress()
        page.close()
    write_progress()
    browser.close()
print('verified',sum(rec.get('activated',False) for rec in records),'of',len(records),flush=True)
