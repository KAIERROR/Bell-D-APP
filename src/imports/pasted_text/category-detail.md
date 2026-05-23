請補齊 BELL AI App 中兩個互動與詳細頁：

1. 點擊「你想完成什麼？」分類卡片後的 Category Detail / Category Results 頁
2. 點擊 Creator / Developer card 後的 Developer Public Profile 詳細頁

請不要改變目前整體設計風格、色彩、bottom navigation 與身份邏輯。
請保持高端極簡、黑白灰、#FFFFF6 主背景、卡片式設計，並讓非工程背景使用者也能快速理解。

--------------------------------------------------
一、問題式分類卡片互動
--------------------------------------------------

目前 Search 頁面有「你想完成什麼？」分類區塊，例如：

- 我要做簡報
- 我要整理資料
- 我要學英文
- 我要經營社群
- 我要做圖片
- 我要寫程式
- 我要管理工作
- 我要創業

請幫這些分類卡片補上點擊互動。

Prototype interaction：
- 點擊整張分類卡片
- Navigate to：Category Detail / Category Results Page

請將互動設定在整張分類卡片的最外層 Frame，不要只設定文字。

--------------------------------------------------
二、Category Detail / Category Results Page
--------------------------------------------------

請新增一個分類結果頁。

頁面名稱：
Category Detail / Category Results

頁面目的：
當使用者點擊「我要做簡報」這類問題式分類後，看到該需求底下推薦的 Mini Apps、熱門工具、相關創作者。

頁面結構：

1. Top Navigation
- 返回箭頭
- 頁面標題，例如：我要做簡報

2. Hero 區
標題：
我要做簡報

副標：
快速找到能幫你產生簡報、整理資料與設計內容的 AI 工具。

小標籤：
12 個工具

3. Recommended Mini Apps
區塊標題：
推薦工具

內容：
- Mini App cards
- 使用緊湊版 Mini App card
- 每張卡包含：
  - App icon
  - App name
  - 一句話描述
  - 開發者名稱
  - Rating
  - users
  - 加入桌面按鈕

Prototype：
點擊 Mini App card → Mini App Detail

4. Top Picks
區塊標題：
熱門選擇

內容：
- 顯示 3 個最熱門 Mini Apps
- 可做成橫向滑動

5. Related Creators
區塊標題：
相關創作者

內容：
- 顯示開發這類工具的 Creator / Developer cards
- 每張卡包含：
  - 頭像
  - 名稱
  - Developer Badge
  - 一句簡介
  - 已上架產品數
  - 追蹤按鈕

Prototype：
點擊 Creator card → Developer Public Profile

6. Related Categories
區塊標題：
你可能也需要

範例：
- 我要整理資料
- 我要經營社群
- 我要做圖片

點擊後進入對應 Category Detail。

設計要求：
- 不要讓頁面太長
- 推薦工具可以用每組 3 個的 section，左右滑動
- 相關創作者也可以用每組 3 個的 section，左右滑動
- 保持 App Store 式瀏覽體驗，但更簡潔

--------------------------------------------------
三、Creator / Developer Card 互動
--------------------------------------------------

請補上所有 Creator / Developer card 的點擊互動。

適用位置：
- Search → Creators
- Category Detail → Related Creators
- Home → 開發者靈感
- Mini App Detail → 開發者資訊卡
- Reviews 中的開發者回覆區，如有開發者名稱
- Public Profile 相關推薦創作者

Prototype interaction：
- 點擊整張 Creator / Developer card
- Navigate to：Developer Public Profile

請將互動設定在整張 card 的最外層 Frame。

--------------------------------------------------
四、Developer Public Profile
--------------------------------------------------

請新增或完善 Developer Public Profile。

頁面目的：
讓使用者點擊開發者後，可以看到這位開發者的公開身份、追蹤他，以及查看他所有開發的 Mini Apps。

重要邏輯：
開發者也是使用者。
Developer Profile 是公開展示頁，不是帳戶管理頁。
不要把它做成後台。

頁面結構：

1. Top Navigation
- 返回箭頭
- 分享 icon
- 更多 icon 可選

2. Profile Header
內容：
- 開發者頭像
- 開發者名稱
- Developer Badge，例如 Verified Builder / Bell Developer
- Bio
- 社群連結 icon，可選

範例：
Kai Studio
Verified Builder
Building simple AI tools for creators and students.

3. Follow Button
請加入追蹤功能。

狀態 A：尚未追蹤
按鈕：
追蹤

狀態 B：已追蹤
按鈕：
已追蹤

Prototype：
點擊「追蹤」→ 切換成「已追蹤」狀態
可以用 component variant 或簡單 duplicate frame 表現。

4. Developer Stats
簡潔顯示：
- Published Apps：5
- Followers：1.2K
- Rating：4.8
- Total Users：12K

