# BELL AI - Add to Desktop / 加入桌面

## Overview

BELL AI App 中的「加入桌面」功能讓一般使用者可以把 Mini App 加入自己的工具桌面 / Workspace，之後可以快速開啟使用。

**重要：**
- 這不是工程部署
- 這不是開發者上架產品
- 這不是產品上架流程
- 這是一般使用者把 Mini App 加入自己的桌面 / 工具庫

---

## 1. 功能定位

### 類似 App Store 的「取得 / 下載」

在 BELL AI 中，「加入桌面」= App Store 的「取得」按鈕。

使用者可以：
1. 瀏覽 Mini App
2. 點擊「加入桌面」
3. Mini App 被加入使用者的工具桌面
4. 之後可從 Profile → 我的工具快速開啟

### 不是什麼

❌ **不是工程部署**
- 不是開發者部署產品到線上環境
- 不是產品上架流程
- 不是 CI/CD 部署

❌ **不是開發者功能**
- 一般使用者也可以使用
- 不需要開發者權限
- 不是 Studio 專屬功能

✅ **是一般使用者功能**
- 所有使用者都可以使用
- 類似「加入我的最愛」
- 類似「下載到桌面」
- 讓使用者快速存取常用工具

---

## 2. 文案規則

### 主要按鈕文案

**中文：**
- 加入桌面
- 開啟
- 已加入

**英文（如需使用）：**
- Add to Desktop
- Add to Workspace
- Open
- Added

### 不要使用的文案

❌ 不要只使用「部署」
- 一般使用者可能不理解

❌ 不要使用工程術語
- Deploy
- Install
- Download (除非真的是下載檔案)

### 小字說明

**加入前：**
加入後可從你的工具桌面快速開啟。

**加入後：**
已加入桌面

---

## 3. 按鈕狀態

### State A: 尚未加入
**按鈕文字：** 加入桌面

**視覺：**
- 背景：#111111
- 文字：#FFFFFF
- 樣式：黑色主按鈕

### State B: 已加入
**按鈕文字：** 開啟

**視覺：**
- 背景：#F4F4EE
- 文字：#111111
- 樣式：灰色次要按鈕

**狀態標籤：**
已加入桌面
（小圓點 + 文字）

### State C: 已使用（Used）
**按鈕文字：** 再次開啟

**視覺：**
- 背景：#111111
- 文字：#FFFFFF
- 樣式：黑色主按鈕

**狀態標籤：**
已加入桌面

---

## 4. Mini App Card 實作

### Compact Mini App Card

```tsx
<MiniAppCard
  variant="compact"
  name="AI簡報助手"
  description="快速產生專業簡報草稿"
  developer="Kai Studio"
  category="Productivity"
  rating={4.8}
  usage="12K users"
  isAdded={addedApps.has(appId)}
  onView={() => viewMiniAppDetail(appId)}
  onAddToDesktop={() => handleAddToDesktop(appId)}
/>
```

### Featured Mini App Card

```tsx
<MiniAppCard
  variant="featured"
  name="AI簡報助手"
  description="快速產生專業簡報草稿"
  category="Productivity"
  rating={4.8}
  isAdded={addedApps.has(appId)}
  onAddToDesktop={() => handleAddToDesktop(appId)}
/>
```

### 按鈕位置

**Compact Card：**
- 右側區域
- 取代原本的 Arrow Right 按鈕
- 尺寸：px-3 py-1.5
- 文字：text-xs

**Featured Card：**
- 卡片底部
- 全寬按鈕
- 尺寸：w-full px-3 py-2
- 文字：text-sm

---

## 5. Mini App Detail 實作

### New User View

**主要按鈕：** 加入桌面

**小字說明：**
加入後可從你的工具桌面快速開啟。

```tsx
<MiniAppDetail
  isOwner={false}
  hasUsedApp={false}
  hasReviewed={false}
  isAdded={false}
  onAddToDesktop={() => handleAddToDesktop(appId)}
  onUse={() => openApp(appId)}
  // ...
/>
```

### Added User View

**主要按鈕：** 開啟

**狀態標籤：** 已加入桌面

