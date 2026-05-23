# BELL AI - 高品質架構設計原型

## 專案概覽

這是 BELL AI mobile app 的完整架構設計原型。

**核心概念：開發者 = 使用者 + 增強功能**

```
所有開發者本質上都是使用者
開發者帳號 = Base User Experience + Developer Add-on Experience
```

**重要：** 開發者不是另一套獨立 App，而是在同一個 App 中額外解鎖進階功能。

---

## 架構分層

### Base User Experience（所有帳號都有）

- **Home** - 探索 AI 工具、平台推薦、熱門 App
- **Search** - 搜尋 App、分類、開發者  
- **Growth (Usage Tab)** - AI 工具使用紀錄、使用時長
- **Profile (Base)** - 個人帳戶、下載紀錄、付費軟體、設定

### Developer Add-on Experience（開發者額外解鎖）

- **Studio** - 產品工作台（底部導航新增 icon）
- **Professional Dashboard** - 5 個核心數據指標
- **Growth (Developer Tab)** - 開發日誌、技能曲線  
- **Profile (Developer Add-on)** - Developer Badge、專業主控版入口

---

## 快速開始

### 查看應用

直接在預覽窗口中查看應用。

### 切換身份

點擊右上角的「切換到開發者」或「切換到一般使用者」按鈕來體驗不同身份的介面。

**重要提示：** 切換到開發者後，請注意觀察：
1. 底部導航從 4 個變成 5 個 icon（新增 Studio）
2. Growth 頁面出現第二個 tab（Developer）
3. Profile 頁面顯示 Developer Badge 和專業主控版入口
4. **但所有基礎功能都保留**（下載紀錄、收藏、設定等）

---

## 底部導航差異

### 一般使用者（4 個 icon）

```
[ Home ]  [ Search ]  [ Growth ]  [ Profile ]
```

### 開發者（5 個 icon）

```
[ Home ]  [ Search ]  [ Studio ]  [ Growth ]  [ Profile ]
                        ↑ 額外解鎖
```

---

## 核心頁面說明

### 1. Home - Base User Experience (App Store Style)

**權限：** 所有使用者  
**設計定位：** App Store 風格首頁

**內容區塊：**

1. **Hero / 搜尋入口**
   - 標題：Discover what builders are creating with AI.
   - 搜尋入口

2. **AI News / 今日 AI 趨勢** 🆕
   - AI 新聞、產品趨勢、開發靈感
   - 每張卡片含：標題、摘要、類別標籤、開發靈感

3. **Editor's Picks / 平台推薦**
   - BELL AI 精選產品

4. **Trending Products / 熱門產品**
   - 熱門、快速成長、新上架產品
   - 顯示排名、熱度標籤

5. **Rankings / 榜單** 🆕
   - 使用 Vibe Coding 分類（Productivity、Coding、Design、Content、Education、Business、Automation、Creator）
   - 每個分類顯示 Top 3 產品

6. **Builder Inspiration / 開發者靈感** 🆕
   - 優秀產品案例
   - 非工程背景開發者案例
   - 成長最快產品拆解

7. **New on BELL / 新上架產品** 🆕
   - 近期新上架產品

8. **CTA**（僅一般使用者）
   - 創造屬於你的第一個 AI 產品

**重要：** 問題式分類（我要做簡報、我要整理資料等）已移到 Search 頁面

### 2. Search - Base User Experience

**權限：** 所有使用者  
**內容：** 搜尋 App、問題式分類、創作者

**Tabs：** All | Apps | Categories | Creators

**問題式分類（從 Home 移過來）：** 🆕
- 我要做簡報
- 我要整理資料
- 我要學英文
- 我要經營社群
- 我要做圖片
- 我要寫程式
- 我要管理工作
- 我要創業

**重點：** Search 是使用者主動帶著需求找工具的地方，所以使用問題式分類

**差異：** 完全相同，無差異

### 3. Growth - Base + Developer Add-on

**架構：** Tab 系統

```
[ Usage ]  [ Developer ] ← 僅開發者看到第二個 tab
```

#### Usage Tab（所有使用者）
- 本週 AI 使用摘要
- 最常使用工具
- 使用領域分布
- 使用趨勢圖表

#### Developer Tab（僅開發者）
- 本週開發紀錄
- 技能曲線
- 最近常見問題
- 修正紀錄
- 分享成長卡

**重點：開發者仍然可以查看自己的 AI 工具使用紀錄（Usage tab）**

### 4. Profile - Base + Developer Add-on

**所有使用者都有的基礎功能：**
- 個人帳戶
- 下載紀錄
- 付費軟體
- 收藏
- 付費方案
- 設定

**開發者額外解鎖：**
- Developer Badge
- 專業主控版入口
- 已上架產品數顯示
- 訂閱狀態

