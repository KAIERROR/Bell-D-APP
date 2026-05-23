# BELL AI App - Core Modules Summary

## Overview

已完成 6 個核心模組的完整實作，保持 **Base User Experience + Developer Add-on** 架構。

## 核心原則

1. **單一 App 架構**：開發者 = 一般使用者 + 額外功能
2. **保留所有基礎功能**：開發者帳號仍保留探索、使用、收藏等一般使用者功能
3. **簡潔直觀**：適合非工程背景使用者
4. **控制資訊密度**：避免複雜後台，只顯示必要資訊
5. **App vs Web 分工**：複雜操作跳轉 Web，簡單操作在 App 內完成

---

## 1. Login / Signup / Logout

### 新增檔案

- `src/app/pages/Welcome.tsx` - 歡迎頁面
- `src/app/pages/Login.tsx` - 登入頁面
- `src/app/pages/Signup.tsx` - 註冊頁面
- `src/app/pages/Onboarding.tsx` - 新使用者引導流程
- `src/app/components/LogoutModal.tsx` - 登出確認彈窗

### 功能說明

#### Welcome Screen
- BELL AI Logo + 品牌定位
- 主要登入方式：Google, Apple, Email
- 次要入口：登入連結

#### Login Screen
- Email + Password 登入
- 第三方登入：Google, Apple
- 忘記密碼功能
- **注意**：不區分一般使用者或開發者，登入後依帳號權限顯示功能

#### Signup Screen
- Email + Password + Display name
- 第三方註冊：Google, Apple
- 註冊後進入 Onboarding

#### Onboarding Flow (3 steps)
1. **Choose interests** - 選擇興趣領域
2. **Set up profile** - 設定個人資料（頭像、名稱、Bio）
3. **Start exploring** - 完成引導

#### Logout
- 位置：Profile 頁面底部（低視覺權重）
- 點擊後顯示確認 modal
- 更新：已整合到 `Profile.tsx`

---

## 2. Personal Public Profile

### 新增檔案

- `src/app/pages/PublicProfile.tsx` - 個人公開主頁

### 功能說明

**注意區分**：
- **Profile / 我的**：帳戶管理頁（私密）
- **Personal Public Profile**：對外展示的個人主頁（公開）

#### 一般使用者 Public Profile
- Profile Header：頭像、名稱、Bio、AI Explorer Badge
- Stats：Used Apps、Favorites、Reviews
- Public Collections：收藏清單
- Reviews：公開評價

#### 開發者 Public Profile
開發者 = 一般使用者 + 開發者展示

額外顯示：
- Developer Badge
- Developer Stats：Published Apps、Total Users、Rating
- Published Mini Apps：已上架產品列表
- Featured Developer Log：精選開發日誌
- Skill Snapshot：技能快照（介面設計、產品邏輯、安全意識等）

**不顯示**：
- 完整後台數據
- 工程細節
- 管理功能

---

## 3. Mini App List

### 新增檔案

- `src/app/components/MiniAppCard.tsx` - Mini App 卡片元件
- `src/app/pages/MiniAppList.tsx` - Mini App 列表頁

### 功能說明

#### MiniAppCard Component

**兩種變體**：

1. **User 版**（一般使用者）
   - App icon、名稱、描述
   - 開發者名稱
   - 分類 tag、Rating、使用人數
   - 收藏 icon、查看按鈕

2. **Studio 版**（開發者管理）
   - App icon、名稱、狀態 badge
   - 今日曝光、今日下載、評價數
   - 查看狀態、管理按鈕

#### MiniAppList Page

使用場景：
- Search 搜尋結果
- 使用者收藏
- 使用者下載紀錄
- 開發者公開主頁的已上架產品
- Studio 我的產品

功能：
- Filter chips：All, Productivity, Coding, Design, Content, Education, Business, Automation, Creator
- Sort options：熱門、最新、評分最高、快速成長
- Mini App cards

---

## 4. Mini App Detail

### 新增檔案

- `src/app/pages/MiniAppDetail.tsx` - Mini App 詳細資訊頁

### 功能說明

#### 一般使用者視角

1. **Header**
   - App icon、名稱、描述
   - 開發者名稱、Badge
   - 分類、Rating、使用人數

2. **Main CTA**
   - 使用 / 開啟
   - 收藏

3. **Product Summary**
   - 這個工具可以幫你（3 bullet points）

4. **Suitable For**
   - 適合誰使用（chips）

5. **Screenshots Preview**
   - 2-3 張橫向滑動預覽圖

6. **Reviews Summary**
   - 平均評分、評價數
   - 最新評價 2-3 則
   - 撰寫評價 CTA

7. **Developer Info Card**
   - 開發者頭像、名稱、Badge
   - 查看開發者主頁

8. **Related Mini Apps**
   - 相關產品卡片

#### 開發者查看自己產品視角

額外顯示管理入口：
- 查看審核狀態
- 查看簡化數據
- 查看評價
- 購買產品廣告（App native）
- 編輯產品資訊（跳轉 Web）

---

## 5. User Reviews

