# BELL AI - Mini App Browsing Flow

## Overview

BELL AI 是一個 AI Mini App 探索、使用與上架平台。所有使用者都可以瀏覽、搜尋、查看、使用、收藏 Mini App。Developer = Base User + Developer Access，因此開發者也可以像一般使用者一樣瀏覽、搜尋、使用、收藏其他人的 Mini App。

---

## 1. Mini App Card Components

### 三種卡片變體

#### Compact Mini App Card
**用途：**
- 搜尋結果
- 榜單
- 列表頁
- 收藏列表
- 下載紀錄

**內容：**
- App icon (48px, rounded-xl)
- Mini App name
- 一句話描述
- 開發者名稱 (by Developer Name)
- 分類 tag
- Rating (星星 + 數字)
- 使用人數 (12K users)
- 收藏 icon (Heart)
- 查看按鈕 (Arrow Right)

**視覺：**
- 橫向卡片
- 資訊簡潔
- 高度不要太高
- 適合列表連續顯示

#### Featured Mini App Card
**用途：**
- Home 平台推薦
- 今日精選
- 橫向滑動 carousel

**內容：**
- App icon (56px, rounded-xl)
- Mini App name
- 一句話描述
- 分類 tag
- Rating
- CTA: View

**視覺：**
- 固定寬度 240px
- 比 compact card 更大
- 像 App Store 推薦卡片
- 適合左右滑動
- 一次畫面露出 1.2 到 1.5 張，暗示可橫向滑動

#### Studio Product Card
**用途：**
- 開發者 Studio 我的產品
- Owner product list

**內容：**
- App icon (48px, rounded-lg)
- Mini App name
- 狀態 badge：已上架 / 審核中 / 需修改 / 已下架
- 今日曝光
- 今日使用
- 評價數
- CTA：查看詳情 / 購買廣告

**視覺：**
- 保持簡潔，不要像後台表格
- 僅顯示關鍵管理資訊

### 實作

```tsx
// src/app/components/MiniAppCard.tsx
<MiniAppCard
  variant="compact"      // or "featured" or "studio"
  name="AI簡報助手"
  description="快速產生專業簡報草稿"
  developer="Kai Studio"
  category="Productivity"
  rating={4.8}
  usage="12K users"
  onView={() => {}}
  onFavorite={() => {}}
/>
```

---

## 2. Mini App List Page

### 頁面用途
標準化 Mini App 列表頁面

### 進入來源
- Home 熱門產品「查看更多」
- Home 榜單「查看更多」
- Search 搜尋結果
- Profile 收藏
- 開發者公開主頁的 Published Apps

### 頁面內容

1. **Top Navigation**
   - 返回箭頭
   - 頁面標題（熱門產品 / AI Productivity Tools / 搜尋結果）
   - 空白 spacer

2. **Sort Dropdown**
   - 熱門
   - 最新
   - 評分最高
   - 快速成長

3. **Filter Chips**
   - All
   - Productivity
   - Coding
   - Design
   - Content
   - Education
   - Business
   - Automation
   - Creator

4. **Mini App List**
   - 使用 Compact Mini App Card
   - 垂直列表，space-y-3

5. **Empty State**
   - 標題：找不到符合條件的 Mini App
   - 副標：試著調整分類或搜尋關鍵字。
   - CTA：返回搜尋

### 實作
```tsx
// src/app/pages/MiniAppList.tsx
export function MiniAppList({ onBack, title }: MiniAppListProps)
```

---

## 3. Search Results Page

### 頁面用途
讓使用者搜尋 Mini App、分類、創作者

### 頁面內容

1. **Search Bar**
   - Placeholder (一般使用者): "你想解決什麼問題？"
   - Placeholder (開發者): "搜尋競品、分類或開發者"
   - Icon: SearchIcon
   - 背景: #F4F4EE

2. **Search Suggestions** (未搜尋時顯示)
   - 熱門搜尋：AI 簡報、英文口說、圖片生成、社群文案、Coding assistant
   - 最近搜尋：英文練習、AI 工具

3. **Tabs** (已搜尋時顯示)
   - Base User: All | Apps | Categories | Creators
   - Developer: All | Apps | Categories | Creators | **Competitors** (developer-only)

4. **Results List**
   - Apps: 使用 Compact Mini App Card
   - Creators: Creator Card（頭像、名稱、角色、已上架產品數）
   - Categories: Problem-based Category Cards（問題式分類）

