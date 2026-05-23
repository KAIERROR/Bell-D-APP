# BELL AI - 架構設計文檔

## 核心概念

**重要：開發者不是另一套獨立 App，而是基礎使用者功能 + 開發者增強功能。**

```
所有開發者本質上都是使用者
開發者帳號 = Base User Experience + Developer Add-on Experience
```

---

## 架構分層

### Layer 1: Base User Experience（所有帳號都有）

所有使用者，包含一般使用者和開發者，都擁有這些基礎功能：

- **Home** - 探索 AI 工具、平台推薦、熱門 App
- **Search** - 搜尋 App、分類、開發者
- **Growth (Usage Tab)** - AI 工具使用紀錄、使用時長
- **Profile (Base)** - 個人帳戶、下載紀錄、付費軟體、設定

### Layer 2: Developer Add-on Experience（開發者額外解鎖）

當 `user.role = 'developer'` 時，額外解鎖：

- **Studio** - 產品工作台（底部導航新增 icon）
- **Professional Dashboard** - 5 個核心數據指標
- **Growth (Developer Tab)** - 開發日誌、技能曲線
- **Profile (Developer Add-on)** - Developer Badge、專業主控版入口

---

## 底部導航

### 一般使用者（4 個 icon）

```
[ Home ]  [ Search ]  [ Growth ]  [ Profile ]
```

### 開發者（5 個 icon）

```
[ Home ]  [ Search ]  [ Studio ]  [ Growth ]  [ Profile ]
```

**重點：**
- Studio icon **僅開發者可見**
- 一般使用者完全不顯示 Studio
- 其他 4 個 icon 所有人都看得到

---

## 頁面架構詳解

### 1. Home - Base User Experience (App Store Style)

**權限：** `data-permission="all"`  
**所有使用者看到相同內容**  
**設計定位：** App Store 風格 + AI 新聞 + 榜單 + 開發者靈感

#### 內容區塊

1. **Hero / 搜尋入口**
   - 標題：Discover what builders are creating with AI.
   - 搜尋入口：搜尋 AI 工具或開發者

2. **AI News / 今日 AI 趨勢** 🆕
   - 顯示 AI 新聞、AI 產品趨勢、開發者值得關注的更新
   - 每張新聞卡片包含：
     - 新聞標題
     - 一句話摘要
     - 類別標籤（Education、Coding、Productivity 等）
     - 開發靈感（💡 開發靈感：針對特定科目的 AI 練習工具）
   - **不是傳統新聞 App，而是跟 AI 產品、創作者靈感、上架方向連在一起**

3. **Editor's Picks / 平台推薦**
   - BELL AI 精選產品
   - App icon + App name + 一句話描述 + 分類標籤

4. **Trending Products / 熱門產品**
   - 今日熱門、本週快速成長、新上架產品
   - 排名 + App icon + App name + 一句話用途
   - 熱度標籤：Trending、Fast Growing、New

5. **Rankings / 榜單** 🆕
   - 使用 Vibe Coding 常見產品類別（不是問題式分類）
   - Tabs: All | Productivity | Coding | Design | Content | Education | Business | Automation | Creator
   - 每個榜單顯示 Top 3 產品
   - 顯示：排名 + App icon + App name + 一句話用途 + 分類標籤

6. **Builder Inspiration / 開發者靈感** 🆕
   - 優秀產品案例：「From idea to product」
   - 非工程背景開發者案例：「非工程背景也能上架」
   - 熱門產品拆解：「成長最快的產品拆解」
   - 每張卡片：標題 + 內容 + CTA

7. **New on BELL / 新上架產品** 🆕
   - 顯示近期新上架產品

8. **CTA（僅一般使用者顯示）**
   - `data-permission="normal-user-only"`
   - 標題：創造屬於你的第一個 AI 產品
   - 副標：不需要工程背景，從一個想法開始，把你的工具上架到 BELL AI。
   - 按鈕：開始建立產品
   - 跳轉 Web 註冊開發者帳號

#### 重要變更

**移除：** 問題式分類（我要做簡報、我要整理資料等）已移到 Search 頁面

**原因：**
- Home 定位是 App Store 首頁：編輯精選、趨勢、榜單、新聞與靈感
- Search 是使用者主動帶著需求找工具的地方，所以使用問題式分類
- Home 榜單使用 Vibe Coding 分類，更符合產品分類邏輯

#### 開發者與一般使用者的差異

- **內容完全相同**
- **唯一差異：一般使用者顯示 CTA，開發者不顯示**

---

### 2. Search - Base User Experience

**權限：** `data-permission="all"`  
**所有使用者看到相同內容**

