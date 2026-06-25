---
name: ui-component-library
description: 公共 UI 组件库 Skill。用于设计、迁移、封装和审核公共 UI 组件、组件 API、props、emits、slots、主题 token、样式边界、文档示例和组件库验收，不处理普通业务页面整体迁移。
---

# 公共 UI 组件库

公共 UI 组件库只沉淀跨项目可复用的 UI 能力，不承载项目业务差异。

## 组件边界

- 组件只通过 props、emits、slots、CSS 变量、主题 token 接收差异。
- 不 import 项目层代码、接口、路由、store、资源。
- 不写项目名判断。
- 组件样式消费主题 token，不散写项目颜色。

## 文件组织

组件按需拆分 `index.vue`、`types.ts`、`constants.ts`、`useXxx.ts`、`utils.ts`、`style.scss`、`index.ts`。

`.vue` 只做视图接线。导出类型和字段写中文注释。

## 主题和样式

组件公共变量沉淀到主题层或组件 token。项目要定制时，在项目主题入口覆盖变量，不改组件内部。

## 文档和示例

公共组件必须有真实示例，示例能运行，不写假截图。示例按钮、文字、图标、弹层位置要和组件真实行为一致。

## 按需参考

涉及组件主题 token 时读 `references/theme-tokens.md`。
涉及组件文档示例时读 `references/component-docs.md`。
