---
id: FE-008
title: AIGC 标识校验（合规）
status: pending
us: US-003
depends_on: [FE-006]
owner: ai
---

## 前置条件
短剧播放中。

## 行为
AI 生成内容显著标注 AIGC 标识 + 内容合规校验。

## 验收标准（AC）
- [ ] AC-1: 播放界面右上角持续显示"AIGC"标识
- [ ] AC-2: 内容元数据含 ai_generated 字段（隐式标识）
- [ ] AC-3: 短剧不得出现"神医神药"疗效宣称文案，命中则拦截

## 备注
- 关联：API-002 内容字段；GB45438-2025 强制国标
