請根據目前已完成的 BELL AI App 設計稿，補齊「Mini App 核心瀏覽流程」。

本次只處理以下範圍：

1. Mini App List
2. Mini App Card 元件
3. Mini App Detail
4. 點擊 Mini App 後的詳細資訊頁
5. 開發者查看自己產品時的 Owner View
6. Mini App 搜尋結果與榜單列表呈現
7. Engineer Notes 中的 Mini App 瀏覽規則

請不要在這一輪設計：
- Login / Signup / Logout
- User Reviews 完整流程
- Write Review Screen
- Developer Reply
- Developer Log
- Ad Campaign Setup 完整流程
- Notification Center
- Billing 詳細頁
- 產品上架表單
- 檔案上傳流程
- 送審流程

如果遇到任何不確定的流程、權限、資料顯示或頁面跳轉，請先用 Question note 標示，不要自行假設。

--------------------------------------------------
一、核心產品邏輯
--------------------------------------------------

BELL AI 是一個 AI Mini App 探索、使用與上架平台。

所有使用者都可以：
- 瀏覽 Mini App
- 搜尋 Mini App
- 查看 Mini App 詳細資訊
- 使用 / 開啟 Mini App
- 收藏 Mini App
- 查看開發者資訊
- 查看相關 Mini App

Developer = Base User + Developer Access。

因此，開發者也可以像一般使用者一樣瀏覽、搜尋、使用、收藏其他人的 Mini App。

當開發者查看「自己上架的 Mini App」時，才額外顯示 Owner / Developer Actions：
- 查看審核狀態
- 查看簡化數據
- 查看評價
- 購買產品廣告
- 編輯產品資訊｜跳轉 Web

請不要把 Developer 設計成另一套 App。
請使用「Base User Experience + Developer Add-on」邏輯。

--------------------------------------------------
二、設計風格
--------------------------------------------------

請沿用目前 BELL AI App 的設計系統。

色彩系統：
- App 主背景：#FFFFF6
- 卡片背景：#FFFFFF
- 主文字：#111111
- 次文字：#6B6B6B
- 輔助灰：#A1A1AA
- chip / tag 背景：#F4F4EE
- 邊框線：#E6E6DD
- 主要 CTA 按鈕：#111111
- 主要 CTA 按鈕文字：#FFFFF6

視覺方向：
- 高端極簡
- 黑白灰
- 溫潤紙白感
- Apple / App Store / OpenAI / Linear 風格
- 大量留白
- 卡片式設計
- 清楚資訊層級
- 適合非工程背景使用者與非工程背景開發者

請避免：
- 複雜工程後台感
- 過多數據
- 太多按鈕
- 工程術語
- 大量表格
- 鮮豔顏色
- 漸層
- 資訊過載

--------------------------------------------------
三、請新增 Page
--------------------------------------------------

請在同一個 Figma 檔案中新增：

Page 6｜Mini App Browsing

並在這個 Page 補以下畫面：

1. Mini App Card Components
2. Mini App List Page
3. Search Results Page
4. Ranking / Category List Page
5. Mini App Detail - New User View
6. Mini App Detail - Used User View
7. Mini App Detail - Owner / Developer View
8. Developer Info Card
9. Related Mini Apps Section
10. Mini App Browsing Engineer Notes

--------------------------------------------------
四、Mini App Card Components
--------------------------------------------------

請設計標準化 Mini App Card 元件。

Mini App Card 會出現在：
- Home 平台推薦
- Home 熱門產品
- Home 榜單
- Search 搜尋結果
- Mini App List
- 使用者收藏
- 使用者下載紀錄
- 開發者公開主頁
- Studio 我的產品

請設計三種卡片樣式。

==================================================
1. Compact Mini App Card
==================================================

用途：
- 搜尋結果
- 榜單
- 列表頁
- 收藏列表

內容：
- App icon
- Mini App name
- 一句話描述
- 開發者名稱
- 分類 tag
- Rating
- 使用人數 / 熱度標籤
- 收藏 icon
- View / 查看按鈕

範例資料：
Mini App name：AI 簡報助手
Description：快速產生專業簡報草稿
Developer：Kai Studio
Tag：Productivity
Rating：4.8
Usage：12K users