5. **No Result State**
   - 標題：沒有找到相關結果
   - 副標：可以試著換一個關鍵字，或用問題式分類找工具。
   - CTA：返回搜尋

### 重要規則
- **問題式分類只在 Search 頁使用**
- Home 榜單不使用問題式分類
- Competitors tab 只有 Developer 可見

### 實作
```tsx
// src/app/pages/Search.tsx
export function Search({ userRole }: SearchProps)
// userRole: 'normal' | 'developer'
```

---

## 4. Ranking / Category List Page

### 頁面用途
顯示某個分類的排名列表

### 進入來源
- Home 榜單點擊

### 分類 Tabs
- All
- Productivity
- Coding
- Design
- Content
- Education
- Business
- Automation
- Creator

### 頁面內容

1. **Top Navigation**
   - 返回箭頭
   - 標題：Top AI Productivity Tools / Top AI Coding Tools
   - 空白 spacer

2. **Ranking Summary Card**
   - 簡短說明：本榜單根據使用量、成長速度與平台互動綜合排序。
   - 不要顯示複雜演算法或詳細排名公式

3. **Ranking List**
   - 排名數字 (圓形背景)
   - Compact Mini App Card
   - space-y-3

4. **更新時間**
   - 小字：Updated today

### 實作
```tsx
// src/app/pages/RankingList.tsx
export function RankingList({ category, onBack, onViewApp }: RankingListProps)
```

---

## 5. Mini App Detail - Three States

### 設計參考
參考 App Store 產品詳情頁結構，但保持 BELL AI 設計系統：
- 主背景：#FFFFF6
- 卡片背景：#FFFFFF
- 主文字：#111111
- 次文字：#6B6B6B
- chip/tag：#F4F4EE
- 邊框：#E6E6DD
- 高端極簡、大量留白、非工程背景使用者也能快速理解

### 重要概念
Mini App Detail 有三種狀態：
1. **New User View** - 尚未使用過
2. **Used User View** - 已使用過
3. **Owner / Developer View** - 開發者查看自己的產品

### State 1: New User View

**定義：** 使用者尚未使用過這個 Mini App

**頁面結構（App Store-like）：**

**1. Top Navigation**
- 左上：返回箭頭
- 右上：分享 icon、更多 options icon

**2. App Header**
- 72px App icon（圓角）
- Mini App name
- Tagline（一句話描述，完整句子）
- 開發者名稱 + Developer Badge（Verified Builder）
- 分類 tags（Productivity / Presentation）

**3. 主操作區**
- 主按鈕：「開始使用」
- 次要操作：收藏（心形圖示）

**4. 快速指標列**
橫向顯示 4 個指標（參考 App Store）：
- 評分（星星 + 數字）
- 評價數（則評價）
- 使用人數（K users）
- 分類

**5. 產品預覽 Screenshots**
- 橫向滑動
- 2-3 張 preview card（240px × 180px）
- 每張附帶短標（快速生成、編輯內容、匯出結果）
- 一次露出下一張的一部分

**6. 關於這個工具**
- 標題：「關於這個工具」
- 內容：用簡潔段落說明這個 Mini App 做什麼

**7. 這個工具可以幫你**
- 3 個 bullet points
- 例：快速整理資料與想法、自動產生可編輯的初稿、幫你節省重複製作時間

**8. 適合誰使用**
- Chips：學生、創作者、創業者、行銷工作者

**9. 用戶評價摘要**
- 標題：「用戶評價」
- 平均評分 + 評價數
- 最新 2 則評價 preview
- CTA：「查看全部評價」
- **評價狀態（New User）：** 提示「使用過這個 Mini App 後，你就可以留下評價。」

**10. 開發者資訊**
- 標題：「開發者」
- 使用 `<DeveloperInfoCard />` component
- 內容：開發者頭像、名稱、Developer Badge、簡短 bio、已上架產品數
- CTA：查看開發者主頁

**11. 相關 Mini Apps**
- 標題：「你可能也會喜歡」
- 橫向滑動 Mini App cards

### State 2: Used User View

**定義：** 使用者已使用過這個 Mini App

**差異點：**

**主操作區：**
- 主按鈕：「再次開啟」（而不是「開始使用」）

**評價狀態（三種情況）：**
- **State A（未使用）：** 提示「使用過這個 Mini App 後，你就可以留下評價。」
- **State B（已使用未評價）：** 顯示「分享你的使用體驗」+ 「撰寫評價」按鈕
- **State C（已評價）：** 顯示「你已經留下評價」+ 「查看我的評價」按鈕

