---
id: UI-001
title: 适老化主按钮
status: pending
us: US-002
depends_on: [TOK-001]
owner: ai
tokens: [colors.primary, colors.primary-hover, colors.primary-pressed, radius.xl, touch.button-min-height, typography.heading]
---

## 前置条件
设计令牌 TOK-001 已冻结。

## 行为
主操作按钮，适配适老化规范。

## 状态全枚举
default / hover / pressed / disabled / loading

## 验收标准（AC）
- [ ] AC-1: default 态背景色 == var(--primary)，文字色 == var(--primary-fg)，圆角 == radius.xl(28px)
- [ ] AC-2: hover 态背景色 == var(--primary-hover)（computed style 断言）
- [ ] AC-3: pressed 态背景色 == var(--primary-pressed) + scale 0.98
- [ ] AC-4: 高度 ≥56px、触摸目标 ≥60px、字号 ≥20px
- [ ] AC-5: disabled 态背景色 == 灰阶（非 primary），不可点击
- [ ] AC-6: loading 态显示加载动画，禁止重复提交
- [ ] AC-7: 无任何裸十六进制/px 魔法值（全引用令牌）

## 备注
- 关联：ANI 动效（按压反馈）
