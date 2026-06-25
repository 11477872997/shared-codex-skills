---
name: legacy-migration
description: 旧系统迁移扩展 Skill。仅在项目明确存在旧系统、旧页面、旧逻辑、旧 UI 或迁移任务时使用，用于读取旧源码证据并迁移页面、组件、接口、状态、交互和兼容逻辑。
---

# 旧系统迁移扩展

这是可选扩展，不是公开默认流程。没有旧系统要求时不要使用。

## 基本流程

1. 从项目本地文档确认旧系统路径、新系统路径和验收命令。
2. 读取旧页面、组件、store、hook、API、style、assets、runtime。
3. 提取默认状态、初始化顺序、显隐规则、交互、接口顺序、权限、兼容分支。
4. 先写迁移计划，用户确认后再开发。
5. 对照旧行为验收。

## 按需参考

- UI 还原：`references/ui-restoration.md`
- 地图/GIS/Cesium：`references/map-gis-migration.md`
- 视频/实时数据：`references/media-realtime-migration.md`
- canvas/绘制/图形编辑：`references/canvas-interaction-migration.md`
