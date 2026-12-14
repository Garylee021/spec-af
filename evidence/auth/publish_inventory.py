from collections import Counter
from pathlib import Path
import csv, json, re
from mirrorspec import binding, feature_graph, progress, schema, yamlmini
from mirrorspec.lint import artifact_issues_for
from mirrorspec.server import build_context
from mirrorspec.tools import tool_progress
from yaml import safe_dump

root=Path(__file__).resolve().parents[2]
spec=root/'spec'
evidence=root/'evidence'
front=spec/'architecture/frontend'
front.mkdir(parents=True,exist_ok=True)
observed=json.loads((evidence/'auth/menu-observations.json').read_text())
visual=json.loads((evidence/'auth/visual-observations.json').read_text())
shell=json.loads((evidence/'auth/shell-measurements.json').read_text())
pages={tuple(page['menu']):page for page in observed['pages']}
failures={tuple(item['menu']):item for item in observed['failures']}
domain_ids={'策略':'POLICY','对象':'OBJECT','网络':'NETWORK','系统':'SYSTEM'}
nav=[]
leaves=[]
routes={'ROUTE-LOGIN':'/login.php','ROUTE-MANAGEMENT':'/framework.php'}
reference=['ROUTE-LOGIN','ROUTE-MANAGEMENT']
for domain, items in observed['menus'].items():
    domain_id=domain_ids[domain]
    branch={'id':f'NAV-{domain_id}','label':domain,'children':[]}
    by_path={():branch}
    for ordinal, item in enumerate(items,start=1):
        parents=tuple(item['ancestors'])
        label=item['label']
        path=(*parents,label)
        ident=f'{domain_id}-{ordinal:03d}'
        node={'id':f'NAV-{ident}','label':label}
        by_path[parents]['children'].append(node)
        by_path[path]=node
        if item['sub']:
            node['children']=[]
            continue
        tier='L2'
        if re.search(r'状态|^查看|日志|监控|诊断|抓包|路由测试|在线用户|^关于|报表',label):
            tier='L3'
        if label=='应用控制策略':
            tier='L1'
            node['page_id']='PAGE-'+ident
        node['fidelity_tier']=tier
        menu=(domain,*path)
        record=pages.get(menu)
        logical='ROUTE-'+ident
        if record and record['selected'] and record['fragment']:
            routes[logical]=record['path']+'#'+record['fragment']
            reference.append(logical)
        leaves.append((menu,ident,tier,logical,record))
    if branch['children']:
        nav.append(branch)

def write_yaml(path,value):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(safe_dump(value,allow_unicode=True,sort_keys=False),encoding='utf-8')

def write_artifact(rel,value,kind):
    target=spec/rel
    if rel.endswith('.json'):
        content=json.dumps(value,ensure_ascii=False,indent=2)+'\n'
    else:
        content=safe_dump(value,allow_unicode=True,sort_keys=False)
    issues=artifact_issues_for(kind,rel,content)
    if issues:
        raise ValueError((rel,issues))
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_text(content,encoding='utf-8')

auth_anchor='management-navigation'
targets={auth_anchor:{'description':'登录后可见的管理导航'},
         'login-username':{'description':'登录界面的用户名输入'},
         'login-password':{'description':'登录界面的密码输入'},
         'login-submit':{'description':'登录确认操作'},
         'application-policy-table':{'description':'应用控制策略列表'}}
locators={auth_anchor:{'by':'css','selector':'header [role=menuitem]'},
          'login-username':{'by':'css','selector':'input[name=user]'},
          'login-password':{'by':'css','selector':'input[type=password]'},
          'login-submit':{'by':'role','role':'button','name':'立即登录','exact':True},
          'application-policy-table':{'by':'css','selector':'.x-grid3-hd-inner'}}
config={'version':1,'routes':routes,'apis':{},'targets':locators,
        'visual':{
            'management-shell':{'header_nav':'header [role=menuitem]','sidebar':'aside','content':'main'},
            'login':{'login_username':'input[name=user]','login_submit':'button:has-text("立即登录")'},
            'application-policy':{'content':'main','grid_header':'.x-grid3-hd-inner:visible'}
        }}
# Unrecognized visual slots are omitted. Observations remain in private evidence.
allowed_visual={'header_nav','sidebar','content','login_username','login_submit'}
config['visual']={k:{slot:selector for slot,selector in v.items() if slot in allowed_visual}
                  for k,v in config['visual'].items()}
binding.Binding(config)
write_yaml(spec/'bindings/source.binding.yaml',config)
freedom=yamlmini.load(spec/'_freedom.yaml')
freedom['testability']={'routes':reference,'targets':targets}
write_yaml(spec/'_freedom.yaml',freedom)
manifest=yamlmini.load(spec/'_manifest.yaml')
manifest['system']['version_observed']='8.0.95（管理界面）'
manifest['system']['sources']={'evidence_held_by_evaluator':True,'screenshots':'evidence/shots/'}
manifest['system']['observation_boundary']=['api','dom','pixel']
manifest['system']['environment']={'locale':'zh-CN'}
manifest['system']['defect_policy']='ask'
write_yaml(spec/'_manifest.yaml',manifest)
write_yaml(spec/'_side_effects.yaml',{'side_effects':[]})
write_artifact('architecture/frontend/navigation.yaml',{'version':1,'roots':nav},'architecture')
viewport={'width':shell['viewport'][0],'height':shell['viewport'][1]}
density={'header_height':shell['regions']['header']['height'],'sidebar_width':shell['regions']['aside']['width']}
write_artifact('architecture/frontend/visual-baseline.yaml',{'version':1,'visual':{
    'layout_mode':'app_shell','density':density,
    'acceptance':{'route':'ROUTE-MANAGEMENT','viewports':[viewport],'authenticated':True}}},'architecture')
