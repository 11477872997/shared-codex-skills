# Shared Codex Skills

一套可开源复用的 Codex Skill 集合，用于把 AI 开发流程收敛成可控的研发闭环。

核心原则：**不要默认启用全部 Skill**。用户按项目类型选择一组 Skill，AI 每次再通过 `task-router` 按任务阶段读取对应 Skill。

## 研发闭环

```text
用户需求
  -> requirement-analysis       # 需求分析
  -> execution-planning         # 执行计划，给用户确认
  -> development-implementation # 按计划开发
  -> review-verification        # 审核验收
  -> bug-tracking               # Bug 追踪和回归
  -> documentation-sync         # 文档输出和同步
```

每个需求都要通过 `workflow-documents` 输出一套 Markdown 流程文件。项目已有流程目录就写入已有目录；没有就创建 `docs/engineering/workflows/`。多个需求按分类目录管理，例如 `migration/`、`features/`、`bugfix/`、`ui-components/`。

`legacy-migration` 不是默认流程。只有项目明确有旧系统迁移、旧页面还原、旧逻辑对齐时才启用。

## Skill 清单

| Skill | 作用 |
| --- | --- |
| `task-router` | 入口，判断当前任务处于哪个阶段 |
| `workflow-documents` | 每个需求的 Markdown 流程文件规范 |
| `requirement-analysis` | 需求分析，澄清目标、范围、流程、验收 |
| `execution-planning` | 输出执行计划，给用户确认后再开发 |
| `development-implementation` | 按确认计划开发并运行验证 |
| `review-verification` | 审核验收，检查风险和回归 |
| `bug-tracking` | Bug 复现、定位、修复、回归 |
| `documentation-sync` | 文档输出、规则同步、交接说明 |
| `project-engineering-constraints` | 架构边界、Vue 拆分、类型和中文注释 |
| `frontend-development` | 普通前端业务开发专项规则 |
| `ui-component-library` | 公共 UI 组件库专项规则 |
| `legacy-migration` | 旧系统迁移可选扩展 |
| `encoding-utf8` | 中文乱码和 UTF-8 处理 |

## 1. 先选使用版本

不要把所有 Skill 无脑启用。先按项目类型选择一组。

### 标准开发版

适合新项目、新功能、业务页面开发。

```text
task-router
workflow-documents
requirement-analysis
execution-planning
development-implementation
review-verification
bug-tracking
documentation-sync
project-engineering-constraints
frontend-development
encoding-utf8
```

### 公共 UI 组件库版

适合组件库、主题体系、公共组件、组件文档示例。

```text
task-router
workflow-documents
requirement-analysis
execution-planning
development-implementation
review-verification
bug-tracking
documentation-sync
project-engineering-constraints
ui-component-library
encoding-utf8
```

### 旧系统迁移版

适合明确存在旧系统源码、旧页面、旧逻辑、旧 UI 需要迁移的项目。

```text
task-router
workflow-documents
requirement-analysis
execution-planning
development-implementation
review-verification
bug-tracking
documentation-sync
project-engineering-constraints
frontend-development
legacy-migration
encoding-utf8
```

## 2. 安装到项目

### 方式 A：全局安装

复制选中的 Skill 目录到：

```text
C:\Users\<你的用户名>\.codex\skills\
```

### 方式 B：项目本地安装

复制选中的 Skill 目录到项目内，例如：

```text
<project>/.codex/skills/
```

或：

```text
<project>/skill/
```

项目本地安装更适合团队协作，因为 Skill 版本可以跟项目一起提交或锁定。

## 3. 项目入口规则

只复制 Skill 目录还不够。还要在项目 `AGENTS.md` 或团队约束里声明启用规则。

### 标准开发项目示例

```md
# AI 开发规则

本项目使用 shared-codex-skills 的标准开发版：

- task-router
- workflow-documents
- requirement-analysis
- execution-planning
- development-implementation
- review-verification
- bug-tracking
- documentation-sync
- project-engineering-constraints
- frontend-development
- encoding-utf8

每次用户提出需求时，必须先读取 task-router。
每个需求必须使用 workflow-documents 创建或更新流程文档。
开发前必须输出 02-plan.md 并等待用户确认。
用户确认后才能进入 development-implementation。
```

### 旧系统迁移项目示例

