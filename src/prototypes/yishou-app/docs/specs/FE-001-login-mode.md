---
id: FE-001
title: 登录模式切换
status: pending
us: US-001
depends_on: [TOK-001]
owner: ai
---

## 前置条件
用户未登录，进入登录页。

## 行为
在 4 种登录模式（main/phone-sms/password/register）间切换。

## 验收标准（AC）
- [ ] AC-1: 4 种模式可互相切换
- [ ] AC-2: 切换模式不丢失已输入的手机号等字段
- [ ] AC-3: 默认展示 main 模式（Logo + 三大入口按钮）

## 备注
- 关联：FE-002/003/004
