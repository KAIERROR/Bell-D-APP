請修正目前 BELL AI App 的 Prototype interaction 與 Mini App Detail 頁面。

目前問題：
1. Home 頁面的平台推薦 App、熱門產品、榜單項目點擊後沒有進入 Mini App Detail。
2. Search / Mini App List 裡的 App card 也尚未接上點擊跳轉。
3. 因為 App card 點不進去，所以使用者無法進入 Mini App Detail，也無法進一步看到評價或撰寫評價入口。
4. Mini App Detail 頁面請參考 App Store 的產品詳情頁結構，但仍維持 BELL AI 的高端極簡、黑白灰、#FFFFF6 主背景風格。

請不要重新設計整個 App。
請只修正：
- Prototype interactions
- Mini App Detail 頁面結構
- Reviews entry 的基本互動入口

--------------------------------------------------
一、Prototype interaction 修正
--------------------------------------------------

請幫以下元件補上點擊互動。

重要要求：
請將互動設定在整張 App card / product item 的最外層 Frame，不要只設定在文字、icon 或 View button 上。

1. Home → 今日 AI 趨勢相關產品
- 點擊相關產品 card
- Navigate to：Mini App Detail - New User View

2. Home → 平台推薦 App card
- 點擊整張 App card
- Navigate to：Mini App Detail - New User View

3. Home → 熱門產品 App card
- 點擊整張 App card
- Navigate to：Mini App Detail - New User View

4. Home → 榜單 App item
- 點擊整個榜單 item
- Navigate to：Mini App Detail - New User View

5. Home → 新上架產品 App card
- 點擊整張 App card
- Navigate to：Mini App Detail - New User View

6. Search → 搜尋結果 Mini App card
- 點擊整張 App card
- Navigate to：Mini App Detail - New User View

7. Mini App List → Mini App card
- 點擊整張 App card
- Navigate to：Mini App Detail - New User View

8. Ranking / Category List → Ranking item
- 點擊整個 item
- Navigate to：Mini App Detail - New User View

9. Profile → 收藏 / 下載紀錄 / 付費軟體中的 Mini App
- 點擊整張 App card
- Navigate to：Mini App Detail - Used User View

10. Studio → 我的產品 card
- 點擊整張 Studio Product Card
- Navigate to：Mini App Detail - Owner / Developer View

--------------------------------------------------
二、Mini App Detail 改成 App Store 類型結構
--------------------------------------------------

請將 Mini App Detail 頁面改成更接近 App Store 的產品詳情頁。

但請注意：
- 不要照抄 App Store 視覺細節到變得很擁擠
- 保留 BELL AI 的設計系統
- 主背景：#FFFFF6
- 卡片背景：#FFFFFF
- 主文字：#111111
- 次文字：#6B6B6B
- chip / tag：#F4F4EE
- 邊框：#E6E6DD
- 高端極簡
- 大量留白
- 非工程背景使用者也能快速理解

頁面名稱：
Mini App Detail

請設計三種狀態：
1. Mini App Detail - New User View
2. Mini App Detail - Used User View
3. Mini App Detail - Owner / Developer View

--------------------------------------------------
三、Mini App Detail - New User View
--------------------------------------------------

定義：
使用者尚未使用過這個 Mini App。

請參考 App Store 產品詳情頁結構，設計以下區塊：

1. Top Navigation
- 左上返回箭頭
- 右上分享 icon
- 可選更多 options icon

2. App Header
左側：
- 大型 App icon，約 72px
- 圓角

右側：
- Mini App name
- 一句話描述
- 開發者名稱
- Developer Badge if available
- 分類 tags

範例：
AI 簡報助手
快速產生專業簡報草稿，幫你整理想法與簡報架構。
by Kai Studio
Verified Builder
Productivity / Presentation

3. 主操作區
- 主要按鈕：開始使用
- 次要操作：收藏
- 可放分享 icon

4. 快速指標列
參考 App Store 的資訊列，但簡化成 3 到 4 個項目：

- 4.8 ★ 評分
- 23 則評價
- 12K users
- Productivity 分類

請用橫向資訊列呈現，不要做成複雜數據卡。

5. 產品預覽 Screenshots
- 橫向滑動
- 2 到 3 張 preview card
- 一次露出下一張的一部分
- 每張 preview 可有短標：
  - 快速生成
  - 編輯內容
  - 匯出結果

6. About / 產品介紹
標題：
關於這個工具

內容：
用簡潔段落說明這個 Mini App 做什麼。

7. 這個工具可以幫你
用 3 個 bullet：
- 快速整理資料與想法
- 自動產生可編輯的初稿
- 幫你節省重複製作時間

8. 適合誰使用
Chips：
- 學生
- 創作者
- 創業者
- 行銷工作者

9. 用戶評價摘要
標題：
用戶評價

內容：
- 平均評分：4.8
- 23 則評價
- 最新 2 則評價 preview

因為 New User 尚未使用過，評價狀態顯示：
使用過這個 Mini App 後，你就可以留下評價。

不要顯示「撰寫評價」按鈕。