```tsx
<MiniAppDetail
  isOwner={false}
  hasUsedApp={false}
  hasReviewed={false}
  isAdded={true}
  onUse={() => openApp(appId)}
  // ...
/>
```

### Used User View

**主要按鈕：** 再次開啟

**狀態標籤：** 已加入桌面

```tsx
<MiniAppDetail
  isOwner={false}
  hasUsedApp={true}
  hasReviewed={false}
  isAdded={true}
  onUse={() => openApp(appId)}
  // ...
/>
```

---

## 6. Toast 回饋

### 成功加入桌面

**顯示時機：**
使用者點擊「加入桌面」後立即顯示

**內容：**
```
已加入你的工具桌面
你可以從 Profile → 我的工具快速開啟。
```

**視覺：**
- 背景：#111111
- 文字：#FFFFFF
- Check icon
- 顯示時間：3 秒
- 位置：螢幕上方

**實作：**
```tsx
<Toast
  isOpen={toastState.isOpen}
  message="已加入你的工具桌面"
  subtitle="你可以從 Profile → 我的工具快速開啟。"
  onClose={() => setToastState({ isOpen: false, message: '' })}
/>
```

---

## 7. My Tools / Workspace Page

### 頁面用途
顯示使用者已加入桌面的 Mini Apps

### 進入方式
Profile → 我的工具

### 頁面內容

1. **Top Navigation**
   - 返回箭頭
   - 標題：我的工具

2. **最近開啟**
   - 顯示最近使用過的 Mini Apps
   - 包含 App icon、名稱、描述、最後開啟時間
   - 開啟按鈕

3. **已加入桌面**
   - 顯示所有已加入的 Mini Apps
   - 2 欄 grid 布局
   - 每張卡片包含：
     - App icon (中央對齊)
     - App name
     - 一句話描述
     - 開啟按鈕（全寬）

4. **Empty State**
   - 標題：你的工具桌面還是空的
   - 副標：去探索一些 AI 工具，加入後就能在這裡快速開啟。
   - 按鈕：探索 Mini Apps

### 實作

```tsx
<MyTools
  onBack={() => navigateBack()}
  onViewApp={(appId) => viewMiniAppDetail(appId, { isAdded: true })}
  onOpenApp={(appId) => openApp(appId)}
  onExplore={() => setCurrentPage('home')}
/>
```

---

## 8. Profile 更新

### 新增「我的工具」入口

**位置：**
個人帳戶下方

**菜單順序：**
1. 個人帳戶
2. 我的工具（新增）
3. 下載紀錄
4. 付費軟體
5. 收藏
6. 付費方案
7. 設定

**點擊行為：**
Navigate to: My Tools Page

---

## 9. App Native vs Web Redirect

### App Native 操作

以下操作在 App 內完成：

- ✅ 加入桌面
- ✅ 開啟 Mini App
- ✅ 查看我的工具
- ✅ 收藏
- ✅ 查看 Mini App Detail
- ✅ 瀏覽與搜尋

### Web Redirect 操作

以下操作跳轉到 Web 版：

- 新增上架產品
- 編輯產品資訊
- 檔案上傳
- 送審流程
- 進階產品設定

---

## 10. State Management

### 追蹤已加入的 Apps

```tsx
// App.tsx
const [addedApps, setAddedApps] = useState<Set<string>>(new Set());

const handleAddToDesktop = (appId: string) => {
  setAddedApps((prev) => new Set(prev).add(appId));
  showToast('已加入你的工具桌面', '你可以從 Profile → 我的工具快速開啟。');
};
```

### 檢查 App 是否已加入

```tsx
const isAdded = addedApps.has(appId);
```

### 傳遞給 Component

```tsx
<MiniAppCard
  isAdded={addedApps.has(appId)}
  onAddToDesktop={() => handleAddToDesktop(appId)}
/>

<MiniAppDetail
  isAdded={addedApps.has(appId)}
  onAddToDesktop={() => handleAddToDesktop(appId)}
/>
```

---

## 11. Navigation Flow

### 加入桌面流程

