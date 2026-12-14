import json, re
from pathlib import Path
from playwright.sync_api import sync_playwright, Error
from mirrorspec.network import HostPolicy, browser_options
from mirrorspec.capture import _COMPONENT_BOX
from mirrorspec.component_measurements import SLOTS, issues

root=Path(__file__).resolve().parents[2]
evidence=root/'evidence'
origin='https://10.10.5.241'
deny=re.compile(r'(?:^|[/_.-])(?:logout|reboot|shutdown|factoryreset|execute|export|download)(?:[/_.-]|$)',re.I)
def guard(route):
    u=route.request.url
    if route.request.method=='GET' and u.startswith(origin+'/') and not deny.search(u.split('?',1)[0][len(origin):]):
        route.continue_()
    else:
        route.abort()

def read_slot(page, selector, slot):
    try:
        element=page.locator(selector).first
        if element.is_visible():
            return element.evaluate(_COMPONENT_BOX,{'fields':SLOTS[slot],'relative':None},timeout=1200)
    except Error:
        return None

def collect(page, selectors):
    measured={}
    for slot, selector in selectors.items():
        sample=read_slot(page,selector,slot)
        if sample and not issues({'version':1,'measurements':{slot:sample}},complete=False):
            measured[slot]=sample
    return measured

with sync_playwright() as p, browser_options(HostPolicy(['10.10.5.241:443'])) as opts:
    b=p.chromium.launch(**opts)
    standard=dict(ignore_https_errors=True,service_workers='block',viewport={'width':1440,'height':900})
    anonymous=b.new_context(**standard)
    anonymous.route('**/*',guard)
    anonymous.route_web_socket('**/*',lambda ws:ws.close())
    login=anonymous.new_page()
    login.goto(origin+'/login.php',wait_until='domcontentloaded',timeout=20000)
    login.locator('input[name=user]').wait_for(timeout=14000)
    login.screenshot(path=str(evidence/'shots/login-baseline.png'),animations='disabled',timeout=11000)
    login_metrics=collect(login,{'canvas.root':'body','input.control':'input[name=user]','button.primary':'button:has-text("立即登录")'})
    anonymous.close()
    ctx=b.new_context(storage_state=str(evidence/'auth/storage_state.json'),**standard)
    ctx.route('**/*',guard)
    ctx.route_web_socket('**/*',lambda ws:ws.close())
    page=ctx.new_page()
    page.goto(origin+'/framework.php',wait_until='domcontentloaded',timeout=20000)
    page.locator('header [role=menuitem]').first.wait_for(timeout=18000)
    page.locator('.x-grid3-hd-inner').first.wait_for(timeout=9000)
    page.wait_for_timeout(800)
    global_metrics=collect(page,{'canvas.root':'body','menu.sidebar':'aside','menu.submenu':'aside .ix-menu-sub-expanded',
        'menu.item':'aside .ix-menu-item:visible','menu.selected':'aside .ix-menu-item-selected'})
    policy=collect(page,{'table.header':'.x-grid3-hd-inner:visible','table.cell':'.x-grid3-cell-inner:visible',
        'table.row':'.x-grid3-row:visible','button.default':'main button:visible'})
    page.screenshot(path=str(evidence/'shots/application-control-l1.png'),animations='disabled',timeout=11000)
    (evidence/'auth/visual-observations.json').write_text(json.dumps({
        'global':{'version':1,'measurements':{**global_metrics,**{k:v for k,v in login_metrics.items() if k!='canvas.root'}}},
        'login':{'version':1,'measurements':login_metrics},
        'application_control':{'version':1,'measurements':policy}
    },ensure_ascii=False,indent=2))
    print('measured slots',len(global_metrics),len(login_metrics),len(policy))
    b.close()
