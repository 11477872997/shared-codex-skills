---
name: task-router
description: 工程任务入口 Skill。用于按研发生命周期选择需求分析、执行计划、开发实现、审核验收、Bug 跟踪、文档同步、公共 UI 组件库、旧系统迁移或编码处理 Skill，避免默认加载全部规则。
---

# 工程任务入口

先判断任务处于哪个研发阶段，再读取对应 Skill。不要默认读取全部 Skill。

## 生命周期

```text
用户需求
  -> requirement-analysis
  -> execution-planning
  -> 用户确认计划
  -> development-implementation
  -> review-verification
  -> bug-tracking
  -> documentation-sync
```

## 选择表

| 场景 | 使用 Skill |
| --- | --- |
| 用户刚提出需求、想法、问题、目标 | `requirement-analysis` |
| 需要把需求拆成可执行计划，给用户确认 | `execution-planning` |
| 用户确认“可以/继续/按计划做”后开始开发 | `development-implementation` |
| 代码审核、验收、风险检查 | `review-verification` |
| 修 Bug、追踪回归、复现问题 | `bug-tracking` |
| 输出说明、同步 README、规范、变更记录、交接文档 | `documentation-sync` |
| 公共 UI 组件库、主题 token、组件文档示例 | `ui-component-library` |
| 明确提到旧系统迁移、旧逻辑、旧页面还原 | `legacy-migration` |
| 架构边界、Vue 文件组织、类型注释 | `project-engineering-constraints` |
| 中文乱码、UTF-8、Windows 编码 | `encoding-utf8` |

每个需求都要配合 `workflow-documents` 输出或更新 Markdown 流程文件。如果项目已有流程目录，写入已有目录；没有则创建默认目录。

## 规则

- 公开默认流程不是迁移流程。只有用户或项目明确有旧系统时，才读 `legacy-migration`。
- 开发前应先有计划；需求不清时先做 `requirement-analysis`，不要直接写代码。
- 用户确认计划后，再进入 `development-implementation`。
- 开发完成后进入 `review-verification`，发现缺陷进入 `bug-tracking`，稳定后进入 `documentation-sync`。
