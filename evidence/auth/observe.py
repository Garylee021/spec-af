from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
import argparse, json, sys
from playwright.sync_api import sync_playwright, TimeoutError
from mirrorspec.network import HostPolicy, browser_options

root = Path(__file__).resolve().parents[2]
origin = 'https://10.10.5.241'
state = root / 'evidence/auth/storage_state.json'
args = argparse.ArgumentParser()
args.add_argument('--login-post', default='')
opts = args.parse_args()
auth = False
blocked = Counter()
with sync_playwright() as p, browser_options(HostPolicy(['10.10.5.241:443'])) as options:
    b = p.chromium.launch(**options)
    c = b.new_context(ignore_https_errors=True, service_workers='block', viewport={'width':1440,'height':900})
    c.route_web_socket('**/*', lambda ws: ws.close())
    def guard(route):
        dest=urlsplit(route.request.url)
        key=(route.request.method,dest.path)
        same=(dest.scheme,dest.netloc)==('https','10.10.5.241')
        if same and (key[0]=='GET' or (auth and opts.login_post and key==('POST',opts.login_post))):
            route.continue_()
        else:
            blocked[key] += 1
            route.abort()
    c.route('**/*',guard)
    page=c.new_page()
    try:
        page.goto(origin+'/login.php',wait_until='domcontentloaded',timeout=22000)
        page.locator('input[name=user]').wait_for(state='visible',timeout=18000)
        user,pwd=(line.split('：',1)[1].strip() for line in (root/'login.txt').read_text().splitlines() if line.strip())
        page.locator('input[name=user]').fill(user)
        page.locator('input[type=password]').fill(pwd)
        button=page.get_by_role('button',name='立即登录')
        checkbox=page.locator('input[type=checkbox]')
        print('before-click',button.is_enabled(),checkbox.is_checked(),flush=True)
        auth=True
        button.click(timeout=7000)
        page.wait_for_timeout(6000)
        auth=False
        print('login outcome',urlsplit(page.url).path,page.title(),'blocked',list(blocked.items())[:25],flush=True)
        if opts.login_post and urlsplit(page.url).path!='/login.php':
            c.storage_state(path=str(state))
            print('state saved',flush=True)
            page.wait_for_timeout(2500)
            (root/'evidence/auth/shell-inspection.json').write_text(json.dumps({
                'entry':page.url,'frames':[f.url for f in page.frames],
                'nav':page.locator('a, [role=menuitem], [role=tab], nav button').evaluate_all("""els=>els.filter(e=>e.getClientRects().length).map(e=>[(e.innerText||e.title||'').trim().slice(0,100),e.getAttribute('href'),e.getAttribute('role'),String(e.className).slice(0,115)]).slice(0,200)"""),
                'headings':page.locator('h1,h2,h3').all_inner_texts(),
                'blocked':list(blocked.items())},ensure_ascii=False,indent=2))
    except TimeoutError:
        print('login interaction timed out',flush=True)
        sys.exit(2)
    finally:
        b.close()
