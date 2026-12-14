# 网络对象写入验收清单

本版尚未执行。每项使用独立测试集合，记录初始状态和本例的唯一名称。删除仅限验收创建的数据。各例结束后先解除组引用，再清理本例组、成员和改名后的对象。等待列表加载完成后按测试前缀复查。历史样本用于设计场景，不能代替本版签核。

## STEP-1.6.1　新增地址

已登录，使用独立测试集合。准备未使用的名称和合法地址范围。

- [ ] 选择新增地址，填写独立名称、描述和地址范围，选择协议类型后确定。
- [ ] 核对提交反馈，刷新后复查。刷新后精确匹配新名称，行内包含提交的地址。
- [ ] 已有同名地址。使用另一个有效地址范围，避免先触发地址必填校验。提交同名记录后提示已存在，保留表单，取消后原记录仍为一条。
- [ ] 清理后核对测试前缀，记录结果及证据。

本组历史依据包括 [page-write-followup.json](../../evidence/network-object/page-write-followup.json)、[page-write-observation.json](../../evidence/network-object/page-write-observation.json)。

## STEP-1.7.1　编辑地址

已登录，使用独立测试集合。准备可编辑的独立地址，记录原名称。

- [ ] 从行内编辑修改名称和描述为本例的新值并保存。
- [ ] 核对提交反馈，刷新后复查。新名称和描述可见，原名称不再匹配。
- [ ] 准备独立的同类样本，记录操作前状态。取消后原值和集合保持不变。该分支为待验证要求。
- [ ] 清理后核对测试前缀，记录结果及证据。

本组历史依据包括 [page-write-observation.json](../../evidence/network-object/page-write-observation.json)。

## STEP-1.8.1　单条删除

已登录，使用独立测试集合。准备未引用的测试地址。

- [ ] 点击测试行的删除按钮并确认。
- [ ] 核对提交反馈，刷新后复查。重新查询后该行消失。
- [ ] 地址已经被测试组引用。检查已被引用提示和删除禁用状态。
- [ ] 清理后核对测试前缀，记录结果及证据。

本组历史依据包括 [page-write-group-edit.json](../../evidence/network-object/page-write-group-edit.json)、[page-write-observation.json](../../evidence/network-object/page-write-observation.json)。

## STEP-1.9.1　批量删除

已登录，使用独立测试集合。准备两条未引用测试地址。

- [ ] 勾选两条测试地址，点击工具栏删除并确认。
- [ ] 核对提交反馈，刷新后复查。重新查询两条地址，均无匹配。
- [ ] 准备独立的同类样本，记录操作前状态。取消后原值和集合保持不变。该分支为待验证要求。
- [ ] 清理后核对测试前缀，记录结果及证据。

本组历史依据包括 [page-write-group-edit.json](../../evidence/network-object/page-write-group-edit.json)、[page-write-group.json](../../evidence/network-object/page-write-group.json)。

## STEP-1.10.1　新增地址组

已登录，使用独立测试集合。准备一个可选测试地址。

- [ ] 新增地址组，填写名称并将测试成员从待选区移入选中区后保存。
- [ ] 核对提交反馈，刷新后复查。刷新后组可见，重新打开可读到该成员。
- [ ] 地址已经被测试组引用。检查成员行已被引用提示及删除禁用，解除关联后再次核对。
- [ ] 清理后核对测试前缀，记录结果及证据。

本组历史依据包括 [page-write-group-edit.json](../../evidence/network-object/page-write-group-edit.json)、[page-write-group.json](../../evidence/network-object/page-write-group.json)。

## STEP-1.11.1　编辑地址组

已登录，使用独立测试集合。已有一个含首个成员的测试组和另一个未被引用的地址。

- [ ] 编辑测试组，加入第二个成员并修改描述后保存。
- [ ] 核对提交反馈，刷新后复查。新描述可见，新增成员显示被引用。
- [ ] 地址已经被测试组引用。检查成员行已被引用提示及删除禁用，解除关联后再次核对。
- [ ] 清理后核对测试前缀，记录结果及证据。

本组历史依据包括 [page-write-group-edit.json](../../evidence/network-object/page-write-group-edit.json)、[page-write-group.json](../../evidence/network-object/page-write-group.json)。

## STEP-1.12.1　修改所属组

已登录，使用独立测试集合。原组有两个成员，目标组已存在。

- [ ] 编辑地址所属组，取消原组并选中目标组后提交。
- [ ] 核对提交反馈，刷新后复查。重开所属组列表，原组未选中，目标组已选中。
- [ ] 原组只剩当前成员，另有目标组。迁出最后一个成员时显示禁止修改完整性的提示。
- [ ] 清理后核对测试前缀，记录结果及证据。

本组历史依据包括 [page-write-transfer.json](../../evidence/network-object/page-write-transfer.json)、[page-write-transfer-rejected.json](../../evidence/network-object/page-write-transfer-rejected.json)。

## STEP-1.13.1　新增域名对象

已登录，使用独立测试集合。准备独立名称和测试域名。

- [ ] 选择新增域名，输入 sample.invalid，选用被动监听并保存。
- [ ] 核对提交反馈，刷新后复查。刷新后新名称和输入的域名可见。
- [ ] 准备独立的同类样本，记录操作前状态。取消后原值和集合保持不变。该分支为待验证要求。
- [ ] 清理后核对测试前缀，记录结果及证据。

本组历史依据包括 [page-write-domain.json](../../evidence/network-object/page-write-domain.json)。

## STEP-1.14.1　编辑域名对象

已登录，使用独立测试集合。已有独立域名对象。

- [ ] 更新名称并将域名替换为 mirrorspec-edited.invalid 后保存。
- [ ] 核对提交反馈，刷新后复查。刷新后新名称可见，重新打开显示更新后的域名。
- [ ] 准备独立的同类样本，记录操作前状态。取消后原值和集合保持不变。该分支为待验证要求。
- [ ] 清理后核对测试前缀，记录结果及证据。

本组历史依据包括 [page-write-domain.json](../../evidence/network-object/page-write-domain.json)。

## STEP-1.15.1　删除域名对象

已登录，使用独立测试集合。已准备未被引用的测试域名对象。

- [ ] 从域名对象所在行删除并确认。
- [ ] 核对提交反馈，刷新后复查。列表加载完成后域名对象消失。
- [ ] 准备独立的同类样本，记录操作前状态。取消后原值和集合保持不变。该分支为待验证要求。
- [ ] 清理后核对测试前缀，记录结果及证据。

本组历史依据包括 [page-write-domain.json](../../evidence/network-object/page-write-domain.json)。