注意：
不要顯示複雜數據。
不要顯示工程後台資訊。

5. Published Mini Apps
區塊標題：
他的 Mini Apps

內容：
顯示這位開發者所有已上架產品。

卡片內容：
- App icon
- Mini App name
- 一句話描述
- Rating
- users
- 加入桌面按鈕

Prototype：
點擊 Mini App card → Mini App Detail

顯示方式：
- 可以用列表
- 或每組 3 個 Mini Apps，左右滑動
- 若產品多，提供「查看全部」

6. Featured Apps
區塊標題：
精選產品

內容：
開發者最推薦或平台精選的 2–3 個產品。

7. Developer Log Highlights
區塊標題：
開發紀錄精選

內容：
顯示 2–3 筆公開開發紀錄，例如：
- Launched AI 簡報助手
- Reached 1,000 users
- Improved security settings

注意：
這裡只顯示公開且簡潔的成長紀錄。
不要顯示敏感技術細節、錯誤細節或工程 log。

8. Reviews / Reputation
區塊標題：
使用者回饋

內容：
- 平均評分
- 近期好評摘要
- 不要做成複雜評論牆

--------------------------------------------------
五、Developer Public Profile - 查看全部產品頁
--------------------------------------------------

請新增一個「查看全部產品」頁面或狀態。

頁面名稱：
Developer Apps List

頁面目的：
顯示某位開發者所有已上架 Mini Apps。

內容：
1. Top Navigation
- 返回箭頭
- 標題：Kai Studio 的 Mini Apps

2. Filter / Sort
簡潔 chips：
- All
- Productivity
- Education
- Content
- Coding

Sort：
- 最新
- 最熱門
- 評分最高

3. Mini App List
使用 compact Mini App card。

Prototype：
點擊 Mini App card → Mini App Detail

--------------------------------------------------
六、追蹤開發者狀態
--------------------------------------------------

請補追蹤狀態元件。

Component：
Follow Button

狀態：
1. Follow
文字：
追蹤

2. Following
文字：
已追蹤

3. Loading optional
文字：
處理中...

使用位置：
- Developer Public Profile
- Creator card
- Related Creators section

注意：
- 追蹤功能是 App native
- 不要跳轉 Web
- 不要設計成複雜社群系統
- 不要加入私訊功能

--------------------------------------------------
七、Prototype interactions
--------------------------------------------------

請補以下互動：

1. Search 問題式分類卡片
- 點擊「我要做簡報」
- Navigate to：Category Detail - Presentation

2. Category Detail
- 點擊 Mini App card
- Navigate to：Mini App Detail

3. Category Detail
- 點擊 Creator card
- Navigate to：Developer Public Profile

4. Mini App Detail
- 點擊開發者資訊卡
- Navigate to：Developer Public Profile

5. Developer Public Profile
- 點擊追蹤
- 切換成已追蹤狀態

6. Developer Public Profile
- 點擊 Published Mini App card
- Navigate to：Mini App Detail

7. Developer Public Profile
- 點擊「查看全部」
- Navigate to：Developer Apps List

8. Developer Apps List
- 點擊 Mini App card
- Navigate to：Mini App Detail

9. 返回箭頭
- Navigate back

--------------------------------------------------
八、Engineer Notes 補充
--------------------------------------------------

請在 Engineer Notes 補充以下規則：

1. Category Detail
- 問題式分類只出現在 Search
- 點擊分類後進入 Category Detail
- Category Detail 顯示對應需求下的 Mini Apps 與相關創作者

2. Developer Public Profile
- 這是公開展示頁，不是帳戶管理頁
- 所有使用者都可以查看開發者公開主頁
- 開發者公開主頁顯示所有已上架 Mini Apps
- 不顯示未上架產品
- 不顯示審核中產品
- 不顯示敏感數據

3. Follow Developer
- 使用者可以追蹤開發者
- 追蹤功能在 App 內完成
- 不跳 Web
- 暫時不設計私訊功能
- 暫時不設計複雜社群 feed

4. Published Mini Apps
- 只顯示該開發者已公開上架的 Mini Apps
- 點擊產品進入 Mini App Detail

5. Developer Log Highlights
- 只顯示公開可展示的開發紀錄
- 不顯示錯誤細節、資安細節、原始碼或工程 log

--------------------------------------------------
九、請不要加入
--------------------------------------------------

請不要加入：
- 私訊功能
- 複雜社群 feed
- 追蹤者列表詳細頁
- 工程後台
- 未上架產品
- 審核中產品
- 敏感數據
- 原始碼
- 資安錯誤細節
- 複雜圖表

請只補：
- Category Detail
- Developer Public Profile
- Developer Apps List
- Follow button 狀態
- 相關 prototype interactions