# BELL AI Component Color Mapping

## Overview

這份文件把 `BELL_COLOR_HIERARCHY.md` 往下落到元件層。

目標：

- 每個元件知道自己屬於哪一層
- UI 調整時不再臨時決定顏色
- 首頁、搜尋、通知、個人頁維持一致邏輯

---

## Global Rules

### Rule 1

大部分元件先用黑、白、灰建立層級。

### Rule 2

橘色只給：

- 主要 CTA
- 熱門 / Trending
- 成長數據
- 未讀通知
- 升級 / 重要行動

### Rule 3

如果元件只是「承載資訊」，不要主動用橘色。

---

## Token Reference

| Token | Color | Usage |
|---|---|---|
| `bg.app` | `#F7F7F5` | 頁面背景 |
| `bg.card` | `#FFFFFF` | 卡片主體 |
| `bg.subtle` | `#EFEFEA` | chip、icon 容器、次區塊 |
| `text.primary` | `#111111` | 標題、主要資訊 |
| `text.secondary` | `#666666` | 描述、說明、meta |
| `border.default` | `#E5E5E0` | 邊框、分隔線 |
| `accent.primary` | `#F97316` | CTA、動能、提醒 |
| `accent.secondary` | `#FB923C` | hover、次級暖色強調 |
| `accent.warm` | `#F59E0B` | 溫和強調 |
| `accent.soft` | `#FFF4EC` | 橘色弱底 |

---

## Home

### App Background

- Background: `bg.app`

### Hero Card

- Card background: `bg.card`
- Border: `border.default`
- Headline: `text.primary`
- Supporting text: `text.secondary`
- Top eyebrow chip: `bg.subtle + text.primary`
- Decorative orange dot / pulse: `accent.primary`
- Decorative soft shape: `accent.soft`

### Hero Primary CTA

- Background: `accent.primary`
- Text: white
- Hover: `accent.secondary`

### Hero Secondary CTA

- Background: `bg.subtle`
- Border: `border.default`
- Text: `text.primary`

### Spotlight Creator Metrics

- Metric card background: `bg.card`
- Label: `text.secondary`
- Value: `text.primary`
- Growth pill: `accent.soft + accent.primary`

### Search Entry

- Background: `bg.card`
- Border: `border.default`
- Icon container: `bg.subtle`
- Title: `text.primary`
- Subtitle: `text.secondary`

### Trending Creator Card

- Card background: `bg.card`
- Border: `border.default`
- Avatar: `bg.subtle`
- Creator name: `text.primary`
- Handle / meta: `text.secondary`
- Badge: `accent.soft + accent.primary`
- Growth metric: `accent.primary`
- Follow button:
  - default: white / border
  - high-attention state only if needed: black or orange

### Creator-led Product Card

- Card background: `bg.card`
- Border: `border.default`
- Creator info row: mostly grayscale
- Verified icon: can use `accent.primary` sparingly
- Category pill: `bg.subtle + text.primary`
- Momentum / launch signal pill: `accent.soft + accent.primary`
- Download / action label: `accent.primary`

### Ranking Tabs

- Inactive: white + `border.default`
- Active: black background + white text
- Do not use orange as selected tab default

### Ranking List

- Card background: `bg.card`
- Rank chip: `bg.subtle`
- Main title: `text.primary`
- Descriptor: `text.secondary`
- Top item flame / hot icon: `accent.primary`
- Growth metric: `accent.primary`

### Ecosystem Signals

- Card background: `bg.card`
- Icon container: `bg.subtle`
- Eyebrow: `text.secondary`
- Title: `text.primary`
- Description: `text.secondary`
- Only growth-related icon may use orange

### Home CTA Card

- Card background: `bg.card`
- Upgrade pill: `accent.soft + accent.primary`
- Title: `text.primary`
- Description: `text.secondary`
- Main CTA: `accent.primary`

---

## Search

### Search Page Background

- Background: `bg.app`

### Search Input

- Background: `bg.subtle`
- Text: `text.primary`
- Placeholder: `text.secondary`
- Icon: `text.secondary`

### Search Tabs

- Container: transparent or `bg.app`
- Active: `text.primary + border/default active underline`
- Inactive: `text.secondary`
- Do not color all tabs orange

### Suggestion Chips