#### 內容區塊

1. **搜尋框**
   - Placeholder：你想解決什麼問題？

2. **Tabs**
   - All
   - Apps
   - Categories
   - Creators

3. **問題式分類（從 Home 移過來）** 🆕
   - 我要做簡報 - 快速產生專業簡報 - 12 個工具
   - 我要整理資料 - 自動分類與整理 - 8 個工具
   - 我要學英文 - 對話練習與學習 - 15 個工具
   - 我要經營社群 - 文案生成與排程 - 6 個工具
   - 我要做圖片 - 圖片生成與編輯 - 10 個工具
   - 我要寫程式 - 程式碼助手與工具 - 9 個工具
   - 我要管理工作 - 任務管理與協作 - 7 個工具
   - 我要創業 - 商業分析與規劃 - 5 個工具

4. **搜尋結果**
   - App cards
   - Creator cards

#### 為什麼問題式分類在 Search？

- **Search 是使用者主動帶著需求找工具的地方**
- **Home 是 App Store 風格，使用編輯精選、趨勢、榜單**
- **Home 的榜單使用 Vibe Coding 分類（Productivity、Coding、Design 等）**

#### 開發者與一般使用者的差異

- **完全相同，無差異**

---

### 3. Growth - Base + Developer Add-on

**架構：Tab 系統**

```
[ Usage ]  [ Developer ] ← 僅開發者看到第二個 tab
```

#### Tab 1: Usage（所有使用者）

**權限：** `data-permission="all"`

內容：
- 本週 AI 使用摘要
- 最常使用工具
- 使用領域分布
- 使用趨勢圖表
- CTA：下一步，創造自己的 AI 工具（僅一般使用者）

#### Tab 2: Developer（僅開發者）

**權限：** `data-permission="developer-only"`

內容：
- 本週開發紀錄
- 技能曲線（5 個能力維度）
  - 介面設計
  - 產品邏輯
  - 安全意識
  - 資料結構
  - 商業成長
- 最近常見問題
- 修正紀錄
- 分享成長卡

#### 重點

- **一般使用者：只看到 Usage tab**
- **開發者：看到 Usage + Developer 兩個 tabs**
- **開發者仍然可以查看自己的 AI 工具使用紀錄（Usage tab）**

---

### 4. Profile - Base + Developer Add-on

**架構：基礎功能 + 開發者增強**

#### Base Profile（所有使用者）

**權限：** `data-permission="all"`

- 頭像、名稱、簡介
- 個人帳戶
- 下載紀錄
- 付費軟體
- 收藏
- 付費方案
- 設定

#### Developer Add-on（僅開發者額外顯示）

**權限：** `data-permission="developer-only"`

1. **Developer Badge**
   - 顯示「Bell Developer」而非「一般使用者」

2. **已上架產品數**
   - 在名稱下方顯示「已上架產品數：3」

3. **專業主控版入口卡片**
   - 標題：專業主控版
   - 副標：查看產品的核心表現
   - 本週摘要：曝光 +18%、下載 +9%、留存穩定
   - 點擊進入 Professional Dashboard

4. **訂閱狀態**（可選）
   - 額外的選單項目

#### 重點

- **開發者 Profile 保留所有基礎功能**
- **不是變成純開發者後台**
- **開發者仍然可以查看下載紀錄、付費軟體、收藏等**

---

### 5. Studio - Developer Add-on Only

**權限：** `data-permission="developer-only"`  
**僅開發者可見**

#### 可見規則

```typescript
// Bottom Navigation
const navItems = userRole === 'developer' 
  ? [Home, Search, Studio, Growth, Profile]  // 5 icons
  : [Home, Search, Growth, Profile];          // 4 icons
```

#### 內容區塊

1. **快速摘要卡片**
   - 我的產品：3
   - 審核中：1
   - 需修正：1
   - 廣告活動：1

2. **我的產品列表**
   - App icon + 產品名稱
   - 狀態 badge（已上架 / 審核中 / 需修改 / 已下架）
   - 今日曝光、今日下載

3. **待處理事項**
   - 你有 1 個產品需要修正
   - 你有 2 個產品正在審核
   - 你有 1 個廣告活動進行中

4. **快速操作**
   - **新增上架** → 跳轉 Web（顯示 Modal）
   - **購買產品曝光** → 跳轉 Web（顯示 Modal）

#### 白話提示範例

```
❌ 不要：Security validation failed
✅ 改成：需要修正安全設定

❌ 不要：Database rule violation
✅ 改成：資料權限設定有風險

❌ 不要：Payment webhook mismatch
✅ 改成：金流回傳設定不一致
```

