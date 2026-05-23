# BELL AI - Account & Identity System

## Overview

BELL AI 使用「Base User Experience + Developer Add-on」架構，不是兩套獨立 App。

所有帳號都以 Base User 開始，Developer 是在 Base User 基礎上增加權限，而非獨立帳號類型。

---

## Engineer Notes - Following And Notifications

### Following Creators
- Users can follow public developers.
- Followed developers appear in `Profile -> 已追蹤的創作者`.
- This list shows public creator information only.

### Notifications
- The Home top-right bell is clickable.
- Notifications are split into `All`, `Following`, and `System`.
- `Following` shows the latest updates from followed public developers.
- `System` shows simple system and account notifications only.

### Following Updates
- Only public information is shown.
- Do not show sensitive data.
- Do not show unpublished products.
- Do not show products under review.
- Do not show engineering error details.

### Interaction Rules
- Tapping an update card opens either `Mini App Detail` or `Developer Public Profile`.
- Tapping a creator name or avatar opens `Developer Public Profile`.
- `Following Creators` empty state routes to `Search / Creators`.

### App Native Scope
- Follow creators.
- View followed creators.
- View notifications.
- Open related content from a notification.

### Not Included
- Direct messages.
- Complex social feed.
- Follower list pages.
- Comment threads.
- Engineering back-office notifications.

## 1. Account Model

### Base User
- 所有新註冊帳號預設為 Base User
- 擁有完整的一般使用者功能
- 可以隨時升級為 Developer

### Developer
- Developer = Base User + Developer Access
- 保留所有 Base User 功能
- 額外解鎖 Developer Add-on 功能
- 不是獨立帳號類型
- 不是另一套 App

### 身份升級流程
```
新使用者 → Base User (預設) → 點擊「成為創作者」CTA → 跳轉 Web 版升級 → Developer Access 解鎖
```

---

## 2. Login / Signup

### Login 規則
- 登入頁面不區分一般使用者或開發者
- 所有使用者使用同一個登入入口
- 登入後根據 `user.role` 或 `user.access` 判斷是否顯示 Developer Add-on
- Developer 不是另一套登入流程

### Signup 規則
- 註冊時先建立 Base User
- 不要在註冊流程中強迫使用者成為 Developer
- 使用者可以先探索與使用 Mini App，再決定是否升級

### Onboarding 規則
- 2-3 個簡潔 screens，不要過長
- 不要在這裡做複雜問卷
- 不要強迫使用者註冊開發者
- 成為開發者應該透過後續 CTA 進入 Web 版流程

---

## 3. Bottom Navigation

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
- Base User 不顯示 Studio
- Developer 仍然保留 Home、Search、Growth、Profile 的一般使用者能力
- Developer 的 Growth 裡會額外有 Developer tab

### 實作方式
```tsx
// src/app/components/BottomNav.tsx
const normalUserNav = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'growth', label: 'Growth', icon: TrendingUp },
  { id: 'profile', label: 'Profile', icon: User },
];

const developerNav = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'studio', label: 'Studio', icon: Layers },
  { id: 'growth', label: 'Growth', icon: TrendingUp },
  { id: 'profile', label: 'Profile', icon: User },
];

const navItems = userRole === 'developer' ? developerNav : normalUserNav;
```

---

## 4. Profile - Base User vs Developer

### Base User Profile 包含
1. Profile Header (頭像、顯示名稱、Bio、Badge)
2. **成為創作者 CTA** (顯眼位置)
3. Account 功能列表
   - 個人帳戶
   - 下載紀錄
   - 付費軟體
   - 收藏
   - 付費方案
   - 設定
4. 登出 (低視覺權重)

### Developer Profile 包含
1. Profile Header (頭像、顯示名稱、Bio、Developer Badge)
2. **Developer Summary Card** (已上架產品、本週曝光、產品狀態)
3. **Professional Dashboard 入口**
4. Account 功能列表 (Base User 的所有項目)
   - 個人帳戶
   - 下載紀錄
   - 付費軟體
   - 收藏
   - 付費方案
   - 訂閱狀態 (Developer Add-on)
   - 設定
5. 登出 (低視覺權重)

### 重要：Developer Profile 不是獨立頁面
```tsx
// src/app/pages/Profile.tsx
export function Profile({ userRole, ... }: ProfileProps) {
  // Base User + Developer Add-on
  return (
    <div>
      {/* Profile Header - All Users */}
      
      {/* Developer Summary Card - Developer Only */}
      {userRole === 'developer' && <DeveloperSummary />}
      
      {/* Professional Dashboard - Developer Only */}
      {userRole === 'developer' && <DashboardEntry />}
      
      {/* Become Creator CTA - Normal User Only */}
      {userRole === 'normal' && <BecomeCreatorCTA />}
      
      {/* Account Menu - All Users */}
      {/* Logout - All Users */}
    </div>
  );
}
```

---

## 5. Become Creator CTA

### 顯示位置
- Profile 中上方（個人資料下方、功能列表上方）
- Home 底部或中段
- Growth 頁底部

### 文案
**標題：** 成為創作者

**Profile 版副標：**
創造屬於你的第一個 AI 產品，並上架到 BELL AI。

**Home / Growth 版副標：**
不需要工程背景，從一個想法開始，把你的工具上架到 BELL AI。

**按鈕文字：** 開始建立產品

### 點擊規則
1. 如果使用者尚未登入 → 導向 Signup / Login
2. 如果使用者已登入 → 跳轉 Web 版開發者註冊 / 升級流程
3. App 內不完成產品上架