**Prototype interaction：**
- 點擊「撰寫評價」→ Navigate to：Write Review Screen
- 點擊「查看我的評價」→ Navigate to：My Review State 或 Reviews List Screen
- 點擊「查看全部評價」→ Navigate to：Reviews List Screen

### State 3: Owner / Developer View

**定義：** 開發者查看自己的產品

**重要：** Owner View 不要變成工程後台。它仍然是 App Store 類型的產品詳情頁，只是額外多出產品管理區塊。

**保留一般 Detail 的主要結構：**
- App Header
- 快速指標列 → **改為 Product Status Summary**
- Screenshots
- 關於這個工具
- 這個工具可以幫你
- 適合誰使用
- 用戶評價摘要
- 開發者資訊
- 相關 Mini Apps

**額外內容：**

**Product Status Summary**（取代快速指標列）
簡潔 2×2 grid 顯示：
- 狀態：已上架
- 評價：4.8 / 23 則
- 今日曝光：1,240
- 今日使用：86

注意：這個區塊不要變成表格，不要顯示複雜後台資訊

**Owner Management Card**
- 標題：產品管理
- 內容按鈕：
  - 查看審核狀態（App native）
  - 查看簡化數據（Navigate to Professional Dashboard）
  - 查看評價（Navigate to Reviews List Screen）
  - 購買產品廣告（App native）
  - 編輯產品資訊（Web Redirect Modal）

操作規則：
- 查看審核狀態：App native
- 查看簡化數據：Navigate to Professional Dashboard
- 查看評價：Navigate to Reviews List Screen
- 購買產品廣告：App native
- 編輯產品資訊：Web Redirect Modal

### 實作

```tsx
// src/app/pages/MiniAppDetail.tsx
export function MiniAppDetail({
  isOwner = false,
  hasUsedApp = false,
  hasReviewed = false,
  onBack,
  onUse,
  onFavorite,
  onViewReviews,
  onWriteReview,
  onViewMyReview,
  onShare,
  onMore,
  onViewStatus,
  onViewDashboard,
  onBuyAd,
  onEditProduct,
  onViewDeveloperProfile,
}: MiniAppDetailProps)
```

---

## 6. Developer Info Card Component

### 使用場景
- Mini App Detail 頁面
- Search Results (Creators tab)
- Related Developers section
- Public Profile preview

### 內容
- 開發者頭像 (12px circle)
- 開發者名稱
- Developer Badge
- Badge label (Bell Developer / Verified Builder / Pro Developer)
- 簡短 bio
- 已上架產品數
- CTA：查看開發者資料

### 實作
```tsx
// src/app/components/DeveloperInfoCard.tsx
<DeveloperInfoCard
  name="Kai Studio"
  bio="專注於提升創作者生產力的 AI 工具開發者"
  badge="developer"  // or "verified" or "pro"
  publishedApps={3}
  onViewProfile={() => {}}
/>
```

---

## 7. Review Entry Rules

### 三種狀態

#### State A: 尚未使用過
- **顯示：** 鎖定訊息
- **UI：** Lock icon + "使用過這個 Mini App 後，你就可以留下評價"
- **CTA：** 無

#### State B: 已使用過但尚未評價
- **顯示：** 撰寫評價入口
- **UI：** "分享你的使用體驗"
- **CTA：** 撰寫評價 (黑色按鈕)

#### State C: 已評價過
- **顯示：** 查看我的評價
- **UI：** "你已經留下評價"
- **CTA：** 查看我的評價 (白色邊框按鈕)

### 規則
- 只有使用過的使用者可以評價
- 每個 Mini App 每位使用者只能評價一次
- 完整評價流程 (WriteReview Screen) 會在下一批補充

---

## 8. Web Redirect vs App Native

### Web Only 操作
以下操作跳轉到 Web 版完成：
- 新增上架
- 編輯產品資訊
- 檔案上傳
- 送審
- 進階產品設定

### App Native 操作
以下操作在 App 內完成：
- 瀏覽 Mini App
- 搜尋 Mini App
- 查看 Mini App Detail
- 使用 / 開啟 Mini App
- 收藏 Mini App
- 查看審核狀態
- 查看簡化數據 (Professional Dashboard)
- 查看評價
- 購買產品廣告

