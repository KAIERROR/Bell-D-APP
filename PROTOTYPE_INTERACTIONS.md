# BELL AI - Prototype Interactions

## Overview

本文件詳細列出 BELL AI App 的所有 Prototype interactions，確保點擊跳轉流程完整、一致。

**重要要求：**
請將互動設定在整張 App card / product item 的最外層 Frame，不要只設定在文字、icon 或 View button 上。

---

## 20. Following And Notifications

### 20.1 Profile -> 已追蹤的創作者
```
Tap: Profile / 已追蹤的創作者
Navigate to: Following Creators Page
```

### 20.2 Following Creators -> Creator Card
```
Tap: Creator card
Navigate to: Developer Public Profile
```

### 20.3 Following Creators -> 已追蹤按鈕
```
Tap: 已追蹤
Result: Toggle follow state in app-native prototype
```

### 20.4 Following Creators Empty State
```
Tap: 探索創作者
Navigate to: Search / Creators tab
```

### 20.5 Home -> 鈴鐺 Icon
```
Tap: Home top-right bell
Navigate to: Notifications / 最新消息
```

### 20.6 Notifications -> Following Card
```
Tap: product launch or product update card
Navigate to: Mini App Detail

Tap: milestone or developer log card
Navigate to: Developer Public Profile
```

### 20.7 Notifications -> Creator Avatar Or Name
```
Tap: Creator avatar or creator name
Navigate to: Developer Public Profile
```

### 20.8 Notifications Tabs
```
All = Following updates + System notifications
Following = updates from followed public creators only
System = simple app-native system notices only
```

## 1. Home → Mini App Detail Interactions

### 1.1 今日 AI 趨勢相關產品
```
點擊：整張相關產品 card
跳轉：Mini App Detail - New User View
```

### 1.2 平台推薦 App card
```
點擊：整張 App card（Featured Mini App Card）
跳轉：Mini App Detail - New User View
```

### 1.3 熱門產品 App card
```
點擊：整張 App card（Featured Mini App Card）
跳轉：Mini App Detail - New User View
```

### 1.4 榜單 App item
```
點擊：整個榜單 item（包含排名數字 + Mini App 資訊）
跳轉：Mini App Detail - New User View
```

### 1.5 新上架產品 App card
```
點擊：整張 App card（Featured Mini App Card）
跳轉：Mini App Detail - New User View
```

---

## 2. Search → Mini App Detail Interactions

### 2.1 搜尋結果 Mini App card
```
點擊：整張 App card（Compact Mini App Card）
跳轉：Mini App Detail - New User View
```

---

## 3. Mini App List → Mini App Detail Interactions

### 3.1 Mini App card
```
點擊：整張 App card（Compact Mini App Card）
跳轉：Mini App Detail - New User View
```

---

## 4. Ranking / Category List → Mini App Detail Interactions

### 4.1 Ranking item
```
點擊：整個 item（包含排名圓圈 + Compact Mini App Card）
跳轉：Mini App Detail - New User View
```

---

## 5. Profile → Mini App Detail Interactions

### 5.1 收藏中的 Mini App
```
點擊：整張 App card（Compact Mini App Card）
跳轉：Mini App Detail - Used User View
```

### 5.2 下載紀錄中的 Mini App
```
點擊：整張 App card（Compact Mini App Card）
跳轉：Mini App Detail - Used User View
```

### 5.3 付費軟體中的 Mini App
```
點擊：整張 App card（Compact Mini App Card）
跳轉：Mini App Detail - Used User View
```

**Note:** Profile 中的 Mini App 都是使用者曾經使用過的，因此跳轉到 Used User View

---

## 6. Studio → Mini App Detail Interactions

### 6.1 我的產品 card
```
點擊：整張 Studio Product Card
跳轉：Mini App Detail - Owner / Developer View
```

---

## 7. Mini App Detail Internal Interactions

### 7.1 返回箭頭
```
點擊：返回箭頭（左上）
動作：Navigate back
```

### 7.2 分享按鈕
```
點擊：分享 icon（右上）
動作：Open share modal / native share sheet
```

### 7.3 更多按鈕
```
點擊：更多 options icon（右上）
動作：Open more options menu
```