### 新增檔案

- `src/app/pages/WriteReview.tsx` - 撰寫評價頁面
- `src/app/pages/ReviewsList.tsx` - 評價列表頁面
- `src/app/components/DeveloperReplyModal.tsx` - 開發者回覆彈窗

### 核心規則

1. **只有實際使用過某個 Mini App 的帳號才能評價**
2. **每個帳號對同一個 Mini App 最多只能留言一次**
3. **每個帳號對同一個 Mini App 最多只能打星一次**
4. **開發者可以回覆評價**
5. **評價在 Studio 中預設收納，點擊後才展開**

### 功能說明

#### WriteReview Screen

狀態處理：
- 未使用過：顯示鎖定訊息
- 已評價過：顯示已評價訊息
- 可評價：顯示評價表單

評價表單：
- 星等選擇 1-5
- 留言輸入框（optional）
- 快速標籤 chips：好用、介面清楚、很省時間、功能穩定、功能不穩、不符合期待

#### ReviewsList Screen

功能：
- 平均評分、評價總數
- Filter：最新、評分最高、評分最低
- Review cards：
  - 使用者頭像、名稱、星等
  - 留言
  - 標籤
  - Verified user badge
  - 開發者回覆（如果有）

#### DeveloperReplyModal

- 顯示原始評價
- 回覆輸入框
- 提交回覆按鈕

**注意**：
- 開發者只能回覆自己產品的評價
- 回覆區要簡潔
- 不需要做複雜客服系統

---

## 6. Developer Log

### 新增檔案

- `src/app/pages/DeveloperLog.tsx` - 開發日誌列表
- `src/app/pages/DeveloperLogDetail.tsx` - 開發日誌詳情
- `src/app/pages/ShareGrowthCard.tsx` - 分享成長卡

### 功能說明

**重要**：Developer Log 不是工程 log，而是**開發者成長履歷**

#### DeveloperLog (List)

位置：
- Growth → Developer tab
- 或從 Studio 某個產品進入

Filter chips：
- All
- Review（審核相關）
- Fix（修正相關）
- Security（安全相關）
- Growth（成長相關）
- Ads（廣告相關）

Log cards 內容：
- 日期
- 產品名稱
- 事件類型 badge
- 事件摘要
- 狀態

事件類型範例：
1. **Review**：產品送審、審核通過、需要修正
2. **Fix**：修正登入權限、更新產品描述、優化資料讀取規則
3. **Security**：需要修正安全設定、資料權限設定有風險、金流回傳設定不一致
4. **Growth**：曝光突破 1,000、下載成長 20%、評價達到 50 則
5. **Ads**：廣告投放開始、廣告投放結束、廣告達成預估曝光

#### DeveloperLogDetail

顯示內容：
- 事件標題
- 產品名稱
- 發生時間
- 事件類型
- 狀態
- 問題摘要 / 成長摘要
- BELL AI 建議
- AI Prompt（可複製）

操作按鈕：
- 複製給開發 AI 的 Prompt
- 前往 Web 版修正

**注意**：
- 修正本身仍然在 Web 或開發工具完成
- App 只顯示狀態、摘要、建議與提示

#### ShareGrowthCard

用途：
開發者可以把自己的開發紀錄分享到 IG / Threads / LinkedIn

卡片內容：
- BELL AI Logo
- 開發者名稱
- 本週開發摘要：修正問題數、完成審核數、更新版本數
- 技能成長：安全意識 +%、產品邏輯 +%
- Share CTA

視覺：
- 極簡黑白灰
- 適合社群分享
- 不要塞太多數字

---

## 檔案結構總覽

```
src/app/
├── pages/
│   ├── Welcome.tsx                   # 歡迎頁面
│   ├── Login.tsx                     # 登入頁面
│   ├── Signup.tsx                    # 註冊頁面
│   ├── Onboarding.tsx                # 新使用者引導
│   ├── PublicProfile.tsx             # 個人公開主頁
│   ├── MiniAppList.tsx               # Mini App 列表
│   ├── MiniAppDetail.tsx             # Mini App 詳情
│   ├── WriteReview.tsx               # 撰寫評價
│   ├── ReviewsList.tsx               # 評價列表
│   ├── DeveloperLog.tsx              # 開發日誌列表
│   ├── DeveloperLogDetail.tsx        # 開發日誌詳情
│   ├── ShareGrowthCard.tsx           # 分享成長卡
│   ├── Home.tsx                      # 首頁（已更新）
│   ├── Search.tsx                    # 搜尋頁
│   ├── Studio.tsx                    # Studio（開發者）
│   ├── Growth.tsx                    # Growth 頁
│   ├── Profile.tsx                   # Profile 頁（已更新）
│   ├── SplashScreen.tsx              # 啟動畫面
│   ├── ProfessionalDashboard.tsx     # 專業主控版
│   └── AdCampaignSetup.tsx           # 廣告投放設定
├── components/
│   ├── MiniAppCard.tsx               # Mini App 卡片（新增）
│   ├── LogoutModal.tsx               # 登出確認彈窗（新增）
│   ├── DeveloperReplyModal.tsx       # 開發者回覆彈窗（新增）
│   ├── AppIcon.tsx                   # App Icon 元件
│   ├── AppCard.tsx                   # App 卡片
│   ├── StatusBadge.tsx               # 狀態標籤
│   ├── MetricCard.tsx                # 數據卡片
│   ├── CTACard.tsx                   # CTA 卡片
│   ├── WebRedirectModal.tsx          # Web 跳轉彈窗
│   └── BottomNav.tsx                 # 底部導航
└── App.tsx                           # 主應用（需更新路由）
```