**重點：開發者 Profile 保留所有基礎功能，不是變成純開發者後台**

### 5. Studio - Developer Add-on Only

**權限：** 僅開發者  
**底部導航：** 僅開發者看到 Studio icon

**內容：**
- 我的產品列表
- 產品狀態（已上架/審核中/需修改）
- 待處理事項
- 快速操作（新增上架、購買曝光）

**重點：App 內不做產品上架流程，點擊「新增上架」跳轉 Web 版**

### 6. Professional Dashboard - Developer Add-on Only

**權限：** 僅開發者  
**進入方式：** 從 Profile 進入

**內容：**
- 5 個核心指標（白話說明）
  - 曝光：有多少人看到
  - 點擊：有多少人點進來
  - 下載/使用：有多少人開始使用
  - 轉化率：看到後有多少人行動
  - 留存：使用者會不會回來
- 本週摘要
- 建議下一步
- 跳轉 Web Dashboard（進階數據）

### 7. Ad Campaign Setup - Developer Add-on Only (App Native)

**權限：** 僅開發者  
**進入方式：** 從 Studio 進入  
**App Native：** ✅ 直接在 App 內完成

**3 步驟流程：**

1. **選擇推廣目標**
   - 增加曝光
   - 增加下載
   - 推廣新版本
   - 提高付費轉換

2. **選擇預算**
   - NT$100 / 天
   - NT$300 / 天
   - NT$500 / 天
   - 自訂金額

3. **選擇受眾**
   - 讓 BELL AI 自動推薦
   - 學生、創業者、設計師、行銷工作者、開發者

**確認投放：**
- 顯示摘要
- 預估表現（每日曝光、每日點擊）
- 開始投放按鈕

**重點：** 簡易、白話、快速，適合非工程背景開發者

---

## App vs Web 功能分界

### 重要規則

**Product Publishing（產品上架）= Web Only**
- 新增上架、檔案上傳、產品資訊填寫、送審、產品進階設定
- ❌ App 端不處理
- ✅ 跳轉 Web 完成

**Ad Campaign Setup（廣告投放）= App Native**
- 廣告投放設定、廣告活動管理
- ✅ App 端可直接完成（3 步驟簡易流程）
- ❌ 不跳轉 Web

**Advanced Analytics（進階數據）= Web Dashboard**
- 複雜數據分析、漏斗分析、工程 log
- ❌ App 端不顯示
- ✅ 跳轉 Web Dashboard

---

### App Native（App 內完成）

| 功能 | 位置 | 說明 |
|-----|------|------|
| 廣告投放設定 | Studio → 購買產品廣告 | 3 步驟簡易流程 |
| 查看審核狀態 | Studio → 查看審核狀態 | 顯示審核進度 |
| 產品狀態管理 | Studio → 我的產品列表 | 查看產品狀態 |
| 廣告活動管理 | Studio → 進行中的廣告 | 查看廣告表現 |
| 核心數據查看 | Professional Dashboard | 5 個核心指標 |

---

### Web Redirect（跳轉 Web）

| 操作 | 觸發位置 | 身份 |
|-----|---------|------|
| 註冊開發者 | 各頁面 CTA | 一般使用者 |
| 新增上架 | Studio → 新增上架 | 開發者 |
| 產品資訊編輯 | 產品詳情頁 | 開發者 |
| 完整分析 | Professional Dashboard | 開發者 |
| Web Dashboard | Professional Dashboard | 開發者 |

---

## 專案結構

```
src/app/
├── components/           # 核心 UI 元件
│   ├── BottomNav.tsx     # 根據 userRole 顯示 4/5 icons
│   ├── AppCard.tsx
│   ├── StatusBadge.tsx
│   ├── MetricCard.tsx
│   ├── CTACard.tsx
│   └── WebRedirectModal.tsx
│
├── pages/                # 頁面元件
│   ├── Home.tsx          # Base - 所有使用者共用
│   ├── Search.tsx        # Base - 所有使用者共用
│   ├── Growth.tsx        # Base + Add-on (Tabs)
│   ├── Profile.tsx       # Base + Add-on
│   ├── Studio.tsx        # Add-on only - 僅開發者
│   ├── ProfessionalDashboard.tsx  # Add-on only - 僅開發者
│   └── AdCampaignSetup.tsx    # Add-on only - 僅開發者 (App Native)
│
└── App.tsx               # 主路由
```

---

## 權限標記

所有元件都使用 `data-permission` 屬性標記權限：

```html
<!-- 所有使用者可見 -->
<div data-permission="all">
  <Home />
</div>

<!-- 僅一般使用者可見（通常是 CTA） -->
<div data-permission="normal-user-only">
  <CTACard title="創造屬於你的第一個 AI 產品" />
</div>

<!-- 僅開發者可見 -->
<div data-permission="developer-only">
  <Studio />
</div>
```

