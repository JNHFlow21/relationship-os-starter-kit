# Relationship OS Schema

Frontmatter is fixed. Do not add fields without updating `PROJECT.md` and `scripts/lint.js`.

## Raw

Required fields:
- `title`
- `source`
- `captured`
- `processed`
- `people`

## Person

Required fields:
- `name`
- `aliases`
- `city`
- `relationship`
- `status`
- `offers`
- `needs`
- `last_contacted`
- `next_action`
- `source`
- `created`
- `updated`

Allowed `relationship` values:
- `self` — 个人 CRM 的中心使用者
- `contact` — 普通联系人
- `friend` — 朋友
- `customer` — 客户或潜在客户
- `partner` — 合作伙伴

Allowed `status` values:
- `active`
- `watching`
- `paused`

Required person sections:
- `## 一句话介绍`
- `## 我与TA`
- `## TA能提供什么`
- `## TA正在寻找什么`
- `## 可链接给谁`
- `## 关系记录`
- `## 下一步`
- `## 备注`
