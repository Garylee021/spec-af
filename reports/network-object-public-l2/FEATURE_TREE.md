# MirrorSpec 功能树

- 叶子完成：1/1
- 已认领节点：1

## 树

- 🔄 `FEAT-ROOT` 系统根 (root)
  - ⬜ `FEAT-SHELL` 公共壳层 (shell)
  - ⬜ `FEAT-BACKEND-CORE` 后端公共骨架 (backend_core)
  - ⬜ `FEAT-AUTH` 登录鉴权 (auth)
  - 🔄 `FEAT-NAV-OBJECT` 对象 (domain)
    - ✅ `FEAT-NAV-OBJECT-001` 网络对象 (leaf) · Gary · 已到达

## Mermaid

```mermaid
flowchart TD
  FEAT_AUTH["登录鉴权\nskeleton"]
  FEAT_BACKEND_CORE["后端公共骨架\nskeleton"]
  FEAT_NAV_OBJECT["对象\nin_progress"]
  FEAT_NAV_OBJECT_001["网络对象\nreversed"]
  FEAT_ROOT["系统根\nin_progress"]
  FEAT_SHELL["公共壳层\nskeleton"]
  FEAT_SHELL -. host_layout .-> FEAT_AUTH
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_AUTH
  FEAT_NAV_OBJECT --> FEAT_NAV_OBJECT_001
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT
  FEAT_SHELL -. host_layout .-> FEAT_NAV_OBJECT_001
  FEAT_BACKEND_CORE -. backend_runtime .-> FEAT_NAV_OBJECT_001
  FEAT_AUTH -. auth_precondition .-> FEAT_NAV_OBJECT_001
  FEAT_ROOT --> FEAT_SHELL
  FEAT_ROOT --> FEAT_BACKEND_CORE
  FEAT_ROOT --> FEAT_AUTH
  FEAT_ROOT --> FEAT_NAV_OBJECT
```