### 實作
```tsx
// src/app/components/BecomeCreatorCTA.tsx
export function BecomeCreatorCTA({ onClick, variant }: BecomeCreatorCTAProps) {
  // variant: 'default' | 'compact'
  // default: Profile 版（完整文案）
  // compact: Home / Growth 版（較小尺寸）
}
```

---

## 6. Logout

### 顯示位置
- Profile 最底部
- 低視覺權重
- 不起眼的位置

### 視覺規則
- 不要使用主 CTA 樣式
- 不要放在顯眼處
- 不要和「成為創作者」CTA 搶視覺重點
- 保持黑白灰風格

### 點擊流程
```
點擊「登出」→ 顯示確認 modal → 確認後登出 → 回到 Welcome / Login screen
```

### Logout Confirmation Modal
**標題：** 確定要登出嗎？

**內容：** 登出後，你需要重新登入才能使用 BELL AI。

**主要按鈕：** 登出

**次要按鈕：** 取消

### 實作
```tsx
// src/app/components/LogoutModal.tsx
export function LogoutModal({ isOpen, onConfirm, onCancel }: LogoutModalProps) {
  // 簡潔的確認彈窗
  // 不要過度警告
  // 登出按鈕使用低調但明確的樣式
  // 不要使用鮮豔紅色
}
```

---

## 7. Web Redirect vs App Native

### Web Redirect 操作
以下操作跳轉到 Web 版完成：
- 成為創作者
- 開發者升級
- 新增產品上架
- 編輯產品資訊
- 檔案上傳
- 送審流程
- 進階數據分析

### App Native 操作
以下操作在 App 內完成：
- 登入
- 註冊 Base User
- Base User Onboarding
- Profile 管理
- 登出
- 查看帳戶狀態
- 查看審核狀態
- 查看簡化數據 (Professional Dashboard)
- 查看評價
- 購買產品廣告 (Ad Campaign Setup)

---

## 8. Permission Data Attributes

在設計稿與程式碼中使用 `data-permission` 標註權限：

### Permission 類型
```tsx
data-permission="all"              // 所有使用者都能看到
data-permission="normal-user-only" // 只有一般使用者看到
data-permission="developer-only"   // 只有開發者看到
```

### 使用範例
```tsx
{/* Base User 功能 */}
<div data-permission="all">
  <MenuItem label="個人帳戶" />
</div>

{/* Developer Add-on 功能 */}
<div data-permission="developer-only">
  <MenuItem label="訂閱狀態" />
</div>

{/* 成為創作者 CTA - 只給一般使用者 */}
<div data-permission="normal-user-only">
  <BecomeCreatorCTA />
</div>
```

---

## 9. Badge System

### Base User Badge
```tsx
<StatusBadge variant="published" label="AI Explorer" />
```
或
```tsx
<StatusBadge variant="offline" label="Base User" />
```

### Developer Badge
```tsx
<StatusBadge variant="developer" label="Bell Developer" />
```
或
```tsx
<StatusBadge variant="developer" label="Verified Builder" />
<StatusBadge variant="developer" label="Pro Developer" />
```

---

## 10. 重要提醒

### ❌ 不要做
- 不要把 Developer 設計成另一個獨立 App
- 不要在登入時區分一般使用者或開發者
- 不要在註冊時強迫使用者成為 Developer
- 不要讓開發者失去一般使用者功能
- 不要在 App 內完成產品上架流程
- 不要在 Onboarding 做複雜問卷

### ✅ 要做
- 使用「Base User Experience + Developer Add-on」邏輯
- 所有帳號預設為 Base User
- Developer 保留所有 Base User 功能
- 成為創作者透過 CTA 跳轉 Web 版
- Profile 顯眼位置放「成為創作者」CTA
- 登出按鈕低視覺權重
- 使用 `data-permission` 標註權限

---

## 11. 檔案結構

```
src/app/
├── pages/
│   ├── Welcome.tsx              # Landing screen
│   ├── Login.tsx                # Login (不區分身份)
│   ├── Signup.tsx               # Signup (建立 Base User)
│   ├── Onboarding.tsx           # Base User Onboarding (3 screens)
│   ├── Profile.tsx              # Profile (Base User + Developer Add-on)
│   ├── SplashScreen.tsx         # App 啟動畫面
│   └── ...
├── components/
│   ├── BottomNav.tsx            # Bottom Navigation (4 or 5 icons)
│   ├── BecomeCreatorCTA.tsx     # 成為創作者 CTA component
│   ├── LogoutModal.tsx          # 登出確認 modal
│   ├── StatusBadge.tsx          # Badge component
│   └── ...
└── ...
```

---

## 12. 狀態管理建議

```tsx
interface User {
  id: string;
  email: string;
  displayName: string;
  bio?: string;
  avatar?: string;
  role: 'normal' | 'developer';  // 或使用 isDeveloper: boolean
  // Developer 相關
  developerAccess?: {
    publishedApps: number;
    weeklyGrowth: string;
    reviewStatus: string;
  };
}
```

---

## 13. 如果流程不確定

如果遇到任何不確定的流程、權限、頁面跳轉或帳號狀態，請：

1. 先提出問題
2. 不要自行假設
3. 標註 `// Question: ...` 或 `<!-- Question: ... -->`
4. 等待明確指示後再實作

---

## Summary

BELL AI Account & Identity System 的核心原則：

1. **單一 App** - 不是兩套 App
2. **Base User 優先** - 所有帳號預設為 Base User
3. **Developer Add-on** - Developer = Base User + 額外功能
4. **逐步升級** - 透過 CTA 引導使用者成為創作者
5. **Web + App 混合** - 上架在 Web，使用在 App

這個架構確保所有使用者都有一致的基礎體驗，同時讓開發者擁有額外工具。