### 7.4 開始使用 / 再次開啟
```
點擊：主 CTA 按鈕
動作：Launch Mini App or Open Web Redirect
```

### 7.5 收藏按鈕
```
點擊：Heart icon
動作：Toggle favorite state
```

---

## 8. Mini App Detail → Reviews Interactions

### 8.1 查看全部評價
```
點擊：「查看全部評價」按鈕
跳轉：Reviews List Screen
```

### 8.2 撰寫評價（Used User, Not Reviewed）
```
點擊：「撰寫評價」按鈕
跳轉：Write Review Screen
```

### 8.3 查看我的評價（Used User, Already Reviewed）
```
點擊：「查看我的評價」按鈕
跳轉：Reviews List Screen（可選：直接 scroll 到使用者的評價）
```

---

## 9. Mini App Detail → Developer Profile Interactions

### 9.1 查看開發者資訊
```
點擊：DeveloperInfoCard 的「查看開發者資料」按鈕
跳轉：Personal Public Profile - Developer
```

---

## 10. Mini App Detail → Related Apps Interactions

### 10.1 相關 Mini App card
```
點擊：整張相關產品 card
跳轉：Mini App Detail - New User View
```

---

## 11. Mini App Detail - Owner Actions

### 11.1 查看審核狀態
```
點擊：「查看審核狀態」按鈕
動作：App native - Navigate to Review Status Screen
```

### 11.2 查看簡化數據
```
點擊：「查看簡化數據」按鈕
跳轉：Professional Dashboard
```

### 11.3 查看評價
```
點擊：「查看評價」按鈕
跳轉：Reviews List Screen
```

### 11.4 購買產品廣告
```
點擊：「購買產品廣告」按鈕
動作：App native - Navigate to Ad Campaign Setup
```

### 11.5 編輯產品資訊
```
點擊：「編輯產品資訊」按鈕
動作：Open Web Redirect Modal
```

---

## 12. Write Review Screen Interactions

### 12.1 返回
```
點擊：返回箭頭（左上）
動作：Navigate back
```

### 12.2 提交評價
```
點擊：「提交評價」按鈕
動作：Submit review → Show success state
```

### 12.3 返回 Mini App（成功狀態）
```
點擊：「返回 Mini App」按鈕（成功狀態下）
跳轉：Mini App Detail - Used User View
```

---

## 13. Reviews List Screen Interactions

### 13.1 返回
```
點擊：返回箭頭（左上）
動作：Navigate back
```

### 13.2 回覆評價（Owner Only）
```
點擊：「回覆」按鈕（在未回覆的評價下方）
動作：Open Developer Reply Modal
```

---

## 14. Developer Reply Modal Interactions

### 14.1 取消
```
點擊：「取消」按鈕或 modal 外區域
動作：Close modal
```

### 14.2 送出回覆
```
點擊：「送出回覆」按鈕
動作：Submit reply → Show success state → Auto-close after 1.5s
```

---

## 15. Web Redirect Modal Interactions

### 15.1 前往 Web 版
```
點擊：「前往 Web 版」按鈕
動作：Open external browser / webview to BELL AI Web
```

### 15.2 稍後再說
```
點擊：「稍後再說」按鈕
動作：Close overlay
```

---

## 16. Add to Desktop Interactions

### 16.1 Mini App Card → 加入桌面
```
點擊：「加入桌面」按鈕
動作：
1. 將 App 加入 addedApps Set
2. 顯示 Toast「已加入你的工具桌面」
3. 按鈕狀態變為「開啟」
```

### 16.2 Mini App Detail → 加入桌面
```
點擊：「加入桌面」按鈕（New User View）
動作：
1. 將 App 加入 addedApps Set
2. 顯示 Toast「已加入你的工具桌面」
3. 切換為 Added User View
4. 主按鈕變為「開啟」
5. 顯示狀態標籤「已加入桌面」
```

### 16.3 Profile → 我的工具
```
點擊：Profile 菜單中的「我的工具」
跳轉：My Tools Page
```

### 16.4 My Tools → Mini App card
```
點擊：Mini App card 本體
跳轉：Mini App Detail - Added User View

點擊：「開啟」按鈕
動作：開啟 Mini App (placeholder)
```