視覺：
- 橫向卡片
- 資訊簡潔
- 高度不要太高
- 適合列表連續顯示

==================================================
2. Featured Mini App Card
==================================================

用途：
- Home 平台推薦
- 今日精選
- 橫向滑動 carousel

內容：
- App icon
- Mini App name
- 一句話描述
- 分類 tag
- Rating
- CTA：View

視覺：
- 比 compact card 更大
- 像 App Store 推薦卡片
- 適合左右滑動
- 一次畫面露出 1.2 到 1.5 張，暗示可橫向滑動

==================================================
3. Studio Product Card
==================================================

用途：
- 開發者 Studio 我的產品
- Owner product list

內容：
- App icon
- Mini App name
- 狀態 badge：
  - 已上架
  - 審核中
  - 需修改
  - 已下架
- 今日曝光
- 今日使用 / 下載
- 評價數
- CTA：
  - 查看狀態
  - 查看詳情
  - 購買廣告

注意：
Studio Product Card 可以比一般卡片多管理資訊，但仍要保持簡潔，不要像後台表格。

--------------------------------------------------
五、Mini App List Page
--------------------------------------------------

請設計標準 Mini App List 頁面。

頁面目的：
讓使用者以列表方式瀏覽某一類 Mini App。

可能進入來源：
- Home 熱門產品「查看更多」
- Home 榜單「查看更多」
- Search 搜尋結果
- Profile 收藏
- 開發者公開主頁的 Published Apps

頁面內容：

1. Top Navigation
- 返回箭頭
- 頁面標題
例如：
熱門產品
或
AI Productivity Tools
或
搜尋結果

2. Filter Chips
- All
- Productivity
- Coding
- Design
- Content
- Education
- Business
- Automation
- Creator

3. Sort Dropdown
選項：
- 熱門
- 最新
- 評分最高
- 快速成長

4. Mini App List
使用 Compact Mini App Card。

5. Empty State
如果沒有結果，顯示：
找不到符合條件的 Mini App

副標：
試著調整分類或搜尋關鍵字。

CTA：
返回搜尋

注意：
- 不要做太複雜的篩選器
- 不要加入進階搜尋條件
- App 端只保留簡單 filter / sort

--------------------------------------------------
六、Search Results Page
--------------------------------------------------

請補搜尋結果頁面的完整呈現。

頁面內容：

1. Search Bar
Placeholder：
你想解決什麼問題？
或開發者狀態：
搜尋競品、分類或開發者

2. Tabs
一般使用者：
- All
- Apps
- Categories
- Creators

開發者額外可見：
- Competitors

3. Results List
- Apps 使用 Compact Mini App Card
- Creators 使用 Creator Card
- Categories 使用 Category Chip / Category Card

4. Search Suggestions
在沒有輸入或尚未搜尋時顯示：
- 熱門搜尋
- 最近搜尋
- 推薦分類

熱門搜尋範例：
- AI 簡報
- 英文口說
- 圖片生成
- 社群文案
- Coding assistant

5. No Result State
文字：
沒有找到相關結果

副標：
可以試著換一個關鍵字，或用問題式分類找工具。

注意：
Search 頁才使用問題式分類。
Home 榜單不要使用問題式分類。

--------------------------------------------------
七、Ranking / Category List Page
--------------------------------------------------

請設計從 Home 榜單點進去的列表頁。

Home 榜單分類依照 Vibe Coding 常見產品類別，不使用問題式分類。

分類 tabs：
- All
- Productivity
- Coding
- Design
- Content
- Education
- Business
- Automation
- Creator

Ranking page 內容：

1. Top Navigation
- 返回箭頭
- 標題：
Top AI Productivity Tools
或
Top AI Coding Tools

2. Ranking Summary Card
簡短說明：
本榜單根據使用量、成長速度與平台互動綜合排序。

注意：
不要顯示複雜演算法或詳細排名公式。

3. Ranking List
每個項目包含：
- 排名
- App icon
- Mini App name
- 一句話用途
- 分類 tag
- Rating
- 使用人數 / 熱度
- View button

4. 更新時間
小字：
Updated today