---

### 6. Professional Dashboard - Developer Add-on Only

**權限：** `data-permission="developer-only"`  
**從 Profile 進入**

#### 設計原則

- App 端只顯示 5 個核心指標
- 不顯示複雜數據、工程 log、token cost
- 進階數據跳轉 Web Dashboard

#### 內容區塊

1. **產品選擇 dropdown**
   - 選擇要查看的產品

2. **本週摘要**
   - 你的產品本週表現
   - 曝光 +18%、下載 +9%、留存穩定

3. **五個核心指標（白話說明）**

| 指標 | 白話說明 |
|-----|---------|
| 曝光 | 有多少人看到你的產品 |
| 點擊 | 有多少人點進來 |
| 下載/使用 | 有多少人開始使用 |
| 轉化率 | 看到後有多少人行動 |
| 留存 | 使用者會不會回來 |

4. **建議下一步**
   - 簡短文字建議
   - CTA：查看 Web 版完整分析

5. **Web Dashboard CTA**
   - 標題：需要更完整的分析？
   - 副標：進階數據、漏斗分析、營收數據與技術細節請前往 Web Dashboard
   - 按鈕：前往 Web Dashboard

---

### 7. Ad Campaign Setup - Developer Add-on Only (App Native)

**權限：** `data-permission="developer-only"`  
**App Native：** `data-app-native="true"`  
**從 Studio 進入**

#### 設計原則

- **直接在 App 內完成，不跳轉 Web**
- 簡易 3 步驟流程
- 白話、快速、低門檻
- 目標使用者是非工程背景開發者
- 不能像 Meta Ads Manager 那樣複雜

#### 3 步驟流程

**Step 1: 選擇推廣目標**

標題：你想達成什麼？

選項：
- 增加曝光 - 讓更多人看到你的產品
- 增加下載 - 吸引使用者開始使用
- 推廣新版本 - 告訴現有使用者新功能
- 提高付費轉換 - 推廣付費方案或功能

**Step 2: 選擇預算**

標題：設定每日預算

選項：
- NT$100 / 天 - 適合初次測試
- NT$300 / 天 - 穩定曝光
- NT$500 / 天 - 快速成長
- 自訂金額 - 設定你的預算（最低 NT$50）

**Step 3: 選擇受眾**

標題：推薦給誰？

選項：
- 讓 BELL AI 自動推薦 - 根據產品特性智慧推薦
- 學生 - 在學學生族群
- 創業者 - 新創團隊與創業者
- 設計師 - UI/UX 與視覺設計師
- 行銷工作者 - 行銷企劃與社群經營
- 開發者 - 軟體工程師與技術人員

**Step 4: 確認投放**

標題：確認廣告投放

顯示摘要：
- 推廣產品
- 推廣目標
- 每日預算
- 目標受眾

預估表現：
- 每日曝光（根據預算）
- 每日點擊（根據預算）
- 投放期間：持續投放至手動停止

注意事項：
- 廣告將在確認後立即開始投放
- 每日預算用完後會自動暫停，隔日繼續
- 你可以隨時在 Studio 中暫停或調整廣告

主要按鈕：
- **開始投放**

#### 完成後

- 返回 Studio
- 顯示「廣告已成功設定」提示
- 在「進行中的廣告」區塊顯示新廣告

---

## App vs Web 功能分界

### 重要規則

**Product Publishing（產品上架）= Web Only**
- ❌ App 端不處理產品上架流程
- ✅ 跳轉 Web 完成

**Ad Campaign Setup（廣告投放）= App Native**
- ✅ App 端可直接完成
- ❌ 不跳轉 Web

**Advanced Analytics（進階數據）= Web Dashboard**
- ❌ App 端不顯示複雜數據
- ✅ 跳轉 Web Dashboard

---

### App Native（App 內完成）

| 功能 | 位置 | 說明 | 標記 |
|-----|------|------|------|
| 廣告投放設定 | Studio → 購買產品廣告 | 3 步驟簡易流程 | `data-app-native="true"` |
| 查看審核狀態 | Studio → 查看審核狀態 | 顯示審核進度 | `data-app-native="true"` |
| 產品狀態管理 | Studio → 我的產品列表 | 查看產品狀態 | `data-app-native="true"` |
| 廣告活動管理 | Studio → 進行中的廣告 | 查看廣告表現 | `data-app-native="true"` |
| 核心數據查看 | Professional Dashboard | 5 個核心指標 | `data-app-native="true"` |

---

### Web Redirect（跳轉 Web）

