---
id: API-001
title: 登录/注册接口
status: pending
us: US-001
depends_on: []
owner: ai
---

## 前置条件
后端用户服务已部署。

## 行为
提供登录、注册、发送验证码、忘记密码四类接口。

## 验收标准（AC）
- [ ] AC-1: POST /api/auth/sms-login 传手机号+验证码 → 返回 token + 用户信息
- [ ] AC-2: POST /api/auth/password-login 传手机号+密码 → 成功返回 token，失败返回 401
- [ ] AC-3: POST /api/auth/sms-code 发验证码 → 60 秒内重复请求返回 429
- [ ] AC-4: POST /api/auth/register 重复手机号 → 返回 409
- [ ] AC-5: 所有接口敏感字段（密码/验证码）不落日志、HTTPS 加密

## 边界与例外
- 验证码每日每手机号上限 5 次，防刷

## 备注
- 关联：BE-001