```
Home / Search / Mini App List
    ↓ (點擊卡片)
Mini App Detail - New User View
    ↓ (點擊「加入桌面」)
Toast: 已加入你的工具桌面
    ↓ (狀態更新)
Mini App Detail - Added User View
    ↓ (點擊「開啟」)
Mini App Running / Usage Screen
```

### 從我的工具開啟

```
Profile
    ↓ (點擊「我的工具」)
My Tools Page
    ↓ (點擊 Mini App card)
Mini App Detail - Added User View
或
    ↓ (點擊「開啟」按鈕)
Mini App Running / Usage Screen
```

---

## 12. Prototype Interactions

### Mini App Card → 加入桌面

```
點擊：「加入桌面」按鈕
動作：
1. 將 App 加入 addedApps Set
2. 顯示 Toast「已加入你的工具桌面」
3. 按鈕狀態變為「開啟」
```

### Mini App Detail → 加入桌面

```
點擊：「加入桌面」按鈕
動作：
1. 將 App 加入 addedApps Set
2. 顯示 Toast「已加入你的工具桌面」
3. 切換為 Added User View
4. 主按鈕變為「開啟」
5. 顯示狀態標籤「已加入桌面」
```

### Profile → 我的工具

```
點擊：Profile 菜單中的「我的工具」
跳轉：My Tools Page
```

### My Tools → Mini App

```
點擊：Mini App card 本體
跳轉：Mini App Detail - Added User View

點擊：「開啟」按鈕
動作：開啟 Mini App (placeholder)
```

---

## 13. 視覺要求

### 設計原則

- **極簡高級**：保持黑白灰風格
- **不搶視覺**：按鈕不要搶走 App 名稱與描述的重點
- **易於理解**：讓非工程背景使用者也能快速理解
- **類 App Store**：參考 App Store 的「取得」按鈕設計

### 色彩系統

```
主背景：#FFFFF6
卡片背景：#FFFFFF
主文字：#111111
次文字：#6B6B6B
輔助灰：#A1A1AA
chip/tag 背景：#F4F4EE
邊框：#E6E6DD
主按鈕背景：#111111
主按鈕文字：#FFFFFF
次按鈕背景：#F4F4EE
次按鈕文字：#111111
```

### 按鈕尺寸

**Compact Card：**
- px-3 py-1.5
- text-xs
- rounded-lg

**Featured Card：**
- w-full px-3 py-2
- text-sm
- rounded-lg

**Mini App Detail：**
- w-full px-4 py-3
- text-base
- rounded-xl

---

## 14. Question Notes

如果以下功能尚未定義，請建立 placeholder 並標註：

- [ ] Mini App Running / Usage Screen（開啟 Mini App 後的實際運行畫面）
- [ ] Mini App 關閉流程
- [ ] 從「我的工具」移除 App 的流程（是否需要？）
- [ ] 已加入的 App 數量上限（是否有限制？）

---

## 15. 重要提醒

### ✅ 要做

- 使用「加入桌面」作為主要文案
- 提供小字說明幫助使用者理解
- 保持視覺簡潔、易於理解
- 使用 Toast 即時回饋
- 追蹤已加入的 Apps
- Profile 新增「我的工具」入口
- 不新增 bottom navigation icon

### ❌ 不要做

- 不要只使用「部署」作為按鈕文字
- 不要設計得像工程後台
- 不要讓一般使用者困惑
- 不要新增 Workspace bottom icon
- 不要把這個功能設計得像開發者專屬
- 不要在 My Tools 顯示工程資訊

---

## Summary

BELL AI 的「加入桌面」功能核心原則：

1. **類 App Store 體驗** - 參考「取得」按鈕
2. **一般使用者功能** - 不是開發者專屬
3. **簡潔易懂** - 非工程背景也能理解
4. **即時回饋** - 使用 Toast 顯示成功訊息
5. **快速存取** - 從 Profile → 我的工具開啟
6. **App Native** - 不需要跳轉到 Web 版
7. **Base User + Developer** - 所有使用者共用

這個架構確保所有使用者都能輕鬆管理自己的工具桌面，快速存取常用的 Mini Apps。