write_artifact('architecture/frontend/login-baseline.yaml',{'version':1,'visual':{
    'login_controls':{'submit_label':'立即登录'},
    'acceptance':{'route':'ROUTE-LOGIN','viewports':[viewport],'authenticated':False}}},'architecture')
for menu,ident,tier,logical,record in leaves:
    if tier!='L1':
        continue
    measurements=f'pages/PAGE-{ident}.components.json'
    write_artifact(measurements,visual['application_control'],'page')
    write_artifact(f'pages/PAGE-{ident}.yaml',{'version':1,'page_id':f'PAGE-{ident}',
        'menu_id':f'NAV-{ident}','component_measurements':measurements,
        'visual':{'acceptance':{'route':logical,'viewports':[viewport],'authenticated':True}}},'page')

with (root/'inventory.csv').open('w',encoding='utf-8-sig',newline='') as handle:
    rows=csv.writer(handle)
    rows.writerow(['type','id','name','included','note','source','menu_id','page_id'])
    for menu,ident,tier,logical,record in leaves:
        known=logical in routes
        path=' > '.join(menu)
        note=f'{tier}，已确认菜单可达' if known else f'{tier}，TODO(confirm) 确认页面可达'
        if known and (record['blocked'] or tier=='L1'):
            note+='；TODO(confirm) 核实被拦截请求涉及的数据'
        rows.writerow(['page',logical,path,'是',note,'observed-menu',f'NAV-{ident}',f'PAGE-{ident}' if tier=='L1' else ''])

ws=str(root)
for task,files,note in [
    ('P1-INIT',['spec/_manifest.yaml'],'范围已确认；只读采集当前账号可见功能页'),
    ('P2-AUTH',[],'已验证登录和恢复会话；登录材料由采集方保管'),
    ('P1-INV',['inventory.csv'],'已建立账号可见菜单清单与到达状态'),
]:
    progress.update_task(root,task,status='done',artifacts=files,note=note)
result=tool_progress(build_context(),{'workspace_dir':ws,'action':'build_feature_graph'})['summary']
if not result.get('ok'):
    raise ValueError(result)
graph=feature_graph.load_workspace(root)
if any('backend_hints' in node for node in graph['nodes'].values()):
    for node in graph['nodes'].values():
        node.pop('backend_hints',None)
    feature_graph.write_graph(root,graph)

missing=[(menu,ident) for menu,ident,tier,logical,record in leaves if logical not in routes]
counts=Counter(menu[0] for menu,_,_,_,_ in leaves)
confirmed=Counter(menu[0] for menu,ident,tier,logical,_ in leaves if logical in routes)
needs_check=[menu for menu,ident,tier,logical,record in leaves if logical in routes and (record['blocked'] or tier=='L1')]
draft_components='evidence/auth/visual-observations.json'
progress.update_task(root,'P2-FRAMEWORK',status='in_progress',
    artifacts=['spec/architecture/frontend/navigation.yaml','spec/architecture/frontend/visual-baseline.yaml',
               'spec/architecture/frontend/login-baseline.yaml',draft_components],
    note='已记录框架和登录页基线；全局组件测量只登记可直接观测的样本')
progress.update_task(root,'P4-TODO',status='in_progress',
    note='待核实部分数据请求、内嵌页签和业务契约；本轮无配置写入')
report=['# Af8095 只读采集记录','','管理界面显示版本 8.0.95。挂载镜像版本为 8.0.95.2062 Build20240712，另有服务包与 VMware 补丁。镜像详情见工作区中的离线分析。','',
        '| 功能域 | 可见菜单叶子 | 已验证到达 |','| --- | ---: | ---: |']
for domain in counts:
    report.append(f'| {domain} | {counts[domain]} | {confirmed[domain]} |')
report.extend(['',f'共 {len(leaves)} 个菜单叶子，{sum(confirmed.values())} 个观察到选中菜单及页面路由。',
    '已记录登录与管理框架，以及应用控制策略的 L1 页面样本。常规业务页为 L2，状态、日志、诊断等读取范围为 L3。',
    '', '## 待核实', '',
    f'- 有 {len(needs_check)} 个已到达页面在本轮采集期间记录到被拦截的请求，或在初始加载时观察到请求被拦截。相关记录收在私有证据中。',
    '- 页面数据契约、写入读回、系统态副作用和完整组件状态仍需证据。',
    '- 已登记主导航页签及其可见文字。页签内容单独核实后才能计入行为覆盖。',
    '- 采集浏览器仅使用测试设备的已观察登录请求建立会话，页面采集仅放行同源 GET；工作区另行保存证据。',
])
for menu,ident in missing:
    label=' > '.join(menu)
    report.append(f'- {label}（FEAT-NAV-{ident}）入口等待核实。')
(root/'reports/readonly-collection.md').write_text('\n'.join(report)+'\n',encoding='utf-8')
print(f'leaves={len(leaves)} bound={sum(confirmed.values())} missing={len(missing)} blocked_on_pages={len(needs_check)} tiers={dict(Counter(x[2] for x in leaves))}')
print('counts',dict(counts),'confirmed',dict(confirmed))
