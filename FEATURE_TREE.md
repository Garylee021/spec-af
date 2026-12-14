# MirrorSpec 功能树

- 共 174 个入口，其中 92 个仅有静态声明，暂不计入验收
- 叶子完成：2/82
- 已认领节点：3

## 树

- 🔄 `FEAT-ROOT` 系统根 (root)
  - ⬜ `FEAT-SHELL` 公共壳层 (shell)
  - ⬜ `FEAT-BACKEND-CORE` 后端公共骨架 (backend_core)
  - ⬜ `FEAT-AUTH` 登录鉴权 (auth)
  - 🔄 `FEAT-NAV-POLICY` 策略 (domain)
    - 🔄 `FEAT-NAV-POLICY-001` 访问控制 (module)
      - 📌 `FEAT-NAV-POLICY-002` 应用控制策略 (leaf) · Codex · 已到达
      - ⬜ `FEAT-NAV-POLICY-003` 地域访问控制 (leaf) · 已到达
      - ⬜ `FEAT-NAV-POLICY-004` 本机访问控制 (leaf) · 已到达
      - ⬜ `FEAT-NAV-POLICY-005` 连接数控制 (leaf) · 已到达
      - ⬜ `FEAT-STATIC-C8F11A5E1029` 网页关键字检测 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-0075AFF1F576` 协议命令控制 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-NAV-POLICY-006` 地址转换 (leaf) · 已到达
    - ⬜ `FEAT-NAV-POLICY-007` 安全策略 (module)
      - ⬜ `FEAT-NAV-POLICY-008` 安全防护策略 (leaf) · 已到达
      - ⬜ `FEAT-NAV-POLICY-009` DoS/DDoS防护 (leaf) · 已到达
      - ⬜ `FEAT-STATIC-ADAFAAAAE2B3` 云蜜罐诱捕策略 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-BBACD5E000CC` 违规外联检测策略 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-750EB8FFEB32` 仿冒接入检测策略 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-NAV-POLICY-010` 解密 (leaf) · 已到达
    - ⬜ `FEAT-NAV-POLICY-011` 流控 (module)
      - ⬜ `FEAT-NAV-POLICY-012` 物理通道配置 (leaf) · 已到达
      - ⬜ `FEAT-NAV-POLICY-013` 虚拟线路配置 (leaf) · 已到达
      - ⬜ `FEAT-STATIC-B7A0E55574D4` VPN通道配置 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-NAV-POLICY-014` 认证 (module)
      - ⬜ `FEAT-NAV-POLICY-015` 用户管理 (module)
        - ⬜ `FEAT-NAV-POLICY-016` 组/用户 (leaf) · 已到达
        - ⬜ `FEAT-NAV-POLICY-017` 用户导入 (leaf) · 已到达
        - ⬜ `FEAT-NAV-POLICY-018` LDAP自动同步 (leaf) · 已到达
      - ⬜ `FEAT-NAV-POLICY-019` 用户认证 (module)
        - ⬜ `FEAT-NAV-POLICY-020` 认证策略 (leaf) · 已到达
        - ⬜ `FEAT-NAV-POLICY-021` 认证选项 (leaf) · 已到达
        - ⬜ `FEAT-NAV-POLICY-022` 外部认证服务器 (leaf) · 已到达
      - ⬜ `FEAT-STATIC-1C81428D2B6E` 用户认证状态 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-NAV-POLICY-023` 页面定制 (leaf) · 已到达
  - 🔄 `FEAT-NAV-OBJECT` 对象 (domain)
    - ✅ `FEAT-NAV-OBJECT-001` 网络对象 (leaf) · Gary · 已到达
    - ⬜ `FEAT-NAV-OBJECT-002` 链路检测 (leaf) · 已到达
    - ⬜ `FEAT-NAV-OBJECT-003` 服务 (leaf) · 已到达
    - ⬜ `FEAT-NAV-OBJECT-004` 安全策略模板 (module)
      - ⬜ `FEAT-NAV-OBJECT-005` 漏洞攻击防护 (leaf) · 已到达
      - ⬜ `FEAT-NAV-OBJECT-006` WEB应用防护 (leaf) · 已到达
      - ⬜ `FEAT-NAV-OBJECT-007` 僵尸网络 (leaf) · 已到达
      - ⬜ `FEAT-NAV-OBJECT-008` 内容安全 (leaf) · 已到达
    - ⬜ `FEAT-NAV-OBJECT-009` 安全防护规则库 (module)
      - ⬜ `FEAT-NAV-OBJECT-010` 安全规则库 (leaf) · 已到达
      - ⬜ `FEAT-NAV-OBJECT-011` 自定义规则库 (leaf) · 已到达
    - ⬜ `FEAT-NAV-OBJECT-012` 内容识别库 (module)
      - ⬜ `FEAT-NAV-OBJECT-013` 应用识别库 (leaf) · 已到达
      - ⬜ `FEAT-NAV-OBJECT-014` URL分类库 (leaf) · 已到达
      - ⬜ `FEAT-NAV-OBJECT-015` 文件类型组 (leaf) · 已到达
    - ⬜ `FEAT-NAV-OBJECT-016` IP地址库 (leaf) · 已到达
    - ✅ `FEAT-NAV-OBJECT-017` 时间计划 (leaf) · Codex · 已到达
    - ⬜ `FEAT-STATIC-ABCC9F776DF9` SLB服务器池 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-7F2FA46952F1` 信任的证书颁发机构 (leaf) · 静态候选，原因待核实
  - ⬜ `FEAT-NAV-NETWORK` 网络 (domain)
    - ⬜ `FEAT-NAV-NETWORK-001` 接口 (leaf) · 已到达
    - ⬜ `FEAT-NAV-NETWORK-002` 区域 (leaf) · 已到达
    - ⬜ `FEAT-NAV-NETWORK-003` 路由 (module)
      - ⬜ `FEAT-NAV-NETWORK-004` 静态路由 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-005` 策略路由 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-006` 多播路由 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-007` OSPF (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-008` RIP (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-009` BGP (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-010` 查看路由 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-011` 路由测试 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-012` 访问列表 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-013` 路由映射 (leaf) · 已到达
    - ⬜ `FEAT-NAV-NETWORK-014` 虚拟网线 (leaf) · 已到达
    - ⬜ `FEAT-NAV-NETWORK-015` DNS (module)
      - ⬜ `FEAT-NAV-NETWORK-016` DNS配置 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-017` DNS透明代理 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-018` DDNS (leaf) · 已到达
    - ⬜ `FEAT-NAV-NETWORK-019` DHCP (module)
      - ⬜ `FEAT-NAV-NETWORK-020` DHCP配置 (leaf) · 已到达
      - ⬜ `FEAT-STATIC-70AF2CD4B754` DHCP状态 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-NAV-NETWORK-021` ARP (leaf) · 已到达
    - ⬜ `FEAT-NAV-NETWORK-022` 高级网络 (leaf) · 已到达
    - ⬜ `FEAT-NAV-NETWORK-023` SSLVPN (module)
      - ⬜ `FEAT-NAV-NETWORK-024` 在线用户 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-025` 部署模式 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-026` 用户管理 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-027` 资源管理 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-028` 角色授权 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-029` 接入选项 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-030` 虚拟IP池 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-031` 登录管理 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-032` 认证设置 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-033` 设备证书 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-034` 资源服务选项 (leaf) · 已到达
      - ⬜ `FEAT-NAV-NETWORK-035` 内网域名解析 (leaf) · 已到达
    - ⬜ `FEAT-STATIC-9F62D60DD575` Sangfor/IPSecVPN (module)
      - ⬜ `FEAT-STATIC-071BE776F5CF` VPN运行状态 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-2C0B9DCD0A34` SDWAN配置 (module)
        - ⬜ `FEAT-STATIC-115690142736` SDWAN选路模板 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-CA92673E1EB4` SOFAST优化设置 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-73A462AD727D` 应用分类 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-23DD4D418849` VPN配置向导 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-FDA21960DBEA` Sangfor VPN配置 (module)
        - ⬜ `FEAT-STATIC-23101AA9B947` 基本配置 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-29706D65AA81` 接入账号管理 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-7F746D43C40B` 连接管理 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-50D21B85A644` 多中心设置 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-7D20AC4C26D2` SD-WAN智能选路 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-64D2A2D36B52` 高级配置 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-C4B1F1F4E3FF` IPSec VPN配置 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-C514EF044A43` 通用配置 (module)
        - ⬜ `FEAT-STATIC-FA1D979EFF9B` VPN线路配置 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-422B3B3B914D` 证书请求 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-B06D1022AE5F` 证书管理 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-65220F1D94E4` VPN内网服务 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-FFCDE0F8679C` 与专线互备路由 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-28593249C863` VPN诊断工具 (module)
        - ⬜ `FEAT-STATIC-1AB4AB9B2438` 快速诊断 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-B6F549AD3E3B` 抓包工具 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-D944B2791F3E` VPN日志 (leaf) · 静态候选，原因待核实
  - ⬜ `FEAT-NAV-SYSTEM` 系统 (domain)
    - ⬜ `FEAT-NAV-SYSTEM-001` 通用设置 (module)
      - ⬜ `FEAT-NAV-SYSTEM-002` 控制台配置 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-003` 网络参数 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-004` 邮件&短信服务器 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-005` 系统时间 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-006` NTP密钥 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-007` HOSTS (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-008` 授权管理 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-009` 隐私设置 (leaf) · 已到达
      - ⬜ `FEAT-STATIC-9A8DDAF924DD` 跨三层MAC识别 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-975031095708` 带外管理 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-NAV-SYSTEM-010` 安全能力更新 (leaf) · 已到达
    - ⬜ `FEAT-NAV-SYSTEM-011` 排障 (module)
      - ⬜ `FEAT-NAV-SYSTEM-012` 故障排查 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-013` 分析工具 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-014` 系统故障日志 (leaf) · 已到达
      - ⬜ `FEAT-STATIC-8623329FC137` 包回放工具 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-A33F3BDD8C61` 命令行控制台 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-NAV-SYSTEM-015` SNMP (leaf) · 已到达
    - ⬜ `FEAT-NAV-SYSTEM-016` 管理员账号 (leaf) · 已到达
    - ⬜ `FEAT-NAV-SYSTEM-017` 系统维护 (module)
      - ⬜ `FEAT-NAV-SYSTEM-018` 备份与恢复 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-019` 系统升级 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-020` 重启 (leaf) · 已到达
      - ⬜ `FEAT-NAV-SYSTEM-021` 补丁更新 (leaf) · 已到达
      - ⬜ `FEAT-STATIC-C9B21EDBA22B` 升级日志 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-NAV-SYSTEM-022` 高可用性 (leaf) · 已到达
    - ⬜ `FEAT-NAV-SYSTEM-023` 中台对接管理 (module)
      - ⬜ `FEAT-NAV-SYSTEM-024` 集中管理 (leaf) · 已到达
      - ⬜ `FEAT-STATIC-A095A00B36AB` 信服管家 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-2F557CE97E52` 合规自检 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-8ED77739A982` 联动总线 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-459CCCF2B678` 虚拟系统 (module)
      - ⬜ `FEAT-STATIC-1BD60F01A9EC` 虚拟系统管理 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-EC0855637A6F` 资源池 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-DBCDB9EE5AC8` 密码卡管理 (leaf) · 静态候选，原因待核实
  - ⬜ `FEAT-STATIC-203C08E0D44A` 首页 (leaf) · 静态候选，原因待核实
  - ⬜ `FEAT-STATIC-5095FE4F1EB8` 安全运营 (domain)
    - ⬜ `FEAT-STATIC-C0B2948CDBA4` 安全运营中心 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-2A805661351D` 物联网安全 (module)
      - ⬜ `FEAT-STATIC-C9D68C573F7A` 资产列表 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-87014DA105FC` 资产发现设置 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-F4A0B69A2B5A` 入网管控设置 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-4229231D086B` 行业配置指引 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-E7888DC902A4` 业务安全 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-937F2D6869BE` 用户安全 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-B9C1AC819F5E` 专项防护 (module)
      - ⬜ `FEAT-STATIC-F7660C491AB1` 业务资产管理 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-21CADF6E7F67` 勒索专项防护 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-0F886137252B` 云蜜罐诱捕总览 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-AA5CFF74A542` 云端黑客IP防护 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-8CB5A60DB10A` 账号安全专项防护 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-7E7987C8393D` 终端应用管控 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-77B67894673C` 热点事件预警 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-C44EE52CC81C` 黑白名单 (module)
      - ⬜ `FEAT-STATIC-6821903DB2D7` 黑名单 (module)
        - ⬜ `FEAT-STATIC-63B860D56385` 永久封锁名单 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-60C98E5981E6` 临时封锁名单 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-4403713516E5` 白名单 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-05A8F64D820F` 下一代安全体系 (module)
      - ⬜ `FEAT-STATIC-5B4971F15106` 联动方案总览 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-000BD8F80BDA` 网云联动 (module)
        - ⬜ `FEAT-STATIC-70F3C4719457` 网云接入设置 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-6DB002B605F0` 云安全访问服务 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-E0846FF9A76B` 云鉴检测与防护 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-3B32640A366D` 云威胁情报网关防护 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-43BE8F7EC3CA` 网端联动 (module)
        - ⬜ `FEAT-STATIC-27A57FE2D835` 网端接入设置 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-ED5B39811807` 终端策略配置 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-0ADF25E0E090` 终端管理 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-B26903C14B63` 联动日志 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-85C2428F2E52` 升级管理 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-269A7D452D31` 蜜罐联动防护 (module)
        - ⬜ `FEAT-STATIC-12DC27412090` 蜜罐接入设置 (leaf) · 静态候选，原因待核实
        - ⬜ `FEAT-STATIC-AFA5AF40BE40` 蜜罐联动诱捕黑客IP (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-156AA4D39877` 高级威胁检测与防护(XDR) (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-FECB05585B85` 智能运营 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-4A9A34D603DD` 安全防护能力 (leaf) · 静态候选，原因待核实
  - ⬜ `FEAT-STATIC-FDC390061698` 监控 (domain)
    - ⬜ `FEAT-STATIC-99C629849BFA` 日志 (module)
      - ⬜ `FEAT-STATIC-AE9004FBCF78` 安全日志 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-54E1D78F942C` 行为日志 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-E3CD27B3FE8D` 系统日志 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-DC20CE6E08FD` Top N (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-EEFEE11169B1` 会话 (module)
      - ⬜ `FEAT-STATIC-911BBFFCFAD5` 会话列表 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-41B355AFB98D` 流量排行 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-0948CE2925A5` 异常流量 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-5DE8AE72E00E` 会话排行 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-585600950786` 流量管理状态 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-6F9C4A253EE4` 统计 (module)
      - ⬜ `FEAT-STATIC-72D3D39466EA` 应用统计 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-16AA914B10C1` 流量统计 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-824AF5C36687` 报表 (module)
      - ⬜ `FEAT-STATIC-78AB7A81EC9D` 安全风险报表 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-2B071E12420A` 报表订阅 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-BF13E01F53A5` 诊断 (module)
      - ⬜ `FEAT-STATIC-BD3D9D074C28` 报文示踪 (leaf) · 静态候选，原因待核实
    - ⬜ `FEAT-STATIC-0B0F41BE1D3C` 设置 (module)
      - ⬜ `FEAT-STATIC-C7C90EFFBE93` 日志设置 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-BCDD95168978` Top N设置 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-4FF0A5E06979` 告警设置 (leaf) · 静态候选，原因待核实
      - ⬜ `FEAT-STATIC-9F54CEAFA828` 日志库 (leaf) · 静态候选，原因待核实

## Mermaid

```mermaid
flowchart TD
  FEAT_AUTH["登录鉴权\nskeleton"]
  FEAT_BACKEND_CORE["后端公共骨架\nskeleton"]
  FEAT_NAV_NETWORK["网络\nskeleton"]
  FEAT_NAV_NETWORK_001["接口\nskeleton"]
  FEAT_NAV_NETWORK_002["区域\nskeleton"]
  FEAT_NAV_NETWORK_003["路由\nskeleton"]
  FEAT_NAV_NETWORK_004["静态路由\nskeleton"]
  FEAT_NAV_NETWORK_005["策略路由\nskeleton"]
  FEAT_NAV_NETWORK_006["多播路由\nskeleton"]
  FEAT_NAV_NETWORK_007["OSPF\nskeleton"]
  FEAT_NAV_NETWORK_008["RIP\nskeleton"]
  FEAT_NAV_NETWORK_009["BGP\nskeleton"]
  FEAT_NAV_NETWORK_010["查看路由\nskeleton"]
  FEAT_NAV_NETWORK_011["路由测试\nskeleton"]
  FEAT_NAV_NETWORK_012["访问列表\nskeleton"]
  FEAT_NAV_NETWORK_013["路由映射\nskeleton"]
  FEAT_NAV_NETWORK_014["虚拟网线\nskeleton"]
  FEAT_NAV_NETWORK_015["DNS\nskeleton"]
  FEAT_NAV_NETWORK_016["DNS配置\nskeleton"]
  FEAT_NAV_NETWORK_017["DNS透明代理\nskeleton"]
  FEAT_NAV_NETWORK_018["DDNS\nskeleton"]
  FEAT_NAV_NETWORK_019["DHCP\nskeleton"]
  FEAT_NAV_NETWORK_020["DHCP配置\nskeleton"]
  FEAT_NAV_NETWORK_021["ARP\nskeleton"]
  FEAT_NAV_NETWORK_022["高级网络\nskeleton"]
  FEAT_NAV_NETWORK_023["SSLVPN\nskeleton"]
  FEAT_NAV_NETWORK_024["在线用户\nskeleton"]
  FEAT_NAV_NETWORK_025["部署模式\nskeleton"]
  FEAT_NAV_NETWORK_026["用户管理\nskeleton"]
  FEAT_NAV_NETWORK_027["资源管理\nskeleton"]
  FEAT_NAV_NETWORK_028["角色授权\nskeleton"]
  FEAT_NAV_NETWORK_029["接入选项\nskeleton"]
  FEAT_NAV_NETWORK_030["虚拟IP池\nskeleton"]
  FEAT_NAV_NETWORK_031["登录管理\nskeleton"]
  FEAT_NAV_NETWORK_032["认证设置\nskeleton"]
  FEAT_NAV_NETWORK_033["设备证书\nskeleton"]
  FEAT_NAV_NETWORK_034["资源服务选项\nskeleton"]
  FEAT_NAV_NETWORK_035["内网域名解析\nskeleton"]
  FEAT_NAV_OBJECT["对象\nin_progress"]
  FEAT_NAV_OBJECT_001["网络对象\nreversed"]
  FEAT_NAV_OBJECT_002["链路检测\nskeleton"]
  FEAT_NAV_OBJECT_003["服务\nskeleton"]
  FEAT_NAV_OBJECT_004["安全策略模板\nskeleton"]
  FEAT_NAV_OBJECT_005["漏洞攻击防护\nskeleton"]
  FEAT_NAV_OBJECT_006["WEB应用防护\nskeleton"]
  FEAT_NAV_OBJECT_007["僵尸网络\nskeleton"]
  FEAT_NAV_OBJECT_008["内容安全\nskeleton"]
  FEAT_NAV_OBJECT_009["安全防护规则库\nskeleton"]
  FEAT_NAV_OBJECT_010["安全规则库\nskeleton"]
  FEAT_NAV_OBJECT_011["自定义规则库\nskeleton"]
  FEAT_NAV_OBJECT_012["内容识别库\nskeleton"]
  FEAT_NAV_OBJECT_013["应用识别库\nskeleton"]
  FEAT_NAV_OBJECT_014["URL分类库\nskeleton"]
  FEAT_NAV_OBJECT_015["文件类型组\nskeleton"]
  FEAT_NAV_OBJECT_016["IP地址库\nskeleton"]
  FEAT_NAV_OBJECT_017["时间计划\nreversed"]
  FEAT_NAV_POLICY["策略\nin_progress"]
  FEAT_NAV_POLICY_001["访问控制\nin_progress"]
  FEAT_NAV_POLICY_002["应用控制策略\nclaimed"]
  FEAT_NAV_POLICY_003["地域访问控制\nskeleton"]
  FEAT_NAV_POLICY_004["本机访问控制\nskeleton"]
  FEAT_NAV_POLICY_005["连接数控制\nskeleton"]
  FEAT_NAV_POLICY_006["地址转换\nskeleton"]
  FEAT_NAV_POLICY_007["安全策略\nskeleton"]
  FEAT_NAV_POLICY_008["安全防护策略\nskeleton"]
  FEAT_NAV_POLICY_009["DoS/DDoS防护\nskeleton"]
  FEAT_NAV_POLICY_010["解密\nskeleton"]
  FEAT_NAV_POLICY_011["流控\nskeleton"]
  FEAT_NAV_POLICY_012["物理通道配置\nskeleton"]
  FEAT_NAV_POLICY_013["虚拟线路配置\nskeleton"]
  FEAT_NAV_POLICY_014["认证\nskeleton"]
  FEAT_NAV_POLICY_015["用户管理\nskeleton"]
  FEAT_NAV_POLICY_016["组/用户\nskeleton"]
  FEAT_NAV_POLICY_017["用户导入\nskeleton"]
  FEAT_NAV_POLICY_018["LDAP自动同步\nskeleton"]
  FEAT_NAV_POLICY_019["用户认证\nskeleton"]
  FEAT_NAV_POLICY_020["认证策略\nskeleton"]
  FEAT_NAV_POLICY_021["认证选项\nskeleton"]
  FEAT_NAV_POLICY_022["外部认证服务器\nskeleton"]
  FEAT_NAV_POLICY_023["页面定制\nskeleton"]
  FEAT_NAV_SYSTEM["系统\nskeleton"]
  FEAT_NAV_SYSTEM_001["通用设置\nskeleton"]
  FEAT_NAV_SYSTEM_002["控制台配置\nskeleton"]
  FEAT_NAV_SYSTEM_003["网络参数\nskeleton"]
  FEAT_NAV_SYSTEM_004["邮件&短信服务器\nskeleton"]
  FEAT_NAV_SYSTEM_005["系统时间\nskeleton"]
  FEAT_NAV_SYSTEM_006["NTP密钥\nskeleton"]
  FEAT_NAV_SYSTEM_007["HOSTS\nskeleton"]
  FEAT_NAV_SYSTEM_008["授权管理\nskeleton"]
  FEAT_NAV_SYSTEM_009["隐私设置\nskeleton"]
  FEAT_NAV_SYSTEM_010["安全能力更新\nskeleton"]
  FEAT_NAV_SYSTEM_011["排障\nskeleton"]
  FEAT_NAV_SYSTEM_012["故障排查\nskeleton"]
  FEAT_NAV_SYSTEM_013["分析工具\nskeleton"]
  FEAT_NAV_SYSTEM_014["系统故障日志\nskeleton"]
  FEAT_NAV_SYSTEM_015["SNMP\nskeleton"]
  FEAT_NAV_SYSTEM_016["管理员账号\nskeleton"]
  FEAT_NAV_SYSTEM_017["系统维护\nskeleton"]
  FEAT_NAV_SYSTEM_018["备份与恢复\nskeleton"]
  FEAT_NAV_SYSTEM_019["系统升级\nskeleton"]
  FEAT_NAV_SYSTEM_020["重启\nskeleton"]
  FEAT_NAV_SYSTEM_021["补丁更新\nskeleton"]
  FEAT_NAV_SYSTEM_022["高可用性\nskeleton"]
  FEAT_NAV_SYSTEM_023["中台对接管理\nskeleton"]
  FEAT_NAV_SYSTEM_024["集中管理\nskeleton"]
  FEAT_ROOT["系统根\nin_progress"]
  FEAT_SHELL["公共壳层\nskeleton"]
  FEAT_STATIC_000BD8F80BDA["网云联动\nskeleton"]
  FEAT_STATIC_0075AFF1F576["协议命令控制\nskeleton · 静态候选"]
  FEAT_STATIC_05A8F64D820F["下一代安全体系\nskeleton"]
  FEAT_STATIC_071BE776F5CF["VPN运行状态\nskeleton · 静态候选"]
  FEAT_STATIC_0948CE2925A5["异常流量\nskeleton · 静态候选"]
  FEAT_STATIC_0ADF25E0E090["终端管理\nskeleton · 静态候选"]
  FEAT_STATIC_0B0F41BE1D3C["设置\nskeleton"]
  FEAT_STATIC_0F886137252B["云蜜罐诱捕总览\nskeleton · 静态候选"]
  FEAT_STATIC_115690142736["SDWAN选路模板\nskeleton · 静态候选"]
  FEAT_STATIC_12DC27412090["蜜罐接入设置\nskeleton · 静态候选"]
  FEAT_STATIC_156AA4D39877["高级威胁检测与防护(XDR)\nskeleton · 静态候选"]
  FEAT_STATIC_16AA914B10C1["流量统计\nskeleton · 静态候选"]
  FEAT_STATIC_1AB4AB9B2438["快速诊断\nskeleton · 静态候选"]
  FEAT_STATIC_1BD60F01A9EC["虚拟系统管理\nskeleton · 静态候选"]
  FEAT_STATIC_1C81428D2B6E["用户认证状态\nskeleton · 静态候选"]
  FEAT_STATIC_203C08E0D44A["首页\nskeleton · 静态候选"]
  FEAT_STATIC_21CADF6E7F67["勒索专项防护\nskeleton · 静态候选"]
  FEAT_STATIC_23101AA9B947["基本配置\nskeleton · 静态候选"]
  FEAT_STATIC_23DD4D418849["VPN配置向导\nskeleton · 静态候选"]
  FEAT_STATIC_269A7D452D31["蜜罐联动防护\nskeleton"]
  FEAT_STATIC_27A57FE2D835["网端接入设置\nskeleton · 静态候选"]
  FEAT_STATIC_28593249C863["VPN诊断工具\nskeleton"]
  FEAT_STATIC_29706D65AA81["接入账号管理\nskeleton · 静态候选"]
  FEAT_STATIC_2A805661351D["物联网安全\nskeleton"]
  FEAT_STATIC_2B071E12420A["报表订阅\nskeleton · 静态候选"]
  FEAT_STATIC_2C0B9DCD0A34["SDWAN配置\nskeleton"]
  FEAT_STATIC_2F557CE97E52["合规自检\nskeleton · 静态候选"]
  FEAT_STATIC_3B32640A366D["云威胁情报网关防护\nskeleton · 静态候选"]
  FEAT_STATIC_41B355AFB98D["流量排行\nskeleton · 静态候选"]
  FEAT_STATIC_4229231D086B["行业配置指引\nskeleton · 静态候选"]
  FEAT_STATIC_422B3B3B914D["证书请求\nskeleton · 静态候选"]
  FEAT_STATIC_43BE8F7EC3CA["网端联动\nskeleton"]
  FEAT_STATIC_4403713516E5["白名单\nskeleton · 静态候选"]
  FEAT_STATIC_459CCCF2B678["虚拟系统\nskeleton"]
  FEAT_STATIC_4A9A34D603DD["安全防护能力\nskeleton · 静态候选"]
  FEAT_STATIC_4FF0A5E06979["告警设置\nskeleton · 静态候选"]
  FEAT_STATIC_5095FE4F1EB8["安全运营\nskeleton"]
  FEAT_STATIC_50D21B85A644["多中心设置\nskeleton · 静态候选"]
  FEAT_STATIC_54E1D78F942C["行为日志\nskeleton · 静态候选"]
  FEAT_STATIC_585600950786["流量管理状态\nskeleton · 静态候选"]
  FEAT_STATIC_5B4971F15106["联动方案总览\nskeleton · 静态候选"]
  FEAT_STATIC_5DE8AE72E00E["会话排行\nskeleton · 静态候选"]
  FEAT_STATIC_60C98E5981E6["临时封锁名单\nskeleton · 静态候选"]
  FEAT_STATIC_63B860D56385["永久封锁名单\nskeleton · 静态候选"]
  FEAT_STATIC_64D2A2D36B52["高级配置\nskeleton · 静态候选"]
  FEAT_STATIC_65220F1D94E4["VPN内网服务\nskeleton · 静态候选"]
  FEAT_STATIC_6821903DB2D7["黑名单\nskeleton"]
  FEAT_STATIC_6DB002B605F0["云安全访问服务\nskeleton · 静态候选"]
  FEAT_STATIC_6F9C4A253EE4["统计\nskeleton"]
  FEAT_STATIC_70AF2CD4B754["DHCP状态\nskeleton · 静态候选"]
  FEAT_STATIC_70F3C4719457["网云接入设置\nskeleton · 静态候选"]
  FEAT_STATIC_72D3D39466EA["应用统计\nskeleton · 静态候选"]
  FEAT_STATIC_73A462AD727D["应用分类\nskeleton · 静态候选"]
  FEAT_STATIC_750EB8FFEB32["仿冒接入检测策略\nskeleton · 静态候选"]
  FEAT_STATIC_77B67894673C["热点事件预警\nskeleton · 静态候选"]
  FEAT_STATIC_78AB7A81EC9D["安全风险报表\nskeleton · 静态候选"]
  FEAT_STATIC_7D20AC4C26D2["SD-WAN智能选路\nskeleton · 静态候选"]
  FEAT_STATIC_7E7987C8393D["终端应用管控\nskeleton · 静态候选"]
  FEAT_STATIC_7F2FA46952F1["信任的证书颁发机构\nskeleton · 静态候选"]
  FEAT_STATIC_7F746D43C40B["连接管理\nskeleton · 静态候选"]
  FEAT_STATIC_824AF5C36687["报表\nskeleton"]
  FEAT_STATIC_85C2428F2E52["升级管理\nskeleton · 静态候选"]
  FEAT_STATIC_8623329FC137["包回放工具\nskeleton · 静态候选"]
  FEAT_STATIC_87014DA105FC["资产发现设置\nskeleton · 静态候选"]
  FEAT_STATIC_8CB5A60DB10A["账号安全专项防护\nskeleton · 静态候选"]
  FEAT_STATIC_8ED77739A982["联动总线\nskeleton · 静态候选"]
  FEAT_STATIC_911BBFFCFAD5["会话列表\nskeleton · 静态候选"]
  FEAT_STATIC_937F2D6869BE["用户安全\nskeleton · 静态候选"]
  FEAT_STATIC_975031095708["带外管理\nskeleton · 静态候选"]
  FEAT_STATIC_99C629849BFA["日志\nskeleton"]
  FEAT_STATIC_9A8DDAF924DD["跨三层MAC识别\nskeleton · 静态候选"]
  FEAT_STATIC_9F54CEAFA828["日志库\nskeleton · 静态候选"]
  FEAT_STATIC_9F62D60DD575["Sangfor/IPSecVPN\nskeleton"]
  FEAT_STATIC_A095A00B36AB["信服管家\nskeleton · 静态候选"]
  FEAT_STATIC_A33F3BDD8C61["命令行控制台\nskeleton · 静态候选"]
  FEAT_STATIC_AA5CFF74A542["云端黑客IP防护\nskeleton · 静态候选"]
  FEAT_STATIC_ABCC9F776DF9["SLB服务器池\nskeleton · 静态候选"]
  FEAT_STATIC_ADAFAAAAE2B3["云蜜罐诱捕策略\nskeleton · 静态候选"]
  FEAT_STATIC_AE9004FBCF78["安全日志\nskeleton · 静态候选"]
  FEAT_STATIC_AFA5AF40BE40["蜜罐联动诱捕黑客IP\nskeleton · 静态候选"]
  FEAT_STATIC_B06D1022AE5F["证书管理\nskeleton · 静态候选"]
  FEAT_STATIC_B26903C14B63["联动日志\nskeleton · 静态候选"]
  FEAT_STATIC_B6F549AD3E3B["抓包工具\nskeleton · 静态候选"]
  FEAT_STATIC_B7A0E55574D4["VPN通道配置\nskeleton · 静态候选"]
  FEAT_STATIC_B9C1AC819F5E["专项防护\nskeleton"]
  FEAT_STATIC_BBACD5E000CC["违规外联检测策略\nskeleton · 静态候选"]
  FEAT_STATIC_BCDD95168978["Top N设置\nskeleton · 静态候选"]
  FEAT_STATIC_BD3D9D074C28["报文示踪\nskeleton · 静态候选"]
  FEAT_STATIC_BF13E01F53A5["诊断\nskeleton"]
  FEAT_STATIC_C0B2948CDBA4["安全运营中心\nskeleton · 静态候选"]
  FEAT_STATIC_C44EE52CC81C["黑白名单\nskeleton"]
  FEAT_STATIC_C4B1F1F4E3FF["IPSec VPN配置\nskeleton · 静态候选"]
  FEAT_STATIC_C514EF044A43["通用配置\nskeleton"]
  FEAT_STATIC_C7C90EFFBE93["日志设置\nskeleton · 静态候选"]
  FEAT_STATIC_C8F11A5E1029["网页关键字检测\nskeleton · 静态候选"]
  FEAT_STATIC_C9B21EDBA22B["升级日志\nskeleton · 静态候选"]
  FEAT_STATIC_C9D68C573F7A["资产列表\nskeleton · 静态候选"]
  FEAT_STATIC_CA92673E1EB4["SOFAST优化设置\nskeleton · 静态候选"]
  FEAT_STATIC_D944B2791F3E["VPN日志\nskeleton · 静态候选"]
  FEAT_STATIC_DBCDB9EE5AC8["密码卡管理\nskeleton · 静态候选"]
  FEAT_STATIC_DC20CE6E08FD["Top N\nskeleton · 静态候选"]
  FEAT_STATIC_E0846FF9A76B["云鉴检测与防护\nskeleton · 静态候选"]
  FEAT_STATIC_E3CD27B3FE8D["系统日志\nskeleton · 静态候选"]
  FEAT_STATIC_E7888DC902A4["业务安全\nskeleton · 静态候选"]
  FEAT_STATIC_EC0855637A6F["资源池\nskeleton · 静态候选"]
  FEAT_STATIC_ED5B39811807["终端策略配置\nskeleton · 静态候选"]
  FEAT_STATIC_EEFEE11169B1["会话\nskeleton"]
  FEAT_STATIC_F4A0B69A2B5A["入网管控设置\nskeleton · 静态候选"]
  FEAT_STATIC_F7660C491AB1["业务资产管理\nskeleton · 静态候选"]
  FEAT_STATIC_FA1D979EFF9B["VPN线路配置\nskeleton · 静态候选"]
  FEAT_STATIC_FDA21960DBEA["Sangfor VPN配置\nskeleton"]
  FEAT_STATIC_FDC390061698["监控\nskeleton"]
  FEAT_STATIC_FECB05585B85["智能运营\nskeleton · 静态候选"]
  FEAT_STATIC_FFCDE0F8679C["与专线互备路由\nskeleton · 静态候选"]
  FEAT_SHELL -. host_layout .-> FEAT_AUTH
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_AUTH
  FEAT_NAV_NETWORK --> FEAT_NAV_NETWORK_001
  FEAT_NAV_NETWORK --> FEAT_NAV_NETWORK_002
  FEAT_NAV_NETWORK --> FEAT_NAV_NETWORK_003
  FEAT_NAV_NETWORK --> FEAT_NAV_NETWORK_014
  FEAT_NAV_NETWORK --> FEAT_NAV_NETWORK_015
  FEAT_NAV_NETWORK --> FEAT_NAV_NETWORK_019
  FEAT_NAV_NETWORK --> FEAT_NAV_NETWORK_021
  FEAT_NAV_NETWORK --> FEAT_NAV_NETWORK_022
  FEAT_NAV_NETWORK --> FEAT_NAV_NETWORK_023
  FEAT_NAV_NETWORK --> FEAT_STATIC_9F62D60DD575
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_001
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_001
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_001
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_002
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_002
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_002
  FEAT_NAV_NETWORK_003 --> FEAT_NAV_NETWORK_004
  FEAT_NAV_NETWORK_003 --> FEAT_NAV_NETWORK_005
  FEAT_NAV_NETWORK_003 --> FEAT_NAV_NETWORK_006
  FEAT_NAV_NETWORK_003 --> FEAT_NAV_NETWORK_007
  FEAT_NAV_NETWORK_003 --> FEAT_NAV_NETWORK_008
  FEAT_NAV_NETWORK_003 --> FEAT_NAV_NETWORK_009
  FEAT_NAV_NETWORK_003 --> FEAT_NAV_NETWORK_010
  FEAT_NAV_NETWORK_003 --> FEAT_NAV_NETWORK_011
  FEAT_NAV_NETWORK_003 --> FEAT_NAV_NETWORK_012
  FEAT_NAV_NETWORK_003 --> FEAT_NAV_NETWORK_013
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_003
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_003
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_003
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_004
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_004
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_004
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_005
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_005
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_005
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_006
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_006
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_006
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_007
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_007
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_007
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_008
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_008
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_008
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_009
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_009
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_009
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_010
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_010
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_010
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_011
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_011
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_011
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_012
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_012
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_012
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_013
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_013
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_013
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_014
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_014
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_014
  FEAT_NAV_NETWORK_015 --> FEAT_NAV_NETWORK_016
  FEAT_NAV_NETWORK_015 --> FEAT_NAV_NETWORK_017
  FEAT_NAV_NETWORK_015 --> FEAT_NAV_NETWORK_018
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_015
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_015
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_015
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_016
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_016
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_016
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_017
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_017
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_017
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_018
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_018
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_018
  FEAT_NAV_NETWORK_019 --> FEAT_NAV_NETWORK_020
  FEAT_NAV_NETWORK_019 --> FEAT_STATIC_70AF2CD4B754
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_019
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_019
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_019
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_020
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_020
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_020
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_021
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_021
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_021
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_022
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_022
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_022
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_024
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_025
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_026
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_027
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_028
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_029
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_030
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_031
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_032
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_033
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_034
  FEAT_NAV_NETWORK_023 --> FEAT_NAV_NETWORK_035
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_023
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_023
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_023
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_024
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_024
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_024
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_025
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_025
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_025
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_026
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_026
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_026
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_027
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_027
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_027
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_028
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_028
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_028
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_029
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_029
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_029
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_030
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_030
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_030
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_031
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_031
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_031
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_032
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_032
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_032
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_033
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_033
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_033
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_034
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_034
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_034
  FEAT_SHELL -. host_layout .-> FEAT_NAV_NETWORK_035
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_NETWORK_035
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_NETWORK_035
  FEAT_NAV_OBJECT --> FEAT_NAV_OBJECT_001
  FEAT_NAV_OBJECT --> FEAT_NAV_OBJECT_002
  FEAT_NAV_OBJECT --> FEAT_NAV_OBJECT_003
  FEAT_NAV_OBJECT --> FEAT_NAV_OBJECT_004
  FEAT_NAV_OBJECT --> FEAT_NAV_OBJECT_009
  FEAT_NAV_OBJECT --> FEAT_NAV_OBJECT_012
  FEAT_NAV_OBJECT --> FEAT_NAV_OBJECT_016
  FEAT_NAV_OBJECT --> FEAT_NAV_OBJECT_017
  FEAT_NAV_OBJECT --> FEAT_STATIC_ABCC9F776DF9
  FEAT_NAV_OBJECT --> FEAT_STATIC_7F2FA46952F1
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_001
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_001
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_001
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_002
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_002
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_002
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_003
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_003
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_003
  FEAT_NAV_OBJECT_004 --> FEAT_NAV_OBJECT_005
  FEAT_NAV_OBJECT_004 --> FEAT_NAV_OBJECT_006
  FEAT_NAV_OBJECT_004 --> FEAT_NAV_OBJECT_007
  FEAT_NAV_OBJECT_004 --> FEAT_NAV_OBJECT_008
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_004
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_004
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_004
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_005
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_005
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_005
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_006
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_006
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_006
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_007
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_007
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_007
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_008
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_008
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_008
  FEAT_NAV_OBJECT_009 --> FEAT_NAV_OBJECT_010
  FEAT_NAV_OBJECT_009 --> FEAT_NAV_OBJECT_011
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_009
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_009
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_009
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_010
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_010
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_010
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_011
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_011
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_011
  FEAT_NAV_OBJECT_012 --> FEAT_NAV_OBJECT_013
  FEAT_NAV_OBJECT_012 --> FEAT_NAV_OBJECT_014
  FEAT_NAV_OBJECT_012 --> FEAT_NAV_OBJECT_015
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_012
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_012
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_012
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_013
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_013
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_013
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_014
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_014
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_014
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_015
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_015
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_015
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_016
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_016
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_016
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_017
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_017
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_017
  FEAT_NAV_POLICY --> FEAT_NAV_POLICY_001
  FEAT_NAV_POLICY --> FEAT_NAV_POLICY_006
  FEAT_NAV_POLICY --> FEAT_NAV_POLICY_007
  FEAT_NAV_POLICY --> FEAT_NAV_POLICY_010
  FEAT_NAV_POLICY --> FEAT_NAV_POLICY_011
  FEAT_NAV_POLICY --> FEAT_NAV_POLICY_014
  FEAT_NAV_POLICY --> FEAT_NAV_POLICY_023
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY
  FEAT_NAV_POLICY_001 --> FEAT_NAV_POLICY_002
  FEAT_NAV_POLICY_001 --> FEAT_NAV_POLICY_003
  FEAT_NAV_POLICY_001 --> FEAT_NAV_POLICY_004
  FEAT_NAV_POLICY_001 --> FEAT_NAV_POLICY_005
  FEAT_NAV_POLICY_001 --> FEAT_STATIC_C8F11A5E1029
  FEAT_NAV_POLICY_001 --> FEAT_STATIC_0075AFF1F576
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_001
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_001
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_001
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_002
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_002
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_002
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_003
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_003
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_003
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_004
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_004
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_004
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_005
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_005
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_005
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_006
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_006
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_006
  FEAT_NAV_POLICY_007 --> FEAT_NAV_POLICY_008
  FEAT_NAV_POLICY_007 --> FEAT_NAV_POLICY_009
  FEAT_NAV_POLICY_007 --> FEAT_STATIC_ADAFAAAAE2B3
  FEAT_NAV_POLICY_007 --> FEAT_STATIC_BBACD5E000CC
  FEAT_NAV_POLICY_007 --> FEAT_STATIC_750EB8FFEB32
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_007
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_007
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_007
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_008
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_008
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_008
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_009
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_009
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_009
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_010
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_010
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_010
  FEAT_NAV_POLICY_011 --> FEAT_NAV_POLICY_012
  FEAT_NAV_POLICY_011 --> FEAT_NAV_POLICY_013
  FEAT_NAV_POLICY_011 --> FEAT_STATIC_B7A0E55574D4
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_011
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_011
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_011
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_012
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_012
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_012
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_013
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_013
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_013
  FEAT_NAV_POLICY_014 --> FEAT_NAV_POLICY_015
  FEAT_NAV_POLICY_014 --> FEAT_NAV_POLICY_019
  FEAT_NAV_POLICY_014 --> FEAT_STATIC_1C81428D2B6E
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_014
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_014
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_014
  FEAT_NAV_POLICY_015 --> FEAT_NAV_POLICY_016
  FEAT_NAV_POLICY_015 --> FEAT_NAV_POLICY_017
  FEAT_NAV_POLICY_015 --> FEAT_NAV_POLICY_018
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_015
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_015
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_015
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_016
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_016
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_016
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_017
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_017
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_017
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_018
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_018
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_018
  FEAT_NAV_POLICY_019 --> FEAT_NAV_POLICY_020
  FEAT_NAV_POLICY_019 --> FEAT_NAV_POLICY_021
  FEAT_NAV_POLICY_019 --> FEAT_NAV_POLICY_022
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_019
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_019
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_019
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_020
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_020
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_020
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_021
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_021
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_021
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_022
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_022
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_022
  FEAT_SHELL -. host_layout .-> FEAT_NAV_POLICY_023
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_POLICY_023
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_POLICY_023
  FEAT_NAV_SYSTEM --> FEAT_NAV_SYSTEM_001
  FEAT_NAV_SYSTEM --> FEAT_NAV_SYSTEM_010
  FEAT_NAV_SYSTEM --> FEAT_NAV_SYSTEM_011
  FEAT_NAV_SYSTEM --> FEAT_NAV_SYSTEM_015
  FEAT_NAV_SYSTEM --> FEAT_NAV_SYSTEM_016
  FEAT_NAV_SYSTEM --> FEAT_NAV_SYSTEM_017
  FEAT_NAV_SYSTEM --> FEAT_NAV_SYSTEM_022
  FEAT_NAV_SYSTEM --> FEAT_NAV_SYSTEM_023
  FEAT_NAV_SYSTEM --> FEAT_STATIC_459CCCF2B678
  FEAT_NAV_SYSTEM --> FEAT_STATIC_DBCDB9EE5AC8
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM
  FEAT_NAV_SYSTEM_001 --> FEAT_NAV_SYSTEM_002
  FEAT_NAV_SYSTEM_001 --> FEAT_NAV_SYSTEM_003
  FEAT_NAV_SYSTEM_001 --> FEAT_NAV_SYSTEM_004
  FEAT_NAV_SYSTEM_001 --> FEAT_NAV_SYSTEM_005
  FEAT_NAV_SYSTEM_001 --> FEAT_NAV_SYSTEM_006
  FEAT_NAV_SYSTEM_001 --> FEAT_NAV_SYSTEM_007
  FEAT_NAV_SYSTEM_001 --> FEAT_NAV_SYSTEM_008
  FEAT_NAV_SYSTEM_001 --> FEAT_NAV_SYSTEM_009
  FEAT_NAV_SYSTEM_001 --> FEAT_STATIC_9A8DDAF924DD
  FEAT_NAV_SYSTEM_001 --> FEAT_STATIC_975031095708
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_001
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_001
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_001
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_002
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_002
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_002
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_003
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_003
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_003
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_004
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_004
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_004
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_005
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_005
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_005
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_006
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_006
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_006
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_007
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_007
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_007
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_008
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_008
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_008
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_009
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_009
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_009
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_010
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_010
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_010
  FEAT_NAV_SYSTEM_011 --> FEAT_NAV_SYSTEM_012
  FEAT_NAV_SYSTEM_011 --> FEAT_NAV_SYSTEM_013
  FEAT_NAV_SYSTEM_011 --> FEAT_NAV_SYSTEM_014
  FEAT_NAV_SYSTEM_011 --> FEAT_STATIC_8623329FC137
  FEAT_NAV_SYSTEM_011 --> FEAT_STATIC_A33F3BDD8C61
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_011
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_011
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_011
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_012
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_012
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_012
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_013
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_013
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_013
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_014
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_014
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_014
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_015
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_015
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_015
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_016
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_016
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_016
  FEAT_NAV_SYSTEM_017 --> FEAT_NAV_SYSTEM_018
  FEAT_NAV_SYSTEM_017 --> FEAT_NAV_SYSTEM_019
  FEAT_NAV_SYSTEM_017 --> FEAT_NAV_SYSTEM_020
  FEAT_NAV_SYSTEM_017 --> FEAT_NAV_SYSTEM_021
  FEAT_NAV_SYSTEM_017 --> FEAT_STATIC_C9B21EDBA22B
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_017
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_017
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_017
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_018
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_018
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_018
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_019
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_019
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_019
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_020
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_020
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_020
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_021
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_021
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_021
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_022
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_022
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_022
  FEAT_NAV_SYSTEM_023 --> FEAT_NAV_SYSTEM_024
  FEAT_NAV_SYSTEM_023 --> FEAT_STATIC_A095A00B36AB
  FEAT_NAV_SYSTEM_023 --> FEAT_STATIC_2F557CE97E52
  FEAT_NAV_SYSTEM_023 --> FEAT_STATIC_8ED77739A982
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_023
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_023
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_023
  FEAT_SHELL -. host_layout .-> FEAT_NAV_SYSTEM_024
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_SYSTEM_024
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_SYSTEM_024
  FEAT_ROOT --> FEAT_SHELL
  FEAT_ROOT --> FEAT_BACKEND_CORE
  FEAT_ROOT --> FEAT_AUTH
  FEAT_ROOT --> FEAT_NAV_POLICY
  FEAT_ROOT --> FEAT_NAV_OBJECT
  FEAT_ROOT --> FEAT_NAV_NETWORK
  FEAT_ROOT --> FEAT_NAV_SYSTEM
  FEAT_ROOT --> FEAT_STATIC_203C08E0D44A
  FEAT_ROOT --> FEAT_STATIC_5095FE4F1EB8
  FEAT_ROOT --> FEAT_STATIC_FDC390061698
  FEAT_STATIC_000BD8F80BDA --> FEAT_STATIC_70F3C4719457
  FEAT_STATIC_000BD8F80BDA --> FEAT_STATIC_6DB002B605F0
  FEAT_STATIC_000BD8F80BDA --> FEAT_STATIC_E0846FF9A76B
  FEAT_STATIC_000BD8F80BDA --> FEAT_STATIC_3B32640A366D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_000BD8F80BDA
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_000BD8F80BDA
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_000BD8F80BDA
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_0075AFF1F576
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_0075AFF1F576
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_0075AFF1F576
  FEAT_STATIC_05A8F64D820F --> FEAT_STATIC_5B4971F15106
  FEAT_STATIC_05A8F64D820F --> FEAT_STATIC_000BD8F80BDA
  FEAT_STATIC_05A8F64D820F --> FEAT_STATIC_43BE8F7EC3CA
  FEAT_STATIC_05A8F64D820F --> FEAT_STATIC_269A7D452D31
  FEAT_STATIC_05A8F64D820F --> FEAT_STATIC_156AA4D39877
  FEAT_STATIC_05A8F64D820F --> FEAT_STATIC_FECB05585B85
  FEAT_STATIC_05A8F64D820F --> FEAT_STATIC_4A9A34D603DD
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_05A8F64D820F
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_05A8F64D820F
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_05A8F64D820F
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_071BE776F5CF
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_071BE776F5CF
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_071BE776F5CF
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_0948CE2925A5
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_0948CE2925A5
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_0948CE2925A5
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_0ADF25E0E090
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_0ADF25E0E090
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_0ADF25E0E090
  FEAT_STATIC_0B0F41BE1D3C --> FEAT_STATIC_C7C90EFFBE93
  FEAT_STATIC_0B0F41BE1D3C --> FEAT_STATIC_BCDD95168978
  FEAT_STATIC_0B0F41BE1D3C --> FEAT_STATIC_4FF0A5E06979
  FEAT_STATIC_0B0F41BE1D3C --> FEAT_STATIC_9F54CEAFA828
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_0B0F41BE1D3C
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_0B0F41BE1D3C
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_0B0F41BE1D3C
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_0F886137252B
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_0F886137252B
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_0F886137252B
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_115690142736
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_115690142736
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_115690142736
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_12DC27412090
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_12DC27412090
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_12DC27412090
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_156AA4D39877
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_156AA4D39877
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_156AA4D39877
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_16AA914B10C1
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_16AA914B10C1
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_16AA914B10C1
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_1AB4AB9B2438
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_1AB4AB9B2438
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_1AB4AB9B2438
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_1BD60F01A9EC
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_1BD60F01A9EC
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_1BD60F01A9EC
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_1C81428D2B6E
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_1C81428D2B6E
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_1C81428D2B6E
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_203C08E0D44A
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_203C08E0D44A
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_203C08E0D44A
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_21CADF6E7F67
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_21CADF6E7F67
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_21CADF6E7F67
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_23101AA9B947
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_23101AA9B947
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_23101AA9B947
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_23DD4D418849
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_23DD4D418849
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_23DD4D418849
  FEAT_STATIC_269A7D452D31 --> FEAT_STATIC_12DC27412090
  FEAT_STATIC_269A7D452D31 --> FEAT_STATIC_AFA5AF40BE40
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_269A7D452D31
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_269A7D452D31
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_269A7D452D31
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_27A57FE2D835
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_27A57FE2D835
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_27A57FE2D835
  FEAT_STATIC_28593249C863 --> FEAT_STATIC_1AB4AB9B2438
  FEAT_STATIC_28593249C863 --> FEAT_STATIC_B6F549AD3E3B
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_28593249C863
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_28593249C863
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_28593249C863
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_29706D65AA81
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_29706D65AA81
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_29706D65AA81
  FEAT_STATIC_2A805661351D --> FEAT_STATIC_C9D68C573F7A
  FEAT_STATIC_2A805661351D --> FEAT_STATIC_87014DA105FC
  FEAT_STATIC_2A805661351D --> FEAT_STATIC_F4A0B69A2B5A
  FEAT_STATIC_2A805661351D --> FEAT_STATIC_4229231D086B
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_2A805661351D
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_2A805661351D
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_2A805661351D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_2B071E12420A
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_2B071E12420A
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_2B071E12420A
  FEAT_STATIC_2C0B9DCD0A34 --> FEAT_STATIC_115690142736
  FEAT_STATIC_2C0B9DCD0A34 --> FEAT_STATIC_CA92673E1EB4
  FEAT_STATIC_2C0B9DCD0A34 --> FEAT_STATIC_73A462AD727D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_2C0B9DCD0A34
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_2C0B9DCD0A34
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_2C0B9DCD0A34
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_2F557CE97E52
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_2F557CE97E52
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_2F557CE97E52
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_3B32640A366D
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_3B32640A366D
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_3B32640A366D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_41B355AFB98D
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_41B355AFB98D
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_41B355AFB98D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_4229231D086B
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_4229231D086B
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_4229231D086B
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_422B3B3B914D
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_422B3B3B914D
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_422B3B3B914D
  FEAT_STATIC_43BE8F7EC3CA --> FEAT_STATIC_27A57FE2D835
  FEAT_STATIC_43BE8F7EC3CA --> FEAT_STATIC_ED5B39811807
  FEAT_STATIC_43BE8F7EC3CA --> FEAT_STATIC_0ADF25E0E090
  FEAT_STATIC_43BE8F7EC3CA --> FEAT_STATIC_B26903C14B63
  FEAT_STATIC_43BE8F7EC3CA --> FEAT_STATIC_85C2428F2E52
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_43BE8F7EC3CA
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_43BE8F7EC3CA
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_43BE8F7EC3CA
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_4403713516E5
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_4403713516E5
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_4403713516E5
  FEAT_STATIC_459CCCF2B678 --> FEAT_STATIC_1BD60F01A9EC
  FEAT_STATIC_459CCCF2B678 --> FEAT_STATIC_EC0855637A6F
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_459CCCF2B678
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_459CCCF2B678
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_459CCCF2B678
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_4A9A34D603DD
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_4A9A34D603DD
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_4A9A34D603DD
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_4FF0A5E06979
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_4FF0A5E06979
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_4FF0A5E06979
  FEAT_STATIC_5095FE4F1EB8 --> FEAT_STATIC_C0B2948CDBA4
  FEAT_STATIC_5095FE4F1EB8 --> FEAT_STATIC_2A805661351D
  FEAT_STATIC_5095FE4F1EB8 --> FEAT_STATIC_E7888DC902A4
  FEAT_STATIC_5095FE4F1EB8 --> FEAT_STATIC_937F2D6869BE
  FEAT_STATIC_5095FE4F1EB8 --> FEAT_STATIC_B9C1AC819F5E
  FEAT_STATIC_5095FE4F1EB8 --> FEAT_STATIC_77B67894673C
  FEAT_STATIC_5095FE4F1EB8 --> FEAT_STATIC_C44EE52CC81C
  FEAT_STATIC_5095FE4F1EB8 --> FEAT_STATIC_05A8F64D820F
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_5095FE4F1EB8
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_5095FE4F1EB8
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_5095FE4F1EB8
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_50D21B85A644
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_50D21B85A644
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_50D21B85A644
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_54E1D78F942C
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_54E1D78F942C
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_54E1D78F942C
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_585600950786
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_585600950786
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_585600950786
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_5B4971F15106
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_5B4971F15106
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_5B4971F15106
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_5DE8AE72E00E
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_5DE8AE72E00E
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_5DE8AE72E00E
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_60C98E5981E6
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_60C98E5981E6
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_60C98E5981E6
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_63B860D56385
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_63B860D56385
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_63B860D56385
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_64D2A2D36B52
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_64D2A2D36B52
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_64D2A2D36B52
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_65220F1D94E4
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_65220F1D94E4
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_65220F1D94E4
  FEAT_STATIC_6821903DB2D7 --> FEAT_STATIC_63B860D56385
  FEAT_STATIC_6821903DB2D7 --> FEAT_STATIC_60C98E5981E6
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_6821903DB2D7
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_6821903DB2D7
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_6821903DB2D7
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_6DB002B605F0
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_6DB002B605F0
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_6DB002B605F0
  FEAT_STATIC_6F9C4A253EE4 --> FEAT_STATIC_72D3D39466EA
  FEAT_STATIC_6F9C4A253EE4 --> FEAT_STATIC_16AA914B10C1
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_6F9C4A253EE4
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_6F9C4A253EE4
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_6F9C4A253EE4
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_70AF2CD4B754
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_70AF2CD4B754
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_70AF2CD4B754
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_70F3C4719457
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_70F3C4719457
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_70F3C4719457
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_72D3D39466EA
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_72D3D39466EA
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_72D3D39466EA
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_73A462AD727D
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_73A462AD727D
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_73A462AD727D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_750EB8FFEB32
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_750EB8FFEB32
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_750EB8FFEB32
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_77B67894673C
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_77B67894673C
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_77B67894673C
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_78AB7A81EC9D
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_78AB7A81EC9D
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_78AB7A81EC9D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_7D20AC4C26D2
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_7D20AC4C26D2
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_7D20AC4C26D2
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_7E7987C8393D
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_7E7987C8393D
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_7E7987C8393D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_7F2FA46952F1
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_7F2FA46952F1
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_7F2FA46952F1
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_7F746D43C40B
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_7F746D43C40B
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_7F746D43C40B
  FEAT_STATIC_824AF5C36687 --> FEAT_STATIC_78AB7A81EC9D
  FEAT_STATIC_824AF5C36687 --> FEAT_STATIC_2B071E12420A
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_824AF5C36687
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_824AF5C36687
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_824AF5C36687
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_85C2428F2E52
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_85C2428F2E52
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_85C2428F2E52
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_8623329FC137
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_8623329FC137
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_8623329FC137
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_87014DA105FC
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_87014DA105FC
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_87014DA105FC
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_8CB5A60DB10A
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_8CB5A60DB10A
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_8CB5A60DB10A
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_8ED77739A982
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_8ED77739A982
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_8ED77739A982
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_911BBFFCFAD5
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_911BBFFCFAD5
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_911BBFFCFAD5
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_937F2D6869BE
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_937F2D6869BE
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_937F2D6869BE
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_975031095708
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_975031095708
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_975031095708
  FEAT_STATIC_99C629849BFA --> FEAT_STATIC_AE9004FBCF78
  FEAT_STATIC_99C629849BFA --> FEAT_STATIC_54E1D78F942C
  FEAT_STATIC_99C629849BFA --> FEAT_STATIC_E3CD27B3FE8D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_99C629849BFA
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_99C629849BFA
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_99C629849BFA
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_9A8DDAF924DD
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_9A8DDAF924DD
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_9A8DDAF924DD
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_9F54CEAFA828
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_9F54CEAFA828
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_9F54CEAFA828
  FEAT_STATIC_9F62D60DD575 --> FEAT_STATIC_071BE776F5CF
  FEAT_STATIC_9F62D60DD575 --> FEAT_STATIC_2C0B9DCD0A34
  FEAT_STATIC_9F62D60DD575 --> FEAT_STATIC_23DD4D418849
  FEAT_STATIC_9F62D60DD575 --> FEAT_STATIC_FDA21960DBEA
  FEAT_STATIC_9F62D60DD575 --> FEAT_STATIC_C4B1F1F4E3FF
  FEAT_STATIC_9F62D60DD575 --> FEAT_STATIC_C514EF044A43
  FEAT_STATIC_9F62D60DD575 --> FEAT_STATIC_28593249C863
  FEAT_STATIC_9F62D60DD575 --> FEAT_STATIC_D944B2791F3E
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_9F62D60DD575
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_9F62D60DD575
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_9F62D60DD575
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_A095A00B36AB
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_A095A00B36AB
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_A095A00B36AB
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_A33F3BDD8C61
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_A33F3BDD8C61
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_A33F3BDD8C61
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_AA5CFF74A542
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_AA5CFF74A542
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_AA5CFF74A542
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_ABCC9F776DF9
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_ABCC9F776DF9
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_ABCC9F776DF9
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_ADAFAAAAE2B3
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_ADAFAAAAE2B3
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_ADAFAAAAE2B3
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_AE9004FBCF78
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_AE9004FBCF78
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_AE9004FBCF78
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_AFA5AF40BE40
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_AFA5AF40BE40
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_AFA5AF40BE40
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_B06D1022AE5F
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_B06D1022AE5F
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_B06D1022AE5F
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_B26903C14B63
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_B26903C14B63
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_B26903C14B63
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_B6F549AD3E3B
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_B6F549AD3E3B
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_B6F549AD3E3B
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_B7A0E55574D4
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_B7A0E55574D4
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_B7A0E55574D4
  FEAT_STATIC_B9C1AC819F5E --> FEAT_STATIC_F7660C491AB1
  FEAT_STATIC_B9C1AC819F5E --> FEAT_STATIC_21CADF6E7F67
  FEAT_STATIC_B9C1AC819F5E --> FEAT_STATIC_0F886137252B
  FEAT_STATIC_B9C1AC819F5E --> FEAT_STATIC_AA5CFF74A542
  FEAT_STATIC_B9C1AC819F5E --> FEAT_STATIC_8CB5A60DB10A
  FEAT_STATIC_B9C1AC819F5E --> FEAT_STATIC_7E7987C8393D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_B9C1AC819F5E
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_B9C1AC819F5E
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_B9C1AC819F5E
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_BBACD5E000CC
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_BBACD5E000CC
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_BBACD5E000CC
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_BCDD95168978
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_BCDD95168978
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_BCDD95168978
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_BD3D9D074C28
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_BD3D9D074C28
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_BD3D9D074C28
  FEAT_STATIC_BF13E01F53A5 --> FEAT_STATIC_BD3D9D074C28
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_BF13E01F53A5
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_BF13E01F53A5
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_BF13E01F53A5
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_C0B2948CDBA4
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_C0B2948CDBA4
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_C0B2948CDBA4
  FEAT_STATIC_C44EE52CC81C --> FEAT_STATIC_6821903DB2D7
  FEAT_STATIC_C44EE52CC81C --> FEAT_STATIC_4403713516E5
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_C44EE52CC81C
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_C44EE52CC81C
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_C44EE52CC81C
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_C4B1F1F4E3FF
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_C4B1F1F4E3FF
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_C4B1F1F4E3FF
  FEAT_STATIC_C514EF044A43 --> FEAT_STATIC_FA1D979EFF9B
  FEAT_STATIC_C514EF044A43 --> FEAT_STATIC_422B3B3B914D
  FEAT_STATIC_C514EF044A43 --> FEAT_STATIC_B06D1022AE5F
  FEAT_STATIC_C514EF044A43 --> FEAT_STATIC_65220F1D94E4
  FEAT_STATIC_C514EF044A43 --> FEAT_STATIC_FFCDE0F8679C
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_C514EF044A43
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_C514EF044A43
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_C514EF044A43
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_C7C90EFFBE93
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_C7C90EFFBE93
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_C7C90EFFBE93
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_C8F11A5E1029
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_C8F11A5E1029
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_C8F11A5E1029
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_C9B21EDBA22B
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_C9B21EDBA22B
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_C9B21EDBA22B
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_C9D68C573F7A
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_C9D68C573F7A
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_C9D68C573F7A
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_CA92673E1EB4
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_CA92673E1EB4
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_CA92673E1EB4
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_D944B2791F3E
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_D944B2791F3E
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_D944B2791F3E
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_DBCDB9EE5AC8
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_DBCDB9EE5AC8
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_DBCDB9EE5AC8
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_DC20CE6E08FD
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_DC20CE6E08FD
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_DC20CE6E08FD
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_E0846FF9A76B
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_E0846FF9A76B
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_E0846FF9A76B
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_E3CD27B3FE8D
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_E3CD27B3FE8D
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_E3CD27B3FE8D
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_E7888DC902A4
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_E7888DC902A4
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_E7888DC902A4
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_EC0855637A6F
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_EC0855637A6F
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_EC0855637A6F
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_ED5B39811807
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_ED5B39811807
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_ED5B39811807
  FEAT_STATIC_EEFEE11169B1 --> FEAT_STATIC_911BBFFCFAD5
  FEAT_STATIC_EEFEE11169B1 --> FEAT_STATIC_41B355AFB98D
  FEAT_STATIC_EEFEE11169B1 --> FEAT_STATIC_0948CE2925A5
  FEAT_STATIC_EEFEE11169B1 --> FEAT_STATIC_5DE8AE72E00E
  FEAT_STATIC_EEFEE11169B1 --> FEAT_STATIC_585600950786
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_EEFEE11169B1
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_EEFEE11169B1
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_EEFEE11169B1
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_F4A0B69A2B5A
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_F4A0B69A2B5A
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_F4A0B69A2B5A
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_F7660C491AB1
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_F7660C491AB1
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_F7660C491AB1
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_FA1D979EFF9B
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_FA1D979EFF9B
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_FA1D979EFF9B
  FEAT_STATIC_FDA21960DBEA --> FEAT_STATIC_23101AA9B947
  FEAT_STATIC_FDA21960DBEA --> FEAT_STATIC_29706D65AA81
  FEAT_STATIC_FDA21960DBEA --> FEAT_STATIC_7F746D43C40B
  FEAT_STATIC_FDA21960DBEA --> FEAT_STATIC_50D21B85A644
  FEAT_STATIC_FDA21960DBEA --> FEAT_STATIC_7D20AC4C26D2
  FEAT_STATIC_FDA21960DBEA --> FEAT_STATIC_64D2A2D36B52
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_FDA21960DBEA
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_FDA21960DBEA
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_FDA21960DBEA
  FEAT_STATIC_FDC390061698 --> FEAT_STATIC_99C629849BFA
  FEAT_STATIC_FDC390061698 --> FEAT_STATIC_DC20CE6E08FD
  FEAT_STATIC_FDC390061698 --> FEAT_STATIC_EEFEE11169B1
  FEAT_STATIC_FDC390061698 --> FEAT_STATIC_6F9C4A253EE4
  FEAT_STATIC_FDC390061698 --> FEAT_STATIC_824AF5C36687
  FEAT_STATIC_FDC390061698 --> FEAT_STATIC_BF13E01F53A5
  FEAT_STATIC_FDC390061698 --> FEAT_STATIC_0B0F41BE1D3C
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_FDC390061698
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_FDC390061698
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_FDC390061698
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_FECB05585B85
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_FECB05585B85
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_FECB05585B85
  FEAT_SHELL -. host_layout .-> FEAT_STATIC_FFCDE0F8679C
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_STATIC_FFCDE0F8679C
  FEAT_AUTH -. auth_precondition .-> FEAT_STATIC_FFCDE0F8679C
```
