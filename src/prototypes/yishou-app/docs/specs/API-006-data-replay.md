---
id: API-006
title: 用户行为数据回传
status: pending
us: US-013
depends_on: []
owner: ai
---

## 前置条件
内容社数据服务已部署，双方约定鉴权与脱敏规则。

## 行为
益寿巴渝向内容社回传脱敏后的用户行为数据，供数据资产化与药企看板。

## 验收标准（AC）
- [ ] AC-1: 回传事件覆盖：drama_watch(观看)、points_earn(积分)、redeem(兑换)、verify(核销)、user_profile(画像)
- [ ] AC-2: 回传数据经脱敏（无手机号/身份证，仅匿名 user_id）
- [ ] AC-3: 回传字段含：event、anonymous_user_id、drama_id/content_id、timestamp、amount、category
- [ ] AC-4: 回传失败有重试机制，不影响益寿巴渝主流程（异步）

## 备注
- 关联：API-005、US-014 数据埋点
- 合规：符合《个人信息保护法》最小必要原则
