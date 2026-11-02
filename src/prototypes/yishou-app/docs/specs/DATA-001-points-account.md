---
id: DATA-001
title: 积分账户数据模型
status: pending
us: US-004
depends_on: []
owner: ai
---

## 前置条件
无。

## 行为
定义积分账户与流水的数据结构。

## 验收标准（AC）
- [ ] AC-1: 账户表含 user_id(唯一)、balance、total_earned、updated_at
- [ ] AC-2: 流水表含 id、user_id、type(earn/redeem/adjust)、source、amount、balance_snapshot、created_at
- [ ] AC-3: source 枚举覆盖：watch_drama/share/invite/checkin/redeem/admin
- [ ] AC-4: 字段可支撑"补贴率 = 积分成本/GMV"的统计口径

## 备注
- 关联：BE-002