### Owner Management Rules
```
查看審核狀態     → App native
查看簡化數據     → App native (Professional Dashboard)
查看評價         → App native
購買產品廣告     → App native
編輯產品資訊     → Web redirect (External Link icon)
```

---

## 9. Bottom Navigation

### Base User Navigation (4 icons)
```
Home | Search | Growth | Profile
```

### Developer Navigation (5 icons)
```
Home | Search | Studio | Growth | Profile
```

### 規則
- Studio icon 只有 Developer Access 才顯示
- Developer 仍然保留 Home、Search、Growth、Profile 的一般使用者能力
- Mini App Detail 可使用 full-page detail style

---

## 10. Mini App Browse Rules

### 所有使用者都可以
- 瀏覽 Mini App
- 搜尋 Mini App
- 查看 Mini App Detail
- 使用 / 開啟 Mini App
- 收藏 Mini App
- 查看開發者資訊
- 查看相關 Mini App

### Developer 額外可見
- Competitors tab in Search
- Studio tab in Bottom Nav
- Owner Management Card (when viewing own products)

### 重要邏輯
- Developer = Base User + Developer Access
- 開發者也是使用者，所以 Developer 也能使用其他人的 Mini App
- 開發者查看自己的產品時，才額外顯示 Owner / Developer Actions

---

## 11. Permission Data Attributes

在設計稿與程式碼中使用 `data-permission` 標註權限：

```tsx
data-permission="all"              // 所有使用者都能看到
data-permission="normal-user-only" // 只有一般使用者看到
data-permission="developer-only"   // 只有開發者看到
```

### 使用範例

```tsx
{/* Base User 功能 */}
<div data-permission="all">
  <MiniAppCard />
</div>

{/* Developer Add-on 功能 */}
<div data-permission="developer-only">
  <button>Competitors</button>
</div>
```

---

## 12. 檔案結構

```
src/app/
├── pages/
│   ├── MiniAppList.tsx           # Mini App 列表頁
│   ├── MiniAppDetail.tsx         # Mini App 詳細頁 (3 states)
│   ├── RankingList.tsx           # 排名列表頁
│   ├── Search.tsx                # 搜尋頁 (含搜尋建議)
│   └── ...
├── components/
│   ├── MiniAppCard.tsx           # Mini App 卡片 (3 variants)
│   ├── DeveloperInfoCard.tsx    # 開發者資訊卡片
│   ├── WebRedirectModal.tsx     # Web 跳轉 Modal
│   └── ...
└── ...
```

---

## 13. Color System

所有頁面使用一致的色彩系統：

```
App 主背景：#FFFFF6
卡片背景：#FFFFFF
主文字：#111111
次文字：#6B6B6B
輔助灰：#A1A1AA
chip / tag 背景：#F4F4EE
邊框線：#E6E6DD
主要 CTA 按鈕：#111111
主要 CTA 按鈕文字：#FFFFF6
```

---

## 14. 設計原則

### ✅ 要做
- 使用 Compact / Featured / Studio 三種卡片變體
- 橫向滑動使用 `overflow-x-auto no-scrollbar`
- 保持高端極簡風格
- 使用 Base User Experience + Developer Add-on 邏輯
- 標註 `data-permission`
- 問題式分類只在 Search 頁使用

### ❌ 不要做
- 不要把 Developer 設計成另一套 App
- 不要在 Home 榜單使用問題式分類
- 不要在 Mini App Detail 顯示複雜工程資訊
- 不要在 App 內完成產品上架流程
- 不要讓未使用過的使用者評價 Mini App

---

## 15. 如果流程不確定

如果遇到任何不確定的流程、權限、資料顯示或頁面跳轉，請：

1. 先提出問題
2. 不要自行假設
3. 標註 `// Question: ...` 或 `<!-- Question: ... -->`
4. 等待明確指示後再實作

---

## Summary

BELL AI Mini App Browsing Flow 的核心原則：

1. **三種卡片變體** - Compact, Featured, Studio
2. **三種 Detail 狀態** - New User, Used User, Owner
3. **問題式分類僅在 Search** - Home 榜單使用產品類別
4. **評價需要先使用** - 保護評價品質
5. **Base User + Developer Add-on** - 不是兩套 App
6. **Web + App 混合** - 上架在 Web，使用在 App

這個架構確保所有使用者都有一致的瀏覽體驗，同時讓開發者擁有額外管理工具。
