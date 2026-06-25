---
name: encoding-utf8
description: 编码 UTF-8 Skill。用于处理中文乱码、Windows PowerShell 终端显示异常、脚本读写中文文件、UTF-8 校验、文档乱码恢复和避免 GBK/UTF-8 混用问题。
---

# 编码与 UTF-8

源码、文档和生成文件统一使用 UTF-8。

## Windows 终端

PowerShell 输出可能因为代码页把正常中文显示成乱码。不要只凭终端显示判断文件损坏。

可用 Node 或显式 UTF-8 工具验证真实内容。

## 写文件

- 源码和文档优先用补丁方式修改。
- 避免用 `echo > file`、`Out-File`、`Set-Content`、`Add-Content` 写大量中文，除非明确控制编码。
- Node 脚本读写文本指定 `utf8`。
- 真实存在 `�`、`锟斤拷` 时，从历史版本或参考资料恢复正确中文。

## 检查

项目有文档或编码检查时必须运行。没有检查且乱码反复出现时，应补项目检查脚本。