### 16.5 My Tools → 探索 Mini Apps
```
點擊：「探索 Mini Apps」按鈕（Empty State）
跳轉：Home
```

## 17. Navigation Flow Summary

### New User → Add to Desktop Flow
```
Home / Search / Mini App List
    ↓ (點擊卡片)
Mini App Detail - New User View
    ↓ (點擊「加入桌面」)
Toast: 已加入你的工具桌面
    ↓ (狀態更新)
Mini App Detail - Added User View
    ↓ (點擊「開啟」)
Mini App Running / Usage Screen (placeholder)
```

### From My Tools
```
Profile
    ↓ (點擊「我的工具」)
My Tools Page
    ↓ (點擊 Mini App card)
Mini App Detail - Added User View
或
    ↓ (點擊「開啟」按鈕)
Mini App Running / Usage Screen (placeholder)
```

### Review Flow
```
Mini App Detail - Used User View (not reviewed)
    ↓
Write Review Screen
    ↓
Submit Review Success
    ↓
Mini App Detail - Used User View (reviewed state)
    ↓
Reviews List Screen (查看我的評價)
```

### Developer → Own Product View
```
Studio - My Products
    ↓
Mini App Detail - Owner / Developer View
    ↓ (if view reviews)
Reviews List Screen
    ↓ (if reply)
Developer Reply Modal
```

### Review Flow
```
Mini App Detail - Used User View (not reviewed)
    ↓
Write Review Screen
    ↓
Submit Review Success
    ↓
Mini App Detail - Used User View (reviewed state)
    ↓
Reviews List Screen (查看我的評價)
```

---

## 17. Interactive Elements Checklist

### 所有頁面都應包含
- [ ] 返回箭頭可點擊
- [ ] CTA 按鈕可點擊
- [ ] Card 整體可點擊（不要只有 View button）

### Mini App Detail 應包含
- [ ] 返回箭頭
- [ ] 分享按鈕
- [ ] 更多按鈕
- [ ] 開始使用 / 再次開啟
- [ ] 收藏按鈕
- [ ] 查看全部評價
- [ ] 撰寫評價（Used User only）
- [ ] 查看我的評價（Reviewed User only）
- [ ] 查看開發者資料
- [ ] 相關產品 cards

### Owner View 應額外包含
- [ ] 查看審核狀態
- [ ] 查看簡化數據
- [ ] 查看評價
- [ ] 購買產品廣告
- [ ] 編輯產品資訊

---

## 18. 重要提醒

### ✅ 要做
- 將互動設定在整張 card 的最外層 Frame
- 保持跳轉一致性（New User View vs Used User View）
- 使用正確的 overlay 類型（Modal vs Full Page）
- 標註 `data-permission` for developer-only features

### ❌ 不要做
- 不要只在文字或 icon 上設定互動
- 不要讓未登入使用者進入 Used User View
- 不要讓一般使用者看到 Owner / Developer Actions
- 不要在 App 內完成 Web Redirect 操作

---

## 19. Question Notes

如果以下頁面尚未建立，請建立簡潔 placeholder frame：

- [ ] Review Status Screen（查看審核狀態）
- [ ] Ad Campaign Setup（購買產品廣告）
- [ ] Personal Public Profile - Developer（開發者公開主頁）
- [ ] My Review State（查看我的評價獨立頁）
- [ ] Mini App Running / Usage Screen（開啟 Mini App 後的實際運行畫面）

以下功能需要後續確認：

- [ ] 從「我的工具」移除 App 的流程（是否需要？如何操作？）
- [ ] 已加入的 App 數量上限（是否有限制？）
- [ ] Mini App 關閉流程（如何從運行畫面返回？）

這些頁面和功能需要後續補完整設計。

---

## Summary

BELL AI Prototype Interactions 的核心原則：

1. **整張 Card 可點擊** - 不要只設定在部分元素上
2. **狀態一致性** - New User / Used User / Owner 狀態明確
3. **Web vs App Native** - 清楚區分哪些操作在 App 內完成
4. **Developer Add-on** - 開發者功能使用 data-permission 標註
5. **Review Flow** - 嚴格遵守評價規則（使用後才能評價、每人一次）

這個架構確保所有使用者都有流暢、一致的互動體驗。