| 操作 | 觸發位置 | 身份 | Action | 標記 |
|-----|---------|------|--------|------|
| 註冊開發者 | Home / Growth / Profile CTA | 一般使用者 | `become-developer` | `data-web-action` |
| 新增上架 | Studio → 新增上架 | 開發者 | `upload` | `data-web-action="upload"` |
| 產品資訊編輯 | 產品詳情頁 | 開發者 | `edit-product` | `data-web-action` |
| 完整分析 | Professional Dashboard | 開發者 | `analytics` | `data-web-action` |
| Web Dashboard | Professional Dashboard | 開發者 | `dashboard` | `data-web-action` |

---

### 功能清單

#### Web Only（僅 Web 處理）

❌ 產品上架流程  
❌ 檔案上傳  
❌ 產品資訊填寫  
❌ 送審  
❌ 產品進階設定  
❌ 複雜數據分析  
❌ 工程 log  
❌ Cohort analysis  
❌ Token cost  
❌ Crash log  

#### App Native（App 內完成）

✅ 廣告投放設定（3 步驟）  
✅ 廣告活動管理  
✅ 查看審核狀態  
✅ 產品狀態查看  
✅ 簡化數據查看  
✅ 成長紀錄  
✅ 技能曲線  
✅ 使用紀錄  

---

## 權限標記系統

### Data Attributes

所有元件都使用 `data-permission` 屬性標記權限：

```html
<!-- 所有使用者可見 -->
<div data-permission="all">
  <Home />
</div>

<!-- 僅一般使用者可見 -->
<div data-permission="normal-user-only">
  <CTACard title="創造屬於你的第一個 AI 產品" />
</div>

<!-- 僅開發者可見 -->
<div data-permission="developer-only">
  <Studio />
</div>

<!-- Web 操作標記 -->
<button data-web-action="upload">新增上架</button>
```

---

## 元件架構

### 頁面元件分類

#### Base User Experience（所有使用者）

| 元件 | 路徑 | 說明 |
|-----|------|------|
| `Home` | `pages/Home.tsx` | 所有使用者看到相同內容 |
| `Search` | `pages/Search.tsx` | 所有使用者看到相同內容 |
| `Growth (UsageTab)` | `pages/Growth.tsx` | Tab 1: 所有使用者都有 |
| `Profile (Base)` | `pages/Profile.tsx` | 基礎功能所有人都有 |

#### Developer Add-on（僅開發者）

| 元件 | 路徑 | 說明 | App/Web |
|-----|------|------|---------|
| `Studio` | `pages/Studio.tsx` | 僅開發者，底部導航額外 icon | App Native |
| `ProfessionalDashboard` | `pages/ProfessionalDashboard.tsx` | 僅開發者，從 Profile 進入 | App Native |
| `AdCampaignSetup` | `pages/AdCampaignSetup.tsx` | 僅開發者，從 Studio 進入 | **App Native** |
| `Growth (DeveloperTab)` | `pages/Growth.tsx` | Tab 2: 僅開發者看到 | App Native |
| `Profile (Developer Add-on)` | `pages/Profile.tsx` | 額外的 Badge 和入口 | App Native |

### 核心 UI 元件

| 元件 | 用途 |
|-----|------|
| `BottomNav` | 根據 userRole 顯示 4 或 5 個 icon |
| `AppCard` | AI 工具卡片 |
| `StatusBadge` | 狀態徽章（已上架/審核中/Developer等） |
| `MetricCard` | 數據指標卡片 |
| `CTACard` | 行動呼籲卡片 |
| `WebRedirectModal` | Web 跳轉提示 Modal |

---

## 狀態管理

### 主要 State

```typescript
const [userRole, setUserRole] = useState<'normal' | 'developer'>('normal');
const [currentPage, setCurrentPage] = useState<Page>('home');
const [webRedirectAction, setWebRedirectAction] = useState<string | null>(null);
```

### 頁面路由邏輯

```typescript
const renderPage = () => {
  switch (currentPage) {
    case 'home':
      // Home is shared by all users
      return <Home userRole={userRole} ... />;
      
    case 'search':
      // Search is shared by all users
      return <Search userRole={userRole} />;
      
    case 'studio':
      // Studio is developer-only add-on
      return userRole === 'developer' ? <Studio /> : <AccessDenied />;
      
    case 'growth':
      // Growth has tabs: Usage (all) + Developer (developer-only)
      return <Growth userRole={userRole} ... />;
      
    case 'profile':
      // Profile: base features (all) + developer add-ons
      return <Profile userRole={userRole} ... />;
      
    case 'dashboard':
      // Professional Dashboard is developer-only add-on
      return userRole === 'developer' ? <ProfessionalDashboard /> : <AccessDenied />;
  }
};
```

