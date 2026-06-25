---
name: development-implementation
description: 开发实现 Skill。用于用户确认执行计划后，按计划修改代码、保持工程边界、拆分 Vue 逻辑、运行验证、记录偏离计划的原因，并把结果交给审核验收。
---

# 开发实现

只有计划已确认，或者任务明显很小且用户直接要求修改时，才进入开发。

## 文档产物

开发前读取 `02-plan.md`。开发记录写入：

```text
03-development.md
```

同时更新：

```text
00-index.md
```

把当前阶段标记为“开发中”或“待审核”。

## 执行规则

- 按执行计划改，不随手扩范围。
- 改代码前先读相关文件和项目本地规范。
- 遵守 `project-engineering-constraints`。
- `.vue` 只做视图接线，方法、类型、常量、样式拆文件。
- 发现计划不适用时，先说明偏离点和原因。
- 不覆盖用户未要求修改的代码。

## 验证

根据改动运行项目命令，例如 typecheck、lint、test、build、文档预览、手工页面检查。

完成后进入 `review-verification`。