---

## 設計系統

### 品牌色

- Black: `#111111`
- Ivory: `#F5F3EF`
- Gray: `#A1A1AA`
- White: `#FFFFFF`

### 裝置尺寸

- iPhone 15 Pro: 390 x 844

### 設計原則

1. **高端極簡**
2. **黑白灰為主**
3. **大量留白**
4. **卡片式設計**
5. **iOS mobile app style**
6. **適合非工程背景使用者**

---

## 權限與功能矩陣

### Bottom Navigation

**Base User (4 icons)**:
- Home
- Search
- Growth
- Profile

**Developer (5 icons)**:
- Home
- Search
- **Studio** ← 額外解鎖
- Growth
- Profile

### Growth Page Tabs

**All Users**:
- Usage tab（AI 使用紀錄）

**Developer**:
- Usage tab
- **Developer tab** ← 額外解鎖（開發日誌、技能曲線、錯誤紀錄）

### Profile Page

**All Users**:
- 個人帳戶
- 下載紀錄
- 付費軟體
- 收藏
- 付費方案
- 設定
- Logout

**Developer**:
- 以上所有功能 +
- **Developer Badge**
- **專業主控版入口**
- **已上架產品數**
- **訂閱狀態**

---

## App vs Web 功能分工

### App Native（在 App 內完成）

- 探索產品
- 搜尋產品
- 使用產品
- 收藏產品
- 撰寫評價
- 查看簡化數據
- **廣告投放**（3 步驟簡化流程）
- 查看審核狀態
- 開發日誌
- 專業主控版（簡化版）

### Web Redirect（跳轉 Web）

- **產品上架**
- **編輯產品資訊**
- **檔案上傳**
- **送審**
- **進階數據分析**
- **完整 Dashboard**
- **開發者帳號註冊**

---

## 評價系統規則

1. ✅ 只有實際使用過某個 Mini App 的帳號才能評價
2. ✅ 每個帳號對同一個 Mini App 最多只能留言一次
3. ✅ 每個帳號對同一個 Mini App 最多只能打星一次
4. ✅ 開發者可以回覆評價
5. ✅ 評價會出現在 Mini App Detail 頁
6. ✅ 評價也會出現在 Studio → 我的產品中
7. ✅ 在 Studio 中，評價區預設收納起來，開發者點擊後才展開查看

---

## 下一步建議

### 1. 更新 App.tsx 路由

需要加入新增頁面的路由：
- `/welcome`
- `/login`
- `/signup`
- `/onboarding`
- `/public-profile/:userId`
- `/mini-app-list`
- `/mini-app/:appId`
- `/write-review/:appId`
- `/reviews/:appId`
- `/developer-log`
- `/developer-log/:logId`
- `/share-growth`

### 2. 整合狀態管理

考慮使用 React Context 或狀態管理庫管理：
- 使用者認證狀態
- 使用者角色（normal / developer）
- 當前路由
- Modal 狀態

### 3. API 整合

需要實作的 API endpoints：
- 認證相關：登入、註冊、登出
- 使用者相關：個人資料、公開主頁
- Mini App 相關：列表、詳情、使用紀錄
- 評價相關：撰寫、查看、回覆
- 開發日誌相關：列表、詳情

### 4. 測試

建議測試的使用者流程：
1. 新使用者註冊 → Onboarding → 探索產品
2. 使用產品 → 撰寫評價
3. 升級為開發者 → 查看 Studio
4. 開發者查看開發日誌 → 分享成長卡

---

## 注意事項

### ❌ 不要加入

- 複雜工程後台
- 伺服器 log
- API latency
- Token cost
- Crash log
- Cohort analysis
- Detailed funnel
- App 內檔案上傳
- App 內完整送審流程
- App 內產品編輯大表單
- 複雜客服系統
- 複雜社群 feed

### ✅ 保持

- 簡潔直觀
- 清楚標題
- 一句話說明
- 卡片式摘要
- 明確 CTA
- 白話狀態文字
- 收納式區塊
- 點擊後才展開詳細內容

---

## 總結

所有 6 個核心模組已完成，保持 **Base User Experience + Developer Add-on** 架構：

✅ Login / Signup / Logout
✅ Personal Public Profile
✅ Mini App List
✅ Mini App Detail
✅ User Reviews
✅ Developer Log

所有頁面都遵循：
- 高端極簡設計
- 黑白灰色系
- 適合非工程背景使用者
- 控制資訊密度
- App vs Web 功能分工明確
