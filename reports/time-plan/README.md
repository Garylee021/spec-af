# Af8095 时间计划采集

功能节点 `FEAT-NAV-OBJECT-017`，菜单「对象 → 时间计划」，保真等级 L2。单次、循环列表与核心 CRUD 页面闭环已采集，规约严格 lint 通过。引用保护仍需联动策略模块实测。

## 页面及后端摘要

单次列表基线为空；循环列表有 2 条。两类计划有独立表单，均实测新增、刷新读回、编辑、取消编辑、删除确认取消和确认删除。空单次和空循环表单的必填提示已观察。两类计划新增和编辑都成功返回 HTTP 200、业务码 0；所有唯一前缀测试数据均已从页面删除；最后只读检查单次 0 条、循环 2 条，两类列表均无 `MirrorSpec_` 残留。

单次、循环计划共用 `/schedules` 逻辑资源，按类型区分列表。页面使用 POST 新增、PATCH 编辑、DELETE 删除。解密的 `scheduleCheck.lua` 对应 cfg-center 的 `net.schedules` 校验，覆盖起止时刻、星期选择、计划类型、预置条目保护和数量限制。REST 控制器及物理配置落点未定位，也未作为页面验收依据。

## 主要证据

- [基线及两类列表](../../evidence/time-plan/read-only-live.json)
- [单次新增、读回及清理](../../evidence/time-plan/write-readback-cleanup.json)
- [单次编辑、取消编辑及清理](../../evidence/time-plan/single-edit-readback-cleanup.json)
- [循环新增、编辑、取消编辑及清理](../../evidence/time-plan/recurring-write-readback-cleanup.json)
- [必填负例](../../evidence/time-plan/validation-negative.json)
- [删除取消及清理](../../evidence/time-plan/delete-cancel.json)
- [最终残留核对](../../evidence/time-plan/post-cleanup-audit.json)

规约在 `spec/entities/object-017.yaml`、`spec/contracts/object-017.yaml`、`spec/states/object-017.yaml`、`spec/pages/PAGE-OBJECT-017.yaml` 和 `spec/requirements/REQ-object-017.yaml`。单节点严格 lint 通过；`review-module` 报告未关联行和 stale link 均为零。模块状态为 `reversed`，不是 heldout 验收完成。

## 待联调

被策略引用时的删除保护及解除引用后的恢复，需要与策略页面联调。分页非首屏和更多输入边界属于后续补充采样。