---

## 設計原則

### App 端設計原則

1. **簡潔、清楚、白話**
2. **非工程背景開發者也能理解**
3. **複雜操作都跳 Web**
4. **App 只做狀態查看、簡化數據、成長紀錄與入口**
5. **開發者保留所有使用者基礎功能**

### 不要設計成工程後台

❌ 不要像 Firebase Console  
❌ 不要像 Vercel Dashboard  
❌ 不要像 App Store Connect  

✅ 要像 IG 專業帳號（使用者功能 + 創作者工具）  
✅ 要像極簡版 Analytics（核心指標 + 跳轉詳細版）  

---

## 身份切換測試場景

### 場景 1：一般使用者體驗

1. 以一般使用者身份登入
2. 確認底部導航只有 4 個 icon
3. 確認無法看到 Studio icon
4. 進入 Growth → 只看到 Usage tab
5. 進入 Profile → 看到「一般使用者」badge
6. 看到多處 CTA：創造屬於你的第一個 AI 產品

### 場景 2：開發者體驗

1. 以開發者身份登入
2. 確認底部導航有 5 個 icon
3. 確認 Studio icon 出現
4. 進入 Growth → 看到 Usage + Developer 兩個 tabs
5. 進入 Profile → 看到「Bell Developer」badge
6. 進入 Profile → 看到專業主控版入口
7. 不顯示 CTA
8. **仍然可以查看下載紀錄、付費軟體、收藏等基礎功能**

### 場景 3：開發者仍保有使用者功能

1. 以開發者身份登入
2. 進入 Growth → 切換到 Usage tab
3. 確認可以看到自己的 AI 工具使用紀錄
4. 進入 Profile → 確認可以查看下載紀錄
5. 進入 Search → 確認可以搜尋和使用 AI 工具
6. **驗證：開發者不是失去使用者功能，而是增強**

---

## 權限檢查清單

### Base User Experience ✅

- [x] Home 所有使用者看到相同內容
- [x] Search 所有使用者看到相同內容
- [x] Growth (Usage tab) 所有使用者都有
- [x] Profile 基礎功能所有使用者都有

### Developer Add-on ✅

- [x] Studio icon 僅開發者顯示在底部導航
- [x] Studio 頁面僅開發者可進入
- [x] Growth (Developer tab) 僅開發者可見
- [x] Profile 開發者額外顯示 Badge 和專業主控版入口
- [x] Professional Dashboard 僅開發者可進入

### Web 跳轉 ✅

- [x] 註冊開發者 → Web
- [x] 新增上架 → Web
- [x] 購買廣告 → Web
- [x] 完整分析 → Web Dashboard
- [x] 所有跳轉顯示 WebRedirectModal

---

## 專案結構

```
src/app/
├── components/
│   ├── BottomNav.tsx          # 根據 userRole 切換 4/5 icons
│   ├── AppCard.tsx
│   ├── StatusBadge.tsx
│   ├── MetricCard.tsx
│   ├── CTACard.tsx
│   └── WebRedirectModal.tsx
│
├── pages/
│   ├── Home.tsx               # Base - 所有使用者共用
│   ├── Search.tsx             # Base - 所有使用者共用
│   ├── Growth.tsx             # Base + Add-on (Tabs)
│   ├── Profile.tsx            # Base + Add-on
│   ├── Studio.tsx             # Add-on only - 僅開發者
│   ├── ProfessionalDashboard.tsx  # Add-on only - 僅開發者
│   └── AdCampaignSetup.tsx    # Add-on only - 僅開發者 (App Native)
│
└── App.tsx                    # 主路由
```

---

## 總結

### 核心架構邏輯

```
BELL AI = Base User Experience + Developer Add-on

所有開發者都是使用者
開發者 ≠ 另一個 App
開發者 = 使用者 + 額外解鎖功能
```

### 關鍵設計決策

1. **Home / Search 完全共用**，不分身份
2. **Growth 使用 Tab 架構**，開發者多一個 tab
3. **Profile 保留所有基礎功能**，開發者額外增強
4. **Studio / Professional Dashboard 純開發者功能**
5. **底部導航根據身份顯示 4 或 5 個 icon**

### 工程師快速理解

- `data-permission="all"` → 所有使用者
- `data-permission="normal-user-only"` → 僅一般使用者（通常是 CTA）
- `data-permission="developer-only"` → 僅開發者（Studio、Dashboard、Developer tab）

所有權限規則都清楚標註，方便快速識別。
