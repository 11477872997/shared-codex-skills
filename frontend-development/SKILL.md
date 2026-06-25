---
name: frontend-development
description: 普通前端开发 Skill。用于没有旧系统强制还原要求的业务页面、新功能、项目功能、数据交互、状态管理、路由页面和前端实现规划，区别于迁移包和公共 UI 组件库。
---

# 普通前端开发

普通开发不是旧系统迁移，也不是公共组件库封装。它以当前需求、用户流程和项目架构为准。

## 开发前确认

- 目标用户和核心流程
- 页面入口和路由
- 数据来源和 API 契约
- 状态归属
- 权限和功能开关
- 空、加载、错误、禁用、离线状态
- 验收命令和手工测试路径

## 实现原则

- 应用入口只装配。
- 业务逻辑放功能模块或项目页面。
- 可复用能力达到真实复用场景后再上提公共包。
- `.vue` 保持视图接线，方法、类型、常量、样式拆文件。

## 领域参考

普通开发涉及地图时读 `references/map-gis-development.md`。
涉及视频、实时数据、设备状态时读 `references/media-realtime-development.md`。
涉及 canvas、绘制、图形编辑时读 `references/canvas-interaction-development.md`。