- Popular chip: white + `border.default`
- Recent chip: `bg.subtle`
- Text: `text.primary`

### Creator Result Card

- Card background: `bg.card`
- Border: `border.default`
- Avatar: `bg.subtle`
- Name: `text.primary`
- Role / identity chip: `bg.subtle + text.primary`
- Product count: `text.secondary`

### App Result Card

- Card background: `bg.card`
- Border: `border.default`
- Category chip: `bg.subtle + text.primary`
- Download CTA: black or orange only if it is the main visible action

---

## Notifications

### Page Background

- Background: `bg.app`

### Tabs

- Container: `bg.card + border.default`
- Active tab: `bg.subtle + text.primary`
- Inactive tab: `text.secondary`

### Notification Card

- Card background: `bg.card`
- Border: `border.default`
- Avatar: `bg.subtle`
- Title: `text.primary`
- Description: `text.secondary`
- Timestamp: `text.secondary`
- Unread dot: `accent.primary`

### Notification Badge

- New / Trending: `accent.soft + accent.primary`
- Updated: neutral or muted highlight
- Milestone: `accent.soft + accent.primary`

### Empty State

- Icon container: `bg.subtle`
- Title: `text.primary`
- Description: `text.secondary`

---

## Profile

### Page Background

- Background: `bg.app`

### Profile Header

- Avatar background: `bg.subtle`
- Name: `text.primary`
- Bio: `text.secondary`
- Badge:
  - developer: black background, white text
  - normal user: grayscale / low emphasis

### Summary Card

- Card background: `bg.card`
- Border: `border.default`
- Label: `text.secondary`
- Main number: `text.primary`
- Growth number: `accent.primary`

### Dashboard Entry Card

- Card background: `bg.card`
- Inner summary block: `bg.subtle`
- Title: `text.primary`
- Body: `text.secondary`
- Main button: black background
- Growth snippet: can use orange on one metric only

### Menu List

- Container: `bg.card`
- Divider: `border.default`
- Label: `text.primary`
- Chevron: `text.secondary`

### Logout

- Text only, low emphasis
- Use `text.secondary`

---

## Public Profile

### Page Background

- Background: `bg.app`

### Creator Header

- Avatar: `bg.subtle`
- Name: `text.primary`
- Bio: `text.primary` or `text.secondary` depending on length
- Follow button:
  - followed: `bg.subtle + border.default + text.primary`
  - unfollowed / primary action: black background or orange if page-level main CTA

### Stats Card

- Card background: `bg.card`
- Label: `text.secondary`
- Value: `text.primary`
- Rating star: `text.primary`

### Published Apps

- Use standard white cards
- Keep creator identity already in header
- Avoid repeated orange accents here

### Developer Log

- Card background: `bg.card`
- Type badge:
  - growth: muted orange
  - update: grayscale
  - security: muted warning

### Skill Snapshot

- Card background: `bg.card`
- Track: `bg.subtle`
- Fill: black
- Percentage: `text.secondary`

---

## Buttons

### Primary Button

- Background: `accent.primary`
- Text: white
- Hover: `accent.secondary`

### Dark Button

- Background: `#111111`
- Text: white
- Use when action is important but not specifically growth-oriented

### Secondary Button

- Background: `bg.subtle`
- Text: `text.primary`
- Border: optional `border.default`

### Ghost Button

- Background: transparent
- Text: `text.primary`
- Hover: text can shift to `accent.primary` only if it supports emphasis

---

## Chips And Badges

### Neutral Chip

- Background: `bg.subtle`
- Text: `text.primary`

### Warm Badge

- Background: `accent.soft`
- Text: `accent.primary`

### Verified Badge

- Prefer black / grayscale identity treatment
- Orange can be used only as a tiny icon signal

---

## What Should Almost Never Be Orange

- Page background
- Large card background
- Long-form body text
- All tabs in selected state
- Creator names
- Standard borders
- Default icon containers

---

## Review Checklist

每次做新畫面時，用這份 checklist 檢查：

- 這個畫面主橘色焦點是否只有 1 個？
- 次橘色提示是否不超過 2 個？
- 這個元件真的需要橘色嗎？
- 如果把橘色拿掉，層級是否仍然成立？
- 卡片是不是靠白底、字重、留白建立主次，而不是靠彩色？

