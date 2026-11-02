---
id: ANI-001
title: 积分到账动效
status: pending
us: US-003
depends_on: [UI-002, TOK-001]
owner: ai
tokens: [motion.base, colors.primary]
---

## 前置条件
完播积分发放触发（FE-003）。

## 行为
积分到账弹窗入场 + 数字滚动 + 出场。

## 参数（parameterized）
- 触发：积分发放事件（机器可测：FE-003 成功回调）
- 入场：opacity 0→1，duration == motion.base(300ms)，easing == 令牌 spring
- 数字滚动：积分值从 0 递增到目标值，duration == 600ms
- 停留：1200ms 后出场
- 出场：opacity 1→0，translateY 0→-8px，duration == motion.fast(150ms)

## 验收标准（AC）
- [ ] AC-1: 积分发放事件触发后，弹窗在 300ms 内 opacity 达 1（computed style 断言）
- [ ] AC-2: 数字滚动时长 600ms，终值 == 实际发放积分值
- [ ] AC-3: 出场位移 translateY == -8px、时长 150ms（computed style 断言）
- [ ] AC-4: 无自创 cubic-bezier/毫秒数（全引用 motion 令牌）
- [ ] AC-5: reduced-motion 开启时，跳过动画直接终态显示
- [ ] AC-6: 帧率 ≥55fps（Canvas/粒子类，如适用）

## 备注
- 关联：UI-002 积分到账弹窗
