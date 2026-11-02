---
id: TOK-001
title: 设计令牌 · 益寿巴渝
status: pending
us: US-000
depends_on: []
owner: ai
---

# 设计令牌（TOK-001）

> 唯一真源。AI 实现只允许引用令牌名，禁止魔法值。
> 依据：PRD v9.0 §7.2 设计系统 + 适老化规范（工信部 + WCAG 2.1 AA）。
> 待确认：视觉参考截图（用户终审品牌方向）。

## 色彩（colors）

```yaml
# 品牌（暖橙红，温暖亲切）
primary:          #FF6B35   # 品牌主色：按钮、标签、高亮
primary-hover:    #E85A2A   # hover 档（比 primary 深一档）
primary-pressed:  #CC4A1F   # pressed 档
primary-bg:       #FFF4EF   # 主色浅背景（卡片/区块底）
primary-fg:       #FFFFFF   # 主色上的文字/图标

# 中性色
page-bg:          #F5F4F0   # 页面通用背景（暖白灰）
surface:          #FFFFFF   # 卡片/浮层表面
chat-bg:          #EFF1F5   # 聊天对话背景
text-primary:     #333333   # 正文（对比度 ≥4.5:1）
text-secondary:   #666666   # 次要文字
text-muted:       #999999   # 辅助文字（仅限辅助，正文禁用）
border-default:   #E5E0D8   # 默认边框
overlay:          rgba(0,0,0,0.5)  # 弹窗遮罩

# 语义色
success:          #52C41A   # 成功/已服标记
warning:          #FA8C16   # 警告提示
danger:           #FF4D4F   # 删除/举报/漏服标记
info:             #1677FF   # 链接/信息
```

## 间距（spacing，px，只取这些档位）

```yaml
[4, 8, 12, 16, 24, 32, 48, 64]
```

## 圆角（radius，px）

```yaml
sm: 8        # 小组件
md: 16       # 卡片（适老化标准 16px）
lg: 24       # 弹窗/Sheet
xl: 28       # 大圆角按钮（适老化标准 28px）
full: 999    # 胶囊/圆形
```

## 字体（typography，适老化）

```yaml
font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif
display:  { size: 24, weight: 500, line-height: 1.4 }   # 页面大标题
heading:  { size: 20, weight: 500, line-height: 1.5 }   # 标题（≥20px 适老化）
body:     { size: 17, weight: 400, line-height: 1.8 }   # 正文（≥17px 适老化）
caption:  { size: 14, weight: 400, line-height: 1.6 }   # 辅助（≥14px，仅辅助）
```

## 触控（touch，适老化硬指标）

```yaml
button-min-height: 56   # 按钮最小高度 56px
touch-target: 60        # 触摸目标 60×60px
tap-hot-zone: 44        # 最小点击热区 44×44pt
```

## 动效（motion，全局档位）

```yaml
fast:   { duration: 150ms, easing: cubic-bezier(0.22, 1, 0.36, 1) }
base:   { duration: 300ms, easing: cubic-bezier(0.22, 1, 0.36, 1) }
slow:   { duration: 600ms, easing: cubic-bezier(0.22, 1, 0.36, 1) }
spring: { stiffness: 260, damping: 20, mass: 1 }
```

## 阴影（shadow）

```yaml
shadow-sm: 0 1px 2px rgba(0,0,0,0.08)
shadow-md: 0 4px 12px rgba(0,0,0,0.12)   # 卡片/弹窗
shadow-lg: 0 8px 24px rgba(0,0,0,0.16)
```

## 断点（breakpoints，px）

```yaml
# 移动端优先（小程序/App），桌面仅作管理后台
sm: 640   md: 768   lg: 1024
```

## 验收（机器可判定）

- [ ] AC-1: 全项目代码无令牌之外魔法色值/间距/字号/时长（脚本扫描：裸十六进制、裸 px 间距、自创 transition-duration 均为命中项）
- [ ] AC-2: CSS 变量名与令牌一一对应（Tailwind `@theme` 或 `:root` 导出）
- [ ] AC-3: 所有 UI/ANI Spec 的 `depends_on` 均含 TOK-001
- [ ] AC-4: 正文文字 ≥17px、标题 ≥20px、按钮高度 ≥56px、触摸目标 ≥60px（适老化合规）

## 使用规则

- 颜色只写 `var(--primary)` / `bg-primary` 令牌引用
- 间距只取档位值；圆角只取 radius 档位
- 时长/缓动只取 motion 档位，禁止自创 cubic-bezier 或毫秒数
- 新需求无对应令牌时，回 Phase 2 向用户提出令牌扩展，不得现场发明

## 备注

- 变更记录：2026-08-19 初稿（基于 PRD v9.0 §7.2 设计系统，待用户终审）