--------------------------------------------------
八、Mini App Detail
--------------------------------------------------

請設計使用者點擊 Mini App 後看到的詳細資訊頁。

頁面目的：
讓使用者快速理解這個 Mini App 是什麼、能幫他做什麼、適不適合自己、評價如何，並可以直接使用、收藏、查看開發者。

請輸出三種狀態：

1. Mini App Detail - New User View
2. Mini App Detail - Used User View
3. Mini App Detail - Owner / Developer View

==================================================
1. Mini App Detail - New User View
==================================================

定義：
使用者尚未使用過這個 Mini App。

頁面內容：

A. Top Navigation
- 返回箭頭
- 分享 icon
- 更多 options icon，可選

B. Mini App Header
- App icon
- Mini App name
- 一句話描述
- 開發者名稱
- Developer Badge if available
- 分類 tags
- Rating
- 使用人數

範例：
AI 簡報助手
快速產生專業簡報草稿，幫你整理想法與簡報架構。
by Kai Studio
Verified Builder
Productivity / Presentation / Student Tools
4.8 ★
12K users

C. Main CTA
主要按鈕：
開始使用

次要按鈕：
收藏

D. Product Summary Card
標題：
這個工具可以幫你

三個 bullet：
- 快速整理資料與想法
- 自動產生可編輯的初稿
- 幫你節省重複製作時間

E. Suitable For
標題：
適合誰使用

Chips：
- 學生
- 創作者
- 創業者
- 行銷工作者
- 非工程背景使用者

F. Screenshots / Preview
標題：
產品預覽

內容：
- 2 到 3 張 preview cards
- 橫向滑動
- 一次露出下一張卡片的一部分

Preview captions：
- 快速生成
- 編輯內容
- 匯出結果

G. Reviews Summary
標題：
用戶評價

內容：
- 平均評分
- 評價數
- 最新 2 則評價

評價狀態：
因為使用者尚未使用過，顯示：
使用過這個 Mini App 後，你就可以留下評價。

不要顯示「撰寫評價」按鈕。

H. Developer Info Card
標題：
開發者

內容：
- 開發者頭像
- 開發者名稱
- Developer Badge
- 簡短 bio
- 已上架產品數
- CTA：查看開發者主頁

I. Related Mini Apps
標題：
你可能也會喜歡

內容：
- 橫向滑動 Mini App cards

==================================================
2. Mini App Detail - Used User View
==================================================

定義：
使用者已經使用過這個 Mini App。

此頁大多與 New User View 相同，但有以下差異：

Main CTA：
- 再次開啟

評價狀態：
如果使用者已使用過但尚未評價：
顯示：
分享你的使用體驗

按鈕：
撰寫評價

如果使用者已經評價過：
顯示：
你已經留下評價

按鈕：
查看我的評價

注意：
本次只需要設計評價入口狀態，不需要完整 Write Review Screen。
Write Review Screen 會在下一批 User Reviews 補。

==================================================
3. Mini App Detail - Owner / Developer View
==================================================

定義：
目前登入者是這個 Mini App 的開發者 / 擁有者。

重要邏輯：
開發者查看自己的產品時，仍然看到一般產品資訊，但額外顯示產品管理區塊。

頁面內容：

A. 保留一般 Mini App Detail 內容
- Header
- 產品描述
- 預覽
- 評價摘要
- 開發者資訊

B. Owner Management Card
標題：
產品管理

內容按鈕：
- 查看審核狀態
- 查看簡化數據
- 查看評價
- 購買產品廣告
- 編輯產品資訊

操作規則：
- 查看審核狀態：App 內完成
- 查看簡化數據：App 內 Professional Dashboard
- 查看評價：App 內打開評價列表
- 購買產品廣告：App 內完成
- 編輯產品資訊：跳轉 Web

C. Product Status Summary
簡潔顯示：
- 狀態：已上架
- 今日曝光：1,240
- 今日使用：86
- 評價：4.8 / 23 則

注意：
這個區塊不要做成複雜後台。
只顯示摘要與下一步操作。

--------------------------------------------------
九、Developer Info Card
--------------------------------------------------

請設計共用 Developer Info Card。

