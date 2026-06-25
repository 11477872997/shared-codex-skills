---
name: workflow-documents
description: 研发流程文档 Skill。用于每次需求执行时在项目中生成或更新一套 Markdown 流程文件，串联需求分析、执行计划、开发记录、审核验收、Bug 回流和文档同步；如果项目已有对应文件夹则写入已有文件夹。
---

# 研发流程文档

每次需求都要有一套可追踪的 Markdown 流程文件。文件存在就更新，文件夹存在就复用，不重复造目录。

## 目录选择

优先按下面顺序寻找项目已有目录：

1. `docs/engineering/workflows/`
2. `docs/workflows/`
3. `docs/tasks/`
4. `skill/workflows/`
5. `.codex/workflows/`

如果都不存在，默认创建根目录：

```text
docs/engineering/workflows/
```

## 多需求目录分组

多个需求不能全部平铺在 `workflows/` 下。每个需求都要放进分类目录。

默认结构：

```text
docs/engineering/workflows/
  <category>/
    <task-slug>/
      00-index.md
      01-requirement.md
      02-plan.md
      03-development.md
      04-review.md
      05-bugs.md
      06-doc-sync.md
```

`<category>` 优先按下面规则选择：

1. 项目已有分类目录时，复用已有分类。
2. 用户明确说模块名时，用模块名，例如 `map`、`auth`、`ui-components`、`wayline`。
3. 迁移需求放 `migration/`。
4. Bug 修复放 `bugfix/`。
5. 公共组件库放 `ui-components/`。
6. 普通业务开发放 `features/`。

`<task-slug>` 使用英文、数字、短横线；建议带日期和简短主题，例如 `2026-06-25-map-marker-status`。

## 文件结构

```text
<category>/<task-slug>/
  00-index.md
  01-requirement.md
  02-plan.md
  03-development.md
  04-review.md
  05-bugs.md
  06-doc-sync.md
```

简单小任务也应有独立 `<task-slug>/`，避免多个需求互相覆盖。确实很小的任务可以只写 `00-index.md`，但计划、开发、验证结果必须能追踪。

## 流转关系

```text
01-requirement.md  -> 02-plan.md
02-plan.md         -> 用户确认 -> 03-development.md
03-development.md  -> 04-review.md
04-review.md       -> 发现问题 -> 05-bugs.md -> 回到 02-plan.md 或 03-development.md
04-review.md       -> 通过 -> 06-doc-sync.md
```

## 写入规则

- 需求阶段写 `01-requirement.md`。
- 计划阶段写 `02-plan.md`，并在 `00-index.md` 标记“待用户确认”。
- 用户确认后，开发阶段写 `03-development.md`。
- 审核阶段写 `04-review.md`。
- 有 Bug 或回归时写 `05-bugs.md`，并写明回到计划还是开发。
- 需要更新 README、组件文档、规范、迁移记录时写 `06-doc-sync.md`。

## 模板

按需读取：

- `references/workflow-template.md`
- `references/requirement-template.md`
- `references/plan-template.md`
- `references/development-template.md`
- `references/review-template.md`
- `references/bugs-template.md`
- `references/doc-sync-template.md`
