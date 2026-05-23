# BELL AI Color Hierarchy

## Purpose

Bell AI 的色彩系統不是品牌展示系統，而是注意力系統。

色彩要回答四件事：

- 這值得點
- 這正在成長
- 這很熱門
- 這是重要操作

除了這四類訊號，畫面應盡量回到黑、白、暖灰。

---

## Core Palette

| Token | Color | Purpose |
|---|---|---|
| `bg.app` | `#F7F7F5` | 全站主背景 |
| `bg.card` | `#FFFFFF` | 卡片主表面 |
| `bg.subtle` | `#EFEFEA` | 次背景、chip、icon 容器 |
| `text.primary` | `#111111` | 標題、主要數值、關鍵文字 |
| `text.secondary` | `#666666` | 描述、caption、meta |
| `border.default` | `#E5E5E0` | 邊框、分隔線 |
| `accent.primary` | `#F97316` | 重要 CTA、成長、熱門、通知 |
| `accent.secondary` | `#FB923C` | hover / active 輔助 |
| `accent.warm` | `#F59E0B` | 評分、暖色亮點 |
| `accent.soft` | `#FFF4EC` | soft badge、soft CTA 背景 |

---

## Hierarchy

### 1. Base Layer

- App 背景固定使用 `#F7F7F5`
- 不在大面積背景使用橘色
- 高級感主要來自留白、對比、節奏，不靠彩色底

### 2. Surface Layer

- 主卡片使用 `#FFFFFF`
- 次級容器使用 `#EFEFEA`
- 白卡是內容舞台，灰底只是襯底

### 3. Content Layer

- 主文字固定使用 `#111111`
- 次文字固定使用 `#666666`
- 不再增加更多正文灰階層級

### 4. Structure Layer

- 邊框與分隔線使用 `#E5E5E0`
- 作用是分層，不是吸引注意

### 5. Attention Layer

橘色只用在：

- Primary CTA
- Growth signal
- Trending / New / Hot
- Notification unread
- Upgrade / 推廣 / 重要操作

橘色不要用在：

- Hero 大面積背景
- 所有按鈕
- 所有數字
- 所有 badge
- 所有進度條

---

## Usage Rules

### Rule 1

每個 viewport 只應該有 1 個主焦點。

### Rule 2

次焦點最多 1 到 2 個。

### Rule 3

如果畫面已經有橘色主 CTA，其餘區塊應盡量退回黑白灰。

### Rule 4

同一區塊裡，橘色優先給：

1. 操作
2. 成長
3. 熱度

不要三者同時強調。

---

## Page Guidance

### Home

- Hero CTA 可用橘色
- Growth / trending signal 可用橘色
- 其餘卡片結構保持灰白

### Search

- 搜尋結果卡片的下載動作可用 soft orange CTA
- 不要讓每張搜尋卡都像首頁主 CTA

### Profile

- 一般 Profile 的成為創作者 CTA 可用橘色
- 進入 dashboard 這類系統性入口可維持黑色

### Growth

- 只有突出成長項目才用橘色
- 不是所有 bar / chart / score 都用橘色

### Notifications

- unread、milestone、重要更新可用橘色
- 系統通知正文保持克制

---

## Do / Don't

### Do

- 把橘色當作訊號
- 先用黑白灰建立秩序
- 用 soft orange 取代大面積亮橘

### Don't

- 把橘色當品牌背景色濫用
- 所有 CTA 都上橘色
- 所有成長圖表都全橘
- 所有數字都變橘色

---

## CSS Tokens

```css
--bell-bg-app: #F7F7F5;
--bell-bg-card: #FFFFFF;
--bell-bg-subtle: #EFEFEA;
--bell-text-primary: #111111;
--bell-text-secondary: #666666;
--bell-border: #E5E5E0;

--bell-accent: #F97316;
--bell-accent-secondary: #FB923C;
--bell-accent-warm: #F59E0B;
--bell-accent-soft: #FFF4EC;
```
