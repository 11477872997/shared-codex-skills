---
name: project-engineering-constraints
description: 项目工程约束 Skill。用于约束前端项目的架构边界、目录职责、Vue 文件组织、类型落位、中文注释、公共包和项目层边界，适用于迁移、普通开发和公共组件库开发前的基础规则确认。
---

# 项目工程约束

这是所有前端工作都可复用的基础约束。

## 架构边界

- 应用入口只做装配：项目配置、路由、主题、插件、runtime。
- 公共包只放可复用能力，不依赖具体项目。
- 项目层只放项目差异：菜单、路由、主题覆盖、service 注入、runtime 配置、项目资源。
- 功能模块负责领域行为：API 编排、状态流转、业务校验、runtime adapter、领域组件。
- 通用流程放共享 Skill，项目事实放项目本地 `AGENTS.md` 或本地文档。

## Vue 文件组织

非极小组件按需拆分：

```text
ComponentName/
  index.vue
  index.ts
  types.ts
  constants.ts
  useComponentName.ts
  utils.ts
  style.scss
```

`.vue` 只保留视图接线：template、props、emits、slot、组件导入、composable 调用和简单绑定。

不要在 `.vue` 写业务方法、复杂 computed、带副作用 watch、API 编排、inline type/interface、大型常量或样式正文。

## 类型和注释

- 组件私有类型放组件旁边 `types.ts`。
- 包级公开类型放 `src/types/*`。
- 多处复用的领域类型不要重复定义。
- 实现文件只写实现，不声明顶层 `type/interface`。
- 导出类型、字段、非显然函数、副作用、旧系统兼容逻辑都写中文注释。

## 验收

改动后运行当前项目自己的 typecheck、lint、边界检查或文档检查。没有运行时不要声称通过。

## 核心参考

按任务需要读取：

- `references/vue-structure.md`：Vue 文件拆分和视图层约束。
- `references/type-management.md`：类型集中、复用和中文注释。
- `references/package-boundaries.md`：应用、公共包、项目层边界。
- `references/theme-tokens.md`：主题 token 和样式边界。
- `references/provider-project-layer.md`：项目层 / provider 差异管理。