---

## 設計原則

### 核心設計思維

**開發者 ≠ 另一個 App**

```
✅ 正確：開發者 = 使用者 + 增強功能
❌ 錯誤：開發者和使用者是兩套獨立介面
```

### App 端設計原則

1. 簡潔、清楚、白話
2. 非工程背景開發者也能理解
3. 複雜操作都跳 Web
4. App 只做狀態查看、簡化數據、成長紀錄與入口
5. **開發者保留所有使用者基礎功能**

### 不要設計成工程後台

❌ 不要像 Firebase Console  
❌ 不要像 Vercel Dashboard  
❌ 不要像 App Store Connect  

✅ 要像 IG 專業帳號（使用者功能 + 創作者工具）  
✅ 要像極簡版 Analytics（核心指標 + 跳轉詳細版）  

---

## 測試場景

### 場景 1：一般使用者體驗

1. 切換到一般使用者身份
2. 確認底部導航只有 4 個 icon
3. 確認無法看到 Studio icon
4. 進入 Growth → 只看到 Usage tab
5. 進入 Profile → 看到「一般使用者」badge
6. 看到多處 CTA：創造屬於你的第一個 AI 產品

### 場景 2：開發者體驗

1. 切換到開發者身份
2. 確認底部導航變成 5 個 icon
3. 確認 Studio icon 出現
4. 進入 Growth → 看到 Usage + Developer 兩個 tabs
5. 進入 Profile → 看到「Bell Developer」badge
6. 進入 Profile → 看到專業主控版入口
7. 不顯示 CTA

### 場景 3：開發者仍保有使用者功能 ⭐

1. 以開發者身份登入
2. 進入 Growth → 切換到 Usage tab
3. **確認可以看到自己的 AI 工具使用紀錄**
4. 進入 Profile → **確認可以查看下載紀錄**
5. 進入 Search → **確認可以搜尋和使用 AI 工具**
6. **驗證：開發者不是失去使用者功能，而是增強**

---

## 品牌色彩

```css
--bell-black: #111111;   /* 主色 */
--bell-ivory: #F5F3EF;   /* 背景色 */
--bell-gray: #A1A1AA;    /* 次要文字 */
--bell-white: #FFFFFF;   /* 卡片背景 */
```

**設計風格：**
- 高端極簡
- 黑白灰為主
- Apple / OpenAI / Linear 風格
- 適合非工程背景使用者

---

## 技術棧

- **框架：** React 18.3.1
- **樣式：** Tailwind CSS v4
- **圖表：** Recharts
- **圖標：** Lucide React
- **狀態管理：** React useState
- **類型：** TypeScript

---

## 架構文檔

完整的架構設計和實現細節請查看：

📄 **[ARCHITECTURE.md](./ARCHITECTURE.md)**

包含：
- 核心概念（Base + Add-on）
- 架構分層詳解
- 頁面內容差異
- Web 跳轉規則
- 權限標記系統
- 設計原則
- 測試場景

---

## 核心概念總結

### 關鍵設計決策

```
1. Home / Search 完全共用，不分身份
2. Growth 使用 Tab 架構，開發者多一個 tab
3. Profile 保留所有基礎功能，開發者額外增強
4. Studio / Professional Dashboard 純開發者功能
5. 底部導航根據身份顯示 4 或 5 個 icon
```

### 工程師快速理解

```typescript
// 權限檢查
data-permission="all"              // 所有使用者
data-permission="normal-user-only" // 僅一般使用者（CTA）
data-permission="developer-only"   // 僅開發者（Studio、Dashboard）

// 底部導航
userRole === 'normal'    → 4 icons
userRole === 'developer' → 5 icons（多 Studio）

// 頁面邏輯
Home:     所有人看相同內容
Search:   所有人看相同內容
Growth:   所有人有 Usage tab，開發者多 Developer tab
Profile:  所有人有基礎功能，開發者多 Badge 和專業主控版入口
Studio:   僅開發者
Dashboard: 僅開發者
```

---

## 下一步

### 階段 2：真實數據
- 連接後端 API
- 真實的產品列表
- 真實的數據指標
- 使用者認證

### 階段 3：進階功能
- 產品詳情頁
- 審核狀態流程
- 通知系統
- 搜尋功能實現

### 階段 4：Web 整合
- Web Dashboard 整合
- 上架流程 Web 版
- 帳號升級流程
- Deep Link

---

**© 2026 BELL AI - AI 時代的產品探索、上架與成長平台**

**核心理念：開發者 = 使用者 + 增強功能**
#   B e l l - D - A P P  
 