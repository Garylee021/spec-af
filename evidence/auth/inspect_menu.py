from pathlib import Path
from playwright.sync_api import sync_playwright
from mirrorspec.network import HostPolicy, browser_options
from urllib.parse import urlsplit
root=Path(__file__).resolve().parents[2]
with sync_playwright() as p, browser_options(HostPolicy(['10.10.5.241:443'])) as opts:
    b=p.chromium.launch(**opts)
    c=b.new_context(ignore_https_errors=True, service_workers='block',storage_state=str(root/'evidence/auth/storage_state.json'))
    c.route_web_socket('**/*',lambda ws:ws.close())
    c.route('**/*',lambda r:r.continue_() if r.request.method=='GET' and r.request.url.startswith('https://10.10.5.241/') else r.abort())
    page=c.new_page()
    page.goto('https://10.10.5.241/framework.php',wait_until='domcontentloaded',timeout=20000)
    page.locator('[role=menuitem]').first.wait_for(timeout=18000)
    page.wait_for_timeout(1200)
    print(page.locator('[role=menu]').evaluate_all("""els=>els.map(e=>[e.tagName,e.className, e.parentElement.className, e.parentElement.parentElement.className, e.getAttribute('aria-label'), e.children.length, e.innerText.slice(0,150)])"""))
    print(page.locator('[role=menuitem]').evaluate_all("""els=>els.slice(0,28).map(e=>[e.tagName,e.className,e.getAttribute('aria-expanded'),e.firstElementChild?.className,e.firstElementChild?.innerText?.slice(0,90), e.children.length])"""))
    print(page.locator('header').evaluate_all("""els=>els.map(e=>[e.className,e.innerText.slice(0,250),Array.from(e.querySelectorAll('[title],[aria-label],button')).map(n=>[n.title,n.getAttribute('aria-label'),n.innerText]).slice(0,50)])"""))
    print('body',page.locator('body').inner_text()[:600])