內容：
- 開發者頭像
- 開發者名稱
- Developer Badge
- 簡短 bio
- 已上架產品數
- 查看開發者主頁按鈕

範例：
Kai Studio
Verified Builder
Building simple AI tools for creators.
5 apps published

CTA：
查看開發者主頁

--------------------------------------------------
十、Related Mini Apps Section
--------------------------------------------------

請設計相關產品區塊。

內容：
- 橫向滑動 Mini App cards
- 每張卡片包含：
  - App icon
  - App name
  - 一句話描述
  - Rating
  - Tag

視覺：
- 和 Home 的產品 carousel 保持一致
- 不要太高
- 一次露出下一張卡片一部分

--------------------------------------------------
十一、Web Redirect Modal
--------------------------------------------------

請補一個通用的 Web Redirect Modal，用於 Mini App Detail 中的「編輯產品資訊」。

Modal 內容：

標題：
前往 Web 版完成操作

內容：
這項功能需要在 Web 版完成，以確保你能更清楚地編輯產品資訊與管理完整設定。

主要按鈕：
前往 Web 版

次要按鈕：
稍後再說

注意：
這個 Modal 不用重新設計太多，保持與既有 Web Redirect Modal 一致。

--------------------------------------------------
十二、Bottom Navigation
--------------------------------------------------

請在這些頁面中保持目前 Bottom Navigation 邏輯。

Base User：
- Home
- Search
- Growth
- Profile

Developer：
- Home
- Search
- Studio
- Growth
- Profile

Mini App Detail 可使用 full-page detail style，但底部導航邏輯仍需在 Engineer Notes 標註。

--------------------------------------------------
十三、Engineer Notes
--------------------------------------------------

請在 Page 6 或 Engineer Notes 中補 Mini App 瀏覽規則。

請用 note cards 標示：

1. Mini App Browse
- 所有使用者都可以瀏覽、搜尋、查看、使用、收藏 Mini App
- Developer 也是使用者，所以 Developer 也能使用其他人的 Mini App

2. Mini App Detail states
- New User View：尚未使用過，CTA 顯示「開始使用」
- Used User View：已使用過，CTA 顯示「再次開啟」
- Owner View：開發者查看自己的產品，顯示 Owner Management Card

3. Review Entry Rules
- 尚未使用過：不能評價，只顯示提示
- 已使用過但尚未評價：顯示撰寫評價入口
- 已評價過：顯示查看我的評價
- 完整評價流程下一批再補

4. Owner Management Rules
- 查看審核狀態：App native
- 查看簡化數據：App native
- 查看評價：App native
- 購買產品廣告：App native
- 編輯產品資訊：Web redirect

5. Web only
- 新增上架
- 編輯產品資訊
- 檔案上傳
- 送審
- 進階產品設定

6. App native
- 瀏覽 Mini App
- 搜尋 Mini App
- 查看 Mini App Detail
- 使用 / 開啟 Mini App
- 收藏 Mini App
- 查看簡化產品狀態
- 查看相關產品

7. If unclear
- 若遇到流程不確定，請標註 Question，不要自行假設。

--------------------------------------------------
十四、請不要加入
--------------------------------------------------

請不要在這一輪加入：

- Write Review Screen
- Developer Reply Modal
- Developer Log
- Ad Campaign Setup 完整流程
- Notification Center
- Billing 詳細頁
- 產品上架表單
- 檔案上傳流程
- 送審流程
- 複雜工程後台
- API log
- token cost
- crash log
- detailed funnel
- 複雜數據圖表

--------------------------------------------------
十五、輸出要求
--------------------------------------------------

請輸出以下畫面：

1. Mini App Card Components
   - Compact Mini App Card
   - Featured Mini App Card
   - Studio Product Card

2. Mini App List Page

3. Search Results Page

4. Ranking / Category List Page

5. Mini App Detail - New User View

6. Mini App Detail - Used User View

7. Mini App Detail - Owner / Developer View

8. Developer Info Card

9. Related Mini Apps Section

10. Web Redirect Modal for editing product info

11. Mini App Browsing Engineer Notes

請保持所有畫面與目前 BELL AI App 的設計風格一致。
請以「Base User Experience + Developer Add-on」方式設計，而不是兩套獨立 App。