CTA：
查看全部評價

10. 開發者資訊
標題：
開發者

內容：
- 開發者頭像
- 開發者名稱
- Developer Badge
- 簡短 bio
- 已上架產品數
- CTA：查看開發者主頁

11. 相關 Mini Apps
標題：
你可能也會喜歡

內容：
- 橫向滑動 Mini App cards

--------------------------------------------------
四、Mini App Detail - Used User View
--------------------------------------------------

定義：
使用者已經使用過這個 Mini App。

此頁面大部分與 New User View 相同，但要修正以下狀態：

1. 主要按鈕
從：
開始使用

改成：
再次開啟

2. 評價入口
如果使用者已使用過但尚未評價：
顯示：
分享你的使用體驗

按鈕：
撰寫評價

Prototype interaction：
點擊「撰寫評價」→ Navigate to：Write Review Screen

3. 已評價狀態
如果使用者已經評價過：
顯示：
你已經留下評價

按鈕：
查看我的評價

Prototype interaction：
點擊「查看我的評價」→ Navigate to：My Review State 或 Reviews List Screen

4. 查看全部評價
Prototype interaction：
點擊「查看全部評價」→ Navigate to：Reviews List Screen

--------------------------------------------------
五、Mini App Detail - Owner / Developer View
--------------------------------------------------

定義：
目前登入者是這個 Mini App 的開發者 / 擁有者。

重要：
Owner View 不要變成工程後台。
它仍然是 App Store 類型的產品詳情頁，只是額外多出產品管理區塊。

請保留一般 Detail 的主要結構：
- App Header
- 快速指標列
- Screenshots
- About
- Reviews Summary
- Developer Info
- Related Apps

另外加入：

1. Owner Management Card
標題：
產品管理

內容按鈕：
- 查看審核狀態
- 查看簡化數據
- 查看評價
- 購買產品廣告
- 編輯產品資訊

操作規則：
- 查看審核狀態：App native
- 查看簡化數據：Navigate to Professional Dashboard
- 查看評價：Navigate to Reviews List Screen
- 購買產品廣告：App native
- 編輯產品資訊：Web Redirect Modal

2. Product Status Summary
簡潔顯示：
- 狀態：已上架
- 今日曝光：1,240
- 今日使用：86
- 評價：4.8 / 23 則

注意：
這個區塊不要變成表格，不要顯示複雜後台資訊。

--------------------------------------------------
六、Reviews entry interactions
--------------------------------------------------

請補上評價相關的基本 Prototype interaction。

1. Mini App Detail → 查看全部評價
- Navigate to：Reviews List Screen

2. Mini App Detail - Used User View → 撰寫評價
- Navigate to：Write Review Screen

3. Mini App Detail - Used User View → 查看我的評價
- Navigate to：My Review State 或 Reviews List Screen

4. Write Review Screen → 提交評價
- Navigate to：Submit Review Success State

5. Submit Review Success State → 返回 Mini App
- Navigate to：Mini App Detail - Used User View

6. Reviews List Screen → 返回
- Navigate back

7. Developer Reply Modal
- 如果 owner 點擊「回覆」
- Open overlay：Developer Reply Modal

--------------------------------------------------
七、返回與其他互動
--------------------------------------------------

請補上以下互動：

1. Mini App Detail 返回箭頭
- Navigate back

2. Mini App Detail → 開發者資訊卡
- Navigate to：Personal Public Profile - Developer

3. Mini App Detail → 相關 Mini App card
- Navigate to：Mini App Detail - New User View

4. Mini App Detail - Owner View → 編輯產品資訊
- Open overlay：Web Redirect Modal

5. Web Redirect Modal
- 前往 Web 版：保留為 external link placeholder
- 稍後再說：Close overlay

--------------------------------------------------
八、請不要改動
--------------------------------------------------

請不要改動：
- Bottom navigation 架構
- Home 目前的主要區塊
- Search 目前的主要區塊
- Studio 主要架構
- Profile 主要架構
- Growth 主要架構
- 色彩系統
- Brand logo
- 字體與整體風格

請只修正：
- App card 點擊跳轉
- Mini App Detail 的 App Store 類型結構
- Reviews entry 的基本互動
- 返回與 overlay 互動

--------------------------------------------------
九、輸出要求
--------------------------------------------------

請輸出 / 更新：

1. Home 平台推薦 App card → Mini App Detail 的 prototype interaction
2. Home 熱門產品 App card → Mini App Detail 的 prototype interaction
3. Home 榜單 item → Mini App Detail 的 prototype interaction
4. Search App card → Mini App Detail 的 prototype interaction
5. Mini App List card → Mini App Detail 的 prototype interaction
6. Mini App Detail - New User View，App Store-like layout
7. Mini App Detail - Used User View，App Store-like layout
8. Mini App Detail - Owner / Developer View，App Store-like layout
9. Review entry interactions
10. Back button interactions
11. Web Redirect Modal interaction

如果某個目標頁面不存在，請建立簡潔 placeholder frame，並用 Question note 標示需要後續補完整頁面。