```md
# AI 迁移规则

本项目使用 shared-codex-skills 的旧系统迁移版。

每次迁移需求必须先读取：

- task-router
- workflow-documents
- legacy-migration
- project-engineering-constraints

迁移前必须读取旧系统源码，不能只凭截图或印象实现。
迁移计划必须写入 02-plan.md，并等待用户确认。

项目事实：

- 旧系统路径：<在这里写旧系统路径>
- 新系统路径：<在这里写新系统路径>
- 启动命令：<在这里写启动命令>
- 验证命令：<在这里写验证命令>
```

### 公共 UI 组件库项目示例

```md
# AI 组件库规则

本项目使用 shared-codex-skills 的公共 UI 组件库版。

组件开发必须读取：

- task-router
- workflow-documents
- ui-component-library
- project-engineering-constraints

公共组件必须有 props、emits、slots、类型、主题 token 和真实文档示例。
```

## 4. 每次需求的文档输出

每个需求都会生成或更新一个独立目录。

默认根目录：

```text
docs/engineering/workflows/
```

如果项目已有以下目录，会优先复用：

```text
docs/engineering/workflows/
docs/workflows/
docs/tasks/
skill/workflows/
.codex/workflows/
```

多需求按分类目录管理：

```text
docs/engineering/workflows/
  features/
  migration/
  bugfix/
  ui-components/
```

单个需求目录示例：

```text
docs/engineering/workflows/migration/2026-06-25-map-marker-status/
  00-index.md
  01-requirement.md
  02-plan.md
  03-development.md
  04-review.md
  05-bugs.md
  06-doc-sync.md
```

文件职责：

| 文件 | 作用 |
| --- | --- |
| `00-index.md` | 当前需求总览、状态、流程链接 |
| `01-requirement.md` | 用户需求分析、范围、验收标准 |
| `02-plan.md` | 执行计划，必须给用户确认 |
| `03-development.md` | 开发记录、改动入口、验证结果 |
| `04-review.md` | 审核验收、发现问题、检查结果 |
| `05-bugs.md` | Bug 回流、根因、修复和回归 |
| `06-doc-sync.md` | README、规范、组件文档、交接内容同步 |

## 5. 正常执行流程

用户提出需求：

```text
我要做一个设备状态面板
```

AI 应执行：

```text
task-router
-> workflow-documents 创建 features/<task-slug>/
-> requirement-analysis 写 01-requirement.md
-> execution-planning 写 02-plan.md
-> 等用户确认
```

用户确认：

```text
可以
```

AI 再执行：

```text
development-implementation 写 03-development.md 并改代码
-> review-verification 写 04-review.md
-> 有问题则 bug-tracking 写 05-bugs.md
-> 完成后 documentation-sync 写 06-doc-sync.md
```

## 6. 迁移需求流程

用户提出：

```text
把旧系统地图点位状态迁移到新系统
```

AI 应执行：

```text
task-router
-> workflow-documents 创建 migration/<task-slug>/
-> requirement-analysis 写 01-requirement.md
-> legacy-migration 读取旧系统源码
-> execution-planning 写 02-plan.md
-> 等用户确认
```

确认后再开发：

```text
development-implementation
-> review-verification
-> bug-tracking
-> documentation-sync
```

迁移任务的硬规则：

- 先读旧源码。
- 不凭截图猜逻辑。
- 不把所有状态写成在线。
- 不丢旧系统显隐、权限、过滤、缩放、碰撞、实时状态来源等规则。

## 7. Bug 回流规则

审核或使用中发现 Bug 时，写入：

```text
05-bugs.md
```

然后判断回流方向：

```text
计划不完整 -> 回到 02-plan.md
实现有误   -> 回到 03-development.md
规则缺失   -> 回到 06-doc-sync.md 或项目规范
```

## 8. 配置文件

`skillset.config.example.json` 是给项目选型用的说明文件。可以复制为：

```text
skillset.config.json
```

然后保留当前项目要启用的 preset。

示例：

```json
{
  "activePreset": "standard-development"
}
```

注意：这个 JSON 不会自动让 Codex 读取 Skill，它是团队约定和工具集成的配置依据。真正让 AI 遵守规则，还需要在 `AGENTS.md` 写明。

## 9. 校验

推荐先运行仓库自带校验脚本：

```bash
node scripts/validate-skills.mjs
```

如果本机有 Codex 官方 `skill-creator`，也可以校验单个 Skill：

```powershell
$env:PYTHONUTF8='1'
python <skill-creator>/scripts/quick_validate.py <skill目录>
```

Windows 中文文件建议设置 `PYTHONUTF8=1`，避免 Python 默认 GBK 读取失败。
