# Vue 文件结构约束

`.vue` 文件只做视图接线：

- template
- props / emits
- slot 编排
- 组件导入
- composable 调用
- 简单绑定

不要在 `.vue` 中写：

- 业务方法
- 复杂 computed
- 带副作用 watch
- API 编排
- inline type/interface
- 大常量
- 大段样式正文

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
