# MirrorSpec 进度看板

- 范围内模块 82，已逆向 2，已验证 0
- 已登记任务：已完成 14/26 (54%)
- 当前阶段：Phase 4：人工消缺与覆盖审计
- 当前阻塞：无

## 公共底座

### Phase 0：材料盘点、技术画像与文档索引
- ✅ `P0-SOURCES` 核对可用材料、技术画像、文档版本与运行环境 — 已核对既有登录记录、管理前端及解码目录画像。帮助归档为目录和一篇正文，未重新登录。 (`.mirrorspec/sources.json`)

### Phase 1：系统技术架构采样勘探与逆向（1A 前端 + 1B 后端）
- ✅ `P1-INIT` [1A 系统技术架构] 工作区初始化与范围确认 — 范围已确认；只读采集当前账号可见功能页 (`spec/_manifest.yaml`)
- ✅ `P1-INV` [1A 系统技术架构] 能力清单 inventory.csv 建立 — 已建立账号可见菜单清单与到达状态 (`inventory.csv`)

### Phase 1B/2：系统技术架构规约收口与全局功能图
- ✅ `P2-AUTH` [1A 系统技术架构] 会话鉴权与 probe-headers.yaml — 已验证登录和恢复会话；登录材料由采集方保管
- ✅ `P2-FRAMEWORK` [1A 系统技术架构] 前端路由菜单 / visual-baseline / 组件测量 / 登录页基线（spec/architecture/frontend/） — 六个主题有已观察依据。跨页样本、其他角色及更多视觉槽位留待补充。 (`spec/architecture/frontend/shared-behavior.yaml`, `spec/architecture/frontend/navigation.yaml`, `spec/architecture/frontend/visual-baseline.yaml`, `spec/architecture/frontend/login-baseline.yaml`, `spec/architecture/frontend/component-states.yaml`)
- ✅ `P1B-BACKEND` [1B 系统技术架构] 后端架构骨架采集（inspect_backend → spec/architecture/backend/*） — 六个主题已复核。保留静态和页面证据的区别，三份主文件未签核运行结论。 (`spec/architecture/backend/shared-behavior.yaml`, `spec/architecture/backend/conventions.yaml`, `spec/architecture/backend/common_persistence.yaml`, `spec/architecture/backend/toolchain_skeleton.yaml`, `spec/architecture/backend/operation-tracing.yaml`)
- ✅ `P2-FEATURE-GRAPH` 生成全局功能图，每个叶子显式声明 fidelity_tier — 独立控制台 174 个入口，82 个有到达记录，92 个静态候选暂不计入验收。嵌入模式 24 项另列。 (`spec/feature_graph.yaml`, `FEATURE_TREE.md`, `spec/architecture/frontend/navigation.yaml`, `spec/architecture/frontend/static-navigation.yaml`, `reports/navigation-comparison.md`)

### Phase 4：人工消缺与覆盖审计
- 🔄 `P4-TODO` 清理 TODO(confirm) — 公共组件状态已补采和登记。组件主题全量槽位、跨页面状态与完整操作闭环仍待补。 (`reports/readonly-collection.md`, `reports/common-audit.md`, `reports/common-audit.json`, `spec/common/index.yaml`, `spec/common/components.yaml`, `evidence/auth/component-state-observations.json`)
- 🔄 `P4-LINT` 全量 lint_pack — 网络对象单节点严格校验已通过。全局仍有 81 个其他叶子缺少需求步骤。 (`reports/lint.json`, `reports/collection-validation.json`, `reports/common-audit.json`)
- ⬜ `P4-COV` 覆盖率审计 coverage_audit

### Phase 5：洁净导出、源规约 Git 仓库与盲测交付
- ⬜ `P5-EXPORT` export-public-spec / export-spec-repo 导出洁净源规约 Git 仓库
- ⬜ `P5-COMPILE` 用 compile-heldout --binding <path> 编译隔离盲测集

## 模块分片

当前范围 82 个叶子，另有 92 个[静态候选](FEATURE_TREE.md)待核实。

- `FEAT-NAV-OBJECT-016` IP地址库 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-014` URL分类库 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-013` 应用识别库 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-015` 文件类型组 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-006` WEB应用防护 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-007` 僵尸网络 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-008` 内容安全 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-005` 漏洞攻击防护 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-010` 安全规则库 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-011` 自定义规则库 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-017` 时间计划 · reversed · Codex · 0/0 (0%)
- `FEAT-NAV-OBJECT-003` 服务 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-OBJECT-001` 网络对象 · reversed · Gary · 7/7 (100%)
  - 采集已完成 · 规约已完成 · 校验已完成 · 验收待完成
  - ✅ `FEAT-NAV-OBJECT-001-CAPTURE` [前端轨] 网络对象：页面状态/视觉采样 capture_state
  - ✅ `FEAT-NAV-OBJECT-001-FE-SPEC` [前端轨] 网络对象：pages/<mod> 与 UI 交互断言
  - ✅ `FEAT-NAV-OBJECT-001-BE-SLICE` [后端轨] 网络对象：从页面与 API 追踪处理方、存储、校验与副作用
  - ✅ `FEAT-NAV-OBJECT-001-BE-PROBE` [后端轨] 网络对象：通过页面复核提交、错误反馈及刷新后的状态
  - ✅ `FEAT-NAV-OBJECT-001-MODEL` 网络对象：实体/契约/错误与状态机汇总
  - ✅ `FEAT-NAV-OBJECT-001-SPEC` 网络对象：完整 REQ 编写
  - ✅ `FEAT-NAV-OBJECT-001-LINT` 网络对象：单节点 4 层守恒 lint 过检
- `FEAT-NAV-OBJECT-002` 链路检测 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-006` 地址转换 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-009` DoS/DDoS防护 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-008` 安全防护策略 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-012` 物理通道配置 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-013` 虚拟线路配置 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-010` 解密 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-018` LDAP自动同步 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-017` 用户导入 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-016` 组/用户 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-022` 外部认证服务器 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-020` 认证策略 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-021` 认证选项 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-003` 地域访问控制 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-002` 应用控制策略 · claimed · Codex · 0/7 (0%)
  - 采集待完成 · 规约待完成 · 校验待完成 · 验收待完成
  - 🔄 `FEAT-NAV-POLICY-002-CAPTURE` [前端轨] 应用控制策略：页面状态/视觉采样 capture_state
  - ⬜ `FEAT-NAV-POLICY-002-FE-SPEC` [前端轨] 应用控制策略：pages/<mod> 与 UI 交互断言
  - ⬜ `FEAT-NAV-POLICY-002-BE-SLICE` [后端轨] 应用控制策略：从页面与 API 追踪处理方、存储、校验与副作用
  - ⬜ `FEAT-NAV-POLICY-002-BE-PROBE` [后端轨] 应用控制策略：通过页面复核提交、错误反馈及刷新后的状态
  - ⬜ `FEAT-NAV-POLICY-002-MODEL` 应用控制策略：实体/契约/错误与状态机汇总
  - 🔄 `FEAT-NAV-POLICY-002-SPEC` 应用控制策略：完整 REQ 编写
  - ⬜ `FEAT-NAV-POLICY-002-LINT` 应用控制策略：单节点 4 层守恒 lint 过检
- `FEAT-NAV-POLICY-004` 本机访问控制 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-005` 连接数控制 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-POLICY-023` 页面定制 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-015` SNMP · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-024` 集中管理 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-010` 安全能力更新 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-013` 分析工具 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-012` 故障排查 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-014` 系统故障日志 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-016` 管理员账号 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-018` 备份与恢复 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-019` 系统升级 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-021` 补丁更新 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-020` 重启 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-007` HOSTS · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-006` NTP密钥 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-008` 授权管理 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-002` 控制台配置 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-005` 系统时间 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-003` 网络参数 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-004` 邮件&短信服务器 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-009` 隐私设置 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-SYSTEM-022` 高可用性 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-021` ARP · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-020` DHCP配置 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-018` DDNS · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-017` DNS透明代理 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-016` DNS配置 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-035` 内网域名解析 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-024` 在线用户 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-029` 接入选项 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-026` 用户管理 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-031` 登录管理 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-030` 虚拟IP池 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-028` 角色授权 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-032` 认证设置 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-033` 设备证书 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-034` 资源服务选项 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-027` 资源管理 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-025` 部署模式 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-002` 区域 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-001` 接口 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-014` 虚拟网线 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-009` BGP · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-007` OSPF · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-008` RIP · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-006` 多播路由 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-010` 查看路由 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-005` 策略路由 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-012` 访问列表 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-013` 路由映射 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-011` 路由测试 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-004` 静态路由 · skeleton · 未认领 · 0/0 (0%)
- `FEAT-NAV-NETWORK-022` 高级网络 · skeleton · 未认领 · 0/0 (0%)
