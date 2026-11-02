---
id: API-005
title: 内容社内容接入
status: pending
us: US-013
depends_on: []
owner: ai
---

## 前置条件
内容社内容服务已部署，双方约定鉴权方式。

## 行为
益寿巴渝从内容社拉取中医药短剧/漫剧内容流。

## 验收标准（AC）
- [ ] AC-1: GET /api/content/dramas 返回短剧列表（id/title/cover/video_url/duration/category）
- [ ] AC-2: 内容含 AIGC 标识字段（ai_generated: true）
- [ ] AC-3: 内容含审核状态字段（review_status: passed），未过审内容不下发
- [ ] AC-4: 接口支持分页 + 分类筛选（养生太极/中医推拿等）

## 边界与例外
- 内容社服务不可用 → 益寿巴渝降级显示"内容加载中"占位，不阻塞其他功能

## 备注
- 关联：API-006 数据回传
