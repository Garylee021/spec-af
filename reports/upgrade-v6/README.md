# Af8095 存量升级与网络对象交付复核

2026-12-13　FEAT-NAV-OBJECT-001　Gary　L2

**本模块已建模，尚未完成本版验收。** 本次只处理离线资料和本地规约，没有登录设备、提交配置、执行浏览器测试或签发人工通过结论。

## 规约和证据

- [网络对象需求](../../spec/requirements/REQ-object-001.yaml)包含 12 个业务操作关联的 15 个步骤。原有 5 个读取与草稿步骤保留，写入组拆为 10 个步骤，9 行页面观察已全部关联。
- [逻辑契约](../../spec/contracts/object-001.yaml)包含 2 条读取与 9 条变更契约。地址和域名对象共用单条删除。写入只确认页面可见状态，传输状态、幂等键和并发锁保留未观测状态。取消分支中的推导要求已标明待验证。
- [人工清单](manual.md)按步骤关联历史证据。[签核模板](manual-template.json)仅预填本版规约摘要及步骤编号。验收后按实际结果和证据文件摘要填写副本，保留未通过项。
- [模块对账](module.json)无未归类步骤、未关联页面行或失效关联。[单节点严格校验](lint.json)零错误、零警告。历史浏览器记录未转作本版签核。
- [公开包](public/IMPLEMENTATION.md)含 47 份规约文件及[绑定模板](public/binding.template.yaml)。仅 public 目录作为实现方交付包。报告、备份、源码依据、会话和验收数据均由采集或验收方保管。

## 本次编译

[编译报告](compile.json)记录独立输出位置和摘要。15 个步骤中有 5 个可以自动运行，另有一个独立负例和两个全局视觉用例，共 8 个 Playwright 用例。10 个写入步骤显式转入人工清单，不产生自动执行结论。私有目录内 27 个生成文件已逐一核对摘要。

在 MirrorSpec 仓库下以 Bash 执行以下命令可重新编译。自动化写入需要另行核实控件绑定与清理方式。编译命令不会执行测试。

```bash
work=../spec-af8.0.95
out=$(mktemp -d ../.mirrorspec/af8095-object-001-XXXXXX)
args=()
for i in {6..15}; do
  args+=(--manual-step "STEP-1.$i.1")
done
.venv/bin/mirrorspec-cli compile-heldout "$work" --node FEAT-NAV-OBJECT-001 \
  --binding "$work/spec/bindings/source.binding.yaml" --private-output-dir "$out" "${args[@]}"
.venv/bin/mirrorspec-cli review-project "$work" --heldout-dir "$out" --require acceptance
```

## 骨架与整机差异

1. 迁移调整 78 个重复前缀，保留已认领对象模块的 O0。功能图原文与映射保存在 .mirrorspec/migrations 下。升级前的规约、进度、清单和功能树备份为 pre-upgrade-20261213-163348。
2. Phase 0 索引包含管理前端与解码目录、离线分析、API 帮助目录与一篇正文。帮助清单的 1,286 个叶子中有 1 个已核验正文标识。静态目录采样不替代页面运行验证。
3. [前端](../../spec/architecture/frontend/shared-behavior.yaml)和[后端](../../spec/architecture/backend/shared-behavior.yaml)各复核 6 个主题。[公共能力复核](framework.json)保留适用范围限制。后端三份既有主文件仍为 unconfirmed。跨页、服务器识别非空集合、域名探测方式回显等仍需补样。
4. [项目检查](project.json)使用本轮独立编译目录。82 个范围内模块中 1 个已建模，81 个缺少所属需求步骤，整机尚不满足交付条件。后续产生更多模块时需使用全量套件复核。原工作区 tests-heldout 仍为历史版本，本轮没有覆盖。
